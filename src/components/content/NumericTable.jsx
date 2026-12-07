import React, { useState } from 'react';
import { Table, Eye, EyeOff } from 'lucide-react';

const ACCENT_STYLES = {
  indigo: {
    icon: 'bg-indigo-500/15 text-indigo-600 dark:text-indigo-400',
    headerBg: 'bg-indigo-50/90 dark:bg-indigo-950/50 border-indigo-200 dark:border-indigo-800/70',
    thead: 'bg-indigo-600 text-white dark:bg-indigo-900/90 dark:text-indigo-100',
    zebra: 'even:bg-indigo-50/35 dark:even:bg-indigo-950/20',
    firstCol: 'text-indigo-950 dark:text-indigo-200'
  },
  blue: {
    icon: 'bg-sky-500/15 text-sky-600 dark:text-sky-400',
    headerBg: 'bg-sky-50/90 dark:bg-sky-950/50 border-sky-200 dark:border-sky-800/70',
    thead: 'bg-sky-700 text-white dark:bg-sky-900/90 dark:text-sky-100',
    zebra: 'even:bg-sky-50/35 dark:even:bg-sky-950/20',
    firstCol: 'text-sky-950 dark:text-sky-200'
  },
  emerald: {
    icon: 'bg-emerald-500/15 text-emerald-600 dark:text-emerald-400',
    headerBg: 'bg-emerald-50/90 dark:bg-emerald-950/50 border-emerald-200 dark:border-emerald-800/70',
    thead: 'bg-emerald-700 text-white dark:bg-emerald-900/90 dark:text-emerald-100',
    zebra: 'even:bg-emerald-50/35 dark:even:bg-emerald-950/20',
    firstCol: 'text-emerald-950 dark:text-emerald-200'
  },
  amber: {
    icon: 'bg-amber-500/15 text-amber-600 dark:text-amber-400',
    headerBg: 'bg-amber-50/90 dark:bg-amber-950/50 border-amber-200 dark:border-amber-800/70',
    thead: 'bg-amber-600 text-white dark:bg-amber-900/90 dark:text-amber-100',
    zebra: 'even:bg-amber-50/35 dark:even:bg-amber-950/20',
    firstCol: 'text-amber-950 dark:text-amber-200'
  },
  rose: {
    icon: 'bg-rose-500/15 text-rose-600 dark:text-rose-400',
    headerBg: 'bg-rose-50/90 dark:bg-rose-950/50 border-rose-200 dark:border-rose-800/70',
    thead: 'bg-rose-700 text-white dark:bg-rose-900/90 dark:text-rose-100',
    zebra: 'even:bg-rose-50/35 dark:even:bg-rose-950/20',
    firstCol: 'text-rose-950 dark:text-rose-200'
  }
};

function inferAccent(title = '', accent) {
  if (accent && ACCENT_STYLES[accent]) return ACCENT_STYLES[accent];
  const t = String(title).toLowerCase();
  if (t.includes('casos pràctics') || t.includes('supòsits')) return ACCENT_STYLES.amber;
  if (t.includes('falta') || t.includes('faltes') || t.includes('infracc') || t.includes('sanc') || t.includes('risc') || t.includes('prohib')) return ACCENT_STYLES.rose;
  if (t.includes('comparativa') || t.includes('diferènc') || t.includes('resum') || t.includes('taula llampec')) return ACCENT_STYLES.emerald;
  if (t.includes('estructura') || t.includes('escala') || t.includes('plans') || t.includes('comandament') || t.includes('organigrama')) return ACCENT_STYLES.blue;
  return ACCENT_STYLES.indigo;
}

/**
 * Taula visual amb capçalera cromàtica, ratllat zebra i mode "Ocultar valors" (Active Recall).
 */
export default function NumericTable({ title, subtitle, headers = [], rows = [], footnote, accent }) {
  const [studyMode, setStudyMode] = useState(false);
  const [revealedCells, setRevealedCells] = useState({});
  const theme = inferAccent(title, accent);

  const toggleCell = (rIdx, cIdx) => {
    const key = `${rIdx}-${cIdx}`;
    setRevealedCells((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  return (
    <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 overflow-hidden shadow-sm print:break-inside-avoid">
      <div className={`flex flex-wrap items-center justify-between gap-3 px-5 py-3.5 border-b ${theme.headerBg}`}>
        <div className="flex items-center gap-2.5">
          <div className={`p-2 rounded-lg ${theme.icon}`}>
            <Table className="w-4 h-4" />
          </div>
          <div>
            <h4 className="text-sm font-extrabold text-slate-900 dark:text-white">{title}</h4>
            {subtitle && <p className="text-xs text-slate-600 dark:text-slate-400">{subtitle}</p>}
          </div>
        </div>

        <button
          onClick={() => {
            setStudyMode(!studyMode);
            setRevealedCells({});
          }}
          className={`print:hidden inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors ${
            studyMode
              ? 'bg-indigo-600 text-white shadow-sm'
              : 'bg-white/80 dark:bg-slate-800 text-slate-700 dark:text-slate-300 hover:bg-white border border-slate-200/80 dark:border-slate-700'
          }`}
          title="Oculta les xifres per posar a prova la teva memòria"
        >
          {studyMode ? <Eye className="w-3.5 h-3.5" /> : <EyeOff className="w-3.5 h-3.5" />}
          {studyMode ? 'Mostrar totes les xifres' : 'Mode Memorització (Tapar xifres)'}
        </button>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full text-left border-collapse font-sans">
          <thead>
            <tr className={`text-xs font-extrabold uppercase tracking-wider font-sans ${theme.thead}`}>
              {headers.map((h, i) => (
                <th key={i} className="py-3 px-4 font-sans border-r border-white/15 last:border-r-0">{h}</th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-200/70 dark:divide-slate-800 text-[15px] leading-relaxed font-sans">
            {rows.map((row, rIdx) => (
              <tr
                key={rIdx}
                className={`${theme.zebra} hover:bg-slate-100/70 dark:hover:bg-slate-800/50 transition-colors`}
              >
                {row.map((cell, cIdx) => {
                  const isNumericCol = cIdx > 0;
                  const isHidden = studyMode && isNumericCol && !revealedCells[`${rIdx}-${cIdx}`];
                  return (
                    <td
                      key={cIdx}
                      onClick={() => studyMode && isNumericCol && toggleCell(rIdx, cIdx)}
                      className={`py-3 px-4 font-sans text-[15px] leading-relaxed align-top border-r border-slate-100 dark:border-slate-800/60 last:border-r-0 ${
                        cIdx === 0
                          ? `font-bold ${theme.firstCol}`
                          : 'text-slate-700 dark:text-slate-300'
                      } ${studyMode && isNumericCol ? 'cursor-pointer select-none' : ''}`}
                    >
                      {isHidden ? (
                        <span className="inline-block rounded bg-indigo-100 dark:bg-indigo-950/80 text-indigo-600 dark:text-indigo-300 px-2.5 py-0.5 text-xs font-sans font-semibold border border-indigo-300/60 dark:border-indigo-800">
                          Clica per revelar
                        </span>
                      ) : (
                        cell
                      )}
                    </td>
                  );
                })}
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {footnote && (
        <div className="px-5 py-2.5 bg-slate-50/60 dark:bg-slate-800/30 border-t border-slate-100 dark:border-slate-800 text-xs text-slate-500 dark:text-slate-400">
          {footnote}
        </div>
      )}
    </div>
  );
}
