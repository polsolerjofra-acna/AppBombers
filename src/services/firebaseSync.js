import { initializeApp, getApps } from 'firebase/app';
import {
  getAuth,
  initializeAuth,
  GoogleAuthProvider,
  signInWithPopup,
  signOut,
  onAuthStateChanged,
  setPersistence,
  browserLocalPersistence,
  indexedDBLocalPersistence,
  browserPopupRedirectResolver
} from 'firebase/auth';
import {
  getFirestore,
  doc,
  setDoc,
  getDoc,
  getDocs,
  collection,
  onSnapshot,
  serverTimestamp
} from 'firebase/firestore';
import { FIREBASE_CONFIG, isFirebaseConfigured } from '../config/firebaseConfig';

let cachedApp = null;
let cachedAuth = null;
let cachedDb = null;

function ensureFirebase() {
  if (!isFirebaseConfigured()) return null;
  if (typeof initializeApp !== 'function') return null;

  if (!cachedApp) {
    cachedApp = getApps().length > 0 ? getApps()[0] : initializeApp(FIREBASE_CONFIG);
    try {
      if (typeof initializeAuth === 'function' && browserLocalPersistence) {
        cachedAuth = initializeAuth(cachedApp, {
          persistence: [browserLocalPersistence, indexedDBLocalPersistence].filter(Boolean),
          popupRedirectResolver: browserPopupRedirectResolver
        });
      } else {
        cachedAuth = getAuth(cachedApp);
      }
    } catch {
      cachedAuth = getAuth(cachedApp);
      if (typeof setPersistence === 'function' && browserLocalPersistence) {
        setPersistence(cachedAuth, browserLocalPersistence).catch(() => {});
      }
    }
    cachedDb = getFirestore(cachedApp);
  }
  return { app: cachedApp, auth: cachedAuth, db: cachedDb };
}

export function subscribeAuth(callback) {
  const fb = ensureFirebase();
  if (!fb) {
    callback(null);
    return () => {};
  }
  return onAuthStateChanged(fb.auth, callback);
}

export async function loginWithGoogle() {
  const fb = ensureFirebase();
  if (!fb) throw new Error('Firebase no està configurat encara.');
  if (typeof setPersistence === 'function' && browserLocalPersistence) {
    await setPersistence(fb.auth, browserLocalPersistence).catch(() => {});
  }
  const provider = new GoogleAuthProvider();
  try {
    const lastEmail = localStorage.getItem('bombers_last_google_email');
    if (lastEmail) {
      provider.setCustomParameters({ login_hint: lastEmail });
    }
  } catch {}
  return signInWithPopup(fb.auth, provider);
}

export async function logoutFirebase() {
  const fb = ensureFirebase();
  if (!fb) return;
  return signOut(fb.auth);
}

export async function loadPrivateProgress(uid) {
  const fb = ensureFirebase();
  if (!fb || !uid) return null;
  const ref = doc(fb.db, 'studyProfiles', uid, 'private', 'progress');
  const snap = await getDoc(ref);
  if (!snap.exists()) return null;
  const data = snap.data() || {};
  const { updatedAt: _u, uid: _uid, ...rest } = data;
  return Object.keys(rest).length > 0 ? rest : null;
}

export function subscribePrivateProgress(uid, callback) {
  const fb = ensureFirebase();
  if (!fb || !uid) return () => {};
  const ref = doc(fb.db, 'studyProfiles', uid, 'private', 'progress');
  return onSnapshot(ref, (snap) => {
    if (!snap.exists() || snap.metadata.hasPendingWrites) return;
    const data = snap.data() || {};
    const { updatedAt: _u, uid: _uid, ...rest } = data;
    if (Object.keys(rest).length > 0) {
      callback(rest);
    }
  });
}

