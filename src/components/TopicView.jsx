import React, { useState, useEffect, useRef } from 'react';
import {
  ChevronLeft,
  ChevronRight,
  CheckCircle2,
  Bookmark,
  BookOpen,
  ClipboardCheck,
  Clock,
  Sparkles,
  Calculator,
  AlertTriangle,
  Download,
  Headphones,
  ExternalLink
} from 'lucide-react';
import ImportanceCard from './content/ImportanceCard';
import EasyExplanationCard from './content/EasyExplanationCard';
import NumericTable from './content/NumericTable';
import MnemonicCard from './content/MnemonicCard';
import DiagramContainer from './content/DiagramContainer';
import VisualGuideCard from './content/VisualGuideCard';
import TopicOutlineCard from './content/TopicOutlineCard';
import IdealGasLawsDiagram from './content/IdealGasLawsDiagram';
import QuizView from './quiz/QuizView';
import PageMnemonicsBox from './PageMnemonicsBox';
import AudioSummaryPlayer from './AudioSummaryPlayer';
import { TOPIC_OUTLINES } from '../data/topicOutlines';
import { KEY_POINT_GROUPS } from '../data/keyPointsData';
import { TOPIC_YOUTUBE_VIDEOS } from '../data/youtubeVideosData';
import {
  buildTopicKeyPointsDoc,
  downloadKeyPointsPdf
} from '../utils/keyPointsPdf';

const MAX_PAGES_PER_TOPIC = 10;

