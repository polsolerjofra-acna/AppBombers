const { onSchedule } = require('firebase-functions/v2/scheduler');
const admin = require('firebase-admin');
const nodemailer = require('nodemailer');

admin.initializeApp();
const db = admin.firestore();

const APP_BASE_URL = process.env.APP_BASE_URL || 'https://appbombers-d22ed.web.app/';

function getMadridTodayISO() {
  const parts = new Intl.DateTimeFormat('en-CA', {
    timeZone: 'Europe/Madrid',
    year: 'numeric',
    month: '2-digit',
    day: '2-digit'
  }).formatToParts(new Date());
  const map = Object.fromEntries(parts.map((p) => [p.type, p.value]));
  return `${map.year}-${map.month}-${map.day}`;
}

// 1. Avisos diaris per correu electrònic a les 08:00 AM (Europe/Madrid)
exports.dailyStudyEmailReminder = onSchedule(
  { schedule: '0 8 * * *', timeZone: 'Europe/Madrid' },
  async () => {
    const todayISO = getMadridTodayISO();
    const smtpUser = process.env.SMTP_USER;
    const smtpPass = process.env.SMTP_PASS;
    if (!smtpUser || !smtpPass) {
      console.log('SMTP_USER / SMTP_PASS no configurats.');
      return;
    }

    const transporter = nodemailer.createTransport({
      service: 'gmail',
      auth: { user: smtpUser, pass: smtpPass }
    });

    const profilesSnap = await db.collection('studyProfiles').get();
    for (const profDoc of profilesSnap.docs) {
      const uid = profDoc.id;
      const prof = profDoc.data();
      const privSnap = await db.collection('studyProfiles').doc(uid).collection('private').doc('progress').get();
      if (!privSnap.exists) continue;
      const priv = privSnap.data() || {};
      if (priv.dailyEmailEnabled === false || !priv.email) continue;

      const spaced = priv.spacedRepetition || {};
      const plan = (priv.studyPlan || {})[todayISO] || [];
      const rounds = priv.topicRounds || {};
      const dueIds = Object.entries(spaced)
        .filter(([, sp]) => sp?.nextReviewAt && sp.nextReviewAt <= todayISO)
        .map(([id]) => id);
      const allIds = Array.from(new Set([...dueIds, ...plan]));

      // Comprovem si avui s'han generat preguntes personalitzades de reforç
      const persSnap = await db.collection('studyProfiles').doc(uid).collection('private').doc('personalizedQuestions').get();
      const persItems = persSnap.exists ? (persSnap.data()?.items || []) : [];
      const todayPersCount = persItems.filter((it) => it?.createdDate === todayISO).length;

      if (allIds.length === 0 && todayPersCount === 0) continue;

      const links = allIds
        .map((id) => {
          const vista = (rounds[id] || 0) >= 1 ? 'summary' : 'manual';
          return `<li><a href="${APP_BASE_URL}?tema=${encodeURIComponent(id)}&vista=${vista}">${id}</a></li>`;
        })
        .join('');

      const persHtml =
        todayPersCount > 0
          ? `<p><strong>Reforç intel·ligent:</strong> tens ${todayPersCount} pregunta(es) nova(es) adaptada(es) als conceptes que has fallat recentment (seguint la regla de l'oblit) disponibles als Tests de Pràctica.</p>`
          : '';

      await transporter.sendMail({
        from: smtpUser,
        to: priv.email,
        subject: `AppBombers · Repàs d'avui (${todayISO})`,
        html: `<p>Bon dia ${prof.displayName || ''},</p>${allIds.length > 0 ? `<p>Avui toca repassar:</p><ul>${links}</ul>` : ''}${persHtml}<p><a href="${APP_BASE_URL}">Obrir AppBombers</a></p>`
      });
    }
  }
);

function diffDaysISO(fromISO, toISO) {
  if (!fromISO || !toISO) return 999;
  const a = new Date(`${fromISO}T00:00:00Z`).getTime();
  const b = new Date(`${toISO}T00:00:00Z`).getTime();
  if (Number.isNaN(a) || Number.isNaN(b)) return 999;
  return Math.round((b - a) / 86400000);
}

