import React, { useState, useEffect } from 'react';
import {
  Calculator,
  Lightbulb,
  CheckCircle2,
  XCircle,
  HelpCircle,
  Zap,
  RotateCcw,
  BookOpen,
  Sparkles,
  Trophy,
  Flag
} from 'lucide-react';
import { CALCULATION_SECTIONS } from '../data/calculationsData';
import WhiteboardCanvas from './WhiteboardCanvas';
import { extractManualSearchQuery } from '../utils/manualSearchQuery';

const CALC_FAILED_KEY = 'bombers_calc_failed_v1';
const CALC_FAIL_COUNTS_KEY = 'bombers_calc_fail_counts_v1';
const CALC_FRIDAY_SESSION_KEY = 'bombers_calc_friday_session_v1';
const CALC_REPORTS_KEY = 'bombers_calc_reports_v1';

const pick = (arr) => arr[Math.floor(Math.random() * arr.length)];
const shuffleArr = (arr) => [...arr].sort(() => Math.random() - 0.5);

function makeNumericOptions(correctVal, unit, altVals) {
  const seen = new Set([String(correctVal)]);
  const distractors = [];
  for (const v of altVals) {
    const s = String(v);
    if (!seen.has(s)) {
      seen.add(s);
      distractors.push(v);
    }
    if (distractors.length === 3) break;
  }
  let bump = 1;
  while (distractors.length < 3) {
    const candidate = Math.round((Number(correctVal) + bump * 2) * 10) / 10;
    if (!seen.has(String(candidate))) {
      seen.add(String(candidate));
      distractors.push(candidate);
    }
    bump++;
  }
  const all = shuffleArr([
    { val: correctVal, ok: true },
    ...distractors.map((v) => ({ val: v, ok: false }))
  ]);
  return {
    options: all.map((x) => `${String(x.val).replace('.', ',')} ${unit}`.trim()),
    correctIndex: all.findIndex((x) => x.ok)
  };
}

