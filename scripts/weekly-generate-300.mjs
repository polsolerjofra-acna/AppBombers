import fs from 'node:fs';
import path from 'node:path';
import admin from 'firebase-admin';

const FIREBASE_SERVICE_ACCOUNT = process.env.FIREBASE_SERVICE_ACCOUNT;
const GEMINI_API_KEY = process.env.GEMINI_API_KEY;
const START_TOPIC = Number(process.env.START_TOPIC || 1);
const END_TOPIC = Number(process.env.END_TOPIC || 34);
const TARGET_PER_TOPIC = Number(process.env.TARGET_PER_TOPIC || 300);
const CHUNK_SIZE = 30;

if (!FIREBASE_SERVICE_ACCOUNT || !GEMINI_API_KEY) {
  console.error('Cal definir FIREBASE_SERVICE_ACCOUNT i GEMINI_API_KEY.');
  process.exit(1);
}

const serviceAccount = JSON.parse(FIREBASE_SERVICE_ACCOUNT);
if (!admin.apps.length) {
  admin.initializeApp({
    credential: admin.credential.cert(serviceAccount)
  });
}
const db = admin.firestore();

function getMadridWeekKey() {
  const parts = new Intl.DateTimeFormat('en-CA', {
    timeZone: 'Europe/Madrid',
    year: 'numeric',
    month: '2-digit',
    day: '2-digit'
  }).formatToParts(new Date());
  const map = Object.fromEntries(parts.map((p) => [p.type, p.value]));
  return `${map.year}-${map.month}-${map.day}`;
}

function loadTopicCatalog() {
  const indexFile = path.resolve(process.cwd(), 'src/data/index.js');
  const rawIndex = fs.readFileSync(indexFile, 'utf8');
  const importRegex = /import\s+\{\s*(\w+)\s*\}\s+from\s+'\.\/topics\/([^']+)';/g;
  const catalog = [];
  let m;
  while ((m = importRegex.exec(rawIndex)) !== null) {
    const filePath = path.resolve(process.cwd(), 'src/data/topics', m[2]);
    if (!fs.existsSync(filePath)) continue;
    const content = fs.readFileSync(filePath, 'utf8');
    const idMatch = content.match(/id:\s*'([^']+)'/);
    const numMatch = content.match(/number:\s*(\d+)/);
    const titleMatch = content.match(/title:\s*'([^']+)'/);
    if (idMatch && numMatch && titleMatch) {
      catalog.push({
        id: idMatch[1],
        number: Number(numMatch[1]),
        title: titleMatch[1]
      });
    }
  }
  return catalog.sort((a, b) => a.number - b.number);
}

const FOCUS_ANGLES = [
  'Conceptes fonamentals, definicions exactes i classificacions bàsiques del tema.',
  'Casos pràctics i supòsits reals d’intervenció o servei amb presa de decisions.',
  'Trampes literals ("punyeteres") de terminis, òrgans competents, excepcions o paraules clau.',
  'Xifres, llindars numèrics, proporcions, cabals, pressions, distàncies o quotes exactes.',
  'Comparatives entre dues figures, lleis, procediments o materials fàcils de confondre.',
  'Problemes de càlcul aplicat o raonament tècnic pas a pas amb distractors d’errors típics.',
  'Procediments operatius, protocols de seguretat, EPIs i coordinació en emergències.',
  'Competències, jerarquia, règim disciplinari/sancionador, delegacions i suplències.',
  'Situacions límit, avaries, fallades d’equip, condicions extremes o escenaris atípics.',
  'Repàs global integrador estil simulacre oficial d’oposició de Bombers de la Generalitat.'
];

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

