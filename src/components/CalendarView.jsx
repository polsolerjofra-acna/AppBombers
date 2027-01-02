import React, { useState } from 'react';
import {
  Calendar,
  ChevronLeft,
  ChevronRight,
  BookOpen,
  CheckCircle2,
  Trophy,
  Sparkles,
  Calculator,
  X,
  Clock
} from 'lucide-react';

const WEEKDAYS = ['Dl', 'Dt', 'Dc', 'Dj', 'Dv', 'Ds', 'Dg'];
const EBBINGHAUS_STAGES = [1, 3, 7, 14, 30, 60];
const MONTHS_CA = [
  'Gener',
  'Febrer',
  'Març',
  'Abril',
  'Maig',
  'Juny',
  'Juliol',
  'Agost',
  'Setembre',
  'Octubre',
  'Novembre',
  'Desembre'
];

function findBestPageForMistake(topic, mistake) {
  const pages = topic?.pages || [];
  if (pages.length === 0) return null;
  if (mistake?.pageNumber) {
    const exact = pages.find((p) => p.pageNumber === mistake.pageNumber);
    if (exact) return exact;
  }
  const text = `${mistake?.question || ''} ${mistake?.explanation || ''}`.toLowerCase();
  const words = text
    .replace(/[^a-zà-ü0-9\s]/gi, ' ')
    .split(/\s+/)
    .filter((w) => w.length >= 4);
  if (words.length === 0) {
    return pages.find((p) => p.isSummary || p.isFormulaSheet) || pages[0];
  }
  let best = null;
  let bestScore = -1;
  pages.forEach((p) => {
    const hay = `${p.title || ''} ${p.subtitle || ''} ${(p.keyPoints || []).join(' ')}`.toLowerCase();
    let score = 0;
    words.forEach((w) => {
      if (hay.includes(w)) score += 1;
    });
    if (score > bestScore) {
      bestScore = score;
      best = p;
    }
  });
  return bestScore > 0 ? best : pages.find((p) => p.isSummary || p.isFormulaSheet) || pages[0];
}