export async function saveCloudProgress(user, summaryPayload, fullProgressState) {
  const fb = ensureFirebase();
  if (!fb || !user?.uid) return;

  const publicRef = doc(fb.db, 'studyProfiles', user.uid);
  const privateRef = doc(fb.db, 'studyProfiles', user.uid, 'private', 'progress');

  const publicData = {
    uid: user.uid,
    displayName: (user.displayName || user.email || 'Opositor').slice(0, 60),
    ...summaryPayload,
    updatedAt: serverTimestamp()
  };
  if (user.photoURL && /^https?:\/\//.test(user.photoURL) && user.photoURL.length <= 500) {
    publicData.photoURL = user.photoURL;
  }

  const privateData = {
    uid: user.uid,
    email: (user.email || '').slice(0, 120),
    dailyEmailEnabled: fullProgressState.dailyEmailEnabled !== false,
    pageStatus: fullProgressState.pageStatus || {},
    difficultPages: fullProgressState.difficultPages || {},
    readingSpeedFactor: fullProgressState.readingSpeedFactor || 1.0,
    topicStatus: fullProgressState.topicStatus || {},
    quizResults: fullProgressState.quizResults || {},
    spacedRepetition: fullProgressState.spacedRepetition || {},
    reviewHistory: fullProgressState.reviewHistory || {},
    topicRounds: fullProgressState.topicRounds || {},
    studyPlan: fullProgressState.studyPlan || {},
    fridayCalcHistory: (fullProgressState.fridayCalcHistory || []).slice(0, 200),
    dailyReviewHistory: fullProgressState.dailyReviewHistory || {},
    dailyNewsHistory: fullProgressState.dailyNewsHistory || {},
    studySessions: (fullProgressState.studySessions || []).slice(0, 1000),
    pomodoroStats: fullProgressState.pomodoroStats || { totalMinutes: 0, sessionsCompleted: 0, minutesByDay: {} },
    dailyActivity: (fullProgressState.dailyActivity || []).slice(-366),
    streakDays: fullProgressState.streakDays ?? 0,
    lastActiveDate: fullProgressState.lastActiveDate || '',
    answerStats: fullProgressState.answerStats || { totalAnswered: 0, totalCorrect: 0 },
    statsResetEpoch: fullProgressState.statsResetEpoch || '',
    clientWriteId: summaryPayload?.clientWriteId || '',
    updatedAt: serverTimestamp()
  };
  if (fullProgressState.resumeState && typeof fullProgressState.resumeState === 'object') {
    privateData.resumeState = fullProgressState.resumeState;
  }

  await Promise.all([
    setDoc(publicRef, publicData, { merge: true }),
    setDoc(privateRef, privateData)
  ]);
}

export function subscribeGroupProfiles(callback) {
  const fb = ensureFirebase();
  if (!fb) {
    callback([]);
    return () => {};
  }
  const colRef = collection(fb.db, 'studyProfiles');
  return onSnapshot(colRef, (snapshot) => {
    const list = [];
    snapshot.forEach((d) => list.push({ id: d.id, ...d.data() }));
    list.sort(
      (a, b) =>
        (b.completedTopics || 0) - (a.completedTopics || 0) ||
        (b.pomodoroTotalMinutes || 0) - (a.pomodoroTotalMinutes || 0)
    );
    callback(list);
  });
}

export async function fetchDailyQuestions(topicId) {
  const fb = ensureFirebase();
  if (!fb || !topicId) return [];
  try {
    const colRef = collection(fb.db, 'dailyQuestions', topicId, 'questions');
    const snap = await getDocs(colRef);
    const list = [];
    snap.forEach((d) => {
      const data = d.data();
      if (data && data.question && Array.isArray(data.options)) {
        list.push({ id: d.id, ...data, isDailyGenerated: true });
      }
    });
    return list;
  } catch {
    return [];
  }
}

export async function fetchPersonalizedQuestions(uid) {
  const fb = ensureFirebase();
  if (!fb || !uid) return [];
  try {
    const ref = doc(fb.db, 'studyProfiles', uid, 'private', 'personalizedQuestions');
    const snap = await getDoc(ref);
    if (!snap.exists()) return [];
    const data = snap.data() || {};
    return Array.isArray(data.items)
      ? data.items.filter((q) => q && q.question && Array.isArray(q.options) && q.options.length === 4)
      : [];
  } catch {
    return [];
  }
}

export async function saveDailyReviewSubmission(user, dateISO, answers, correctCount, totalQuestions) {
  const fb = ensureFirebase();
  if (!fb || !user?.uid || !dateISO) return;
  const ref = doc(fb.db, 'dailyReviewStats', dateISO, 'submissions', user.uid);
  const payload = {
    uid: user.uid,
    displayName: (user.displayName || user.email || 'Opositor').slice(0, 60),
    dateISO,
    answers: answers || {},
    correctCount: Math.max(0, Math.min(100, Number(correctCount || 0))),
    totalQuestions: Math.max(1, Math.min(100, Number(totalQuestions || 36))),
    updatedAt: serverTimestamp()
  };
  if (user.photoURL && /^https?:\/\//.test(user.photoURL) && user.photoURL.length <= 500) {
    payload.photoURL = user.photoURL;
  }
  await setDoc(ref, payload, { merge: true });
}

export function subscribeDailyReviewStats(dateISO, callback) {
  const fb = ensureFirebase();
  if (!fb || !dateISO) {
    callback([]);
    return () => {};
  }
  const colRef = collection(fb.db, 'dailyReviewStats', dateISO, 'submissions');
  return onSnapshot(
    colRef,
    (snapshot) => {
      const list = [];
      snapshot.forEach((d) => list.push({ id: d.id, ...d.data() }));
      list.sort(
        (a, b) =>
          (b.correctCount || 0) - (a.correctCount || 0) ||
          Object.keys(b.answers || {}).length - Object.keys(a.answers || {}).length
      );
      callback(list);
    },
    () => callback([])
  );
}
