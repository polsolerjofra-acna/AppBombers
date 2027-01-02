import React, { useState, useEffect } from 'react';
import { Menu, Flame, Users, Sun, Moon, LogIn, LogOut, AlertTriangle, ArrowLeft, X, Download, WifiOff } from 'lucide-react';
import { TOPICS } from './data';
import { useStudyProgress } from './hooks/useStudyProgress';
import Sidebar from './components/layout/Sidebar';
import HomeView from './components/HomeView';
import TopicView from './components/TopicView';
import DashboardView from './components/dashboard/DashboardView';
import CalculationsView from './components/CalculationsView';
import CalcTricksView from './components/CalcTricksView';
import CalendarView from './components/CalendarView';
import KeyPointsView from './components/KeyPointsView';
import MnemonicsView from './components/MnemonicsView';
import ManualsView from './components/ManualsView';
import PracticeTestView from './components/PracticeTestView';
import QuickStudyView from './components/QuickStudyView';
import GroupStudyView from './components/GroupStudyView';
import AudioSummariesView from './components/AudioSummariesView';
import ClassesView from './components/ClassesView';
import DailyReviewModal, { getDailyReviewStatus } from './components/DailyReviewModal';
import PomodoroWidget from './components/PomodoroWidget';
import {
  subscribeAuth,
  loginWithGoogle,
  logoutFirebase,
  loadPrivateProgress,
  subscribePrivateProgress,
  saveCloudProgress,
  subscribeGroupProfiles,
  fetchDailyQuestions,
  fetchPersonalizedQuestions
} from './services/firebaseSync';

const APP_CLIENT_VERSION = '2026.11.20.2';
const SEEN_RELEASE_KEY = 'bombers_seen_release_v1';
const LAST_ACTIVE_AT_KEY = 'bombers_last_active_at_v1';
const INACTIVITY_RESET_MS = 3 * 60 * 1000; // 3 minuts fora de l'app per oferir tornar exactament on estaves

class AppErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false, errorMsg: '' };
  }
  static getDerivedStateFromError(error) {
    return { hasError: true, errorMsg: error?.message || 'Error inesperat' };
  }
  render() {
    if (this.state.hasError) {
      return (
        <div className="rounded-3xl border border-red-200 dark:border-red-900 bg-white dark:bg-slate-900 p-6 sm:p-8 text-center space-y-4 shadow-sm">
          <h2 className="text-lg font-extrabold text-slate-900 dark:text-white">
            S&apos;ha produït un error puntual en aquesta vista
          </h2>
          <p className="text-xs text-slate-500 dark:text-slate-400">
            {this.state.errorMsg}
          </p>
          <button
            onClick={() => {
              this.setState({ hasError: false, errorMsg: '' });
              this.props.onResetHome && this.props.onResetHome();
            }}
            className="rounded-xl bg-red-600 hover:bg-red-700 text-white px-5 py-2.5 text-xs font-extrabold"
          >
            Tornar a la Pàgina Principal
          </button>
        </div>
      );
    }
    return this.props.children;
  }
}