async function generateChunk(topic, chunkIdx, count) {
  const angle = FOCUS_ANGLES[chunkIdx % FOCUS_ANGLES.length];
  const prompt = `Genera exactament ${count} preguntes tipus test noves i variades (sense repetir-se entre elles) d'oposició de Bombers de la Generalitat en català sobre el "Tema ${topic.number}: ${topic.title}".
ENFOCAMENT ESPECÍFIC D'AQUEST BLOC (#${chunkIdx + 1}): ${angle}
REQUISITS:
- Estil oficial d'oposició de Bombers de la Generalitat: rigor tècnic/normatiu, opcions plausibles i distractors precisos.
- En temes de ciències/càlcul (Física T9, Química T10, Electricitat T11, Instal·lacions T12, Hidràulica T13, Cartografia T14), inclou problemes numèrics realistes resolts a l'explicació.
- No mencionis mai cap aplicació externa ni simulacre comercial.
Retorna NOMÉS un JSON array vàlid amb ${count} objectes amb aquest esquema exacte:
[{"difficulty":"Fàcil|Mitjà|Difícil","question":"...","options":["A","B","C","D"],"correctIndex":0,"explanation":"..."}]`;

  for (let attempt = 1; attempt <= 4; attempt++) {
    try {
      const resp = await fetch(
        `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${GEMINI_API_KEY}`,
        {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            contents: [{ parts: [{ text: prompt }] }],
            generationConfig: {
              responseMimeType: 'application/json',
              temperature: 0.85
            }
          })
        }
      );

      if (resp.status === 429 || resp.status >= 500) {
        const waitMs = 2500 * attempt;
        console.warn(`Retry ${attempt} per ${topic.id} bloc ${chunkIdx + 1} (HTTP ${resp.status})`);
        await sleep(waitMs);
        continue;
      }
      if (!resp.ok) {
        console.error(`Error Gemini ${resp.status} per ${topic.id} bloc ${chunkIdx + 1}`);
        return [];
      }

      const data = await resp.json();
      const rawText = data?.candidates?.[0]?.content?.parts?.[0]?.text || '[]';
      const parsed = JSON.parse(rawText);
      if (!Array.isArray(parsed)) return [];
      return parsed.filter(
        (q) =>
          q &&
          typeof q.question === 'string' &&
          q.question.trim().length > 10 &&
          Array.isArray(q.options) &&
          q.options.length === 4 &&
          Number.isInteger(Number(q.correctIndex)) &&
          Number(q.correctIndex) >= 0 &&
          Number(q.correctIndex) <= 3
      );
    } catch (err) {
      if (attempt < 4) {
        await sleep(2000 * attempt);
      } else {
        console.error(`Error parse/xarxa ${topic.id} bloc ${chunkIdx + 1}:`, err?.message);
      }
    }
  }
  return [];
}

async function processTopic(topic, weekKey) {
  const numChunks = Math.ceil(TARGET_PER_TOPIC / CHUNK_SIZE);
  const collected = [];
  const seenQuestions = new Set();

  // Executem en paral·lel controlat (2 blocs a la vegada per no saturar quota)
  for (let i = 0; i < numChunks; i += 2) {
    const batchPromises = [generateChunk(topic, i, CHUNK_SIZE)];
    if (i + 1 < numChunks) {
      batchPromises.push(generateChunk(topic, i + 1, CHUNK_SIZE));
    }
    const results = await Promise.all(batchPromises);
    for (const chunkList of results) {
      for (const q of chunkList) {
        const norm = q.question.trim().toLowerCase();
        if (!seenQuestions.has(norm)) {
          seenQuestions.add(norm);
          collected.push(q);
        }
      }
    }
    await sleep(400);
  }

  const finalQuestions = collected.slice(0, TARGET_PER_TOPIC);
  if (finalQuestions.length === 0) {
    console.warn(`Cap pregunta vàlida generada per ${topic.id}`);
    return 0;
  }

  // Firestore batch màxim 500 escriptures (300 cap en 1 batch, però paginem a 400 per seguretat)
  for (let offset = 0; offset < finalQuestions.length; offset += 400) {
    const slice = finalQuestions.slice(offset, offset + 400);
    const batch = db.batch();
    slice.forEach((q, idx) => {
      const globalIdx = offset + idx + 1;
      const docRef = db
        .collection('dailyQuestions')
        .doc(topic.id)
        .collection('questions')
        .doc(`${weekKey}-w-${globalIdx}`);
      batch.set(docRef, {
        difficulty: q.difficulty || 'Mitjà',
        question: q.question.trim(),
        options: q.options.map((o) => String(o).trim()),
        correctIndex: Number(q.correctIndex) || 0,
        explanation: String(q.explanation || '').trim(),
        createdDate: weekKey,
        weeklyBatch: true,
        createdAt: admin.firestore.FieldValue.serverTimestamp()
      });
    });
    await batch.commit();
  }

  console.log(`[OK] ${topic.id} (Tema ${topic.number}): ${finalQuestions.length} preguntes noves desades (${weekKey}).`);
  return finalQuestions.length;
}

