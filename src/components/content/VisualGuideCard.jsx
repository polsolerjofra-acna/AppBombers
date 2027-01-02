import React, { useState, useEffect } from 'react';
import { ZoomIn, X } from 'lucide-react';

export default function VisualGuideCard({
  badge = 'Guia Il·lustrada',
  code,
  title,
  imageSrc,
  imageAlt,
  sourceLabel,
  metrics = [],
  example,
  keyPoint
}) {
  const [zoomed, setZoomed] = useState(false);

  useEffect(() => {
    if (!zoomed) return;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setZoomed(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [zoomed]);

  const metricGridCls =
    metrics.length >= 4
      ? 'grid grid-cols-2 sm:grid-cols-4 gap-2.5 px-4 pt-4'
      : metrics.length === 2
      ? 'grid grid-cols-2 gap-2.5 px-4 pt-4'
      : 'grid grid-cols-2 sm:grid-cols-3 gap-2.5 px-4 pt-4';

  return (
    <>
      <div className="rounded-2xl border border-amber-300/80 dark:border-amber-800/70 bg-white dark:bg-slate-900 shadow-sm overflow-hidden">
        {/* Capçalera estil Guia Il·lustrada */}
        <div className="bg-gradient-to-r from-amber-100/90 via-amber-50 to-white dark:from-amber-950/60 dark:via-slate-900 dark:to-slate-900 px-4 py-3 border-b border-amber-200/70 dark:border-amber-900/50 space-y-1.5">
          <div className="flex flex-wrap items-center gap-2">
            <span className="inline-flex items-center rounded-md bg-amber-400/90 dark:bg-amber-600/80 px-2 py-0.5 text-[10px] font-extrabold uppercase tracking-wider text-amber-950 dark:text-white">
              {badge}
            </span>
            {code && (
              <span className="inline-flex items-center rounded-md bg-slate-900 dark:bg-slate-800 px-2 py-0.5 text-[10px] font-bold tracking-wide text-white">
                {code}
              </span>
            )}
          </div>
          {title && (
            <h4 className="text-sm sm:text-base font-extrabold text-slate-900 dark:text-white leading-snug">
              {title}
            </h4>
          )}
        </div>

        {/* Imatge oficial del manual amb zoom tàctil/clic */}
        {imageSrc && (
          <div className="bg-white p-3 sm:p-4 border-b border-slate-100 dark:border-slate-800">
            <button
              type="button"
              onClick={() => setZoomed(true)}
              className="group relative block w-full rounded-xl focus:outline-none focus:ring-2 focus:ring-amber-400/60"
              aria-label={`Ampliar imatge: ${imageAlt || title || badge}`}
            >
              <img
                src={imageSrc}
                alt={imageAlt || title || badge}
                loading="lazy"
                className="mx-auto max-h-[360px] w-auto object-contain rounded-lg transition-transform duration-200 group-hover:scale-[1.01]"
              />
              <span className="absolute top-2 right-2 inline-flex items-center gap-1 rounded-full bg-slate-900/80 hover:bg-slate-900 px-2.5 py-1 text-[10px] font-bold text-white shadow-sm">
                <ZoomIn className="w-3 h-3" />
                <span>Ampliar</span>
              </span>
            </button>
            {sourceLabel && (
              <p className="mt-2 text-center text-[11px] font-medium text-slate-500 dark:text-slate-600 leading-snug">
                {sourceLabel}
              </p>
            )}
          </div>
        )}

        {/* Targetes KPI */}
        {metrics.length > 0 && (
          <div className={metricGridCls}>
            {metrics.map((m, idx) => (
              <div
                key={idx}
                className="rounded-xl border border-slate-200/90 dark:border-slate-800 bg-slate-50/90 dark:bg-slate-800/60 px-3 py-3 text-center"
              >
                <div className="text-base sm:text-lg font-black text-slate-900 dark:text-white tracking-tight leading-tight">
                  {m.value}
                </div>
                <div className="text-[11px] font-semibold text-slate-600 dark:text-slate-300 mt-0.5 leading-snug">
                  {m.label}
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Exemple pràctic */}
        {example && (
          <p className="px-4 pt-3 text-xs sm:text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
            {example}
          </p>
        )}

        {/* Caixa Punt Clau */}
        {keyPoint ? (
          <div className="mx-4 my-4 rounded-xl bg-amber-100/80 dark:bg-amber-950/45 border border-amber-300/80 dark:border-amber-800/70 px-4 py-3">
            <div className="text-[11px] font-extrabold uppercase tracking-wider text-amber-950 dark:text-amber-300">
              Punt clau
            </div>
            <p className="mt-1 text-xs sm:text-sm font-semibold text-amber-950/90 dark:text-amber-100 leading-relaxed">
              {keyPoint}
            </p>
          </div>
        ) : (
          <div className="h-4" />
        )}
      </div>

      {/* Modal de zoom a pantalla completa */}
      {zoomed && (
        <div
          role="dialog"
          aria-modal="true"
          onClick={() => setZoomed(false)}
          className="fixed inset-0 z-50 bg-slate-950/85 backdrop-blur-sm p-3 sm:p-6 flex items-center justify-center"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative max-w-5xl w-full max-h-[92vh] bg-white rounded-2xl shadow-2xl p-3 sm:p-5 flex flex-col gap-2 overflow-auto"
          >
            <div className="flex items-start justify-between gap-3 border-b border-slate-100 pb-2">
              <div className="min-w-0">
                <div className="flex flex-wrap items-center gap-1.5">
                  <span className="rounded bg-amber-400 px-1.5 py-0.5 text-[10px] font-extrabold uppercase text-amber-950">
                    {badge}
                  </span>
                  {code && (
                    <span className="rounded bg-slate-900 px-1.5 py-0.5 text-[10px] font-bold text-white">
                      {code}
                    </span>
                  )}
                </div>
                {title && (
                  <h4 className="text-sm sm:text-base font-extrabold text-slate-900 mt-1">
                    {title}
                  </h4>
                )}
              </div>
              <button
                type="button"
                onClick={() => setZoomed(false)}
                className="shrink-0 rounded-xl bg-slate-100 hover:bg-slate-200 p-2 text-slate-700"
                aria-label="Tancar ampliació"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <img
              src={imageSrc}
              alt={imageAlt || title || badge}
              className="mx-auto w-full max-w-4xl h-auto object-contain rounded-lg"
            />
            {sourceLabel && (
              <p className="text-center text-xs text-slate-500 pt-1">
                {sourceLabel}
              </p>
            )}
          </div>
        </div>
      )}
    </>
  );
}