function generateVariedProblem(prob) {
  const id = prob.id;
  if (id === 'p-t9-1') {
    const triples = [
      [3, 4, 5, 15, 20, 25],
      [5, 12, 13, 10, 24, 26],
      [7, 24, 25, 7, 24, 25],
      [3, 4, 5, 18, 24, 30]
    ];
    const [a, b, c, base, h, hip] = pick(triples);
    const askBase = Math.random() > 0.5;
    const { options, correctIndex } = makeNumericOptions(askBase ? base : h, 'm', [
      askBase ? h : base,
      hip,
      Math.max(2, (askBase ? base : h) - 3)
    ]);
    return {
      ...prob,
      isVariedVariant: true,
      title: `${prob.title} · Variant`,
      statement: askBase
        ? `Una autoescala desplega ${hip} m de tram per arribar a una finestra situada a ${h} m d'alçada vertical. A quina distància horitzontal de la façana s'ha col·locat la base?`
        : `Una autoescala col·locada a ${base} m de la façana desplega ${hip} m d'escala fins a un balcó. Quina alçada vertical arriba a cobrir?`,
      options,
      correctIndex,
      explanation: `Terna pitagòrica (${a}-${b}-${c}): ${hip}² = ${base}² + ${h}² → resposta directa ${askBase ? base : h} m sense fer arrels complexes.`
    };
  }
  if (id === 'p-t9-2') {
    const vKmh = pick([54, 72, 90, 108]);
    const vMs = vKmh / 3.6;
    const t = pick([4, 5, 6]);
    const dist = (vMs / 2) * t;
    const { options, correctIndex } = makeNumericOptions(dist, 'm', [vMs * t, dist / 2, dist + 15]);
    return {
      ...prob,
      isVariedVariant: true,
      title: `${prob.title} · Variant`,
      statement: `Un camió BUP circula a ${vKmh} km/h (${vMs} m/s) i frena uniformement fins a aturar-se completament en ${t} segons. Quina distància recorre durant la frenada?`,
      options,
      correctIndex,
      explanation: `Velocitat mitjana = (${vMs} + 0) / 2 = ${vMs / 2} m/s. Distància = ${vMs / 2} m/s × ${t} s = ${dist} m.`
    };
  }
  if (id === 'p-t9-3') {
    const factor = pick([3, 4, 5, 6]);
    const load = pick([480, 600, 720, 900]);
    const force = load / factor;
    const { options, correctIndex } = makeNumericOptions(force, 'kgf', [load / (factor - 1), load * factor, force * 2]);
    return {
      ...prob,
      isVariedVariant: true,
      title: `${prob.title} · Variant`,
      statement: `Amb una barra palanca recolzada a 0,5 m d'una càrrega de ${load} kgf, fem força a ${(0.5 * factor).toFixed(1).replace('.', ',')} m del punt de suport. Quina força mínima cal aplicar?`,
      options,
      correctIndex,
      explanation: `El braç de força és ${factor} vegades més llarg → dividim la càrrega entre ${factor}: ${load} ÷ ${factor} = ${force} kgf.`
    };
  }
  if (id === 'p-t9-4') {
    const mass = pick([80, 100, 120, 160]);
    const ratio = pick([3, 4]);
    const askLoad = Math.random() > 0.5;
    const force = Math.round((mass * 10) / ratio);
    if (askLoad) {
      const { options, correctIndex } = makeNumericOptions(mass * 10, 'N', [force, mass, mass * 10 * ratio]);
      return {
        ...prob,
        isVariedVariant: true,
        title: `${prob.title} · Variant`,
        statement: `Si amb un polispast ${ratio}:1 ideal fem una força de ${force} N per hissar una llitera, quin pes màxim (g ≈ 10 m/s²) podem aixecar?`,
        options,
        correctIndex,
        explanation: `Multipliquem la força aplicada pel factor del polispast (${ratio}): ${force} N × ${ratio} = ${mass * 10} N (${mass} kg).`
      };
    }
    const { options, correctIndex } = makeNumericOptions(force, 'N', [mass * 10, force * 2, Math.round(force / 2)]);
    return {
      ...prob,
      isVariedVariant: true,
      title: `${prob.title} · Variant`,
      statement: `Rescat vertical d'una càrrega de ${mass} kg (g ≈ 10 m/s²) mitjançant un polispast ${ratio}:1 ideal. Quina força cal fer a la corda tractora?`,
      options,
      correctIndex,
      explanation: `Pes ≈ ${mass} × 10 = ${mass * 10} N. Amb polispast ${ratio}:1 dividim entre ${ratio}: ${mass * 10} ÷ ${ratio} = ${force} N.`
    };
  }
  if (id === 'p-t10-1') {
    const vol = pick([6, 6.8, 9]);
    const bar = pick([200, 250, 300]);
    const flow = pick([60, 80, 100]);
    const rawL = Math.round(vol * bar);
    const mins = Math.round(rawL / flow);
    const { options, correctIndex } = makeNumericOptions(mins, 'min', [Math.round(mins / 2), mins + 12, Math.max(4, mins - 8)]);
    return {
      ...prob,
      isVariedVariant: true,
      title: `${prob.title} · Variant`,
      statement: `Una ampolla d'ERA de ${vol.toString().replace('.', ',')} L a ${bar} bar (sense factor Z) subministra aire a un bomber amb consum mitjà de ${flow} L/min. Quina autonomia teòrica total té fins a buidar-se?`,
      options,
      correctIndex,
      explanation: `Boyle (P·V): ${vol} L × ${bar} bar ≈ ${rawL} L d'aire lliure. Temps = ${rawL} ÷ ${flow} ≈ ${mins} min.`
    };
  }
  if (id === 'p-t10-2') {
    const t1C = pick([27, 127]);
    const t1K = t1C + 273;
    const mult = pick([2, 3]);
    const t2K = t1K * mult;
    const t2C = t2K - 273;
    const p1 = pick([10, 12, 15]);
    const p2 = p1 * mult;
    const { options, correctIndex } = makeNumericOptions(p2, 'bar', [p1 + mult, Math.round((p1 * t2C) / t1C), p1]);
    return {
      ...prob,
      isVariedVariant: true,
      title: `${prob.title} · Variant`,
      statement: `Un dipòsit rígid conté gas a ${p1} bar i ${t1C} °C (${t1K} K). Per un incendi proper s'escalfa fins a ${t2C} °C (${t2K} K). Quina pressió assolirà?`,
      options,
      correctIndex,
      explanation: `Llei de Gay-Lussac en Kelvin: T₂ / T₁ = ${t2K} / ${t1K} = ${mult} → la pressió es multiplica ×${mult}: ${p1} × ${mult} = ${p2} bar.`
    };
  }
  if (id === 'p-t11-1') {
    const v = 230;
    const amps = pick([5, 10, 15, 20]);
    const p = v * amps;
    const askPower = Math.random() > 0.5;
    if (askPower) {
      const { options, correctIndex } = makeNumericOptions(p, 'W', [p / 2, p * 2, v + amps]);
      return {
        ...prob,
        isVariedVariant: true,
        title: `${prob.title} · Variant`,
        statement: `Una bomba elèctrica d'esgotament connectada a ${v} V consumeix ${amps} A. Quina potència activa elèctrica està consumint (cos φ = 1)?`,
        options,
        correctIndex,
        explanation: `P = V · I = ${v} V × ${amps} A = ${p} W.`
      };
    }
    const { options, correctIndex } = makeNumericOptions(amps, 'A', [amps * 2, Math.max(1, amps - 4), amps + 5]);
    return {
      ...prob,
      isVariedVariant: true,
      title: `${prob.title} · Variant`,
      statement: `Un focus halògen de ${p} W es connecta a una línia monofàsica de ${v} V. Quina intensitat circula pel cable?`,
      options,
      correctIndex,
      explanation: `I = P / V = ${p} W ÷ ${v} V = ${amps} A.`
    };
  }
  if (id === 'p-t11-2') {
    const pairs = [
      [6, 3, 2],
      [12, 4, 3],
      [10, 10, 5],
      [12, 6, 4]
    ];
    const [r1, r2, req] = pick(pairs);
    const { options, correctIndex } = makeNumericOptions(req, 'Ω', [r1 + r2, r1, r2]);
    return {
      ...prob,
      isVariedVariant: true,
      title: `${prob.title} · Variant`,
      statement: `Connectem dues resistències de ${r1} Ω i ${r2} Ω EN PARAL·LEL a un lladre elèctric. Quina és la resistència equivalent total?`,
      options,
      correctIndex,
      explanation: `Paral·lel (Producte ÷ Suma): (${r1} × ${r2}) / (${r1} + ${r2}) = ${r1 * r2} ÷ ${r1 + r2} = ${req} Ω (sempre menor que la més petita!).`
    };
  }
  if (id === 'p-t11-3') {
    const v = pick([18, 22, 36]);
    const ah = pick([4, 5, 6]);
    const wh = v * ah;
    const { options, correctIndex } = makeNumericOptions(wh, 'Wh', [v + ah, Math.round(v / ah), wh * 2]);
    return {
      ...prob,
      isVariedVariant: true,
      title: `${prob.title} · Variant`,
      statement: `Una bateria d'eina d'excarceració indica ${v} V i ${ah} Ah. Quina energia total emmagatzema en Watts-hora (Wh)?`,
      options,
      correctIndex,
      explanation: `Energia (Wh) = Voltatge (V) × Capacitat (Ah) = ${v} × ${ah} = ${wh} Wh.`
    };
  }
  if (id === 'p-t13-1') {
    const pLanca = pick([4, 5, 6]);
    const h = pick([10, 15, 20, 30]);
    const hBar = h * 0.1;
    const j = pick([1, 1.5, 2, 2.5]);
    const total = Math.round((pLanca + hBar + j) * 10) / 10;
    const { options, correctIndex } = makeNumericOptions(total, 'bar', [
      Math.round((pLanca + j) * 10) / 10,
      Math.round((pLanca + hBar - j) * 10) / 10,
      Math.round((total + 2) * 10) / 10
    ]);
    return {
      ...prob,
      isVariedVariant: true,
      title: `${prob.title} · Variant`,
      statement: `Impulsem aigua fins a un pis situat a +${h} m d'alçada, necessitant ${pLanca} bar en llança i tenint ${String(j).replace('.', ',')} bar de pèrdues de càrrega totals. Quina pressió ha de donar la bomba?`,
      options,
      correctIndex,
      explanation: `P_bomba = P_llança (${pLanca}) + Alçada (${h} m = ${hBar} bar) + Pèrdues (${j}) = ${String(total).replace('.', ',')} bar.`
    };
  }
  if (id === 'p-t13-5') {
    const cap = pick([2400, 3000, 3600, 4800]);
    const flow = pick([300, 400, 600]);
    const mins = cap / flow;
    const { options, correctIndex } = makeNumericOptions(mins, 'min', [mins * 2, Math.max(2, mins - 3), mins + 5]);
    return {
      ...prob,
      isVariedVariant: true,
      title: `${prob.title} · Variant`,
      statement: `Un camió BUP amb cisterna de ${cap} L alimenta dues línies amb un cabal total combinat de ${flow} L/min. Quants minuts trigarà a buidar la cisterna?`,
      options,
      correctIndex,
      explanation: `Temps = Volum ÷ Cabal = ${cap} L ÷ ${flow} L/min = ${mins} minuts.`
    };
  }
  if (id === 'p-t19-1') {
    const mult = pick([1, 2, 3, 4, 5, 6]);
    const kmh = mult * 18;
    const ms = mult * 5;
    const toMs = Math.random() > 0.5;
    if (toMs) {
      const { options, correctIndex } = makeNumericOptions(ms, 'm/s', [ms + 5, Math.max(2, ms - 4), kmh]);
      return {
        ...prob,
        isVariedVariant: true,
        title: `${prob.title} · Variant`,
        statement: `Un vehicle de bombers circula a ${kmh} km/h. A quants metres per segon (m/s) equival aquesta velocitat?`,
        options,
        correctIndex,
        explanation: `Regla del 18 km/h = 5 m/s: ${kmh} ÷ 3,6 = ${ms} m/s.`
      };
    }
    const { options, correctIndex } = makeNumericOptions(kmh, 'km/h', [kmh + 18, Math.max(18, kmh - 18), ms * 2]);
    return {
      ...prob,
      isVariedVariant: true,
      title: `${prob.title} · Variant`,
      statement: `Un mòbil recorre ${ms} m cada segon (${ms} m/s). Quina velocitat marca al comptaquilòmetres en km/h?`,
      options,
      correctIndex,
      explanation: `Multipliquem per 3,6 (o cada 5 m/s = 18 km/h): ${ms} × 3,6 = ${kmh} km/h.`
    };
  }
  if (id === 'p-t9-rend') {
    const e1 = pick([70, 75, 80, 85, 90]);
    const e2 = pick([60, 70, 80, 90]);
    const e3 = pick([50, 75, 80]);
    const useThree = Math.random() > 0.35;
    const prod = useThree ? (e1 / 100) * (e2 / 100) * (e3 / 100) : (e1 / 100) * (e2 / 100);
    const pct = Math.round(prod * 1000) / 10;
    const avg = Math.round(((useThree ? e1 + e2 + e3 : e1 + e2) / (useThree ? 3 : 2)) * 10) / 10;
    const sumPct = useThree ? e1 + e2 + e3 : e1 + e2;
    const { options, correctIndex } = makeNumericOptions(pct, '%', [
      avg,
      sumPct,
      Math.min(e1, e2, useThree ? e3 : 100)
    ]);
    return {
      ...prob,
      isVariedVariant: true,
      title: `${prob.title} · Variant`,
      statement: useThree
        ? `Un sistema mecànic en sèrie té tres etapes amb rendiments del ${e1}%, ${e2}% i ${e3}%. Quin és el rendiment global del sistema?`
        : `Un sistema mecànic en sèrie té dues etapes successives amb rendiments del ${e1}% i ${e2}%. Quin és el rendiment global?`,
      options,
      correctIndex,
      explanation: `MULTIPLICA decimals (mai sumis ni facis mitjana!): ${useThree ? `${(e1 / 100).toFixed(2)} × ${(e2 / 100).toFixed(2)} × ${(e3 / 100).toFixed(2)}` : `${(e1 / 100).toFixed(2)} × ${(e2 / 100).toFixed(2)}`} = ${prod.toFixed(3).replace('.', ',')} → ${String(pct).replace('.', ',')}%.`
    };
  }
  if (id === 'p-t10-boyle') {
    const p2 = pick([2, 4, 5, 8]);
    const v2 = Math.round((22.4 / p2) * 100) / 100;
    const wrongMult = Math.round(22.4 * p2 * 10) / 10;
    const { options, correctIndex } = makeNumericOptions(v2, 'L', [
      wrongMult,
      22.4,
      Math.round((22.4 / (p2 / 2)) * 10) / 10
    ]);
    return {
      ...prob,
      isVariedVariant: true,
      title: `${prob.title} · Variant`,
      statement: `Un mol d'un gas ideal a 0 °C i 1 atm (22,4 L) es comprimeix a temperatura constant fins a ${p2} atm. Quin volum ocuparà finalment?`,
      options,
      correctIndex,
      explanation: `Boyle-Mariotte (T=cte): ↑P sempre DIVIDEIX volum! V₂ = 22,4 ÷ ${p2} = ${String(v2).replace('.', ',')} L (MAI multiplicar: ${String(wrongMult).replace('.', ',')} L és la trampa!).`
    };
  }
  if (id === 'p-t13-bernoulli') {
    const v1 = pick([1, 2, 3]);
    const p1 = pick([4, 5, 6]);
    const v2 = v1 * 4;
    const deltaBar = Math.round(((500 * (v2 * v2 - v1 * v1)) / 100000) * 100) / 100;
    const p2 = Math.round((p1 - deltaBar) * 100) / 100;
    const wrongAdd = Math.round((p1 + deltaBar) * 100) / 100;
    const all = shuffleArr([
      { label: `${v2} m/s i ${String(p2).replace('.', ',')} bar`, ok: true },
      { label: `${v2} m/s i ${String(wrongAdd).replace('.', ',')} bar`, ok: false },
      { label: `${v1 * 2} m/s i ${String(p2).replace('.', ',')} bar`, ok: false },
      { label: `${v1 * 2} m/s i ${String(wrongAdd).replace('.', ',')} bar`, ok: false }
    ]);
    return {
      ...prob,
      isVariedVariant: true,
      title: `${prob.title} · Variant`,
      statement: `Aigua a ${v1} m/s i ${p1} bar circula per un tub horitzontal que redueix el diàmetre a la meitat (ex. Ø50 → Ø25 mm). Negligint pèrdues, quina velocitat i pressió tindrà al tram estret?`,
      options: all.map((x) => x.label),
      correctIndex: all.findIndex((x) => x.ok),
      explanation: `1) D ÷ 2 ⇒ A ÷ 4 ⇒ v₂ = ${v1} × 4 = ${v2} m/s. 2) ΔP = 500 × (${v2}² − ${v1}²) = ${500 * (v2 * v2 - v1 * v1)} Pa = ${String(deltaBar).replace('.', ',')} bar. 3) Signe Bernoulli (↑v ⇒ ↓P): ${p1} − ${String(deltaBar).replace('.', ',')} = ${String(p2).replace('.', ',')} bar (MAI sumar!).`
    };
  }
  return prob;
}