export default function CalendarView({
  topics,
  progress,
  onOpenTopic,
  onOpenCalculations,
  onOpenCalcTricks = null,
  onOpenMistakesReview = null,
  onOpenKeyPoints = null,
  onAddWeakSubtopic = null,
  onRemoveWeakSubtopic = null,
  onTogglePrintedSimulacrum = null,
  onMarkTopicReviewed,
  onCompleteTopicRound,
  onCompleteFirstRoundAll,
  onScheduleTopic,
  onUnscheduleTopic,
  onToggleDailyEmail,
  cloudUser,
  homeOnlyGrid = false,
  onOpenFullCalendar = null,
  onStartReviewedTopicsTest = null
}) {
  const todayISO = new Date().toISOString().split('T')[0];
  const [selectedDate, setSelectedDate] = useState(todayISO);
  const [viewMonth, setViewMonth] = useState(() => {
    const now = new Date();
    return { year: now.getFullYear(), month: now.getMonth() };
  });
  const [topicToPlan, setTopicToPlan] = useState(topics[0]?.id || 'tema-1');
  const [weakTopicId, setWeakTopicId] = useState(topics[0]?.id || 'tema-1');
  const [weakSubtopicInput, setWeakSubtopicInput] = useState('');
  const [congratsBanner, setCongratsBanner] = useState(null);
  const [reviewConfirmModal, setReviewConfirmModal] = useState(null);
  const [showCurveInfo, setShowCurveInfo] = useState(true);

  const spacedMap = progress.spacedRepetition || {};
  const studyPlan = progress.studyPlan || {};
  const weakSubtopics = Array.isArray(studyPlan.__weakSubtopics) ? studyPlan.__weakSubtopics : [];
  const printedSims = studyPlan.__printedSims && typeof studyPlan.__printedSims === 'object' ? studyPlan.__printedSims : {};
  const reviewHistory = progress.reviewHistory || {};
  const topicRounds = progress.topicRounds || {};
  const dailyEmailEnabled = progress.dailyEmailEnabled !== false;

  // Construeix els dies del mes
  const firstDayOfMonth = new Date(viewMonth.year, viewMonth.month, 1);
  const daysInMonth = new Date(viewMonth.year, viewMonth.month + 1, 0).getDate();
  const startOffset = (firstDayOfMonth.getDay() + 6) % 7; // Dilluns = 0

  const calendarCells = [];
  for (let i = 0; i < startOffset; i++) calendarCells.push(null);
  for (let d = 1; d <= daysInMonth; d++) {
    const mStr = String(viewMonth.month + 1).padStart(2, '0');
    const dStr = String(d).padStart(2, '0');
    calendarCells.push(`${viewMonth.year}-${mStr}-${dStr}`);
  }

  const isDoneOnDate = (topicId, isoDate) => {
    const hist = reviewHistory[isoDate] || [];
    if (hist.some((item) => item.topicId === topicId)) return true;
    const sp = spacedMap[topicId];
    return Boolean(sp?.lastStudiedAt && sp.lastStudiedAt === isoDate);
  };

  // Sprint Final: quan tots els 34 temes són a la roda o falta ≤ 1 mes per al 30 de gener
  const { daysToExam, examISO } = (() => {
    const [y, m, d] = todayISO.split('-').map(Number);
    const examYear = m > 1 || (m === 1 && d > 30) ? y + 1 : y;
    const target = `${examYear}-01-30`;
    const diff = Math.round(
      (new Date(`${target}T12:00:00Z`).getTime() - new Date(`${todayISO}T12:00:00Z`).getTime()) / 86400000
    );
    return { daysToExam: diff, examISO: target };
  })();

  const topicsNotInWheelForSprint = topics.filter((t) => !spacedMap[t.id]?.nextReviewAt);
  const isSprintActive = topicsNotInWheelForSprint.length === 0 || (daysToExam >= 0 && daysToExam <= 31);

  const getSprintDayMeta = (isoDate) => {
    if (!isoDate) {
      return {
        daysLeft: 999,
        weekdayIdx: 0,
        isInLast30Days: false,
        isPhase1: false,
        isPhase2Paper: false,
        isPhase3Taper: false,
        isInLast9Days: false,
        isExamDay: false,
        isSimDay: false,
        isCalcDay: false,
        isSundayReview: false,
        isFridayDeepFix: false
      };
    }
    const diff = Math.round(
      (new Date(`${examISO}T12:00:00Z`).getTime() - new Date(`${isoDate}T12:00:00Z`).getTime()) / 86400000
    );
    const weekdayIdx = (new Date(`${isoDate}T12:00:00`).getDay() + 6) % 7; // 0=Dl .. 6=Dg
    const isInLast30Days = diff >= 1 && diff <= 30;
    const isPhase1 = diff >= 10 && diff <= 30;
    const isPhase2Paper = diff >= 3 && diff <= 9;
    const isPhase3Taper = diff >= 1 && diff <= 2;
    const isInLast9Days = diff >= 1 && diff <= 9;
    const isExamDay = diff === 0;
    // Fase 1: 5 simulacres/setmana (Dl, Dt, Dc, Dj, Ds) · 2 càlculs/setmana (Dt, Dv) · Dg consolidació
    // Fase 2: Simulacre imprès diari · càlcul curt cada 3 dies (Dies 9, 6, 3)
    // Fase 3 (últimes 48h): 0 simulacres nous, 0 càlcul pesat
    const isSimDay = isPhase1 && [0, 1, 2, 3, 5].includes(weekdayIdx);
    const isCalcDay = (isPhase1 && (weekdayIdx === 1 || weekdayIdx === 4)) || (isPhase2Paper && diff % 3 === 0);
    const isSundayReview = isPhase1 && weekdayIdx === 6;
    const isFridayDeepFix = isPhase1 && weekdayIdx === 4;
    return {
      daysLeft: diff,
      weekdayIdx,
      isInLast30Days,
      isPhase1,
      isPhase2Paper,
      isPhase3Taper,
      isInLast9Days,
      isExamDay,
      isSimDay,
      isCalcDay,
      isSundayReview,
      isFridayDeepFix
    };
  };

  // Cicle optimitzat de 10 dies (34 temes exactes: 3–4 temes/dia, màx. 1 llei/dia, màx. 1 càlcul/dia)
  const tenDaySprintSchedule = React.useMemo(() => {
    const capacities = [4, 3, 4, 3, 3, 4, 3, 4, 3, 3]; // suma = 34
    const buckets = Array.from({ length: 10 }, () => []);
    const lawNums = new Set([1, 2, 3, 4, 5, 6, 7]);
    const calcNums = new Set([9, 10, 11, 13, 14]);

    let seed = 20260130;
    const nextRand = () => {
      seed = (seed * 1664525 + 1013904223) >>> 0;
      return seed / 4294967296;
    };
    const shuffle = (arr) => {
      const c = [...arr];
      for (let i = c.length - 1; i > 0; i--) {
        const j = Math.floor(nextRand() * (i + 1));
        [c[i], c[j]] = [c[j], c[i]];
      }
      return c;
    };

    const laws = shuffle(topics.filter((t) => lawNums.has(t.number)));
    const calcs = shuffle(topics.filter((t) => calcNums.has(t.number)));
    const others = shuffle(topics.filter((t) => !lawNums.has(t.number) && !calcNums.has(t.number)));

    // Màxim 1 tema de lleis al dia (7 dies diferents del cicle de 10 dies)
    const lawDays = shuffle([0, 1, 2, 3, 4, 5, 6, 7, 8, 9]).slice(0, laws.length);
    laws.forEach((t, idx) => buckets[lawDays[idx]].push(t));

    // Màxim 1 tema de càlcul / números complexos al dia (5 dies diferents del cicle)
    const calcDays = shuffle([0, 1, 2, 3, 4, 5, 6, 7, 8, 9]).slice(0, calcs.length);
    calcs.forEach((t, idx) => buckets[calcDays[idx]].push(t));

    // Omplim la resta d'espais fins a 3–4 temes/dia
    let oIdx = 0;
    for (let d = 0; d < 10; d++) {
      while (buckets[d].length < capacities[d] && oIdx < others.length) {
        buckets[d].push(others[oIdx++]);
      }
      buckets[d].sort((a, b) => a.number - b.number);
    }
    return buckets;
  }, [topics]);

  const BRIDGE_DAYS_PLAN = React.useMemo(
    () => ({
      '2026-12-29': {
        tag: 'D32 · 4h',
        cellLine: 'T8 T19 T15 T28 T9',
        cellBadge: '📝 Diag.',
        title: '📅 Dia Pont (29/12 · 4 h exactes) · Simulacre Diagnòstic + Top 5 Històric',
        subtitle: 'Total: 75 + 35 + 130 = 240 min (4 h). Active Recall amb fitxes PDF, sense rellegir manuals.',
        reviewTopicNums: [8, 19, 15, 28, 9],
        extraTopicNums: [],
        tasks: [
          { label: '75 min · Simulacre diagnòstic (77 preg. · -0,25 · cronometrat)', action: 'sim' },
          { label: '35 min · Auditoria 4 caixes + preguntes fallades (apunta subapartats ≥ 2 errors)', action: 'mistakes' },
          { label: '130 min · Top 5 històric (26 min/tema, fitxa PDF tapant dreta): T8, T19, T15, T28, T9', action: 'keypoints' }
        ]
      },
      '2026-12-30': {
        tag: 'D31 · 4h',
        cellLine: 'T1–7 · T10–14,23,27',
        cellBadge: '⚡ Trampes',
        title: '📅 Dia Pont (30/12 · 4 h exactes) · Parells Trampa + Lleis + 2n Bloc Pesant',
        subtitle: 'Total: 45 + 140 + 35 + 20 = 240 min (4 h). Ritme ràpid de taules i fitxes PDF.',
        reviewTopicNums: [12, 13, 27, 10, 11, 23, 14],
        extraTopicNums: [1, 2, 3, 4, 5, 6, 7],
        tasks: [
          { label: '45 min · Parells trampa (Punts Clau PDF) + flash Lleis T1–T7 (xifres clau)', action: 'keypoints' },
          { label: '140 min · 2n bloc pesant (20 min/tema, fitxa PDF): T12, T13, T27, T10, T11, T23, T14', action: null },
          { label: '35 min · 15 min deducció mental + 20 min fallades', action: 'tricks' },
          { label: '20 min · Imprimir i deixar llestos els 9 simulacres en paper (Fase 2)', action: null }
        ]
      },
      '2026-12-31': {
        tag: 'Cap d’Any',
        cellLine: 'Recuperat 1–3 gen',
        cellBadge: '🥂 Descans',
        title: '🥂 Cap d’Any (31/12) · Redistribuït entre l’1 i el 3 de gener',
        subtitle: 'T12 fet l’1 gen · T29 passa al ds 2 gen · T34 passa al dg 3 gen (i T30 al dl 4 gen per mantenir màx. 4 temes/dia).',
        reviewTopicNums: [],
        extraTopicNums: [],
        tasks: [
          { label: '1 gen: T11, T20, T31 + T12 i T7 ja fets ✓', action: null },
          { label: '2 gen (Avui): T8, T15, T26 + T29 (recuperat) + Simulacre si arriba material', action: null },
          { label: '3 gen (Demà): Dia no disponible — T24→6 gen · T10→8 gen · T34→10 gen · T1→11 gen', action: null }
        ]
      },
      '2027-01-03': {
        tag: 'D27 · Off',
        cellLine: 'Redistrib. 6–11',
        cellBadge: '🛌 Descans',
        title: '🛌 Diumenge 03/01 (D27) · Dia no disponible (Temes redistribuïts)',
        subtitle: 'Cap tema perdut: T24 → dc 6 gen · T10 → dv 8 gen · T34 → dg 10 gen · T1 → dl 11 gen (màx. 4 temes/dia, 1 llei, 1 càlc).',
        reviewTopicNums: [],
        extraTopicNums: [],
        tasks: [
          { label: 'Descans total sense culpa (ja has fet simulacre paper Òptim D\'26 el 2 gen: 8,21/10 ✓)', action: null },
          { label: 'Opcional (10 min al mòbil si tens una estona): 10 fallades d’ahir a Repassar Fallades', action: 'mistakes' },
          { label: 'Dc 6 gen absorbeix T24 · Dv 8 gen absorbeix T10 · Dg 10 gen fa T34 · Dl 11 gen absorbeix T1', action: null }
        ]
      },
      '2027-01-23': {
        tag: 'D7 · Nit',
        cellLine: 'Nit suau (0 sim)',
        cellBadge: '🌙 30–45m',
        title: '🌙 Dissabte 23/01 (D7 · Fase 2) · Només nit tard, baixa qualitat (30–45 min)',
        subtitle: '0 simulacres en paper (un simulacre cansat genera errors falsos!). T1 → dj 21 gen · T10 → dv 22 gen. Mantens 6 simulacres en paper a Fase 2 (21, 22, 24, 25, 26, 27 gen).',
        reviewTopicNums: [],
        extraTopicNums: [],
        tasks: [
          { label: '20 min · Repàs suau de Preguntes Fallades (sense cronòmetre, zero estrès)', action: 'mistakes' },
          { label: '15–20 min · Lectura ràpida de Punts Clau / trampes (T22 SISCOM, T23 RSCIEI, T6 >20.000, signes T9/T10/T13)', action: 'keypoints' },
          { label: 'A dormir aviat per clavar el simulacre imprès de diumenge 24 gen!', action: null }
        ]
      }
    }),
    []
  );

  const SPRINT_DATE_OVERRIDES = React.useMemo(
    () => ({
      '2027-01-02': [8, 15, 26, 29],
      '2027-01-03': [], // Dia no disponible — redistribuït entre 6 i 11 gen
      '2027-01-04': [5, 14, 23, 30],
      '2027-01-06': [2, 13, 21, 24], // Absorbeix T24 del 3 gen (4 temes, 1 llei, 1 càlc)
      '2027-01-08': [10, 18, 19, 25], // Absorbeix T10 del 3 gen (4 temes, 0 lleis, 1 càlc, divendres càlcul!)
      '2027-01-11': [1, 11, 20, 31], // Absorbeix T1 del 3 gen (4 temes, 1 llei, 1 càlc; T34 ja cau el 10 gen!)
      '2027-01-21': [1, 11, 20], // Absorbeix T1 del 23 gen (Fase 2)
      '2027-01-22': [8, 10, 15], // Absorbeix T10 del 23 gen (Fase 2, dia sense microcàlcul)
      '2027-01-23': [] // Nit tard baixa qualitat — 0 simulacre, 0 temes pesats
    }),
    []
  );

  const getSprintTopicsForDate = (isoDate) => {
    const overrideNums = SPRINT_DATE_OVERRIDES[isoDate];
    if (overrideNums) {
      return overrideNums
        .map((num) => topics.find((t) => t.number === num))
        .filter(Boolean);
    }
    const meta = getSprintDayMeta(isoDate);
    if (meta.isExamDay || meta.isPhase3Taper || !meta.isInLast30Days) return [];
    const cycleIdx = Math.max(0, 30 - meta.daysLeft) % 10;
    const dayTopics = tenDaySprintSchedule[cycleIdx] || [];
    return meta.isPhase2Paper ? dayTopics.slice(0, 2) : dayTopics;
  };

  const getReviewsForDate = (isoDate) => {
    const bridge = BRIDGE_DAYS_PLAN[isoDate];
    if (bridge) {
      return bridge.reviewTopicNums
        .map((num) => topics.find((t) => t.number === num))
        .filter((t) => t && !isDoneOnDate(t.id, isoDate));
    }
    const meta = getSprintDayMeta(isoDate);
    if (meta.isExamDay || meta.isPhase3Taper) {
      return [];
    }
    if (SPRINT_DATE_OVERRIDES[isoDate] && isoDate >= todayISO) {
      return SPRINT_DATE_OVERRIDES[isoDate]
        .map((num) => topics.find((t) => t.number === num))
        .filter((t) => t && !isDoneOnDate(t.id, isoDate));
    }
    if ((isSprintActive || meta.isInLast30Days) && isoDate >= todayISO) {
      const cycleIdx = meta.isInLast30Days
        ? Math.max(0, 30 - meta.daysLeft) % 10
        : Math.abs(Math.floor(new Date(`${isoDate}T12:00:00Z`).getTime() / 86400000)) % 10;
      const dayTopics = tenDaySprintSchedule[cycleIdx] || [];
      const activeList = meta.isPhase2Paper ? dayTopics.slice(0, 2) : dayTopics;
      return activeList.filter((t) => !isDoneOnDate(t.id, isoDate));
    }
    return topics.filter((t) => {
      const sp = spacedMap[t.id];
      if (!sp?.nextReviewAt) return false;
      if (isDoneOnDate(t.id, isoDate)) return false;
      if (isoDate === todayISO) {
        return sp.nextReviewAt <= todayISO;
      }
      return sp.nextReviewAt === isoDate;
    });
  };

  const getPlannedForDate = (isoDate) => {
    const directIds = studyPlan[isoDate] || [];
    if (isoDate !== todayISO) {
      return directIds
        .map((id) => topics.find((t) => t.id === id))
        .filter((t) => t && !isDoneOnDate(t.id, isoDate));
    }
    // Si és avui, arrosseguem també els temes manuals de dies anteriors que no s'han repassat,
    // però excloem qualsevol tema que ja s'hagi marcat com a repassat avui o que ja sigui a repassos d'avui.
    const reviewIdsToday = new Set(getReviewsForDate(todayISO).map((t) => t.id));
    const merged = new Set(directIds);
    Object.keys(studyPlan).forEach((d) => {
      if (!d.startsWith('__') && d < todayISO && Array.isArray(studyPlan[d])) {
        studyPlan[d].forEach((id) => merged.add(id));
      }
    });
    return Array.from(merged)
      .filter((id) => !isDoneOnDate(id, todayISO) && !reviewIdsToday.has(id))
      .map((id) => topics.find((t) => t.id === id))
      .filter(Boolean);
  };

  const getDoneForDate = (isoDate) => {
    const items = reviewHistory[isoDate] || [];
    const seen = new Set();
    const list = [];
    items.forEach((entry) => {
      const t = topics.find((x) => x.id === entry.topicId);
      if (t && !seen.has(t.id)) {
        seen.add(t.id);
        list.push({ ...entry, topic: t });
      }
    });
    // També incloem temes estudiats/repassats aquella data abans d'existir reviewHistory
    topics.forEach((t) => {
      const sp = spacedMap[t.id];
      if (sp?.lastStudiedAt === isoDate && !seen.has(t.id)) {
        seen.add(t.id);
        list.push({
          topicId: t.id,
          stage: sp.reviewStage || 0,
          nextReviewAt: sp.nextReviewAt || '',
          topic: t
        });
      }
    });
    return list;
  };

  const handleMarkReviewedWithConfirm = (topic) => {
    const res = onMarkTopicReviewed(topic.id);
    if (res && res.nextReviewAt) {
      setReviewConfirmModal({
        topicTitle: `Tema ${topic.number} · ${topic.title}`,
        nextReviewAt: res.nextReviewAt,
        intervalDays: res.intervalDays
      });
    }
  };

  const isFriday = (isoDate) => {
    return new Date(isoDate + 'T12:00:00').getDay() === 5;
  };

  const selectedReviews = getReviewsForDate(selectedDate);
  const selectedPlanned = getPlannedForDate(selectedDate);
  const selectedDone = getDoneForDate(selectedDate);
  const selectedIsFriday = isFriday(selectedDate);

  const topicsWithRound1 = topics.filter((t) => (topicRounds[t.id] || 0) >= 1).length;
  const topicsWithRound2 = topics.filter((t) => (topicRounds[t.id] || 0) >= 2).length;

  const plus7Date = new Date(todayISO + 'T12:00:00');
  plus7Date.setDate(plus7Date.getDate() + 7);
  const plus7ISO = plus7Date.toISOString().split('T')[0];

  const dueNowTopics = topics.filter((t) => {
    const sp = spacedMap[t.id];
    return sp?.nextReviewAt && sp.nextReviewAt <= todayISO;
  });
  const upcoming7Topics = topics.filter((t) => {
    const sp = spacedMap[t.id];
    return sp?.nextReviewAt && sp.nextReviewAt > todayISO && sp.nextReviewAt <= plus7ISO;
  });
  const consolidatedTopics = topics.filter((t) => {
    const sp = spacedMap[t.id];
    return sp && (sp.reviewStage || 0) >= 3;
  });
  const activeSpacedTopics = topics
    .filter((t) => Boolean(spacedMap[t.id]?.nextReviewAt))
    .sort((a, b) =>
      (spacedMap[a.id]?.nextReviewAt || '').localeCompare(spacedMap[b.id]?.nextReviewAt || '')
    );

  // Anàlisi dels temes que falten per entrar a la roda de repassos (els 34 temes)
  const topicsNotInWheel = topics.filter((t) => !spacedMap[t.id]?.nextReviewAt);
  const inWheelCount = topics.length - topicsNotInWheel.length;
  const todayPendingCount = getReviewsForDate(todayISO).length + getPlannedForDate(todayISO).length;
  const dailyWheelProposals = (() => {
    if (selectedDate !== todayISO || todayPendingCount >= 3) return [];
    const needed = Math.max(1, 3 - todayPendingCount);
    const notDoneToday = topicsNotInWheel.filter((t) => !isDoneOnDate(t.id, todayISO));
    if (notDoneToday.length > 0) {
      const daySeed = Number(todayISO.replace(/-/g, '')) % notDoneToday.length;
      const rotated = [...notDoneToday.slice(daySeed), ...notDoneToday.slice(0, daySeed)];
      return rotated.slice(0, needed).map((t) => ({ topic: t, reason: 'Falta entrar a la roda' }));
    }
    if (todayPendingCount === 0 && activeSpacedTopics.length > 0) {
      return activeSpacedTopics
        .filter((t) => !isDoneOnDate(t.id, todayISO))
        .slice(0, 2)
        .map((t) => ({
          topic: t,
          reason: `Avançar repàs (${spacedMap[t.id]?.nextReviewAt || ''})`
        }));
    }
    return [];
  })();

  const handleCompleteRoundClick = (topic) => {
    const prevRounds = topicRounds[topic.id] || 0;
    const nextRounds = prevRounds + 1;
    onCompleteTopicRound(topic.id);
    setCongratsBanner({
      topicTitle: `Tema ${topic.number} · ${topic.title}`,
      roundNumber: nextRounds
    });
  };

  const changeMonth = (delta) => {
    setViewMonth((prev) => {
      const d = new Date(prev.year, prev.month + delta, 1);
      return { year: d.getFullYear(), month: d.getMonth() };
    });
  };

  const renderMonthlyCalendarGrid = (isHome = false) => (
    <div className="w-full rounded-3xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 sm:p-7 shadow-sm space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2.5">
          <Calendar className="w-5 h-5 text-red-600" />
          <h2 className="text-lg sm:text-xl font-extrabold text-slate-900 dark:text-white">
            {MONTHS_CA[viewMonth.month]} {viewMonth.year}
          </h2>
        </div>
        <div className="flex items-center gap-1.5">
          <button
            onClick={() => changeMonth(-1)}
            className="p-2 rounded-xl border border-slate-200 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-slate-800"
          >
            <ChevronLeft className="w-4 h-4" />
          </button>
          <button
            onClick={() => {
              const now = new Date();
              setViewMonth({ year: now.getFullYear(), month: now.getMonth() });
              setSelectedDate(todayISO);
            }}
            className="px-3 py-1.5 rounded-xl border border-slate-200 dark:border-slate-700 text-xs font-bold hover:bg-slate-100 dark:hover:bg-slate-800"
          >
            Avui
          </button>
          <button
            onClick={() => changeMonth(1)}
            className="p-2 rounded-xl border border-slate-200 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-slate-800"
          >
            <ChevronRight className="w-4 h-4" />
          </button>
          {isHome && onOpenFullCalendar && (
            <button
              onClick={() => onOpenFullCalendar(selectedDate)}
              className="ml-1 px-3 py-1.5 rounded-xl bg-red-600 hover:bg-red-700 text-white text-xs font-extrabold transition"
            >
              Obrir Agenda →
            </button>
          )}
        </div>
      </div>

      {/* Capçalera dies de la setmana */}
      <div className="grid grid-cols-7 gap-2 text-center">
        {WEEKDAYS.map((wd) => (
          <div
            key={wd}
            className="text-[11px] font-extrabold uppercase tracking-wider text-slate-400 py-1"
          >
            {wd}
          </div>
        ))}
      </div>

      {/* Graella de dies */}
      <div className="grid grid-cols-7 gap-2">
        {calendarCells.map((iso, idx) => {
          if (!iso) {
            return <div key={`empty-${idx}`} className="h-20 sm:h-24 rounded-2xl" />;
          }
          const dayNum = Number(iso.split('-')[2]);
          const revCount = getReviewsForDate(iso).length;
          const planCount = getPlannedForDate(iso).length;
          const doneCount = getDoneForDate(iso).length;
          const isPast = iso < todayISO;
          const hasMissedPast = isPast && (revCount > 0 || planCount > 0);
          const friday = isFriday(iso);
          const isSelected = selectedDate === iso;
          const isToday = iso === todayISO;

          return (
            <button
              key={iso}
              onClick={() => {
                setSelectedDate(iso);
                if (isHome && onOpenFullCalendar) {
                  onOpenFullCalendar(iso);
                }
              }}
              className={`min-h-[6.25rem] sm:min-h-[7rem] rounded-2xl border p-1.5 sm:p-2 flex flex-col justify-between text-left transition-all ${
                isSelected
                  ? 'border-red-600 bg-red-50/70 dark:bg-red-950/30 ring-2 ring-red-500/20'
                  : hasMissedPast
                  ? 'border-red-400 bg-red-50/80 dark:bg-red-950/30'
                  : doneCount > 0 && revCount === 0 && planCount === 0
                  ? 'border-emerald-400 bg-emerald-50/60 dark:bg-emerald-950/20'
                  : isToday
                  ? 'border-blue-400 bg-blue-50/50 dark:bg-blue-950/20'
                  : 'border-slate-200 dark:border-slate-800 hover:border-slate-300 dark:hover:border-slate-700'
              }`}
            >
              <div className="flex items-center justify-between w-full gap-1">
                <span
                  className={`text-xs sm:text-sm font-extrabold ${
                    isToday
                      ? 'text-blue-600 dark:text-blue-400'
                      : 'text-slate-800 dark:text-slate-200'
                  }`}
                >
                  {dayNum}
                </span>
                {(() => {
                  const bridge = BRIDGE_DAYS_PLAN[iso];
                  const m = getSprintDayMeta(iso);
                  if (bridge) {
                    return (
                      <span className="text-[8px] sm:text-[9px] font-extrabold px-1 py-0.5 rounded bg-sky-100 dark:bg-sky-900/60 text-sky-700 dark:text-sky-300 truncate">
                        {bridge.tag}
                      </span>
                    );
                  }
                  if (m.isInLast30Days) {
                    return (
                      <span className="text-[8px] sm:text-[9px] font-bold text-slate-400 dark:text-slate-500">
                        D{m.daysLeft}
                      </span>
                    );
                  }
                  if (friday && !m.isExamDay) {
                    return (
                      <span
                        className="text-[9px] sm:text-[10px] font-extrabold px-1.5 py-0.5 rounded bg-amber-500/20 text-amber-700 dark:text-amber-300"
                        title="Divendres: Repàs setmanal de càlculs"
                      >
                        10C
                      </span>
                    );
                  }
                  return null;
                })()}
              </div>

              {(() => {
                const bridge = BRIDGE_DAYS_PLAN[iso];
                const meta = getSprintDayMeta(iso);
                const revTopics = getReviewsForDate(iso);
                if (meta.isExamDay) {
                  return (
                    <div className="text-[9px] sm:text-[10px] font-extrabold text-red-700 dark:text-red-300 leading-tight my-0.5">
                      30 gen · Test oficial
                    </div>
                  );
                }
                if (bridge) {
                  return (
                    <div className="text-[9px] sm:text-[10px] font-extrabold text-sky-800 dark:text-sky-300 leading-tight my-0.5">
                      {bridge.cellLine}
                    </div>
                  );
                }
                if (meta.isPhase3Taper && iso >= todayISO) {
                  return (
                    <div className="text-[9px] sm:text-[10px] font-bold text-teal-700 dark:text-teal-300 leading-tight my-0.5">
                      Fitxes PDF + Errors
                    </div>
                  );
                }
                if (revTopics.length > 0) {
                  return (
                    <div className="flex flex-wrap gap-0.5 my-0.5">
                      {revTopics.slice(0, 4).map((t) => (
                        <span
                          key={t.id}
                          className="px-1 py-0.2 rounded bg-slate-100 dark:bg-slate-800 text-[9px] font-extrabold text-slate-700 dark:text-slate-200 leading-tight"
                        >
                          T{t.number}
                        </span>
                      ))}
                      {revTopics.length > 4 && (
                        <span className="text-[8px] font-bold text-slate-400">
                          +{revTopics.length - 4}
                        </span>
                      )}
                    </div>
                  );
                }
                return null;
              })()}

              <div className="flex flex-wrap gap-1">
                {(() => {
                  const bridge = BRIDGE_DAYS_PLAN[iso];
                  const meta = getSprintDayMeta(iso);
                  if (meta.isExamDay) {
                    return (
                      <span className="px-1.5 py-0.5 rounded-md text-[9px] font-extrabold bg-red-600 text-white">
                        🎯 EXAMEN
                      </span>
                    );
                  }
                  if (bridge && iso >= todayISO) {
                    return (
                      <span className="px-1.5 py-0.5 rounded-md text-[9px] font-extrabold bg-sky-600 text-white">
                        {bridge.cellBadge}
                      </span>
                    );
                  }
                  if (meta.isInLast30Days && iso >= todayISO) {
                    if (meta.isPhase3Taper) {
                      return (
                        <span
                          className="px-1.5 py-0.5 rounded-md text-[9px] font-extrabold bg-teal-600 text-white"
                          title="Últimes 48h: Descàrrega cognitiva, taules mestres i descans"
                        >
                          🧘 48h
                        </span>
                      );
                    }
                    if (meta.isPhase2Paper) {
                      return (
                        <>
                          <span
                            className={`px-1.5 py-0.5 rounded-md text-[9px] font-extrabold ${
                              printedSims[iso]
                                ? 'bg-emerald-600 text-white'
                                : 'bg-rose-600 text-white'
                            }`}
                            title="Fase 2 (D9–D3): Simulacre diari imprès en paper"
                          >
                            {printedSims[iso] ? '📄 ✓' : '📄 Sim'}
                          </span>
                          {meta.isCalcDay && (
                            <span
                              className="px-1 py-0.5 rounded-md text-[9px] font-extrabold bg-indigo-600 text-white"
                              title="Microsessió de càlcul (15 min)"
                            >
                              🧮
                            </span>
                          )}
                        </>
                      );
                    }
                    return (
                      <>
                        {meta.isSimDay && (
                          <span
                            className="px-1.5 py-0.5 rounded-md text-[9px] font-extrabold bg-purple-600 text-white"
                            title="Simulacre 77 preguntes (-0,25)"
                          >
                            📝 Sim
                          </span>
                        )}
                        {meta.isCalcDay && (
                          <span
                            className="px-1.5 py-0.5 rounded-md text-[9px] font-extrabold bg-indigo-600 text-white"
                            title="Càlcul quirúrgic adaptatiu (20–25 min)"
                          >
                            🧮 Càlc
                          </span>
                        )}
                        {meta.isSundayReview && (
                          <span
                            className="px-1.5 py-0.5 rounded-md text-[9px] font-extrabold bg-amber-600 text-white"
                            title="Diumenge: Consolidació d'errors i descans actiu"
                          >
                            🔄 Errors
                          </span>
                        )}
                      </>
                    );
                  }
                  return null;
                })()}
                {doneCount > 0 && (
                  <span className="px-1.5 py-0.5 rounded-md text-[10px] font-extrabold bg-emerald-600 text-white">
                    ✓ {doneCount}
                  </span>
                )}
                {revCount > 0 && (
                  <span className="px-1.5 py-0.5 rounded-md text-[10px] font-extrabold bg-red-600 text-white">
                    R:{revCount}
                  </span>
                )}
                {planCount > 0 && (
                  <span
                    className={`px-1.5 py-0.5 rounded-md text-[10px] font-extrabold text-white ${
                      isPast ? 'bg-red-600' : 'bg-blue-600'
                    }`}
                  >
                    E:{planCount}
                  </span>
                )}
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );

  if (homeOnlyGrid) {
    return renderMonthlyCalendarGrid(true);
  }

  return (
    <div className="space-y-6">
      {/* Banner d'enhorabona en completar una volta */}
      {congratsBanner && (
        <div className="rounded-3xl border border-emerald-300 dark:border-emerald-800 bg-gradient-to-r from-emerald-50 to-teal-50 dark:from-emerald-950/50 dark:to-teal-950/40 p-5 flex items-center justify-between gap-4 shadow-sm">
          <div className="flex items-center gap-3.5">
            <div className="w-11 h-11 rounded-2xl bg-emerald-600 text-white flex items-center justify-center shrink-0">
              <Trophy className="w-6 h-6" />
            </div>
            <div>
              <div className="text-xs font-extrabold uppercase tracking-wider text-emerald-700 dark:text-emerald-300">
                Enhorabona! Volta {congratsBanner.roundNumber} completada
              </div>
              <p className="text-sm font-bold text-slate-900 dark:text-white">
                Has completat la Volta {congratsBanner.roundNumber} de {congratsBanner.topicTitle}.
                {congratsBanner.roundNumber === 1
                  ? ' A partir de la 2a volta, el calendari et prioritzarà resums i preguntes noves!'
                  : ' Segueix consolidant amb els resums i els tests diaris!'}
              </p>
            </div>
          </div>
          <button
            onClick={() => setCongratsBanner(null)}
            className="p-1.5 rounded-lg text-slate-500 hover:bg-white/60"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
      )}

      {/* A dalt: només "Com funciona la Corba de l'Oblit" */}
      <div className="rounded-3xl border border-indigo-200 dark:border-indigo-900/60 bg-indigo-50/70 dark:bg-indigo-950/25 p-5 sm:p-6 shadow-sm space-y-2.5">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="text-xs sm:text-sm font-extrabold uppercase tracking-wider text-indigo-800 dark:text-indigo-300">
            Com funciona la Corba de l&apos;Oblit (Repàs Espaiat d&apos;Ebbinghaus)?
          </span>
          <button
            onClick={() => setShowCurveInfo((v) => !v)}
            className="text-xs font-bold text-indigo-700 dark:text-indigo-300 hover:underline"
          >
            {showCurveInfo ? 'Amagar explicació' : 'Mostrar explicació'}
          </button>
        </div>
        {showCurveInfo && (
          <div className="text-xs sm:text-sm text-slate-700 dark:text-slate-300 leading-relaxed space-y-2">
            <p>
              Sense repàs, el cervell oblida fins al ~70% d&apos;un tema en les primeres 24–48 hores. Cada repàs fet just abans d&apos;oblidar-lo aplana la corba i consolida el record a llarg termini.
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 pt-1">
              <div className="rounded-xl bg-white/85 dark:bg-slate-900/75 border border-indigo-100 dark:border-indigo-900/40 px-3.5 py-2.5">
                <span className="font-extrabold text-indigo-700 dark:text-indigo-300">1. Quan s&apos;activa?</span>
                <p className="text-[11px] sm:text-xs text-slate-600 dark:text-slate-400 mt-0.5">
                  En completar una pàgina, un tema o fer un Pomodoro, entra a l&apos;<strong>Etapa 1 (+1 dia)</strong>.
                </p>
              </div>
              <div className="rounded-xl bg-white/85 dark:bg-slate-900/75 border border-indigo-100 dark:border-indigo-900/40 px-3.5 py-2.5">
                <span className="font-extrabold text-emerald-700 dark:text-emerald-300">2. Com avança?</span>
                <p className="text-[11px] sm:text-xs text-slate-600 dark:text-slate-400 mt-0.5">
                  En clicar <strong>Repassat ✓ / Fet ✓</strong> o aprovar el test (≥ 60%), salta al següent interval: <strong>1d → 3d → 7d → 14d → 30d → 60d</strong>.
                </p>
              </div>
              <div className="rounded-xl bg-white/85 dark:bg-slate-900/75 border border-indigo-100 dark:border-indigo-900/40 px-3.5 py-2.5">
                <span className="font-extrabold text-red-700 dark:text-red-300">3. Si falles o tens errors</span>
                <p className="text-[11px] sm:text-xs text-slate-600 dark:text-slate-400 mt-0.5">
                  El tema torna automàticament a <strong>+1 dia</strong> (o avui) i els errors es prioritzen quan fas tests personalitzats.
                </p>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Calendari mensual en gran (ample complet) */}
      {renderMonthlyCalendarGrid(false)}

      {/* Taula resum completa: Què toca cada dia (29 des → 30 gen) */}
      {(() => {
        const start = new Date('2026-12-29T12:00:00Z');
        const end = new Date(`${examISO}T12:00:00Z`);
        const rows = [];
        for (let dt = new Date(start); dt <= end; dt.setUTCDate(dt.getUTCDate() + 1)) {
          const iso = dt.toISOString().split('T')[0];
          const dayNum = Number(iso.split('-')[2]);
          const monthShort = MONTHS_CA[dt.getUTCMonth()].slice(0, 3).toLowerCase();
          const wd = WEEKDAYS[(dt.getUTCDay() + 6) % 7];
          const bridge = BRIDGE_DAYS_PLAN[iso];
          const meta = getSprintDayMeta(iso);
          const revTopics = bridge
            ? [...bridge.reviewTopicNums, ...bridge.extraTopicNums]
                .map((n) => topics.find((t) => t.number === n))
                .filter(Boolean)
            : meta.isExamDay || meta.isPhase3Taper
            ? []
            : meta.isInLast30Days
            ? getSprintTopicsForDate(iso)
            : getReviewsForDate(iso);
          rows.push({ iso, label: `${dayNum} ${monthShort}`, wd, bridge, meta, revTopics });
        }
        if (rows.length === 0) return null;
        return (
          <div className="rounded-3xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-4 sm:p-6 shadow-sm space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div>
                <h3 className="text-sm sm:text-base font-extrabold text-slate-900 dark:text-white">
                  🗺️ Full de Ruta Complet · Què toca cada dia (29 des → 30 gen)
                </h3>
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  Clica qualsevol dia per obrir la seva agenda o qualsevol tema (`T...`) per anar directe al resum.
                </p>
              </div>
              <span className="text-[11px] font-extrabold px-2.5 py-1 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-200">
                {rows.length} dies
              </span>
            </div>

            <div className="overflow-x-auto max-h-[420px] overflow-y-auto rounded-2xl border border-slate-200 dark:border-slate-800">
              <table className="w-full text-left border-collapse text-xs">
                <thead className="sticky top-0 z-10 bg-slate-100 dark:bg-slate-800 text-[10px] uppercase tracking-wider text-slate-600 dark:text-slate-300">
                  <tr>
                    <th className="py-2 px-3 font-extrabold">Dia</th>
                    <th className="py-2 px-2 font-extrabold">Fase</th>
                    <th className="py-2 px-3 font-extrabold">Temes exactes</th>
                    <th className="py-2 px-3 font-extrabold">Tasca principal del dia</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                  {rows.map(({ iso, label, wd, bridge, meta, revTopics }) => {
                    const isTodayRow = iso === todayISO;
                    const isSelRow = iso === selectedDate;
                    const phaseLabel = bridge
                      ? bridge.tag
                      : meta.isExamDay
                      ? 'EXAMEN'
                      : meta.isPhase3Taper
                      ? `F3 · D${meta.daysLeft}`
                      : meta.isPhase2Paper
                      ? `F2 · D${meta.daysLeft}`
                      : `F1 · D${meta.daysLeft}`;
                    const phaseCls = bridge
                      ? 'bg-sky-100 dark:bg-sky-900/50 text-sky-800 dark:text-sky-200'
                      : meta.isExamDay
                      ? 'bg-red-600 text-white'
                      : meta.isPhase3Taper
                      ? 'bg-teal-100 dark:bg-teal-900/50 text-teal-800 dark:text-teal-200'
                      : meta.isPhase2Paper
                      ? 'bg-rose-100 dark:bg-rose-900/50 text-rose-800 dark:text-rose-200'
                      : 'bg-purple-100 dark:bg-purple-900/50 text-purple-800 dark:text-purple-200';
                    const taskText = bridge
                      ? iso === '2026-12-29'
                        ? '📝 Simulacre diagnòstic 77 + Auditoria 4 caixes + fallades'
                        : iso === '2026-12-30'
                        ? '⚡ Parells trampa + Lleis T1–T7 + imprimir 9 simulacres'
                        : iso === '2027-01-03'
                        ? '🛌 Dia no disponible · T24→6 gen, T10→8 gen, T34→10 gen, T1→11 gen (opcional 10m fallades)'
                        : iso === '2027-01-23'
                        ? '🌙 Nit tard (30–45m): 0 sim · Fallades + Punts Clau · T1→21 gen, T10→22 gen'
                        : '🥂 Cap d’Any · T12 fet 1 gen · T29→2 gen · T34→3 gen'
                      : meta.isExamDay
                      ? '🎯 Examen oficial Bombers Generalitat'
                      : meta.isPhase3Taper
                      ? '🧘 Fitxes PDF / Taules mestres + fallades + descans (0 sim)'
                      : meta.isPhase2Paper
                      ? `📄 Simulacre IMPRÈS en paper + Auditoria + subapartats${meta.isCalcDay ? ' + 🧮 15m' : ''}`
                      : meta.isSundayReview
                      ? '🌿 Consolidació errors + subapartats + descans (0 sim)'
                      : iso === '2027-01-02'
                      ? '📝 Sim 77 (en paper si arriba el material, o app) + 10m fórmules'
                      : `${meta.isSimDay ? '📝 Sim 77' : '🔍 Errors ampliat'}${meta.isCalcDay ? ' + 🧮 Càlcul 20m' : ''} + 5m fórmules`;
                    return (
                      <tr
                        key={iso}
                        onClick={() => {
                          setSelectedDate(iso);
                          const dtObj = new Date(`${iso}T12:00:00Z`);
                          setViewMonth({ year: dtObj.getUTCFullYear(), month: dtObj.getUTCMonth() });
                        }}
                        className={`cursor-pointer transition ${
                          isSelRow
                            ? 'bg-red-50/80 dark:bg-red-950/30'
                            : isTodayRow
                            ? 'bg-blue-50/70 dark:bg-blue-950/20'
                            : 'hover:bg-slate-50 dark:hover:bg-slate-800/40'
                        }`}
                      >
                        <td className="py-2 px-3 whitespace-nowrap font-extrabold text-slate-900 dark:text-white">
                          {wd} {label}
                          {isTodayRow && (
                            <span className="ml-1.5 text-[9px] px-1.5 py-0.5 rounded bg-blue-600 text-white font-extrabold">
                              AVUI
                            </span>
                          )}
                        </td>
                        <td className="py-2 px-2 whitespace-nowrap">
                          <span className={`px-1.5 py-0.5 rounded-md text-[10px] font-extrabold ${phaseCls}`}>
                            {phaseLabel}
                          </span>
                        </td>
                        <td className="py-2 px-3">
                          {meta.isExamDay ? (
                            <span className="text-red-600 font-bold">Tot el temari</span>
                          ) : meta.isPhase3Taper ? (
                            <span className="text-teal-700 dark:text-teal-300 font-semibold">Només taules mestres i febles</span>
                          ) : bridge && revTopics.length === 0 ? (
                            <span className="px-1.5 py-0.5 rounded bg-sky-100 dark:bg-sky-900/50 text-sky-800 dark:text-sky-200 text-[10px] font-bold">
                              {iso === '2027-01-23' ? 'Nit suau (0 temes pesats)' : 'Redistribuït'}
                            </span>
                          ) : (
                            <div className="flex flex-wrap gap-1">
                              {revTopics.map((t) => (
                                <button
                                  key={t.id}
                                  type="button"
                                  onClick={(e) => {
                                    e.stopPropagation();
                                    onOpenTopic(t.id, 'summary');
                                  }}
                                  className="px-1.5 py-0.5 rounded bg-slate-100 dark:bg-slate-800 hover:bg-red-100 dark:hover:bg-red-950/60 text-[10px] font-extrabold text-slate-700 dark:text-slate-200 hover:text-red-700"
                                  title={t.title}
                                >
                                  T{t.number}
                                </button>
                              ))}
                            </div>
                          )}
                        </td>
                        <td className="py-2 px-3 text-[11px] font-semibold text-slate-700 dark:text-slate-300">
                          {taskText}
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>
        );
      })()}

      {/* Agenda del dia seleccionat per sota del calendari */}
      <div className="w-full space-y-6">

        {/* Gestor de Temes i Subapartats que més costen (per als últims 9 i 30 dies) */}
        <div className="rounded-3xl border border-rose-200 dark:border-rose-900/60 bg-white dark:bg-slate-900 p-5 sm:p-6 shadow-sm space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <h3 className="text-sm sm:text-base font-extrabold text-slate-900 dark:text-white">
                🎯 Temes i Subapartats que Més em Costen (Sprint Final i Últims 9 Dies)
              </h3>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                Afegeix els subapartats concrets on falles més (ex: «Faltes Llei 5/94», «Pèrdues en paral·lel», «Exempcions ADR»). Es desen al núvol i apareixen automàticament al teu pla dels últims 9 dies.
              </p>
            </div>
            <span className="text-xs font-extrabold px-2.5 py-1 rounded-full bg-rose-100 dark:bg-rose-950/60 text-rose-700 dark:text-rose-300">
              {weakSubtopics.length} afegits
            </span>
          </div>

          <div className="flex flex-wrap gap-2">
            <select
              value={weakTopicId}
              onChange={(e) => setWeakTopicId(e.target.value)}
              className="rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 px-3 py-2 text-xs font-semibold text-slate-800 dark:text-slate-200 max-w-xs"
            >
              {topics.map((t) => (
                <option key={t.id} value={t.id}>
                  T{t.number} · {t.title}
                </option>
              ))}
            </select>
            <input
              type="text"
              value={weakSubtopicInput}
              onChange={(e) => setWeakSubtopicInput(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === 'Enter' && weakSubtopicInput.trim() && onAddWeakSubtopic) {
                  const found = topics.find((t) => t.id === weakTopicId);
                  onAddWeakSubtopic(weakTopicId, found?.number || 0, weakSubtopicInput);
                  setWeakSubtopicInput('');
                }
              }}
              placeholder="Subapartat concret (ex: Faltes 5/94, Codis Kemler, Pèrdues paral·lel)..."
              className="flex-1 min-w-[220px] rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 px-3 py-2 text-xs text-slate-800 dark:text-slate-200"
            />
            <button
              type="button"
              onClick={() => {
                if (!weakSubtopicInput.trim() || !onAddWeakSubtopic) return;
                const found = topics.find((t) => t.id === weakTopicId);
                onAddWeakSubtopic(weakTopicId, found?.number || 0, weakSubtopicInput);
                setWeakSubtopicInput('');
              }}
              className="px-4 py-2 rounded-xl bg-rose-600 hover:bg-rose-700 text-white text-xs font-extrabold shrink-0"
            >
              + Afegir Subapartat
            </button>
          </div>

          {weakSubtopics.length > 0 && (
            <div className="flex flex-wrap gap-2 pt-1">
              {weakSubtopics.map((ws) => (
                <div
                  key={ws.id}
                  className="inline-flex items-center gap-2 rounded-xl border border-rose-200 dark:border-rose-800 bg-rose-50/60 dark:bg-rose-950/30 px-3 py-1.5 text-xs"
                >
                  <button
                    type="button"
                    onClick={() => onOpenTopic(ws.topicId, 'summary')}
                    className="font-extrabold text-rose-800 dark:text-rose-200 hover:underline"
                  >
                    T{ws.topicNumber} · {ws.subtopic} →
                  </button>
                  {onRemoveWeakSubtopic && (
                    <button
                      type="button"
                      onClick={() => onRemoveWeakSubtopic(ws.id)}
                      className="text-rose-500 hover:text-rose-700"
                      title="Eliminar subapartat"
                    >
                      <X className="w-3.5 h-3.5" />
                    </button>
                  )}
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Agenda del dia seleccionat */}
        <div className="rounded-3xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 sm:p-6 shadow-sm space-y-5">
          <div>
            <span className="text-[11px] font-extrabold uppercase tracking-wider text-red-600 dark:text-red-400">
              Agenda del dia
            </span>
            <h3 className="text-lg font-extrabold text-slate-900 dark:text-white">
              {selectedDate === todayISO ? `Avui (${selectedDate})` : selectedDate}
            </h3>
          </div>

          {/* Repàs setmanal dels divendres */}
          {selectedIsFriday && (
            <div className="rounded-2xl border border-amber-300 dark:border-amber-800 bg-amber-50/80 dark:bg-amber-950/30 p-4 space-y-2.5">
              <div className="flex items-center gap-2 text-xs font-extrabold text-amber-900 dark:text-amber-200">
                <Calculator className="w-4 h-4 text-amber-600" />
                <span>Divendres · Repàs Setmanal de Càlculs</span>
              </div>
              <p className="text-xs text-amber-800 dark:text-amber-300">
                Sessió setmanal amb 10 problemes aleatoris de Física, Química, Electricitat i Hidràulica amb pissarra integrada.
              </p>
              <button
                onClick={() => onOpenCalculations('friday')}
                className="w-full py-2 rounded-xl bg-amber-500 hover:bg-amber-600 text-slate-950 text-xs font-extrabold transition-colors"
              >
                Iniciar Repàs dels 10 Problemes →
              </button>
            </div>
          )}

          {/* Planificar tema per aquest dia */}
          <div className="space-y-2">
            <label className="text-xs font-bold text-slate-600 dark:text-slate-400 block">
              Planificar un tema per estudiar aquest dia:
            </label>
            <div className="flex gap-2">
              <select
                value={topicToPlan}
                onChange={(e) => setTopicToPlan(e.target.value)}
                className="flex-1 min-w-0 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 px-3 py-2 text-xs font-semibold text-slate-800 dark:text-slate-200"
              >
                {topics.map((t) => (
                  <option key={t.id} value={t.id}>
                    Tema {t.number} · {t.title}
                  </option>
                ))}
              </select>
              <button
                onClick={() => onScheduleTopic(selectedDate, topicToPlan)}
                className="px-3.5 py-2 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-xs font-extrabold shrink-0"
              >
                Afegir
              </button>
            </div>
          </div>

          {/* Llista de Repassos (Corba de l'Oblit) + Estudis planificats */}
          <div className="space-y-3 max-h-[680px] overflow-y-auto pr-1">
            {(() => {
              const bridge = BRIDGE_DAYS_PLAN[selectedDate];
              if (!bridge) return null;
              return (
                <div className="rounded-2xl border border-sky-300 dark:border-sky-800 bg-sky-50/70 dark:bg-sky-950/30 p-4 space-y-2.5">
                  <div>
                    <div className="text-xs font-extrabold text-sky-900 dark:text-sky-200">
                      {bridge.title}
                    </div>
                    <p className="text-[11px] text-sky-800/80 dark:text-sky-300/80 mt-0.5">
                      {bridge.subtitle}
                    </p>
                  </div>
                  <div className="space-y-1.5">
                    {bridge.tasks.map((task, tIdx) => (
                      <div
                        key={tIdx}
                        className="flex flex-wrap items-center justify-between gap-2 rounded-xl bg-white dark:bg-slate-900 border border-sky-100 dark:border-slate-800 px-3 py-2 text-[11px] font-bold text-slate-800 dark:text-slate-200"
                      >
                        <span>{tIdx + 1}. {task.label}</span>
                        {task.action === 'sim' && onStartReviewedTopicsTest && (
                          <button
                            type="button"
                            onClick={() => onStartReviewedTopicsTest(topics.map((t) => t.id))}
                            className="px-2.5 py-1 rounded-lg bg-purple-600 hover:bg-purple-700 text-white text-[10px] font-extrabold shrink-0"
                          >
                            Fer Simulacre →
                          </button>
                        )}
                        {task.action === 'mistakes' && onOpenMistakesReview && (
                          <button
                            type="button"
                            onClick={onOpenMistakesReview}
                            className="px-2.5 py-1 rounded-lg bg-rose-600 hover:bg-rose-700 text-white text-[10px] font-extrabold shrink-0"
                          >
                            Fallades →
                          </button>
                        )}
                        {task.action === 'keypoints' && onOpenKeyPoints && (
                          <button
                            type="button"
                            onClick={onOpenKeyPoints}
                            className="px-2.5 py-1 rounded-lg bg-sky-600 hover:bg-sky-700 text-white text-[10px] font-extrabold shrink-0"
                          >
                            Fitxes PDF →
                          </button>
                        )}
                        {task.action === 'tricks' && onOpenCalcTricks && (
                          <button
                            type="button"
                            onClick={onOpenCalcTricks}
                            className="px-2.5 py-1 rounded-lg bg-amber-500 hover:bg-amber-600 text-slate-950 text-[10px] font-extrabold shrink-0"
                          >
                            Fórmules →
                          </button>
                        )}
                      </div>
                    ))}
                  </div>
                  {bridge.extraTopicNums.length > 0 && (
                    <div className="pt-2 border-t border-sky-200 dark:border-sky-800/60 space-y-1">
                      <div className="text-[10px] font-extrabold uppercase tracking-wider text-sky-800 dark:text-sky-300">
                        Accés directe Lleis (T1–T7):
                      </div>
                      <div className="flex flex-wrap gap-1.5">
                        {bridge.extraTopicNums.map((num) => {
                          const t = topics.find((x) => x.number === num);
                          if (!t) return null;
                          return (
                            <button
                              key={t.id}
                              type="button"
                              onClick={() => onOpenTopic(t.id, 'summary')}
                              className="px-2 py-1 rounded-lg bg-white dark:bg-slate-900 border border-sky-200 dark:border-sky-800 text-[11px] font-extrabold text-sky-800 dark:text-sky-200 hover:bg-sky-100"
                              title={t.title}
                            >
                              T{t.number} →
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  )}
                </div>
              );
            })()}
            {selectedReviews.length === 0 && selectedPlanned.length === 0 && !BRIDGE_DAYS_PLAN[selectedDate] && (
              <div className="rounded-2xl border border-dashed border-slate-200 dark:border-slate-800 p-4 text-center text-xs text-slate-500">
                Cap repàs ni estudi planificat per aquest dia. Afegeix un tema a dalt!
              </div>
            )}

            {[
              ...selectedReviews.map((t) => ({ topic: t, kind: 'review' })),
              ...selectedPlanned.map((t) => ({ topic: t, kind: 'plan' }))
            ].map(({ topic, kind }, idx) => {
              const rounds = topicRounds[topic.id] || 0;
              const isSecondOrMore = rounds >= 1;
              const sp = spacedMap[topic.id];
              const stageIdx = sp ? sp.reviewStage || 0 : 0;
              const stageDays = EBBINGHAUS_STAGES[stageIdx] || 1;
              const isOverdue = kind === 'review' && sp?.nextReviewAt && sp.nextReviewAt < todayISO;

              return (
                <div
                  key={`${kind}-${topic.id}-${idx}`}
                  className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-950/60 p-3.5 space-y-2.5"
                >
                  <div className="flex items-start justify-between gap-2">
                    <div className="space-y-1">
                      <div className="flex flex-wrap items-center gap-1.5">
                        <span
                          className={`px-2 py-0.5 rounded-md text-[10px] font-extrabold ${
                            kind === 'review'
                              ? 'bg-red-600 text-white'
                              : 'bg-blue-600 text-white'
                          }`}
                        >
                          {kind === 'review' ? 'Repàs Oblit' : 'Estudi'}
                        </span>
                        {kind === 'review' && sp && (
                          <span className="px-2 py-0.5 rounded-md text-[10px] font-extrabold bg-indigo-100 dark:bg-indigo-950/60 text-indigo-700 dark:text-indigo-300">
                            Etapa {stageIdx + 1}/{EBBINGHAUS_STAGES.length} · +{stageDays}d
                          </span>
                        )}
                        {isOverdue && (
                          <span className="px-2 py-0.5 rounded-md text-[10px] font-extrabold bg-amber-500 text-slate-950">
                            Endarrerit ({sp.nextReviewAt})
                          </span>
                        )}
                      </div>
                      <button
                        type="button"
                        onClick={() => onOpenTopic(topic.id, 'summary')}
                        className="text-left text-xs sm:text-sm font-extrabold text-red-700 dark:text-red-400 hover:underline flex items-center gap-1"
                        title="Obrir el resum d'aquest tema"
                      >
                        <span>Tema {topic.number} · {topic.title} →</span>
                      </button>
                    </div>

                    <div className="flex items-center gap-1.5 shrink-0">
                      <button
                        type="button"
                        onClick={() => handleMarkReviewedWithConfirm(topic)}
                        className="px-2.5 py-1.5 rounded-lg bg-emerald-600 text-white text-[11px] font-extrabold hover:bg-emerald-700"
                      >
                        Repassat ✓
                      </button>
                      {kind === 'plan' && (
                        <button
                          type="button"
                          onClick={() => onUnscheduleTopic(selectedDate, topic.id)}
                          className="p-1 text-slate-400 hover:text-red-600"
                          title="Treure del dia"
                        >
                          <X className="w-3.5 h-3.5" />
                        </button>
                      )}
                    </div>
                  </div>
                </div>
              );
            })}
            {(() => {
              if (BRIDGE_DAYS_PLAN[selectedDate]) return null;
              const meta = getSprintDayMeta(selectedDate);
              if (!isSprintActive && !meta.isInLast30Days && !meta.isExamDay) return null;
              if (selectedDate < todayISO) return null;
              return (
                <div className="space-y-3">
                  <div className="rounded-2xl border border-amber-300 dark:border-amber-800 bg-amber-50/70 dark:bg-amber-950/30 px-3.5 py-2.5 text-[11px] font-bold text-amber-950 dark:text-amber-200 space-y-1.5">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span>
                        {meta.isExamDay
                          ? `🎯 DIA DE L'EXAMEN (${examISO.split('-').reverse().join('/')})`
                          : meta.isPhase3Taper
                          ? `🧘 FASE 3 · ÚLTIMES 48h (Falten ${meta.daysLeft} ${meta.daysLeft === 1 ? 'dia' : 'dies'}) · Descàrrega Cognitiva`
                          : meta.isPhase2Paper
                          ? `📄 FASE 2 · D9–D3 (Falten ${meta.daysLeft} dies) · Simulacre Imprès Diari + Cirurgia de Subapartats`
                          : meta.isPhase1
                          ? `🔥 FASE 1 · D30–D10 (Falten ${meta.daysLeft} dies) · Precisió 7,5 → 9/10`
                          : `🔥 Mode Cicle 10 Dies · 34 Temes`}
                      </span>
                      <span className="text-[10px] font-extrabold px-2 py-0.5 rounded-full bg-amber-200/80 dark:bg-amber-900/60">
                        {meta.isPhase3Taper
                          ? '0 simulacres · 0 càlcul pesat'
                          : meta.isPhase2Paper
                          ? '2 temes/dia + paper diari'
                          : '3–4 temes/dia · màx. 1 llei · màx. 1 càlcul'}
                      </span>
                    </div>
                    {meta.isInLast30Days && (
                      <div className="flex flex-wrap gap-1.5 text-[10px] font-semibold">
                        <span className={`px-2 py-0.5 rounded-md ${meta.isPhase1 ? 'bg-purple-600 text-white' : 'bg-white/70 dark:bg-slate-900/60 text-slate-600 dark:text-slate-300'}`}>
                          Fase 1 · D30–10: 3–4 temes + 5 Sim/set + 2 Càlc/set
                        </span>
                        <span className={`px-2 py-0.5 rounded-md ${meta.isPhase2Paper ? 'bg-rose-600 text-white' : 'bg-white/70 dark:bg-slate-900/60 text-slate-600 dark:text-slate-300'}`}>
                          Fase 2 · D9–3: Paper diari + 2 temes + Subapartats
                        </span>
                        <span className={`px-2 py-0.5 rounded-md ${meta.isPhase3Taper ? 'bg-teal-600 text-white' : 'bg-white/70 dark:bg-slate-900/60 text-slate-600 dark:text-slate-300'}`}>
                          Fase 3 · D2–1: Descàrrega 48h
                        </span>
                      </div>
                    )}
                  </div>

                  {meta.isPhase1 && (
                    <div className="rounded-2xl border border-indigo-200 dark:border-indigo-800 bg-indigo-50/50 dark:bg-indigo-950/25 p-4 space-y-2.5">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <div className="text-[11px] font-extrabold uppercase tracking-wider text-indigo-800 dark:text-indigo-300">
                          Blocs del Dia · Fase 1 (Cicle 10 dies · Pressupost màx. 4 h)
                        </div>
                        <span className="text-[10px] font-extrabold px-2 py-0.5 rounded-full bg-indigo-200/80 dark:bg-indigo-900/60 text-indigo-900 dark:text-indigo-200">
                          {meta.isSundayReview
                            ? '⏱ 3 h (descans extra)'
                            : meta.isFridayDeepFix
                            ? '⏱ 4 h (150m temes + 35m càlc + 45m errors + 10m fórm.)'
                            : meta.isCalcDay
                            ? '⏱ 4 h (115m temes + 75m sim + 25m errors + 20m càlc + 5m fórm.)'
                            : '⏱ 4 h (130m temes + 75m sim + 25m errors + 10m fórm.)'}
                        </span>
                      </div>

                      {meta.isSimDay && (
                        <div className="flex flex-wrap items-center justify-between gap-2 rounded-xl bg-white dark:bg-slate-900 border border-purple-200 dark:border-purple-900/60 px-3 py-2.5">
                          <div>
                            <div className="text-xs font-extrabold text-purple-700 dark:text-purple-300">
                              {selectedDate === '2027-01-02'
                                ? '📝 75 min · Simulacre 77 (en paper si t’arriba el material, o a l’app · -0,25)'
                                : '📝 75 min · Simulacre 77 preguntes (-0,25/error · 5/setmana)'}
                            </div>
                            <div className="text-[11px] text-slate-500 dark:text-slate-400">
                              Regla EV: 0 descartades = en blanc · 2 descartades (50/50) = contesta sempre!
                            </div>
                          </div>
                          {onStartReviewedTopicsTest && (
                            <button
                              type="button"
                              onClick={() => onStartReviewedTopicsTest(topics.map((t) => t.id))}
                              className="px-3 py-1.5 rounded-lg bg-purple-600 hover:bg-purple-700 text-white text-[11px] font-extrabold"
                            >
                              Fer Simulacre →
                            </button>
                          )}
                        </div>
                      )}

                      {meta.isSundayReview && (
                        <div className="rounded-xl bg-amber-50 dark:bg-amber-950/30 border border-amber-300 dark:border-amber-800 px-3 py-2.5">
                          <div className="text-xs font-extrabold text-amber-800 dark:text-amber-300">
                            🌿 Diumenge de Consolidació (3 h · 1 h extra de descans!)
                          </div>
                          <div className="text-[11px] text-amber-700/90 dark:text-amber-200/80">
                            0 simulacres nous i 0 càlcul pesat: 90m temes del dia (fitxa ràpida) + 45m fallades + 45m subapartats febles.
                          </div>
                        </div>
                      )}

                      <div className="flex flex-wrap items-center justify-between gap-2 rounded-xl bg-white dark:bg-slate-900 border border-rose-200 dark:border-rose-900/60 px-3 py-2.5">
                        <div>
                          <div className="text-xs font-extrabold text-rose-700 dark:text-rose-300">
                            🔍 {meta.isSundayReview || meta.isFridayDeepFix ? '45 min' : '25 min'} · Auditoria d&apos;Errors (4 Caixes) + Fallades (1–3–7–30)
                          </div>
                          <div className="text-[11px] text-slate-500 dark:text-slate-400">
                            {meta.isSundayReview || meta.isFridayDeepFix
                              ? 'Sessió ampliada: liquida els errors de la setmana (Manual / Lectura / Càlcul / Risc).'
                              : 'Classifica cada fallada (Manual / Lectura / Càlcul / Risc -0,25) i repassa les pendents.'}
                          </div>
                        </div>
                        {onOpenMistakesReview && (
                          <button
                            type="button"
                            onClick={onOpenMistakesReview}
                            className="px-3 py-1.5 rounded-lg bg-rose-600 hover:bg-rose-700 text-white text-[11px] font-extrabold"
                          >
                            Repassar Fallades →
                          </button>
                        )}
                      </div>

                      {meta.isCalcDay && (
                        <div className="flex flex-wrap items-center justify-between gap-2 rounded-xl bg-white dark:bg-slate-900 border border-indigo-200 dark:border-indigo-900/60 px-3 py-2.5">
                          <div>
                            <div className="text-xs font-extrabold text-indigo-700 dark:text-indigo-300">
                              🧮 {meta.isFridayDeepFix ? '35 min' : '20 min'} · Càlcul Quirúrgic Adaptatiu (2 cops/setmana)
                            </div>
                            <div className="text-[11px] text-slate-500 dark:text-slate-400">
                              Només Dt i Dv: prioritza els problemes on falles més, amb valors canviats.
                            </div>
                          </div>
                          <button
                            type="button"
                            onClick={() => onOpenCalculations('adaptive')}
                            className="px-3 py-1.5 rounded-lg bg-indigo-600 hover:bg-indigo-700 text-white text-[11px] font-extrabold"
                          >
                            Fer Problemes →
                          </button>
                        </div>
                      )}

                      <div className="flex flex-wrap items-center justify-between gap-2 rounded-xl bg-white dark:bg-slate-900 border border-amber-200 dark:border-slate-800 px-3 py-2">
                        <div>
                          <div className="text-xs font-extrabold text-slate-900 dark:text-white">
                            ⚡ {meta.isCalcDay ? '5 min' : '10 min'} · Fórmules i Deducció Sense Càlculs {meta.isSundayReview ? '(opcional)' : '(diari)'}
                          </div>
                          <div className="text-[11px] text-slate-500 dark:text-slate-400">
                            Aproximacions, unitats i descarts ràpids per ordre de magnitud.
                          </div>
                        </div>
                        {onOpenCalcTricks && (
                          <button
                            type="button"
                            onClick={onOpenCalcTricks}
                            className="px-3 py-1.5 rounded-lg bg-amber-500 hover:bg-amber-600 text-slate-950 text-[11px] font-extrabold"
                          >
                            Fórmules →
                          </button>
                        )}
                      </div>

                      {(meta.isSundayReview || meta.isFridayDeepFix) && weakSubtopics.length > 0 && (
                        <div className="pt-2 border-t border-indigo-200 dark:border-indigo-800/60 space-y-1.5">
                          <div className="text-[11px] font-extrabold text-rose-800 dark:text-rose-300">
                            🎯 {meta.isSundayReview ? '45 min · ' : ''}Subapartats febles per atacar avui:
                          </div>
                          <div className="flex flex-wrap gap-1.5">
                            {weakSubtopics.map((ws) => (
                              <button
                                key={ws.id}
                                type="button"
                                onClick={() => onOpenTopic(ws.topicId, 'summary')}
                                className="px-2.5 py-1 rounded-lg bg-white dark:bg-slate-900 border border-rose-200 dark:border-rose-800 text-[11px] font-bold text-rose-800 dark:text-rose-200 hover:bg-rose-100"
                              >
                                T{ws.topicNumber} · {ws.subtopic} →
                              </button>
                            ))}
                          </div>
                        </div>
                      )}
                    </div>
                  )}

                  {meta.isPhase2Paper && (
                    <div className="rounded-xl bg-rose-50 dark:bg-rose-950/30 border border-rose-300 dark:border-rose-800 p-3.5 space-y-2.5">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <div>
                          <div className="text-xs font-extrabold text-rose-800 dark:text-rose-300">
                            📄 75 min · Simulacre Diari IMPRÈS en Paper (77 preg. · hora real)
                          </div>
                          <div className="text-[11px] text-rose-700/80 dark:text-rose-300/80">
                            Pressupost total 4 h: 75m paper + 30m errors + 60m subapartats + {meta.isCalcDay ? '45m temes + 15m càlc + 15m fórm./pausa' : '60m temes + 15m fórm./pausa'}.
                          </div>
                        </div>
                        {onTogglePrintedSimulacrum && (
                          <button
                            type="button"
                            onClick={() => onTogglePrintedSimulacrum(selectedDate)}
                            className={`px-3 py-1.5 rounded-lg text-[11px] font-extrabold ${
                              printedSims[selectedDate]
                                ? 'bg-emerald-600 text-white'
                                : 'bg-rose-600 hover:bg-rose-700 text-white'
                            }`}
                          >
                            {printedSims[selectedDate] ? 'Imprès Fet ✓' : 'Marcar Fet'}
                          </button>
                        )}
                      </div>

                      <div className="flex flex-wrap items-center justify-between gap-2 rounded-xl bg-white dark:bg-slate-900 border border-rose-200 dark:border-rose-900/60 px-3 py-2">
                        <div className="text-xs font-bold text-slate-800 dark:text-slate-200">
                          🔍 30 min · Auditoria d&apos;Errors + Preguntes Fallades (1–3–7–30)
                        </div>
                        {onOpenMistakesReview && (
                          <button
                            type="button"
                            onClick={onOpenMistakesReview}
                            className="px-2.5 py-1 rounded-lg bg-rose-600 hover:bg-rose-700 text-white text-[11px] font-extrabold"
                          >
                            Fallades →
                          </button>
                        )}
                      </div>

                      <div className="flex flex-wrap gap-2">
                        {meta.isCalcDay && (
                          <button
                            type="button"
                            onClick={() => onOpenCalculations('adaptive')}
                            className="px-3 py-1.5 rounded-lg bg-indigo-600 hover:bg-indigo-700 text-white text-[11px] font-extrabold"
                          >
                            🧮 Microsessió Càlcul (15 min) →
                          </button>
                        )}
                        {onOpenCalcTricks && (
                          <button
                            type="button"
                            onClick={onOpenCalcTricks}
                            className="px-3 py-1.5 rounded-lg bg-amber-500 hover:bg-amber-600 text-slate-950 text-[11px] font-extrabold"
                          >
                            ⚡ 5 min Fórmules →
                          </button>
                        )}
                      </div>

                      {weakSubtopics.length > 0 && (
                        <div className="pt-2 border-t border-rose-200 dark:border-rose-800/60 space-y-1.5">
                          <div className="text-[11px] font-extrabold text-rose-900 dark:text-rose-200">
                            🎯 Cirurgia de subapartats febles (+ 2 temes prioritaris a dalt):
                          </div>
                          <div className="flex flex-wrap gap-1.5">
                            {weakSubtopics.map((ws) => (
                              <button
                                key={ws.id}
                                type="button"
                                onClick={() => onOpenTopic(ws.topicId, 'summary')}
                                className="px-2.5 py-1 rounded-lg bg-white dark:bg-slate-900 border border-rose-200 dark:border-rose-800 text-[11px] font-bold text-rose-800 dark:text-rose-200 hover:bg-rose-100"
                              >
                                T{ws.topicNumber} · {ws.subtopic} →
                              </button>
                            ))}
                          </div>
                        </div>
                      )}
                    </div>
                  )}

                  {meta.isPhase3Taper && (
                    <div className="rounded-2xl border border-teal-300 dark:border-teal-800 bg-teal-50/70 dark:bg-teal-950/30 p-4 space-y-2.5">
                      <div className="text-xs font-extrabold text-teal-900 dark:text-teal-200">
                        🧘 Fase 3 · Últimes 48h (màx. 2 h 15 min/dia — 0 simulacres, 0 càlcul pesat)
                      </div>
                      <div className="flex flex-wrap items-center justify-between gap-2 rounded-xl bg-white dark:bg-slate-900 border border-teal-200 dark:border-teal-800 px-3 py-2.5">
                        <div>
                          <div className="text-xs font-extrabold text-slate-900 dark:text-white">
                            📋 Taules Mestres, Fitxes PDF i Mnemotècnies
                          </div>
                          <div className="text-[11px] text-slate-500 dark:text-slate-400">
                            Repàs lleuger de xifres crítiques, terminis legals (T1–T7) i codis oficials.
                          </div>
                        </div>
                        {onOpenKeyPoints && (
                          <button
                            type="button"
                            onClick={onOpenKeyPoints}
                            className="px-3 py-1.5 rounded-lg bg-teal-600 hover:bg-teal-700 text-white text-[11px] font-extrabold"
                          >
                            Obrir Fitxes PDF →
                          </button>
                        )}
                      </div>
                      <div className="flex flex-wrap items-center justify-between gap-2 rounded-xl bg-white dark:bg-slate-900 border border-teal-200 dark:border-teal-800 px-3 py-2.5">
                        <div className="text-xs font-bold text-slate-800 dark:text-slate-200">
                          🎯 Últim repàs curt de subapartats febles i preguntes fallades
                        </div>
                        {onOpenMistakesReview && (
                          <button
                            type="button"
                            onClick={onOpenMistakesReview}
                            className="px-3 py-1.5 rounded-lg bg-rose-600 hover:bg-rose-700 text-white text-[11px] font-extrabold"
                          >
                            Fallades →
                          </button>
                        )}
                      </div>
                      {weakSubtopics.length > 0 && (
                        <div className="flex flex-wrap gap-1.5 pt-1">
                          {weakSubtopics.map((ws) => (
                            <button
                              key={ws.id}
                              type="button"
                              onClick={() => onOpenTopic(ws.topicId, 'summary')}
                              className="px-2.5 py-1 rounded-lg bg-white dark:bg-slate-900 border border-teal-200 dark:border-teal-800 text-[11px] font-bold text-teal-800 dark:text-teal-200 hover:bg-teal-100"
                            >
                              T{ws.topicNumber} · {ws.subtopic} →
                            </button>
                          ))}
                        </div>
                      )}
                      <p className="text-[11px] font-semibold text-teal-800 dark:text-teal-300 pt-1">
                        😴 Dormir 7–8 h, hidratació, preparar documentació/llapis/cronòmetre i arribar amb el cap fresc al 30 de gener.
                      </p>
                    </div>
                  )}
                </div>
              );
            })()}
            {selectedDate === todayISO && (topicsNotInWheel.length > 0 || dailyWheelProposals.length > 0) && (
              <div className="rounded-2xl border border-indigo-200 dark:border-indigo-900/60 bg-indigo-50/60 dark:bg-indigo-950/25 p-3.5 space-y-2.5">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="text-[11px] font-extrabold uppercase tracking-wider text-indigo-800 dark:text-indigo-300">
                    Roda dels 34 Temes: {inWheelCount}/34 a la roda ({topicsNotInWheel.length} pendents d&apos;entrar)
                  </div>
                  <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-indigo-100 dark:bg-indigo-900/60 text-indigo-800 dark:text-indigo-200">
                    {Math.round((inWheelCount / topics.length) * 100)}%
                  </span>
                </div>

                {dailyWheelProposals.length > 0 && (
                  <div className="space-y-1.5">
                    <div className="text-[11px] font-bold text-slate-700 dark:text-slate-300">
                      Proposta d&apos;avui (per mantenir ritme i incorporar tots els temes):
                    </div>
                    {dailyWheelProposals.map(({ topic, reason }) => (
                      <div
                        key={`prop-${topic.id}`}
                        className="flex flex-wrap items-center justify-between gap-2 rounded-xl bg-white dark:bg-slate-900 border border-indigo-100 dark:border-indigo-900/50 px-3 py-2"
                      >
                        <button
                          type="button"
                          onClick={() => onOpenTopic(topic.id, 'manual')}
                          className="text-left text-xs font-extrabold text-indigo-800 dark:text-indigo-300 hover:underline"
                        >
                          Tema {topic.number} · {topic.title} →
                          <span className="ml-1.5 text-[10px] font-semibold text-slate-500">({reason})</span>
                        </button>
                        <div className="flex items-center gap-1.5">
                          <button
                            type="button"
                            onClick={() => onScheduleTopic(todayISO, topic.id)}
                            className="px-2 py-1 rounded-lg bg-indigo-600 hover:bg-indigo-700 text-white text-[10.5px] font-extrabold"
                          >
                            + Afegir a avui
                          </button>
                          <button
                            type="button"
                            onClick={() => handleMarkReviewedWithConfirm(topic)}
                            className="px-2 py-1 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white text-[10.5px] font-extrabold"
                          >
                            Entrar a roda ✓
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                )}

                {topicsNotInWheel.length > 0 && (
                  <div className="pt-1">
                    <div className="text-[10px] font-bold text-slate-500 dark:text-slate-400 mb-1">
                      Falten per entrar a la roda:
                    </div>
                    <div className="flex flex-wrap gap-1 max-h-20 overflow-y-auto">
                      {topicsNotInWheel.map((t) => (
                        <button
                          key={`missing-${t.id}`}
                          type="button"
                          onClick={() => onOpenTopic(t.id, 'manual')}
                          className="px-1.5 py-0.5 rounded-md bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-[10px] font-bold text-slate-700 dark:text-slate-300 hover:border-indigo-400"
                          title={`Obrir Tema ${t.number}: ${t.title}`}
                        >
                          T{t.number}
                        </button>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            )}

            {selectedDone.length > 0 && (
              <div className="rounded-2xl border border-emerald-200 dark:border-emerald-900/60 bg-emerald-50/70 dark:bg-emerald-950/25 p-3.5 space-y-2">
                <div className="text-[11px] font-extrabold uppercase tracking-wider text-emerald-700 dark:text-emerald-300 flex items-center gap-1.5">
                  <CheckCircle2 className="w-3.5 h-3.5" />
                  <span>Repassats aquest dia ✓ ({selectedDone.length})</span>
                </div>
                <div className="space-y-1.5">
                  {selectedDone.map((item, i) => (
                    <div
                      key={`${item.topicId}-${i}`}
                      className="flex flex-wrap items-center justify-between gap-2 rounded-xl bg-white dark:bg-slate-900 border border-emerald-200/80 dark:border-emerald-900/40 px-3 py-2 text-xs"
                    >
                      <span className="font-bold text-slate-900 dark:text-white">
                        ✓ Tema {item.topic.number} · {item.topic.title}
                      </span>
                      <span className="text-[11px] font-extrabold text-emerald-700 dark:text-emerald-300">
                        Pròxim repàs: {item.nextReviewAt}
                      </span>
                    </div>
                  ))}
                </div>
                {typeof onStartReviewedTopicsTest === 'function' && (
                  <div className="pt-1.5 border-t border-emerald-200/80 dark:border-emerald-900/50 flex flex-wrap items-center justify-between gap-2">
                    <span className="text-[11px] font-bold text-emerald-800 dark:text-emerald-200">
                      Vols consolidar-los amb un test barrejat ({selectedDone.map((d) => `T${d.topic.number}`).join(', ')})?
                    </span>
                    <button
                      type="button"
                      onClick={() =>
                        onStartReviewedTopicsTest([
                          ...new Set(selectedDone.map((d) => d.topicId))
                        ])
                      }
                      className="rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white px-3 py-1.5 text-xs font-extrabold shadow-xs transition"
                    >
                      Proposta de Test ({selectedDone.length} {selectedDone.length === 1 ? 'tema' : 'temes'}) →
                    </button>
                  </div>
                )}
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Modal confirmació següent repàs (Regla de l'Oblit) */}
      {reviewConfirmModal && (
        <div
          onClick={() => setReviewConfirmModal(null)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 backdrop-blur-xs p-4"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="max-w-sm w-full rounded-3xl border border-emerald-200 dark:border-emerald-900 bg-white dark:bg-slate-900 p-6 shadow-2xl space-y-4 text-center"
          >
            <div className="w-12 h-12 rounded-2xl bg-emerald-100 dark:bg-emerald-950/60 text-emerald-600 dark:text-emerald-400 flex items-center justify-center mx-auto">
              <CheckCircle2 className="w-6 h-6" />
            </div>
            <div className="space-y-1">
              <div className="text-xs font-extrabold uppercase tracking-wider text-emerald-600 dark:text-emerald-400">
                Repàs registrat ✓
              </div>
              <h3 className="text-base font-extrabold text-slate-900 dark:text-white">
                {reviewConfirmModal.topicTitle}
              </h3>
              <p className="text-sm text-slate-600 dark:text-slate-300 pt-1">
                Aquest tema et toca repassar-lo el dia{' '}
                <strong className="text-emerald-700 dark:text-emerald-300">
                  {reviewConfirmModal.nextReviewAt.split('-').reverse().join('/')}
                </strong>{' '}
                (+{reviewConfirmModal.intervalDays} {reviewConfirmModal.intervalDays === 1 ? 'dia' : 'dies'}).
              </p>
            </div>
            <button
              type="button"
              onClick={() => setReviewConfirmModal(null)}
              className="w-full rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white py-2.5 text-sm font-extrabold shadow-sm"
            >
              Okei
            </button>
          </div>
        </div>
      )}

      {/* Estadístiques de repassos i avisos 01:00 AM (sota l'agenda) */}
      <div className="rounded-3xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 sm:p-6 shadow-sm space-y-5">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="text-xs font-extrabold text-slate-700 dark:text-slate-300">
            Control de Repassos Espaiats (Regla de l&apos;Oblit)
          </div>

          <button
            onClick={() => onToggleDailyEmail(!dailyEmailEnabled)}
            className={`px-3.5 py-2 rounded-xl text-xs font-extrabold border transition-all ${
              dailyEmailEnabled
                ? 'bg-emerald-600 text-white border-emerald-600'
                : 'bg-white dark:bg-slate-900 text-slate-600 dark:text-slate-300 border-slate-300 dark:border-slate-700'
            }`}
          >
            {dailyEmailEnabled ? 'Avisos correu 01:00 AM: Activats ✓' : 'Avisos correu 01:00 AM: Desactivats'}
          </button>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
          <div className="rounded-2xl border border-red-200 dark:border-red-900/50 bg-red-50/70 dark:bg-red-950/30 p-3.5">
            <div className="text-[11px] font-extrabold uppercase tracking-wider text-red-700 dark:text-red-300">
              Pendents Avui / Endarrerits
            </div>
            <div className="text-2xl font-extrabold text-red-600 dark:text-red-400 mt-1">
              {dueNowTopics.length}
            </div>
          </div>
          <div className="rounded-2xl border border-blue-200 dark:border-blue-900/50 bg-blue-50/70 dark:bg-blue-950/30 p-3.5">
            <div className="text-[11px] font-extrabold uppercase tracking-wider text-blue-700 dark:text-blue-300">
              Pròxims 7 Dies
            </div>
            <div className="text-2xl font-extrabold text-blue-600 dark:text-blue-400 mt-1">
              {upcoming7Topics.length}
            </div>
          </div>
          <div className="rounded-2xl border border-emerald-200 dark:border-emerald-900/50 bg-emerald-50/70 dark:bg-emerald-950/30 p-3.5">
            <div className="text-[11px] font-extrabold uppercase tracking-wider text-emerald-700 dark:text-emerald-300">
              Consolidats (≥ 14d)
            </div>
            <div className="text-2xl font-extrabold text-emerald-600 dark:text-emerald-400 mt-1">
              {consolidatedTopics.length}
            </div>
          </div>
          <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-950/40 p-3.5">
            <div className="text-[11px] font-extrabold uppercase tracking-wider text-slate-600 dark:text-slate-400">
              Cicle Ebbinghaus
            </div>
            <div className="text-xs font-extrabold text-slate-800 dark:text-slate-200 mt-1.5">
              1d → 3d → 7d → 14d → 30d → 60d
            </div>
            <div className="text-[11px] text-slate-500 mt-0.5">
              {activeSpacedTopics.length}/{topics.length} temes en seguiment
            </div>
            {selectedDate === todayISO && (topicsNotInWheel.length > 0 || dailyWheelProposals.length > 0) && (
              <div className="rounded-2xl border border-indigo-200 dark:border-indigo-900/60 bg-indigo-50/60 dark:bg-indigo-950/25 p-3.5 space-y-2.5">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="text-[11px] font-extrabold uppercase tracking-wider text-indigo-800 dark:text-indigo-300">
                    Roda dels 34 Temes: {inWheelCount}/34 a la roda ({topicsNotInWheel.length} pendents d&apos;entrar)
                  </div>
                  <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-indigo-100 dark:bg-indigo-900/60 text-indigo-800 dark:text-indigo-200">
                    {Math.round((inWheelCount / topics.length) * 100)}%
                  </span>
                </div>

                {dailyWheelProposals.length > 0 && (
                  <div className="space-y-1.5">
                    <div className="text-[11px] font-bold text-slate-700 dark:text-slate-300">
                      Proposta d&apos;avui (per mantenir ritme i incorporar tots els temes):
                    </div>
                    {dailyWheelProposals.map(({ topic, reason }) => (
                      <div
                        key={`prop-${topic.id}`}
                        className="flex flex-wrap items-center justify-between gap-2 rounded-xl bg-white dark:bg-slate-900 border border-indigo-100 dark:border-indigo-900/50 px-3 py-2"
                      >
                        <button
                          type="button"
                          onClick={() => onOpenTopic(topic.id, 'manual')}
                          className="text-left text-xs font-extrabold text-indigo-800 dark:text-indigo-300 hover:underline"
                        >
                          Tema {topic.number} · {topic.title} →
                          <span className="ml-1.5 text-[10px] font-semibold text-slate-500">({reason})</span>
                        </button>
                        <div className="flex items-center gap-1.5">
                          <button
                            type="button"
                            onClick={() => onScheduleTopic(todayISO, topic.id)}
                            className="px-2 py-1 rounded-lg bg-indigo-600 hover:bg-indigo-700 text-white text-[10.5px] font-extrabold"
                          >
                            + Afegir a avui
                          </button>
                          <button
                            type="button"
                            onClick={() => handleMarkReviewedWithConfirm(topic)}
                            className="px-2 py-1 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white text-[10.5px] font-extrabold"
                          >
                            Entrar a roda ✓
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                )}

                {topicsNotInWheel.length > 0 && (
                  <div className="pt-1">
                    <div className="text-[10px] font-bold text-slate-500 dark:text-slate-400 mb-1">
                      Falten per entrar a la roda:
                    </div>
                    <div className="flex flex-wrap gap-1 max-h-20 overflow-y-auto">
                      {topicsNotInWheel.map((t) => (
                        <button
                          key={`missing-${t.id}`}
                          type="button"
                          onClick={() => onOpenTopic(t.id, 'manual')}
                          className="px-1.5 py-0.5 rounded-md bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-[10px] font-bold text-slate-700 dark:text-slate-300 hover:border-indigo-400"
                          title={`Obrir Tema ${t.number}: ${t.title}`}
                        >
                          T{t.number}
                        </button>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            )}

            {selectedDone.length > 0 && (
              <div className="rounded-2xl border border-emerald-200 dark:border-emerald-900/60 bg-emerald-50/70 dark:bg-emerald-950/25 p-3.5 space-y-2">
                <div className="text-[11px] font-extrabold uppercase tracking-wider text-emerald-700 dark:text-emerald-300 flex items-center gap-1.5">
                  <CheckCircle2 className="w-3.5 h-3.5" />
                  <span>Repassats aquest dia ✓ ({selectedDone.length})</span>
                </div>
                <div className="space-y-1.5">
                  {selectedDone.map((item, i) => (
                    <div
                      key={`${item.topicId}-${i}`}
                      className="flex flex-wrap items-center justify-between gap-2 rounded-xl bg-white dark:bg-slate-900 border border-emerald-200/80 dark:border-emerald-900/40 px-3 py-2 text-xs"
                    >
                      <span className="font-bold text-slate-900 dark:text-white">
                        ✓ Tema {item.topic.number} · {item.topic.title}
                      </span>
                      <span className="text-[11px] font-extrabold text-emerald-700 dark:text-emerald-300">
                        Pròxim repàs: {item.nextReviewAt}
                      </span>
                    </div>
                  ))}
                </div>
                {typeof onStartReviewedTopicsTest === 'function' && (
                  <div className="pt-1.5 border-t border-emerald-200/80 dark:border-emerald-900/50 flex flex-wrap items-center justify-between gap-2">
                    <span className="text-[11px] font-bold text-emerald-800 dark:text-emerald-200">
                      Vols consolidar-los amb un test barrejat ({selectedDone.map((d) => `T${d.topic.number}`).join(', ')})?
                    </span>
                    <button
                      type="button"
                      onClick={() =>
                        onStartReviewedTopicsTest([
                          ...new Set(selectedDone.map((d) => d.topicId))
                        ])
                      }
                      className="rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white px-3 py-1.5 text-xs font-extrabold shadow-xs transition"
                    >
                      Proposta de Test ({selectedDone.length} {selectedDone.length === 1 ? 'tema' : 'temes'}) →
                    </button>
                  </div>
                )}
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Modal confirmació següent repàs (Regla de l'Oblit) */}
      {reviewConfirmModal && (
        <div
          onClick={() => setReviewConfirmModal(null)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 backdrop-blur-xs p-4"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="max-w-sm w-full rounded-3xl border border-emerald-200 dark:border-emerald-900 bg-white dark:bg-slate-900 p-6 shadow-2xl space-y-4 text-center"
          >
            <div className="w-12 h-12 rounded-2xl bg-emerald-100 dark:bg-emerald-950/60 text-emerald-600 dark:text-emerald-400 flex items-center justify-center mx-auto">
              <CheckCircle2 className="w-6 h-6" />
            </div>
            <div className="space-y-1">
              <div className="text-xs font-extrabold uppercase tracking-wider text-emerald-600 dark:text-emerald-400">
                Repàs registrat ✓
              </div>
              <h3 className="text-base font-extrabold text-slate-900 dark:text-white">
                {reviewConfirmModal.topicTitle}
              </h3>
              <p className="text-sm text-slate-600 dark:text-slate-300 pt-1">
                Aquest tema et toca repassar-lo el dia{' '}
                <strong className="text-emerald-700 dark:text-emerald-300">
                  {reviewConfirmModal.nextReviewAt.split('-').reverse().join('/')}
                </strong>{' '}
                (+{reviewConfirmModal.intervalDays} {reviewConfirmModal.intervalDays === 1 ? 'dia' : 'dies'}).
              </p>
            </div>
            <button
              type="button"
              onClick={() => setReviewConfirmModal(null)}
              className="w-full rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white py-2.5 text-sm font-extrabold shadow-sm"
            >
              Okei
            </button>
          </div>
        </div>
      )}

      {/* Cua completa de la Corba de l'Oblit */}
      {activeSpacedTopics.length > 0 && (
        <div className="rounded-3xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 sm:p-6 shadow-sm space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <h2 className="text-base sm:text-lg font-extrabold text-slate-900 dark:text-white">
                Seguiment de la Corba de l&apos;Oblit ({activeSpacedTopics.length} temes actius)
              </h2>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                Ordenats per urgència de repàs. Cada repàs o test aprovat (≥ 60%) avança al següent interval: 1d → 3d → 7d → 14d → 30d → 60d.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
            {activeSpacedTopics.map((t) => {
              const sp = spacedMap[t.id];
              const stageIdx = sp.reviewStage || 0;
              const interval = EBBINGHAUS_STAGES[stageIdx] || 1;
              const isDue = sp.nextReviewAt <= todayISO;

              return (
                <div
                  key={`ebbinghaus-${t.id}`}
                  className={`rounded-2xl border p-3.5 flex flex-col justify-between gap-2.5 ${
                    isDue
                      ? 'border-red-300 dark:border-red-900 bg-red-50/60 dark:bg-red-950/20'
                      : 'border-slate-200 dark:border-slate-800 bg-slate-50/60 dark:bg-slate-950/40'
                  }`}
                >
                  <div className="space-y-1">
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-[10px] font-extrabold uppercase px-2 py-0.5 rounded-md bg-indigo-100 dark:bg-indigo-950/60 text-indigo-700 dark:text-indigo-300">
                        Etapa {stageIdx + 1}/6 (+{interval}d)
                      </span>
                      <span
                        className={`text-[10px] font-extrabold px-2 py-0.5 rounded-md ${
                          isDue
                            ? 'bg-red-600 text-white'
                            : 'bg-slate-200 dark:bg-slate-800 text-slate-600 dark:text-slate-300'
                        }`}
                      >
                        {sp.nextReviewAt <= todayISO ? 'Toca Avui!' : sp.nextReviewAt}
                      </span>
                    </div>
                    <h4 className="text-xs font-extrabold text-slate-900 dark:text-white line-clamp-1">
                      Tema {t.number} · {t.title}
                    </h4>
                  </div>

                  <div className="flex items-center gap-1.5">
                    <button
                      onClick={() => onOpenTopic(t.id, 'summary')}
                      className="flex-1 py-1.5 rounded-lg bg-slate-900 dark:bg-white text-white dark:text-slate-900 text-[11px] font-bold"
                    >
                      Repassar
                    </button>
                    <button
                      onClick={() => onMarkTopicReviewed(t.id)}
                      className="px-2.5 py-1.5 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white text-[11px] font-bold"
                    >
                      Fet ✓
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}