export default function TopicView({
  topic,
  progress,
  initialTarget = null,
  extraQuestions = [],
  onSetPageMark,
  onSetTopicMark,
  onToggleDifficultPage,
  onCompleteTopicRound,
  onMarkTopicReviewed,
  onOpenPracticeForTopic = null,
  onSaveQuizScore,
  onRecordQuestionOutcome,
  onOpenOfficialManual
}) {
  // Màxim estricte de 10 pàgines per tema
  const pages = (topic.pages || []).slice(0, MAX_PAGES_PER_TOPIC);
  const totalPages = pages.length;

  const rawOutline = TOPIC_OUTLINES[topic.id] || null;
  const schemas = Array.isArray(rawOutline)
    ? rawOutline
    : rawOutline?.schemas
    ? rawOutline.schemas
    : rawOutline
    ? [rawOutline]
    : [];
  const hasSchemas = schemas.length > 0;
  const [activeTab, setActiveTab] = useState('study'); // 'study' | 'quiz'
  const [focusedQuestionId, setFocusedQuestionId] = useState(null);
  const [currentPageIndex, setCurrentPageIndex] = useState(
    topic.importance ? 'radar' : hasSchemas ? -1 : 0
  );
  const [reviewConfirmModal, setReviewConfirmModal] = useState(null);
  const [showAudioPlayer, setShowAudioPlayer] = useState(false);
  const [showExpandedSummary, setShowExpandedSummary] = useState(false);

  const roundsCompleted = (progress.topicRounds && progress.topicRounds[topic.id]) || 0;

  // Salt directe quan s'obre des del calendari o des d'un enllaç de correu
  useEffect(() => {
    setShowExpandedSummary(false);
    if (initialTarget === 'quiz') {
      setActiveTab('quiz');
      setCurrentPageIndex(0);
    } else if (initialTarget === 'summary') {
      setActiveTab('study');
      setCurrentPageIndex(0);
    } else if (typeof initialTarget === 'string' && initialTarget.startsWith('page:')) {
      const targetPageNum = Number(initialTarget.split(':')[1]);
      const pIdx = pages.findIndex((p) => (p.pageNumber || 0) === targetPageNum);
      setActiveTab('study');
      setCurrentPageIndex(pIdx >= 0 ? pIdx : Math.max(0, Math.min(totalPages - 1, targetPageNum - 1)));
    } else {
      setActiveTab('study');
      setCurrentPageIndex(topic.importance ? 'radar' : hasSchemas ? -1 : 0);
    }
  }, [topic.id, initialTarget]);

  const numericPageIndex = typeof currentPageIndex === 'number' ? currentPageIndex : 0;
  const currentPage = pages[numericPageIndex] || pages[0];
  const currentPageNumber = currentPage?.pageNumber || numericPageIndex + 1;

  const topicPagesStatus = progress.pageStatus?.[topic.id] || {};
  const currentPageStatus = topicPagesStatus[currentPageNumber] || 'pending';
  const topicGlobalStatus = progress.topicStatus?.[topic.id] || 'in_progress';

  useEffect(() => {
    const saveExact = () => {
      try {
        localStorage.setItem(
          'bombers_exact_location_v1',
          JSON.stringify({
            view: 'topic',
            topicId: topic.id,
            pageNumber: currentPageNumber,
            activeTab,
            scrollY: Math.round(window.scrollY || 0),
            label: `Tema ${topic.number}: ${topic.title} · Pàg. ${currentPageNumber}${activeTab === 'quiz' ? ' (Qüestionari)' : ''}`,
            updatedAt: Date.now()
          })
        );
      } catch {}
    };
    saveExact();
    window.addEventListener('scroll', saveExact, { passive: true });
    return () => window.removeEventListener('scroll', saveExact);
  }, [topic.id, topic.number, topic.title, currentPageNumber, activeTab]);

  const studyContentRef = useRef(null);
  const theoryStartRef = useRef(null);
  const didMountPageScrollRef = useRef(false);

  const completedPagesCount = Object.values(topicPagesStatus).filter(
    (s) => s === 'completed'
  ).length;
  const readingProgressPercentage =
    typeof currentPageIndex !== 'number' || currentPageIndex < 0
      ? 0
      : Math.round(((currentPageIndex + 1) / totalPages) * 100);

  const summaryPagesCount = pages.filter((p) => p.isSummary).length;
  const hasFormulaSheet = pages.some((p) => p.isFormulaSheet);

  useEffect(() => {
    if (!didMountPageScrollRef.current) {
      didMountPageScrollRef.current = true;
      return;
    }
    if (activeTab !== 'study') return;
    const raf = requestAnimationFrame(() => {
      const targetEl =
        typeof currentPageIndex === 'number' && currentPageIndex >= 0 && theoryStartRef.current
          ? theoryStartRef.current
          : studyContentRef.current;
      if (targetEl) {
        targetEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
      } else {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
    });
    return () => cancelAnimationFrame(raf);
  }, [currentPageIndex, activeTab]);

  const goPrev = () => {
    if (typeof currentPageIndex === 'number' && currentPageIndex > 0) {
      setCurrentPageIndex((i) => i - 1);
    } else if (currentPageIndex === 0 && hasSchemas) {
      setCurrentPageIndex(-schemas.length);
    } else if (currentPageIndex === 0 && topic.importance) {
      setCurrentPageIndex('radar');
    }
  };

  const goNext = () => {
    if (typeof currentPageIndex === 'number' && currentPageIndex >= 0 && currentPageStatus !== 'completed') {
      onSetPageMark(topic.id, currentPageNumber, 'completed', totalPages);
    }
    if (typeof currentPageIndex === 'number' && currentPageIndex < totalPages - 1) {
      setCurrentPageIndex((i) => i + 1);
    } else {
      setActiveTab('quiz');
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const normalizeImportance = (imp) => {
    if (!imp) return null;
    return {
      title: imp.title || `Radar d'Examen (Tema ${topic.number} — ${topic.code || 'SGO 2026'})`,
      frequency: imp.frequency || 'Molt Alta',
      summary: imp.summary || imp.examWeight || '',
      hotTopics: imp.hotTopics || imp.focusPoints || [],
      traps: imp.traps || imp.commonTraps || []
    };
  };

  return (
    <div className="space-y-6">
      {/* Capçalera del Tema + Selector Pestanya */}
      <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 md:p-6 shadow-sm">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div className="space-y-1">
            <div className="flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center rounded-lg bg-red-600 px-2.5 py-0.5 text-xs font-extrabold text-white">
                Tema {topic.number}
              </span>
              {topic.code && (
                <span className="inline-flex items-center rounded-lg bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 px-2.5 py-0.5 text-xs font-mono font-bold text-slate-700 dark:text-slate-300">
                  {topic.code}
                </span>
              )}
              <span className="text-xs font-semibold text-slate-500 dark:text-slate-400">
                {topic.category}
              </span>
              <span className="inline-flex items-center gap-1 text-xs text-slate-500 dark:text-slate-400">
                <Clock className="w-3.5 h-3.5" />~{topic.estimatedMinutes} min
              </span>
            </div>
            <h1 className="text-xl md:text-2xl font-extrabold text-slate-900 dark:text-white">
              Tema {topic.number}. {topic.title}
            </h1>
          </div>

          {/* Botons d'estat global del Tema */}
          <div className="flex flex-wrap items-center gap-2">
            <button
              onClick={() => setShowAudioPlayer((v) => !v)}
              className={`inline-flex items-center gap-1.5 rounded-xl px-3 py-1.5 text-xs font-bold border transition-all ${
                showAudioPlayer
                  ? 'bg-indigo-600 text-white border-indigo-600 shadow-sm'
                  : 'border-indigo-200 dark:border-indigo-900 bg-indigo-50 dark:bg-indigo-950/40 text-indigo-700 dark:text-indigo-300 hover:bg-indigo-100 dark:hover:bg-indigo-900/50'
              }`}
              title="Escolta el resum d'aquest tema en pistes d'àudio de màxim 10 minuts"
            >
              <Headphones className="w-3.5 h-3.5" />
              <span>Escoltar Resum</span>
            </button>
            {onOpenOfficialManual && (
              <button
                onClick={() => onOpenOfficialManual(topic.number)}
                className="inline-flex items-center gap-1.5 rounded-xl px-3 py-1.5 text-xs font-bold border border-indigo-200 dark:border-indigo-900 bg-indigo-50 dark:bg-indigo-950/40 text-indigo-700 dark:text-indigo-300 hover:bg-indigo-100 dark:hover:bg-indigo-900/50 transition-all"
                title="Obre el manual oficial en PDF d'aquest tema per llegir online"
              >
                <BookOpen className="w-3.5 h-3.5" />
                <span>Manual Oficial (PDF)</span>
              </button>
            )}
            <button
              onClick={() => {
                const confusions = [];
                KEY_POINT_GROUPS.forEach((g) =>
                  g.items.forEach((it) => {
                    if (it.topicNumber === topic.number) confusions.push(it);
                  })
                );
                const docData = buildTopicKeyPointsDoc(topic, schemas, confusions);
                downloadKeyPointsPdf(docData, topic);
              }}
              className="inline-flex items-center gap-1.5 rounded-xl px-3 py-1.5 text-xs font-bold border border-red-200 dark:border-red-900 bg-red-50 dark:bg-red-950/40 text-red-700 dark:text-red-300 hover:bg-red-100 dark:hover:bg-red-900/50 transition-all"
              title="Descarrega la fitxa de Punts Clau d'aquest tema en PDF"
            >
              <Download className="w-3.5 h-3.5" />
              <span>Punts Clau PDF</span>
            </button>
            <button
              onClick={() => onSetTopicMark(topic.id, 'review', totalPages)}
              className={`inline-flex items-center gap-1.5 rounded-xl px-3 py-1.5 text-xs font-bold border transition-all ${
                topicGlobalStatus === 'review'
                  ? 'bg-amber-500 text-slate-950 border-amber-500'
                  : 'bg-slate-50 dark:bg-slate-800 text-slate-700 dark:text-slate-300 border-slate-200 dark:border-slate-700 hover:border-amber-500'
              }`}
            >
              <Bookmark className="w-3.5 h-3.5" />
              {topicGlobalStatus === 'review' ? 'Tema per Repassar' : 'Marcar per Repassar'}
            </button>

            {onMarkTopicReviewed && (() => {
              const sp = progress?.spacedRepetition?.[topic.id];
              const todayISO = new Date().toISOString().split('T')[0];
              const isReviewedUpToDate = Boolean(sp?.nextReviewAt && sp.nextReviewAt > todayISO);
              return (
                <button
                  onClick={() => {
                    const res = onMarkTopicReviewed(topic.id);
                    if (res && res.nextReviewAt) {
                      setReviewConfirmModal({
                        topicTitle: `Tema ${topic.number} · ${topic.title}`,
                        nextReviewAt: res.nextReviewAt,
                        intervalDays: res.intervalDays
                      });
                    }
                  }}
                  className={`inline-flex items-center gap-1.5 rounded-xl px-3 py-1.5 text-xs font-extrabold border transition-all ${
                    isReviewedUpToDate
                      ? 'bg-emerald-600 hover:bg-emerald-700 text-white border-emerald-600 shadow-xs'
                      : 'bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-200 border-emerald-400 dark:border-emerald-700 hover:bg-emerald-50 dark:hover:bg-emerald-950/40'
                  }`}
                  title={
                    isReviewedUpToDate
                      ? `Validat! Pròxim repàs a la Corba de l'Oblit: ${sp.nextReviewAt}`
                      : sp
                      ? "Toca repassar aquest tema! Valida que l'has acabat per passar al següent dia de la Corba de l'Oblit (màx. 4/dia)"
                      : "Valida que has acabat el tema i que és apte per entrar a la Corba de l'Oblit (màx. 4/dia)"
                  }
                >
                  <CheckCircle2 className="w-3.5 h-3.5" />
                  <span>
                    {isReviewedUpToDate
                      ? `Validat ✓ (${sp.nextReviewAt.slice(5).split('-').reverse().join('/')})`
                      : sp
                      ? 'Validar repàs ✓'
                      : 'Validar tema (Oblit) ✓'}
                  </span>
                </button>
              );
            })()}

            <button
              type="button"
              onClick={() => setShowExpandedSummary((v) => !v)}
              className={`inline-flex items-center gap-1.5 rounded-xl px-3 py-1.5 text-xs font-extrabold border transition-all ${
                showExpandedSummary
                  ? 'bg-indigo-600 text-white border-indigo-600 shadow-xs'
                  : 'bg-indigo-50 dark:bg-indigo-950/40 text-indigo-700 dark:text-indigo-300 border-indigo-300 dark:border-indigo-800 hover:bg-indigo-100'
              }`}
              title="Desplega una ampliació esquemàtica amb més conceptes i detalls d'aquest tema"
            >
              <Sparkles className="w-3.5 h-3.5" />
              <span>{showExpandedSummary ? 'Amagar ampliació' : 'Ampliar resum (+ conceptes)'}</span>
            </button>

            {onOpenPracticeForTopic && (
              <button
                onClick={() => onOpenPracticeForTopic(topic.id)}
                className="inline-flex items-center gap-1.5 rounded-xl px-3 py-1.5 text-xs font-extrabold bg-indigo-600 hover:bg-indigo-700 text-white shadow-xs transition-all"
                title="Ves directe al format de pràctica només amb aquest tema seleccionat"
              >
                <ClipboardCheck className="w-3.5 h-3.5" />
                <span>Fer test d&apos;aquest tema →</span>
              </button>
            )}
          </div>
        </div>

        {showExpandedSummary && (() => {
          const seenText = new Set();
          const detailSections = [];
          pages
            .filter((p) => !p.isSummary)
            .forEach((p) => {
              const bullets = [];
              (p.blocks || []).forEach((b) => {
                if (b.type === 'text' && Array.isArray(b.paragraphs)) {
                  b.paragraphs.forEach((para) => {
                    const clean = String(para || '').trim();
                    const key = clean.slice(0, 80).toLowerCase();
                    if (clean && !seenText.has(key)) {
                      seenText.add(key);
                      bullets.push(clean);
                    }
                  });
                } else if (b.type === 'table' && Array.isArray(b.rows)) {
                  b.rows.slice(0, 6).forEach((row) => {
                    const joined = Array.isArray(row) ? row.join(' — ') : String(row);
                    const key = joined.slice(0, 80).toLowerCase();
                    if (joined && !seenText.has(key)) {
                      seenText.add(key);
                      bullets.push(joined);
                    }
                  });
                } else if (b.type === 'easy' && b.takeaway) {
                  const key = b.takeaway.slice(0, 80).toLowerCase();
                  if (!seenText.has(key)) {
                    seenText.add(key);
                    bullets.push(`Clau: ${b.takeaway}`);
                  }
                }
              });
              if (bullets.length > 0) {
                detailSections.push({
                  title: p.title || p.shortLabel || `Pàgina ${p.pageNumber}`,
                  bullets: bullets.slice(0, 6)
                });
              }
            });

          const kpBullets = (typeof KEY_POINT_GROUPS !== 'undefined' && Array.isArray(KEY_POINT_GROUPS)
            ? KEY_POINT_GROUPS.flatMap((g) => g.items || [])
                .filter((item) => item.topicNumber === topic.number)
                .map((item) => `${item.concept}: ${item.value}${item.confusionWarning ? ` (${item.confusionWarning})` : ''}`)
            : []);

          return (
            <div className="mt-4 rounded-2xl border border-indigo-200 dark:border-indigo-900/60 bg-indigo-50/50 dark:bg-indigo-950/20 p-4 space-y-3">
              <div className="flex items-center justify-between gap-2">
                <div className="text-xs font-extrabold uppercase tracking-wider text-indigo-700 dark:text-indigo-300">
                  Ampliació Esquemàtica del Tema {topic.number} (Més conceptes sense redundàncies)
                </div>
                <button
                  type="button"
                  onClick={() => setShowExpandedSummary(false)}
                  className="text-xs font-bold text-indigo-700 dark:text-indigo-300 hover:underline"
                >
                  Tancar
                </button>
              </div>
              {kpBullets.length > 0 && (
                <div className="rounded-xl bg-white dark:bg-slate-900 border border-indigo-100 dark:border-slate-800 p-3.5 space-y-1.5">
                  <div className="text-xs font-extrabold text-indigo-700 dark:text-indigo-300">
                    Punts Clau i Dades Complementàries
                  </div>
                  <ul className="list-disc pl-5 space-y-1 text-xs text-slate-700 dark:text-slate-300">
                    {kpBullets.slice(0, 8).map((pt, i) => (
                      <li key={i}>{typeof pt === 'string' ? pt : pt.text || pt.title || JSON.stringify(pt)}</li>
                    ))}
                  </ul>
                </div>
              )}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                {detailSections.map((sec, idx) => (
                  <div
                    key={idx}
                    className="rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-3.5 space-y-1.5"
                  >
                    <div className="text-xs font-extrabold text-slate-900 dark:text-white">
                      {sec.title}
                    </div>
                    <ul className="list-disc pl-4 space-y-1 text-[11px] text-slate-600 dark:text-slate-300 leading-relaxed">
                      {sec.bullets.map((b, bi) => (
                        <li key={bi}>{b}</li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </div>
          );
        })()}

        {showAudioPlayer && (
          <div className="mt-4">
            <AudioSummaryPlayer
              topic={topic}
              onClose={() => setShowAudioPlayer(false)}
            />
          </div>
        )}

        {/* Pestanyes Temari vs Test + Barra de Progrés de Lectura */}
        <div className="mt-5 pt-4 border-t border-slate-100 dark:border-slate-800 flex flex-wrap items-center justify-between gap-4">
          <div className="inline-flex rounded-xl bg-slate-100 dark:bg-slate-800 p-1">
            <button
              onClick={() => setActiveTab('study')}
              className={`inline-flex items-center gap-2 rounded-lg px-4 py-2 text-xs font-bold transition-all ${
                activeTab === 'study'
                  ? 'bg-white dark:bg-slate-900 text-slate-900 dark:text-white shadow-sm'
                  : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
              }`}
            >
              <BookOpen className="w-4 h-4 text-red-600" />
              <span>
                Temari ({totalPages} pàg.
                {hasFormulaSheet
                  ? ' + Formulari Final'
                  : summaryPagesCount > 0
                  ? ` incl. ${summaryPagesCount} de Resum`
                  : ''}
                )
              </span>
            </button>

            <button
              onClick={() => setActiveTab('quiz')}
              className={`inline-flex items-center gap-2 rounded-lg px-4 py-2 text-xs font-bold transition-all ${
                activeTab === 'quiz'
                  ? 'bg-white dark:bg-slate-900 text-slate-900 dark:text-white shadow-sm'
                  : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
              }`}
            >
              <ClipboardCheck className="w-4 h-4 text-emerald-600" />
              <span>Test d'Autoavaluació ({topic.quiz?.length || 10} preg.)</span>
            </button>
          </div>

          {activeTab === 'study' && (
            <div className="flex-1 min-w-[220px] max-w-md ml-auto">
              <div className="flex items-center justify-between text-xs font-semibold mb-1.5">
                <span className="text-slate-600 dark:text-slate-300">
                  {currentPageIndex === 'radar'
                    ? "Radar d'Examen i Punts Clau"
                    : typeof currentPageIndex === 'number' && currentPageIndex < 0
                    ? `Índex Esquema · ${totalPages} pàgines de temari`
                    : `Pàgina ${numericPageIndex + 1} de ${totalPages} (màx. 10 pàg.)`}
                </span>
                <span className="text-red-600 dark:text-red-400">
                  {completedPagesCount}/{totalPages} estudiades ({readingProgressPercentage}% lectura)
                </span>
              </div>
              <div className="h-2.5 w-full rounded-full bg-slate-100 dark:bg-slate-800 overflow-hidden">
                <div
                  style={{ width: `${readingProgressPercentage}%` }}
                  className="h-full rounded-full bg-gradient-to-r from-red-600 to-orange-500 transition-all duration-300"
                />
              </div>
            </div>
          )}
        </div>

        {/* Selector ràpid de pàgines (Radar, Esquemes, Pàgines, Resum i Formulari) */}
        {activeTab === 'study' && (
          <div className="mt-4 flex items-center gap-2 flex-wrap">
            {topic.importance && (
              <button
                onClick={() => setCurrentPageIndex('radar')}
                className={`h-8 px-3 rounded-lg text-xs font-bold border transition-all flex items-center gap-1.5 ${
                  currentPageIndex === 'radar'
                    ? 'bg-red-600 text-white border-red-600 shadow-sm'
                    : 'bg-red-50/80 dark:bg-red-950/30 text-red-700 dark:text-red-300 border-red-200 dark:border-red-800 hover:border-red-400'
                }`}
              >
                <span>🎯 Radar i Punts Clau</span>
              </button>
            )}
            {schemas.map((sch, sIdx) => {
              const targetIdx = -(sIdx + 1);
              const isCurrent = currentPageIndex === targetIdx;
              return (
                <button
                  key={`schema-${sIdx}`}
                  onClick={() => setCurrentPageIndex(targetIdx)}
                  className={`h-8 px-3 rounded-lg text-xs font-bold border transition-all flex items-center gap-1.5 ${
                    isCurrent
                      ? 'bg-indigo-600 text-white border-indigo-600 shadow-sm'
                      : 'bg-indigo-50/70 dark:bg-indigo-950/30 text-indigo-700 dark:text-indigo-300 border-indigo-200 dark:border-indigo-800 hover:border-indigo-400'
                  }`}
                >
                  <span>
                    🗂️{' '}
                    {sch.shortLabel
                      ? sch.shortLabel
                      : schemas.length > 1
                      ? `Esquema ${sIdx + 1}`
                      : 'Índex Esquema'}
                  </span>
                </button>
              );
            })}
            {pages.map((p, idx) => {
              const pNum = p.pageNumber || idx + 1;
              const pStatus = topicPagesStatus[pNum];
              const isCurrent = idx === currentPageIndex;
              const isSummary = Boolean(p.isSummary);
              const isFormula = Boolean(p.isFormulaSheet);

              return (
                <button
                  key={pNum}
                  onClick={() => setCurrentPageIndex(idx)}
                  className={`h-8 px-3 rounded-lg text-xs font-bold border transition-all flex items-center gap-1.5 ${
                    isCurrent
                      ? isFormula
                        ? 'bg-purple-600 text-white border-purple-600 shadow-sm'
                        : isSummary
                        ? 'bg-amber-500 text-slate-950 border-amber-500 shadow-sm'
                        : 'bg-red-600 text-white border-red-600 shadow-sm'
                      : pStatus === 'completed'
                      ? 'bg-emerald-50 dark:bg-emerald-950/40 text-emerald-700 dark:text-emerald-300 border-emerald-300 dark:border-emerald-800'
                      : pStatus === 'review'
                      ? 'bg-amber-50 dark:bg-amber-950/40 text-amber-700 dark:text-amber-300 border-amber-300 dark:border-amber-800'
                      : isFormula
                      ? 'bg-purple-50 dark:bg-purple-950/40 text-purple-700 dark:text-purple-300 border-purple-300 dark:border-purple-800 hover:bg-purple-100'
                      : isSummary
                      ? 'bg-amber-50/80 dark:bg-amber-950/30 text-amber-800 dark:text-amber-300 border-amber-300 dark:border-amber-800 hover:bg-amber-100/70'
                      : 'bg-slate-50 dark:bg-slate-800/60 text-slate-600 dark:text-slate-400 border-slate-200 dark:border-slate-800 hover:bg-slate-100'
                  }`}
                >
                  {isFormula && <Calculator className="w-3.5 h-3.5" />}
                  {isSummary && !isFormula && <Sparkles className="w-3.5 h-3.5" />}
                  <span>
                    {p.shortLabel
                      ? p.shortLabel
                      : isFormula
                      ? `Pàg. ${pNum} · Formulari`
                      : isSummary
                      ? `Pàg. ${pNum} · Resum`
                      : `Pàg. ${pNum}`}
                  </span>
                  {pStatus === 'completed' && <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />}
                  {pStatus === 'review' && <span className="h-1.5 w-1.5 rounded-full bg-amber-500" />}
                </button>
              );
            })}
          </div>
        )}
      </div>

      {/* CONTINGUT PRINCIPAL: VISTA ESTUDI vs VISTA TEST */}
      {activeTab === 'quiz' ? (
        <QuizView
          topic={topic}
          extraQuestions={extraQuestions}
          difficultCount={Object.keys(progress.difficultPages?.[topic.id] || {}).length}
          onSaveScore={onSaveQuizScore}
          onRecordOutcome={onRecordQuestionOutcome}
          focusedQuestionId={focusedQuestionId}
          savedQuizResult={progress.quizResults?.[topic.id]}
          onOpenOfficialManual={onOpenOfficialManual}
        />
      ) : (
        <div ref={studyContentRef} className="scroll-mt-20 space-y-6">
          {/* Targeta Destacada "Anàlisi d'Importància" NOMÉS a la primera pàgina dedicada ('radar') */}
          {currentPageIndex === 'radar' && topic.importance ? (
            <div className="space-y-4">
              <ImportanceCard
                data={normalizeImportance(topic.importance)}
                topicNumber={topic.number}
                quizQuestions={topic.quiz || []}
                onJumpToQuestion={(qId) => {
                  setFocusedQuestionId(qId);
                  setActiveTab('quiz');
                }}
              />
              <div className="flex justify-end">
                <button
                  onClick={() => {
                    setCurrentPageIndex(hasSchemas ? -1 : 0);
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }}
                  className="inline-flex items-center gap-2 rounded-xl bg-slate-900 dark:bg-white text-white dark:text-slate-900 px-4 py-2.5 text-xs font-extrabold shadow-sm hover:opacity-90 transition"
                >
                  <span>{hasSchemas ? 'Anar als Esquemes →' : 'Començar Pàgina 1 →'}</span>
                </button>
              </div>
            </div>
          ) : typeof currentPageIndex === 'number' && currentPageIndex < 0 && schemas[Math.abs(currentPageIndex) - 1] ? (
            (() => {
              const sIdx = Math.abs(currentPageIndex) - 1;
              const activeSchema = schemas[sIdx];
              const hasNextSchema = sIdx < schemas.length - 1;
              return (
                <TopicOutlineCard
                  topic={topic}
                  outline={activeSchema}
                  schemaIndex={sIdx}
                  totalSchemas={schemas.length}
                  onPrevSchema={
                    sIdx > 0
                      ? () => {
                          setCurrentPageIndex(-sIdx);
                          window.scrollTo({ top: 0, behavior: 'smooth' });
                        }
                      : null
                  }
                  nextLabel={
                    hasNextSchema
                      ? `Següent Esquema (${schemas[sIdx + 1].shortLabel || sIdx + 2})`
                      : 'Començar Pàgina 1'
                  }
                  onStartReading={() => {
                    setCurrentPageIndex(hasNextSchema ? -(sIdx + 2) : 0);
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }}
                />
              );
            })()
          ) : (
          /* Capçalera de la Pàgina Actual + Botons per marcar la pàgina */
          <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 md:p-8 shadow-sm space-y-6">
            <div className="flex flex-wrap items-start justify-between gap-4 pb-5 border-b border-slate-100 dark:border-slate-800">
              <div>
                <div className="flex items-center gap-2">
                  <span
                    className={`text-xs font-extrabold uppercase tracking-wider px-2.5 py-0.5 rounded-md ${
                      currentPage?.isFormulaSheet
                        ? 'bg-purple-100 dark:bg-purple-950/60 text-purple-700 dark:text-purple-300'
                        : currentPage?.isSummary
                        ? 'bg-amber-100 dark:bg-amber-950/60 text-amber-800 dark:text-amber-300'
                        : 'bg-red-50 dark:bg-red-950/50 text-red-600 dark:text-red-400'
                    }`}
                  >
                    {currentPage?.isFormulaSheet
                      ? `Formulari Resum Final — Pàgina ${currentPageNumber} de ${totalPages}`
                      : currentPage?.isSummary
                      ? `Resum Punts Imprescindibles — Pàgina ${currentPageNumber} de ${totalPages}`
                      : `Tema ${topic.number} (${topic.code || 'SGO'}) — Pàgina ${currentPageNumber} de ${totalPages}`}
                  </span>
                </div>
                <h2 className="text-xl md:text-2xl font-bold text-slate-900 dark:text-white mt-1.5">
                  {currentPage?.title}
                </h2>
                {(currentPage?.subtitle || currentPage?.summary) && (
                  <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">
                    {currentPage.subtitle || currentPage.summary}
                  </p>
                )}
              </div>

              {/* Controls d'estat de la pàgina individual */}
              <div className="flex flex-wrap items-center gap-2">
                <button
                  onClick={() => onSetPageMark(topic.id, currentPageNumber, 'review')}
                  className={`inline-flex items-center gap-1.5 rounded-xl px-3.5 py-2 text-xs font-bold border transition-all ${
                    currentPageStatus === 'review'
                      ? 'bg-amber-500 text-slate-950 border-amber-500 shadow-sm'
                      : 'bg-slate-50 dark:bg-slate-800 text-slate-700 dark:text-slate-300 border-slate-200 dark:border-slate-700 hover:border-amber-400'
                  }`}
                >
                  <Bookmark className="w-4 h-4" />
                  {currentPageStatus === 'review' ? 'Per Repassar' : 'Repassar'}
                </button>

                {onToggleDifficultPage && (
                  <button
                    onClick={() => onToggleDifficultPage(topic.id, currentPageNumber)}
                    className={`inline-flex items-center gap-1.5 rounded-xl px-3.5 py-2 text-xs font-bold border transition-all ${
                      (progress.difficultPages?.[topic.id] || {})[currentPageNumber]
                        ? 'bg-red-600 text-white border-red-600 shadow-sm'
                        : 'bg-slate-50 dark:bg-slate-800 text-slate-700 dark:text-slate-300 border-slate-200 dark:border-slate-700 hover:border-red-400'
                    }`}
                    title="Marca aquest apartat com a contingut complicat per estudiar-lo i preguntar-lo més"
                  >
                    <AlertTriangle className="w-4 h-4" />
                    {(progress.difficultPages?.[topic.id] || {})[currentPageNumber]
                      ? 'Contingut Complicat ✓'
                      : 'Complicat'}
                  </button>
                )}
              </div>
            </div>

            {/* Renderitzador modular de blocs del temari */}
            <div ref={theoryStartRef} className="scroll-mt-20 space-y-6">
              {(currentPage?.blocks || []).map((block, bIdx) => {
                switch (block.type) {
                  case 'importance':
                    return topic.importance ? null : (
                      <ImportanceCard
                        key={bIdx}
                        data={normalizeImportance(block)}
                      />
                    );

                  case 'text':
                    return (
                      <section key={bIdx} className="space-y-3">
                        {block.heading && (
                          <h3 className="text-lg font-bold text-slate-900 dark:text-white border-l-4 border-red-600 pl-3">
                            {block.heading}
                          </h3>
                        )}
                        {(block.paragraphs || []).map((p, pIdx) => (
                          <p
                            key={pIdx}
                            className="text-base leading-relaxed text-slate-700 dark:text-slate-300"
                          >
                            {p}
                          </p>
                        ))}
                      </section>
                    );

                  case 'easy':
                    return (
                      <EasyExplanationCard
                        key={bIdx}
                        title={block.title}
                        metaphor={block.metaphor}
                        explanation={block.explanation}
                        takeaway={block.takeaway}
                      />
                    );

                  case 'gasLawsSimulator':
                    return (
                      <IdealGasLawsDiagram
                        key={bIdx}
                        initialLaw={block.initialLaw || 'boyle'}
                      />
                    );

                  case 'table':
                    return (
                      <NumericTable
                        key={bIdx}
                        title={block.title}
                        subtitle={block.subtitle}
                        headers={block.headers || block.columns || []}
                        rows={block.rows || []}
                        footnote={block.footnote || block.note}
                      />
                    );

                  case 'mnemonic':
                    return (
                      <MnemonicCard
                        key={bIdx}
                        type={block.variant || (block.formula ? 'formula' : 'mnemonic')}
                        title={block.title}
                        acronym={block.acronym}
                        formula={block.formula || block.rule}
                        variables={
                          block.variables ||
                          (block.items || []).map((it) => ({
                            symbol: it.key,
                            meaning: it.value
                          }))
                        }
                        trick={block.trick || block.explanation}
                        example={block.example}
                      />
                    );

                  case 'diagram':
                    return (
                      <DiagramContainer
                        key={bIdx}
                        title={block.title}
                        caption={block.caption}
                        diagramType={block.diagramType}
                        customSvg={block.customSvg}
                      />
                    );

                  case 'visualGuide':
                    return (
                      <VisualGuideCard
                        key={bIdx}
                        badge={block.badge}
                        code={block.code}
                        title={block.title}
                        imageSrc={block.imageSrc}
                        imageAlt={block.imageAlt}
                        sourceLabel={block.sourceLabel}
                        metrics={block.metrics}
                        example={block.example}
                        keyPoint={block.keyPoint}
                      />
                    );

                  default:
                    return null;
                }
              })}
              <PageMnemonicsBox
                topicId={topic.id}
                pageNumber={currentPageNumber}
              />
              {TOPIC_YOUTUBE_VIDEOS[topic.number]?.length > 0 && (
                <div className="rounded-2xl border border-rose-200 dark:border-rose-900/60 bg-rose-50/60 dark:bg-rose-950/20 p-4 space-y-2.5">
                  <div className="text-xs font-extrabold uppercase tracking-wider text-rose-700 dark:text-rose-300">
                    ▶ Vídeos explicatius recomanats (YouTube)
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                    {TOPIC_YOUTUBE_VIDEOS[topic.number].map((vid, vIdx) => (
                      <a
                        key={vIdx}
                        href={vid.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-start justify-between gap-2 rounded-xl border border-rose-200/80 dark:border-rose-900/50 bg-white dark:bg-slate-900 px-3 py-2 text-xs hover:border-rose-400 transition"
                      >
                        <div>
                          <div className="font-extrabold text-slate-900 dark:text-white leading-snug">
                            {vid.title}
                          </div>
                          <div className="text-[11px] font-semibold text-rose-600 dark:text-rose-400 mt-0.5">
                            {vid.channel}
                          </div>
                        </div>
                        <ExternalLink className="w-3.5 h-3.5 text-rose-500 shrink-0 mt-0.5" />
                      </a>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* Peu de Paginació ("Anterior" / "Següent") */}
            <div className="pt-6 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between gap-4">
              <button
                onClick={goPrev}
                disabled={currentPageIndex === 0 && !hasSchemas}
                className="inline-flex items-center gap-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 px-4 py-2.5 text-sm font-bold text-slate-700 dark:text-slate-200 disabled:opacity-40 disabled:pointer-events-none hover:bg-slate-100 dark:hover:bg-slate-700 transition-colors"
              >
                <ChevronLeft className="w-4 h-4" />
                <span>Pàgina Anterior</span>
              </button>

              <span className="text-xs font-bold text-slate-500 dark:text-slate-400">
                Pàgina {currentPageIndex + 1} / {totalPages}
              </span>

              <button
                onClick={goNext}
                className="inline-flex items-center gap-2 rounded-xl bg-red-600 hover:bg-red-700 text-white px-5 py-2.5 text-sm font-bold shadow-sm transition-colors"
              >
                <span>
                  {currentPageIndex < totalPages - 1
                    ? 'Pàgina Següent'
                    : "Anar al Test d'Autoavaluació"}
                </span>
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>
          )}
        </div>
      )}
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
    </div>
  );
}
