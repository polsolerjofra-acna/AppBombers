import React from 'react';
import { Compass } from 'lucide-react';

/**
 * Contenidor d'Esquemes i Diagrames SVG integrats al temari.
 * Inclou diagrames visuals per a Física, Química, Hidràulica, Electricitat, Instal·lacions,
 * Cartografia, Construcció, Mecànica 4x4, SISCOM, Triatge START, Col·lapses, Muntanya i Inundacions.
 */
export default function DiagramContainer({ title, caption, diagramType, customSvg }) {
  const renderBuiltInDiagram = () => {
    switch (diagramType) {
      case 'venturi':
        return (
          <svg viewBox="0 0 640 200" className="w-full max-w-2xl mx-auto h-auto font-sans">
            <defs>
              <linearGradient id="waterGrad" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#0284c7" stopOpacity="0.25" />
                <stop offset="50%" stopColor="#0ea5e9" stopOpacity="0.55" />
                <stop offset="100%" stopColor="#0284c7" stopOpacity="0.25" />
              </linearGradient>
            </defs>
            <path
              d="M 30 35 L 190 35 L 260 72 L 380 72 L 450 35 L 610 35 L 610 155 L 450 155 L 380 118 L 260 118 L 190 155 L 30 155 Z"
              fill="url(#waterGrad)"
              stroke="#0284c7"
              strokeWidth="3"
            />
            <line x1="70" y1="95" x2="155" y2="95" stroke="#0369a1" strokeWidth="3" />
            <polygon points="155,89 170,95 155,101" fill="#0369a1" />
            <line x1="275" y1="95" x2="355" y2="95" stroke="#dc2626" strokeWidth="4" />
            <polygon points="355,88 372,95 355,102" fill="#dc2626" />
            <line x1="470" y1="95" x2="555" y2="95" stroke="#0369a1" strokeWidth="3" />
            <polygon points="555,89 570,95 555,101" fill="#0369a1" />

            <text x="115" y="25" textAnchor="middle" className="fill-slate-700 dark:fill-slate-200 text-[13px] font-bold">
              Secció A₁ (Ampla) · Cabal Q = A₁·v₁
            </text>
            <text x="115" y="125" textAnchor="middle" className="fill-sky-900 dark:fill-sky-200 text-[12px] font-semibold">
              ↑ Pressió (P₁) | ↓ Velocitat (v₁)
            </text>

            <text x="320" y="56" textAnchor="middle" className="fill-red-600 dark:fill-red-400 text-[13px] font-bold">
              Estrenyiment A₂ (Efecte Venturi)
            </text>
            <text x="320" y="146" textAnchor="middle" className="fill-red-600 dark:fill-red-400 text-[12px] font-bold">
              ↓ Pressió (P₂ - Succió d'escumogen) | ↑↑ Velocitat (v₂)
            </text>
          </svg>
        );

      case 'pascal':
        return (
          <svg viewBox="0 0 640 210" className="w-full max-w-2xl mx-auto h-auto font-sans">
            <path
              d="M 110 45 L 165 45 L 165 145 L 390 145 L 390 45 L 510 45 L 510 180 L 110 180 Z"
              fill="#38bdf8"
              fillOpacity="0.25"
              stroke="#0284c7"
              strokeWidth="3"
            />
            <rect x="113" y="60" width="49" height="16" fill="#64748b" rx="2" />
            <line x1="137" y1="18" x2="137" y2="55" stroke="#dc2626" strokeWidth="3" />
            <polygon points="131,52 137,60 143,52" fill="#dc2626" />
            <text x="137" y="14" textAnchor="middle" className="fill-red-600 dark:fill-red-400 text-[12px] font-bold">
              F₁ (Petita) / S₁
            </text>

            <rect x="393" y="68" width="114" height="16" fill="#475569" rx="2" />
            <line x1="450" y1="65" x2="450" y2="25" stroke="#16a34a" strokeWidth="4" />
            <polygon points="443,28 450,17 457,28" fill="#16a34a" />
            <text x="450" y="58" textAnchor="middle" className="fill-emerald-600 dark:fill-emerald-400 text-[12px] font-bold">
              F₂ (Multiplicada!) / S₂
            </text>

            <text x="290" y="168" textAnchor="middle" className="fill-sky-900 dark:fill-sky-200 text-[13px] font-bold">
              Principi de Pascal: P₁ = P₂ ⇒ F₁ / S₁ = F₂ / S₂ (Cisalla i separador d'excarceració)
            </text>
          </svg>
        );

      case 'fire_elevation':
        return (
          <svg viewBox="0 0 640 200" className="w-full max-w-2xl mx-auto h-auto font-sans">
            <rect x="35" y="130" width="95" height="45" rx="6" fill="#dc2626" />
            <text x="82" y="157" textAnchor="middle" fill="#fff" className="text-[12px] font-bold">
              BOMBA (PB)
            </text>
            <rect x="440" y="20" width="120" height="155" rx="4" fill="#64748b" fillOpacity="0.2" stroke="#64748b" strokeWidth="2" />
            <line x1="440" y1="58" x2="560" y2="58" stroke="#64748b" strokeDasharray="4" />
            <line x1="440" y1="96" x2="560" y2="96" stroke="#64748b" strokeDasharray="4" />
            <line x1="440" y1="134" x2="560" y2="134" stroke="#64748b" strokeDasharray="4" />
            <path d="M 130 152 Q 290 152 440 42" fill="none" stroke="#0284c7" strokeWidth="5" strokeDasharray="6 3" />
            <text x="285" y="108" textAnchor="middle" className="fill-sky-700 dark:fill-sky-300 text-[13px] font-bold">
              PB = PL (6 bar) + ΔPf (fregament) ± ΔPg (+1 bar cada 10 m)
            </text>
            <text x="500" y="42" textAnchor="middle" className="fill-red-600 dark:fill-red-400 text-[12px] font-bold">
              Llança (PL) a h = 30 m
            </text>
          </svg>
        );

      case 'pumps_curves':
        return (
          <svg viewBox="0 0 680 230" className="w-full max-w-2xl mx-auto h-auto font-sans">
            {/* Panell 1: Bomba centrífuga */}
            <rect x="15" y="15" width="200" height="195" rx="10" fill="#f8fafc" className="dark:fill-slate-900" stroke="#cbd5e1" />
            <text x="115" y="36" textAnchor="middle" className="fill-slate-800 dark:fill-slate-200 text-[12px] font-bold">
              1. Bomba Centrífuga
            </text>
            <circle cx="115" cy="115" r="52" fill="#0ea5e9" fillOpacity="0.18" stroke="#0284c7" strokeWidth="3" />
            <rect x="115" y="50" width="55" height="20" fill="#0ea5e9" fillOpacity="0.3" stroke="#0284c7" strokeWidth="2" />
            <circle cx="115" cy="115" r="22" fill="#dc2626" fillOpacity="0.85" />
            <path d="M 115 93 Q 138 98 142 115" fill="none" stroke="#fff" strokeWidth="2.5" />
            <path d="M 137 115 Q 132 138 115 142" fill="none" stroke="#fff" strokeWidth="2.5" />
            <path d="M 115 137 Q 92 132 88 115" fill="none" stroke="#fff" strokeWidth="2.5" />
            <path d="M 93 115 Q 98 92 115 88" fill="none" stroke="#fff" strokeWidth="2.5" />
            <text x="115" y="119" textAnchor="middle" fill="#fff" className="text-[10px] font-bold">
              RODET
            </text>
            <text x="115" y="185" textAnchor="middle" className="fill-slate-600 dark:fill-slate-300 text-[11px] font-semibold">
              Entrada axial → Voluta (v → P)
            </text>

            {/* Panell 2: Aspiració màxima */}
            <rect x="230" y="15" width="205" height="195" rx="10" fill="#f8fafc" className="dark:fill-slate-900" stroke="#cbd5e1" />
            <text x="332" y="36" textAnchor="middle" className="fill-slate-800 dark:fill-slate-200 text-[12px] font-bold">
              2. Límit d'Aspiració
            </text>
            <rect x="295" y="52" width="75" height="30" rx="5" fill="#dc2626" />
            <text x="332" y="71" textAnchor="middle" fill="#fff" className="text-[11px] font-bold">
              BOMBA (Buit)
            </text>
            <rect x="255" y="150" width="155" height="45" rx="4" fill="#38bdf8" fillOpacity="0.35" stroke="#0284c7" strokeWidth="2" />
            <line x1="332" y1="82" x2="332" y2="175" stroke="#334155" strokeWidth="7" />
            <text x="332" y="138" textAnchor="middle" className="fill-red-600 dark:fill-red-400 text-[11px] font-bold">
              Hmàx = 10,33 m (Teòric)
            </text>
            <text x="332" y="172" textAnchor="middle" className="fill-sky-900 dark:fill-sky-200 text-[11px] font-bold">
              Real = 7 a 8 m (P_atm empeny)
            </text>

            {/* Panell 3: Corba Bomba vs Instal·lació */}
            <rect x="450" y="15" width="215" height="195" rx="10" fill="#f8fafc" className="dark:fill-slate-900" stroke="#cbd5e1" />
            <text x="557" y="36" textAnchor="middle" className="fill-slate-800 dark:fill-slate-200 text-[12px] font-bold">
              3. Punt de Funcionament
            </text>
            <line x1="475" y1="175" x2="645" y2="175" stroke="#64748b" strokeWidth="2" />
            <line x1="475" y1="175" x2="475" y2="55" stroke="#64748b" strokeWidth="2" />
            <path d="M 475 75 Q 565 85 635 165" fill="none" stroke="#dc2626" strokeWidth="3" />
            <path d="M 475 155 Q 550 145 630 65" fill="none" stroke="#0284c7" strokeWidth="3" />
            <circle cx="566" cy="113" r="6" fill="#16a34a" />
            <text x="566" y="100" textAnchor="middle" className="fill-emerald-600 dark:fill-emerald-400 text-[11px] font-bold">
              Punt d'equilibri (Q, P)
            </text>
            <text x="515" y="70" className="fill-red-600 text-[10px] font-bold">Corba Bomba</text>
            <text x="580" y="155" className="fill-sky-600 text-[10px] font-bold">Instal·lació</text>
            <text x="560" y="193" textAnchor="middle" className="fill-slate-500 text-[11px] font-semibold">
              Cabal (Q) →
            </text>
          </svg>
        );

      case 'chemical_bonds':
        return (
          <svg viewBox="0 0 680 230" className="w-full max-w-2xl mx-auto h-auto font-sans">
            {/* 1. Enllaç Iònic */}
            <rect x="12" y="15" width="155" height="200" rx="10" fill="#fff1f2" className="dark:fill-slate-900" stroke="#fda4af" strokeWidth="2" />
            <text x="90" y="38" textAnchor="middle" className="fill-rose-700 dark:fill-rose-400 text-[12px] font-bold">
              1. ENLLAÇ IÒNIC
            </text>
            <text x="90" y="55" textAnchor="middle" className="fill-slate-600 dark:fill-slate-400 text-[10px]">
              Metall + No-Metall (Robatori e⁻)
            </text>
            <circle cx="62" cy="112" r="22" fill="#38bdf8" fillOpacity="0.3" stroke="#0284c7" strokeWidth="2.5" />
            <text x="62" y="116" textAnchor="middle" className="fill-sky-800 dark:fill-sky-300 text-[12px] font-bold">Na⁺</text>
            <circle cx="118" cy="112" r="26" fill="#f43f5e" fillOpacity="0.25" stroke="#e11d48" strokeWidth="2.5" />
            <text x="118" y="116" textAnchor="middle" className="fill-rose-800 dark:fill-rose-300 text-[12px] font-bold">Cl⁻</text>
            <path d="M 75 88 Q 90 72 105 88" fill="none" stroke="#e11d48" strokeWidth="2" />
            <text x="90" y="78" textAnchor="middle" className="fill-rose-600 text-[10px] font-bold">cedeix 1 e⁻ →</text>
            <text x="90" y="168" textAnchor="middle" className="fill-slate-700 dark:fill-slate-300 text-[11px] font-semibold">
              Xarxa cristal·lina (Sal)
            </text>
            <text x="90" y="186" textAnchor="middle" className="fill-rose-700 dark:fill-rose-300 text-[10px] font-bold">
              Condueix FOSA o DISSOLTA
            </text>

            {/* 2. Covalent Polar */}
            <rect x="179" y="15" width="155" height="200" rx="10" fill="#f0f9ff" className="dark:fill-slate-900" stroke="#7dd3fc" strokeWidth="2" />
            <text x="256" y="38" textAnchor="middle" className="fill-sky-700 dark:fill-sky-400 text-[12px] font-bold">
              2. COVALENT POLAR
            </text>
            <text x="256" y="55" textAnchor="middle" className="fill-slate-600 dark:fill-slate-400 text-[10px]">
              Compartició DESIGUAL (Imant)
            </text>
            <circle cx="256" cy="105" r="25" fill="#0284c7" fillOpacity="0.25" stroke="#0284c7" strokeWidth="2.5" />
            <text x="256" y="109" textAnchor="middle" className="fill-sky-900 dark:fill-sky-200 text-[12px] font-bold">O (δ⁻)</text>
            <circle cx="222" cy="138" r="14" fill="#38bdf8" fillOpacity="0.2" stroke="#0284c7" strokeWidth="2" />
            <text x="222" y="142" textAnchor="middle" className="fill-sky-900 dark:fill-sky-200 text-[10px] font-bold">H δ⁺</text>
            <circle cx="290" cy="138" r="14" fill="#38bdf8" fillOpacity="0.2" stroke="#0284c7" strokeWidth="2" />
            <text x="290" y="142" textAnchor="middle" className="fill-sky-900 dark:fill-sky-200 text-[10px] font-bold">H δ⁺</text>
            <text x="256" y="170" textAnchor="middle" className="fill-slate-700 dark:fill-slate-300 text-[11px] font-semibold">
              Aigua H₂O (104,5°), Alcohol
            </text>
            <text x="256" y="186" textAnchor="middle" className="fill-sky-700 dark:fill-sky-300 text-[10px] font-bold">
              Escuma ANTIALCOHOL!
            </text>

            {/* 3. Covalent Apolar */}
            <rect x="346" y="15" width="155" height="200" rx="10" fill="#fefce8" className="dark:fill-slate-900" stroke="#fde047" strokeWidth="2" />
            <text x="423" y="38" textAnchor="middle" className="fill-amber-700 dark:fill-amber-400 text-[12px] font-bold">
              3. COVALENT APOLAR
            </text>
            <text x="423" y="55" textAnchor="middle" className="fill-slate-600 dark:fill-slate-400 text-[10px]">
              Compartició SIMÈTRICA (Sense pols)
            </text>
            <circle cx="423" cy="112" r="20" fill="#eab308" fillOpacity="0.25" stroke="#ca8a04" strokeWidth="2.5" />
            <text x="423" y="116" textAnchor="middle" className="fill-amber-900 dark:fill-amber-200 text-[12px] font-bold">C</text>
            <circle cx="423" cy="76" r="10" fill="#fef08a" stroke="#ca8a04" strokeWidth="1.5" />
            <circle cx="423" cy="148" r="10" fill="#fef08a" stroke="#ca8a04" strokeWidth="1.5" />
            <circle cx="387" cy="112" r="10" fill="#fef08a" stroke="#ca8a04" strokeWidth="1.5" />
            <circle cx="459" cy="112" r="10" fill="#fef08a" stroke="#ca8a04" strokeWidth="1.5" />
            <text x="423" y="170" textAnchor="middle" className="fill-slate-700 dark:fill-slate-300 text-[11px] font-semibold">
              Benzina, Gasoil, Metà CH₄
            </text>
            <text x="423" y="186" textAnchor="middle" className="fill-amber-700 dark:fill-amber-300 text-[10px] font-bold">
              NO es barreja amb l'aigua
            </text>

            {/* 4. Enllaç Metàl·lic */}
            <rect x="513" y="15" width="155" height="200" rx="10" fill="#f1f5f9" className="dark:fill-slate-900" stroke="#94a3b8" strokeWidth="2" />
            <text x="590" y="38" textAnchor="middle" className="fill-slate-800 dark:fill-slate-200 text-[12px] font-bold">
              4. ENLLAÇ METÀL·LIC
            </text>
            <text x="590" y="55" textAnchor="middle" className="fill-slate-600 dark:fill-slate-400 text-[10px]">
              Metall + Metall ("Mar d'electrons")
            </text>
            <circle cx="560" cy="95" r="14" fill="#cbd5e1" stroke="#475569" strokeWidth="2" />
            <circle cx="620" cy="95" r="14" fill="#cbd5e1" stroke="#475569" strokeWidth="2" />
            <circle cx="560" cy="132" r="14" fill="#cbd5e1" stroke="#475569" strokeWidth="2" />
            <circle cx="620" cy="132" r="14" fill="#cbd5e1" stroke="#475569" strokeWidth="2" />
            <text x="590" y="117" textAnchor="middle" className="fill-blue-600 dark:fill-blue-400 text-[11px] font-bold">
              e⁻  e⁻  e⁻  (lliures)
            </text>
            <text x="590" y="170" textAnchor="middle" className="fill-slate-700 dark:fill-slate-300 text-[11px] font-semibold">
              Ferro, Coure, Alumini
            </text>
            <text x="590" y="186" textAnchor="middle" className="fill-emerald-700 dark:fill-emerald-400 text-[10px] font-bold">
              Conductor SEMPRE (sòlid/fós)
            </text>
          </svg>
        );

      case 'pythagoras_aea':
        return (
          <svg viewBox="0 0 660 220" className="w-full max-w-2xl mx-auto h-auto font-sans">
            {/* Edifici */}
            <rect x="440" y="20" width="95" height="165" fill="#cbd5e1" fillOpacity="0.35" stroke="#475569" strokeWidth="2.5" />
            <text x="487" y="105" textAnchor="middle" className="fill-slate-700 dark:fill-slate-200 text-[12px] font-bold">
              EDIFICI
            </text>
            {/* Terra */}
            <line x1="60" y1="185" x2="570" y2="185" stroke="#64748b" strokeWidth="3" />
            {/* Camió AEA + Estabilitzadors */}
            <rect x="115" y="145" width="90" height="35" rx="5" fill="#dc2626" />
            <text x="160" y="167" textAnchor="middle" fill="#fff" className="text-[11px] font-bold">
              AEA (30 m)
            </text>
            <line x1="105" y1="175" x2="105" y2="185" stroke="#eab308" strokeWidth="6" />
            <line x1="215" y1="175" x2="215" y2="185" stroke="#eab308" strokeWidth="6" />
            {/* Escala (Hipotenusa L = 30m) */}
            <line x1="180" y1="150" x2="440" y2="28" stroke="#eab308" strokeWidth="5" />
            {/* Angle 60° */}
            <text x="225" y="142" className="fill-amber-600 dark:fill-amber-400 text-[12px] font-bold">
              α = 60°
            </text>
            {/* Etiquetes trigonomètriques */}
            <text x="285" y="75" textAnchor="middle" className="fill-amber-700 dark:fill-amber-300 text-[12px] font-bold">
              Hipotenusa L = 30 m (a² + b² = c²)
            </text>
            <text x="310" y="206" textAnchor="middle" className="fill-sky-700 dark:fill-sky-300 text-[12px] font-bold">
              Distància = L·cos(60°) = 30 × 0,5 = 15 m
            </text>
            <text x="595" y="105" textAnchor="middle" className="fill-emerald-700 dark:fill-emerald-400 text-[12px] font-bold">
              h = L·sin(60°)
            </text>
            <text x="595" y="123" textAnchor="middle" className="fill-emerald-700 dark:fill-emerald-400 text-[12px] font-bold">
              30 × 0,866 ≈ 26 m
            </text>
          </svg>
        );

      case 'simple_machines':
        return (
          <svg viewBox="0 0 680 220" className="w-full max-w-2xl mx-auto h-auto font-sans">
            {/* 1. Palanques 1r, 2n i 3r gènere */}
            <rect x="12" y="15" width="210" height="190" rx="10" fill="#f8fafc" className="dark:fill-slate-900" stroke="#cbd5e1" />
            <text x="117" y="36" textAnchor="middle" className="fill-slate-800 dark:fill-slate-200 text-[12px] font-bold">
              1. Els 3 Gèneres de Palanca
            </text>
            <text x="117" y="68" textAnchor="middle" className="fill-red-600 dark:fill-red-400 text-[11px] font-bold">
              1r Gènere: FULCRE al mig (Alicates)
            </text>
            <text x="117" y="84" textAnchor="middle" className="fill-slate-600 dark:fill-slate-400 text-[10px]">
              [ Força ] ─── ▲ (Fulcre) ─── [ Càrrega ]
            </text>
            <text x="117" y="118" textAnchor="middle" className="fill-emerald-600 dark:fill-emerald-400 text-[11px] font-bold">
              2n Gènere: RESISTÈNCIA al mig (AM &gt; 1)
            </text>
            <text x="117" y="134" textAnchor="middle" className="fill-slate-600 dark:fill-slate-400 text-[10px]">
              ▲ (Fulcre) ─── [ Càrrega ] ─── [ Força ]
            </text>
            <text x="117" y="168" textAnchor="middle" className="fill-sky-600 dark:fill-sky-400 text-[11px] font-bold">
              3r Gènere: FORÇA al mig (AM &lt; 1, AEA)
            </text>
            <text x="117" y="184" textAnchor="middle" className="fill-slate-600 dark:fill-slate-400 text-[10px]">
              ▲ (Fulcre) ─── [ Força ] ─── [ Càrrega ]
            </text>

            {/* 2. Pla Inclinat */}
            <rect x="235" y="15" width="210" height="190" rx="10" fill="#f8fafc" className="dark:fill-slate-900" stroke="#cbd5e1" />
            <text x="340" y="36" textAnchor="middle" className="fill-slate-800 dark:fill-slate-200 text-[12px] font-bold">
              2. Pla Inclinat (AM = L / h)
            </text>
            <polygon points="255,155 415,155 415,75" fill="#bae6fd" fillOpacity="0.4" stroke="#0284c7" strokeWidth="2.5" />
            <rect x="315" y="96" width="36" height="22" rx="4" transform="rotate(-26 333 107)" fill="#dc2626" />
            <text x="335" y="80" textAnchor="middle" className="fill-red-600 dark:fill-red-400 text-[11px] font-bold">
              F = P · sin(α) = P · (h / L)
            </text>
            <text x="428" y="120" className="fill-sky-700 text-[11px] font-bold">h</text>
            <text x="335" y="182" textAnchor="middle" className="fill-slate-600 dark:fill-slate-300 text-[11px] font-semibold">
              Amb fregament: F_tot = P·sin(α) + μ·N
            </text>

            {/* 3. Politges i Polispast */}
            <rect x="458" y="15" width="210" height="190" rx="10" fill="#f8fafc" className="dark:fill-slate-900" stroke="#cbd5e1" />
            <text x="563" y="36" textAnchor="middle" className="fill-slate-800 dark:fill-slate-200 text-[12px] font-bold">
              3. Politges i Polispasts
            </text>
            <circle cx="515" cy="75" r="16" fill="#e2e8f0" stroke="#475569" strokeWidth="2.5" />
            <rect x="497" y="125" width="36" height="26" rx="4" fill="#64748b" />
            <text x="515" y="142" textAnchor="middle" fill="#fff" className="text-[10px] font-bold">Fixa</text>
            <text x="515" y="172" textAnchor="middle" className="fill-slate-700 dark:fill-slate-300 text-[11px] font-bold">
              AM = 1
            </text>

            <circle cx="610" cy="70" r="14" fill="#e2e8f0" stroke="#475569" strokeWidth="2.5" />
            <circle cx="610" cy="112" r="14" fill="#fde047" stroke="#ca8a04" strokeWidth="2.5" />
            <line x1="596" y1="70" x2="596" y2="112" stroke="#dc2626" strokeWidth="2.5" />
            <line x1="624" y1="70" x2="624" y2="112" stroke="#dc2626" strokeWidth="2.5" />
            <rect x="592" y="132" width="36" height="24" rx="4" fill="#16a34a" />
            <text x="610" y="148" textAnchor="middle" fill="#fff" className="text-[10px] font-bold">Mòbil</text>
            <text x="610" y="172" textAnchor="middle" className="fill-emerald-600 dark:fill-emerald-400 text-[11px] font-bold">
              AM = n trams (2, 4...)
            </text>
            <text x="563" y="192" textAnchor="middle" className="fill-slate-500 text-[10px] font-semibold">
              Cabrestant: Força màxima a la 1a CAPA!
            </text>
          </svg>
        );

      case 'electricity_ohm_ac':
        return (
          <svg viewBox="0 0 680 220" className="w-full max-w-2xl mx-auto h-auto font-sans">
            {/* 1. Triangle Llei d'Ohm */}
            <rect x="12" y="15" width="205" height="190" rx="10" fill="#f8fafc" className="dark:fill-slate-900" stroke="#cbd5e1" />
            <text x="114" y="36" textAnchor="middle" className="fill-slate-800 dark:fill-slate-200 text-[12px] font-bold">
              1. Triangle Llei d'Ohm
            </text>
            <polygon points="114,52 54,152 174,152" fill="#fef08a" fillOpacity="0.45" stroke="#ca8a04" strokeWidth="2.5" />
            <line x1="84" y1="102" x2="144" y2="102" stroke="#ca8a04" strokeWidth="2" />
            <line x1="114" y1="102" x2="114" y2="152" stroke="#ca8a04" strokeWidth="2" />
            <text x="114" y="92" textAnchor="middle" className="fill-amber-900 dark:fill-amber-300 text-[16px] font-extrabold">V</text>
            <text x="95" y="138" textAnchor="middle" className="fill-sky-700 dark:fill-sky-300 text-[15px] font-extrabold">I</text>
            <text x="133" y="138" textAnchor="middle" className="fill-red-600 dark:fill-red-400 text-[15px] font-extrabold">R</text>
            <text x="114" y="176" textAnchor="middle" className="fill-slate-700 dark:fill-slate-300 text-[11px] font-bold">
              V = I · R  |  P = V · I = I² · R
            </text>
            <text x="114" y="193" textAnchor="middle" className="fill-red-600 text-[10px] font-bold">
              Efecte Joule: Q = I² · R · t
            </text>

            {/* 2. Got de Cervesa (Potències AC) */}
            <rect x="230" y="15" width="215" height="190" rx="10" fill="#f8fafc" className="dark:fill-slate-900" stroke="#cbd5e1" />
            <text x="337" y="36" textAnchor="middle" className="fill-slate-800 dark:fill-slate-200 text-[12px] font-bold">
              2. Símil del Got de Cervesa (AC)
            </text>
            {/* Escuma Q */}
            <rect x="275" y="55" width="75" height="32" rx="4" fill="#f1f5f9" stroke="#94a3b8" strokeWidth="2" />
            <text x="312" y="75" textAnchor="middle" className="fill-slate-700 text-[10px] font-bold">
              Escuma: Q (kvar)
            </text>
            {/* Cervesa P */}
            <rect x="275" y="87" width="75" height="68" rx="4" fill="#fbbf24" fillOpacity="0.7" stroke="#d97706" strokeWidth="2" />
            <text x="312" y="125" textAnchor="middle" className="fill-amber-950 text-[11px] font-bold">
              Líquid: P (kW)
            </text>
            <text x="398" y="105" textAnchor="middle" className="fill-red-600 dark:fill-red-400 text-[11px] font-bold">
              Tot el got:
            </text>
            <text x="398" y="122" textAnchor="middle" className="fill-red-600 dark:fill-red-400 text-[12px] font-extrabold">
              S (kVA)
            </text>
            <text x="337" y="182" textAnchor="middle" className="fill-slate-700 dark:fill-slate-300 text-[11px] font-bold">
              FP = cos(φ) = P / S (Activa / Aparent)
            </text>

            {/* 3. Tensió de Pas */}
            <rect x="458" y="15" width="210" height="190" rx="10" fill="#f8fafc" className="dark:fill-slate-900" stroke="#cbd5e1" />
            <text x="563" y="36" textAnchor="middle" className="fill-slate-800 dark:fill-slate-200 text-[12px] font-bold">
              3. Tensió de Pas (Cable Caigut)
            </text>
            <ellipse cx="563" cy="130" rx="82" ry="30" fill="none" stroke="#fca5a5" strokeWidth="2" strokeDasharray="4" />
            <ellipse cx="563" cy="130" rx="52" ry="19" fill="none" stroke="#f87171" strokeWidth="2" />
            <ellipse cx="563" cy="130" rx="22" ry="9" fill="#ef4444" fillOpacity="0.25" stroke="#dc2626" strokeWidth="2" />
            <text x="563" y="134" textAnchor="middle" className="fill-red-700 dark:fill-red-300 text-[10px] font-bold">
              ⚡ Cable AT
            </text>
            <text x="563" y="176" textAnchor="middle" className="fill-emerald-700 dark:fill-emerald-400 text-[11px] font-bold">
              ✓ Passos petits amb peus JUNTS
            </text>
            <text x="563" y="193" textAnchor="middle" className="fill-slate-600 dark:fill-slate-400 text-[10px] font-semibold">
              EPI Dielèctric = en SÈRIE (↑↑ R_total)
            </text>
          </svg>
        );

      case 'installations_gas_elec':
        return (
          <svg viewBox="0 0 680 120" className="w-full max-w-2xl mx-auto h-auto font-sans">
            <rect x="10" y="10" width="660" height="100" rx="12" fill="#fef2f2" className="dark:fill-slate-900" stroke="#fca5a5" strokeWidth="2" />
            <text x="340" y="32" textAnchor="middle" className="fill-red-700 dark:fill-red-400 text-[12px] font-extrabold">
              LES 5 REGLES D&apos;OR PER TREBALLAR SENSE TENSIÓ (ORDRE ESTRICTE)
            </text>
            {[
              { n: '1', t: 'Desconnectar', s: 'Tall efectiu' },
              { n: '2', t: 'Bloquejar', s: 'Prevenir reenganxament' },
              { n: '3', t: 'Verificar', s: 'Absència de tensió' },
              { n: '4', t: 'Terra i CC', s: 'Posar a terra i curtcircuit' },
              { n: '5', t: 'Senyalitzar', s: 'Delimitar zona treball' },
            ].map((step, idx) => {
              const bx = 24 + idx * 128;
              return (
                <g key={step.n}>
                  <rect x={bx} y="44" width="118" height="54" rx="8" fill="#ffffff" className="dark:fill-slate-800" stroke="#ef4444" strokeWidth="1.5" />
                  <circle cx={bx + 18} cy="62" r="10" fill="#dc2626" />
                  <text x={bx + 18} y="66" textAnchor="middle" fill="#ffffff" className="text-[11px] font-extrabold">
                    {step.n}
                  </text>
                  <text x={bx + 34} y="65" className="fill-slate-900 dark:fill-white text-[11px] font-extrabold">
                    {step.t}
                  </text>
                  <text x={bx + 59} y="86" textAnchor="middle" className="fill-slate-600 dark:fill-slate-300 text-[9.5px] font-semibold">
                    {step.s}
                  </text>
                </g>
              );
            })}
          </svg>
        );

      case 'cartography_soc':
        return (
          <svg viewBox="0 0 680 220" className="w-full max-w-2xl mx-auto h-auto font-sans">
            {/* 1. Codi SOC */}
            <rect x="15" y="15" width="315" height="190" rx="10" fill="#f8fafc" className="dark:fill-slate-900" stroke="#cbd5e1" />
            <text x="172" y="36" textAnchor="middle" className="fill-red-600 dark:fill-red-400 text-[12px] font-bold">
              1. Codi SOC (Quadrant 5×5 km = 25 seccions 1×1 km)
            </text>
            {/* Graella 5x5 */}
            {[0, 1, 2, 3, 4].map((r) =>
              [0, 1, 2, 3, 4].map((c) => {
                const num = r * 5 + c + 1;
                const label = num < 10 ? `0${num}` : `${num}`;
                const isHighlight = num === 6;
                return (
                  <g key={`${r}-${c}`}>
                    <rect
                      x={45 + c * 42}
                      y={48 + r * 26}
                      width="42"
                      height="26"
                      fill={isHighlight ? '#fee2e2' : '#ffffff'}
                      stroke="#dc2626"
                      strokeWidth="1.2"
                    />
                    <text
                      x={66 + c * 42}
                      y={65 + r * 26}
                      textAnchor="middle"
                      className={`text-[10px] font-bold ${isHighlight ? 'fill-red-700' : 'fill-slate-600'}`}
                    >
                      {label}
                    </text>
                  </g>
                );
              })
            )}
            <text x="290" y="115" textAnchor="middle" className="fill-red-600 text-[13px] font-extrabold">
              22AP06
            </text>
            <text x="172" y="195" textAnchor="middle" className="fill-slate-600 dark:fill-slate-300 text-[11px] font-semibold">
              COE: Escala 1:25.000 · Equidistància 10 m · ETRS89 (31T)
            </text>

            {/* 2. Corbes de Nivell i Camins COE */}
            <rect x="345" y="15" width="320" height="190" rx="10" fill="#f8fafc" className="dark:fill-slate-900" stroke="#cbd5e1" />
            <text x="505" y="36" textAnchor="middle" className="fill-slate-800 dark:fill-slate-200 text-[12px] font-bold">
              2. Classificació de Camins a la Cartografia COE
            </text>
            <line x1="365" y1="68" x2="445" y2="68" stroke="#eab308" strokeWidth="6" />
            <text x="460" y="72" className="fill-slate-700 dark:fill-slate-200 text-[11px] font-bold">
              Primari (≥ 6 m): Es creuen 2 BRP
            </text>
            <line x1="365" y1="102" x2="445" y2="102" stroke="#eab308" strokeWidth="5" />
            <line x1="365" y1="102" x2="445" y2="102" stroke="#16a34a" strokeWidth="3" strokeDasharray="6 6" />
            <text x="460" y="106" className="fill-slate-700 dark:fill-slate-200 text-[11px] font-bold">
              Secundari (3–5 m): Sobreamples /150m
            </text>
            <line x1="365" y1="136" x2="445" y2="136" stroke="#15803d" strokeWidth="5" strokeDasharray="10 6" />
            <text x="460" y="140" className="fill-slate-700 dark:fill-slate-200 text-[11px] font-bold">
              Terciari (≥ 3 m): 1 sol sentit BRP
            </text>
            <line x1="365" y1="170" x2="445" y2="170" stroke="#dc2626" strokeWidth="4" strokeDasharray="6 5" />
            <text x="460" y="174" className="fill-red-600 dark:fill-red-400 text-[11px] font-bold">
              No accessible a BRP (vermell discontinu)
            </text>
            <text x="505" y="196" textAnchor="middle" className="fill-sky-700 dark:fill-sky-300 text-[11px] font-bold">
              PAIF: &gt; 200 m³ (200.000 L) · Lletra "T" = Helicòpter
            </text>
          </svg>
        );

      case 'structural_forces':
        return (
          <svg viewBox="0 0 720 235" className="w-full max-w-3xl mx-auto h-auto font-sans">
            {/* Els 6 esforços */}
            <rect x="12" y="12" width="445" height="210" rx="10" fill="#f8fafc" className="dark:fill-slate-900" stroke="#cbd5e1" />
            <text x="234" y="34" textAnchor="middle" fontSize="12" fontWeight="700" className="fill-slate-800 dark:fill-slate-200">
              1. Els 6 Esforços Mecànics Estructurals (MAN.GRAL.006)
            </text>
            <text x="24" y="64" fontSize="10.5" fontWeight="700" className="fill-sky-700 dark:fill-sky-300">
              • Tracció (← — →): Estira (cables, tirants; acer i fusta).
            </text>
            <text x="24" y="90" fontSize="10.5" fontWeight="700" className="fill-amber-700 dark:fill-amber-300">
              • Compressió (→ — ←): Aixafa (pilars, murs, arcs; formigó i pedra).
            </text>
            <text x="24" y="116" fontSize="10.5" fontWeight="700" className="fill-emerald-700 dark:fill-emerald-400">
              • Flexió (↓ ︶ ↓): Corba = Compressió a dalt + Tracció a baix (bigues/jàsseres).
            </text>
            <text x="24" y="142" fontSize="10.5" fontWeight="700" className="fill-purple-700 dark:fill-purple-300">
              • Tallant / Cisallament (⇅): Llisca a prop dels recolzaments i mènsules.
            </text>
            <text x="24" y="168" fontSize="10.5" fontWeight="700" className="fill-rose-700 dark:fill-rose-400">
              • Torsió (↻ — ↺): Retorça sobre l&apos;eix longitudinal.
            </text>
            <text x="24" y="194" fontSize="10.5" fontWeight="800" className="fill-red-600 dark:fill-red-400">
              • Vinclament (Pandeig): Doblegament lateral sobtat de pilars esvelts!
            </text>

            {/* Jerarquia + Maó Català vs Castellà */}
            <rect x="468" y="12" width="240" height="210" rx="10" fill="#fffbeb" className="dark:fill-slate-900" stroke="#fde047" strokeWidth="2" />
            <text x="588" y="34" textAnchor="middle" fontSize="12" fontWeight="700" className="fill-amber-800 dark:fill-amber-300">
              2. Jerarquia Estructural
            </text>
            <text x="588" y="58" textAnchor="middle" fontSize="11" fontWeight="700" className="fill-slate-700 dark:fill-slate-200">
              1. Biguetes / Forjat
            </text>
            <text x="588" y="76" textAnchor="middle" fontSize="11" fontWeight="700" className="fill-slate-700 dark:fill-slate-200">
              ↓ 2. Bigues
            </text>
            <text x="588" y="94" textAnchor="middle" fontSize="11" fontWeight="800" className="fill-red-600 dark:fill-red-400">
              ↓ 3. JÀSSERES (Bigues mestres)
            </text>
            <text x="588" y="112" textAnchor="middle" fontSize="11" fontWeight="700" className="fill-slate-700 dark:fill-slate-200">
              ↓ 4. Pilars / Murs de càrrega
            </text>
            <text x="588" y="130" textAnchor="middle" fontSize="11" fontWeight="700" className="fill-slate-700 dark:fill-slate-200">
              ↓ 5. Fonaments → Terreny
            </text>
            <line x1="484" y1="145" x2="692" y2="145" stroke="#fde047" />
            <text x="556" y="166" textAnchor="middle" className="fill-amber-900 dark:fill-amber-300 text-[11px] font-bold">
              Maó Català: 30 × 15 cm
            </text>
            <text x="556" y="186" textAnchor="middle" className="fill-slate-600 dark:fill-slate-400 text-[11px] font-bold">
              Maó Castellà: 25 × 12,5 cm
            </text>
          </svg>
        );

      case 'drivetrain_4x4':
        return (
          <svg viewBox="0 0 680 220" className="w-full max-w-2xl mx-auto h-auto font-sans">
            <rect x="15" y="15" width="420" height="190" rx="10" fill="#f8fafc" className="dark:fill-slate-900" stroke="#cbd5e1" />
            <text x="225" y="36" textAnchor="middle" className="fill-slate-800 dark:fill-slate-200 text-[12px] font-bold">
              1. Ordre Obligatori de Bloqueig de Diferencials en Camió 4×4
            </text>
            {/* Xassís 4x4 */}
            <rect x="55" y="65" width="22" height="36" rx="4" fill="#334155" />
            <rect x="55" y="135" width="22" height="36" rx="4" fill="#334155" />
            <rect x="345" y="65" width="22" height="36" rx="4" fill="#334155" />
            <rect x="345" y="135" width="22" height="36" rx="4" fill="#334155" />
            <line x1="66" y1="101" x2="66" y2="135" stroke="#64748b" strokeWidth="4" />
            <line x1="356" y1="101" x2="356" y2="135" stroke="#64748b" strokeWidth="4" />
            <line x1="66" y1="118" x2="356" y2="118" stroke="#64748b" strokeWidth="5" />

            {/* 1r Central */}
            <circle cx="210" cy="118" r="20" fill="#16a34a" />
            <text x="210" y="122" textAnchor="middle" fill="#fff" className="text-[11px] font-extrabold">1r</text>
            <text x="210" y="85" textAnchor="middle" className="fill-emerald-700 dark:fill-emerald-400 text-[11px] font-bold">
              1r CENTRAL (≤ 40 km/h)
            </text>

            {/* 2n Posterior */}
            <circle cx="356" cy="118" r="18" fill="#eab308" />
            <text x="356" y="122" textAnchor="middle" fill="#fff" className="text-[11px] font-extrabold">2n</text>
            <text x="356" y="55" textAnchor="middle" className="fill-amber-700 dark:fill-amber-400 text-[11px] font-bold">
              2n POSTERIOR (≤ 5 km/h)
            </text>

            {/* 3r Anterior */}
            <circle cx="66" cy="118" r="18" fill="#dc2626" />
            <text x="66" y="122" textAnchor="middle" fill="#fff" className="text-[11px] font-extrabold">3r</text>
            <text x="95" y="55" textAnchor="middle" className="fill-red-600 dark:fill-red-400 text-[11px] font-bold">
              3r ANTERIOR (≤ 5 km/h · No gira!)
            </text>

            <text x="225" y="190" textAnchor="middle" className="fill-red-600 dark:fill-red-400 text-[11px] font-bold">
              Reductora (4H ↔ 4L): SEMPRE amb el vehicle ATURAT i en punt mort!
            </text>

            {/* Angles TT */}
            <rect x="448" y="15" width="218" height="190" rx="10" fill="#f8fafc" className="dark:fill-slate-900" stroke="#cbd5e1" />
            <text x="557" y="36" textAnchor="middle" className="fill-slate-800 dark:fill-slate-200 text-[12px] font-bold">
              2. Angles Tot Terreny (BUP)
            </text>
            <text x="557" y="75" textAnchor="middle" className="fill-sky-700 dark:fill-sky-300 text-[12px] font-bold">
              • Angle d'Atac (frontal): ≈ 13°
            </text>
            <text x="557" y="105" textAnchor="middle" className="fill-emerald-700 dark:fill-emerald-400 text-[12px] font-bold">
              • Angle de Sortida (darrere): ≈ 12°
            </text>
            <text x="557" y="135" textAnchor="middle" className="fill-amber-700 dark:fill-amber-400 text-[12px] font-bold">
              • Angle Ventral (cresta central)
            </text>
            <text x="557" y="172" textAnchor="middle" className="fill-slate-600 dark:fill-slate-300 text-[11px] font-semibold">
              Cadenes de neu: eix motriu
            </text>
            <text x="557" y="190" textAnchor="middle" className="fill-red-600 text-[11px] font-bold">
              Vmàx amb cadenes = 40–50 km/h
            </text>
          </svg>
        );

      case 'siscom_tree':
        return (
          <svg viewBox="0 0 680 215" className="w-full max-w-2xl mx-auto h-auto font-sans">
            {/* Organigrama SISCOM */}
            <rect x="210" y="15" width="260" height="36" rx="8" fill="#dc2626" />
            <text x="340" y="38" textAnchor="middle" fill="#fff" fontSize="11.5" fontWeight="700">
              CAP D&apos;INTERVENCIÓ (CI) · Tram 3–5
            </text>
            <line x1="340" y1="51" x2="340" y2="70" stroke="#64748b" strokeWidth="2.5" />
            <line x1="162" y1="70" x2="518" y2="70" stroke="#64748b" strokeWidth="2.5" />
            <line x1="162" y1="70" x2="162" y2="85" stroke="#64748b" strokeWidth="2.5" />
            <line x1="518" y1="70" x2="518" y2="85" stroke="#64748b" strokeWidth="2.5" />

            <rect x="35" y="85" width="255" height="36" rx="8" fill="#0284c7" />
            <text x="162" y="108" textAnchor="middle" fill="#fff" fontSize="11" fontWeight="700">
              ÀREA D&apos;OPERACIONS (Executa PAI)
            </text>

            <rect x="385" y="85" width="265" height="36" rx="8" fill="#d97706" />
            <text x="518" y="108" textAnchor="middle" fill="#fff" fontSize="11" fontWeight="700">
              ÀREA DE SUPORT (Planif. + Logística)
            </text>

            {/* Escalafó de recursos */}
            <rect x="25" y="142" width="630" height="58" rx="10" fill="#f8fafc" className="dark:fill-slate-900" stroke="#cbd5e1" />
            <text x="340" y="164" textAnchor="middle" className="fill-slate-800 dark:fill-slate-200 text-[12px] font-bold">
              JERARQUIA DE RECURSOS SISCOM (De menor a major nivell):
            </text>
            <text x="340" y="186" textAnchor="middle" className="fill-red-600 dark:fill-red-400 text-[12px] font-extrabold">
              1. Equip (Binomi/Vehicle) → 2. Maniobra → 3. Grup → 4. Sector → 5. Zona → 6. Àrea Funcional → 7. CI
            </text>
          </svg>
        );

      case 'triage_start':
        return (
          <svg viewBox="0 0 680 220" className="w-full max-w-2xl mx-auto h-auto font-sans">
            {/* Pas 1: Camina? */}
            <rect x="15" y="20" width="135" height="50" rx="8" fill="#e2e8f0" stroke="#475569" strokeWidth="2" />
            <text x="82" y="42" textAnchor="middle" className="fill-slate-900 text-[12px] font-bold">1. CAMINA?</text>
            <text x="82" y="58" textAnchor="middle" className="fill-slate-600 text-[10px] font-semibold">(≤ 1 min / víctima)</text>

            <line x1="82" y1="70" x2="82" y2="135" stroke="#16a34a" strokeWidth="2.5" />
            <rect x="22" y="135" width="120" height="44" rx="8" fill="#16a34a" />
            <text x="82" y="155" textAnchor="middle" fill="#fff" className="text-[12px] font-extrabold">SÍ → VERD</text>
            <text x="82" y="170" textAnchor="middle" fill="#fff" className="text-[10px]">Prioritat 3 (Lleu)</text>

            {/* Pas 2: Respira? */}
            <line x1="150" y1="45" x2="185" y2="45" stroke="#475569" strokeWidth="2.5" />
            <rect x="185" y="20" width="140" height="50" rx="8" fill="#e2e8f0" stroke="#475569" strokeWidth="2" />
            <text x="255" y="42" textAnchor="middle" className="fill-slate-900 text-[12px] font-bold">2. RESPIRA?</text>
            <text x="255" y="58" textAnchor="middle" className="fill-slate-600 text-[10px]">(Obrir via aèria / PLS)</text>

            <line x1="255" y1="70" x2="255" y2="135" stroke="#dc2626" strokeWidth="2.5" />
            <rect x="180" y="135" width="150" height="55" rx="8" fill="#1e293b" />
            <text x="255" y="154" textAnchor="middle" fill="#fff" className="text-[11px] font-extrabold">NO respira → NEGRE</text>
            <text x="255" y="172" textAnchor="middle" fill="#fca5a5" className="text-[10px] font-bold">FR &gt; 30 rpm → VERMELL</text>

            {/* Pas 3: Pols radial */}
            <line x1="325" y1="45" x2="360" y2="45" stroke="#475569" strokeWidth="2.5" />
            <rect x="360" y="20" width="140" height="50" rx="8" fill="#e2e8f0" stroke="#475569" strokeWidth="2" />
            <text x="430" y="42" textAnchor="middle" className="fill-slate-900 text-[12px] font-bold">3. POLS RADIAL?</text>
            <text x="430" y="58" textAnchor="middle" className="fill-slate-600 text-[10px]">(Torniquet si sagnat)</text>

            <line x1="430" y1="70" x2="430" y2="135" stroke="#dc2626" strokeWidth="2.5" />
            <rect x="365" y="135" width="130" height="44" rx="8" fill="#dc2626" />
            <text x="430" y="155" textAnchor="middle" fill="#fff" className="text-[11px] font-extrabold">NO Pols → VERMELL</text>
            <text x="430" y="170" textAnchor="middle" fill="#fff" className="text-[10px]">Prioritat 1 (Immediata)</text>

            {/* Pas 4: Ordres simples */}
            <line x1="500" y1="45" x2="530" y2="45" stroke="#475569" strokeWidth="2.5" />
            <rect x="530" y="20" width="135" height="50" rx="8" fill="#e2e8f0" stroke="#475569" strokeWidth="2" />
            <text x="597" y="42" textAnchor="middle" className="fill-slate-900 text-[12px] font-bold">4. ORDRES?</text>
            <text x="597" y="58" textAnchor="middle" className="fill-slate-600 text-[10px]">(Estat mental)</text>

            <line x1="597" y1="70" x2="597" y2="135" stroke="#eab308" strokeWidth="2.5" />
            <rect x="530" y="135" width="135" height="55" rx="8" fill="#eab308" />
            <text x="597" y="154" textAnchor="middle" className="fill-slate-950 text-[11px] font-extrabold">SÍ obeeix → GROC</text>
            <text x="597" y="172" textAnchor="middle" className="fill-red-900 text-[10px] font-extrabold">NO obeeix → VERMELL</text>
          </svg>
        );

      case 'shoring_insarag':
        return (
          <svg viewBox="0 0 680 220" className="w-full max-w-2xl mx-auto h-auto font-sans">
            {/* 1. Apuntalament Vertical */}
            <rect x="15" y="15" width="225" height="190" rx="10" fill="#f8fafc" className="dark:fill-slate-900" stroke="#cbd5e1" />
            <text x="127" y="36" textAnchor="middle" className="fill-slate-800 dark:fill-slate-200 text-[12px] font-bold">
              1. Apuntalament (≤ 1 m · 1.000 kg)
            </text>
            <rect x="45" y="52" width="165" height="14" fill="#d97706" rx="2" />
            <text x="127" y="63" textAnchor="middle" fill="#fff" className="text-[10px] font-bold">
              1. SOTAPONT (Recull la càrrega)
            </text>
            <rect x="70" y="66" width="12" height="92" fill="#64748b" />
            <rect x="172" y="66" width="12" height="92" fill="#64748b" />
            <text x="127" y="114" textAnchor="middle" className="fill-slate-700 dark:fill-slate-200 text-[11px] font-bold">
              ← ≤ 1 metre →
            </text>
            <text x="127" y="132" textAnchor="middle" className="fill-red-600 dark:fill-red-400 text-[10px] font-bold">
              2. PUNTALS (1 tona/puntal)
            </text>
            <rect x="45" y="158" width="165" height="14" fill="#b45309" rx="2" />
            <text x="127" y="169" textAnchor="middle" fill="#fff" className="text-[10px] font-bold">
              3. JAÇ DE TAULONS (Reparteix)
            </text>
            <text x="127" y="192" textAnchor="middle" className="fill-slate-600 dark:fill-slate-400 text-[10px] font-semibold">
              Tornapuntes inclinats: 45° a 60°
            </text>

            {/* 2. Marcatge INSARAG de Víctimes */}
            <rect x="252" y="15" width="205" height="190" rx="10" fill="#f8fafc" className="dark:fill-slate-900" stroke="#cbd5e1" />
            <text x="354" y="36" textAnchor="middle" className="fill-slate-800 dark:fill-slate-200 text-[12px] font-bold">
              2. Marcatge INSARAG (50 cm)
            </text>
            <text x="354" y="88" textAnchor="middle" className="fill-orange-600 text-[30px] font-extrabold">
              V →
            </text>
            <text x="354" y="118" textAnchor="middle" className="fill-emerald-600 text-[14px] font-extrabold">
              L - 2  (2 Vives)
            </text>
            <text x="354" y="142" textAnchor="middle" className="fill-slate-700 dark:fill-slate-300 text-[14px] font-extrabold">
              D - 1  (1 Morta)
            </text>
            <text x="354" y="174" textAnchor="middle" className="fill-slate-600 dark:fill-slate-400 text-[11px] font-semibold">
              Evacuades totes = Rombe [ C ] (Clear)
            </text>
            <text x="354" y="192" textAnchor="middle" className="fill-red-600 text-[10px] font-bold">
              Vehicles a ≥ 2 × h d'alçada!
            </text>

            {/* 3. Senyals Acústics */}
            <rect x="469" y="15" width="196" height="190" rx="10" fill="#fff1f2" className="dark:fill-slate-900" stroke="#fda4af" strokeWidth="2" />
            <text x="567" y="36" textAnchor="middle" className="fill-rose-700 dark:fill-rose-400 text-[12px] font-bold">
              3. Senyals Acústics d'Alarma
            </text>
            <text x="567" y="74" textAnchor="middle" className="fill-red-600 dark:fill-red-400 text-[12px] font-extrabold">
              🚨 EVACUAR: 3 curts (1s)
            </text>
            <text x="567" y="92" textAnchor="middle" className="fill-slate-600 dark:fill-slate-300 text-[11px] font-bold">
              [ ▄  ▄  ▄ ]
            </text>
            <text x="567" y="122" textAnchor="middle" className="fill-amber-700 dark:fill-amber-400 text-[12px] font-extrabold">
              ✋ ATURAR / SILENCI: 1 llarg (3s)
            </text>
            <text x="567" y="140" textAnchor="middle" className="fill-slate-600 dark:fill-slate-300 text-[11px] font-bold">
              [ ▄▄▄▄ ]
            </text>
            <text x="567" y="170" textAnchor="middle" className="fill-emerald-700 dark:fill-emerald-400 text-[12px] font-extrabold">
              ▶ REPRENDRE: 1 llarg + 1 curt
            </text>
            <text x="567" y="188" textAnchor="middle" className="fill-slate-600 dark:fill-slate-300 text-[11px] font-bold">
              [ ▄▄▄▄  ▄ ]
            </text>
          </svg>
        );

      case 'mountain_search':
        return (
          <svg viewBox="0 0 720 250" className="w-full max-w-3xl mx-auto h-auto font-sans">
            <rect x="12" y="12" width="696" height="226" rx="10" fill="#f8fafc" className="dark:fill-slate-900" stroke="#cbd5e1" />
            <text x="360" y="36" textAnchor="middle" fontSize="12.5" fontWeight="800" className="fill-slate-800 dark:fill-slate-200">
              METODOLOGIES DE RECERCA EN MEDI NATURAL (MAN.SVMN.000) · PROTEGIR SEMPRE L&apos;UPA!
            </text>

            <text x="28" y="64" fontSize="11" fontWeight="800" className="fill-sky-700 dark:fill-sky-300">
              1. Recerca EXTENSIVA: Batuda ràpida per pistes i camins principals.
            </text>
            <text x="44" y="80" fontSize="10.5" fontWeight="600" className="fill-slate-600 dark:fill-slate-300">
              Hipòtesi: víctima EN MOVIMENT · poc personal i alta velocitat.
            </text>

            <text x="28" y="106" fontSize="11" fontWeight="800" className="fill-emerald-700 dark:fill-emerald-400">
              2. Recerca INTENSIVA: a) Línies naturals (vorals/marges, alta efectivitat nocturna)
            </text>
            <text x="44" y="122" fontSize="10.5" fontWeight="600" className="fill-slate-600 dark:fill-slate-300">
              b) Per sectors: escombrat lent i exhaustiu (hipòtesi: víctima ESTÀTICA).
            </text>

            <text x="28" y="148" fontSize="11" fontWeight="800" className="fill-amber-700 dark:fill-amber-400">
              3. Punts Probables (masies, refugis) i 4. Per CONTENCIÓ (ideal per a NENS).
            </text>
            <text x="44" y="164" fontSize="10.5" fontWeight="600" className="fill-slate-600 dark:fill-slate-300">
              Tancar el perímetre exterior primer i anar tancant cap al centre.
            </text>

            <text x="28" y="190" fontSize="11" fontWeight="800" className="fill-red-600 dark:fill-red-400">
              5. Canina (GRCR: Lleida i Vic): RASTREIG vs. VENTEIG.
            </text>
            <text x="44" y="206" fontSize="10.5" fontWeight="600" className="fill-slate-600 dark:fill-slate-300">
              Rastreig: olor al terra des de l&apos;UPA amb mostra | Venteig: olor a l&apos;aire en grans àrees/allaus.
            </text>
          </svg>
        );

      case 'flood_zones':
        return (
          <svg viewBox="0 0 680 215" className="w-full max-w-2xl mx-auto h-auto font-sans">
            {/* Riu i meandre */}
            <rect x="15" y="15" width="320" height="185" rx="10" fill="#f0f9ff" className="dark:fill-slate-900" stroke="#7dd3fc" strokeWidth="2" />
            <text x="175" y="36" textAnchor="middle" className="fill-sky-900 dark:fill-sky-200 text-[12px] font-bold">
              1. Zonatge i Seguretat en Rius / Inundacions
            </text>
            <path d="M 35 105 Q 175 45 315 125" fill="none" stroke="#0284c7" strokeWidth="28" strokeLinecap="round" />
            <text x="175" y="88" textAnchor="middle" fill="#fff" className="text-[11px] font-extrabold">
              ZONA D'AIGUA (Crítica) + ZONA HUMIDA (Marges)
            </text>
            <text x="85" y="150" textAnchor="middle" className="fill-amber-700 dark:fill-amber-400 text-[11px] font-bold">
              👀 Guaita AIGÜES AMUNT
            </text>
            <text x="255" y="150" textAnchor="middle" className="fill-emerald-700 dark:fill-emerald-400 text-[11px] font-bold">
              🛟 Seguretat AIGÜES AVALL
            </text>
            <text x="175" y="182" textAnchor="middle" className="fill-red-600 dark:fill-red-400 text-[11px] font-bold">
              Meandre: Erosió i col·lapse a la CORBA EXTERIOR!
            </text>

            {/* Períodes de retorn i llindars SMC */}
            <rect x="350" y="15" width="315" height="185" rx="10" fill="#f8fafc" className="dark:fill-slate-900" stroke="#cbd5e1" />
            <text x="507" y="36" textAnchor="middle" className="fill-slate-800 dark:fill-slate-200 text-[12px] font-bold">
              2. Període de Retorn (P = 1/T) i Llindars SMC
            </text>
            <text x="368" y="66" className="fill-slate-700 dark:fill-slate-200 text-[11px] font-bold">
              • T10 = 10% anual (Freqüent) · T50 = 2% (Ocasional)
            </text>
            <text x="368" y="88" className="fill-slate-700 dark:fill-slate-200 text-[11px] font-bold">
              • T100 = 1% anual (Urbanisme) · T500 = 0,2% (Excepcional)
            </text>
            <text x="368" y="116" className="fill-sky-700 dark:fill-sky-300 text-[11px] font-bold">
              • Intensitat SMC (30 min): Baix &gt;20 mm | Alt &gt;40 mm
            </text>
            <text x="368" y="138" className="fill-sky-700 dark:fill-sky-300 text-[11px] font-bold">
              • Acumulació SMC (24 h): Baix &gt;100 mm | Alt &gt;200 mm
            </text>
            <text x="368" y="168" className="fill-red-600 dark:fill-red-400 text-[11px] font-extrabold">
              • Límits NO especialistes: Mar ≤ 2,5 m | Riu ≤ Grau 3
            </text>
          </svg>
        );

      case 'legal_pyramid':
        return (
          <svg viewBox="0 0 680 340" className="w-full h-auto" role="img" aria-label="Piràmide normativa i reforma constitucional">
            <rect width="680" height="340" rx="14" fill="#f8fafc" />
            <text x="20" y="28" fontSize="14" fontWeight="700" fill="#0f172a">JERARQUIA NORMATIVA (ART. 9.1 / 9.3 CE) I REFORMA</text>
            {/* Pyramid */}
            <polygon points="190,48 270,104 110,104" fill="#dc2626" />
            <text x="190" y="92" textAnchor="middle" fontSize="12" fontWeight="700" fill="#ffffff">CE 1978</text>
            <polygon points="110,110 270,110 305,165 75,165" fill="#ea580c" />
            <text x="190" y="135" textAnchor="middle" fontSize="11" fontWeight="700" fill="#ffffff">Llei Orgànica (81) · Estatut</text>
            <text x="190" y="152" textAnchor="middle" fontSize="10" fill="#ffedd5">Majoria absoluta Congrés</text>
            <polygon points="75,171 305,171 340,232 40,232" fill="#2563eb" />
            <text x="190" y="197" textAnchor="middle" fontSize="11" fontWeight="700" fill="#ffffff">Llei Ordinària · D. Legislatiu (82) · D. Llei (86)</text>
            <text x="190" y="216" textAnchor="middle" fontSize="10" fill="#dbeafe">Mateix rang de llei (D. Llei: convalidació 30d)</text>
            <polygon points="40,238 340,238 370,295 10,295" fill="#0f766e" />
            <text x="190" y="264" textAnchor="middle" fontSize="11" fontWeight="700" fill="#ffffff">Reglaments (Art. 97 CE): Reial Decret · Ordre</text>
            <text x="190" y="282" textAnchor="middle" fontSize="10" fill="#ccfbf1">Subordinats a la Llei. Circulars (art. 16 L.13/89) NO són reglament</text>

            {/* Right panel: Reform & Derogat vs Anulat */}
            <rect x="392" y="48" width="268" height="122" rx="10" fill="#ffffff" stroke="#cbd5e1" strokeWidth="1.5" />
            <text x="406" y="70" fontSize="12" fontWeight="700" fill="#1e293b">Reforma CE (Títol X)</text>
            <text x="406" y="92" fontSize="11" fontWeight="700" fill="#0369a1">Art. 167 Ordinària:</text>
            <text x="406" y="108" fontSize="10.5" fill="#334155">3/5 cada Cambra · Referèndum si ho demana 1/10 (15d)</text>
            <text x="406" y="130" fontSize="11" fontWeight="700" fill="#b91c1c">Art. 168 Agreujada (Total / Prelim. / 15-29 / Corona):</text>
            <text x="406" y="146" fontSize="10.5" fill="#334155">2/3 → Dissolució → 2/3 noves Corts →</text>
            <text x="406" y="160" fontSize="10.5" fontWeight="700" fill="#b91c1c">Referèndum OBLIGATORI</text>

            <rect x="392" y="182" width="268" height="113" rx="10" fill="#fff7ed" stroke="#fdba74" strokeWidth="1.5" />
            <text x="406" y="204" fontSize="12" fontWeight="700" fill="#9a3412">TRAMPA: Derogat vs Anul·lat</text>
            <text x="406" y="226" fontSize="11" fontWeight="700" fill="#0f172a">DEROGAT (Legislador):</text>
            <text x="406" y="241" fontSize="10.5" fill="#334155">Llei posterior la treu. Efectes cap al futur (ex nunc).</text>
            <text x="406" y="264" fontSize="11" fontWeight="700" fill="#b91c1c">ANUL·LAT (Tribunal Constitucional):</text>
            <text x="406" y="279" fontSize="10.5" fill="#334155">Inconstitucional. Com si mai hagués existit (ex tunc).</text>
            <text x="340" y="324" textAnchor="middle" fontSize="11" fill="#475569">EAC (LO 6/2006): art. 132.1 competència EXCLUSIVA en protecció civil i prevenció/extinció d'incendis</text>
          </svg>
        );
      case 'public_service_map':
        return (
          <svg viewBox="0 0 680 320" className="w-full h-auto" role="img" aria-label="Comparativa Text Únic 1/1997 vs EBEP 5/2015">
            <rect width="680" height="320" rx="14" fill="#f8fafc" />
            <text x="20" y="28" fontSize="14" fontWeight="700" fill="#0f172a">RADAR DE DIVERGÈNCIES: TEXT ÚNIC (DL 1/1997) vs EBEP (RDL 5/2015)</text>
            {/* Headers */}
            <rect x="20" y="45" width="190" height="32" rx="6" fill="#1e293b" />
            <text x="115" y="66" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="#ffffff">CONCEPTE CLAU</text>
            <rect x="218" y="45" width="215" height="32" rx="6" fill="#0284c7" />
            <text x="325" y="66" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="#ffffff">TEXT ÚNIC (Catalunya 1/1997)</text>
            <rect x="441" y="45" width="219" height="32" rx="6" fill="#7c3aed" />
            <text x="550" y="66" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="#ffffff">EBEP (Estatal 5/2015)</text>

            {/* Rows */}
            {[
              ['Edat mínima accés', '18 anys (art. 45)', '16 anys (art. 56)'],
              ['Reserva discapacitat', 'FINS AL 5% (màxim)', 'NO INFERIOR AL 7% (mínim)'],
              ['Retribucions bàsiques', '3: Sou, triennis i pagues extres', '2: Només sou i triennis'],
              ['Vacances anuals', '1 mes (art. 94)', '22 dies hàbils (art. 50)'],
              ['Situacions admin.', '8 situacions (+forçosa/incent./exp.)', '5 situacions bàsiques'],
              ['Prescripció faltes', 'Molt greus 6a · Greus 2a · Lleus 2m', 'Molt greus 3a · Greus 2a · Lleus 6m']
            ].map((row, i) => {
              const y = 84 + i * 36;
              return (
                <g key={row[0]}>
                  <rect x="20" y={y} width="190" height="30" rx="5" fill="#e2e8f0" />
                  <text x="30" y={y + 19} fontSize="11" fontWeight="700" fill="#0f172a">{row[0]}</text>
                  <rect x="218" y={y} width="215" height="30" rx="5" fill="#e0f2fe" />
                  <text x="228" y={y + 19} fontSize="11" fontWeight="600" fill="#0369a1">{row[1]}</text>
                  <rect x="441" y={y} width="219" height="30" rx="5" fill="#ede9fe" />
                  <text x="451" y={y + 19} fontSize="11" fontWeight="600" fill="#5b21b6">{row[2]}</text>
                </g>
              );
            })}
            <text x="340" y="308" textAnchor="middle" fontSize="11" fontWeight="600" fill="#475569">Truc prescripció: Text Únic 6a-2a-2m (baixa) · EBEP 3a-2a-6m (pugen les lleus!)</text>
          </svg>
        );
      case 'prl_hierarchy':
        return (
          <svg viewBox="0 0 680 320" className="w-full h-auto" role="img" aria-label="Jerarquia de prevenció Llei 31/1995 i categories EPI">
            <rect width="680" height="320" rx="14" fill="#f8fafc" />
            <text x="20" y="28" fontSize="14" fontWeight="700" fill="#0f172a">ESCALA D'ACCIÓ PREVENTIVA (ART. 15 LPRL) I CATEGORIES EPI</text>
            {/* Left steps */}
            {[
              { n: '1', t: 'EVITAR el risc (15.a)', c: '#15803d', bg: '#dcfce7' },
              { n: '2', t: 'AVALUAR els inevitables (15.b)', c: '#0369a1', bg: '#e0f2fe' },
              { n: '3', t: 'COMBATRE a l\'ORIGEN (15.c)', c: '#0284c7', bg: '#e0f2fe' },
              { n: '4', t: 'PROTECCIÓ COL·LECTIVA primer (15.h)', c: '#d97706', bg: '#fef3c7' },
              { n: '5', t: 'EPI = ÚLTIMA BARRERA (art. 17.2)', c: '#b91c1c', bg: '#fee2e2' }
            ].map((s, idx) => {
              const y = 48 + idx * 46;
              return (
                <g key={s.n}>
                  <rect x="20" y={y} width="320" height="38" rx="8" fill={s.bg} stroke={s.c} strokeWidth="1.5" />
                  <circle cx="42" cy={y + 19} r="12" fill={s.c} />
                  <text x="42" y={y + 23} textAnchor="middle" fontSize="11" fontWeight="700" fill="#ffffff">{s.n}</text>
                  <text x="64" y={y + 23} fontSize="12" fontWeight="700" fill="#0f172a">{s.t}</text>
                </g>
              );
            })}
            {/* Right: EPI Categories (UE 2016/425) */}
            <rect x="360" y="48" width="300" height="222" rx="10" fill="#ffffff" stroke="#cbd5e1" strokeWidth="1.5" />
            <text x="376" y="72" fontSize="12.5" fontWeight="700" fill="#0f172a">Reglament (UE) 2016/425: Classifica el RISC</text>
            <rect x="376" y="86" width="268" height="46" rx="7" fill="#ecfdf5" stroke="#10b981" />
            <text x="388" y="105" fontSize="11.5" fontWeight="700" fill="#065f46">CAT. I — Riscos mínims (5 supòsits)</text>
            <text x="388" y="122" fontSize="10.5" fill="#047857">T ≤ 50 °C · Sol, jardineria, productes suaus</text>

            <rect x="376" y="142" width="268" height="40" rx="7" fill="#eff6ff" stroke="#3b82f6" />
            <text x="388" y="160" fontSize="11.5" fontWeight="700" fill="#1e40af">CAT. II — Riscos mitjans</text>
            <text x="388" y="175" fontSize="10.5" fill="#1d4ed8">Tot el que NO és ni Cat. I ni Cat. III</text>

            <rect x="376" y="192" width="268" height="64" rx="7" fill="#fef2f2" stroke="#ef4444" />
            <text x="388" y="211" fontSize="11.5" fontWeight="700" fill="#991b1b">CAT. III — Mort / Danys irreversibles (13)</text>
            <text x="388" y="227" fontSize="10" fill="#b91c1c">ERA (manca O₂), T ≥ 100 °C, -50 °C, altura, electricitat,</text>
            <text x="388" y="242" fontSize="10.5" fontWeight="700" fill="#7f1d1d">ofegament, serra → Marcatge CE + 4 xifres</text>

            <text x="340" y="302" textAnchor="middle" fontSize="11" fontWeight="600" fill="#475569">Art. 3.2 LPRL i 2.2.b RD 773/97 exclouen situacions de catàstrofe/socors, però l'art. 17.2 obliga igualment</text>
          </svg>
        );
      case 'interior_organigram':
        return (
          <svg viewBox="0 0 680 340" className="w-full h-auto" role="img" aria-label="Organigrama DGPEIS Decret 12/2023 consolidat 16/2026 i Nivells Comandament">
            <rect width="680" height="340" rx="14" fill="#f8fafc" />
            <text x="20" y="26" fontSize="13.5" fontWeight="700" fill="#0f172a">ORGANIGRAMA DGPEIS (DECRET 12/2023 + 16/2026) I COMANDAMENT (276/2016)</text>
            {/* Top box */}
            <rect x="190" y="38" width="300" height="36" rx="8" fill="#1e293b" />
            <text x="340" y="55" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="#ffffff">DGPEIS (Direcció General)</text>
            <text x="340" y="68" textAnchor="middle" fontSize="9.5" fill="#cbd5e1">5 Subdireccions + 1 Àrea Comunicació i Premsa (directa DG)</text>
            {/* Connectors */}
            <line x1="340" y1="74" x2="340" y2="90" stroke="#64748b" strokeWidth="2" />
            <line x1="85" y1="90" x2="595" y2="90" stroke="#64748b" strokeWidth="2" />
            {[85, 212, 340, 467, 595].map((x) => (
              <line key={x} x1={x} y1="90" x2={x} y2="104" stroke="#64748b" strokeWidth="2" />
            ))}
            {/* 5 SG boxes */}
            <rect x="20" y="104" width="130" height="58" rx="6" fill="#dc2626" />
            <text x="85" y="122" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="#ffffff">SG Operativa</text>
            <text x="85" y="136" textAnchor="middle" fontSize="9" fill="#fee2e2">Cap de Bombers</text>
            <text x="85" y="149" textAnchor="middle" fontSize="9" fill="#fee2e2">4 Divisions + 8 Regions</text>

            <rect x="156" y="104" width="112" height="58" rx="6" fill="#0284c7" />
            <text x="212" y="122" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="#ffffff">SG Tècnica</text>
            <text x="212" y="138" textAnchor="middle" fontSize="9" fill="#e0f2fe">5 Àrees (Equipam.,</text>
            <text x="212" y="150" textAnchor="middle" fontSize="9" fill="#e0f2fe">Tec., Mob., Inf., Prev.)</text>

            <rect x="274" y="104" width="132" height="58" rx="6" fill="#475569" />
            <text x="340" y="122" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="#ffffff">SG Contractació</text>
            <text x="340" y="138" textAnchor="middle" fontSize="9" fill="#f1f5f9">i Pressupost</text>

            <rect x="412" y="104" width="110" height="58" rx="6" fill="#475569" />
            <text x="467" y="122" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="#ffffff">SG Persones</text>
            <text x="467" y="138" textAnchor="middle" fontSize="9" fill="#f1f5f9">i Organització</text>

            <rect x="528" y="104" width="132" height="58" rx="6" fill="#7c3aed" />
            <text x="594" y="122" textAnchor="middle" fontSize="10" fontWeight="700" fill="#ffffff">SG Assumptes Jurídics</text>
            <text x="594" y="138" textAnchor="middle" fontSize="9" fill="#ede9fe">i Institucionals</text>
            <text x="594" y="150" textAnchor="middle" fontSize="8.5" fontWeight="700" fill="#fef08a">(NOVA 2026)</text>

            {/* Territory strip */}
            <rect x="20" y="176" width="315" height="118" rx="8" fill="#ffffff" stroke="#cbd5e1" strokeWidth="1.5" />
            <text x="34" y="196" fontSize="11.5" fontWeight="700" fill="#991b1b">XIFRES TERRITORIALS CLAU (2026)</text>
            <text x="34" y="216" fontSize="10.5" fill="#1e293b">• 8 Regions d'Emergències (incl. Pirineus)</text>
            <text x="34" y="234" fontSize="10.5" fill="#1e293b">• 19 Unitats Territorials (3 Metro N/S/Gi · 2 resta)</text>
            <text x="34" y="252" fontSize="10.5" fill="#1e293b">• 6 Sales Territorials (Ebre→Tgn · Pirineus→Lleida)</text>
            <text x="34" y="270" fontSize="10.5" fill="#1e293b">• 7 Unitats Prevenció (Ebre SÍ · Pirineus→Lleida)</text>
            <text x="34" y="286" fontSize="9.5" fontWeight="700" fill="#b91c1c">Àrea Tècnica: Riscos Tec., Col·lapses, Inc. Estruct. (NO Mobilitat!)</text>

            {/* 5 Command levels */}
            <rect x="348" y="176" width="312" height="118" rx="8" fill="#fff7ed" stroke="#fdba74" strokeWidth="1.5" />
            <text x="362" y="196" fontSize="11.5" fontWeight="700" fill="#9a3412">5 NIVELLS DE COMANDAMENT (D. 276/2016)</text>
            <text x="362" y="215" fontSize="10.5" fill="#1e293b">Nivell 1: Cap de sortida (NO cal habilitació)</text>
            <text x="362" y="232" fontSize="10.5" fill="#1e293b">Nivell 2: Sotscap territorial (només immediata)</text>
            <text x="362" y="249" fontSize="10.5" fill="#1e293b">Nivell 3: Cap territorial (PAGI + brífings)</text>
            <text x="362" y="266" fontSize="10.5" fill="#1e293b">Nivell 4: Cap operatiu (Inspector habilitat)</text>
            <text x="362" y="283" fontSize="10.5" fontWeight="700" fill="#b91c1c">Nivell 5: Subdirector General Operatiu</text>

            <text x="340" y="322" textAnchor="middle" fontSize="10.5" fill="#475569">4 nivells estructurals: 1. Divisió/Regió (estratègica) → 2. Àrea (tàctica) → 3. Unitat (operativa) → 4. Grup/Parc (execució)</text>
          </svg>
        );
      case 'dgpeis_2026_table':
        return (
          <div className="w-full overflow-x-auto">
            <div className="min-w-[880px] rounded-xl overflow-hidden border border-slate-300 dark:border-slate-700 text-[10.5px] leading-snug text-slate-900">
              {/* Capçalera DGPEIS 2026 */}
              <div className="bg-purple-200 dark:bg-purple-900/70 dark:text-white text-center py-2 px-3 border-b border-slate-300 dark:border-slate-700">
                <div className="text-sm font-extrabold tracking-wide">DGPEIS · 2026</div>
              </div>
              {/* Àrea de Comunicació i Premsa */}
              <div className="bg-slate-200 dark:bg-slate-800 dark:text-slate-100 text-center py-1 px-3 font-extrabold uppercase tracking-wide border-b border-slate-300 dark:border-slate-700">
                ÀREA DE COMUNICACIÓ I PREMSA (directa DG · laboral)
              </div>

              {/* 5 Subdireccions Generals */}
              <div className="grid grid-cols-12 border-b border-slate-300 dark:border-slate-700 font-extrabold text-center text-white">
                <div className="col-span-5 bg-sky-600 py-2 px-2 border-r border-white/40 flex items-center justify-center">
                  SUBDIRECCIÓ GENERAL OPERATIVA
                </div>
                <div className="col-span-3 bg-rose-500 py-2 px-2 border-r border-white/40 flex items-center justify-center">
                  SUBDIRECCIÓ GENERAL TÈCNICA
                </div>
                <div className="col-span-2 bg-amber-400 text-slate-950 py-2 px-2 border-r border-white/40 flex items-center justify-center">
                  SG DE CONTRACTACIÓ I PRESSUPOSTOS
                </div>
                <div className="col-span-1 bg-emerald-600 py-2 px-1 border-r border-white/40 flex items-center justify-center text-[9.5px]">
                  SG PERSONES I ORG.
                </div>
                <div className="col-span-1 bg-slate-300 text-slate-900 py-2 px-1 flex items-center justify-center text-[9.5px]">
                  SG ASS. JURÍDICS
                </div>
              </div>

              {/* Cos principal per columnes amb codi de colors */}
              <div className="grid grid-cols-12 bg-white dark:bg-slate-900">
                {/* Columna 1: SG OPERATIVA (5/12) */}
                <div className="col-span-5 border-r border-slate-300 dark:border-slate-700 divide-y divide-slate-300 dark:divide-slate-700 bg-sky-50/70 dark:bg-sky-950/30 dark:text-slate-100">
                  {/* Divisió Planificació i Gestió */}
                  <div className="grid grid-cols-3">
                    <div className="p-2 font-extrabold border-r border-slate-300 dark:border-slate-700 bg-sky-100/80 dark:bg-sky-900/40 flex items-center justify-center text-center">
                      DIVISIÓ PLANIFICACIÓ I GESTIÓ
                    </div>
                    <div className="col-span-2 divide-y divide-slate-200 dark:divide-slate-700">
                      <div className="grid grid-cols-2">
                        <div className="p-1.5 font-bold border-r border-slate-200 dark:border-slate-700 flex items-center justify-center text-center">ÀREA PLANIFICACIÓ DE RECURSOS</div>
                        <div className="p-1.5 space-y-1 bg-emerald-50/60 dark:bg-emerald-950/20">
                          <div>• Unitat Planificació i Gestió de Personal</div>
                          <div>• Unitat Planificació i Gestió Vehicles i Materials</div>
                        </div>
                      </div>
                      <div className="p-1.5 font-bold text-center">ÀREA BOMBERS VOLUNTARIS</div>
                      <div className="p-1.5 font-bold text-center">ÀREA DE LOGÍSTICA <span className="text-red-600 dark:text-red-400">(2026)</span></div>
                    </div>
                  </div>

                  {/* Divisió Emergències Climàtiques i GOE */}
                  <div className="grid grid-cols-3">
                    <div className="p-2 font-extrabold border-r border-slate-300 dark:border-slate-700 bg-sky-100/80 dark:bg-sky-900/40 flex items-center justify-center text-center">
                      DIVISIÓ D&apos;EMERGÈNCIES CLIMÀTIQUES I GOE
                    </div>
                    <div className="col-span-2 divide-y divide-slate-200 dark:divide-slate-700">
                      <div className="p-1.5 font-bold text-center">ÀREA DE GESTIÓ DE GOE</div>
                      <div className="p-1.5 font-bold text-center">ÀREA D&apos;EMERGÈNCIES METEOROLÒGIQUES I CLIMÀTIQUES</div>
                      <div className="p-1.5 font-bold text-center">ÀREA GRAF</div>
                      <div className="grid grid-cols-2">
                        <div className="p-1.5 font-bold border-r border-slate-200 dark:border-slate-700 flex items-center justify-center text-center">ÀREA GRAE / GEA</div>
                        <div className="p-1.5 space-y-1 bg-emerald-50/60 dark:bg-emerald-950/20">
                          <div>• Unitat Recerques i Rescats de Muntanya</div>
                          <div>• Unitat Aquàtica i Incidents Marítims</div>
                        </div>
                      </div>
                      <div className="p-1.5 font-bold text-center">UNITAT GEM (laboral)</div>
                    </div>
                  </div>

                  {/* Regions d'Emergències */}
                  <div className="grid grid-cols-3">
                    <div className="p-2 font-extrabold border-r border-slate-300 dark:border-slate-700 bg-sky-100/80 dark:bg-sky-900/40 flex items-center justify-center text-center">
                      REGIONS D&apos;EMERGÈNCIES (8 RE)
                    </div>
                    <div className="col-span-2 divide-y divide-slate-200 dark:divide-slate-700">
                      <div className="grid grid-cols-2">
                        <div className="p-1.5 font-bold border-r border-slate-200 dark:border-slate-700 flex items-center justify-center text-center">ÀREA D&apos;OPERACIONS (1 × RE)</div>
                        <div className="p-1.5 space-y-1 bg-emerald-50/60 dark:bg-emerald-950/20">
                          <div>• Unitats Territorials (19): 2×Cent, Tarr, Llei, Pir, Ebr; 3×Ma, Ms, Gir</div>
                          <div>• Sala Territorial (6): Ebre→Tarr · Pir→Lleida</div>
                          <div>• Parcs de Bombers</div>
                        </div>
                      </div>
                      <div className="p-1.5 font-bold text-center">ÀREA DE GESTIÓ</div>
                    </div>
                  </div>

                  {/* Divisió d'Operacions */}
                  <div className="grid grid-cols-3">
                    <div className="p-2 font-extrabold border-r border-slate-300 dark:border-slate-700 bg-sky-100/80 dark:bg-sky-900/40 flex items-center justify-center text-center">
                      DIVISIÓ D&apos;OPERACIONS
                    </div>
                    <div className="col-span-2 divide-y divide-slate-200 dark:divide-slate-700">
                      <div className="grid grid-cols-2">
                        <div className="p-1.5 font-bold border-r border-slate-200 dark:border-slate-700 flex items-center justify-center text-center">ÀREA INNOVACIÓ I DESENVOLUP. OPERATIU</div>
                        <div className="p-1.5 space-y-1 bg-emerald-50/60 dark:bg-emerald-950/20">
                          <div>• Unitat Desenvolupament Operatiu</div>
                          <div>• Unitat Relacions i Desplegaments Exteriors</div>
                        </div>
                      </div>
                      <div className="p-1.5 font-bold text-center">UNITAT DE PREVENCIÓ OPERATIVA</div>
                      <div className="grid grid-cols-2">
                        <div className="p-1.5 font-bold border-r border-slate-200 dark:border-slate-700 flex items-center justify-center text-center">ÀREA TÈCNICA D&apos;EMERGÈNCIES</div>
                        <div className="p-1.5 space-y-1 bg-emerald-50/60 dark:bg-emerald-950/20">
                          <div>• Unitat Riscos Tecnològics</div>
                          <div>• Unitat Col·lapses Estructurals</div>
                          <div>• Unitat Incendis Estructurals</div>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Divisió de Coordinació d'Emergències */}
                  <div className="grid grid-cols-3">
                    <div className="p-2 font-extrabold border-r border-slate-300 dark:border-slate-700 bg-sky-100/80 dark:bg-sky-900/40 flex items-center justify-center text-center">
                      DIVISIÓ DE COORDINACIÓ D&apos;EMERGÈNCIES
                    </div>
                    <div className="col-span-2 divide-y divide-slate-200 dark:divide-slate-700">
                      <div className="p-1.5 font-bold text-center">ÀREA DE MITJANS AERIS</div>
                      <div className="p-1.5 font-bold text-center">ÀREA DE SALA CENTRAL DE COORDINACIÓ</div>
                      <div className="p-1.5 font-bold text-center">UNITAT DE SUPORT OPERATIU (USO)</div>
                    </div>
                  </div>
                </div>

                {/* Columna 2: SG TÈCNICA (3/12) */}
                <div className="col-span-3 border-r border-slate-300 dark:border-slate-700 divide-y divide-slate-300 dark:divide-slate-700 bg-rose-50/70 dark:bg-rose-950/25 dark:text-slate-100">
                  <div className="grid grid-cols-2">
                    <div className="p-2 font-extrabold border-r border-slate-200 dark:border-slate-700 bg-rose-100/80 dark:bg-rose-900/40 flex items-center justify-center text-center">
                      ÀREA D&apos;EQUIPAMENTS OPERATIUS
                    </div>
                    <div className="p-2 space-y-1 flex flex-col justify-center">
                      <div>• Unitat d&apos;Equips i Materials Operatius</div>
                      <div>• Unitat de Vestuari</div>
                    </div>
                  </div>
                  <div className="p-3 font-extrabold bg-rose-100/60 dark:bg-rose-900/30 text-center">ÀREA DE TECNOLOGIA</div>
                  <div className="p-3 font-extrabold bg-rose-100/60 dark:bg-rose-900/30 text-center">ÀREA DE MOBILITAT OPERATIVA</div>
                  <div className="p-3 font-extrabold bg-rose-100/60 dark:bg-rose-900/30 text-center">ÀREA D&apos;INFRAESTRUCTURES I SOSTENIBILITAT</div>
                  <div className="grid grid-cols-2">
                    <div className="p-2 font-extrabold border-r border-slate-200 dark:border-slate-700 bg-rose-100/80 dark:bg-rose-900/40 flex items-center justify-center text-center">
                      ÀREA DE PREVENCIÓ I INVESTIGACIÓ D&apos;INCENDIS
                    </div>
                    <div className="p-2 space-y-1 flex flex-col justify-center">
                      <div>• Unitat de Prevenció Tècnica</div>
                      <div>• Unitats territorials de prevenció (7: Pirineus→Lleida)</div>
                    </div>
                  </div>
                </div>

                {/* Columna 3: SG CONTRACTACIÓ I PRESSUPOSTOS (2/12) */}
                <div className="col-span-2 border-r border-slate-300 dark:border-slate-700 divide-y divide-slate-300 dark:divide-slate-700 bg-amber-50/80 dark:bg-amber-950/25 dark:text-slate-100 flex flex-col">
                  <div className="flex-1 p-3 font-extrabold flex items-center justify-center text-center">
                    SERVEI DE CONTRACTACIÓ I PATRIMONI
                  </div>
                  <div className="flex-1 p-3 font-extrabold flex items-center justify-center text-center">
                    SERVEI DE GESTIÓ ECONÒMICA I PRESSUPOSTÀRIA
                  </div>
                </div>

                {/* Columna 4: SG PERSONES I ORGANITZACIÓ (1/12) */}
                <div className="col-span-1 border-r border-slate-300 dark:border-slate-700 divide-y divide-slate-300 dark:divide-slate-700 bg-emerald-50/80 dark:bg-emerald-950/25 dark:text-slate-100 flex flex-col text-[9.5px]">
                  <div className="flex-1 p-1.5 font-bold flex items-center justify-center text-center">SERVEI DE CONVOCATÒRIES</div>
                  <div className="flex-1 p-1.5 font-bold flex items-center justify-center text-center">SERVEI PERSONES, CURA I TALENT</div>
                  <div className="flex-1 p-1.5 font-bold flex items-center justify-center text-center">SERVEI ADMIN. REGIONS (1×RE)</div>
                  <div className="flex-1 p-1.5 font-bold flex items-center justify-center text-center">SERVEI ADMIN. CENTRAL</div>
                  <div className="flex-1 p-1.5 font-bold flex items-center justify-center text-center">SERVEI ORGANITZACIÓ I DADES</div>
                </div>

                {/* Columna 5: SG ASSUMPTES JURÍDICS (1/12) */}
                <div className="col-span-1 bg-slate-100/80 dark:bg-slate-800/60 dark:text-slate-200 flex items-center justify-center p-2 text-center font-bold text-[9.5px]">
                  Nova 2026 (sense serveis propis)
                </div>
              </div>
            </div>
          </div>
        );
      case 't7_guardia_comandament_flow':
        return (
          <div className="space-y-3 text-xs">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              {/* Esquerra: 3 Centres de Coordinació */}
              <div className="rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900/70 p-3.5 space-y-2.5">
                <div className="font-extrabold text-slate-900 dark:text-white uppercase tracking-wide text-[11px] flex items-center justify-between">
                  <span>3 Centres de Coordinació (art. 12)</span>
                  <span className="px-2 py-0.5 rounded-full bg-slate-200 dark:bg-slate-800 text-[10px]">Espais físics</span>
                </div>
                <div className="rounded-lg border-l-4 border-red-600 bg-white dark:bg-slate-800 p-2.5 shadow-2xs">
                  <div className="font-extrabold text-red-700 dark:text-red-400">1. SCB · Sala Central de Bombers</div>
                  <div className="text-[11px] text-slate-600 dark:text-slate-300 mt-0.5">Cap coord.: <strong>Inspector habilitat</strong> · <strong>17 funcions</strong> · Activa el CCB i supervisa la TRI.</div>
                </div>
                <div className="rounded-lg border-l-4 border-amber-500 bg-white dark:bg-slate-800 p-2.5 shadow-2xs">
                  <div className="font-extrabold text-amber-700 dark:text-amber-400">2. SCT · Sala de Control Territorial</div>
                  <div className="text-[11px] text-slate-600 dark:text-slate-300 mt-0.5">Cap coord.: <strong>Inspector o Sotsinspector habilitat</strong> · <strong>Determina el nivell (art. 22)</strong>. Depèn operativament de Sala i funcionalment de Divisió.</div>
                </div>
                <div className="rounded-lg border-l-4 border-sky-600 bg-white dark:bg-slate-800 p-2.5 shadow-2xs">
                  <div className="font-extrabold text-sky-700 dark:text-sky-400">3. Parcs de Bombers (SÍ són centres!)</div>
                  <div className="text-[11px] text-slate-600 dark:text-slate-300 mt-0.5">Cap de torn: <strong>Sergent &gt; Caporal &gt; Bomber 1a</strong> (prelació/antiguitat) · <strong>8 funcions</strong> al parc.</div>
                </div>
              </div>

              {/* Dreta: Escala dels 5 Nivells de Comandament */}
              <div className="rounded-xl border border-orange-200 dark:border-orange-900/60 bg-orange-50/50 dark:bg-orange-950/20 p-3.5 space-y-2">
                <div className="font-extrabold text-orange-900 dark:text-orange-200 uppercase tracking-wide text-[11px] flex items-center justify-between">
                  <span>5 Nivells de Comandament (art. 21)</span>
                  <span className="px-2 py-0.5 rounded-full bg-orange-200/80 dark:bg-orange-900 text-[10px]">Circular DG</span>
                </div>
                <div className="space-y-1.5 text-[11px]">
                  <div className="flex items-center justify-between gap-2 rounded-lg bg-red-700 text-white px-2.5 py-1.5 font-bold">
                    <span>Nivell 5 · SG Operatiu (Cap de Bombers)</span>
                    <span className="text-[10px] bg-white/20 px-1.5 py-0.5 rounded">Localització · Insp.</span>
                  </div>
                  <div className="flex items-center justify-between gap-2 rounded-lg bg-red-600 text-white px-2.5 py-1.5 font-bold">
                    <span>Nivell 4 · Cap Operatiu (9 funcions)</span>
                    <span className="text-[10px] bg-white/20 px-1.5 py-0.5 rounded">Habil. SÍ · PAGI+Brífing</span>
                  </div>
                  <div className="flex items-center justify-between gap-2 rounded-lg bg-orange-500 text-white px-2.5 py-1.5 font-bold">
                    <span>Nivell 3 · Cap Territorial (11 funcions)</span>
                    <span className="text-[10px] bg-white/20 px-1.5 py-0.5 rounded">Habil. SÍ · PAGI+Brífing</span>
                  </div>
                  <div className="flex items-center justify-between gap-2 rounded-lg bg-amber-400 text-slate-950 px-2.5 py-1.5 font-bold">
                    <span>Nivell 2 · Sotscap Territorial (9 funcions)</span>
                    <span className="text-[10px] bg-black/10 px-1.5 py-0.5 rounded">Habil. SÍ · Només immediata</span>
                  </div>
                  <div className="flex items-center justify-between gap-2 rounded-lg bg-emerald-600 text-white px-2.5 py-1.5 font-bold">
                    <span>Nivell 1 · Cap de Sortida (7 funcions)</span>
                    <span className="text-[10px] bg-white/20 px-1.5 py-0.5 rounded">NO cal habilitació</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Flux inferior: Cadena de dades */}
            <div className="rounded-xl border border-blue-200 dark:border-blue-900/60 bg-blue-50/70 dark:bg-blue-950/25 p-3 flex flex-wrap items-center justify-center gap-2 text-[11px] font-bold text-blue-950 dark:text-blue-200">
              <span className="uppercase tracking-wider text-blue-700 dark:text-blue-300 mr-1">Flux de dades:</span>
              <span className="px-2.5 py-1 rounded-lg bg-white dark:bg-slate-800 border border-blue-200 dark:border-blue-800">1. Cap de sortida recull</span>
              <span>→</span>
              <span className="px-2.5 py-1 rounded-lg bg-white dark:bg-slate-800 border border-blue-200 dark:border-blue-800">2. Sotscap en garanteix la recollida</span>
              <span>→</span>
              <span className="px-2.5 py-1 rounded-lg bg-white dark:bg-slate-800 border border-blue-200 dark:border-blue-800">3. Cap territorial les supervisa</span>
            </div>
          </div>
        );
      case 't7_territori_mapa_esquema':
        return (
          <div className="space-y-3 text-xs">
            {/* Piràmide dels 4 nivells estructurals */}
            <div className="rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900/70 p-3">
              <div className="font-extrabold text-[11px] uppercase tracking-wide text-slate-700 dark:text-slate-300 mb-2 text-center">
                4 Nivells Estructurals del Cos de Bombers
              </div>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 text-center">
                <div className="rounded-lg bg-red-600 text-white p-2">
                  <div className="font-extrabold">1. Divisió / Regió</div>
                  <div className="text-[10px] opacity-90">Funció Estratègica</div>
                </div>
                <div className="rounded-lg bg-orange-500 text-white p-2">
                  <div className="font-extrabold">2. Àrea (Cent./Reg.)</div>
                  <div className="text-[10px] opacity-90">Funció Tàctica</div>
                </div>
                <div className="rounded-lg bg-amber-400 text-slate-950 p-2">
                  <div className="font-extrabold">3. Unitat (Cent./Reg.)</div>
                  <div className="text-[10px] font-semibold">Funció Operativa</div>
                </div>
                <div className="rounded-lg bg-emerald-600 text-white p-2">
                  <div className="font-extrabold">4. Grup / Parc</div>
                  <div className="text-[10px] opacity-90">Funció d&apos;Execució</div>
                </div>
              </div>
            </div>

            {/* Mapa de les 8 Regions + Sales + Prevenció */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
              {[
                { name: 'Metro Nord', ut: '3 UT', sala: 'Sala pròpia', prev: 'Prevenció pròpia', badge: 'bg-sky-600' },
                { name: 'Metro Sud', ut: '3 UT', sala: 'Sala pròpia', prev: 'Prevenció pròpia', badge: 'bg-sky-600' },
                { name: 'Girona', ut: '3 UT', sala: 'Sala pròpia', prev: 'Prevenció pròpia', badge: 'bg-sky-600' },
                { name: 'Cat. Central', ut: '2 UT', sala: 'Sala pròpia', prev: 'Prevenció pròpia', badge: 'bg-slate-700' },
                { name: 'Tarragona', ut: '2 UT', sala: 'Sala (+ Ebre)', prev: 'Prevenció pròpia', badge: 'bg-slate-700' },
                { name: 'Lleida', ut: '2 UT', sala: 'Sala (+ Pirineus)', prev: 'Prevenció (+ Pir.)', badge: 'bg-slate-700' },
                { name: 'Terres de l’Ebre', ut: '2 UT', sala: '→ Sala Tarragona', prev: 'Sí té Prevenció!', badge: 'bg-amber-600' },
                { name: 'Pirineus (2026)', ut: '2 UT', sala: '→ Sala Lleida', prev: '→ Prevenció Lleida', badge: 'bg-purple-600' }
              ].map((reg) => (
                <div key={reg.name} className="rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 p-2.5 space-y-1">
                  <div className="flex items-center justify-between gap-1">
                    <span className="font-extrabold text-slate-900 dark:text-white text-[11px]">{reg.name}</span>
                    <span className={`text-[10px] font-extrabold text-white px-1.5 py-0.5 rounded ${reg.badge}`}>{reg.ut}</span>
                  </div>
                  <div className="text-[10px] text-slate-600 dark:text-slate-300">• {reg.sala}</div>
                  <div className="text-[10px] text-slate-600 dark:text-slate-300">• {reg.prev}</div>
                </div>
              ))}
            </div>

            <div className="rounded-xl border border-rose-200 dark:border-rose-900/60 bg-rose-50/70 dark:bg-rose-950/25 p-2.5 text-[11px] text-rose-900 dark:text-rose-200 font-semibold text-center">
              Clau d&apos;examen: Els <strong>Parcs de Bombers</strong> pengen de l&apos;<strong>Àrea d&apos;Operacions</strong> de la Regió, però les <strong>19 Unitats Territorials</strong> s&apos;encarreguen d&apos;inspeccionar-los!
            </div>
          </div>
        );
      case 't7_interior_funcions_esquema':
        return (
          <div className="space-y-3 text-xs">
            {/* Nivell 1: Departament d'Interior */}
            <div className="rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-900 text-white p-3 text-center space-y-1.5">
              <div className="font-extrabold text-sm">DEPARTAMENT D&apos;INTERIOR I SEGURETAT PÚBLICA</div>
              <div className="text-[11px] text-slate-300">
                <strong>7 Òrgans</strong> (Secretaria General + 6 Direccions Generals, inclosa la <strong>DGPEIS</strong>) &nbsp;|&nbsp; <strong>3 Organismes Adscrits</strong>: SCT Trànsit · ISPC · CAT112
              </div>
            </div>

            {/* Nivell 2: DGPEIS + Àrea Comunicació */}
            <div className="rounded-xl border border-purple-300 dark:border-purple-800 bg-purple-50 dark:bg-purple-950/30 p-2.5 text-center">
              <div className="font-extrabold text-purple-950 dark:text-purple-200">DGPEIS · Direcció General de Prevenció, Extinció d&apos;Incendis i Salvaments</div>
              <div className="text-[11px] text-purple-800 dark:text-purple-300 mt-0.5">
                Directe del DG: <strong>Àrea de Comunicació i Premsa</strong> (única àrea que penja directe del DG · vinculació laboral)
              </div>
            </div>

            {/* Nivell 3: Les 5 Subdireccions i les seves funcions */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-2">
              {[
                {
                  title: '1. SG Operativa',
                  sub: 'Cap de Bombers (Insp. en Cap)',
                  color: 'border-sky-500 bg-sky-50/70 dark:bg-sky-950/30',
                  headColor: 'text-sky-800 dark:text-sky-300',
                  items: ['4 Divisions centrals', '8 Regions d’Emergències', 'Direcció operativa de guàrdies i emergències (16 funcions)']
                },
                {
                  title: '2. SG Tècnica',
                  sub: '5 Àrees tècniques',
                  color: 'border-rose-500 bg-rose-50/70 dark:bg-rose-950/30',
                  headColor: 'text-rose-800 dark:text-rose-300',
                  items: ['Equipaments i Vestuari', 'Tecnologia i Mobilitat', 'Infraestructures i Sostenib.', 'Prevenció (7 Unitats orgàn.)']
                },
                {
                  title: '3. SG Contractació i Pressupost',
                  sub: '2 Serveis',
                  color: 'border-amber-500 bg-amber-50/70 dark:bg-amber-950/30',
                  headColor: 'text-amber-800 dark:text-amber-300',
                  items: ['Contractació pública', 'Gestió del patrimoni', 'Pressupost i subministraments']
                },
                {
                  title: '4. SG Persones i Organització',
                  sub: '5 Serveis',
                  color: 'border-emerald-500 bg-emerald-50/70 dark:bg-emerald-950/30',
                  headColor: 'text-emerald-800 dark:text-emerald-300',
                  items: ['Selecció i convocatòries', 'Jornada, guàrdies i PRL', 'Organització, dades i cura']
                },
                {
                  title: '5. SG Assumptes Jurídics',
                  sub: 'NOVA Decret 16/2026',
                  color: 'border-purple-500 bg-purple-50/70 dark:bg-purple-950/30',
                  headColor: 'text-purple-800 dark:text-purple-300',
                  items: ['Assessorament jurídic', 'Elaboració normativa', 'Recursos i resp. patrimonial', 'Relacions institucionals']
                }
              ].map((sg) => (
                <div key={sg.title} className={`rounded-xl border-t-4 border border-slate-200 dark:border-slate-700 p-2.5 space-y-1.5 ${sg.color}`}>
                  <div>
                    <div className={`font-extrabold text-[11px] ${sg.headColor}`}>{sg.title}</div>
                    <div className="text-[10px] font-bold text-slate-500 dark:text-slate-400">{sg.sub}</div>
                  </div>
                  <ul className="space-y-1 text-[10.5px] text-slate-700 dark:text-slate-300">
                    {sg.items.map((it) => (
                      <li key={it}>• {it}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        );
      case 't2_retribucions_permisos_esquema':
        return (
          <div className="space-y-3 text-xs">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              {/* Esquerra: Retribucions i Carrera */}
              <div className="rounded-xl border border-indigo-200 dark:border-indigo-900/60 bg-indigo-50/50 dark:bg-indigo-950/20 p-3.5 space-y-2.5">
                <div className="font-extrabold text-indigo-900 dark:text-indigo-200 uppercase tracking-wide text-[11px]">
                  Estructura Retributiva i Carrera (TU vs EBEP)
                </div>
                <div className="grid grid-cols-2 gap-2 text-[11px]">
                  <div className="rounded-lg bg-white dark:bg-slate-800 border border-indigo-200 dark:border-indigo-800 p-2">
                    <div className="font-extrabold text-indigo-700 dark:text-indigo-300">Bàsiques · TU (3)</div>
                    <div className="text-slate-600 dark:text-slate-300 mt-0.5">Sou + Triennis + <strong>Pagues extres</strong> (juny/des.)</div>
                  </div>
                  <div className="rounded-lg bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 p-2">
                    <div className="font-extrabold text-slate-800 dark:text-slate-200">Bàsiques · EBEP (2)</div>
                    <div className="text-slate-600 dark:text-slate-300 mt-0.5">Només <strong>Sou + Triennis</strong> (extres a banda)</div>
                  </div>
                </div>
                <div className="rounded-lg bg-white dark:bg-slate-800 border border-indigo-200 dark:border-indigo-800 p-2.5 text-[11px]">
                  <div className="font-extrabold text-indigo-800 dark:text-indigo-300">6 Complementàries (art. 103 TU)</div>
                  <div className="text-slate-600 dark:text-slate-300 mt-1">
                    Destinació · Específic (1/lloc) · Productivitat (públic) · Gratificacions · <strong>Variable (nocturnitat, festius, guàrdies)</strong> · Carrera
                  </div>
                </div>
                <div className="rounded-lg bg-indigo-100/80 dark:bg-indigo-900/40 p-2 text-[10.5px] font-semibold text-indigo-950 dark:text-indigo-200">
                  Promoció interna: <strong>2 anys</strong> antiguitat · Màx. 65% / Mín. 20% places · Medicina preventiva cada <strong>2 anys</strong> (art. 99 TU).
                </div>
              </div>

              {/* Dreta: Mapa de Permisos */}
              <div className="rounded-xl border border-emerald-200 dark:border-emerald-900/60 bg-emerald-50/50 dark:bg-emerald-950/20 p-3.5 space-y-2">
                <div className="font-extrabold text-emerald-900 dark:text-emerald-200 uppercase tracking-wide text-[11px]">
                  Mapa de Vacances i Permisos (EBEP 48–50 / TU 94–96)
                </div>
                <div className="space-y-1.5 text-[11px]">
                  <div className="flex items-center justify-between rounded-lg bg-white dark:bg-slate-800 px-2.5 py-1.5 border border-emerald-200 dark:border-emerald-800">
                    <span className="font-bold">Vacances</span>
                    <span className="font-extrabold text-emerald-700 dark:text-emerald-300">TU: 1 mes | EBEP: 22 dies hàbils</span>
                  </div>
                  <div className="flex items-center justify-between rounded-lg bg-white dark:bg-slate-800 px-2.5 py-1.5 border border-emerald-200 dark:border-emerald-800">
                    <span className="font-bold">Malaltia greu / Hosp. (48.a)</span>
                    <span className="font-extrabold text-emerald-700 dark:text-emerald-300">5d (1r grau) / 4d (2n grau)</span>
                  </div>
                  <div className="flex items-center justify-between rounded-lg bg-white dark:bg-slate-800 px-2.5 py-1.5 border border-emerald-200 dark:border-emerald-800">
                    <span className="font-bold">Defunció mateixa / dif. loc.</span>
                    <span className="font-extrabold text-emerald-700 dark:text-emerald-300">3d-2d / 5d-4d hàbils</span>
                  </div>
                  <div className="flex items-center justify-between rounded-lg bg-white dark:bg-slate-800 px-2.5 py-1.5 border border-emerald-200 dark:border-emerald-800">
                    <span className="font-bold">Naixement / Adopció (49)</span>
                    <span className="font-extrabold text-emerald-700 dark:text-emerald-300">19 setm. (32 monoparental)</span>
                  </div>
                  <div className="flex items-center justify-between rounded-lg bg-amber-100/80 dark:bg-amber-950/50 px-2.5 py-1.5 border border-amber-300 dark:border-amber-800">
                    <span className="font-bold">Assumptes propis vs partic.</span>
                    <span className="font-extrabold text-amber-800 dark:text-amber-300">6m/2a sense sou ≠ 6 dies sou</span>
                  </div>
                </div>
              </div>
            </div>

            <div className="rounded-xl border border-rose-200 dark:border-rose-900/60 bg-rose-50/70 dark:bg-rose-950/25 p-2.5 text-[11px] text-rose-950 dark:text-rose-200 text-center font-semibold">
              <strong>Ordre il·legal:</strong> TU (108.b) → confirmació per escrit i s&apos;eleva al cap superior immediat (mai si és delicte) &nbsp;|&nbsp; EBEP (54) → «infracció manifesta» i comunicació a òrgans d&apos;inspecció.
            </div>
          </div>
        );
      case 't2_situacions_incompatibilitats_esquema':
        return (
          <div className="space-y-3 text-xs">
            {/* 8 vs 5 Situacions */}
            <div className="rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900/70 p-3 space-y-2">
              <div className="font-extrabold text-[11px] uppercase tracking-wide text-slate-800 dark:text-slate-200">
                Situacions Administratives: 5 Bàsiques (EBEP) + 3 Exclusives (Text Únic = 8)
              </div>
              <div className="flex flex-wrap gap-1.5 text-[10.5px] font-bold">
                {['1. Servei actiu', '2. Serveis especials', '3. Servei altres AAPP', '4. Excedència', '5. Suspensió (d’ocupació al TU)'].map((s) => (
                  <span key={s} className="px-2.5 py-1 rounded-lg bg-sky-600 text-white">{s}</span>
                ))}
                {['+6. Excedència forçosa', '+7. Exc. voluntària incentivada (5a)', '+8. Expectativa de destinació'].map((s) => (
                  <span key={s} className="px-2.5 py-1 rounded-lg bg-amber-500 text-slate-950">{s}</span>
                ))}
              </div>
            </div>

            {/* Excedències i Suspensió */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 text-[11px]">
              <div className="rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 p-2.5">
                <div className="font-extrabold text-slate-900 dark:text-white">Exc. Interès Particular (TU)</div>
                <div className="text-slate-600 dark:text-slate-300 mt-1">Exigeix <strong>5a previs</strong> + <strong>2a permanència</strong>. Sense sou, sense còmput ni reserva.</div>
              </div>
              <div className="rounded-xl border border-emerald-200 dark:border-emerald-800 bg-emerald-50/50 dark:bg-emerald-950/25 p-2.5">
                <div className="font-extrabold text-emerald-800 dark:text-emerald-300">Exc. Cura Familiars</div>
                <div className="text-slate-700 dark:text-slate-300 mt-1"><strong>0a previs</strong> · Màx <strong>3 anys</strong> · Computa tot · Reserva lloc <strong>2 anys</strong> (3r any mateix nivell/loc.).</div>
              </div>
              <div className="rounded-xl border border-rose-200 dark:border-rose-800 bg-rose-50/50 dark:bg-rose-950/25 p-2.5">
                <div className="font-extrabold text-rose-800 dark:text-rose-300">Suspensió de Funcions</div>
                <div className="text-slate-700 dark:text-slate-300 mt-1">Provisional: <strong>3m + 3m</strong> (greus/molt greus). Ferma: màx <strong>6a</strong> (&gt;6m perd el lloc).</div>
              </div>
            </div>

            {/* Escala Incompatibilitats */}
            <div className="rounded-xl border border-purple-200 dark:border-purple-900/60 bg-purple-50/50 dark:bg-purple-950/20 p-3 space-y-2">
              <div className="font-extrabold text-[11px] uppercase tracking-wide text-purple-900 dark:text-purple-200">
                Llei 21/1987 Incompatibilitats · Límit 2n Lloc Públic i Activitat Privada
              </div>
              <div className="grid grid-cols-5 gap-1.5 text-center text-[11px] font-extrabold">
                {[
                  { g: 'Grup A', p: '30%', c: 'bg-purple-700 text-white' },
                  { g: 'Grup B', p: '35%', c: 'bg-purple-600 text-white' },
                  { g: 'Grup C (Bombers)', p: '40%', c: 'bg-red-600 text-white ring-2 ring-amber-400' },
                  { g: 'Grup D', p: '45%', c: 'bg-purple-500 text-white' },
                  { g: 'Grup E', p: '50%', c: 'bg-purple-400 text-slate-950' }
                ].map((item) => (
                  <div key={item.g} className={`rounded-lg py-1.5 px-1 ${item.c}`}>
                    <div className="text-[10px] opacity-90">{item.g}</div>
                    <div className="text-sm">{item.p}</div>
                  </div>
                ))}
              </div>
              <div className="text-[10.5px] text-purple-950 dark:text-purple-200 text-center font-semibold">
                Privada: jornada ≤ 50% · capital ≤ 10% · prohibició 2 anys · cursos ≤ 75 h/any · <strong>Silenci = NEGATIU</strong> · Autoritza Funció Pública
              </div>
            </div>
          </div>
        );
      case 't2_disciplinari_flux_esquema':
        return (
          <div className="space-y-3 text-xs">
            {/* Faltes i Sancions */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
              <div className="rounded-xl border-t-4 border-emerald-500 border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 p-3 space-y-1">
                <div className="font-extrabold text-emerald-700 dark:text-emerald-400">Falta LLEU</div>
                <div className="text-[11px] text-slate-600 dark:text-slate-300">• 1 dia d&apos;absència injustificada</div>
                <div className="text-[11px] text-slate-600 dark:text-slate-300">• Suspensió: <strong>≤ 15 dies</strong></div>
                <div className="text-[11px] font-bold text-emerald-800 dark:text-emerald-300">• Proc. Sumari (5 + 5 + 3 dies)</div>
              </div>
              <div className="rounded-xl border-t-4 border-amber-500 border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 p-3 space-y-1">
                <div className="font-extrabold text-amber-700 dark:text-amber-400">Falta GREU</div>
                <div className="text-[11px] text-slate-600 dark:text-slate-300">• 10h/mes o 3a absència en 3 mesos</div>
                <div className="text-[11px] text-slate-600 dark:text-slate-300">• Suspensió: <strong>&gt; 15 dies fins 1 any</strong></div>
                <div className="text-[11px] font-bold text-amber-800 dark:text-amber-300">• Proc. Ordinari (màx. 6 mesos)</div>
              </div>
              <div className="rounded-xl border-t-4 border-red-600 border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 p-3 space-y-1">
                <div className="font-extrabold text-red-700 dark:text-red-400">Falta MOLT GREU</div>
                <div className="text-[11px] text-slate-600 dark:text-slate-300">• 16 TU / 15 D.243 / 17 EBEP (o 3 greus/1a)</div>
                <div className="text-[11px] text-slate-600 dark:text-slate-300">• Suspensió: <strong>&gt; 1a fins &lt; 6a</strong> o Separació</div>
                <div className="text-[11px] font-bold text-red-800 dark:text-red-300">• Imposa la sanció: el Conseller</div>
              </div>
            </div>

            {/* Flux Procediment Ordinari */}
            <div className="rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900/70 p-2.5 flex flex-wrap items-center justify-center gap-2 text-[11px] font-bold text-slate-800 dark:text-slate-200">
              <span className="uppercase text-slate-500">Proc. Ordinari (≤ 6m):</span>
              <span className="px-2.5 py-1 rounded-lg bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700">Incoa: Secretari General</span>
              <span>→</span>
              <span className="px-2.5 py-1 rounded-lg bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700">Instrucció + Proposta</span>
              <span>→</span>
              <span className="px-2.5 py-1 rounded-lg bg-red-600 text-white">Molt greus resol: Conseller</span>
            </div>

            {/* Radar Prescripció 6-2-2 vs 3-2-6 */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-[11px]">
              <div className="rounded-xl border border-blue-200 dark:border-blue-900/60 bg-blue-50/70 dark:bg-blue-950/25 p-3 text-center">
                <div className="font-extrabold text-blue-900 dark:text-blue-200 mb-1">Text Únic / Decret 243/1995 (6 – 2 – 2)</div>
                <div className="font-bold text-slate-800 dark:text-slate-200">Molt greu: <strong>6 anys</strong> · Greu: <strong>2 anys</strong> · Lleu: <strong>2 mesos</strong></div>
                <div className="text-[10px] text-slate-600 dark:text-slate-400 mt-0.5">(Mateixos terminis per a faltes i sancions)</div>
              </div>
              <div className="rounded-xl border border-orange-200 dark:border-orange-900/60 bg-orange-50/70 dark:bg-orange-950/25 p-3 text-center">
                <div className="font-extrabold text-orange-900 dark:text-orange-200 mb-1">EBEP art. 97 (3 – 2 – 6)</div>
                <div className="font-bold text-slate-800 dark:text-slate-200">Molt greu: <strong>3 anys</strong> · Greu: <strong>2 anys</strong> · Lleu: <strong>6 mesos</strong></div>
                <div className="text-[10px] text-orange-800 dark:text-orange-300 mt-0.5">Trampa: les SANCIONS per faltes lleus prescriuen a l&apos;<strong>1 any</strong>!</div>
              </div>
            </div>
          </div>
        );
      case 't3_avisos_jerarquia_prl':
        return (
          <div className="space-y-3 text-xs">
            {/* Qui avisa a qui segons el tipus de problema */}
            <div className="rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900/70 p-3 space-y-2">
              <div className="font-extrabold text-[11px] uppercase tracking-wide text-slate-900 dark:text-white">
                Qui avisa a qui segons el tipus de problema (Llei 31/1995 + RD 773/1997)
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-2 text-[11px]">
                <div className="rounded-lg border-l-4 border-amber-500 bg-white dark:bg-slate-800 p-2.5">
                  <div className="font-extrabold text-amber-800 dark:text-amber-300">1. Risc al lloc de treball (art. 29.2.4t LPRL)</div>
                  <div className="text-slate-700 dark:text-slate-300 mt-0.5">
                    <strong>Treballador</strong> → avisa immediatament el <strong>superior jeràrquic directe</strong> + <strong>treballadors designats / Servei de Prevenció</strong>.
                  </div>
                </div>
                <div className="rounded-lg border-l-4 border-sky-600 bg-white dark:bg-slate-800 p-2.5">
                  <div className="font-extrabold text-sky-800 dark:text-sky-300">2. Defecte o dany en un EPI (art. 10.c RD 773/97)</div>
                  <div className="text-slate-700 dark:text-slate-300 mt-0.5">
                    <strong>Treballador</strong> → informa immediatament el <strong>superior jeràrquic directe</strong> (si perd eficàcia protectora).
                  </div>
                </div>
                <div className="rounded-lg border-l-4 border-red-600 bg-white dark:bg-slate-800 p-2.5">
                  <div className="font-extrabold text-red-700 dark:text-red-400">3. Risc greu i imminent (art. 21 LPRL)</div>
                  <div className="text-slate-700 dark:text-slate-300 mt-0.5">
                    <strong>Empresa</strong> → avisa com més aviat millor els <strong>treballadors afectats</strong>.<br />
                    Si no actua: <strong>Representants (majoria)</strong> paralitzen i avisen immediatament <strong>Empresa + Autoritat Laboral</strong> (24 h).
                  </div>
                </div>
                <div className="rounded-lg border-l-4 border-purple-600 bg-white dark:bg-slate-800 p-2.5">
                  <div className="font-extrabold text-purple-800 dark:text-purple-300">4. Accident o dany a la salut (art. 23.3 LPRL)</div>
                  <div className="text-slate-700 dark:text-slate-300 mt-0.5">
                    <strong>Empresa / Administració</strong> → notifica per escrit a l&apos;<strong>Autoritat Laboral</strong> (accidents amb baixa &gt; 1 dia o malalties).
                  </div>
                </div>
              </div>
            </div>

            {/* Jerarquia d'informació i participació */}
            <div className="rounded-xl border border-blue-200 dark:border-blue-900/60 bg-blue-50/70 dark:bg-blue-950/25 p-3 space-y-2">
              <div className="font-extrabold text-[11px] uppercase tracking-wide text-blue-900 dark:text-blue-200 text-center">
                Jerarquia i Canals d&apos;Informació / Participació Preventiva
              </div>
              <div className="flex flex-wrap items-center justify-center gap-1.5 text-[10.5px] font-bold">
                <span className="px-2.5 py-1.5 rounded-lg bg-slate-900 text-white">1. Empresa / Administració (Art. 18 informa i consulta)</span>
                <span>⇄</span>
                <span className="px-2.5 py-1.5 rounded-lg bg-sky-600 text-white">2. Servei Prevenció / Comandament directe</span>
                <span>⇄</span>
                <span className="px-2.5 py-1.5 rounded-lg bg-emerald-600 text-white">3. Delegats Prevenció (15d) &amp; Comitè (≥50, trimestral)</span>
                <span>→</span>
                <span className="px-2.5 py-1.5 rounded-lg bg-red-600 text-white">4. Autoritat Laboral / Inspecció Treball (Art. 44–45)</span>
              </div>
            </div>
          </div>
        );
      case 't14_gnss_segments_satelits':
        return (
          <div className="space-y-3 text-xs">
            {/* Els 3 Segments GNSS */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-2.5">
              <div className="rounded-xl border-t-4 border-sky-600 border border-slate-200 dark:border-slate-700 bg-sky-50/60 dark:bg-sky-950/25 p-3 space-y-1">
                <div className="font-extrabold text-sky-800 dark:text-sky-300">1. Segment Espacial</div>
                <div className="text-[11px] text-slate-700 dark:text-slate-300 leading-snug">
                  Constel·lació de satèl·lits en òrbita (GPS, Galileo, GLONASS, BeiDou). Emeten contínuament senyals de ràdio amb <strong>posició (efemèrides)</strong> i <strong>hora atòmica</strong>.
                </div>
              </div>
              <div className="rounded-xl border-t-4 border-amber-500 border border-slate-200 dark:border-slate-700 bg-amber-50/60 dark:bg-amber-950/25 p-3 space-y-1">
                <div className="font-extrabold text-amber-800 dark:text-amber-300">2. Segment de Control</div>
                <div className="text-[11px] text-slate-700 dark:text-slate-300 leading-snug">
                  Estacions terrestres de seguiment i control. Vigilen òrbites, <strong>corregeixen desviacions</strong>, actualitzen efemèrides i <strong>sincronitzen els rellotges</strong> dels satèl·lits.
                </div>
              </div>
              <div className="rounded-xl border-t-4 border-emerald-600 border border-slate-200 dark:border-slate-700 bg-emerald-50/60 dark:bg-emerald-950/25 p-3 space-y-1">
                <div className="font-extrabold text-emerald-800 dark:text-emerald-300">3. Segment d&apos;Usuari</div>
                <div className="text-[11px] text-slate-700 dark:text-slate-300 leading-snug">
                  Receptors GNSS (mòbil, GPS de mà, vehicle). <strong>Només REBEN senyal</strong> (no emeten res als satèl·lits!) i calculen la posició per <strong>trilateració</strong>.
                </div>
              </div>
            </div>

            {/* Quants satèl·lits es necessiten */}
            <div className="rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900/70 p-3 space-y-2">
              <div className="font-extrabold text-[11px] uppercase tracking-wide text-slate-800 dark:text-slate-200 text-center">
                Quants satèl·lits es necessiten? (Trilateració)
              </div>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 text-center text-[11px]">
                <div className="rounded-lg bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 p-2">
                  <div className="font-extrabold text-slate-900 dark:text-white">1 Satèl·lit</div>
                  <div className="text-slate-600 dark:text-slate-300 text-[10.5px]">Superfície d&apos;una <strong>esfera</strong> (només distància)</div>
                </div>
                <div className="rounded-lg bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 p-2">
                  <div className="font-extrabold text-slate-900 dark:text-white">2 Satèl·lits</div>
                  <div className="text-slate-600 dark:text-slate-300 text-[10.5px]">Intersecció = un <strong>cercle</strong> a l&apos;espai</div>
                </div>
                <div className="rounded-lg bg-amber-100/80 dark:bg-amber-950/40 border border-amber-300 dark:border-amber-800 p-2">
                  <div className="font-extrabold text-amber-900 dark:text-amber-300">3 Satèl·lits → 2D</div>
                  <div className="text-amber-950 dark:text-amber-200 text-[10.5px]"><strong>Latitud + Longitud</strong> (sense altitud precisa)</div>
                </div>
                <div className="rounded-lg bg-emerald-600 text-white p-2 shadow-xs">
                  <div className="font-extrabold">4 Satèl·lits → 3D!</div>
                  <div className="text-emerald-50 text-[10.5px]"><strong>Lat + Lon + Altitud</strong> + correcció rellotge</div>
                </div>
              </div>
              <div className="rounded-lg bg-rose-50 dark:bg-rose-950/35 border border-rose-200 dark:border-rose-800 px-3 py-1.5 text-[10.5px] font-bold text-rose-900 dark:text-rose-200 text-center">
                ⚠️ TRAMPA D&apos;EXAMEN: El GPS / GNSS fa <strong>TRILATERACIÓ</strong> (calcula <strong>distàncies</strong> pel temps del senyal), <strong>NO triangulació</strong> (que mesura angles)!
              </div>
            </div>
          </div>
        );
      case 't14_sig_capes_esquema':
        return (
          <div className="space-y-3 text-xs">
            <div className="rounded-xl border border-indigo-200 dark:border-indigo-900/60 bg-indigo-50/50 dark:bg-indigo-950/20 p-3.5 space-y-2.5">
              <div className="font-extrabold text-[11px] uppercase tracking-wide text-indigo-900 dark:text-indigo-200 text-center">
                Arquitectura per Capes d&apos;un SIG / GIS Operatiu (QGIS · ArcGIS · PMA)
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-2.5">
                {/* Capes Vectorials */}
                <div className="rounded-xl border border-sky-200 dark:border-sky-800 bg-white dark:bg-slate-800 p-3 space-y-1.5">
                  <div className="font-extrabold text-sky-700 dark:text-sky-300">1. Capes Vectorials (Geometria + Atributs)</div>
                  <div className="text-[11px] space-y-1 text-slate-700 dark:text-slate-300">
                    <div>• <strong className="text-red-600 dark:text-red-400">Punts:</strong> hidrants, PAIF, PMA, punt trobada (ZP), víctimes.</div>
                    <div>• <strong className="text-amber-600 dark:text-amber-400">Línies:</strong> camins COE (1r/2n/3r), línies elèctriques, rius, <em>tracks</em> GPX.</div>
                    <div>• <strong className="text-emerald-600 dark:text-emerald-400">Polígons:</strong> perímetre cremat, sectors, zones inundables, isocrones.</div>
                  </div>
                </div>

                {/* Capes Ràster */}
                <div className="rounded-xl border border-amber-200 dark:border-amber-800 bg-white dark:bg-slate-800 p-3 space-y-1.5">
                  <div className="font-extrabold text-amber-700 dark:text-amber-300">2. Capes Ràster (Matriu de Píxels)</div>
                  <div className="text-[11px] space-y-1 text-slate-700 dark:text-slate-300">
                    <div>• <strong>Ortofoto aèria / Satèl·lit:</strong> imatge real georeferenciada (cobertura vegetal, edificis).</div>
                    <div>• <strong>MDE / MDT (Elevacions):</strong> cotes del terreny per generar automàticament:</div>
                    <div className="pl-2 text-[10.5px]">↳ Mapes de <strong>pendents (%)</strong>, <strong>orientacions</strong> (solana/obaga) i <strong>conques visuals</strong>.</div>
                  </div>
                </div>
              </div>

              {/* Base + Sortides operatives */}
              <div className="grid grid-cols-1 sm:grid-cols-4 gap-2 text-center text-[10.5px] font-bold">
                <div className="rounded-lg bg-slate-800 text-white p-2">
                  Base comuna: <strong>ETRS89 / UTM 31T</strong>
                </div>
                <div className="rounded-lg bg-sky-600 text-white p-2">
                  <strong>Buffers:</strong> radis NRBQ / abast d&apos;hidrants
                </div>
                <div className="rounded-lg bg-emerald-600 text-white p-2">
                  <strong>Isocrones:</strong> rutes i temps d&apos;arribada BRP
                </div>
                <div className="rounded-lg bg-purple-600 text-white p-2">
                  <strong>Formats:</strong> GPX · KML · SHP · GeoJSON · WMS
                </div>
              </div>
            </div>
          </div>
        );
      case 't14_operativa_rumb_pendent_esquema':
        return (
          <svg viewBox="0 0 680 270" className="w-full h-auto font-sans" role="img" aria-label="Esquema operatiu de rumb, contraazimut, pendent i formes del relleu">
            <rect width="680" height="270" rx="14" fill="#f8fafc" />
            <text x="20" y="26" fontSize="13" fontWeight="800" fill="#0f172a">OPERATIVA DE CAMP: AZIMUT, PENDENT I LECTURA DE CORBES DE NIVELL</text>

            {/* Bloc 1: Azimut i Contraazimut */}
            <rect x="18" y="42" width="205" height="210" rx="10" fill="#ffffff" stroke="#cbd5e1" strokeWidth="1.5" />
            <text x="120" y="62" textAnchor="middle" fontSize="11.5" fontWeight="800" fill="#1e40af">1. AZIMUT I CONTRAAZIMUT</text>
            <circle cx="120" cy="130" r="46" fill="#eff6ff" stroke="#3b82f6" strokeWidth="1.5" />
            <line x1="120" y1="76" x2="120" y2="184" stroke="#94a3b8" strokeDasharray="3,3" />
            <line x1="66" y1="130" x2="174" y2="130" stroke="#94a3b8" strokeDasharray="3,3" />
            <text x="120" y="73" textAnchor="middle" fontSize="10" fontWeight="800" fill="#dc2626">N (0°)</text>
            {/* Fletxa anada 60° */}
            <line x1="120" y1="130" x2="158" y2="108" stroke="#16a34a" strokeWidth="3" />
            <circle cx="158" cy="108" r="3.5" fill="#16a34a" />
            <text x="150" y="98" fontSize="9.5" fontWeight="800" fill="#15803d">Anada 60°</text>
            {/* Fletxa tornada 240° */}
            <line x1="120" y1="130" x2="82" y2="152" stroke="#ea580c" strokeWidth="3" />
            <circle cx="82" cy="152" r="3.5" fill="#ea580c" />
            <text x="86" y="168" fontSize="9.5" fontWeight="800" fill="#c2410c">Tornada 240°</text>
            <text x="120" y="205" textAnchor="middle" fontSize="10" fontWeight="700" fill="#0f172a">Contraazimut = Azimut ± 180°</text>
            <text x="120" y="222" textAnchor="middle" fontSize="9.5" fill="#475569">Si &lt; 180° → suma 180°</text>
            <text x="120" y="236" textAnchor="middle" fontSize="9.5" fill="#475569">Si ≥ 180° → resta 180°</text>

            {/* Bloc 2: Pendent */}
            <rect x="237" y="42" width="206" height="210" rx="10" fill="#ffffff" stroke="#cbd5e1" strokeWidth="1.5" />
            <text x="340" y="62" textAnchor="middle" fontSize="11.5" fontWeight="800" fill="#9a3412">2. CÀLCUL DE PENDENT (%)</text>
            <polygon points="262,168 415,168 415,96" fill="#ffedd5" stroke="#ea580c" strokeWidth="2" />
            <text x="338" y="182" textAnchor="middle" fontSize="10" fontWeight="700" fill="#334155">d (distància horitzontal = 100 m)</text>
            <text x="424" y="135" fontSize="10" fontWeight="700" fill="#c2410c">Δh</text>
            <text x="424" y="148" fontSize="9" fill="#c2410c">(25 m)</text>
            <text x="340" y="206" textAnchor="middle" fontSize="11" fontWeight="800" fill="#0f172a">Pendent (%) = (Δh / d) × 100</text>
            <text x="340" y="223" textAnchor="middle" fontSize="9.5" fill="#475569">Ex: 25 m desnivell en 100 m = 25%</text>
            <text x="340" y="239" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="#b91c1c">Corbes juntes = pendent fort (foc ràpid!)</text>

            {/* Bloc 3: Barranc vs Carener */}
            <rect x="457" y="42" width="205" height="210" rx="10" fill="#ffffff" stroke="#cbd5e1" strokeWidth="1.5" />
            <text x="560" y="62" textAnchor="middle" fontSize="11.5" fontWeight="800" fill="#065f46">3. VAGUADA vs CARENER</text>
            {/* Vaguada */}
            <rect x="472" y="76" width="175" height="72" rx="6" fill="#ecfeff" stroke="#0891b2" strokeWidth="1" />
            <text x="560" y="92" textAnchor="middle" fontSize="10" fontWeight="800" fill="#0e7490">Vaguada / Barranc (aigua)</text>
            <polyline points="510,136 560,104 610,136" fill="none" stroke="#0284c7" strokeWidth="2" />
            <polyline points="525,142 560,118 595,142" fill="none" stroke="#0284c7" strokeWidth="2" />
            <text x="560" y="142" textAnchor="middle" fontSize="8.8" fontWeight="700" fill="#0369a1">«V» apunta cap a COTA ALTA ▲</text>
            {/* Carener */}
            <rect x="472" y="158" width="175" height="80" rx="6" fill="#f0fdf4" stroke="#16a34a" strokeWidth="1" />
            <text x="560" y="174" textAnchor="middle" fontSize="10" fontWeight="800" fill="#15803d">Carener / Esperó (cresta)</text>
            <path d="M 515 184 Q 560 222 605 184" fill="none" stroke="#15803d" strokeWidth="2" />
            <path d="M 528 192 Q 560 218 592 192" fill="none" stroke="#15803d" strokeWidth="2" />
            <text x="560" y="231" textAnchor="middle" fontSize="8.8" fontWeight="700" fill="#166534">«U» apunta cap a COTA BAIXA ▼</text>
          </svg>
        );
      case 't6_bombers_escales_esquema':
        return (
          <div className="space-y-3 text-xs">
            <div className="rounded-xl border border-red-200 dark:border-red-900/60 bg-red-50/50 dark:bg-red-950/20 p-3.5 space-y-2.5">
              <div className="font-extrabold text-[11px] uppercase tracking-wide text-red-900 dark:text-red-200 text-center">
                Estructura i Jerarquia del Cos de Bombers (Llei 5/1994 + DL 14/2025)
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2 text-[11px]">
                <div className="rounded-xl border-t-4 border-red-600 bg-white dark:bg-slate-800 p-2.5 space-y-1">
                  <div className="font-extrabold text-red-700 dark:text-red-400">1. Escala Superior (Grup A)</div>
                  <div className="text-slate-600 dark:text-slate-300">• Inspector/a</div>
                  <div className="text-slate-600 dark:text-slate-300">• Sotsinspector/a</div>
                </div>
                <div className="rounded-xl border-t-4 border-orange-500 bg-white dark:bg-slate-800 p-2.5 space-y-1">
                  <div className="font-extrabold text-orange-700 dark:text-orange-400">2. Escala Executiva (Grup B)</div>
                  <div className="text-slate-600 dark:text-slate-300">• Oficial/a</div>
                </div>
                <div className="rounded-xl border-t-4 border-sky-600 bg-white dark:bg-slate-800 p-2.5 space-y-1">
                  <div className="font-extrabold text-sky-700 dark:text-sky-400">3. Escala Tècnica (Grup C1)</div>
                  <div className="text-slate-600 dark:text-slate-300">• Sergent/a → Caporal/a</div>
                  <div className="text-slate-600 dark:text-slate-300">• Bomber/a de 1a → Bomber/a</div>
                </div>
                <div className="rounded-xl border-t-4 border-purple-600 bg-purple-50/70 dark:bg-purple-950/30 p-2.5 space-y-1">
                  <div className="font-extrabold text-purple-800 dark:text-purple-300">4. Escala de Suport (DL 14/2025)</div>
                  <div className="text-slate-700 dark:text-slate-300">• TECOR · TEOV · EPAF (C2!) · TELOG</div>
                  <div className="text-[10px] font-bold text-purple-700 dark:text-purple-300">⚠️ NO pot promocionar a les altres escales!</div>
                </div>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-[10.5px] font-bold">
                <div className="rounded-lg bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 px-3 py-2 text-slate-800 dark:text-slate-200">
                  <strong>Voluntaris i d&apos;Empresa:</strong> Bombers Voluntaris (altruistes, sense relació laboral/funcionarial) · Bombers d&apos;Empresa (en empreses obligades o voluntàries).
                </div>
                <div className="rounded-lg bg-amber-50 dark:bg-amber-950/35 border border-amber-300 dark:border-amber-800 px-3 py-2 text-amber-900 dark:text-amber-200">
                  <strong>Faltes Llei 5/94 (7 MG · 7 G · 3 L):</strong> Alcohol en servei = Greu; embriagar-se/drogues = Molt greu. Incoa sempre la Direcció General.
                </div>
              </div>
            </div>
          </div>
        );
      case 't6_proteccio_civil_esquema':
        return (
          <div className="space-y-3 text-xs">
            <div className="rounded-xl border border-amber-200 dark:border-amber-900/60 bg-amber-50/40 dark:bg-amber-950/20 p-3.5 space-y-2.5">
              <div className="font-extrabold text-[11px] uppercase tracking-wide text-amber-900 dark:text-amber-200 text-center">
                Sistema de Protecció Civil de Catalunya (Llei 4/1997)
              </div>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-2 text-[11px]">
                <div className="rounded-xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 p-2.5 space-y-1">
                  <div className="font-extrabold text-red-700 dark:text-red-400">Autoritats i Comissions</div>
                  <div>• <strong>Només 2 Autoritats:</strong> Alcalde i Conseller (el Govern NO és autoritat PC!).</div>
                  <div>• <strong>Comissions:</strong> Catalunya (homologa), Municipal (&gt;50.000 hab. obligatòria, no homologa), Comarcal (facultativa).</div>
                  <div>• <strong>CECAT:</strong> sense personalitat jurídica pròpia.</div>
                </div>
                <div className="rounded-xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 p-2.5 space-y-1">
                  <div className="font-extrabold text-sky-700 dark:text-sky-400">3 Tipus de Plans (revisió 4 anys)</div>
                  <div>• <strong>Territorials:</strong> PROCICAT, municipals, comarcals.</div>
                  <div>• <strong>6 Especials (I-S-Q-M-F-V):</strong> Inundacions, Sísmics, Químics, Mercaderies perilloses, Forestals, Volcànics.</div>
                  <div>• <strong>Autoprotecció:</strong> centres/activitats (simulacres escolars ≥ 1/any).</div>
                </div>
                <div className="rounded-xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 p-2.5 space-y-1">
                  <div className="font-extrabold text-emerald-700 dark:text-emerald-400">Estructura d&apos;un Pla</div>
                  <div>• <strong>Comitè d&apos;Emergència:</strong> Director + Consell Assessor + Gabinet Informació.</div>
                  <div>• <strong>4 Grups d&apos;Actuació:</strong> Intervenció, Ordre, Sanitari, Logístic.</div>
                  <div>• <strong>3 Infraestructures:</strong> CRA, CCO, CCA.</div>
                </div>
              </div>
              <div className="rounded-lg bg-slate-900 text-white px-3 py-2 text-[10.5px] font-bold text-center">
                Previsió (Mapa PC) ≠ Prevenció (evitar risc) &nbsp;|&nbsp; Evacuació s&apos;ORDENA ≠ Confinament es RECOMANA &nbsp;|&nbsp; Infraccions: Obstaculitzar requisa = Greu · Obstaculitzar inspecció = Molt greu
              </div>
            </div>
          </div>
        );
      case 't1_jerarquia_normes_organs_esquema':
        return (
          <div className="space-y-3 text-xs">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-2.5">
              <div className="rounded-xl border border-blue-200 dark:border-blue-900/60 bg-blue-50/50 dark:bg-blue-950/20 p-3 space-y-1.5">
                <div className="font-extrabold text-[11px] uppercase text-blue-900 dark:text-blue-200">
                  Llei 13/1989: Òrgans Superiors vs Alts Càrrecs
                </div>
                <div className="text-[11px] text-slate-700 dark:text-slate-300 space-y-1">
                  <div>• <strong>5 Òrgans Superiors (art. 5):</strong> Govern, President, Conseller Primer, Consellers i Comissions del Govern.</div>
                  <div>• <strong>2 Alts Càrrecs:</strong> Secretari General i Director General.</div>
                  <div className="font-bold text-blue-800 dark:text-blue-300 pt-1">
                    4 Nivells Actius (art. 24): Subdirecció General → Servei → Secció → Negociat
                  </div>
                </div>
              </div>
              <div className="rounded-xl border border-amber-200 dark:border-amber-900/60 bg-amber-50/50 dark:bg-amber-950/20 p-3 space-y-1.5">
                <div className="font-extrabold text-[11px] uppercase text-amber-900 dark:text-amber-200">
                  Normes amb Rang de Llei i Reforma EAC
                </div>
                <div className="text-[11px] text-slate-700 dark:text-slate-300 space-y-1">
                  <div>• <strong>Llei Orgànica (art. 81):</strong> Majoria absoluta Congrés · <strong>Llei Ordinària:</strong> Majoria simple.</div>
                  <div>• <strong>Decret Llei (art. 86):</strong> Urgència, Congrés convalida en <strong>30 dies</strong>. <strong>Decret Legislatiu:</strong> delegació prèvia Corts.</div>
                  <div>• <strong>Reforma EAC:</strong> Art. 222 (Tít. I-II, 4 passes + consulta Corts) vs Art. 223 (resta, 3 passes sense consulta).</div>
                </div>
              </div>
            </div>
          </div>
        );
      case 't4_igualtat_circuit_esquema':
        return (
          <div className="space-y-3 text-xs">
            <div className="rounded-xl border border-purple-200 dark:border-purple-900/60 bg-purple-50/50 dark:bg-purple-950/20 p-3.5 space-y-2.5">
              <div className="font-extrabold text-[11px] uppercase tracking-wide text-purple-900 dark:text-purple-200 text-center">
                Circuit Protocol 2023 (Dies Hàbils), Òrgans i Reserva de Places
              </div>
              <div className="flex flex-wrap items-center justify-center gap-2 text-[11px] font-bold">
                <span className="px-2.5 py-1.5 rounded-lg bg-purple-700 text-white">1. Comunicació (Bústia Ètica / Punts Liles / SGRH / Comissió)</span>
                <span>→</span>
                <span className="px-2.5 py-1.5 rounded-lg bg-amber-500 text-slate-950">2. Contacte víctima: ≤ 5 dies hàbils</span>
                <span>→</span>
                <span className="px-2.5 py-1.5 rounded-lg bg-sky-600 text-white">3. Informe: ≤ 15 dies hàbils</span>
                <span>→</span>
                <span className="px-2.5 py-1.5 rounded-lg bg-emerald-600 text-white">4. Resolució: ≤ 10 dies hàbils</span>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 text-[10.5px]">
                <div className="rounded-lg bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 p-2">
                  <strong>Reserva Bombers:</strong> mínim <strong>25%</strong> – màxim <strong>40%</strong> en convocatòria (acció positiva).
                </div>
                <div className="rounded-lg bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 p-2">
                  <strong>Òrgans promotors:</strong> Institut Català de les Dones (ICD) · Oficina d&apos;Igualtat de Tracte i No-discriminació.
                </div>
                <div className="rounded-lg bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 p-2">
                  <strong>Càrrega prova:</strong> «Indicis racionals i fonamentats» (19/2020) vs «Indicis fonamentats» (17/2015).
                </div>
              </div>
            </div>
          </div>
        );
      case 't5_llengua_regles_esquema':
        return (
          <div className="space-y-3 text-xs">
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 text-[11px]">
              <div className="rounded-xl border-t-4 border-red-600 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 p-2.5 space-y-1">
                <div className="font-extrabold text-red-700 dark:text-red-400">Administració i DOGC</div>
                <div>• Cap endins / entre admins: <strong>HAN d&apos;emprar</strong> el català.</div>
                <div>• Amb ciutadans: <strong>NORMALMENT</strong> en català.</div>
                <div>• Art. 8 DOGC: lleis en edicions simultànies (versió castellana = Parlament).</div>
              </div>
              <div className="rounded-xl border-t-4 border-sky-600 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 p-2.5 space-y-1">
                <div className="font-extrabold text-sky-700 dark:text-sky-400">Art. 14 Notarial i Art. 17 Registres</div>
                <div>• Sense ACORD entre atorgants → en <strong>TOTES DUES</strong> llengües.</div>
                <div>• Sense TRIA expressa → en <strong>CATALÀ</strong>.</div>
                <div>• Registres (17): assentament en la llengua del document.</div>
              </div>
              <div className="rounded-xl border-t-4 border-amber-500 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 p-2.5 space-y-1">
                <div className="font-extrabold text-amber-700 dark:text-amber-400">Justícia i Aranès</div>
                <div>• Art. 13: inclou tribunals eclesiàstics i arbitrals.</div>
                <div>• Art. 15: xecs/pagarés almenys en català.</div>
                <div>• Art. 7 (aranès): <strong>DEROGAT</strong> per la Llei 35/2010.</div>
              </div>
            </div>
          </div>
        );
      case 't11_serie_paralel_animat':
        return (
          <svg viewBox="0 0 700 320" className="w-full h-auto font-sans" role="img" aria-label="Circuit elèctric animat en Sèrie vs Paral·lel: distribució de voltatge i intensitat">
            <rect width="700" height="320" rx="14" fill="#0f172a" />
            <text x="20" y="26" fontSize="13" fontWeight="800" fill="#f8fafc">CIRCUIT EN SÈRIE vs EN PARAL·LEL (Bateria 12 V · R₁ = 2 Ω · R₂ = 4 Ω)</text>

            {/* ESQUERRA: CIRCUIT EN SÈRIE */}
            <rect x="16" y="40" width="324" height="264" rx="10" fill="#1e293b" stroke="#38bdf8" strokeWidth="1.5" />
            <text x="178" y="60" textAnchor="middle" fontSize="12" fontWeight="800" fill="#38bdf8">1. SÈRIE (1 sol camí)</text>
            <text x="178" y="75" textAnchor="middle" fontSize="10" fontWeight="700" fill="#cbd5e1">I igual per tot (2 A) · V es reparteix (4 V + 8 V = 12 V)</text>

            {/* Cable Sèrie */}
            <path id="pathSerie" d="M 60 215 L 60 110 L 296 110 L 296 215 L 60 215" fill="none" stroke="#475569" strokeWidth="4" />
            {/* Bateria 12V */}
            <rect x="40" y="145" width="40" height="36" rx="6" fill="#0f172a" stroke="#f59e0b" strokeWidth="2" />
            <text x="60" y="167" textAnchor="middle" fontSize="10.5" fontWeight="800" fill="#fbbf24">12 V</text>
            {/* R1 = 2 ohm */}
            <rect x="108" y="96" width="60" height="28" rx="6" fill="#0284c7" stroke="#bae6fd" strokeWidth="1.5" />
            <text x="138" y="114" textAnchor="middle" fontSize="10.5" fontWeight="800" fill="#ffffff">R₁ = 2 Ω</text>
            <text x="138" y="140" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="#7dd3fc">V₁ = 4 V (I=2A)</text>
            {/* R2 = 4 ohm */}
            <rect x="198" y="96" width="64" height="28" rx="6" fill="#2563eb" stroke="#bfdbfe" strokeWidth="1.5" />
            <text x="230" y="114" textAnchor="middle" fontSize="10.5" fontWeight="800" fill="#ffffff">R₂ = 4 Ω</text>
            <text x="230" y="140" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="#93c5fd">V₂ = 8 V (I=2A)</text>

            {/* Electrons animats Sèrie (mateixa velocitat a tot el bucle!) */}
            {[0, 0.8, 1.6, 2.4, 3.2].map((beg) => (
              <circle key={`s-${beg}`} r="4.5" fill="#fde047">
                <animateMotion dur="4s" begin={`${beg}s`} repeatCount="indefinite" path="M 60 215 L 60 110 L 296 110 L 296 215 L 60 215" />
              </circle>
            ))}

            {/* Resum Sèrie */}
            <rect x="30" y="232" width="296" height="60" rx="8" fill="#0f172a" />
            <text x="178" y="250" textAnchor="middle" fontSize="10.5" fontWeight="800" fill="#38bdf8">R_eq = R₁ + R₂ = 2 + 4 = 6 Ω (puja!)</text>
            <text x="178" y="266" textAnchor="middle" fontSize="10" fill="#e2e8f0">I_tot = 12 V / 6 Ω = 2 A (mateixa a R₁ i R₂)</text>
            <text x="178" y="282" textAnchor="middle" fontSize="9.5" fill="#94a3b8">Si s&apos;obre 1 element, s&apos;atura TOT el circuit (EPIs en sèrie).</text>

            {/* DRETA: CIRCUIT EN PARAL·LEL */}
            <rect x="358" y="40" width="326" height="264" rx="10" fill="#1e293b" stroke="#34d399" strokeWidth="1.5" />
            <text x="521" y="60" textAnchor="middle" fontSize="12" fontWeight="800" fill="#34d399">2. PARAL·LEL (camins independents)</text>
            <text x="521" y="75" textAnchor="middle" fontSize="10" fontWeight="700" fill="#cbd5e1">V igual a cada branca (12 V) · I es reparteix (6 A + 3 A = 9 A)</text>

            {/* Cables Paral·lel */}
            <path d="M 400 215 L 400 106 L 642 106 L 642 215 L 400 215" fill="none" stroke="#475569" strokeWidth="4" />
            <line x1="455" y1="164" x2="612" y2="164" stroke="#475569" strokeWidth="4" />
            <line x1="455" y1="106" x2="455" y2="164" stroke="#475569" strokeWidth="4" />
            <line x1="612" y1="106" x2="612" y2="164" stroke="#475569" strokeWidth="4" />

            {/* Bateria 12V */}
            <rect x="380" y="145" width="40" height="36" rx="6" fill="#0f172a" stroke="#f59e0b" strokeWidth="2" />
            <text x="400" y="167" textAnchor="middle" fontSize="10.5" fontWeight="800" fill="#fbbf24">12 V</text>

            {/* Branca superior R1 = 2 ohm (I1 = 6 A -> més ràpid i més punts!) */}
            <rect x="500" y="92" width="66" height="26" rx="6" fill="#059669" stroke="#a7f3d0" strokeWidth="1.5" />
            <text x="533" y="109" textAnchor="middle" fontSize="10.5" fontWeight="800" fill="#ffffff">R₁ = 2 Ω</text>
            <text x="533" y="131" textAnchor="middle" fontSize="9.5" fontWeight="800" fill="#6ee7b7">V = 12 V · I₁ = 6 A (ràpid!)</text>

            {/* Branca inferior R2 = 4 ohm (I2 = 3 A -> la meitat de intensitat!) */}
            <rect x="500" y="150" width="66" height="26" rx="6" fill="#0d9488" stroke="#99f6e4" strokeWidth="1.5" />
            <text x="533" y="167" textAnchor="middle" fontSize="10.5" fontWeight="800" fill="#ffffff">R₂ = 4 Ω</text>
            <text x="533" y="191" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="#5eead4">V = 12 V · I₂ = 3 A (menys I)</text>

            {/* Electrons animats branca 1 (6 A - cicle ràpid 2s) */}
            {[0, 0.5, 1.0, 1.5].map((beg) => (
              <circle key={`p1-${beg}`} r="4.5" fill="#fde047">
                <animateMotion dur="2s" begin={`${beg}s`} repeatCount="indefinite" path="M 400 215 L 400 106 L 642 106 L 642 215 L 400 215" />
              </circle>
            ))}
            {/* Electrons animats branca 2 (3 A - cicle més lent 4s) */}
            {[0, 2.0].map((beg) => (
              <circle key={`p2-${beg}`} r="4" fill="#a7f3d0">
                <animateMotion dur="4s" begin={`${beg}s`} repeatCount="indefinite" path="M 400 215 L 400 106 L 455 106 L 455 164 L 612 164 L 612 106 L 642 106 L 642 215 L 400 215" />
              </circle>
            ))}

            {/* Resum Paral·lel */}
            <rect x="372" y="232" width="298" height="60" rx="8" fill="#0f172a" />
            <text x="521" y="250" textAnchor="middle" fontSize="10.5" fontWeight="800" fill="#34d399">R_eq = (2×4)/(2+4) = 1,33 Ω (baixa!)</text>
            <text x="521" y="266" textAnchor="middle" fontSize="10" fill="#e2e8f0">I_tot = I₁ + I₂ = 6 A + 3 A = 9 A (puja molt!)</text>
            <text x="521" y="282" textAnchor="middle" fontSize="9.5" fill="#94a3b8">Endolls a un lladre = més branques → baixa R_eq → crema el cable!</text>
          </svg>
        );
      case 't11_transformador_animat':
        return (
          <svg viewBox="0 0 700 330" className="w-full h-auto font-sans" role="img" aria-label="Esquema animat del transformador elevador i reductor: relació entre voltes, voltatge i intensitat">
            <rect width="700" height="330" rx="14" fill="#0f172a" />
            <text x="20" y="25" fontSize="12.5" fontWeight="800" fill="#f8fafc">TRANSFORMADOR (AC): QUÈ PASSA AMB LES VOLTES DEL DEBANAT (N₁ vs N₂)?</text>

            {/* ESQUERRA: TRANSFORMADOR ELEVADOR (N1 < N2) */}
            <rect x="16" y="38" width="326" height="232" rx="10" fill="#1e293b" stroke="#34d399" strokeWidth="1.5" />
            <text x="179" y="57" textAnchor="middle" fontSize="11.5" fontWeight="800" fill="#34d399">1. ELEVADOR (de menys a més voltes: N₁ &lt; N₂)</text>
            <text x="179" y="72" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="#cbd5e1">×4 voltes al secundari → Voltatge ×4 · Intensitat ÷4</text>

            {/* Nucli de ferro Elevador */}
            <path d="M 118 92 L 240 92 L 240 202 L 118 202 Z M 142 114 L 142 180 L 216 180 L 216 114 Z" fill="#475569" fillRule="evenodd" stroke="#94a3b8" strokeWidth="1.5" />
            {/* Flux magnètic variable animat (AC) */}
            <rect x="130" y="103" width="98" height="88" rx="6" fill="none" stroke="#38bdf8" strokeWidth="2.5" strokeDasharray="8 6">
              <animate attributeName="stroke-dashoffset" values="0;-28;0;28;0" dur="2.2s" repeatCount="indefinite" />
            </rect>
            <text x="179" y="150" textAnchor="middle" fontSize="9" fontWeight="800" fill="#7dd3fc">Φ variable</text>
            <text x="179" y="162" textAnchor="middle" fontSize="8.5" fontWeight="700" fill="#bae6fd">(només AC)</text>

            {/* Bobina Primària N1 = 3 voltes (esquerra, cable gruixut) */}
            <line x1="70" y1="115" x2="118" y2="115" stroke="#fbbf24" strokeWidth="3" />
            <line x1="70" y1="179" x2="118" y2="179" stroke="#fbbf24" strokeWidth="3" />
            {[122, 146, 170].map((y) => (
              <rect key={`e1-${y}`} x="112" y={y - 5} width="34" height="10" rx="5" fill="#f59e0b" stroke="#fef3c7" strokeWidth="1" />
            ))}
            <text x="64" y="128" textAnchor="middle" fontSize="10" fontWeight="800" fill="#fbbf24">N₁ = 3</text>
            <text x="64" y="143" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="#f8fafc">V₁ = 230 V</text>
            <text x="64" y="158" textAnchor="middle" fontSize="9.5" fontWeight="800" fill="#fde047">I₁ = 12 A</text>
            <text x="64" y="172" textAnchor="middle" fontSize="8" fill="#cbd5e1">(cable gruixut)</text>

            {/* Bobina Secundària N2 = 12 voltes (dreta, moltes voltes!) */}
            <line x1="240" y1="106" x2="288" y2="106" stroke="#34d399" strokeWidth="2" />
            <line x1="240" y1="188" x2="288" y2="188" stroke="#34d399" strokeWidth="2" />
            {[104, 111, 118, 125, 132, 139, 146, 153, 160, 167, 174, 181].map((y) => (
              <rect key={`e2-${y}`} x="212" y={y} width="34" height="5" rx="2.5" fill="#10b981" stroke="#a7f3d0" strokeWidth="0.6" />
            ))}
            <text x="294" y="124" textAnchor="middle" fontSize="10" fontWeight="800" fill="#34d399">N₂ = 12</text>
            <text x="294" y="139" textAnchor="middle" fontSize="9.5" fontWeight="800" fill="#6ee7b7">V₂ = 920 V</text>
            <text x="294" y="154" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="#e2e8f0">I₂ = 3 A</text>
            <text x="294" y="168" textAnchor="middle" fontSize="8" fill="#cbd5e1">(+V, menys I)</text>

            {/* Resum Elevador */}
            <rect x="28" y="216" width="302" height="44" rx="7" fill="#0f172a" />
            <text x="179" y="234" textAnchor="middle" fontSize="9.5" fontWeight="800" fill="#34d399">P₁ = 230 V × 12 A = 2.760 W  =  P₂ = 920 V × 3 A</text>
            <text x="179" y="249" textAnchor="middle" fontSize="9" fill="#94a3b8">Ús: sortir de la central en Alta Tensió per reduir pèrdues (I²·R).</text>

            {/* DRETA: TRANSFORMADOR REDUCTOR (N1 > N2) */}
            <rect x="358" y="38" width="326" height="232" rx="10" fill="#1e293b" stroke="#fb923c" strokeWidth="1.5" />
            <text x="521" y="57" textAnchor="middle" fontSize="11.5" fontWeight="800" fill="#fb923c">2. REDUCTOR (de més a menys voltes: N₁ &gt; N₂)</text>
            <text x="521" y="72" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="#cbd5e1">÷4 voltes al secundari → Voltatge ÷4 · Intensitat ×4</text>

            {/* Nucli de ferro Reductor */}
            <path d="M 460 92 L 582 92 L 582 202 L 460 202 Z M 484 114 L 484 180 L 558 180 L 558 114 Z" fill="#475569" fillRule="evenodd" stroke="#94a3b8" strokeWidth="1.5" />
            {/* Flux magnètic variable animat (AC) */}
            <rect x="472" y="103" width="98" height="88" rx="6" fill="none" stroke="#38bdf8" strokeWidth="2.5" strokeDasharray="8 6">
              <animate attributeName="stroke-dashoffset" values="0;-28;0;28;0" dur="2.2s" repeatCount="indefinite" />
            </rect>
            <text x="521" y="150" textAnchor="middle" fontSize="9" fontWeight="800" fill="#7dd3fc">Φ variable</text>
            <text x="521" y="162" textAnchor="middle" fontSize="8.5" fontWeight="700" fill="#bae6fd">(només AC)</text>

            {/* Bobina Primària N1 = 12 voltes (esquerra) */}
            <line x1="412" y1="106" x2="460" y2="106" stroke="#38bdf8" strokeWidth="2" />
            <line x1="412" y1="188" x2="460" y2="188" stroke="#38bdf8" strokeWidth="2" />
            {[104, 111, 118, 125, 132, 139, 146, 153, 160, 167, 174, 181].map((y) => (
              <rect key={`r1-${y}`} x="454" y={y} width="34" height="5" rx="2.5" fill="#0284c7" stroke="#bae6fd" strokeWidth="0.6" />
            ))}
            <text x="406" y="124" textAnchor="middle" fontSize="10" fontWeight="800" fill="#38bdf8">N₁ = 12</text>
            <text x="406" y="139" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="#f8fafc">V₁ = 920 V</text>
            <text x="406" y="154" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="#cbd5e1">I₁ = 3 A</text>
            <text x="406" y="168" textAnchor="middle" fontSize="8" fill="#94a3b8">(primari AT/MT)</text>

            {/* Bobina Secundària N2 = 3 voltes (dreta, cable gruixut!) */}
            <line x1="582" y1="115" x2="630" y2="115" stroke="#fb923c" strokeWidth="3" />
            <line x1="582" y1="179" x2="630" y2="179" stroke="#fb923c" strokeWidth="3" />
            {[122, 146, 170].map((y) => (
              <rect key={`r2-${y}`} x="554" y={y - 5} width="34" height="10" rx="5" fill="#ea580c" stroke="#fed7aa" strokeWidth="1" />
            ))}
            <text x="636" y="128" textAnchor="middle" fontSize="10" fontWeight="800" fill="#fb923c">N₂ = 3</text>
            <text x="636" y="143" textAnchor="middle" fontSize="9.5" fontWeight="800" fill="#fdba74">V₂ = 230 V</text>
            <text x="636" y="158" textAnchor="middle" fontSize="9.5" fontWeight="800" fill="#fde047">I₂ = 12 A</text>
            <text x="636" y="172" textAnchor="middle" fontSize="8" fill="#cbd5e1">(-V, més I!)</text>

            {/* Resum Reductor */}
            <rect x="370" y="216" width="302" height="44" rx="7" fill="#0f172a" />
            <text x="521" y="234" textAnchor="middle" fontSize="9.5" fontWeight="800" fill="#fb923c">P₁ = 920 V × 3 A = 2.760 W  =  P₂ = 230 V × 12 A</text>
            <text x="521" y="249" textAnchor="middle" fontSize="9" fill="#94a3b8">Ús: centre de transformació del barri (MT → 230/400 V BT).</text>

            {/* BARRA INFERIOR FÓRMULA CLAU */}
            <rect x="16" y="280" width="668" height="38" rx="8" fill="#1e293b" stroke="#64748b" strokeWidth="1" />
            <text x="350" y="297" textAnchor="middle" fontSize="10.5" fontWeight="800" fill="#f8fafc">
              FÒRMULA D&apos;OR:  V₁ / V₂ = N₁ / N₂ = I₂ / I₁    ·    Més voltes (N) = + Voltatge (V) i − Intensitat (I)
            </text>
            <text x="350" y="311" textAnchor="middle" fontSize="9" fill="#38bdf8">
              Si connectes DC (pila/bateria), Φ no varia → no indueix tensió al secundari i la bobina primària es crema!
            </text>
          </svg>
        );
      case 't11_corrent_magnetic_animat':
        return (
          <svg viewBox="0 0 700 320" className="w-full h-auto font-sans" role="img" aria-label="Esquema animat del sentit real i convencional del corrent elèctric i del camp magnètic d'Oersted">
            <rect width="700" height="320" rx="14" fill="#0f172a" />
            <text x="20" y="25" fontSize="12.5" fontWeight="800" fill="#f8fafc">SENTIT DEL CORRENT ELÈCTRIC (REAL vs CONVENCIONAL) I CAMP MAGNÈTIC (OERSTED)</text>

            {/* ESQUERRA: SENTIT REAL (- -> +) vs CONVENCIONAL (+ -> -) */}
            <rect x="16" y="38" width="326" height="266" rx="10" fill="#1e293b" stroke="#fbbf24" strokeWidth="1.5" />
            <text x="179" y="57" textAnchor="middle" fontSize="11.5" fontWeight="800" fill="#fbbf24">1. SENTIT REAL vs CONVENCIONAL</text>
            <text x="179" y="72" textAnchor="middle" fontSize="9.5" fill="#cbd5e1">Electrons (e⁻) van de − a +  ·  Esquemes (I) de + a −</text>

            {/* Bucle del circuit */}
            <path d="M 85 110 L 275 110 L 275 215 L 85 215 Z" fill="none" stroke="#475569" strokeWidth="5" />

            {/* Pila esquerra */}
            <rect x="65" y="135" width="40" height="56" rx="6" fill="#0f172a" stroke="#94a3b8" strokeWidth="1.5" />
            <text x="85" y="152" textAnchor="middle" fontSize="13" fontWeight="900" fill="#ef4444">+</text>
            <line x1="74" y1="160" x2="96" y2="160" stroke="#ef4444" strokeWidth="3" />
            <line x1="78" y1="168" x2="92" y2="168" stroke="#38bdf8" strokeWidth="3" />
            <text x="85" y="185" textAnchor="middle" fontSize="14" fontWeight="900" fill="#38bdf8">−</text>

            {/* Receptor (bombeta / càrrega) a la dreta */}
            <circle cx="275" cy="162" r="18" fill="#0f172a" stroke="#fbbf24" strokeWidth="2" />
            <text x="275" y="166" textAnchor="middle" fontSize="10" fontWeight="800" fill="#fde047">R</text>

            {/* Sentit REAL (electrons e- de - cap a +: surten per baix, van cap a dalt per la dreta) */}
            {[0, 1.0, 2.0, 3.0].map((beg) => (
              <g key={`el-${beg}`}>
                <circle r="5" fill="#38bdf8" stroke="#e0f2fe" strokeWidth="1">
                  <animateMotion dur="4s" begin={`${beg}s`} repeatCount="indefinite" path="M 85 191 L 85 215 L 275 215 L 275 110 L 85 110 L 85 135" />
                </circle>
              </g>
            ))}
            <text x="180" y="232" textAnchor="middle" fontSize="9.5" fontWeight="800" fill="#38bdf8">← Sentit REAL (e⁻): del pol − al pol +</text>

            {/* Sentit CONVENCIONAL (I de + cap a -: per dalt cap a la dreta) */}
            <line x1="130" y1="96" x2="230" y2="96" stroke="#ef4444" strokeWidth="2.5" />
            <polygon points="230,96 221,91 221,101" fill="#ef4444" />
            <text x="180" y="90" textAnchor="middle" fontSize="9.5" fontWeight="800" fill="#fca5a5">Sentit CONVENCIONAL (I): del + al − →</text>

            {/* Resum esquerra */}
            <rect x="28" y="246" width="302" height="46" rx="7" fill="#0f172a" />
            <text x="179" y="264" textAnchor="middle" fontSize="9.5" fontWeight="800" fill="#fde047">1 Coulomb = 6,242 · 10¹⁸ electrons (e⁻)</text>
            <text x="179" y="280" textAnchor="middle" fontSize="9" fill="#94a3b8">Als càlculs sempre s&apos;usa el convencional (+ → −); físicament es mouen e⁻ (− → +).</text>

            {/* DRETA: CAMP MAGNÈTIC (LLEI D'OERSTED + MÀ DRETA) */}
            <rect x="358" y="38" width="326" height="266" rx="10" fill="#1e293b" stroke="#38bdf8" strokeWidth="1.5" />
            <text x="521" y="57" textAnchor="middle" fontSize="11.5" fontWeight="800" fill="#38bdf8">2. CAMP MAGNÈTIC (OERSTED · MÀ DRETA)</text>
            <text x="521" y="72" textAnchor="middle" fontSize="9.5" fill="#cbd5e1">Tot corrent elèctric (I) crea un camp magnètic (B) circular</text>

            {/* Anells concèntrics del camp magnètic B (darrere del cable) */}
            <ellipse cx="521" cy="145" rx="95" ry="30" fill="none" stroke="#0284c7" strokeWidth="2" strokeDasharray="8 6">
              <animate attributeName="stroke-dashoffset" from="0" to="-28" dur="1.4s" repeatCount="indefinite" />
            </ellipse>
            <ellipse cx="521" cy="145" rx="62" ry="19" fill="none" stroke="#38bdf8" strokeWidth="2.5" strokeDasharray="8 6">
              <animate attributeName="stroke-dashoffset" from="0" to="-28" dur="1.1s" repeatCount="indefinite" />
            </ellipse>

            {/* Cable conductor vertical amb corrent I cap amunt */}
            <line x1="521" y1="228" x2="521" y2="88" stroke="#f59e0b" strokeWidth="10" strokeLinecap="round" />
            <polygon points="521,82 513,95 529,95" fill="#fbbf24" />
            {[0, 0.5, 1.0].map((beg) => (
              <circle key={`oi-${beg}`} r="4" fill="#fef08a">
                <animateMotion dur="1.5s" begin={`${beg}s`} repeatCount="indefinite" path="M 521 224 L 521 90" />
              </circle>
            ))}

            {/* Fletxes de sentit del camp B (antihorari vist des de dalt = mà dreta amb polze amunt) */}
            <polygon points="462,155 473,152 468,162" fill="#38bdf8" />
            <polygon points="580,135 569,138 574,128" fill="#38bdf8" />

            {/* Etiquetes */}
            <text x="544" y="102" fontSize="11" fontWeight="900" fill="#fbbf24">I ↑ (Polze)</text>
            <text x="626" y="150" textAnchor="middle" fontSize="11" fontWeight="900" fill="#38bdf8">B ↺</text>
            <text x="415" y="150" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="#7dd3fc">(Dits)</text>

            {/* Regla de la mà dreta + aplicació bombers */}
            <rect x="370" y="236" width="302" height="56" rx="7" fill="#0f172a" />
            <text x="521" y="253" textAnchor="middle" fontSize="9.5" fontWeight="800" fill="#38bdf8">Regla Mà Dreta: Polze = Corrent (I) · Dits = Camp Magnètic (B)</text>
            <text x="521" y="269" textAnchor="middle" fontSize="9" fill="#e2e8f0">• Oersted (I → B): pinça amperimètrica i electroimants (PIA).</text>
            <text x="521" y="283" textAnchor="middle" fontSize="9" fill="#94a3b8">• Faraday (B variable → I): alternadors, dinamos i transformadors.</text>
          </svg>
        );
      case 't33_arnes_anelles_abc':
        return (
          <svg viewBox="0 0 700 350" className="w-full h-auto font-sans" role="img" aria-label="Esquema de les 3 anelles de subjecció de l'arnès integral A, B i C">
            <rect width="700" height="350" rx="14" fill="#0f172a" />
            <text x="20" y="25" fontSize="12.5" fontWeight="800" fill="#f8fafc">ARNÈS INTEGRAL DE RESCAT: LES 3 ANELLES DE SUBJECCIÓ (A · B · C)</text>

            {/* ESQUERRA: SILUETA FRONTAL I POSTERIOR DE L'ARNÈS */}
            <rect x="16" y="38" width="318" height="296" rx="10" fill="#1e293b" stroke="#475569" strokeWidth="1.5" />
            <text x="175" y="57" textAnchor="middle" fontSize="11" fontWeight="800" fill="#cbd5e1">LOCALITZACIÓ ANATÒMICA A L&apos;ARNÈS</text>

            {/* Silueta frontal del bomber */}
            <circle cx="115" cy="88" r="14" fill="#334155" stroke="#64748b" strokeWidth="1.5" />
            <path d="M 85 110 Q 115 104 145 110 L 154 178 L 136 184 L 138 258 L 122 258 L 115 204 L 108 258 L 92 258 L 94 184 L 76 178 Z" fill="#334155" stroke="#64748b" strokeWidth="1.5" />
            {/* Cintes arnès frontal */}
            <line x1="97" y1="110" x2="108" y2="180" stroke="#f59e0b" strokeWidth="4" />
            <line x1="133" y1="110" x2="122" y2="180" stroke="#f59e0b" strokeWidth="4" />
            <rect x="85" y="176" width="60" height="10" rx="3" fill="#f59e0b" />
            <line x1="94" y1="186" x2="105" y2="232" stroke="#f59e0b" strokeWidth="4" />
            <line x1="136" y1="186" x2="125" y2="232" stroke="#f59e0b" strokeWidth="4" />
            <text x="115" y="278" textAnchor="middle" fontSize="10" fontWeight="700" fill="#94a3b8">Vista Frontal</text>

            {/* Anella A esternal (pit) */}
            <circle cx="115" cy="136" r="10" fill="#ef4444" stroke="#fecaca" strokeWidth="2" />
            <text x="115" y="140" textAnchor="middle" fontSize="11" fontWeight="900" fill="#ffffff">A</text>

            {/* Anella B ventral (cintura) */}
            <circle cx="115" cy="182" r="10" fill="#38bdf8" stroke="#bae6fd" strokeWidth="2" />
            <text x="115" y="186" textAnchor="middle" fontSize="11" fontWeight="900" fill="#0f172a">B</text>

            {/* Anelles C laterals (esquerra i dreta) */}
            <circle cx="80" cy="181" r="9" fill="#34d399" stroke="#a7f3d0" strokeWidth="2" />
            <text x="80" y="185" textAnchor="middle" fontSize="10.5" fontWeight="900" fill="#0f172a">C</text>
            <circle cx="150" cy="181" r="9" fill="#34d399" stroke="#a7f3d0" strokeWidth="2" />
            <text x="150" y="185" textAnchor="middle" fontSize="10.5" fontWeight="900" fill="#0f172a">C</text>

            {/* Silueta dorsal (esquena) */}
            <circle cx="245" cy="88" r="14" fill="#334155" stroke="#64748b" strokeWidth="1.5" />
            <path d="M 215 110 Q 245 104 275 110 L 284 178 L 266 184 L 268 258 L 252 258 L 245 204 L 238 258 L 222 258 L 224 184 L 206 178 Z" fill="#334155" stroke="#64748b" strokeWidth="1.5" />
            <line x1="227" y1="110" x2="245" y2="144" stroke="#f59e0b" strokeWidth="4" />
            <line x1="263" y1="110" x2="245" y2="144" stroke="#f59e0b" strokeWidth="4" />
            <line x1="245" y1="144" x2="245" y2="180" stroke="#f59e0b" strokeWidth="4" />
            <rect x="215" y="176" width="60" height="10" rx="3" fill="#f59e0b" />
            <text x="245" y="278" textAnchor="middle" fontSize="10" fontWeight="700" fill="#94a3b8">Vista Dorsal</text>

            {/* Anella A dorsal */}
            <circle cx="245" cy="134" r="10" fill="#ef4444" stroke="#fecaca" strokeWidth="2" />
            <text x="245" y="138" textAnchor="middle" fontSize="11" fontWeight="900" fill="#ffffff">A</text>

            {/* Llegenda inferior esquerra */}
            <rect x="28" y="290" width="294" height="34" rx="6" fill="#0f172a" />
            <text x="175" y="305" textAnchor="middle" fontSize="9.5" fontWeight="800" fill="#fca5a5">Risc de caiguda = SEMPRE ancorat a 2 PUNTS:</text>
            <text x="175" y="318" textAnchor="middle" fontSize="9" fill="#cbd5e1">1) Progressió/Suspensió (B)  +  2) Anticaigudes (A)</text>

            {/* DRETA: FITXES DETALLADES A, B i C */}
            {/* Targeta A */}
            <rect x="348" y="38" width="336" height="92" rx="10" fill="#1e293b" stroke="#ef4444" strokeWidth="1.5" />
            <circle cx="372" cy="60" r="13" fill="#ef4444" />
            <text x="372" y="65" textAnchor="middle" fontSize="13" fontWeight="900" fill="#ffffff">A</text>
            <text x="394" y="58" fontSize="11.5" fontWeight="800" fill="#fca5a5">ANELLA ANTICAIGUDES (EN 361)</text>
            <text x="394" y="73" fontSize="9.5" fontWeight="700" fill="#e2e8f0">Ubicació: Esternal (pit) i Dorsal (esquena), marcades «A».</text>
            <text x="360" y="94" fontSize="9.5" fill="#cbd5e1">• Ús exclusiu per connectar el sistema ANTICAIGUDES.</text>
            <text x="360" y="109" fontSize="9.5" fill="#cbd5e1">• Atura caigudes lliures limitant la força de xoc a &lt; 6 kN.</text>
            <text x="360" y="123" fontSize="9" fontWeight="700" fill="#f87171">• Exigeix calcular l&apos;alçada lliure (tirant d&apos;aire) sota els peus.</text>

            {/* Targeta B */}
            <rect x="348" y="140" width="336" height="92" rx="10" fill="#1e293b" stroke="#38bdf8" strokeWidth="1.5" />
            <circle cx="372" cy="162" r="13" fill="#38bdf8" />
            <text x="372" y="167" textAnchor="middle" fontSize="13" fontWeight="900" fill="#0f172a">B</text>
            <text x="394" y="160" fontSize="11.5" fontWeight="800" fill="#7dd3fc">ANELLA VENTRAL · SUSPENSIÓ / RETENCIÓ (EN 813)</text>
            <text x="394" y="175" fontSize="9.5" fontWeight="700" fill="#e2e8f0">Ubicació: Frontal a la cintura (centre de gravetat).</text>
            <text x="360" y="196" fontSize="9.5" fill="#cbd5e1">• Connecta el descensor (ràpel), bloquejadors (ascens) i l&apos;ancoratge</text>
            <text x="360" y="210" fontSize="9.5" fill="#cbd5e1">  de RETENCIÓ (per no entrar a l&apos;àrea de caiguda).</text>
            <text x="360" y="224" fontSize="9" fontWeight="700" fill="#38bdf8">• En suspensió, s&apos;ha de complementar SEMPRE amb l&apos;anella «A».</text>

            {/* Targeta C */}
            <rect x="348" y="242" width="336" height="92" rx="10" fill="#1e293b" stroke="#34d399" strokeWidth="1.5" />
            <circle cx="372" cy="264" r="13" fill="#34d399" />
            <text x="372" y="269" textAnchor="middle" fontSize="13" fontWeight="900" fill="#0f172a">C</text>
            <text x="394" y="262" fontSize="11.5" fontWeight="800" fill="#6ee7b7">ANELLES LATERALS · POSICIONAMENT (EN 358)</text>
            <text x="394" y="277" fontSize="9.5" fontWeight="700" fill="#e2e8f0">Ubicació: Drets i esquerra als costats del cinturó.</text>
            <text x="360" y="298" fontSize="9.5" fill="#cbd5e1">• Serveixen per treballar recolzat amb les mans lliures</text>
            <text x="360" y="312" fontSize="9.5" fill="#cbd5e1">  (element d&apos;amarratge regulable envoltant un pal/estructura).</text>
            <text x="360" y="326" fontSize="9" fontWeight="700" fill="#fbbf24">• MAI usar les anelles laterals per a anticaigudes ni suspensió!</text>
          </svg>
        );
      case 't13_manegues_serie_paralel_animat':
        return (
          <svg viewBox="0 0 680 230" className="w-full h-auto font-sans" role="img" aria-label="Mànegues en sèrie vs paral·lel animat">
            <rect width="680" height="230" rx="14" fill="#0f172a" />
            <text x="20" y="24" fontSize="12.5" fontWeight="800" fill="#f8fafc">MÀNEGUES EN SÈRIE vs PARAL·LEL (Pèrdues de càrrega J ∝ Q²)</text>

            {/* Sèrie */}
            <rect x="16" y="38" width="314" height="176" rx="10" fill="#1e293b" stroke="#fb923c" strokeWidth="1.5" />
            <text x="173" y="58" textAnchor="middle" fontSize="11.5" fontWeight="800" fill="#fb923c">1 LÍNIA EN SÈRIE (100% cabal Q)</text>
            <line x1="36" y1="108" x2="310" y2="108" stroke="#0284c7" strokeWidth="12" strokeLinecap="round" />
            {[0, 0.7, 1.4].map((beg) => (
              <circle key={`hs-${beg}`} r="4.5" fill="#e0f2fe">
                <animateMotion dur="2.1s" begin={`${beg}s`} repeatCount="indefinite" path="M 36 108 L 310 108" />
              </circle>
            ))}
            <text x="173" y="148" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="#f8fafc">Mateix cabal Q per tot el tram</text>
            <text x="173" y="168" textAnchor="middle" fontSize="10" fill="#fdba74">Les pèrdues de càrrega es SUMEN (J_tot = J₁ + J₂)</text>
            <text x="173" y="186" textAnchor="middle" fontSize="9.5" fill="#94a3b8">Duplicar cabal (×2) multiplica les pèrdues ×4!</text>

            {/* Paral·lel */}
            <rect x="348" y="38" width="316" height="176" rx="10" fill="#1e293b" stroke="#38bdf8" strokeWidth="1.5" />
            <text x="506" y="58" textAnchor="middle" fontSize="11.5" fontWeight="800" fill="#38bdf8">2 LÍNIES EN PARAL·LEL (Q/2 per branca)</text>
            <path d="M 366 108 L 410 108 L 435 84 L 580 84 L 605 108 L 646 108" fill="none" stroke="#0284c7" strokeWidth="9" strokeLinecap="round" />
            <path d="M 410 108 L 435 132 L 580 132 L 605 108" fill="none" stroke="#0284c7" strokeWidth="9" strokeLinecap="round" />
            {[0, 1.4].map((beg) => (
              <circle key={`hp1-${beg}`} r="4" fill="#bae6fd">
                <animateMotion dur="2.8s" begin={`${beg}s`} repeatCount="indefinite" path="M 366 108 L 410 108 L 435 84 L 580 84 L 605 108 L 646 108" />
              </circle>
            ))}
            {[0.7, 2.1].map((beg) => (
              <circle key={`hp2-${beg}`} r="4" fill="#bae6fd">
                <animateMotion dur="2.8s" begin={`${beg}s`} repeatCount="indefinite" path="M 366 108 L 410 108 L 435 132 L 580 132 L 605 108 L 646 108" />
              </circle>
            ))}
            <text x="506" y="164" textAnchor="middle" fontSize="10.5" fontWeight="800" fill="#34d399">Dividir cabal ÷2 → Pèrdues cauen a 1/4!</text>
            <text x="506" y="184" textAnchor="middle" fontSize="9.5" fill="#cbd5e1">Mateixa pressió entre bifurca i col·lector · ideal grans distàncies.</text>
          </svg>
        );
      case 't9_polispast_animat':
        return (
          <svg viewBox="0 0 680 230" className="w-full h-auto font-sans" role="img" aria-label="Animació polispast 3:1">
            <rect width="680" height="230" rx="14" fill="#f8fafc" />
            <text x="20" y="26" fontSize="12.5" fontWeight="800" fill="#0f172a">POLISPAST 3:1 (Z-RIG) ANIMAT: FORÇA ÷3, CORDA RECOLLIDA ×3</text>

            {/* Ancoratge fix */}
            <rect x="110" y="42" width="140" height="14" rx="4" fill="#334155" />
            <circle cx="180" cy="66" r="12" fill="#e2e8f0" stroke="#475569" strokeWidth="2.5" />
            <text x="180" y="70" textAnchor="middle" fontSize="9" fontWeight="800" fill="#0f172a">Fixa</text>

            {/* Càrrega animada pujant/baixant suaument */}
            <g>
              <animateTransform attributeName="transform" type="translate" values="0,12; 0,-12; 0,12" dur="4s" repeatCount="indefinite" />
              <circle cx="140" cy="140" r="12" fill="#bae6fd" stroke="#0284c7" strokeWidth="2.5" />
              <rect x="110" y="156" width="60" height="34" rx="6" fill="#dc2626" />
              <text x="140" y="177" textAnchor="middle" fontSize="10.5" fontWeight="800" fill="#ffffff">900 N</text>
            </g>

            {/* Corda amb punt animat que es mou 3x més */}
            <path d="M 140 56 L 140 132 L 180 66 L 260 180" fill="none" stroke="#f59e0b" strokeWidth="3" />
            <circle r="5" fill="#b45309">
              <animateMotion dur="2s" repeatCount="indefinite" path="M 140 132 L 180 66 L 260 180" />
            </circle>

            {/* Quadre explicatiu */}
            <rect x="300" y="46" width="360" height="164" rx="10" fill="#ffffff" stroke="#cbd5e1" strokeWidth="1.5" />
            <text x="320" y="72" fontSize="12" fontWeight="800" fill="#0f172a">Com funciona l&apos;equilibri?</text>
            <text x="320" y="96" fontSize="11" fill="#334155">• 3 trams de corda aguanten la càrrega → F = 900 / 3 = <tspan fontWeight="800" fill="#16a34a">300 N</tspan></text>
            <text x="320" y="120" fontSize="11" fill="#334155">• Per pujar la càrrega <tspan fontWeight="800">1 m</tspan>, has de recollir <tspan fontWeight="800" fill="#ea580c">3 m</tspan> de corda.</text>
            <text x="320" y="144" fontSize="11" fill="#334155">• Treball conservat: 300 N × 3 m = 900 N × 1 m = 900 J.</text>
            <text x="320" y="174" fontSize="10.5" fontWeight="700" fill="#0369a1">Polispast compost (3:1 sobre 3:1): els avantatges es MULTIPLIQUEN (9:1)!</text>
          </svg>
        );
      case 'gas_laws':
        return (
          <svg viewBox="0 0 680 260" className="w-full h-auto font-sans" role="img" aria-label="Lleis dels gasos Boyle Charles Gay-Lussac">
            <rect width="680" height="260" rx="14" fill="#f8fafc" />
            <text x="20" y="28" fontSize="13.5" fontWeight="700" fill="#0f172a">LLEIS DELS GASOS: "PaVo" BEUEN "Te" · BTT · CP · GRAN VIA</text>

            <rect x="20" y="48" width="200" height="175" rx="10" fill="#eff6ff" stroke="#3b82f6" strokeWidth="1.5" />
            <text x="120" y="74" textAnchor="middle" fontSize="13" fontWeight="700" fill="#1e40af">BOYLE (BTT)</text>
            <text x="120" y="94" textAnchor="middle" fontSize="11" fontWeight="600" fill="#2563eb">Temperatura constant</text>
            <text x="120" y="130" textAnchor="middle" fontSize="15" fontWeight="800" fill="#0f172a">P₁ · V₁ = P₂ · V₂</text>
            <text x="120" y="160" textAnchor="middle" fontSize="10.5" fill="#334155">Si puges Pressió → baixa Volum</text>
            <text x="120" y="180" textAnchor="middle" fontSize="10.5" fill="#334155">(ampolla ERA / xeringa)</text>

            <rect x="240" y="48" width="200" height="175" rx="10" fill="#fef3c7" stroke="#f59e0b" strokeWidth="1.5" />
            <text x="340" y="74" textAnchor="middle" fontSize="13" fontWeight="700" fill="#92400e">CHARLES (CP)</text>
            <text x="340" y="94" textAnchor="middle" fontSize="11" fontWeight="600" fill="#b45309">Pressió constant</text>
            <text x="340" y="130" textAnchor="middle" fontSize="15" fontWeight="800" fill="#0f172a">V₁ / T₁ = V₂ / T₂</text>
            <text x="340" y="160" textAnchor="middle" fontSize="10.5" fill="#334155">Si puges T (K) → puja Volum</text>
            <text x="340" y="180" textAnchor="middle" fontSize="10.5" fill="#334155">(globus / fum calent puja)</text>

            <rect x="460" y="48" width="200" height="175" rx="10" fill="#fef2f2" stroke="#ef4444" strokeWidth="1.5" />
            <text x="560" y="74" textAnchor="middle" fontSize="13" fontWeight="700" fill="#991b1b">GAY-LUSSAC (Gran Via)</text>
            <text x="560" y="94" textAnchor="middle" fontSize="11" fontWeight="600" fill="#dc2626">Volum constant</text>
            <text x="560" y="130" textAnchor="middle" fontSize="15" fontWeight="800" fill="#0f172a">P₁ / T₁ = P₂ / T₂</text>
            <text x="560" y="160" textAnchor="middle" fontSize="10.5" fill="#334155">Si puges T (K) → puja Pressió</text>
            <text x="560" y="180" textAnchor="middle" fontSize="10.5" fill="#334155">(ampolla rígida al foc)</text>

            <text x="340" y="244" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="#0f172a">Sempre Temperatura en Kelvin: T(K) = °C + 273 | Equació general: (P·V)/T = cte</text>
          </svg>
        );

      case 'electrical_enllac':
        return (
          <svg viewBox="0 0 760 400" className="w-full max-w-4xl mx-auto h-auto font-sans">
            <rect x="0" y="0" width="760" height="400" rx="12" fill="#ffffff" />
            {/* Llegenda superior */}
            <text x="20" y="22" fontSize="10" fontWeight="700" fill="#dc2626">1. Caixa general de protecció (CGP)</text>
            <text x="20" y="36" fontSize="10" fontWeight="700" fill="#7e22ce">2. Línia general d'alimentació (LGA)</text>
            <text x="20" y="50" fontSize="10" fontWeight="700" fill="#0f172a">3. Interruptor general de maniobra (IGM)</text>
            <text x="20" y="64" fontSize="10" fontWeight="700" fill="#334155">4. Caixa de derivació (CD)</text>

            <text x="275" y="22" fontSize="10" fontWeight="700" fill="#0284c7">5. Centralització de comptadors (CC)</text>
            <text x="275" y="36" fontSize="10" fontWeight="700" fill="#d97706">6. Caixa de protecció i mesura (CPM)</text>
            <text x="275" y="50" fontSize="10" fontWeight="700" fill="#ea580c">7. Derivació individual (DI)</text>
            <text x="275" y="64" fontSize="10" fontWeight="700" fill="#b45309">8. Fusible de seguretat</text>

            <text x="515" y="22" fontSize="10" fontWeight="700" fill="#1e293b">9. Comptador (Wh)</text>
            <text x="515" y="36" fontSize="10" fontWeight="700" fill="#db2777">10. Caixa ICP (integrat al comptador*)</text>
            <text x="515" y="50" fontSize="10" fontWeight="700" fill="#15803d">11. Dispositius generals (DGCP)</text>
            <text x="515" y="64" fontSize="10" fontWeight="700" fill="#ca8a04">12. Instal·lació interior</text>

            {/* Xarxa de distribució inferior */}
            <line x1="25" y1="365" x2="710" y2="365" stroke="#0ea5e9" strokeWidth="3.5" />
            <text x="720" y="368" fontSize="9.5" fontWeight="700" fill="#0369a1" textAnchor="end">Xarxa de distribució</text>

            {/* COLUMNA 1: 1 usuari (CPM) */}
            <line x1="75" y1="365" x2="75" y2="295" stroke="#10b981" strokeWidth="3" />
            <text x="95" y="340" fontSize="9" fontWeight="700" fill="#059669">Escomesa</text>
            <rect x="45" y="205" width="60" height="90" rx="4" fill="#fffbeb" stroke="#d97706" strokeWidth="2.5" />
            <rect x="61" y="213" width="28" height="24" rx="2" fill="#93c5fd" stroke="#1d4ed8" strokeWidth="1.5" />
            <text x="75" y="229" textAnchor="middle" fontSize="9" fontWeight="800" fill="#1e3a8a">Wh</text>
            <rect x="68" y="246" width="14" height="28" rx="2" fill="#fde68a" stroke="#d97706" strokeWidth="1.5" />
            <line x1="75" y1="274" x2="75" y2="295" stroke="#0f172a" strokeWidth="2" />
            <line x1="75" y1="205" x2="75" y2="175" stroke="#fb923c" strokeWidth="2.5" />
            <rect x="52" y="150" width="46" height="22" rx="3" fill="#fbcfe8" stroke="#db2777" strokeWidth="1.5" />
            <text x="75" y="164" textAnchor="middle" fontSize="8.5" fontWeight="700" fill="#831843">ICP</text>
            <line x1="75" y1="150" x2="75" y2="136" stroke="#fb923c" strokeWidth="2.5" />
            <rect x="52" y="114" width="46" height="22" rx="3" fill="#bbf7d0" stroke="#16a34a" strokeWidth="1.5" />
            <text x="75" y="128" textAnchor="middle" fontSize="8.5" fontWeight="700" fill="#14532d">DGCP</text>
            <line x1="75" y1="114" x2="75" y2="82" stroke="#facc15" strokeWidth="2.5" />
            <line x1="65" y1="95" x2="85" y2="95" stroke="#facc15" strokeWidth="2" />
            <line x1="65" y1="104" x2="85" y2="104" stroke="#facc15" strokeWidth="2" />
            <text x="75" y="382" textAnchor="middle" fontSize="10" fontWeight="700" fill="#0f172a">1 usuari (CPM)</text>

            {/* COLUMNA 2: 2 usuaris (CPM) */}
            <line x1="175" y1="365" x2="175" y2="295" stroke="#10b981" strokeWidth="3" />
            <rect x="130" y="205" width="90" height="90" rx="4" fill="#fffbeb" stroke="#d97706" strokeWidth="2.5" />
            {[150, 200].map((cx) => (
              <g key={cx}>
                <rect x={cx - 14} y="213" width="28" height="24" rx="2" fill="#93c5fd" stroke="#1d4ed8" strokeWidth="1.5" />
                <text x={cx} y="229" textAnchor="middle" fontSize="9" fontWeight="800" fill="#1e3a8a">Wh</text>
                <rect x={cx - 7} y="246" width="14" height="24" rx="2" fill="#fde68a" stroke="#d97706" strokeWidth="1.5" />
                <line x1={cx} y1="205" x2={cx} y2="175" stroke="#fb923c" strokeWidth="2.5" />
                <rect x={cx - 20} y="150" width="40" height="22" rx="3" fill="#fbcfe8" stroke="#db2777" strokeWidth="1.5" />
                <text x={cx} y="164" textAnchor="middle" fontSize="8" fontWeight="700" fill="#831843">ICP</text>
                <line x1={cx} y1="150" x2={cx} y2="136" stroke="#fb923c" strokeWidth="2.5" />
                <rect x={cx - 20} y="114" width="40" height="22" rx="3" fill="#bbf7d0" stroke="#16a34a" strokeWidth="1.5" />
                <text x={cx} y="128" textAnchor="middle" fontSize="8" fontWeight="700" fill="#14532d">DGCP</text>
                <line x1={cx} y1="114" x2={cx} y2="82" stroke="#facc15" strokeWidth="2.5" />
                <line x1={cx - 8} y1="95" x2={cx + 8} y2="95" stroke="#facc15" strokeWidth="2" />
              </g>
            ))}
            <path d="M 150 270 L 150 284 L 200 284 L 200 270" fill="none" stroke="#0f172a" strokeWidth="2" />
            <text x="175" y="382" textAnchor="middle" fontSize="10" fontWeight="700" fill="#0f172a">2 usuaris (CPM)</text>

            {/* COLUMNA 3: 1 Centralització de comptadors (CGP -> LGA -> IGM -> CC) */}
            <line x1="340" y1="365" x2="340" y2="344" stroke="#10b981" strokeWidth="3" />
            <rect x="326" y="314" width="28" height="30" rx="3" fill="#fef2f2" stroke="#dc2626" strokeWidth="2.5" />
            <text x="320" y="330" textAnchor="end" fontSize="8.5" fontWeight="800" fill="#dc2626">CGP</text>
            <line x1="340" y1="314" x2="340" y2="288" stroke="#a855f7" strokeWidth="3" />
            <text x="348" y="303" fontSize="8.5" fontWeight="700" fill="#7e22ce">LGA</text>

            <rect x="260" y="195" width="160" height="96" rx="6" fill="#f0f9ff" stroke="#0284c7" strokeWidth="2.5" />
            <text x="266" y="286" fontSize="8.5" fontWeight="800" fill="#0284c7">CC</text>
            <line x1="340" y1="288" x2="340" y2="274" stroke="#0f172a" strokeWidth="2.5" />
            <circle cx="340" cy="272" r="2.5" fill="#0f172a" />
            <text x="350" y="274" fontSize="8" fontWeight="700" fill="#0f172a">IGM</text>
            <path d="M 290 256 L 290 264 L 390 264 L 390 256" fill="none" stroke="#0f172a" strokeWidth="2" />

            {[290, 340, 390].map((cx) => (
              <g key={cx}>
                <rect x={cx - 13} y="203" width="26" height="22" rx="2" fill="#93c5fd" stroke="#1d4ed8" strokeWidth="1.5" />
                <text x={cx} y="217" textAnchor="middle" fontSize="8.5" fontWeight="800" fill="#1e3a8a">Wh</text>
                <rect x={cx - 6} y="232" width="12" height="22" rx="2" fill="#fde68a" stroke="#d97706" strokeWidth="1.5" />
                <line x1={cx} y1="195" x2={cx} y2="175" stroke="#fb923c" strokeWidth="2.5" />
                <rect x={cx - 19} y="150" width="38" height="22" rx="3" fill="#fbcfe8" stroke="#db2777" strokeWidth="1.5" />
                <text x={cx} y="164" textAnchor="middle" fontSize="8" fontWeight="700" fill="#831843">ICP</text>
                <line x1={cx} y1="150" x2={cx} y2="136" stroke="#fb923c" strokeWidth="2.5" />
                <rect x={cx - 19} y="114" width="38" height="22" rx="3" fill="#bbf7d0" stroke="#16a34a" strokeWidth="1.5" />
                <text x={cx} y="128" textAnchor="middle" fontSize="8" fontWeight="700" fill="#14532d">DGCP</text>
                <line x1={cx} y1="114" x2={cx} y2="82" stroke="#facc15" strokeWidth="2.5" />
                <line x1={cx - 7} y1="95" x2={cx + 7} y2="95" stroke="#facc15" strokeWidth="2" />
              </g>
            ))}
            <text x="340" y="382" textAnchor="middle" fontSize="10" fontWeight="700" fill="#0f172a">1 centralització (CC)</text>

            {/* COLUMNA 4: Comptadors centralitzats en més d'1 lloc (CGP -> CD -> CC1 + CC2) */}
            <line x1="485" y1="365" x2="485" y2="344" stroke="#10b981" strokeWidth="3" />
            <rect x="471" y="314" width="28" height="30" rx="3" fill="#fef2f2" stroke="#dc2626" strokeWidth="2.5" />
            <text x="466" y="330" textAnchor="end" fontSize="8.5" fontWeight="800" fill="#dc2626">CGP</text>
            <path d="M 485 314 L 485 305 L 650 305 L 650 288" fill="none" stroke="#a855f7" strokeWidth="2.5" />
            <rect x="520" y="294" width="26" height="20" rx="3" fill="#475569" />
            <text x="533" y="307" textAnchor="middle" fontSize="8.5" fontWeight="800" fill="#ffffff">CD</text>
            <rect x="637" y="294" width="26" height="20" rx="3" fill="#475569" />
            <text x="650" y="307" textAnchor="middle" fontSize="8.5" fontWeight="800" fill="#ffffff">CD</text>
            <line x1="533" y1="294" x2="533" y2="288" stroke="#a855f7" strokeWidth="2.5" />

            <rect x="455" y="195" width="145" height="96" rx="6" fill="#f0f9ff" stroke="#0284c7" strokeWidth="2.5" />
            <rect x="610" y="195" width="110" height="96" rx="6" fill="#f0f9ff" stroke="#0284c7" strokeWidth="2.5" />
            {[485, 533, 578, 640, 690].map((cx) => (
              <g key={cx}>
                <rect x={cx - 12} y="203" width="24" height="22" rx="2" fill="#93c5fd" stroke="#1d4ed8" strokeWidth="1.5" />
                <text x={cx} y="217" textAnchor="middle" fontSize="8" fontWeight="800" fill="#1e3a8a">Wh</text>
                <rect x={cx - 6} y="232" width="12" height="20" rx="2" fill="#fde68a" stroke="#d97706" strokeWidth="1.5" />
                <line x1={cx} y1="195" x2={cx} y2="175" stroke="#fb923c" strokeWidth="2.5" />
                <rect x={cx - 18} y="150" width="36" height="22" rx="3" fill="#fbcfe8" stroke="#db2777" strokeWidth="1.5" />
                <text x={cx} y="164" textAnchor="middle" fontSize="7.5" fontWeight="700" fill="#831843">ICP</text>
                <line x1={cx} y1="150" x2={cx} y2="136" stroke="#fb923c" strokeWidth="2.5" />
                <rect x={cx - 18} y="114" width="36" height="22" rx="3" fill="#bbf7d0" stroke="#16a34a" strokeWidth="1.5" />
                <text x={cx} y="128" textAnchor="middle" fontSize="7.5" fontWeight="700" fill="#14532d">DGCP</text>
                <line x1={cx} y1="114" x2={cx} y2="82" stroke="#facc15" strokeWidth="2.5" />
                <line x1={cx - 7} y1="95" x2={cx + 7} y2="95" stroke="#facc15" strokeWidth="2" />
              </g>
            ))}
            <text x="585" y="382" textAnchor="middle" fontSize="10" fontWeight="700" fill="#0f172a">Comptadors centralitzats en més d'1 lloc (CD)</text>
            <text x="740" y="395" textAnchor="end" fontSize="8" fill="#64748b">* Actualment l'ICP ja no s'instal·la a part, va integrat al comptador de telegestió</text>
          </svg>
        );

      case 'fire_tetrahedron_curve':
        return (
          <svg viewBox="0 0 680 245" className="w-full max-w-3xl mx-auto h-auto font-sans">
            <rect x="0" y="0" width="680" height="245" rx="10" fill="#ffffff" />
            <text x="340" y="22" textAnchor="middle" fontSize="13" fontWeight="800" fill="#0f172a">
              Corba d&apos;Evolució d&apos;un Incendi Interior (ILC vs ILV)
            </text>
            {/* Eixos */}
            <line x1="55" y1="205" x2="645" y2="205" stroke="#334155" strokeWidth="2" />
            <line x1="55" y1="205" x2="55" y2="40" stroke="#334155" strokeWidth="2" />
            <text x="22" y="125" textAnchor="middle" transform="rotate(-90 22 125)" fontSize="11" fontWeight="700" fill="#334155">Temperatura / HRR</text>
            <text x="350" y="232" textAnchor="middle" fontSize="11" fontWeight="700" fill="#334155">Temps</text>
            {/* Zones de fons */}
            <rect x="57" y="45" width="120" height="159" fill="#fef9c3" fillOpacity="0.6" />
            <rect x="177" y="45" width="130" height="159" fill="#ffedd5" fillOpacity="0.65" />
            <rect x="307" y="45" width="175" height="159" fill="#fee2e2" fillOpacity="0.7" />
            <rect x="482" y="45" width="155" height="159" fill="#e2e8f0" fillOpacity="0.5" />
            {/* Corba */}
            <path d="M 60 202 C 130 195, 200 165, 265 110 L 305 62 L 480 62 C 530 75, 585 135, 635 180" fill="none" stroke="#dc2626" strokeWidth="3.5" />
            {/* Línia Flashover */}
            <line x1="275" y1="45" x2="275" y2="205" stroke="#b91c1c" strokeWidth="1.5" strokeDasharray="5 3" />
            <circle cx="275" cy="96" r="5" fill="#dc2626" />
            <text x="275" y="38" textAnchor="middle" fontSize="10" fontWeight="800" fill="#b91c1c">FLASHOVER (~500-600 °C)</text>
            {/* Etiquetes fases */}
            <text x="115" y="65" textAnchor="middle" fontSize="10" fontWeight="700" fill="#854d0e">1. Ignició</text>
            <text x="115" y="80" textAnchor="middle" fontSize="9" fill="#a16207">ILC (sobra O₂)</text>
            <text x="230" y="80" textAnchor="middle" fontSize="10" fontWeight="700" fill="#c2410c">2. Creixement</text>
            <text x="395" y="82" textAnchor="middle" fontSize="10" fontWeight="800" fill="#991b1b">3. Ple Desenvolupament</text>
            <text x="395" y="96" textAnchor="middle" fontSize="9" fill="#b91c1c">ILV (limitat per ventilació)</text>
            <text x="560" y="65" textAnchor="middle" fontSize="10" fontWeight="700" fill="#475569">4. Decaïment</text>
            <text x="560" y="80" textAnchor="middle" fontSize="9" fill="#dc2626">Risc BACKDRAFT si entra O₂</text>
          </svg>
        );

      case 'forest_fire_parts':
        return (
          <svg viewBox="0 0 740 280" className="w-full max-w-3xl mx-auto h-auto font-sans">
            <rect x="0" y="0" width="740" height="280" rx="10" fill="#ffffff" />
            {/* Vent */}
            <line x1="25" y1="130" x2="105" y2="130" stroke="#0284c7" strokeWidth="3.5" />
            <polygon points="105,123 122,130 105,137" fill="#0284c7" />
            <text x="68" y="114" textAnchor="middle" fontSize="10.5" fontWeight="800" fill="#0369a1">VENT / PENDENT</text>

            {/* Perímetre del foc */}
            <path d="M 155 130 C 155 74, 255 48, 375 62 C 425 68, 475 84, 520 130 C 475 176, 420 190, 365 196 C 250 210, 155 186, 155 130 Z" fill="#fed7aa" stroke="#ea580c" strokeWidth="3" />
            {/* Cap */}
            <path d="M 455 80 C 485 95, 510 112, 525 130 C 510 148, 485 165, 455 180" fill="none" stroke="#dc2626" strokeWidth="6" />
            <text x="540" y="128" fontSize="12" fontWeight="800" fill="#dc2626">CAP</text>
            <text x="540" y="144" fontSize="10.5" fontWeight="700" fill="#b91c1c">(Màxima velocitat)</text>

            {/* Sector 0 = Cua */}
            <circle cx="155" cy="130" r="14" fill="#15803d" stroke="#ffffff" strokeWidth="2" />
            <text x="155" y="135" textAnchor="middle" fontSize="12" fontWeight="900" fill="#ffffff">0</text>
            <text x="115" y="170" textAnchor="middle" fontSize="10.5" fontWeight="800" fill="#15803d">CUA (Sector 0)</text>
            <text x="115" y="184" textAnchor="middle" fontSize="9.5" fontWeight="600" fill="#166534">Punt d&apos;ancoratge</text>

            {/* Sectors Imparells (1, 3, 5) - Flanc Esquerre (dalt mirant de cua a cap) */}
            <text x="335" y="24" textAnchor="middle" fontSize="11.5" fontWeight="800" fill="#c2410c">
              FLANC ESQUERRE (Mirant de Cua a Cap) → IMPARELLS
            </text>
            {[
              { n: '1', x: 225, y: 65 },
              { n: '3', x: 335, y: 55 },
              { n: '5', x: 445, y: 74 }
            ].map((s) => (
              <g key={s.n}>
                <circle cx={s.x} cy={s.y} r="13" fill="#2563eb" stroke="#ffffff" strokeWidth="2" />
                <text x={s.x} y={s.y + 4.5} textAnchor="middle" fontSize="11.5" fontWeight="900" fill="#ffffff">{s.n}</text>
              </g>
            ))}

            {/* Sectors Parells (2, 4, 6) - Flanc Dret (baix mirant de cua a cap) */}
            {[
              { n: '2', x: 225, y: 195 },
              { n: '4', x: 335, y: 202 },
              { n: '6', x: 445, y: 184 }
            ].map((s) => (
              <g key={s.n}>
                <circle cx={s.x} cy={s.y} r="13" fill="#dc2626" stroke="#ffffff" strokeWidth="2" />
                <text x={s.x} y={s.y + 4.5} textAnchor="middle" fontSize="11.5" fontWeight="900" fill="#ffffff">{s.n}</text>
              </g>
            ))}
            <text x="335" y="232" textAnchor="middle" fontSize="11.5" fontWeight="800" fill="#c2410c">
              FLANC DRET (Mirant de Cua a Cap) → PARELLS
            </text>

            {/* Focus secundari */}
            <circle cx="620" cy="65" r="9" fill="#ef4444" fillOpacity="0.85" />
            <text x="620" y="48" textAnchor="middle" fontSize="10" fontWeight="700" fill="#b91c1c">Focus secundari</text>

            {/* Zona cremada */}
            <rect x="245" y="108" width="165" height="44" rx="8" fill="#ffffff" fillOpacity="0.92" stroke="#9a3412" strokeWidth="1.5" />
            <text x="327" y="126" textAnchor="middle" fontSize="10.5" fontWeight="800" fill="#7c2d12">Zona Cremada (Negra)</text>
            <text x="327" y="142" textAnchor="middle" fontSize="9.5" fill="#9a3412">Atac directe: flancs des de cua (1 i 2)</text>

            <text x="370" y="264" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="#334155">
              Sector 0 = Cua · Sectors 1 i 2 = a prop de la Cua · Sectors Imparells (1,3,5) = Esquerra · Parells (2,4,6) = Dreta
            </text>
          </svg>
        );

      case 'nrbq_zoning':
        return (
          <svg viewBox="0 0 680 245" className="w-full max-w-3xl mx-auto h-auto font-sans">
            <rect x="0" y="0" width="680" height="245" rx="10" fill="#ffffff" />
            {/* Direcció del vent */}
            <line x1="25" y1="30" x2="140" y2="30" stroke="#0284c7" strokeWidth="3" />
            <polygon points="140,24 153,30 140,36" fill="#0284c7" />
            <text x="85" y="18" textAnchor="middle" fontSize="10.5" fontWeight="800" fill="#0369a1">VENT (PMA a sobrevent)</text>
            {/* Zona Freda */}
            <rect x="20" y="48" width="640" height="182" rx="14" fill="#eff6ff" stroke="#2563eb" strokeWidth="2.5" />
            <text x="38" y="70" fontSize="11.5" fontWeight="800" fill="#1d4ed8">ZONA FREDA (Suport, PMA, Sanitaris)</text>
            {/* Zona Tèbia */}
            <rect x="180" y="84" width="465" height="132" rx="12" fill="#fefce8" stroke="#eab308" strokeWidth="2.5" />
            <text x="198" y="106" fontSize="11.5" fontWeight="800" fill="#a16207">ZONA TÈBIA (Corredor de Descontaminació)</text>
            {/* Zona Calenta */}
            <rect x="375" y="118" width="250" height="84" rx="10" fill="#fef2f2" stroke="#dc2626" strokeWidth="3" />
            <text x="500" y="142" textAnchor="middle" fontSize="11.5" fontWeight="800" fill="#b91c1c">ZONA CALENTA (Intervenció)</text>
            <text x="500" y="162" textAnchor="middle" fontSize="10" fontWeight="600" fill="#7f1d1d">Només equips amb Nivell III / II</text>
            <text x="500" y="180" textAnchor="middle" fontSize="10" fontWeight="700" fill="#991b1b">Focus NRBQ / Rescat</text>
            {/* Corredor de descontaminació */}
            <rect x="200" y="138" width="150" height="44" rx="6" fill="#fef08a" stroke="#ca8a04" strokeWidth="2" />
            <text x="275" y="157" textAnchor="middle" fontSize="10" fontWeight="800" fill="#854d0e">DESCONTAMINACIÓ</text>
            <text x="275" y="172" textAnchor="middle" fontSize="8.5" fill="#713f12">Sortida obligatòria</text>
          </svg>
        );

      case 'vehicle_extrication_zones':
        return (
          <svg viewBox="0 0 680 225" className="w-full max-w-3xl mx-auto h-auto font-sans">
            <rect x="0" y="0" width="680" height="225" rx="10" fill="#ffffff" />
            <text x="340" y="22" textAnchor="middle" fontSize="13" fontWeight="800" fill="#0f172a">
              Anatomia d&apos;Excarceració i Riscos en Vehicle Elèctric / Híbrid
            </text>
            {/* Silueta cotxe */}
            <path d="M 90 155 L 115 112 L 200 105 L 255 62 L 455 62 L 525 105 L 580 118 L 585 155 Z" fill="#f1f5f9" stroke="#334155" strokeWidth="3" />
            {/* Rodes */}
            <circle cx="175" cy="160" r="24" fill="#1e293b" />
            <circle cx="175" cy="160" r="10" fill="#94a3b8" />
            <circle cx="505" cy="160" r="24" fill="#1e293b" />
            <circle cx="505" cy="160" r="10" fill="#94a3b8" />
            {/* Pilars A B C */}
            <line x1="205" y1="105" x2="255" y2="62" stroke="#dc2626" strokeWidth="6" />
            <text x="215" y="75" fontSize="11" fontWeight="800" fill="#dc2626">Pilar A</text>
            <line x1="355" y1="62" x2="355" y2="150" stroke="#dc2626" strokeWidth="6" />
            <text x="355" y="52" textAnchor="middle" fontSize="11" fontWeight="800" fill="#dc2626">Pilar B (Reforçat!)</text>
            <line x1="455" y1="62" x2="520" y2="105" stroke="#dc2626" strokeWidth="6" />
            <text x="505" y="75" fontSize="11" fontWeight="800" fill="#dc2626">Pilar C</text>
            {/* Bateria HV + Cablejat taronja */}
            <rect x="240" y="138" width="210" height="16" rx="3" fill="#fb923c" stroke="#c2410c" strokeWidth="2" />
            <text x="345" y="149" textAnchor="middle" fontSize="9.5" fontWeight="800" fill="#ffffff">BATERIA HV (400-800V) + Cablejat TARONJA</text>
            <text x="340" y="205" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="#334155">
              Pelar plàstics abans de tallar (airbags/pretensors) · No tallar mai cables taronges · Estabilitzar 3/4 punts
            </text>
          </svg>
        );

      case 'radio_phonetic_icao': {
        const letters = [
          ['A', 'ALFA'], ['B', 'BRAVO'], ['C', 'CHARLIE'], ['D', 'DELTA'],
          ['E', 'ECHO'], ['F', 'FOXTROT'], ['G', 'GOLF'], ['H', 'HOTEL'],
          ['I', 'INDIA'], ['J', 'JULIETT'], ['K', 'KILO'], ['L', 'LIMA'],
          ['M', 'MIKE'], ['N', 'NOVEMBER'], ['O', 'OSCAR'], ['P', 'PAPA'],
          ['Q', 'QUEBEC'], ['R', 'ROMEO'], ['S', 'SIERRA'], ['T', 'TANGO'],
          ['U', 'UNIFORM'], ['V', 'VICTOR'], ['W', 'WHISKEY'], ['X', 'X-RAY'],
          ['Y', 'YANKEE'], ['Z', 'ZULU']
        ];
        return (
          <svg viewBox="0 0 760 400" className="w-full max-w-4xl mx-auto h-auto font-sans">
            <rect x="0" y="0" width="760" height="400" rx="12" fill="#ffffff" />
            <rect x="16" y="12" width="728" height="36" rx="8" fill="#0f172a" />
            <text x="380" y="35" textAnchor="middle" fontSize="14" fontWeight="800" fill="#ffffff">
              CODI FONÈTIC INTERNACIONAL (ICAO / OTAN) · COMUNICACIONS RÀDIO RESCAT
            </text>
            {letters.map(([ch, word], idx) => {
              const col = idx % 4;
              const row = Math.floor(idx / 4);
              const x = 18 + col * 184;
              const y = 60 + row * 40;
              return (
                <g key={ch}>
                  <rect x={x} y={y} width="174" height="33" rx="6" fill={col % 2 === 0 ? '#f8fafc' : '#eff6ff'} stroke="#cbd5e1" strokeWidth="1.2" />
                  <rect x={x + 4} y={y + 4} width="26" height="25" rx="5" fill="#dc2626" />
                  <text x={x + 17} y={y + 21} textAnchor="middle" fontSize="13" fontWeight="900" fill="#ffffff">{ch}</text>
                  <text x={x + 40} y={y + 21} fontSize="12" fontWeight="800" fill="#0f172a">{word}</text>
                </g>
              );
            })}
            <rect x="386" y="300" width="358" height="86" rx="8" fill="#fffbeb" stroke="#f59e0b" strokeWidth="1.5" />
            <text x="565" y="320" textAnchor="middle" fontSize="11" fontWeight="800" fill="#92400e">
              REGLES D&apos;OR EN TRANSMISSIÓ RÀDIO (RESCAT TETRA)
            </text>
            <text x="398" y="338" fontSize="10" fontWeight="700" fill="#334155">• Prémer PTT → esperar 1 segon → parlar clar i breu</text>
            <text x="398" y="354" fontSize="10" fontWeight="700" fill="#334155">• Ordre crida: &quot;[DESTINATARI] aquí [ORIGEN], canvi&quot;</text>
            <text x="398" y="370" fontSize="10" fontWeight="700" fill="#b91c1c">• &quot;INTERROGAT&quot; (rebut?) · &quot;CORRECTE&quot; · &quot;CORRECCIÓ&quot; · &quot;FI&quot;</text>
          </svg>
        );
      }

      case 'glasgow_scale':
        return (
          <svg viewBox="0 0 760 400" className="w-full max-w-4xl mx-auto h-auto font-sans">
            <rect x="0" y="0" width="760" height="400" rx="12" fill="#ffffff" />
            <rect x="16" y="12" width="728" height="36" rx="8" fill="#1e293b" />
            <text x="380" y="35" textAnchor="middle" fontSize="14" fontWeight="800" fill="#ffffff">
              ESCALA DE COMA DE GLASGOW (GCS) · MÍN. 3 — MÀX. 15 PUNTS (Ocular 4 · Verbal 5 · Motora 6)
            </text>

            {/* OCULAR (1-4) */}
            <rect x="16" y="60" width="232" height="255" rx="10" fill="#f0f9ff" stroke="#0284c7" strokeWidth="2" />
            <rect x="16" y="60" width="232" height="32" rx="8" fill="#0284c7" />
            <text x="132" y="81" textAnchor="middle" fontSize="12" fontWeight="800" fill="#ffffff">1. OBERTURA OCULAR (1–4)</text>
            {[
              ['4', 'Espontània'],
              ['3', 'A l\'ordre verbal'],
              ['2', 'Al dolor / pressió'],
              ['1', 'Cap resposta']
            ].map(([pts, desc], i) => (
              <g key={pts}>
                <rect x="28" y={105 + i * 48} width="208" height="38" rx="6" fill="#ffffff" stroke="#bae6fd" />
                <circle cx="48" cy={124 + i * 48} r="12" fill="#0284c7" />
                <text x="48" y={128 + i * 48} textAnchor="middle" fontSize="12" fontWeight="800" fill="#ffffff">{pts}</text>
                <text x="68" y={128 + i * 48} fontSize="11.5" fontWeight="700" fill="#0f172a">{desc}</text>
              </g>
            ))}

            {/* VERBAL (1-5) */}
            <rect x="264" y="60" width="232" height="255" rx="10" fill="#f0fdf4" stroke="#16a34a" strokeWidth="2" />
            <rect x="264" y="60" width="232" height="32" rx="8" fill="#16a34a" />
            <text x="380" y="81" textAnchor="middle" fontSize="12" fontWeight="800" fill="#ffffff">2. RESPOSTA VERBAL (1–5)</text>
            {[
              ['5', 'Orientada i coherent'],
              ['4', 'Confusa / desorientada'],
              ['3', 'Paraules inapropiades'],
              ['2', 'Sons incomprensibles'],
              ['1', 'Cap resposta']
            ].map(([pts, desc], i) => (
              <g key={pts}>
                <rect x="276" y={102 + i * 41} width="208" height="33" rx="6" fill="#ffffff" stroke="#bbf7d0" />
                <circle cx="295" cy={118.5 + i * 41} r="11" fill="#16a34a" />
                <text x="295" y={122.5 + i * 41} textAnchor="middle" fontSize="11.5" fontWeight="800" fill="#ffffff">{pts}</text>
                <text x="314" y={122.5 + i * 41} fontSize="11" fontWeight="700" fill="#0f172a">{desc}</text>
              </g>
            ))}

            {/* MOTORA (1-6) */}
            <rect x="512" y="60" width="232" height="255" rx="10" fill="#fff7ed" stroke="#ea580c" strokeWidth="2" />
            <rect x="512" y="60" width="232" height="32" rx="8" fill="#ea580c" />
            <text x="628" y="81" textAnchor="middle" fontSize="12" fontWeight="800" fill="#ffffff">3. RESPOSTA MOTORA (1–6)</text>
            {[
              ['6', 'Obeeix ordres'],
              ['5', 'Localitza el dolor'],
              ['4', 'Retira al dolor (normal)'],
              ['3', 'Flexió anormal (Decortic.)'],
              ['2', 'Extensió (Descerebració)'],
              ['1', 'Cap resposta']
            ].map(([pts, desc], i) => (
              <g key={pts}>
                <rect x="524" y={98 + i * 35} width="208" height="29" rx="6" fill="#ffffff" stroke="#fed7aa" />
                <circle cx="542" cy={112.5 + i * 35} r="10" fill="#ea580c" />
                <text x="542" y={116.5 + i * 35} textAnchor="middle" fontSize="11" fontWeight="800" fill="#ffffff">{pts}</text>
                <text x="559" y={116.5 + i * 35} fontSize="10.5" fontWeight="700" fill="#0f172a">{desc}</text>
              </g>
            ))}

            {/* Gravetat TCE */}
            <rect x="16" y="328" width="232" height="58" rx="8" fill="#dcfce7" stroke="#16a34a" strokeWidth="1.5" />
            <text x="132" y="352" textAnchor="middle" fontSize="12" fontWeight="800" fill="#166534">TCE LLEU: 13 – 15 punts</text>
            <text x="132" y="370" textAnchor="middle" fontSize="10" fontWeight="600" fill="#15803d">Vigilància i reavaluació periòdica</text>

            <rect x="264" y="328" width="232" height="58" rx="8" fill="#fef9c3" stroke="#ca8a04" strokeWidth="1.5" />
            <text x="380" y="352" textAnchor="middle" fontSize="12" fontWeight="800" fill="#854d0e">TCE MODERAT: 9 – 12 punts</text>
            <text x="380" y="370" textAnchor="middle" fontSize="10" fontWeight="600" fill="#a16207">Trasllat urgent · Suport oxigen</text>

            <rect x="512" y="328" width="232" height="58" rx="8" fill="#fee2e2" stroke="#dc2626" strokeWidth="2" />
            <text x="628" y="352" textAnchor="middle" fontSize="12" fontWeight="800" fill="#991b1b">TCE GREU / COMA: ≤ 8 punts</text>
            <text x="628" y="370" textAnchor="middle" fontSize="10" fontWeight="800" fill="#dc2626">ALERTA: Aïllar via aèria (Intubar!)</text>
          </svg>
        );

      case 'douglas_beaufort_scales': {
        const douglas = [
          ['0', 'Calma (mar plana)', '0 m', '#eff6ff'],
          ['1', 'Arrissada', '0 – 0,1 m', '#eff6ff'],
          ['2', 'Marejol', '0,1 – 0,5 m', '#dbeafe'],
          ['3', 'Maror', '0,5 – 1,25 m', '#dbeafe'],
          ['4', 'Forta maror', '1,25 – 2,5 m', '#fef9c3'],
          ['5', 'Mar gruixuda (LÍMIT!)', '2,5 – 4 m', '#fee2e2'],
          ['6', 'Molt gruixuda', '4 – 6 m', '#fecaca'],
          ['7', 'Arborada', '6 – 9 m', '#fca5a5'],
          ['8', 'Muntanyosa', '9 – 14 m', '#f87171'],
          ['9', 'Enorme', '> 14 m', '#ef4444']
        ];
        return (
          <svg viewBox="0 0 760 400" className="w-full max-w-4xl mx-auto h-auto font-sans">
            <rect x="0" y="0" width="760" height="400" rx="12" fill="#ffffff" />
            <rect x="16" y="12" width="728" height="36" rx="8" fill="#0369a1" />
            <text x="380" y="35" textAnchor="middle" fontSize="14" fontWeight="800" fill="#ffffff">
              ESCALA DE DOUGLAS (ESTAT DE LA MAR) · LLINDAR OPERATIU BOMBERS (&gt; 2,5 m)
            </text>
            {douglas.map(([g, nom, alt, bg], idx) => {
              const col = idx < 5 ? 0 : 1;
              const row = idx % 5;
              const x = 18 + col * 370;
              const y = 62 + row * 48;
              const isDanger = Number(g) >= 5;
              return (
                <g key={g}>
                  <rect x={x} y={y} width="354" height="40" rx="7" fill={bg} stroke={isDanger ? '#dc2626' : '#93c5fd'} strokeWidth={isDanger ? '1.8' : '1.2'} />
                  <circle cx={x + 22} cy={y + 20} r="13" fill={isDanger ? '#dc2626' : '#0284c7'} />
                  <text x={x + 22} y={y + 25} textAnchor="middle" fontSize="13" fontWeight="900" fill="#ffffff">{g}</text>
                  <text x={x + 46} y={y + 25} fontSize="12" fontWeight="800" fill={Number(g) >= 8 ? '#ffffff' : '#0f172a'}>{nom}</text>
                  <text x={x + 340} y={y + 25} textAnchor="end" fontSize="12" fontWeight="800" fill={Number(g) >= 8 ? '#ffffff' : '#1e3a8a'}>{alt}</text>
                </g>
              );
            })}
            <rect x="18" y="312" width="724" height="74" rx="8" fill="#fef2f2" stroke="#dc2626" strokeWidth="2" />
            <text x="380" y="334" textAnchor="middle" fontSize="12" fontWeight="800" fill="#991b1b">
              CRITERI D&apos;INTERVENCIÓ MAN.SVMN.001: NO ESPECIALISTES NO ENTREN A L&apos;AIGUA SI:
            </text>
            <text x="380" y="354" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="#7f1d1d">
              1) Mar amb onatge &gt; 2,5 m (Douglas ≥ 5)   ·   2) Rius/aigües braves Grau &gt; 3   ·   3) Durant desembossaments
            </text>
            <text x="380" y="373" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="#0369a1">
              Recorda: Escala de Douglas mesura l&apos;estat de la MAR (0–9) | Escala de Beaufort mesura la força del VENT (0–12)
            </text>
          </svg>
        );
      }

      case 'start_triage_algorithm':
        return (
          <svg viewBox="0 0 760 360" className="w-full max-w-4xl mx-auto h-auto font-sans">
            <rect x="0" y="0" width="760" height="360" rx="12" fill="#ffffff" />
            <rect x="16" y="12" width="728" height="36" rx="8" fill="#991b1b" />
            <text x="380" y="35" textAnchor="middle" fontSize="14" fontWeight="800" fill="#ffffff">
              ALGORITME DE TRIATGE START (RPM: Respiració · Perfusió · Mental) — &lt; 60 s PER VÍCTIMA
            </text>
            {/* Pas 1 */}
            <rect x="25" y="70" width="150" height="65" rx="8" fill="#f8fafc" stroke="#334155" strokeWidth="2" />
            <text x="100" y="98" textAnchor="middle" fontSize="12" fontWeight="800" fill="#0f172a">1. Pot caminar?</text>
            <text x="100" y="116" textAnchor="middle" fontSize="10" fill="#475569">(Crida inicial)</text>
            <line x1="100" y1="135" x2="100" y2="185" stroke="#16a34a" strokeWidth="2.5" />
            <rect x="35" y="185" width="130" height="44" rx="8" fill="#16a34a" />
            <text x="100" y="212" textAnchor="middle" fontSize="12" fontWeight="900" fill="#ffffff">SÍ → VERD (III)</text>

            {/* Fletxa 1 -> 2 */}
            <line x1="175" y1="102" x2="215" y2="102" stroke="#334155" strokeWidth="2.5" />
            <text x="195" y="95" textAnchor="middle" fontSize="10" fontWeight="800" fill="#dc2626">NO</text>

            {/* Pas 2 */}
            <rect x="215" y="70" width="160" height="65" rx="8" fill="#f8fafc" stroke="#334155" strokeWidth="2" />
            <text x="295" y="95" textAnchor="middle" fontSize="12" fontWeight="800" fill="#0f172a">2. Respira?</text>
            <text x="295" y="113" textAnchor="middle" fontSize="9.5" fill="#475569">Si NO → obrir via aèria</text>
            <line x1="295" y1="135" x2="295" y2="185" stroke="#0f172a" strokeWidth="2.5" />
            <rect x="220" y="185" width="150" height="44" rx="8" fill="#0f172a" />
            <text x="295" y="212" textAnchor="middle" fontSize="11.5" fontWeight="900" fill="#ffffff">NO respira → NEGRE</text>

            {/* Fletxa 2 -> 3 */}
            <line x1="375" y1="102" x2="415" y2="102" stroke="#334155" strokeWidth="2.5" />
            <text x="395" y="95" textAnchor="middle" fontSize="10" fontWeight="800" fill="#16a34a">SÍ</text>

            {/* Pas 3 */}
            <rect x="415" y="70" width="150" height="65" rx="8" fill="#f8fafc" stroke="#334155" strokeWidth="2" />
            <text x="490" y="95" textAnchor="middle" fontSize="12" fontWeight="800" fill="#0f172a">3. FR &gt; 30 rpm?</text>
            <text x="490" y="113" textAnchor="middle" fontSize="9.5" fill="#475569">(o &lt; 10 rpm)</text>
            <line x1="490" y1="135" x2="490" y2="185" stroke="#dc2626" strokeWidth="2.5" />
            <rect x="422" y="185" width="136" height="44" rx="8" fill="#dc2626" />
            <text x="490" y="212" textAnchor="middle" fontSize="12" fontWeight="900" fill="#ffffff">SÍ → VERMELL (I)</text>

            {/* Fletxa 3 -> 4 */}
            <line x1="565" y1="102" x2="595" y2="102" stroke="#334155" strokeWidth="2.5" />
            <text x="580" y="95" textAnchor="middle" fontSize="10" fontWeight="800" fill="#16a34a">≤30</text>

            {/* Pas 4 & 5 */}
            <rect x="595" y="70" width="145" height="65" rx="8" fill="#f8fafc" stroke="#334155" strokeWidth="2" />
            <text x="667" y="93" textAnchor="middle" fontSize="11" fontWeight="800" fill="#0f172a">4. Ompliment &gt; 2 s</text>
            <text x="667" y="109" textAnchor="middle" fontSize="10" fontWeight="700" fill="#475569">o NO pols radial?</text>
            <text x="667" y="124" textAnchor="middle" fontSize="9.5" fill="#dc2626">SÍ → VERMELL (I)</text>

            <line x1="667" y1="135" x2="667" y2="170" stroke="#334155" strokeWidth="2.5" />
            <rect x="595" y="170" width="145" height="62" rx="8" fill="#f8fafc" stroke="#334155" strokeWidth="2" />
            <text x="667" y="192" textAnchor="middle" fontSize="11" fontWeight="800" fill="#0f172a">5. Ordres senzilles?</text>
            <text x="667" y="209" textAnchor="middle" fontSize="10" fontWeight="800" fill="#dc2626">NO → VERMELL (I)</text>
            <text x="667" y="224" textAnchor="middle" fontSize="10" fontWeight="800" fill="#ca8a04">SÍ → GROC (II)</text>

            <rect x="25" y="258" width="715" height="80" rx="8" fill="#fefce8" stroke="#eab308" strokeWidth="1.5" />
            <text x="382" y="280" textAnchor="middle" fontSize="11.5" fontWeight="800" fill="#854d0e">
              RECORDATORI D&apos;EXAMEN START:
            </text>
            <text x="382" y="300" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="#334155">
              • Només es fan 2 maniobres salvadores durant el triatge: 1) Obrir via aèria (PLS/Guedel) i 2) Comprimir hemorràgia exsanguinant.
            </text>
            <text x="382" y="319" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="#b91c1c">
              • MAI es fa RCP durant un triatge START d&apos;IMV! (Si no respira després d&apos;obrir via aèria → NEGRE).
            </text>
          </svg>
        );

      case 'four_stroke_engine': {
        const strokes = [
          { n: '1', name: 'ADMISSIÓ', dir: 'Pistó ↓ (PMS → PMI)', adm: 'OBERTA', esc: 'Tancada', bg: '#eff6ff', border: '#2563eb', badge: '#2563eb', deg: '0° – 180°', desc: 'Entra aire (Dièsel) o mescla (Otto)' },
          { n: '2', name: 'COMPRESSIÓ', dir: 'Pistó ↑ (PMI → PMS)', adm: 'Tancada', esc: 'Tancada', bg: '#fefce8', border: '#ca8a04', badge: '#ca8a04', deg: '180° – 360°', desc: 'Augmenta P i Tª dins del cilindre' },
          { n: '3', name: 'EXPLOSIÓ / EXPANSIÓ', dir: 'Pistó ↓ (Temps motriu!)', adm: 'Tancada', esc: 'Tancada', bg: '#fef2f2', border: '#dc2626', badge: '#dc2626', deg: '360° – 540°', desc: 'Guspira (Otto) o injecció (Dièsel)' },
          { n: '4', name: 'EXPULSIÓ DE FUMS', dir: 'Pistó ↑ (Escapament)', adm: 'Tancada', esc: 'OBERTA', bg: '#f1f5f9', border: '#475569', badge: '#475569', deg: '540° – 720°', desc: 'Surten els gasos cremats pel tub' },
        ];
        const matrix = [
          ['CILINDRE 1', 'Admissió', 'Compressió', 'EXPLOSIÓ', 'Expulsió fums'],
          ['CILINDRE 3', 'Expulsió fums', 'Admissió', 'Compressió', 'EXPLOSIÓ'],
          ['CILINDRE 4', 'EXPLOSIÓ', 'Expulsió fums', 'Admissió', 'Compressió'],
          ['CILINDRE 2', 'Compressió', 'EXPLOSIÓ', 'Expulsió fums', 'Admissió'],
        ];
        const phaseColors = {
          'Admissió': { bg: '#dbeafe', fg: '#1d4ed8' },
          'Compressió': { bg: '#fef9c3', fg: '#a16207' },
          'EXPLOSIÓ': { bg: '#fee2e2', fg: '#b91c1c' },
          'Expulsió fums': { bg: '#e2e8f0', fg: '#334155' },
        };
        return (
          <svg viewBox="0 0 760 400" className="w-full max-w-4xl mx-auto h-auto font-sans">
            <rect x="0" y="0" width="760" height="400" rx="12" fill="#ffffff" />
            <rect x="16" y="12" width="728" height="34" rx="8" fill="#0f172a" />
            <text x="380" y="34" textAnchor="middle" fontSize="13.5" fontWeight="800" fill="#ffffff">
              MOTOR DE 4 TEMPS (2 VOLTES CIGONYAL = 720°) · ORDRE D&apos;ENCESA: 1 – 3 – 4 – 2
            </text>

            {/* 4 targetes superiors */}
            {strokes.map((st, idx) => {
              const x = 16 + idx * 184;
              return (
                <g key={st.n}>
                  <rect x={x} y="56" width="176" height="132" rx="8" fill={st.bg} stroke={st.border} strokeWidth="2" />
                  <rect x={x} y="56" width="176" height="28" rx="7" fill={st.badge} />
                  <text x={x + 88} y="75" textAnchor="middle" fontSize="11" fontWeight="900" fill="#ffffff">
                    {st.n}. {st.name}
                  </text>
                  <text x={x + 88} y="102" textAnchor="middle" fontSize="10.5" fontWeight="800" fill="#0f172a">{st.dir}</text>
                  <text x={x + 88} y="120" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="#334155">
                    Adm: {st.adm} | Esc: {st.esc}
                  </text>
                  <text x={x + 88} y="138" textAnchor="middle" fontSize="9.5" fontWeight="800" fill={st.badge}>{st.deg}</text>
                  <text x={x + 88} y="160" textAnchor="middle" fontSize="9" fontWeight="600" fill="#475569">{st.desc}</text>
                </g>
              );
            })}

            {/* Matriu Ordre 1-3-4-2 */}
            <text x="380" y="212" textAnchor="middle" fontSize="12" fontWeight="800" fill="#0f172a">
              TAULA DE FASES EN MOTOR DE 4 CILINDRES (ORDRE D&apos;ENCESA 1 – 3 – 4 – 2)
            </text>
            {['CILINDRE (1-3-4-2)', 'FASE 1 (0°–180°)', 'FASE 2 (180°–360°)', 'FASE 3 (360°–540°)', 'FASE 4 (540°–720°)'].map((h, cIdx) => {
              const cw = cIdx === 0 ? 156 : 143;
              const cx = cIdx === 0 ? 16 : 172 + (cIdx - 1) * 143;
              return (
                <g key={h}>
                  <rect x={cx} y="222" width={cw} height="28" fill="#1e293b" stroke="#ffffff" strokeWidth="1" />
                  <text x={cx + cw / 2} y="240" textAnchor="middle" fontSize="9.5" fontWeight="800" fill="#ffffff">{h}</text>
                </g>
              );
            })}
            {matrix.map((row, rIdx) =>
              row.map((cell, cIdx) => {
                const cw = cIdx === 0 ? 156 : 143;
                const cx = cIdx === 0 ? 16 : 172 + (cIdx - 1) * 143;
                const ry = 250 + rIdx * 32;
                const style = phaseColors[cell];
                const bg = cIdx === 0 ? '#f8fafc' : style ? style.bg : '#ffffff';
                const fg = cIdx === 0 ? '#0f172a' : style ? style.fg : '#0f172a';
                return (
                  <g key={`${rIdx}-${cIdx}`}>
                    <rect x={cx} y={ry} width={cw} height="32" fill={bg} stroke="#cbd5e1" strokeWidth="1" />
                    <text x={cx + cw / 2} y={ry + 20} textAnchor="middle" fontSize="10.5" fontWeight="800" fill={fg}>
                      {cell}
                    </text>
                  </g>
                );
              })
            )}
            <text x="380" y="392" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="#475569">
              Sempre hi ha 1 cilindre en explosió (temps motriu) a cada mitja volta (180°) · 1 volta arbre de lleves = 2 voltes de cigonyal
            </text>
          </svg>
        );
      }

      default:
        return null;
    }
  };

  return (
    <figure className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 shadow-sm">
      <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-3">
        <Compass className="w-4 h-4 text-red-500" />
        <span>Esquema Tècnic Visual — {title}</span>
      </div>

      <div data-diagram-canvas="true" className="rounded-xl bg-slate-50 dark:bg-slate-950/70 border border-slate-100 dark:border-slate-800/80 p-4 flex items-center justify-center">
        {customSvg ? <div dangerouslySetInnerHTML={{ __html: customSvg }} /> : renderBuiltInDiagram()}
      </div>

      {caption && (
        <figcaption className="mt-3 text-sm text-center text-slate-600 dark:text-slate-400 leading-relaxed">
          {caption}
        </figcaption>
      )}
    </figure>
  );
}