const DIRECT_MISTAKE_PROBLEM_BOOST = {
  'optim-d26-q7': 'p-t9-rend',
  'optim-d26-q28': 'p-t10-boyle',
  'optim-d26-q53': 'p-t13-bernoulli'
};

function buildAdaptiveMathProblems(failedIds = [], failCounts = {}, count = 8, userMistakes = {}) {
  const failedSet = new Set(failedIds);
  const mistakesByTopicNum = {};
  const directBoostIds = new Set();
  Object.values(userMistakes || {}).forEach((m) => {
    if (!m) return;
    if (m.topicNumber) {
      mistakesByTopicNum[m.topicNumber] = (mistakesByTopicNum[m.topicNumber] || 0) + (m.count || 1);
    }
    if (DIRECT_MISTAKE_PROBLEM_BOOST[m.id]) {
      directBoostIds.add(DIRECT_MISTAKE_PROBLEM_BOOST[m.id]);
    }
  });

  const scored = ALL_CALC_PROBLEMS.map((p) => {
    const countFail = Number(failCounts[p.id] || 0);
    const topicMistakes = mistakesByTopicNum[p.topicNumber] || 0;
    const directBoost = directBoostIds.has(p.id) ? 80 : 0;
    const baseWeight =
      (failedSet.has(p.id) ? 50 : 0) +
      countFail * 20 +
      directBoost +
      Math.min(70, topicMistakes * 35) +
      Math.random() * 15;
    return {
      prob: p,
      weight: baseWeight,
      isFailed: failedSet.has(p.id) || countFail > 0 || directBoost > 0
    };
  }).sort((a, b) => b.weight - a.weight);

  return scored.slice(0, Math.min(count, scored.length)).map((item, idx) => {
    const varied = generateVariedProblem(item.prob);
    return {
      ...varied,
      id: `${item.prob.id}__adapt_${idx}_${Date.now()}`,
      baseId: item.prob.id,
      isReviewMistake: item.isFailed
    };
  });
}