export default function App() {
  const {
    progress,
    setPageMark,
    setTopicMark,
    saveQuizScore,
    markTopicReviewed,
    logPomodoroSession,
    recordActiveMinute,
    completeTopicRound,
    completeFirstRoundAll,
    scheduleTopicForDate,
    unscheduleTopicForDate,
    saveFridayCalcSession,
    setDailyEmailEnabled,
    toggleDifficultPage,
    trainReadingPace,
    setManualAnnotation,
    recordQuestionOutcome,
    clearUserMistake,
    setResumeState,
    saveDailyReviewHistory,
    saveDailyNewsState,
    addWeakSubtopic,
    removeWeakSubtopic,
    togglePrintedSimulacrum,
    replaceProgressFromCloud,
    resetAllProgress
  } = useStudyProgress();

  const [activeView, setActiveView] = useState(() => {
    try {
      const saved = JSON.parse(localStorage.getItem('bombers_last_nav_v1') || '{}');
      const allowed = ['home', 'topic', 'dashboard', 'calendar', 'quickstudy', 'audio', 'practice', 'calculations', 'calctricks', 'keypoints', 'mnemonics', 'manuals', 'classes', 'group'];
      return allowed.includes(saved.activeView) ? saved.activeView : 'home';
    } catch {
      return 'home';
    }
  });
  const [selectedTopicId, setSelectedTopicId] = useState(() => {
    try {
      const saved = JSON.parse(localStorage.getItem('bombers_last_nav_v1') || '{}');
      if (saved.selectedTopicId && TOPICS.some((t) => t.id === saved.selectedTopicId)) {
        return saved.selectedTopicId;
      }
    } catch {
      // ignore
    }
    return TOPICS[0].id;
  });

  useEffect(() => {
    try {
      localStorage.setItem(
        'bombers_last_nav_v1',
        JSON.stringify({ activeView, selectedTopicId })
      );
    } catch {
      // ignore
    }
  }, [activeView, selectedTopicId]);
  const [topicTarget, setTopicTarget] = useState(null); // null | 'manual' | 'summary' | 'quiz'
  const [manualTopicTarget, setManualTopicTarget] = useState(null);
  const [manualOverlayTarget, setManualOverlayTarget] = useState(null);
  const [practiceInitialTopicId, setPracticeInitialTopicId] = useState(null);
  const [practiceInitialTopicIds, setPracticeInitialTopicIds] = useState(null);
  const [practiceInitialMistakesOnly, setPracticeInitialMistakesOnly] = useState(false);
  const [navHistory, setNavHistory] = useState([]);
  const [calcInitialMode, setCalcInitialMode] = useState('all'); // 'all' | 'friday'
  const [dailyQuestionsByTopic, setDailyQuestionsByTopic] = useState({});
  const [personalizedQuestions, setPersonalizedQuestions] = useState([]);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [cloudUser, setCloudUser] = useState(null);
  const [deferredInstallPrompt, setDeferredInstallPrompt] = useState(null);
  const [isStandalone, setIsStandalone] = useState(() =>
    typeof window !== 'undefined' &&
    (window.matchMedia?.('(display-mode: standalone)')?.matches || window.navigator?.standalone === true)
  );
  const [isOnline, setIsOnline] = useState(() =>
    typeof navigator !== 'undefined' ? navigator.onLine : true
  );
  const [showInstallModal, setShowInstallModal] = useState(false);
  const cloudLoadedUidRef = React.useRef(null);

  useEffect(() => {
    const onBeforeInstall = (e) => {
      e.preventDefault();
      setDeferredInstallPrompt(e);
    };
    const onAppInstalled = () => {
      setDeferredInstallPrompt(null);
      setIsStandalone(true);
      setShowInstallModal(false);
    };
    const onOnline = () => setIsOnline(true);
    const onOffline = () => setIsOnline(false);

    window.addEventListener('beforeinstallprompt', onBeforeInstall);
    window.addEventListener('appinstalled', onAppInstalled);
    window.addEventListener('online', onOnline);
    window.addEventListener('offline', onOffline);
    return () => {
      window.removeEventListener('beforeinstallprompt', onBeforeInstall);
      window.removeEventListener('appinstalled', onAppInstalled);
      window.removeEventListener('online', onOnline);
      window.removeEventListener('offline', onOffline);
    };
  }, []);

  const handleInstallAppClick = async () => {
    if (deferredInstallPrompt) {
      try {
        deferredInstallPrompt.prompt();
        const { outcome } = await deferredInstallPrompt.userChoice;
        if (outcome === 'accepted') {
          setDeferredInstallPrompt(null);
        }
        return;
      } catch {
        // Fallback al modal d'instruccions
      }
    }
    setShowInstallModal(true);
  };
  const lastLocalChangeAtRef = React.useRef(0);
  const lastClientWriteIdRef = React.useRef('');
  const applyingRemoteRef = React.useRef(false);
  const [groupProfiles, setGroupProfiles] = useState([]);
  const [syncStatus, setSyncStatus] = useState('idle');
  const [authError, setAuthError] = useState('');
  const [authChecked, setAuthChecked] = useState(false);
  const [cloudProgressReady, setCloudProgressReady] = useState(false);
  const [showAuthReminder, setShowAuthReminder] = useState(false);
  const [showDailyReview, setShowDailyReview] = useState(false);
  const dailyReviewAutoTriggeredRef = React.useRef('');
  const [updateAvailable, setUpdateAvailable] = useState(false);
  const [importantRelease, setImportantRelease] = useState(null);
  const [resumePrompt, setResumePrompt] = useState(null); // { view, topicId?, label, isRemoteDevice? }
  const [remotePracticeResume, setRemotePracticeResume] = useState(null);
  const localDeviceIdRef = React.useRef((() => {
    try {
      let id = localStorage.getItem('bombers_device_id_v1');
      if (!id) {
        id = `dev-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 7)}`;
        localStorage.setItem('bombers_device_id_v1', id);
      }
      return id;
    } catch {
      return `dev-${Math.random().toString(36).slice(2, 7)}`;
    }
  })());
  const localDeviceLabel = typeof navigator !== 'undefined' && /Mobi|Android|iPhone|iPad/i.test(navigator.userAgent)
    ? 'Mòbil / Tauleta'
    : 'Ordinador';
  const practiceResumeRef = React.useRef(null);
  const [authReminderDismissed, setAuthReminderDismissed] = useState(() => {
    try {
      return sessionStorage.getItem('bombers_auth_reminder_dismissed') === '1';
    } catch {
      return false;
    }
  });

  const dismissAuthReminder = () => {
    setAuthReminderDismissed(true);
    setShowAuthReminder(false);
    try {
      sessionStorage.setItem('bombers_auth_reminder_dismissed', '1');
    } catch {
      // ignore
    }
  };

  // Si fa > 10 minuts sense entrar a l'app, torna a l'inici i pregunta si vol reprendre l'apartat inacabat
  useEffect(() => {
    const buildResumeIfUnfinished = (view, topicId) => {
      if (view === 'topic' && topicId) {
        try {
          const exactRaw = localStorage.getItem('bombers_exact_location_v1');
          const exact = exactRaw ? JSON.parse(exactRaw) : null;
          if (exact && exact.topicId === topicId) {
            return {
              view: 'topic',
              topicId,
              target: exact.activeTab === 'quiz' ? 'quiz' : `page:${exact.pageNumber || 1}`,
              scrollY: exact.scrollY || 0,
              label: exact.label || topicId
            };
          }
        } catch {}
        const found = TOPICS.find((t) => t.id === topicId);
        return found
          ? { view: 'topic', topicId, label: `Tema ${found.number} · ${found.title}` }
          : null;
      }
      if (view === 'practice') {
        try {
          if (localStorage.getItem('bombers_active_test_pending') !== '1') return null;
        } catch {
          return null;
        }
        return { view: 'practice', scrollY: Math.round(window.scrollY || 0), label: 'Tests i Simulacres (test en curs)' };
      }
      if (view === 'calculations') return { view: 'calculations', scrollY: Math.round(window.scrollY || 0), label: 'Càlculs, Fórmules i Problemes' };
      if (view === 'quickstudy') return { view: 'quickstudy', scrollY: Math.round(window.scrollY || 0), label: 'Sessió Ràpida' };
      if (view === 'manuals') return { view: 'manuals', scrollY: Math.round(window.scrollY || 0), label: 'Manuals Oficials (PDF)' };
      if (view === 'classes') return { view: 'classes', scrollY: Math.round(window.scrollY || 0), label: 'Classes Particulars i Conjuntes' };
      return null;
    };

    const checkAwayTimeout = () => {
      try {
        // Mantenim sempre la persona exactament a l'apartat/test on era en aquest dispositiu (sense tancar-lo).
        localStorage.setItem(LAST_ACTIVE_AT_KEY, String(Date.now()));
      } catch {
        // ignore
      }
    };

    checkAwayTimeout();

    let lastPing = Date.now();
    const touchActivity = () => {
      const now = Date.now();
      if (now - lastPing < 15000) return;
      lastPing = now;
      try {
        localStorage.setItem(LAST_ACTIVE_AT_KEY, String(now));
      } catch {}
    };

    const onVisibility = () => {
      if (document.visibilityState === 'hidden') {
        try {
          localStorage.setItem(LAST_ACTIVE_AT_KEY, String(Date.now()));
        } catch {}
      } else if (document.visibilityState === 'visible') {
        checkAwayTimeout();
      }
    };

    window.addEventListener('pointerdown', touchActivity, { passive: true });
    window.addEventListener('keydown', touchActivity, { passive: true });
    document.addEventListener('visibilitychange', onVisibility);
    return () => {
      window.removeEventListener('pointerdown', touchActivity);
      window.removeEventListener('keydown', touchActivity);
      document.removeEventListener('visibilitychange', onVisibility);
    };
  }, [activeView, selectedTopicId, progress.topicStatus]);

  // Comprovació d'actualitzacions de l'app (version.json + Service Worker del navegador)
  useEffect(() => {
    let active = true;
    const checkVersion = async () => {
      try {
        const res = await fetch(`./version.json?t=${Date.now()}`, { cache: 'no-store' });
        if (!res.ok) return;
        const data = await res.json();
        if (!active || !data || !data.version) return;

        setUpdateAvailable(data.version !== APP_CLIENT_VERSION);

        if (data.isImportant && Array.isArray(data.cards) && data.cards.length > 0) {
          let seenVersion = '';
          try {
            seenVersion = localStorage.getItem(SEEN_RELEASE_KEY) || '';
          } catch {
            // ignore
          }
          if (seenVersion !== data.version) {
            setImportantRelease(data);
          }
        }
      } catch {
        // ignore offline errors
      }
    };

    checkVersion();
    const timer = setInterval(checkVersion, 5 * 60 * 1000);
    const onVis = () => {
      if (document.visibilityState === 'visible') checkVersion();
    };
    document.addEventListener('visibilitychange', onVis);

    // Detecció nativa del navegador si hi ha un Service Worker en espera d'actualitzar
    let swReg = null;
    const onUpdateFound = () => {
      if (!swReg?.installing) return;
      const newWorker = swReg.installing;
      newWorker.addEventListener('statechange', () => {
        if (newWorker.state === 'installed' && navigator.serviceWorker.controller && active) {
          setUpdateAvailable(true);
        }
      });
    };
    if ('serviceWorker' in navigator) {
      navigator.serviceWorker.getRegistration().then((reg) => {
        if (!active || !reg) return;
        swReg = reg;
        if (reg.waiting && navigator.serviceWorker.controller) {
          setUpdateAvailable(true);
        }
        reg.addEventListener('updatefound', onUpdateFound);
      }).catch(() => {});
    }

    return () => {
      active = false;
      clearInterval(timer);
      document.removeEventListener('visibilitychange', onVis);
      if (swReg) {
        swReg.removeEventListener('updatefound', onUpdateFound);
      }
    };
  }, []);

  const handleApplyUpdate = async () => {
    try {
      if ('serviceWorker' in navigator) {
        const reg = await navigator.serviceWorker.getRegistration();
        if (reg?.waiting) {
          reg.waiting.postMessage({ type: 'SKIP_WAITING' });
        }
      }
      if ('caches' in window) {
        const keys = await caches.keys();
        await Promise.all(keys.map((k) => caches.delete(k)));
      }
    } catch {
      // ignore
    }
    window.location.reload();
  };

  const dismissImportantRelease = () => {
    if (importantRelease?.version) {
      try {
        localStorage.setItem(SEEN_RELEASE_KEY, importantRelease.version);
      } catch {
        // ignore
      }
    }
    setImportantRelease(null);
  };

  // Demana decidir si iniciar sessió o continuar sense sessió abans de mostrar el Repàs del Dia
  useEffect(() => {
    if (!authChecked || cloudUser || authReminderDismissed) {
      setShowAuthReminder(false);
      return;
    }
    setShowAuthReminder(true);
  }, [authChecked, cloudUser, authReminderDismissed]);

  const handleQuickGoogleLogin = async () => {
    try {
      setAuthError('');
      await loginWithGoogle();
      setShowAuthReminder(false);
    } catch (err) {
      setAuthError(err?.message || 'Error iniciant sessió amb Google');
      setActiveView('group');
    }
  };

  // Suport per a enllaços directes (ex. ?tema=tema-6&vista=summary des del correu diari)
  useEffect(() => {
    try {
      const params = new URLSearchParams(window.location.search);
      const tParam = params.get('tema');
      const vParam = params.get('vista');
      if (tParam && TOPICS.some((t) => t.id === tParam)) {
        setSelectedTopicId(tParam);
        setActiveView('topic');
        if (vParam === 'summary' || vParam === 'quiz' || vParam === 'manual') {
          setTopicTarget(vParam);
        }
      } else if (vParam === 'calendari') {
        setActiveView('calendar');
      } else if (vParam === 'calculs') {
        setActiveView('calculations');
      } else if (vParam === 'punts-clau') {
        setActiveView('keypoints');
      } else if (vParam === 'mnemotecnica') {
        setActiveView('mnemonics');
      }
    } catch {
      // ignore
    }
  }, []);

  const [darkMode, setDarkMode] = useState(() => {
    try {
      return localStorage.getItem('bombers_theme_dark') === 'true';
    } catch {
      return false;
    }
  });

  useEffect(() => {
    const root = document.documentElement;
    if (darkMode) {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    try {
      localStorage.setItem('bombers_theme_dark', String(darkMode));
    } catch {
      // ignore
    }
  }, [darkMode]);

  const currentTopic = TOPICS.find((t) => t.id === selectedTopicId) || TOPICS[0];

  // Carrega preguntes generades diàriament per al tema actual i les personalitzades d'errades si l'usuari està autenticat
  useEffect(() => {
    if (!cloudUser?.uid) {
      setPersonalizedQuestions([]);
      return;
    }
    let cancelled = false;
    fetchPersonalizedQuestions(cloudUser.uid).then((list) => {
      if (!cancelled && Array.isArray(list)) {
        setPersonalizedQuestions(list);
      }
    });
    return () => {
      cancelled = true;
    };
  }, [cloudUser?.uid]);

  useEffect(() => {
    if (!cloudUser || !currentTopic?.id) return;
    let cancelled = false;
    fetchDailyQuestions(currentTopic.id).then((list) => {
      if (!cancelled && list.length > 0) {
        setDailyQuestionsByTopic((prev) => ({ ...prev, [currentTopic.id]: list }));
      }
    });
    return () => {
      cancelled = true;
    };
  }, [cloudUser, currentTopic?.id]);

  const todayISO = new Date().toISOString().split('T')[0];
  const dueReviewsCount = TOPICS.filter((t) => {
    const sp = (progress.spacedRepetition || {})[t.id];
    return sp?.nextReviewAt && sp.nextReviewAt <= todayISO;
  }).length;

  // Comptador real de temps útil fent servir l'app (només compta si hi ha hagut interacció recent en els darrers 2 min)
  const lastUserInteractionAtRef = React.useRef(Date.now());
  useEffect(() => {
    const bumpInteraction = () => {
      lastUserInteractionAtRef.current = Date.now();
    };
    const events = ['pointerdown', 'keydown', 'scroll', 'touchstart', 'click'];
    events.forEach((ev) => window.addEventListener(ev, bumpInteraction, { passive: true }));
    const id = setInterval(() => {
      if (
        typeof document !== 'undefined' &&
        document.visibilityState === 'visible' &&
        Date.now() - lastUserInteractionAtRef.current <= 120 * 1000
      ) {
        recordActiveMinute();
      }
    }, 60 * 1000);
    return () => {
      clearInterval(id);
      events.forEach((ev) => window.removeEventListener(ev, bumpInteraction));
    };
  }, []);

  const syncDailyReviewDismissalFromCloud = (stateObj) => {
    try {
      const st = getDailyReviewStatus(TOPICS.length);
      const entry = stateObj?.dailyReviewHistory?.[st.iso];
      if (entry && (entry.completed || (entry.answered >= (entry.total || st.total)))) {
        setShowDailyReview(false);
        sessionStorage.setItem('bombers_daily_review_dismissed_date', st.iso);
      }
    } catch {}
  };

  const maybeOfferRemoteResume = (remoteState) => {
    const rs = remoteState?.resumeState;
    if (!rs || !rs.deviceId || rs.deviceId === localDeviceIdRef.current) return;
    if (!rs.updatedAt || Date.now() - rs.updatedAt > 48 * 3600 * 1000) return;
    try {
      const lastAck = Number(localStorage.getItem('bombers_last_remote_resume_at') || 0);
      if (rs.updatedAt <= lastAck) return;
    } catch {}
    if (!rs.view || rs.view === 'home') return;
    setResumePrompt({ ...rs, isRemoteDevice: true });
  };

  const publishResumeState = (overridePractice = undefined) => {
    if (cloudUser && cloudLoadedUidRef.current !== cloudUser.uid) return;
    if (applyingRemoteRef.current) return;
    const practice = overridePractice !== undefined ? overridePractice : practiceResumeRef.current;
    let label = getViewLabel(activeView, selectedTopicId);
    let topicPage = null;
    let topicTab = null;
    if (activeView === 'topic' && selectedTopicId) {
      try {
        const exact = JSON.parse(localStorage.getItem('bombers_exact_location_v1') || 'null');
        if (exact && exact.topicId === selectedTopicId) {
          topicPage = exact.pageNumber || 1;
          topicTab = exact.activeTab || 'study';
          label = `${label} · Pàg. ${topicPage}`;
        }
      } catch {}
    } else if (activeView === 'practice' && practice?.active) {
      label = `${practice.mode === 'simulacre' ? 'Simulacre' : 'Test pràctica'} · Pregunta ${(practice.currentQuestionIdx || 0) + 1}/${practice.totalQuestions || '?'}`;
    }
    setResumeState({
      deviceId: localDeviceIdRef.current,
      deviceLabel: localDeviceLabel,
      view: activeView,
      topicId: activeView === 'topic' ? selectedTopicId : null,
      topicPage,
      topicTab,
      label,
      practiceSession: practice?.active ? practice : null,
      updatedAt: Date.now()
    });
  };

  useEffect(() => {
    if (cloudUser && cloudLoadedUidRef.current !== cloudUser.uid) return;
    publishResumeState();
  }, [activeView, selectedTopicId]);

  // Subscripció d'autenticació Firebase i càrrega del progrés al núvol
  useEffect(() => {
    const unsubAuth = subscribeAuth(async (user) => {
      setCloudUser(user || null);
      setAuthChecked(true);
      if (!user) {
        cloudLoadedUidRef.current = null;
        setCloudProgressReady(false);
        return;
      }
      setCloudProgressReady(false);
      if (user.email) {
        try {
          localStorage.setItem('bombers_last_google_email', user.email);
        } catch {}
      }
      try {
        const cloudState = await loadPrivateProgress(user.uid);
        if (cloudState) {
          applyingRemoteRef.current = true;
          replaceProgressFromCloud(cloudState);
          syncDailyReviewDismissalFromCloud(cloudState);
          maybeOfferRemoteResume(cloudState);
          setTimeout(() => {
            applyingRemoteRef.current = false;
          }, 150);
        }
      } catch (err) {
        setAuthError('No s\'ha pogut carregar el progrés del núvol: ' + (err?.message || ''));
      } finally {
        cloudLoadedUidRef.current = user.uid;
        setCloudProgressReady(true);
      }
    });
    return () => unsubAuth && unsubAuth();
  }, []);

  // Obre el Repàs del Dia només després que l'usuari hagi decidit si inicia sessió o no
  useEffect(() => {
    if (!authChecked) return;
    if (cloudUser) {
      if (!cloudProgressReady) return;
      const triggerKey = `user:${cloudUser.uid}`;
      if (dailyReviewAutoTriggeredRef.current === triggerKey) return;
      dailyReviewAutoTriggeredRef.current = triggerKey;
      try {
        const st = getDailyReviewStatus(TOPICS.length);
        const cloudEntry = progress?.dailyReviewHistory?.[st.iso];
        const cloudCompleted = Boolean(
          cloudEntry && (cloudEntry.completed || cloudEntry.answered >= (cloudEntry.total || st.total))
        );
        const dismissedDate = sessionStorage.getItem('bombers_daily_review_dismissed_date');
        if (!cloudCompleted && !st.completed && dismissedDate !== st.iso) {
          setShowDailyReview(true);
        } else {
          setShowDailyReview(false);
        }
      } catch {}
      return;
    }

    if (!authReminderDismissed) return;
    const triggerKey = 'guest';
    if (dailyReviewAutoTriggeredRef.current === triggerKey) return;
    dailyReviewAutoTriggeredRef.current = triggerKey;
    try {
      const st = getDailyReviewStatus(TOPICS.length);
      const dismissedDate = sessionStorage.getItem('bombers_daily_review_dismissed_date');
      if (!st.completed && dismissedDate !== st.iso) {
        setShowDailyReview(true);
      } else {
        setShowDailyReview(false);
      }
    } catch {}
  }, [authChecked, cloudUser, cloudProgressReady, authReminderDismissed, progress?.dailyReviewHistory]);

  // Sincronització en temps real entre mòbil, tauleta i ordinador
  useEffect(() => {
    if (!cloudUser?.uid) return () => {};
    const unsubPrivate = subscribePrivateProgress(cloudUser.uid, (remoteState) => {
      if (
        remoteState?.clientWriteId &&
        remoteState.clientWriteId === lastClientWriteIdRef.current
      ) {
        return;
      }
      if (Date.now() - lastLocalChangeAtRef.current < 15000) {
        return;
      }
      applyingRemoteRef.current = true;
      replaceProgressFromCloud(remoteState);
      syncDailyReviewDismissalFromCloud(remoteState);
      maybeOfferRemoteResume(remoteState);
      setTimeout(() => {
        applyingRemoteRef.current = false;
      }, 100);
    });

    const refreshFromCloud = async () => {
      if (document.visibilityState && document.visibilityState !== 'visible') return;
      if (Date.now() - lastLocalChangeAtRef.current < 3000) return;
      try {
        const cloudState = await loadPrivateProgress(cloudUser.uid);
        if (!cloudState) return;
        if (
          cloudState?.clientWriteId &&
          cloudState.clientWriteId === lastClientWriteIdRef.current
        ) {
          return;
        }
        applyingRemoteRef.current = true;
        replaceProgressFromCloud(cloudState);
        syncDailyReviewDismissalFromCloud(cloudState);
        maybeOfferRemoteResume(cloudState);
        setTimeout(() => {
          applyingRemoteRef.current = false;
        }, 150);
      } catch {}
    };

    document.addEventListener('visibilitychange', refreshFromCloud);
    window.addEventListener('focus', refreshFromCloud);
    return () => {
      unsubPrivate && unsubPrivate();
      document.removeEventListener('visibilitychange', refreshFromCloud);
      window.removeEventListener('focus', refreshFromCloud);
    };
  }, [cloudUser?.uid]);

  // Subscripció en temps real al rànquing del grup quan hi ha sessió iniciada
  useEffect(() => {
    if (!cloudUser) {
      setGroupProfiles([]);
      return () => {};
    }
    const unsubGroup = subscribeGroupProfiles((list) => setGroupProfiles(list));
    return () => unsubGroup && unsubGroup();
  }, [cloudUser]);

  // Desa automàticament els avenços al núvol quan l'usuari està autenticat
  useEffect(() => {
    if (!cloudUser || cloudLoadedUidRef.current !== cloudUser.uid) return;
    if (applyingRemoteRef.current) return;
    lastLocalChangeAtRef.current = Date.now();
    const writeId = `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;
    lastClientWriteIdRef.current = writeId;
    const todayISO = new Date().toISOString().split('T')[0];
    const completedTopics = TOPICS.filter(
      (t) => progress.topicStatus?.[t.id] === 'completed'
    ).length;
    const completedPages = TOPICS.reduce((sum, t) => {
      const pMap = progress.pageStatus?.[t.id] || {};
      return sum + Object.values(pMap).filter((s) => s === 'completed').length;
    }, 0);
    const quizEntries = Object.entries(progress.quizResults || {})
      .filter(([k, v]) => k !== '__mistakes' && v && typeof v.totalQuestions === 'number' && v.totalQuestions > 0)
      .map(([, v]) => v);
    const ans = progress.answerStats || { totalAnswered: 0, totalCorrect: 0 };
    const totalCorrect = quizEntries.reduce((s, q) => s + (q.lastScore ?? q.bestScore ?? 0), 0);
    const totalAsked = quizEntries.reduce((s, q) => s + (q.totalQuestions || 0), 0);
    const averageQuiz =
      ans.totalAnswered > 0
        ? Math.round((ans.totalCorrect / ans.totalAnswered) * 100)
        : totalAsked > 0
        ? Math.round((totalCorrect / totalAsked) * 100)
        : quizEntries.length > 0
        ? Math.round(quizEntries.reduce((s, q) => s + (q.percentage || 0), 0) / quizEntries.length)
        : 0;
    const pom = progress.pomodoroStats || {};
    const todayMinutes = (pom.minutesByDay && pom.minutesByDay[todayISO]) || 0;
    const lastSession = (progress.studySessions || [])[0];

    setSyncStatus('syncing');
    const timer = setTimeout(() => {
      const totalPages = TOPICS.reduce((sum, t) => sum + t.pages.length, 0);
      saveCloudProgress(
        cloudUser,
        {
          completedTopics,
          totalTopics: TOPICS.length,
          completedPages,
          totalPages,
          quizAverage: averageQuiz,
          quizzesCompleted: quizEntries.length,
          streakDays: progress.streakDays ?? 0,
          pomodoroTodayMinutes: Math.min(1440, todayMinutes),
          pomodoroTotalMinutes: Math.min(1000000, pom.totalMinutes || 0),
          pomodoroTodayDate: todayISO,
          lastActiveDate: progress.lastActiveDate || todayISO,
          roundsCompleted: Object.values(progress.topicRounds || {}).filter((r) => r >= 1).length,
          firstRoundCompleted: TOPICS.every(
            (t) => (progress.topicRounds?.[t.id] || 0) >= 1 || progress.topicStatus?.[t.id] === 'completed'
          ),
          fullRoundsCompleted: TOPICS.reduce(
            (minR, t) =>
              Math.min(
                minR,
                progress.topicRounds?.[t.id] || (progress.topicStatus?.[t.id] === 'completed' ? 1 : 0)
              ),
            999
          ),
          totalCorrectAnswers: ans.totalCorrect || 0,
          totalAnswered: ans.totalAnswered || 0,
          statsResetEpoch: progress.statsResetEpoch || '',
          clientWriteId: writeId,
          dailyEmailEnabled: progress.dailyEmailEnabled !== false
        },
        progress
      )
        .then(() => setSyncStatus('synced'))
        .catch((err) => {
          console.error('Error sincronitzant amb Firebase:', err);
          setSyncStatus('idle');
        });
    }, 250);
    return () => clearTimeout(timer);
  }, [cloudUser, progress]);

  const getViewLabel = (view, topicId) => {
    if (view === 'topic' && topicId) {
      const t = TOPICS.find((x) => x.id === topicId);
      return t ? `Tema ${t.number}: ${t.title}` : 'Tema';
    }
    const map = {
      home: 'Inici',
      dashboard: 'Seguiment',
      calendar: 'Calendari',
      quickstudy: 'Sessió Ràpida',
      audio: 'Àudio-Resums',
      practice: 'Tests i Simulacres',
      calculations: 'Càlculs',
      calctricks: 'Trucs de Càlcul',
      keypoints: 'Punts Clau',
      mnemonics: 'Mnemotècnies',
      manuals: 'Manuals PDF',
      classes: 'Classes',
      group: 'Grup'
    };
    return map[view] || view;
  };

  const pushCurrentLocation = () => {
    setNavHistory((prev) => [
      ...prev.slice(-9),
      {
        view: activeView,
        topicId: selectedTopicId,
        topicTarget,
        scrollY: Math.round(window.scrollY || 0),
        label: getViewLabel(activeView, selectedTopicId)
      }
    ]);
  };

  const navigateWithHistory = (nextView) => {
    if (nextView !== activeView) {
      pushCurrentLocation();
    }
    setActiveView(nextView);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleGoBack = () => {
    if (navHistory.length === 0) {
      setActiveView('home');
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }
    const prevLoc = navHistory[navHistory.length - 1];
    setNavHistory((prev) => prev.slice(0, -1));
    if (prevLoc.view === 'topic' && prevLoc.topicId) {
      setSelectedTopicId(prevLoc.topicId);
      setTopicTarget(prevLoc.topicTarget || null);
    }
    setActiveView(prevLoc.view || 'home');
    setTimeout(() => {
      window.scrollTo({ top: prevLoc.scrollY || 0, behavior: 'smooth' });
    }, 120);
  };

  const handleSelectTopic = (topicId, target = null, skipHistory = false) => {
    if (!skipHistory && (activeView !== 'topic' || selectedTopicId !== topicId)) {
      pushCurrentLocation();
    }
    setSelectedTopicId(topicId);
    setTopicTarget(target);
    setActiveView('topic');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen flex bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-100 transition-colors">
      {/* Menú Lateral (Sidebar) */}
      <Sidebar
        topics={TOPICS}
        activeView={activeView}
        selectedTopicId={selectedTopicId}
        onSelectTopic={(id) => handleSelectTopic(id, null)}
        onSelectHome={() => navigateWithHistory('home')}
        onSelectDashboard={() => navigateWithHistory('dashboard')}
        onSelectCalendar={() => navigateWithHistory('calendar')}
        onSelectQuickStudy={() => navigateWithHistory('quickstudy')}
        onSelectAudio={() => navigateWithHistory('audio')}
        onSelectClasses={() => navigateWithHistory('classes')}
        onSelectPractice={() => {
          setPracticeInitialTopicId(null);
          setPracticeInitialTopicIds(null);
          setPracticeInitialMistakesOnly(false);
          navigateWithHistory('practice');
        }}
        onSelectCalculations={() => {
          setCalcInitialMode('all');
          navigateWithHistory('calculations');
        }}
        onSelectCalcTricks={() => navigateWithHistory('calctricks')}
        onSelectKeyPoints={() => navigateWithHistory('keypoints')}
        onSelectMnemonics={() => navigateWithHistory('mnemonics')}
        onSelectManuals={() => {
          setManualTopicTarget(null);
          setActiveView('manuals');
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }}
        onSelectGroup={() => {
          setActiveView('group');
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }}
        groupCount={groupProfiles.length}
        dueReviewsCount={dueReviewsCount}
        progress={progress}
        darkMode={darkMode}
        onToggleDarkMode={() => setDarkMode((d) => !d)}
        isOpenMobile={isMobileMenuOpen}
        onCloseMobile={() => setIsMobileMenuOpen(false)}
      />

      {/* Contenidor Principal */}
      <div className="flex-1 flex flex-col min-w-0">
        {/* Barra Superior (Menú 3 línies + accessos ràpids) */}
        <header className="print:hidden sticky top-0 z-20 flex items-center justify-between gap-3 px-4 py-3 border-b border-slate-200 dark:border-slate-800 bg-white/90 dark:bg-slate-900/90 backdrop-blur-md">
          <button
            onClick={() => setIsMobileMenuOpen((v) => !v)}
            className="inline-flex items-center gap-2 rounded-xl border border-slate-200 dark:border-slate-800 px-3 py-2 text-xs font-bold text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800"
          >
            <Menu className="w-4 h-4" />
            <span>Menú</span>
          </button>

          <div className="flex items-center gap-2 font-extrabold text-sm">
            <Flame className="w-4 h-4 text-red-600" />
            <span>Oposicions Bombers</span>
          </div>

          <div className="flex items-center gap-1.5">
            {!isOnline && (
              <span
                className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-xl bg-amber-100 dark:bg-amber-950/60 border border-amber-300 dark:border-amber-800 text-[11px] font-extrabold text-amber-800 dark:text-amber-300"
                title="Sense connexió: el temari, resums, càlculs i tests funcionen offline"
              >
                <WifiOff className="w-3.5 h-3.5" />
                <span className="hidden md:inline">Offline</span>
              </span>
            )}
            {!isStandalone && (
              <button
                onClick={handleInstallAppClick}
                className="inline-flex items-center gap-1.5 px-2.5 py-2 rounded-xl border border-slate-200 dark:border-slate-800 text-xs font-bold text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800"
                title="Instal·lar App i activar estudi offline"
              >
                <Download className="w-4 h-4 text-red-600" />
                <span className="hidden md:inline">Instal·lar App</span>
              </button>
            )}
            <button
              onClick={() =>
                setActiveView(activeView === 'group' ? 'home' : 'group')
              }
              className="inline-flex items-center gap-1.5 px-2.5 py-2 rounded-xl border border-slate-200 dark:border-slate-800 text-xs font-bold text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800"
              title="Parc de Bombers · Perfil i Grup"
            >
              <Users className="w-4 h-4 text-red-600" />
              <span className="hidden sm:inline">Parc de Bombers</span>
            </button>
            <button
              onClick={() => (cloudUser ? logoutFirebase() : handleQuickGoogleLogin())}
              className={`inline-flex items-center gap-1.5 px-2.5 py-2 rounded-xl border text-xs font-bold transition ${
                cloudUser
                  ? 'border-emerald-200 dark:border-emerald-800 bg-emerald-50/70 dark:bg-emerald-950/40 text-emerald-800 dark:text-emerald-300 hover:bg-emerald-100'
                  : 'border-red-200 dark:border-red-800 bg-red-50/70 dark:bg-red-950/40 text-red-700 dark:text-red-300 hover:bg-red-100'
              }`}
              title={cloudUser ? 'Sortir de la sessió' : 'Iniciar sessió'}
            >
              {cloudUser ? <LogOut className="w-4 h-4" /> : <LogIn className="w-4 h-4" />}
              <span className="hidden sm:inline">{cloudUser ? 'Sortir' : 'Iniciar sessió'}</span>
            </button>
            <button
              onClick={() => setDarkMode((d) => !d)}
              className="p-2 rounded-xl border border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800"
              title="Canviar tema clar/fosc"
            >
              {darkMode ? <Sun className="w-4 h-4 text-amber-400" /> : <Moon className="w-4 h-4" />}
            </button>
          </div>
        </header>

        {/* Àrea de Lectura i Estudi (amplada màxima òptima per evitar fatiga visual) */}
        <main className={`flex-1 px-4 sm:px-6 lg:px-10 py-6 md:py-8 w-full mx-auto print:p-0 print:max-w-none ${activeView === 'manuals' ? 'max-w-7xl' : 'max-w-5xl'}`}>
          {navHistory.length > 0 && activeView !== 'home' && (
            <div className="print:hidden mb-4">
              <button
                type="button"
                onClick={handleGoBack}
                className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 px-3.5 py-1.5 text-xs font-extrabold text-slate-700 dark:text-slate-200 hover:border-red-400 shadow-xs transition"
              >
                <ArrowLeft className="w-3.5 h-3.5" />
                <span>Tornar enrere ({navHistory[navHistory.length - 1].label})</span>
              </button>
            </div>
          )}
          <AppErrorBoundary
            key={`${activeView}-${selectedTopicId}`}
            onResetHome={() => setActiveView('home')}
          >
          {activeView === 'home' ? (
            <HomeView
              topicsCount={TOPICS.length}
              dueReviewsCount={dueReviewsCount}
              dueMistakesCount={Object.values(progress.quizResults?.__mistakes || {}).filter(
                (m) => m && m.id && (!m.nextReviewAt || m.nextReviewAt <= new Date().toISOString().split('T')[0])
              ).length}
              dailyReviewStatus={getDailyReviewStatus(TOPICS.length, progress.dailyReviewHistory)}
              onOpenDailyReview={() => setShowDailyReview(true)}
              dailyNewsHistory={progress.dailyNewsHistory || {}}
              onSaveDailyNewsState={saveDailyNewsState}
              cloudUser={cloudUser}
              onSignIn={handleQuickGoogleLogin}
              onOpenTopic={(id) => handleSelectTopic(id)}
              onRecordQuestionOutcome={recordQuestionOutcome}
              calendarElement={
                <CalendarView
                  topics={TOPICS}
                  progress={progress}
                  onOpenTopic={(id, target) => handleSelectTopic(id, target)}
                  onOpenCalculations={(mode) => {
                    setCalcInitialMode(mode || 'all');
                    setActiveView('calculations');
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }}
                  onOpenCalcTricks={() => navigateWithHistory('calctricks')}
                  onOpenMistakesReview={() => {
                    setPracticeInitialTopicId(null);
                    setPracticeInitialTopicIds(null);
                    setPracticeInitialMistakesOnly(true);
                    navigateWithHistory('practice');
                  }}
                  onOpenKeyPoints={() => navigateWithHistory('keypoints')}
                  onAddWeakSubtopic={addWeakSubtopic}
                  onRemoveWeakSubtopic={removeWeakSubtopic}
                  onTogglePrintedSimulacrum={togglePrintedSimulacrum}
                  onMarkTopicReviewed={markTopicReviewed}
                  onCompleteTopicRound={completeTopicRound}
                  onScheduleTopic={scheduleTopicForDate}
                  onUnscheduleTopic={unscheduleTopicForDate}
                  onToggleDailyEmail={setDailyEmailEnabled}
                  cloudUser={cloudUser}
                  homeOnlyGrid={true}
                  onOpenFullCalendar={() => {
                    setActiveView('calendar');
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }}
                  onStartReviewedTopicsTest={(topicIds) => {
                    setPracticeInitialTopicId(null);
                    setPracticeInitialTopicIds(topicIds);
                    navigateWithHistory('practice');
                  }}
                />
              }
              onNavigate={(view) => {
                if (view === 'practice-mistakes') {
                  setPracticeInitialTopicId(null);
                  setPracticeInitialTopicIds(null);
                  setPracticeInitialMistakesOnly(true);
                  navigateWithHistory('practice');
                  return;
                }
                if (view === 'practice') {
                  setPracticeInitialMistakesOnly(false);
                }
                navigateWithHistory(view);
              }}
            />
          ) : activeView === 'dashboard' ? (
            <DashboardView
              topics={TOPICS}
              progress={progress}
              onSelectTopic={(id) => handleSelectTopic(id, null)}
              onToggleTopicMark={setTopicMark}
              onMarkTopicReviewed={markTopicReviewed}
              onResetProgress={resetAllProgress}
            />
          ) : activeView === 'calendar' ? (
            <CalendarView
              topics={TOPICS}
              progress={progress}
              onOpenTopic={(id, target) => handleSelectTopic(id, target)}
              onOpenCalculations={(mode) => {
                setCalcInitialMode(mode || 'all');
                setActiveView('calculations');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              onOpenCalcTricks={() => navigateWithHistory('calctricks')}
              onOpenMistakesReview={() => {
                setPracticeInitialTopicId(null);
                setPracticeInitialTopicIds(null);
                setPracticeInitialMistakesOnly(true);
                navigateWithHistory('practice');
              }}
              onOpenKeyPoints={() => navigateWithHistory('keypoints')}
              onAddWeakSubtopic={addWeakSubtopic}
              onRemoveWeakSubtopic={removeWeakSubtopic}
              onTogglePrintedSimulacrum={togglePrintedSimulacrum}
              onMarkTopicReviewed={markTopicReviewed}
              onCompleteTopicRound={completeTopicRound}
              onCompleteFirstRoundAll={() => completeFirstRoundAll(TOPICS.map((t) => t.id))}
              onScheduleTopic={scheduleTopicForDate}
              onUnscheduleTopic={unscheduleTopicForDate}
              onToggleDailyEmail={setDailyEmailEnabled}
              cloudUser={cloudUser}
              onStartReviewedTopicsTest={(topicIds) => {
                setPracticeInitialTopicId(null);
                setPracticeInitialTopicIds(topicIds);
                navigateWithHistory('practice');
              }}
            />
          ) : activeView === 'quickstudy' ? (
            <QuickStudyView
              topics={TOPICS}
              progress={progress}
              onToggleDifficultPage={toggleDifficultPage}
              onTrainReadingPace={trainReadingPace}
              onOpenTopic={(id) => handleSelectTopic(id, null)}
            />
          ) : activeView === 'practice' ? (
            <PracticeTestView
              topics={TOPICS}
              initialTopicId={practiceInitialTopicId}
              initialTopicIds={practiceInitialTopicIds}
              initialMistakesOnly={practiceInitialMistakesOnly}
              reviewHistory={progress.reviewHistory || {}}
              spacedRepetition={progress.spacedRepetition || {}}
              resumeSessionData={remotePracticeResume}
              onUpdatePracticeResume={(pState) => {
                practiceResumeRef.current = pState;
                publishResumeState(pState);
              }}
              onGoBack={navHistory.length > 0 ? handleGoBack : null}
              backLabel={navHistory.length > 0 ? navHistory[navHistory.length - 1].label : ''}
              userMistakes={progress.quizResults?.__mistakes || {}}
              quizResults={progress.quizResults || {}}
              topicRounds={progress.topicRounds || {}}
              personalizedQuestions={personalizedQuestions}
              onClearMistake={clearUserMistake}
              onRecordQuestionOutcome={recordQuestionOutcome}
              onSaveQuizScore={saveQuizScore}
              onOpenTopicSummary={(id) => handleSelectTopic(id, null)}
              onOpenOfficialManual={(topicNum, searchQuery = '') => {
                setManualOverlayTarget({ topicNumber: topicNum, searchQuery, _ts: Date.now() });
              }}
            />
          ) : activeView === 'calculations' ? (
            <CalculationsView
              initialMode={calcInitialMode}
              fridayHistory={progress.fridayCalcHistory || []}
              userMistakes={progress.quizResults?.__mistakes || {}}
              onSaveFridaySession={saveFridayCalcSession}
              onOpenOfficialManual={(topicNum, searchQuery = '') => {
                setManualOverlayTarget({ topicNumber: topicNum, searchQuery, _ts: Date.now() });
              }}
            />
          ) : activeView === 'calctricks' ? (
            <CalcTricksView
              onOpenCalculations={() => {
                setCalcInitialMode('all');
                navigateWithHistory('calculations');
              }}
            />
          ) : activeView === 'keypoints' ? (
            <KeyPointsView
              onSelectTopic={(id) => handleSelectTopic(id, null)}
              userMistakes={progress.quizResults?.__mistakes || {}}
              quizResults={progress.quizResults || {}}
              topicRounds={progress.topicRounds || {}}
              personalizedQuestions={personalizedQuestions}
              onClearMistake={clearUserMistake}
              onOpenOfficialManual={(topicNum, searchQuery = '') => {
                setManualOverlayTarget({ topicNumber: topicNum, searchQuery, _ts: Date.now() });
              }}
            />
          ) : activeView === 'mnemonics' ? (
            <MnemonicsView
              topics={TOPICS}
              onSelectTopic={(id, target = null) => handleSelectTopic(id, target)}
            />
          ) : activeView === 'manuals' ? (
            <ManualsView
              initialManualTopicNumber={manualTopicTarget}
              cloudAnnotations={progress.manualAnnotations || {}}
              onUpdateCloudAnnotation={setManualAnnotation}
              onOpenTopicSummary={(topicNum) => {
                const found = TOPICS.find((t) => t.number === topicNum);
                if (found) handleSelectTopic(found.id, null);
              }}
            />
          ) : activeView === 'audio' ? (
            <AudioSummariesView
              topics={TOPICS}
              onOpenTopic={(id, target) => handleSelectTopic(id, target)}
            />
          ) : activeView === 'classes' ? (
            <ClassesView topics={TOPICS} user={cloudUser} />
          ) : activeView === 'group' ? (
            <GroupStudyView
              user={cloudUser}
              groupProfiles={groupProfiles}
              topicsCount={TOPICS.length}
              syncStatus={syncStatus}
              authError={authError}
              onClearError={() => setAuthError('')}
              dailyReviewHistory={progress.dailyReviewHistory || {}}
            />
          ) : (
            <TopicView
              topic={currentTopic}
              progress={progress}
              initialTarget={topicTarget}
              extraQuestions={dailyQuestionsByTopic[currentTopic.id] || []}
              onSetPageMark={setPageMark}
              onSetTopicMark={setTopicMark}
              onToggleDifficultPage={toggleDifficultPage}
              onCompleteTopicRound={completeTopicRound}
              onMarkTopicReviewed={markTopicReviewed}
              onOpenPracticeForTopic={(tId) => {
                pushCurrentLocation();
                setPracticeInitialTopicId(tId);
                setActiveView('practice');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              onSaveQuizScore={saveQuizScore}
              onRecordQuestionOutcome={recordQuestionOutcome}
              onOpenOfficialManual={(topicNum, searchQuery = '') => {
                setManualOverlayTarget({ topicNumber: topicNum, searchQuery, _ts: Date.now() });
              }}
            />
          )}
          </AppErrorBoundary>
        </main>
      </div>

      <DailyReviewModal
        topics={TOPICS}
        isOpen={showDailyReview}
        cloudUser={cloudUser}
        dailyReviewHistory={progress.dailyReviewHistory || {}}
        onSaveDailyHistory={saveDailyReviewHistory}
        onOpenOfficialManual={(topicNum, searchQuery = '') => {
          setManualOverlayTarget({ topicNumber: topicNum, searchQuery, _ts: Date.now() });
        }}
        onClose={() => {
          setShowDailyReview(false);
          try {
            const st = getDailyReviewStatus(TOPICS.length);
            sessionStorage.setItem('bombers_daily_review_dismissed_date', st.iso);
          } catch {}
        }}
        onRecordQuestionOutcome={recordQuestionOutcome}
      />

      {/* Finestra sobreposada del Manual Oficial per no perdre el test ni la pregunta actual */}
      {manualOverlayTarget && (
        <div className="fixed inset-0 z-[70] bg-slate-950/75 backdrop-blur-xs overflow-y-auto p-2 sm:p-5">
          <div className="max-w-6xl mx-auto rounded-3xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 shadow-2xl overflow-hidden">
            <div className="sticky top-0 z-20 flex items-center justify-between gap-3 bg-white dark:bg-slate-900 border-b border-slate-200 dark:border-slate-800 px-4 py-3">
              <button
                type="button"
                onClick={() => setManualOverlayTarget(null)}
                className="inline-flex items-center gap-2 rounded-xl bg-red-600 hover:bg-red-700 text-white px-4 py-2 text-xs font-extrabold shadow-xs transition"
              >
                <ArrowLeft className="w-4 h-4" />
                <span>Tancar i tornar a la pregunta</span>
              </button>
              <button
                type="button"
                onClick={() => setManualOverlayTarget(null)}
                className="p-2 rounded-xl text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-800"
                title="Tancar manual"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="p-3 sm:p-5">
              <ManualsView
                initialManualTopicNumber={manualOverlayTarget}
                cloudAnnotations={progress.manualAnnotations || {}}
                onUpdateCloudAnnotation={setManualAnnotation}
                onOpenTopicSummary={(topicNum) => {
                  setManualOverlayTarget(null);
                  const found = TOPICS.find((t) => t.number === topicNum);
                  if (found) handleSelectTopic(found.id, null);
                }}
              />
            </div>
          </div>
        </div>
      )}

      {/* Missatge emergent per reprendre exactament el punt d'un altre dispositiu */}
      {resumePrompt && (
        <div
          onClick={() => {
            try {
              if (resumePrompt?.updatedAt) {
                localStorage.setItem('bombers_last_remote_resume_at', String(resumePrompt.updatedAt));
              }
            } catch {}
            setResumePrompt(null);
          }}
          className="print:hidden fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 backdrop-blur-xs p-4"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="max-w-md w-full rounded-3xl border border-indigo-200 dark:border-indigo-900 bg-white dark:bg-slate-900 p-6 shadow-2xl space-y-4"
          >
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-indigo-100 dark:bg-indigo-950/60 text-indigo-700 dark:text-indigo-300 flex items-center justify-center shrink-0">
                <Flame className="w-5 h-5" />
              </div>
              <div>
                <span className="text-[11px] font-extrabold uppercase tracking-wider text-indigo-600 dark:text-indigo-400">
                  {resumePrompt.isRemoteDevice
                    ? `Últim punt a l'altre dispositiu (${resumePrompt.deviceLabel || 'Altre dispositiu'})`
                    : 'Benvingut de nou'}
                </span>
                <h3 className="text-base font-extrabold text-slate-900 dark:text-white">
                  Vols reprendre exactament on ho havies deixat?
                </h3>
              </div>
            </div>

            <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
              Últim punt guardat: <strong>{resumePrompt.label}</strong>.
            </p>

            <div className="flex flex-col sm:flex-row gap-2 pt-1">
              <button
                onClick={() => {
                  const target = resumePrompt;
                  try {
                    if (target?.updatedAt) {
                      localStorage.setItem('bombers_last_remote_resume_at', String(target.updatedAt));
                    }
                  } catch {}
                  setResumePrompt(null);
                  if (target.view === 'practice' && target.practiceSession) {
                    setPracticeInitialTopicId(null);
                    setRemotePracticeResume({ ...target.practiceSession, _ts: Date.now() });
                    setActiveView('practice');
                  } else if (target.view === 'topic' && target.topicId) {
                    const topicTargetArg =
                      target.topicTab === 'quiz'
                        ? 'quiz'
                        : target.topicPage
                        ? `page:${target.topicPage}`
                        : target.target || null;
                    handleSelectTopic(target.topicId, topicTargetArg);
                  } else {
                    setActiveView(target.view);
                  }
                  if (target.scrollY > 0) {
                    setTimeout(() => {
                      window.scrollTo({ top: target.scrollY, behavior: 'smooth' });
                    }, 180);
                  }
                }}
                className="flex-1 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white px-4 py-2.5 text-xs font-extrabold shadow-sm"
              >
                Reprendre exactament allà →
              </button>
              <button
                type="button"
                onClick={() => {
                  try {
                    if (resumePrompt?.updatedAt) {
                      localStorage.setItem('bombers_last_remote_resume_at', String(resumePrompt.updatedAt));
                    }
                  } catch {}
                  setResumePrompt(null);
                }}
                className="rounded-xl border border-slate-200 dark:border-slate-700 px-4 py-2.5 text-xs font-bold text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800"
              >
                Quedar-me aquí
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Missatge emergent si porta una estona navegant sense haver iniciat sessió */}
      {showAuthReminder && !cloudUser && (
        <div
          onClick={dismissAuthReminder}
          className="print:hidden fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 backdrop-blur-xs p-4"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="max-w-md w-full rounded-3xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 shadow-2xl space-y-4"
          >
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-amber-100 dark:bg-amber-950/60 text-amber-700 dark:text-amber-300 flex items-center justify-center shrink-0">
                <AlertTriangle className="w-5 h-5" />
              </div>
              <h3 className="text-base font-extrabold text-slate-900 dark:text-white">
                No has iniciat sessió
              </h3>
            </div>

            <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
              Ara mateix <strong>no s&apos;està guardant el teu avanç al núvol</strong> i <strong>no rebràs les notificacions de la regla de l&apos;oblit</strong> sobre què et toca estudiar cada dia.
            </p>

            <div className="flex flex-col sm:flex-row gap-2 pt-1">
              <button
                onClick={handleQuickGoogleLogin}
                className="flex-1 rounded-xl bg-red-600 hover:bg-red-700 text-white px-4 py-2.5 text-xs font-extrabold shadow-sm"
              >
                Iniciar Sessió amb Google
              </button>
              <button
                type="button"
                onClick={dismissAuthReminder}
                className="rounded-xl border border-slate-200 dark:border-slate-700 px-4 py-2.5 text-xs font-bold text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800"
              >
                Continuar sense sessió
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Botó flotant de recàrrega quan hi ha una nova versió de l'app */}
      {updateAvailable && (
        <div className="print:hidden fixed bottom-5 left-5 z-50 flex items-center gap-3 rounded-2xl border border-red-300 dark:border-red-800 bg-white dark:bg-slate-900 px-4 py-3 shadow-2xl">
          <span className="text-xs font-extrabold text-slate-900 dark:text-white">
            Nova actualització disponible
          </span>
          <button
            onClick={handleApplyUpdate}
            className="rounded-xl bg-red-600 hover:bg-red-700 text-white px-3 py-1.5 text-xs font-extrabold shadow-sm"
          >
            Recarregar
          </button>
        </div>
      )}

      {/* Targetes informatives quan hi ha canvis importants d'estructura o contingut */}
      {importantRelease && (
        <div
          onClick={dismissImportantRelease}
          className="print:hidden fixed inset-0 z-50 flex items-center justify-center bg-slate-950/65 backdrop-blur-xs p-4"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="max-w-xl w-full rounded-3xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 shadow-2xl space-y-4 max-h-[88vh] overflow-y-auto"
          >
            <div className="flex items-center justify-between gap-3">
              <div>
                <span className="text-[11px] font-extrabold uppercase tracking-wider text-red-600 dark:text-red-400">
                  Versió {importantRelease.version}
                </span>
                <h3 className="text-lg font-extrabold text-slate-900 dark:text-white">
                  {importantRelease.title || 'Novetats importants a l’aplicació'}
                </h3>
              </div>
            </div>

            <div className="space-y-3">
              {importantRelease.cards.map((card, idx) => (
                <div
                  key={idx}
                  className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950/60 p-4 space-y-1"
                >
                  {card.tag && (
                    <span className="inline-block text-[10px] font-extrabold uppercase tracking-wider px-2 py-0.5 rounded-full bg-red-100 dark:bg-red-950/60 text-red-700 dark:text-red-300">
                      {card.tag}
                    </span>
                  )}
                  <h4 className="text-sm font-extrabold text-slate-900 dark:text-white">
                    {card.title}
                  </h4>
                  <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                    {card.description}
                  </p>
                </div>
              ))}
            </div>

            <div className="flex flex-wrap justify-end gap-2 pt-1">
              {updateAvailable && (
                <button
                  onClick={() => {
                    dismissImportantRelease();
                    handleApplyUpdate();
                  }}
                  className="rounded-xl bg-red-600 hover:bg-red-700 text-white px-4 py-2.5 text-xs font-extrabold shadow-sm"
                >
                  Recarregar i actualitzar ara
                </button>
              )}
              <button
                onClick={dismissImportantRelease}
                className="rounded-xl bg-slate-900 dark:bg-white text-white dark:text-slate-900 px-4 py-2.5 text-xs font-extrabold"
              >
                Entès, continuar
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Modal d'instal·lació PWA i estudi offline */}
      {showInstallModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/70 backdrop-blur-sm p-4">
          <div className="w-full max-w-md rounded-3xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 shadow-2xl p-6 space-y-4">
            <div className="flex items-start justify-between gap-3">
              <div className="flex items-center gap-2.5">
                <div className="h-10 w-10 rounded-2xl bg-red-600/15 text-red-600 flex items-center justify-center">
                  <Download className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-base font-extrabold text-slate-900 dark:text-white">
                    Instal·lar App i Estudi Offline
                  </h3>
                  <p className="text-xs text-slate-500 dark:text-slate-400">
                    Disponible a mòbil, tauleta i ordinador
                  </p>
                </div>
              </div>
              <button
                onClick={() => setShowInstallModal(false)}
                className="p-1.5 rounded-lg text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="rounded-2xl border border-emerald-200 dark:border-emerald-900/60 bg-emerald-50/80 dark:bg-emerald-950/30 p-3.5 text-xs text-emerald-900 dark:text-emerald-200 space-y-1">
              <p className="font-extrabold">Què funciona sense connexió?</p>
              <p className="leading-relaxed">
                Tot el temari (34 temes), resums, càlculs, regles mnemotècniques, tests locals, Pomodoro i qualsevol manual PDF que hagis obert un cop queden desats al dispositiu.
              </p>
            </div>

            <div className="space-y-2.5 text-xs sm:text-sm text-slate-600 dark:text-slate-300">
              <div className="rounded-xl border border-slate-200 dark:border-slate-800 p-3">
                <p className="font-extrabold text-slate-900 dark:text-white mb-0.5">iPhone / iPad (Safari)</p>
                <p>Toca el botó <strong>Compartir</strong> (quadrat amb fletxa amunt) i selecciona <strong>&laquo;Afegir a la pantalla d&apos;inici&raquo;</strong>.</p>
              </div>
              <div className="rounded-xl border border-slate-200 dark:border-slate-800 p-3">
                <p className="font-extrabold text-slate-900 dark:text-white mb-0.5">Android / Chrome / Edge</p>
                <p>Obre el menú del navegador (⋮) i toca <strong>&laquo;Instal·lar aplicació&raquo;</strong> o <strong>&laquo;Afegir a la pantalla d&apos;inici&raquo;</strong>.</p>
              </div>
            </div>

            <div className="flex justify-end">
              <button
                onClick={() => setShowInstallModal(false)}
                className="rounded-xl bg-slate-900 dark:bg-white text-white dark:text-slate-900 px-4 py-2.5 text-xs font-extrabold"
              >
                Entès
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Temporitzador Pomodoro persistent */}
      <PomodoroWidget
        activeTopic={currentTopic}
        activeView={activeView}
        onLogSession={logPomodoroSession}
        todayMinutes={
          (progress.pomodoroStats &&
            progress.pomodoroStats.minutesByDay &&
            progress.pomodoroStats.minutesByDay[new Date().toISOString().split('T')[0]]) ||
          0
        }
      />
    </div>
  );
}