// 2. Generació diària personalitzada a les 07:30 AM (Europe/Madrid):
//    Analitza les errades de cada usuari segons la regla de l'oblit (nextReviewAt <= avui)
//    i crea preguntes noves del MATEIX concepte preguntat d'una altra manera,
//    amb límit diari i diversitat per tema per no saturar els tests.
exports.dailyGeneratePersonalizedMistakeQuestions = onSchedule(
  { schedule: '30 7 * * *', timeZone: 'Europe/Madrid' },
  async () => {
    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey) {
      console.log('GEMINI_API_KEY no configurada.');
      return;
    }
    const todayISO = getMadridTodayISO();
    const profilesSnap = await db.collection('studyProfiles').get();

    for (const profDoc of profilesSnap.docs) {
      const uid = profDoc.id;
      const privSnap = await db.collection('studyProfiles').doc(uid).collection('private').doc('progress').get();
      if (!privSnap.exists) continue;
      const priv = privSnap.data() || {};
      const mistakes = Object.values((priv.quizResults && priv.quizResults.__mistakes) || {});
      if (mistakes.length === 0) continue;

      const persRef = db.collection('studyProfiles').doc(uid).collection('private').doc('personalizedQuestions');
      const persSnap = await persRef.get();
      const prevData = persSnap.exists ? (persSnap.data() || {}) : {};
      const existingItems = Array.isArray(prevData.items) ? prevData.items : [];
      const conceptMeta = { ...(prevData.conceptMeta || {}) };

      // Només conceptes que toquen per regla de l'oblit i sense repetir massa sovint (>= 3 dies des de l'última generació)
      const candidates = mistakes
        .filter((m) => {
          if (!m || !m.id || !m.question) return false;
          if (m.nextReviewAt && m.nextReviewAt > todayISO) return false;
          const lastGen = conceptMeta[m.id]?.lastGeneratedAt;
          if (lastGen && diffDaysISO(lastGen, todayISO) < 3) return false;
          return true;
        })
        .sort((a, b) => (b.count || 1) - (a.count || 1));

      if (candidates.length === 0) continue;

      // Màxim 4 conceptes per dia i màxim 1 concepte per tema per garantir varietat
      const selected = [];
      const usedTopics = new Set();
      for (const m of candidates) {
        const tKey = m.topicId || `tema-${m.topicNumber || 0}`;
        if (usedTopics.has(tKey)) continue;
        usedTopics.add(tKey);
        selected.push(m);
        if (selected.length >= 4) break;
      }

      const newItems = [];
      for (const m of selected) {
        const prompt = `Un opositor a Bombers de la Generalitat ha fallat aquesta pregunta del ${m.topicTitle || m.topicId || 'temari'}:
Pregunta original: "${m.question}"
Resposta correcta: "${m.correctAnswer || ''}"
Explicació: "${m.explanation || ''}"

Crea EXACTAMENT 1 pregunta test NOVA en català que avaluï el MATEIX concepte jurídic o tècnic, però formulat d'una manera completament diferent (ex. canviant l'enfocament, plantejant un cas pràctic, preguntant per l'excepció o la relació inversa) per comprovar si realment ha entès el concepte.
Retorna únicament un objecte JSON: {"difficulty":"Mitjà","question":"...","options":["A","B","C","D"],"correctIndex":0,"explanation":"..."}`;

        try {
          const resp = await fetch(
            `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${apiKey}`,
            {
              method: 'POST',
              headers: { 'Content-Type': 'application/json' },
              body: JSON.stringify({
                contents: [{ parts: [{ text: prompt }] }],
                generationConfig: { responseMimeType: 'application/json' }
              })
            }
          );
          if (!resp.ok) continue;
          const data = await resp.json();
          const raw = data?.candidates?.[0]?.content?.parts?.[0]?.text || '{}';
          const parsed = JSON.parse(raw);
          if (!parsed?.question || !Array.isArray(parsed.options) || parsed.options.length !== 4) continue;

          newItems.push({
            id: `pers-${todayISO}-${String(m.id).replace(/[^a-zA-Z0-9_-]/g, '').slice(0, 32)}`,
            topic: Number(m.topicNumber || 0),
            topicId: m.topicId || `tema-${m.topicNumber || 0}`,
            conceptSourceId: m.id,
            nextReviewAt: m.nextReviewAt || todayISO,
            reviewStage: Number(m.reviewStage || 0),
            createdDate: todayISO,
            isPersonalizedConcept: true,
            difficulty: parsed.difficulty || 'Mitjà',
            question: parsed.question,
            options: parsed.options,
            correctIndex: Number(parsed.correctIndex || 0),
            explanation: parsed.explanation || m.explanation || ''
          });

          conceptMeta[m.id] = {
            lastGeneratedAt: todayISO,
            reviewStage: Number(m.reviewStage || 0)
          };
        } catch {
          // Ignora errors puntuals d'una pregunta
        }
      }

      if (newItems.length > 0) {
        const mergedItems = [...newItems, ...existingItems].slice(0, 60);
        await persRef.set(
          {
            items: mergedItems,
            conceptMeta,
            updatedAt: admin.firestore.FieldValue.serverTimestamp()
          },
          { merge: true }
        );
      }
    }
  }
);

// 2. Generació diària de 5 preguntes noves per tema a les 01:00 AM (Europe/Madrid)
exports.dailyGenerateQuestions = onSchedule(
  { schedule: '0 1 * * *', timeZone: 'Europe/Madrid' },
  async () => {
    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey) {
      console.log('GEMINI_API_KEY no configurada.');
      return;
    }
    const todayISO = getMadridTodayISO();
    for (let num = 1; num <= 34; num++) {
      const topicId = `tema-${num}`;
      const resp = await fetch(
        `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${apiKey}`,
        {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            contents: [{ parts: [{ text: `Genera 5 preguntes test en català d'oposicions de Bombers de la Generalitat per al Tema ${num} (almenys 3 "punyeteres" amb dues opcions gairebé idèntiques diferenciades només per un petit detall decisiu: termini, òrgan, excepció legal o procedimental) en format JSON array [{"difficulty":"Mitjà","question":"...","options":["A","B","C","D"],"correctIndex":0,"explanation":"..."}].` }] }],
            generationConfig: { responseMimeType: 'application/json' }
          })
        }
      );
      if (!resp.ok) continue;
      const data = await resp.json();
      const raw = data?.candidates?.[0]?.content?.parts?.[0]?.text || '[]';
      let list = [];
      try {
        list = JSON.parse(raw);
      } catch {
        continue;
      }
      const batch = db.batch();
      list.slice(0, 5).forEach((q, idx) => {
        if (!q?.question || !Array.isArray(q.options) || q.options.length !== 4) return;
        const ref = db.collection('dailyQuestions').doc(topicId).collection('questions').doc(`${todayISO}-${idx + 1}`);
        batch.set(ref, {
          ...q,
          createdDate: todayISO,
          createdAt: admin.firestore.FieldValue.serverTimestamp()
        });
      });
      await batch.commit();
    }
  }
);