const QUICK_TRICKS_BY_ID = {
  'p-t9-1': 'Memoritza les ternes 3-4-5, 5-12-13 i 7-24-25! Quan vegis hipotenusa 25 i base 7, l’alçada és 24 directe sense fer arrels.',
  'p-t9-2': 'En frenada fins a 0, NO usis ½·a·t²! Fes velocitat mitjana (la meitat de la inicial: 20÷2 = 10) × temps (5 s) = 50 m.',
  'p-t9-2b': 'Truc 3-a-1: baixar la meitat de la velocitat (20→10) gasta 3/4 de la distància; el tram final (10→0) sempre és 1/3 del primer tram: 30 ÷ 3 = 10 m!',
  'p-t9-3': 'Compara els braços: 2,5 m és 5 vegades més llarg que 0,5 m → fas 5 vegades menys força (600 ÷ 5 = 120 kgf).',
  'p-t9-4': 'Aproxima g ≈ 10 m/s² per multiplicar mentalment (120 kg × 10 = 1.200 N) i divideix pel factor del polispast (÷ 4 = 300 N).',
  'p-t9-5': 'Recorda la regla del quadrat: si la velocitat es duplica (×2), Ec i distància de frenada es multipliquen per 2² = 4!',
  'p-t10-1': 'Multiplica litres × bar (6,8 × 300 ≈ 2.040 L) i divideix entre el consum (2.000 ÷ 80 = 25 min aprox., ajustat amb Z ≈ 23 min).',
  'p-t10-2': 'Passa sempre a Kelvin (+273): 27 °C = 300 K i 327 °C = 600 K → el doble de K = el doble de pressió!',
  'p-t10-3': 'Regla del 29 (massa molar de l’aire): M < 29 puja (NH₃ = 17 < 29); M > 29 baixa arran de terra (propà = 44 > 29).',
  'p-t10-4': 'Xifra màgica de l’aigua: 100 kcal/kg per escalfar de 0 a 100 °C + 540 kcal/kg per vaporitzar → ~620–640 kcal per cada litre!',
  'p-t10-5': '1 mol en CN (0 °C, 1 atm) sempre ocupa 22,4 L (aprox. 22 L per descartar ràpidament opcions absurdament llunyanes).',
  'p-t11-1': 'Triangle P = V · I → I = P ÷ V. Aproxima 230 V ≈ 230 o 220: 2.300 ÷ 230 = 10 A exactes!',
  'p-t11-2': 'Paral·lel de dues resistències diferents: Producte ÷ Suma (ex: 6×3 ÷ (6+3) = 18÷9 = 2 Ω). Sempre dona MENYS que la més petita!',
  'p-t11-3': 'Energia (Wh) = Volts × Ah. Multiplica directe (36 × 5 = 180 Wh) sense complicacions.',
  'p-t11-4': 'En un transformador ideal la potència es conserva: si baixa el voltatge ×10, puja la intensitat ×10.',
  'p-t11-5': 'Aproxima cos(φ) = 0,8 com a dividir entre 0,8 (= multiplicar per 1,25, és a dir +25%).',
  'p-t13-1': 'Regla del 0,1 bar per metre: 30 m = 3,0 bar → suma directe 5 + 2,5 + 3 = 10,5 bar!',
  'p-t13-1b': 'Aproxima g ≈ 10 m/s² per saber l’ordre de magnitud: 1.000 × 10 × 1 = 10.000 N/m², i tria el valor just per sota: 9.800 N (mai en kg!).',
  'p-t13-2': 'Si el diàmetre es divideix per 2, la secció baixa ÷ 4 i la velocitat puja × 4 (perquè l’àrea va amb D²).',
  'p-t13-3': 'Cada 10 m d’aigua = 1 bar = 100 kPa. Així 15 m = 1,5 bar = 150 kPa al moment.',
  'p-t13-4': 'Quan baixes (barranc), la gravetat t’ajuda i RESTA pressió necessària a la bomba (-0,1 bar per cada metre de baixada).',
  'p-t13-5': 'Suma cabals en L/min i divideix la cisterna directament: 3.000 ÷ 500 = 30 ÷ 5 = 6 minuts.',
  'p-t13-6': 'Per calcular un % de 1.000, només multiplica el % per 10! (2% de 1.000 = 20 L/min → 200 ÷ 20 = 10 min).',
  'p-t13-7': 'Truc ràpid d’escuma: L_escumogen × (100 ÷ %) × Expansió → 6 × (100÷3) × 10 = 200 × 10 = 2.000 L!',
  'p-t9-rend': 'En etapes en sèrie MAI es sumen els rendiments: passa a decimal i MULTIPLICA (0,8 × 0,9 = 0,72). El resultat sempre és més baix que el menor rendiment parcial!',
  'p-t9-m24': 'Ep = m·g·h amb g ≈ 10 m/s². 1 m³ d’aigua = 1.000 kg → 1.000 × 10 × 15 = 150.000 J (150 kJ).',
  'p-t10-boyle': 'Boyle (T=cte): ↑P ⇒ ↓V! Com que 1 mol en CN = 22,4 L, si la pressió puja ×4 (4 atm), DIVIDEIX: 22,4 ÷ 4 = 5,6 L (mai ×4 = 89,6!).',
  'p-t13-bernoulli': 'Signe Bernoulli: si el diàmetre baixa ÷2, la velocitat puja ×4 i la pressió estàtica SEMPRE BAIXA (P₂ = P₁ − ΔP). ΔP = 500·(v₂² − v₁²) en Pa.',
  'p-t19-1': 'Múltiples de 18 km/h = 5 m/s: 18→5, 36→10, 54→15, 72→20, 90→25, 108→30 m/s!',
  'p-t19-2': 'Pendent % = metres que puges cada 100 m horitzontals. Divideix els dos números per 3: 36 ÷ 3 = 12%!',
  'p-t19-3': 'Sempre que es dupliqui la velocitat (×2) en una fórmula amb v², el resultat es multiplica per 4!'
};

const ALL_CALC_PROBLEMS = CALCULATION_SECTIONS.flatMap((sec) =>
  sec.problems.map((p) => ({ ...p, sectionTitle: sec.shortTitle, topicNumber: sec.topicNumber }))
);

function loadJson(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
}

function saveJson(key, val) {
  try {
    localStorage.setItem(key, JSON.stringify(val));
  } catch {}
}

function buildFridayProblems(failedIds = [], count = 10) {
  const failedSet = new Set(failedIds);
  const nonFailed = ALL_CALC_PROBLEMS.filter((p) => !failedSet.has(p.id));
  const poolForNew = nonFailed.length >= count ? nonFailed : ALL_CALC_PROBLEMS;
  const freshTen = [...poolForNew].sort(() => Math.random() - 0.5).slice(0, Math.min(count, poolForNew.length));
  const freshIds = new Set(freshTen.map((p) => p.id));

  const reviewProblems = ALL_CALC_PROBLEMS.filter(
    (p) => failedSet.has(p.id) && !freshIds.has(p.id)
  ).map((p) => ({ ...p, isReviewMistake: true }));

  return [...freshTen, ...reviewProblems];
}

function restoreFridaySession(failedIds) {
  const saved = loadJson(CALC_FRIDAY_SESSION_KEY, null);
  if (saved && Array.isArray(saved.problemIds) && saved.problemIds.length > 0) {
    const reviewSet = new Set(saved.reviewIds || []);
    const byId = new Map(ALL_CALC_PROBLEMS.map((p) => [p.id, p]));
    const restored = saved.problemIds
      .map((id) => {
        const p = byId.get(id);
        return p ? { ...p, isReviewMistake: reviewSet.has(id) } : null;
      })
      .filter(Boolean);
    if (restored.length > 0) {
      return {
        problems: restored,
        answers: saved.selectedAnswers || {},
        isSaved: !!saved.saved
      };
    }
  }
  return {
    problems: buildFridayProblems(failedIds, 10),
    answers: {},
    isSaved: false
  };
}