export async function runWeekly300Generation({
  startTopic = Number(process.env.START_TOPIC || 1),
  endTopic = Number(process.env.END_TOPIC || 34),
  targetPerTopic = Number(process.env.TARGET_PER_TOPIC || 300)
} = {}) {
  const weekKey = getMadridWeekKey();
  const catalog = loadTopicCatalog().filter(
    (t) => t.number >= startTopic && t.number <= endTopic
  );
  console.log(`Generació setmanal de ${targetPerTopic} preguntes/tema (${weekKey}) per a Temes ${startTopic}–${endTopic} (${catalog.length} temes)...`);

  let totalSaved = 0;
  // Processem 3 temes en paral·lel per completar els 34 temes en ~2-3 minuts
  for (let i = 0; i < catalog.length; i += 3) {
    const slice = catalog.slice(i, i + 3);
    const counts = await Promise.all(
      slice.map((topic) =>
        (async () => {
          const numChunks = Math.ceil(targetPerTopic / CHUNK_SIZE);
          const collected = [];
          const seenQuestions = new Set();
          for (let c = 0; c < numChunks; c += 2) {
            const batchPromises = [generateChunk(topic, c, CHUNK_SIZE)];
            if (c + 1 < numChunks) batchPromises.push(generateChunk(topic, c + 1, CHUNK_SIZE));
            const results = await Promise.all(batchPromises);
            for (const chunkList of results) {
              for (const q of chunkList) {
                const norm = q.question.trim().toLowerCase();
                if (!seenQuestions.has(norm)) {
                  seenQuestions.add(norm);
                  collected.push(q);
                }
              }
            }
            await sleep(400);
          }
          const finalQuestions = collected.slice(0, targetPerTopic);
          for (let offset = 0; offset < finalQuestions.length; offset += 400) {
            const sub = finalQuestions.slice(offset, offset + 400);
            const batch = db.batch();
            sub.forEach((q, idx) => {
              const globalIdx = offset + idx + 1;
              const docRef = db
                .collection('dailyQuestions')
                .doc(topic.id)
                .collection('questions')
                .doc(`${weekKey}-w-${globalIdx}`);
              batch.set(docRef, {
                difficulty: q.difficulty || 'Mitjà',
                question: q.question.trim(),
                options: q.options.map((o) => String(o).trim()),
                correctIndex: Number(q.correctIndex) || 0,
                explanation: String(q.explanation || '').trim(),
                createdDate: weekKey,
                weeklyBatch: true,
                createdAt: admin.firestore.FieldValue.serverTimestamp()
              });
            });
            await batch.commit();
          }
          console.log(`[OK] ${topic.id} (Tema ${topic.number}): ${finalQuestions.length} preguntes noves desades (${weekKey}).`);
          return finalQuestions.length;
        })()
      )
    );
    totalSaved += counts.reduce((a, b) => a + b, 0);
  }
  console.log(`Finalitzat bloc Temes ${startTopic}–${endTopic}: ${totalSaved} preguntes noves desades a Firestore.`);
  return totalSaved;
}

const isDirectRun = process.argv[1] && process.argv[1].endsWith('weekly-generate-300.mjs');
if (isDirectRun) {
  runWeekly300Generation().catch((err) => {
    console.error(err);
    process.exit(1);
  });
}