export default function CalculationsView({
  initialMode = 'all',
  fridayHistory = [],
  userMistakes = {},
  onSaveFridaySession,
  onOpenOfficialManual = null
}) {
  const [failedCalcIds, setFailedCalcIds] = useState(() => loadJson(CALC_FAILED_KEY, []));
  const [failCounts, setFailCounts] = useState(() => loadJson(CALC_FAIL_COUNTS_KEY, {}));
  const [initialFriday] = useState(() => restoreFridaySession(loadJson(CALC_FAILED_KEY, [])));
  const [selectedAnswers, setSelectedAnswers] = useState(() => initialFriday.answers);
  const [visibleHints, setVisibleHints] = useState({});
  const [activeSectionId, setActiveSectionId] = useState(CALCULATION_SECTIONS[0].id);
  const activeSection =
    CALCULATION_SECTIONS.find((s) => s.id === activeSectionId) || CALCULATION_SECTIONS[0];
  const [viewMode, setViewMode] = useState(
    initialMode === 'friday' ? 'friday' : initialMode === 'adaptive' ? 'adaptive' : 'all'
  ); // 'all' | 'friday' | 'adaptive'
  const [fridayProblems, setFridayProblems] = useState(() => initialFriday.problems);
  const [adaptiveProblems, setAdaptiveProblems] = useState(() =>
    buildAdaptiveMathProblems(
      loadJson(CALC_FAILED_KEY, []),
      loadJson(CALC_FAIL_COUNTS_KEY, {}),
      8,
      userMistakes
    )
  );
  const [fridaySaved, setFridaySaved] = useState(() => initialFriday.isSaved);
  const [showWhiteboard, setShowWhiteboard] = useState(false);

  // Suggeriments d'error per problema
  const [reportsMap, setReportsMap] = useState(() => loadJson(CALC_REPORTS_KEY, {}));
  const [reportingProbId, setReportingProbId] = useState(null);
  const [reportDraft, setReportDraft] = useState('');

  useEffect(() => {
    if (initialMode === 'friday') {
      setViewMode('friday');
    } else if (initialMode === 'adaptive') {
      setViewMode('adaptive');
      setAdaptiveProblems(buildAdaptiveMathProblems(failedCalcIds, failCounts, 8, userMistakes));
    }
  }, [initialMode]);

  useEffect(() => {
    if (viewMode !== 'friday') return;
    const fridayAnswers = {};
    fridayProblems.forEach((p) => {
      if (selectedAnswers[p.id] !== undefined) fridayAnswers[p.id] = selectedAnswers[p.id];
    });
    saveJson(CALC_FRIDAY_SESSION_KEY, {
      problemIds: fridayProblems.map((p) => p.id),
      reviewIds: fridayProblems.filter((p) => p.isReviewMistake).map((p) => p.id),
      selectedAnswers: fridayAnswers,
      saved: fridaySaved
    });
  }, [fridayProblems, selectedAnswers, fridaySaved, viewMode]);

  const scrollToElement = (elementId, sectionId) => {
    if (sectionId) setActiveSectionId(sectionId);
    const el = document.getElementById(elementId);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleSelectOption = (problem, optionIdx) => {
    const problemId = problem.id;
    const baseId = problem.baseId || problemId;
    if (selectedAnswers[problemId] !== undefined) return;
    const next = { ...selectedAnswers, [problemId]: optionIdx };
    setSelectedAnswers(next);

    const isCorrect = optionIdx === problem.correctIndex;
    if (!isCorrect) {
      setFailCounts((prev) => {
        const updatedCounts = { ...prev, [baseId]: (prev[baseId] || 0) + 1 };
        saveJson(CALC_FAIL_COUNTS_KEY, updatedCounts);
        return updatedCounts;
      });
    }
    setFailedCalcIds((prev) => {
      const exists = prev.includes(baseId);
      let updated = prev;
      if (!isCorrect && !exists) {
        updated = [...prev, baseId];
      } else if (isCorrect && exists) {
        updated = prev.filter((id) => id !== baseId);
      }
      if (updated !== prev) saveJson(CALC_FAILED_KEY, updated);
      return updated;
    });

    if (viewMode === 'friday' && !fridaySaved) {
      const answeredFriday = fridayProblems.filter((p) => next[p.id] !== undefined).length;
      if (answeredFriday === fridayProblems.length && fridayProblems.length > 0) {
        const score = fridayProblems.filter((p) => next[p.id] === p.correctIndex).length;
        onSaveFridaySession && onSaveFridaySession(score, fridayProblems.length);
        setFridaySaved(true);
      }
    }
  };

  const handleSubmitReport = (prob) => {
    if (!reportDraft.trim()) return;
    const entry = {
      problemId: prob.id,
      title: prob.title,
      sectionTitle: prob.sectionTitle || '',
      reason: reportDraft.trim(),
      createdAt: new Date().toISOString()
    };
    const next = { ...reportsMap, [prob.id]: entry };
    setReportsMap(next);
    saveJson(CALC_REPORTS_KEY, next);
    setReportingProbId(null);
    setReportDraft('');
  };

  const regenerateAdaptiveTest = () => {
    const fresh = buildAdaptiveMathProblems(failedCalcIds, failCounts, 8, userMistakes);
    setSelectedAnswers((prev) => {
      const cleaned = { ...prev };
      adaptiveProblems.forEach((p) => delete cleaned[p.id]);
      return cleaned;
    });
    setVisibleHints({});
    setAdaptiveProblems(fresh);
  };

  const regenerateFridayTest = () => {
    const fresh = buildFridayProblems(failedCalcIds, 10);
    setSelectedAnswers({});
    setVisibleHints({});
    setFridayProblems(fresh);
    setFridaySaved(false);
    saveJson(CALC_FRIDAY_SESSION_KEY, {
      problemIds: fresh.map((p) => p.id),
      reviewIds: fresh.filter((p) => p.isReviewMistake).map((p) => p.id),
      selectedAnswers: {},
      saved: false
    });
  };

  const toggleHint = (problemId) => {
    setVisibleHints((prev) => ({ ...prev, [problemId]: !prev[problemId] }));
  };

  const resetAllProblems = () => {
    setSelectedAnswers({});
    setVisibleHints({});
  };

  const totalProblems = CALCULATION_SECTIONS.reduce(
    (acc, sec) => acc + sec.problems.length,
    0
  );
  const answeredCount = Object.keys(selectedAnswers).length;
  const correctCount = CALCULATION_SECTIONS.reduce(
    (acc, sec) =>
      acc +
      sec.problems.filter((p) => selectedAnswers[p.id] === p.correctIndex).length,
    0
  );

  const renderProblemCard = (prob, label, isReviewMistake = false) => {
    const chosen = selectedAnswers[prob.id];
    const isAnswered = chosen !== undefined;
    const isCorrect = chosen === prob.correctIndex;
    const showHint = !!visibleHints[prob.id];
    const report = reportsMap[prob.id];
    const isReporting = reportingProbId === prob.id;

    return (
      <div
        key={prob.id}
        className={`rounded-2xl border p-5 space-y-4 ${
          isReviewMistake
            ? 'border-rose-300 dark:border-rose-800/70 bg-rose-50/40 dark:bg-rose-950/20'
            : 'border-slate-200 dark:border-slate-800 bg-slate-50/60 dark:bg-slate-950/50'
        }`}
      >
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <span className="text-[11px] font-extrabold uppercase tracking-wider text-amber-700 dark:text-amber-400">
                {label}
              </span>
              {isReviewMistake && (
                <span className="rounded-full bg-rose-600/15 text-rose-700 dark:text-rose-300 px-2 py-0.5 text-[10px] font-extrabold">
                  Repàs d&apos;error anterior
                </span>
              )}
            </div>
            <h4 className="text-base font-extrabold text-slate-900 dark:text-white">
              {prob.title}
            </h4>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => toggleHint(prob.id)}
              className="inline-flex items-center gap-1.5 rounded-xl border border-amber-300 dark:border-amber-800 bg-amber-50 dark:bg-amber-950/40 px-3 py-1.5 text-xs font-bold text-amber-800 dark:text-amber-300 hover:bg-amber-100"
            >
              <HelpCircle className="w-3.5 h-3.5" />
              <span>{showHint ? 'Amagar pista' : 'Pista mental'}</span>
            </button>

            <button
              type="button"
              onClick={() => {
                if (isReporting) {
                  setReportingProbId(null);
                  setReportDraft('');
                } else {
                  setReportingProbId(prob.id);
                  setReportDraft(report?.reason || '');
                }
              }}
              className={`inline-flex items-center gap-1.5 rounded-xl border px-3 py-1.5 text-xs font-bold transition ${
                report
                  ? 'border-emerald-300 dark:border-emerald-800 bg-emerald-50 dark:bg-emerald-950/40 text-emerald-800 dark:text-emerald-300'
                  : 'border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-300 hover:border-red-400'
              }`}
            >
              <Flag className="w-3.5 h-3.5" />
              <span>{report ? 'Error suggerit ✓' : 'Suggerir error'}</span>
            </button>
          </div>
        </div>

        {isReporting && (
          <div className="rounded-xl border border-amber-300 dark:border-amber-800 bg-amber-50/80 dark:bg-amber-950/30 p-3.5 space-y-2">
            <label className="block text-xs font-extrabold text-amber-900 dark:text-amber-200">
              Descripció de l&apos;error o millora suggerida:
            </label>
            <textarea
              rows={2}
              value={reportDraft}
              onChange={(e) => setReportDraft(e.target.value)}
              placeholder="Ex: Dades incompletes, unitat incorrecta, errada a la fórmula o a les opcions..."
              className="w-full rounded-xl border border-amber-200 dark:border-amber-800 bg-white dark:bg-slate-900 px-3 py-2 text-xs text-slate-900 dark:text-slate-100 focus:outline-none focus:border-red-500"
            />
            <div className="flex items-center justify-end gap-2">
              <button
                type="button"
                onClick={() => {
                  setReportingProbId(null);
                  setReportDraft('');
                }}
                className="px-3 py-1.5 text-xs font-bold text-slate-600 dark:text-slate-400"
              >
                Cancel·lar
              </button>
              <button
                type="button"
                onClick={() => handleSubmitReport(prob)}
                className="rounded-xl bg-red-600 hover:bg-red-700 text-white px-3.5 py-1.5 text-xs font-extrabold"
              >
                Enviar suggeriment
              </button>
            </div>
          </div>
        )}

        {report && !isReporting && (
          <div className="rounded-xl border border-emerald-200 dark:border-emerald-900/60 bg-emerald-50/70 dark:bg-emerald-950/20 px-3.5 py-2 text-xs text-emerald-900 dark:text-emerald-200">
            <span className="font-extrabold">Error suggerit:</span> {report.reason}
          </div>
        )}

        <p className="text-sm sm:text-base text-slate-800 dark:text-slate-200 leading-relaxed">
          {prob.statement}
        </p>

        {showHint && (
          <div className="rounded-xl border border-amber-200 dark:border-amber-900/60 bg-amber-50/90 dark:bg-amber-950/30 px-4 py-2.5 text-xs sm:text-sm text-amber-900 dark:text-amber-200">
            <span className="font-extrabold">Pista:</span> {prob.hint}
          </div>
        )}

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
          {prob.options.map((opt, optIdx) => {
            let style =
              'border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 text-slate-800 dark:text-slate-200 hover:border-red-400';
            if (isAnswered) {
              if (optIdx === prob.correctIndex) {
                style =
                  'border-emerald-500 bg-emerald-50 dark:bg-emerald-950/40 text-emerald-900 dark:text-emerald-200 font-bold';
              } else if (optIdx === chosen) {
                style =
                  'border-red-500 bg-red-50 dark:bg-red-950/40 text-red-900 dark:text-red-200';
              } else {
                style =
                  'border-slate-200 dark:border-slate-800 bg-white/50 dark:bg-slate-900/50 text-slate-400';
              }
            }

            return (
              <button
                key={optIdx}
                onClick={() => handleSelectOption(prob, optIdx)}
                disabled={isAnswered}
                className={`flex items-center justify-between gap-2 rounded-xl border px-4 py-3 text-left text-sm transition-all ${style}`}
              >
                <span>{opt}</span>
                {isAnswered && optIdx === prob.correctIndex && (
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                )}
                {isAnswered && optIdx === chosen && optIdx !== prob.correctIndex && (
                  <XCircle className="w-4 h-4 text-red-600 shrink-0" />
                )}
              </button>
            );
          })}
        </div>

        {isAnswered && (
          <div
            className={`rounded-xl border p-4 space-y-1.5 ${
              isCorrect
                ? 'border-emerald-200 dark:border-emerald-900 bg-emerald-50/70 dark:bg-emerald-950/30'
                : 'border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900'
            }`}
          >
            <div className="text-xs font-extrabold uppercase tracking-wider text-slate-700 dark:text-slate-300">
              Resolució pas a pas
            </div>
            <ul className="space-y-1 text-sm text-slate-700 dark:text-slate-300">
              {prob.solutionSteps.map((step, sIdx) => (
                <li key={sIdx}>{step}</li>
              ))}
            </ul>
            {(prob.quickTrick || QUICK_TRICKS_BY_ID[prob.id]) && (
              <div className="mt-2 rounded-lg bg-amber-50 dark:bg-amber-950/30 border border-amber-200 dark:border-amber-800/70 px-3 py-2 text-xs text-amber-950 dark:text-amber-200 flex items-start gap-1.5">
                <Lightbulb className="w-3.5 h-3.5 text-amber-600 shrink-0 mt-0.5" />
                <span>
                  <strong>Truc / Aproximació ràpida:</strong> {prob.quickTrick || QUICK_TRICKS_BY_ID[prob.id]}
                </span>
              </div>
            )}
            {onOpenOfficialManual && (prob.topicNumber || activeSection?.topicNumber) && (
              <button
                type="button"
                onClick={() =>
                  onOpenOfficialManual(
                    prob.topicNumber || activeSection.topicNumber,
                    extractManualSearchQuery({
                      options: prob.options,
                      correctIndex: prob.correctIndex,
                      explanation: `${prob.title || ''} ${(prob.solutionSteps || []).join(' ')}`
                    })
                  )
                }
                className="mt-2 inline-flex items-center gap-1.5 rounded-lg bg-amber-100 dark:bg-amber-950/60 border border-amber-300 dark:border-amber-800 px-2.5 py-1 text-[11px] font-bold text-amber-900 dark:text-amber-300 hover:border-amber-500"
              >
                <BookOpen className="w-3.5 h-3.5" />
                <span>Veure subratllat en groc al Manual Oficial (PDF) →</span>
              </button>
            )}
          </div>
        )}
      </div>
    );
  };

  return (
    <div className="space-y-8">
      {/* Capçalera principal */}
      <div className="rounded-3xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 sm:p-8 shadow-sm">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div className="space-y-2 max-w-2xl">
            <div className="inline-flex items-center gap-2 rounded-full bg-red-600/10 px-3 py-1 text-xs font-extrabold uppercase tracking-wider text-red-700 dark:text-red-400">
              <Calculator className="w-3.5 h-3.5" />
              <span>Centre de Càlcul i Problemes</span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white tracking-tight">
              Fórmules, Trucs Mentals i Problemes Resolts
            </h1>
            <p className="text-sm sm:text-base text-slate-600 dark:text-slate-400 leading-relaxed">
              Tots els temes de càlcul seguits en un sol espai: primer el resum de fórmules i
              trucs per fer els comptes mentalment o en paper sense calculadora, i tot seguit
              una bateria de problemes pràctics.
            </p>
            <div className="flex flex-wrap items-center gap-2 pt-2">
              <button
                onClick={() => setViewMode('all')}
                className={`px-3.5 py-2 rounded-xl text-xs font-extrabold border transition-all ${
                  viewMode === 'all'
                    ? 'bg-red-600 text-white border-red-600'
                    : 'bg-slate-50 dark:bg-slate-800 text-slate-700 dark:text-slate-200 border-slate-200 dark:border-slate-700'
                }`}
              >
                Tots els Temes i Fórmules
              </button>
              <button
                onClick={() => {
                  setViewMode('adaptive');
                  setAdaptiveProblems(buildAdaptiveMathProblems(failedCalcIds, failCounts, 8));
                }}
                className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-extrabold border transition-all ${
                  viewMode === 'adaptive'
                    ? 'bg-indigo-600 text-white border-indigo-600'
                    : 'bg-indigo-50 dark:bg-indigo-950/30 text-indigo-800 dark:text-indigo-300 border-indigo-300 dark:border-indigo-800'
                }`}
              >
                <Zap className="w-3.5 h-3.5" />
                <span>Repàs de Càlcul Adaptatiu (Valors Nous)</span>
              </button>
              <button
                onClick={() => setViewMode('friday')}
                className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-extrabold border transition-all ${
                  viewMode === 'friday'
                    ? 'bg-amber-500 text-slate-950 border-amber-500'
                    : 'bg-amber-50 dark:bg-amber-950/30 text-amber-800 dark:text-amber-300 border-amber-300 dark:border-amber-800'
                }`}
              >
                <Trophy className="w-3.5 h-3.5" />
                <span>Repàs Setmanal Divendres (10 aleatoris)</span>
              </button>
              <button
                onClick={() => setShowWhiteboard((v) => !v)}
                className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-extrabold border transition-all ${
                  showWhiteboard
                    ? 'bg-slate-900 text-white border-slate-900 dark:bg-white dark:text-slate-900'
                    : 'bg-slate-50 dark:bg-slate-800 text-slate-700 dark:text-slate-200 border-slate-200 dark:border-slate-700'
                }`}
              >
                <Sparkles className="w-3.5 h-3.5" />
                <span>{showWhiteboard ? 'Amagar Pissarra' : 'Obrir Pissarra'}</span>
              </button>
            </div>
          </div>

          <div className="flex flex-col items-end gap-2">
            <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 px-4 py-2.5 text-right">
              <div className="text-[11px] font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                Encerts en problemes
              </div>
              <div className="text-xl font-extrabold text-slate-900 dark:text-white">
                {correctCount} / {answeredCount}{' '}
                <span className="text-xs font-semibold text-slate-500">
                  ({totalProblems} totals)
                </span>
              </div>
            </div>
            {answeredCount > 0 && (
              <button
                onClick={resetAllProblems}
                className="inline-flex items-center gap-1.5 text-xs font-bold text-slate-500 hover:text-red-600 dark:hover:text-red-400 transition-colors"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>Reiniciar problemes</span>
              </button>
            )}
          </div>
        </div>
      </div>

      {/* Pissarra interactiva per fer operacions */}
      {showWhiteboard && (
        <WhiteboardCanvas
          title="Pissarra de Càlculs i Esquemes"
          onClose={() => setShowWhiteboard(false)}
        />
      )}

      {/* Guia d'aproximacions ràpides sense calculadora */}
      <div className="rounded-2xl border border-amber-200 dark:border-amber-900/60 bg-amber-50/60 dark:bg-amber-950/20 p-5 shadow-sm space-y-3">
        <div className="flex items-center gap-2 text-xs font-extrabold uppercase tracking-wider text-amber-800 dark:text-amber-300">
          <Zap className="w-4 h-4" />
          <span>Taula d&apos;Aproximacions Ràpides d&apos;Examen (Sense Calculadora)</span>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5 text-xs">
          <div className="rounded-xl bg-white/85 dark:bg-slate-900/80 border border-amber-200/70 dark:border-slate-800 p-3">
            <strong className="text-slate-900 dark:text-white block mb-1">1. Velocitats (múltiples de 18)</strong>
            <span className="text-slate-600 dark:text-slate-300">
              18 km/h = 5 m/s · 36 = 10 · 54 = 15 · <strong>72 = 20</strong> · 90 = 25 · 108 = 30 m/s. Per altres valors, divideix per 4 i suma un 10%.
            </span>
          </div>
          <div className="rounded-xl bg-white/85 dark:bg-slate-900/80 border border-amber-200/70 dark:border-slate-800 p-3">
            <strong className="text-slate-900 dark:text-white block mb-1">2. Frenades i Quadrat (v²)</strong>
            <span className="text-slate-600 dark:text-slate-300">
              Fins a 0: <strong>(v₀ ÷ 2) × t</strong>. De v a v/2 gasta 3/4 de l&apos;espai; el tram final (v/2 → 0) és <strong>1/3 del primer tram</strong>. Si 2×v → 4×d!
            </span>
          </div>
          <div className="rounded-xl bg-white/85 dark:bg-slate-900/80 border border-amber-200/70 dark:border-slate-800 p-3">
            <strong className="text-slate-900 dark:text-white block mb-1">3. Pressions (Stevin i Bar)</strong>
            <span className="text-slate-600 dark:text-slate-300">
              1 m d&apos;aigua = <strong>0,1 bar = 10 kPa = 9.800 N/m²</strong>. Aproxima <strong>g ≈ 10</strong> mentalment i tria la xifra just un 2% per sota (9.800).
            </span>
          </div>
        </div>
      </div>

      {viewMode === 'adaptive' ? (
        <div className="rounded-3xl border border-indigo-200 dark:border-indigo-900/60 bg-white dark:bg-slate-900 p-6 sm:p-8 shadow-sm space-y-6">
          <div className="flex flex-wrap items-center justify-between gap-4 pb-4 border-b border-slate-100 dark:border-slate-800">
            <div>
              <span className="text-xs font-extrabold uppercase tracking-wider text-indigo-600 dark:text-indigo-400">
                Repàs de Càlcul Adaptatiu (Dia Sí / Dia No)
              </span>
              <h2 className="text-xl font-extrabold text-slate-900 dark:text-white">
                8 Problemes Prioritzant els Teus Errors (Valors i Enunciats Nous)
              </h2>
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
                Prioritza automàticament els càlculs on has fallat més vegades i regenera xifres i maneres de preguntar cada vegada.
              </p>
            </div>
            <button
              onClick={regenerateAdaptiveTest}
              className="inline-flex items-center gap-1.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white px-4 py-2 text-xs font-extrabold shadow-sm"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>Generar nous valors i preguntes</span>
            </button>
          </div>

          <div className="space-y-4">
            {adaptiveProblems.map((prob, idx) =>
              renderProblemCard(
                prob,
                `Exercici ${idx + 1} · Tema ${prob.topicNumber}${prob.isVariedVariant ? ' (Valors Nous)' : ''}`,
                prob.isReviewMistake
              )
            )}
          </div>
        </div>
      ) : viewMode === 'friday' ? (
        <div className="rounded-3xl border border-amber-200 dark:border-amber-900/60 bg-white dark:bg-slate-900 p-6 sm:p-8 shadow-sm space-y-6">
          <div className="flex flex-wrap items-center justify-between gap-4 pb-4 border-b border-slate-100 dark:border-slate-800">
            <div>
              <span className="text-xs font-extrabold uppercase tracking-wider text-amber-600 dark:text-amber-400">
                Sessió Setmanal de Divendres
              </span>
              <h2 className="text-xl font-extrabold text-slate-900 dark:text-white">
                10 Problemes Aleatoris{fridayProblems.length > 10 ? ` + ${fridayProblems.length - 10} de Repàs` : ''}
              </h2>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                Les respostes queden guardades. Els problemes que fallis s&apos;afegeixen automàticament després dels 10 nous a la següent sessió fins que els encertis.
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-2">
              {failedCalcIds.length > 0 && (
                <span className="rounded-full bg-rose-100 dark:bg-rose-950/60 px-2.5 py-1 text-xs font-extrabold text-rose-700 dark:text-rose-300">
                  {failedCalcIds.length} fallats pendents
                </span>
              )}
              {fridayHistory.length > 0 && (
                <span className="text-xs font-bold text-slate-500 dark:text-slate-400">
                  Últim divendres: {fridayHistory[0].score}/{fridayHistory[0].total} ({fridayHistory[0].percentage}%)
                </span>
              )}
              <button
                onClick={regenerateFridayTest}
                className="inline-flex items-center gap-1.5 rounded-xl bg-amber-500 hover:bg-amber-600 text-slate-950 px-3.5 py-2 text-xs font-extrabold"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>Nous 10 Aleatoris</span>
              </button>
            </div>
          </div>

          <div className="space-y-4">
            {fridayProblems.map((prob, pIdx) =>
              renderProblemCard(
                prob,
                `Problema ${pIdx + 1}/${fridayProblems.length} · ${prob.sectionTitle}`,
                !!prob.isReviewMistake
              )
            )}
          </div>
        </div>
      ) : (
        <>
      {/* Barra enganxosa de navegació per subapartats */}
      <div className="sticky top-2 z-20 rounded-2xl border border-slate-200/90 dark:border-slate-800 bg-white/95 dark:bg-slate-900/95 backdrop-blur-md p-3 shadow-sm">
        <div className="flex flex-wrap items-center gap-2">
          <span className="text-[11px] font-extrabold uppercase tracking-wider text-slate-500 dark:text-slate-400 px-2">
            Saltar a subapartat:
          </span>
          {CALCULATION_SECTIONS.map((sec) => {
            const isActive = activeSectionId === sec.id;
            return (
              <button
                key={sec.id}
                onClick={() => scrollToElement(sec.id, sec.id)}
                className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all ${
                  isActive
                    ? 'bg-red-600 text-white shadow-sm shadow-red-600/20'
                    : 'bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700'
                }`}
              >
                {sec.shortTitle}
              </button>
            );
          })}
        </div>
      </div>

      {/* Seccions seqüencials de cada tema */}
      <div className="space-y-12">
        {CALCULATION_SECTIONS.map((sec) => (
          <section
            key={sec.id}
            id={sec.id}
            className="scroll-mt-24 rounded-3xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 sm:p-8 shadow-sm space-y-8"
          >
            {/* Capçalera del tema + botons ràpids Fórmules / Tips / Problemes */}
            <div className="flex flex-wrap items-start justify-between gap-4 pb-5 border-b border-slate-100 dark:border-slate-800">
              <div>
                <span className="inline-block text-xs font-extrabold uppercase tracking-wider text-red-600 dark:text-red-400">
                  Subapartat · Tema {sec.topicNumber}
                </span>
                <h2 className="text-xl sm:text-2xl font-extrabold text-slate-900 dark:text-white mt-0.5">
                  {sec.title}
                </h2>
                <p className="text-sm text-slate-600 dark:text-slate-400 mt-1">
                  {sec.subtitle}
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-2">
                <button
                  onClick={() => scrollToElement(`${sec.id}-formules`, sec.id)}
                  className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 dark:border-slate-700 px-3 py-1.5 text-xs font-bold text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800"
                >
                  <BookOpen className="w-3.5 h-3.5 text-blue-600" />
                  <span>1. Fórmules</span>
                </button>
                <button
                  onClick={() => scrollToElement(`${sec.id}-tips`, sec.id)}
                  className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 dark:border-slate-700 px-3 py-1.5 text-xs font-bold text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800"
                >
                  <Lightbulb className="w-3.5 h-3.5 text-amber-500" />
                  <span>2. Tips Mentals</span>
                </button>
                <button
                  onClick={() => scrollToElement(`${sec.id}-problemes`, sec.id)}
                  className="inline-flex items-center gap-1.5 rounded-xl bg-slate-900 dark:bg-slate-700 px-3 py-1.5 text-xs font-bold text-white hover:bg-slate-800"
                >
                  <Zap className="w-3.5 h-3.5 text-amber-400" />
                  <span>3. Problemes ({sec.problems.length})</span>
                </button>
              </div>
            </div>

            {/* 1. Resum de Fórmules */}
            <div id={`${sec.id}-formules`} className="scroll-mt-24 space-y-4">
              <h3 className="text-base font-extrabold text-slate-900 dark:text-white flex items-center gap-2">
                <BookOpen className="w-4 h-4 text-blue-600 dark:text-blue-400" />
                <span>Resum de Fórmules i Càlculs</span>
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {sec.formulas.map((f, idx) => (
                  <div
                    key={idx}
                    className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-slate-50/80 dark:bg-slate-950/60 p-4 space-y-2"
                  >
                    <div className="text-xs font-extrabold uppercase tracking-wider text-blue-700 dark:text-blue-400">
                      {f.name}
                    </div>
                    <div className="rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 px-3 py-2 text-sm font-extrabold text-slate-900 dark:text-white">
                      {f.formula}
                    </div>
                    <div className="text-xs font-semibold text-slate-700 dark:text-slate-300">
                      Unitats: {f.units}
                    </div>
                    <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
                      <span className="font-bold">Quan usar-la:</span> {f.when}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* 2. Tips i Maneres Fàcils (Càlcul Mental / en Paper) */}
            <div id={`${sec.id}-tips`} className="scroll-mt-24 space-y-4">
              <h3 className="text-base font-extrabold text-slate-900 dark:text-white flex items-center gap-2">
                <Lightbulb className="w-4 h-4 text-amber-500" />
                <span>Tips per Calcular Mentalment o en Paper (Sense Calculadora)</span>
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {sec.mentalTips.map((t, idx) => (
                  <div
                    key={idx}
                    className="rounded-2xl border border-amber-200/80 dark:border-amber-900/50 bg-amber-50/70 dark:bg-amber-950/20 p-4 space-y-2"
                  >
                    <div className="text-sm font-extrabold text-amber-900 dark:text-amber-300">
                      {t.title}
                    </div>
                    <p className="text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
                      {t.tip}
                    </p>
                    <div className="rounded-xl bg-white/80 dark:bg-slate-900/80 border border-amber-200/70 dark:border-amber-900/40 px-3 py-2 text-xs font-semibold text-slate-700 dark:text-slate-300">
                      <span className="font-extrabold text-amber-700 dark:text-amber-400">
                        Exemple ràpid:
                      </span>{' '}
                      {t.example}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* 3. Problemes de Càlcul Interactius */}
            <div id={`${sec.id}-problemes`} className="scroll-mt-24 space-y-4">
              <h3 className="text-base font-extrabold text-slate-900 dark:text-white flex items-center gap-2">
                <Zap className="w-4 h-4 text-red-600 dark:text-red-400" />
                <span>Problemes Pràctics de Càlcul ({sec.problems.length})</span>
              </h3>

              <div className="space-y-4">
                {sec.problems.map((prob, pIdx) =>
                  renderProblemCard(
                    { ...prob, sectionTitle: sec.shortTitle, topicNumber: sec.topicNumber },
                    `Problema ${pIdx + 1} · ${sec.shortTitle}`,
                    failedCalcIds.includes(prob.id)
                  )
                )}
              </div>
            </div>
          </section>
        ))}
      </div>
        </>
      )}
    </div>
  );
}
