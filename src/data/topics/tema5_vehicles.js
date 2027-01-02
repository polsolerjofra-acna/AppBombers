export const tema5Vehicles = {
  id: 'tema-18',
  number: 18,
  code: 'MAN.EQIP.000',
  title: "Vehicles d'intervenció en emergències",
  category: 'Manual Operatiu SGO — Flota i Mitjans Aeris',
  estimatedMinutes: 45,
  importance: {
    title: "Radar d'Examen — Tema 18 (MAN.EQIP.000 V.1): Vehicles i Mitjans Aeris",
    frequency: 'Molt Alta (3-5 preguntes per examen sobre codis X.YY.ZZ, litres de cisterna i RD 836/2012)',
    summary:
      "Manual de 7 capítols que regula tota la flota terrestre, aèria i aquàtica de Bombers de la Generalitat. Inclou 4 pàgines de desenvolupament seguint l'índex oficial del PDF + 2 pàgines finals de Resum Executiu amb totes les taules de litres, codis i pesos.",
    hotTopics: [
      'Cap. 1-2: Codificació numèrica de 5 xifres X.YY.ZZ (X=Regió/Divisió, YY=Unitat/Parc, ZZ=Tipus de vehicle) i §2.3 Mitjans aquàtics (llanxes ràpides de rescat, motos d’aigua en adquisició, embarcacions semirígides/rígides).',
      'Cap. 3: Autobombes BUL (1.000–1.650 L), BUP (3.000–4.000 L), BRP (3.000–4.000 L 4×4) i BNP (7.000–10.000 L, bomba fins a 5.000 L/min a 10 bar, 500–1.000 L escumogen).',
      'Cap. 4: Autoescales AEA (20 a 42 m, sense braç articulat vs. amb braç articulat) i els 2 modes de grua de l’AEA (Grua pesada vs. Grua lleugera), FSV i FRQ/NRBQ.',
      'Cap. 5: Vehicles sanitaris segons RD 836/2012 i Ordre PRE/1435/2013 (A1, A2, B=SVB, C=SVA i VIR = 1 TES + 1 Metge/sa), Comandament (UCL, UCM, UCP) i Logístics (UPC, transport material, logístiques, vehicles de gran càrrega).',
      'Cap. 6-7: Mitjans aeris (Helicòpters 500–1.500 L vs. Avions 3.000–6.000 L) i Revisió diària (ralentí en fred, prova bomba, seguretat passiva i neteja postoperativa).'
    ],
    traps: [
      'Confondre l’ordre dels dígits X.YY.ZZ: el primer dígit (X) és la Regió/Divisió, els dos centrals (YY) la Unitat/Parc i els dos últims (ZZ) el Tipus de vehicle.',
      'Creure que Grua pesada i Grua lleugera són dos camions grua diferents: són DOS MODES de funcionament d’una Autoescala (AEA) (§4.2.1)! (Els camions amb grua són a §5.3.4 Vehicles de gran càrrega.)',
      'Confondre la capacitat d’aigua d’un helicòpter d’extinció (500 a 1.500 L) amb la d’un avió d’extinció (3.000 a 6.000 L).'
    ]
  },
  pages: [
    {
      pageNumber: 1,
      shortLabel: 'Pàg. 1 · Cap. 1-3 Autobombes',
      title: '1–3. Codificació X.YY.ZZ, Tipologia General i Vehicles Autobomba (BUL, BUP, BRP, BNP)',
      subtitle: 'Sistema d’identificació operativa de 5 xifres i característiques tècniques de les 4 autobombes.',
      blocks: [
        {
          type: 'mnemonic',
          variant: 'formula',
          title: '1. Codificació Oficial dels Vehicles de Bombers (X . YY . ZZ)',
          formula: 'X (1 dígit: Regió d’Emergències)  .  YY (2 dígits: Parc)  .  ZZ (2 dígits: Tipus de Vehicle)',
          variables: [
            { symbol: 'X', meaning: 'Regió d’Emergències a la qual pertany el vehicle (1 dígit)' },
            { symbol: 'YY', meaning: 'Codi del Parc de Bombers dins de la Regió (2 dígits)' },
            { symbol: 'ZZ', meaning: 'Tipus funcional i número d’ordre del vehicle (2 dígits: autobomba, autoescala, furgó...)' }
          ],
          trick:
            'Memoritza de gran a petit: REGIÓ (X) → PARC (YY) → VEHICLE (ZZ). Exemple del manual: el vehicle 3.20.11 pertany a la Regió 3, Parc 20, Tipus de vehicle 11.',
          example: 'Si el tribunal pregunta què indiquen les dues xifres centrals (YY) del codi 4.15.30: indiquen el PARC de bombers (Parc 15 de la Regió 4).'
        },
        {
          type: 'table',
          title: '3. Classificació Oficial dels Vehicles Autobomba (MAN.EQIP.000 Capítol 3)',
          subtitle: 'Capacitats de cisterna d’aigua, xassís, bomba combinada i ús operatiu principal',
          headers: ['Sigla i Nom Oficial', 'Capacitat Cisterna d’Aigua', 'Xassís i Tracció', 'Dotació i Funció Principal'],
          rows: [
            ['3.2. BUL (Bomba Urbana Lleugera)', '1.000 – 1.650 litres (taula p. 7: 1.000 L)', '4×2 (alguns models 4×4)', '3 a 6 bombers. Compacte per a nuclis urbans densos i carrers estrets; primers atacs.'],
            ['3.3. BUP (Bomba Urbana Pesada)', '3.000 – 4.000 litres (taula p. 7: 4.000 L)', '4×2 (alguns models 4×4)', '3 a 6 bombers. Incendis estructurals, accidents de trànsit, rescat urbà i funció de "camió llançadora".'],
            ['3.4. BRP (Bomba Rural Pesada)', '3.000 – 4.000 litres (taula p. 7: 3.000 L)', '4×4 reforçada, suspensió elevada', '3 a 6 bombers. Polivalent (urbà, rural, forestal). Mànegues especialment de 25 mm, ruixadors d’autoprotecció i barres antibolcada.'],
            ['3.5. BNP (Bomba Nodrissa Pesada)', '7.000 – 10.000 litres (taula p. 7: 10.000 L)', '4×2 o 6×4', '2 a 3 bombers. Bomba fins a 5.000 L/min a 10 bar, 500–1.000 L escumogen multiexpansió i AR (baixa, mitja i alta expansió).']
          ],
          footnote: 'Totes les autobombes munten bomba centrífuga d’alta i baixa pressió. §2.3 Mitjans aquàtics: llanxes ràpides de rescat, motos d’aigua (en adquisició) i embarcacions semirígides o rígides.'
        },
        {
          type: 'text',
          heading: 'No confondre! BUP vs. BRP i BUL vs. BNP',
          paragraphs: [
            "• BUP vs. BRP: Totes dues porten 3.000–4.000 L d'aigua, però la BUP és 4×2 (alguns 4×4) urbana, mentre que la BRP és 4×4 reforçada amb mànegues especialment de 25 mm, ruixadors d'autoprotecció i barres de protecció per bolcada.",
            "• BUL vs. BNP: La BUL és compacta (1.000–1.650 L, 3–6 bombers) per a carrers estrets; la BNP és pesant (7.000–10.000 L, 2–3 bombers, 4×2 o 6×4) amb bomba fins a 5.000 L/min a 10 bar i 500–1.000 L d'escumogen multiexpansió i AR."
          ]
        },
        {
          type: 'visualGuide',
          code: 'MAN.EQIP.000 · §2.1',
          title: 'Tipologia i Capacitats de Vehicles Terrestres',
          imageSrc: '/manual-figures/t18_vehicles_terrestres.jpg',
          imageAlt: 'Taula resum i imatges dels principals vehicles terrestres de Bombers: BUL, BUP, BRP, BNP, FSV, FRQ, AEA, UPC i AMB',
          sourceLabel: 'Imatge oficial: MAN.EQIP.000 v.1 (pàg. 7) — Vehicles',
          metrics: [
            { value: 'BUL: 1.000 L', label: 'Urbana lleugera' },
            { value: 'BRP: 3.000 L', label: 'Rural pesant 4×4' },
            { value: 'BUP: 4.000 L', label: 'Urbana pesada' },
            { value: 'BNP: 10.000 L', label: 'Nodrissa pesada' }
          ],
          example: 'La BUP està pensada per a urbà amb 4.000 L; la BRP combina 3.000 L amb tracció 4×4 per a àmbit urbà i forestal; la BNP reforça l’aigua en grans sinistres.',
          keyPoint: 'Memoritza les 4 capacitats de referència: BUL 1.000 · BRP 3.000 · BUP 4.000 · BNP 10.000 L!'
        }
      ]
    },
    {
      pageNumber: 2,
      shortLabel: 'Pàg. 2 · Cap. 4 Especials',
      title: '4. Vehicles Especials: Autoescales (AEA), Modes de Grua, FSV i NRBQ',
      subtitle: 'Autoescales de 20 a 42 m (sense/amb braç articulat), grua pesada i lleugera com a modes de l’AEA, FSV i FRQ.',
      blocks: [
        {
          type: 'table',
          title: '4.1–4.4. Catàleg de Vehicles Especials d’Intervenció (MAN.EQIP.000 Capítol 4)',
          subtitle: 'Prestacions tècniques i diferències operatives exigides a l’examen',
          headers: ['Vehicle Especial', 'Abast / Característiques Tècniques', 'Equipament i Funció Operativa'],
          rows: [
            ['4.2. AEA (Autoescala Automàtica)', 'Alçada útil entre 20 i 42 m. Tipologies: 1) Sense braç articulat (trams rígids) i 2) Amb braç articulat (trams rígids i articulats).', 'Salvament en alçada, rescat amb llitera, extinció (monitor integrat opcional), sanejament, obertura d’habitatges, pont entre zones i estabilitzadors extensibles.'],
            ['4.2.1. AEA en mode GRUA PESADA', 'Primer tram d’escala amb la resta de trams totalment recollits.', 'Només en casos d’emergència (l’AEA no està dissenyada per moure càrregues!).'],
            ['4.2.1. AEA en mode GRUA LLEUGERA', 'Tot el braç d’escala subjectant la càrrega a l’extrem de l’últim tram.', 'Elevació i salvament de càrregues lleugeres. (Els camions amb grua de gran elevació són a §5.3.4 Vehicles de gran càrrega.)'],
            ['4.3. FSV (Furgó de Salvament)', 'Gran quantitat de material en calaixos, prestatgeries i safates extensibles.', 'Eines hidràuliques d’excarceració (talladores, separadores, bombes), elevadors pneumàtics, eines manuals/elèctriques, trípodes, llums, cordes i material de treballs verticals/espais confinats (salvament atrapats, excarceració, estructures col·lapsades).'],
            ['4.4. Vehicles de risc químic (FRQ / NRBQ)', 'Unitats tipus furgó operades per personal amb formació específica en riscos tecnològics.', 'Equips de detecció i mesura (sensors, detectors, kits anàlisi ràpida), vestits de protecció tipus 1, sistemes de descontaminació ràpida i materials de contenció o transvasament de fuites.']
          ],
          footnote: 'No confondre! Grua pesada i grua lleugera (§4.2.1) són DOS MODES DE FUNCIONAMENT d’una Autoescala (AEA), NO dos tipus de camions grua!'
        }
      ]
    },
    {
      pageNumber: 3,
      shortLabel: 'Pàg. 3 · Cap. 5 Sanitaris i Comand.',
      title: '5. Vehicles Sanitaris (RD 836/2012), de Comandament (UCL/UCM/UCP) i Logístics',
      subtitle: 'Classificació estatal d’ambulàncies (RD 836/2012 i Ordre PRE/1435/2013), unitats de comandament i suport logístic.',
      blocks: [
        {
          type: 'table',
          title: '5.1. Classificació Oficial dels Vehicles Sanitaris (RD 836/2012 i Ordre PRE/1435/2013)',
          subtitle: 'Taula literal del manual MAN.EQIP.000 (p. 18–19)',
          headers: ['Classe / Tipus', 'Funció', 'Personal (Taula oficial p. 18–19)'],
          rows: [
            ['A1 o convencionals', 'Transport de pacients en llitera (no urgent)', '1 Tècnic/a Emergències Sanitàries (TES)'],
            ['A2 o transport col·lectiu', 'Transport no urgent', '1 Tècnic/a Emergències Sanitàries (TES)'],
            ['B (SVB)', 'Suport vital bàsic', '2 Tècnics Emergències Sanitàries (TES)'],
            ['C (SVA)', 'Suport vital avançat', '1 TES + 1 Infermer/a (+1 Metge/sa)'],
            ['VIR (Vehicle d’intervenció ràpida)', 'Atenció sanitària in situ, no transport', '1 TES + 1 Metge/sa']
          ],
          footnote: '*Hi ha consideracions especials per a voluntaris, Creu Roja Espanyola i militars. Truc: A1/A2 = 1 TES | B = 2 TES | C = 1 TES + 1 Infermer/a (+1 Metge/sa) | VIR = 1 TES + 1 Metge/sa.'
        },
        {
          type: 'table',
          title: '5.2. Vehicles de Comandament i 5.3. Vehicles Logístics i de Personal',
          subtitle: 'Unitats de coordinació operativa i transport (Seccions 5.2 i 5.3 de MAN.EQIP.000)',
          headers: ['Sigla', 'Nom Oficial al Manual', 'Funció dins del Dispositiu d’Emergència'],
          rows: [
            ['UCL', 'Unitat de Comandament Lleugera', 'Vehicle lleuger (SUV / 4×4) del cap de guàrdia o comandament per a desplaçament ràpid, valoració inicial i constitució d’un CCA bàsic.'],
            ['UCM', 'Unitat de Comandament Mitjana', 'Furgó adaptat amb taula de treball, comunicacions RESCAT múltiples, pantalles SIG i espai per reunir els comandaments del CCA en emergències mitjanes.'],
            ['UCP', 'Unitat de Comandament Pesant', 'Camió o mòdul desplegable de gran superfície amb sala de crisi, estació meteorològica, servidors GIS i comunicacions satèl·lit per a Grans Emergències (GIF, PLASEQCAT).'],
            ['UPC', 'Unitat de Personal i Càrrega', 'Pick-up 4×4 o furgó mixt per al transport de personal (relleus, GRAF, EPAF) i material lleuger o avituallament.']
          ],
          footnote: 'Gradació dels vehicles de comandament segons la magnitud del sinistre: UCL (Lleugera) → UCM (Mitjana) → UCP (Pesant).'
        },
        {
          type: 'text',
          heading: 'No confondre! Classe B (SVB) vs. Classe C (SVA) vs. VIR (RD 836/2012)',
          paragraphs: [
            "• Classe A1 / A2: NO assistencials (A1 = llitera individual sense assistència en ruta; A2 = transport col·lectiu).",
            "• Classe B (SVB) vs. Classe C (SVA): La Classe B dona Suport Vital Bàsic; la Classe C és una UVI mòbil de Suport Vital Avançat (metge/infermer, respirador, desfibril·lador).",
            "• VIR (Vehicle d'Intervenció Ràpida): Porta l'equip sanitari i material SVA fins a l'emergència molt ràpidament, però NO pot traslladar pacients en llitera."
          ]
        }
      ]
    },
    {
      pageNumber: 4,
      shortLabel: 'Pàg. 4 · Cap. 6-7 Aeris i Revisió',
      title: '6–7. Mitjans Aeris (MAER: Helicòpters i Avions) i Revisió Diària Operativa',
      subtitle: 'Capacitats de descàrrega d’aigua (500-1.500 L vs. 3.000-6.000 L) i protocol de canvi de torn.',
      blocks: [
        {
          type: 'table',
          title: '6. Classificació i Capacitats dels Mitjans Aeris (MAER) de Bombers',
          subtitle: 'Comparativa entre ala rotatòria (helicòpters) i ala fixa (avions) segons Capítol 6 de MAN.EQIP.000',
          headers: ['Mitjà Aeri', 'Capacitat d’Aigua / Escumant', 'Sistema de Càrrega i Descàrrega', 'Funcions Principals'],
          rows: [
            ['6.1. Helicòpters d’extinció', '500 a 1.500 litres', 'Recollida d’aigua en basses, rius, piscines o dipòsits instal·lats (helibases).', 'Màxima precisió en descàrregues; possibilitat de transportar brigades lleugeres a peu de foc.'],
            ['6.1. Avions d’extinció', '3.000 a 6.000 litres', 'Descàrregues d’aigua o retardants des de l’aire.', 'Principalment en grans incendis forestals o zones obertes (franges retardant, refredament, protecció puntual).']
          ],
          footnote: 'Xifres clau d’examen: Helicòpter = 500 a 1.500 L | Avió = 3.000 a 6.000 L. §6.2 Helicòpters de salvament: grua de rescat, cabina adaptada i capacitat sanitària.'
        },
        {
          type: 'text',
          heading: '7. Consideracions Operatives i Revisió Diària (§7.2)',
          paragraphs: [
            "La revisió diària es realitza a l'inici de la jornada per comprovar l'estat bàsic del vehicle, elements de seguretat passiva i accessos (portes, calaixos, persianes).",
            "Passos oficials (§7.2): 1) Inspecció visual inicial (exterior i interior abans d'engegar per detectar fuites o anomalies); 2) Comprovacions mecàniques bàsiques (amb el vehicle en marxa i sense accelerar en fred, uns minuts al ralentí; comprovar absència de llums d'error; prova del sistema de bomba d'aigua); 3) Revisions estructurals i seguretat passiva (accessos, elements mòbils, carrosseria, entapissats, graons, gomes d'estanqueïtat i mànecs d'accés); 4) Revisió del material transportat i neteja postoperativa (eliminar brutícia, productes químics o sutge en acabar un servei)."
          ]
        }
      ]
    },
    {
      pageNumber: 5,
      isSummary: true,
      shortLabel: 'Pàg. 5 · 📌 Resum 1/2 (Xifres)',
      title: 'Resum Final (1/2): Taula Mestra de Capacitats, Codis i Dimensions (MAN.EQIP.000)',
      subtitle: 'Totes les xifres de litres, metres i codis del Tema 18 concentrades per al repàs final.',
      blocks: [
        {
          type: 'table',
          title: 'Síntesi Numèrica Imprescindible d’Examen — Tema 18 (Vehicles d’Intervenció)',
          subtitle: 'Els 12 valors oficials del manual MAN.EQIP.000 que has de saber de memòria',
          headers: ['Vehicle / Sistema', 'Valor Oficial Exacte (MAN.EQIP.000)', 'Clau Operativa'],
          rows: [
            ['1. Codi Numèric X.YY.ZZ (§1.4)', '5 dígits: X (Regió/Divisió) . YY (Unitat/Parc) . ZZ (Tipus de vehicle)', 'Exemple: 3.20.11 → Regió 3, Parc 20, Tipus 11'],
            ['2. Cisterna BUL (§3.2)', '1.000 a 1.650 litres (taula p. 7: 1.000 L)', '3–6 bombers · 4×2 (alguns 4×4) · Carrers estrets'],
            ['3. Cisterna BUP (§3.3)', '3.000 a 4.000 litres (taula p. 7: 4.000 L)', '3–6 bombers · 4×2 (alguns 4×4) · Incendis i salvament urbà'],
            ['4. Cisterna BRP (§3.4)', '3.000 a 4.000 litres (taula p. 7: 3.000 L)', '3–6 bombers · 4×4 · Mànegues 25 mm · Ruixadors autoprotecció'],
            ['5. Cisterna BNP (§3.5)', '7.000 a 10.000 litres (taula p. 7: 10.000 L)', '2–3 bombers · 5.000 L/min a 10 bar · 500–1.000 L escumogen'],
            ['6. Abast d’Alçada AEA (§4.2)', '20 a 42 metres', 'Tipologies: sense braç articulat vs. amb braç articulat'],
            ['7. Capacitat Helicòpters (§6.1)', '500 a 1.500 litres', 'Descàrrega precisa i transport brigades lleugeres'],
            ['8. Capacitat Avions (§6.1)', '3.000 a 6.000 litres', 'Aigua o retardants en grans incendis forestals'],
            ['9. Ambulàncies No Assistencials (§5.1)', 'A1 (1 TES) i A2 (1 TES)', 'RD 836/2012 i Ordre PRE/1435/2013'],
            ['10. Ambulàncies Assistencials i VIR (§5.1)', 'B = 2 TES · C = 1 TES + 1 Inf. (+1 Metge/sa) · VIR = 1 TES + 1 Metge/sa', 'VIR: atenció sanitària in situ, no transport'],
            ['11. Vehicles de Comandament (§5.2)', 'UCL (Lleugera) | UCM (Mitjana) | UCP (Pesada)', 'Desplegament progressiu del CCA'],
            ['12. Suport Logístic (§5.3) i Aquàtics (§2.3)', 'UPC, transport material, logístiques, gran càrrega (grua)', 'Aquàtics: llanxes ràpides, motos d’aigua, semirígides/rígides']
          ],
          footnote: 'Pàgina 1 de 2 del Resum Executiu del Tema 18 (MAN.EQIP.000).'
        }
      ]
    },
    {
      pageNumber: 6,
      isSummary: true,
      shortLabel: 'Pàg. 6 · 📌 Resum 2/2 (Punts Clau)',
      title: 'Resum Final (2/2): Sigles Oficials, Diferències Clau i Paranys del Tribunal',
      subtitle: 'Guia ràpida per no confondre cap sigla ni tipologia de vehicle al test.',
      blocks: [
        {
          type: 'mnemonic',
          variant: 'mnemonic',
          title: 'Regles Mnemotècniques per Clavar les Preguntes del Tema 18',
          acronym: 'X.YY.ZZ = Regió.Parc.Vehicle | BUL-BUP-BRP-BNP (1k6-4k-4k-10k) | A1/A2/B/C/VIR',
          trick:
            "• LITRES D'AUTOBOMBA: BUL (1.000–1.650 L) | BUP (3.000–4.000 L) | BRP (3.000–4.000 L, 4×4 autoprotecció) | BNP (7.000–10.000 L, 5.000 L/min a 10 bar).\n• GRUA PESADA vs. LLEUGERA (§4.2.1): Són DOS MODES d'una AEA! Pesada = 1r tram (resta recollits, només emergència) | Lleugera = tot el braç (extrem últim tram).\n• FSV vs. FRQ: FSV = eines hidràuliques excarceració, elevadors pneumàtics, trípodes, cordes | FRQ = detecció, vestits tipus 1, descontaminació ràpida, contenció/transvasament.\n• RD 836/2012 + PRE/1435/2013: A1/A2 (1 TES) | B (2 TES) | C (1 TES + 1 Inf. [+1 Metge/sa]) | VIR (1 TES + 1 Metge/sa).",
          example: 'Si et pregunten què és la "Grua pesada": és el mode de l’Autoescala (AEA) usant només el primer tram amb la resta recollits (només emergència)!'
        }
      ]
    }
  ],
  quiz: [
    {
      id: 'q18-1',
      difficulty: 'Fàcil',
      question: "En el sistema de codificació numèrica de 5 dígits (X.YY.ZZ) dels vehicles de Bombers de la Generalitat, què identifica cadascun dels tres blocs?",
      options: [
        'X = Tipus de vehicle | YY = Parc | ZZ = Regió d’Emergències',
        'X = Regió d’Emergències | YY = Parc de bombers | ZZ = Tipus de vehicle',
        'X = Província | YY = Any de matriculació | ZZ = Número de xassís',
        'X = Parc | YY = Regió | ZZ = Tonatge en tones'
      ],
      correctIndex: 1,
      explanation: "El primer dígit (X) correspon a la Regió d'Emergències, els dos dígits centrals (YY) al Parc de bombers i els dos últims (ZZ) al tipus i número de vehicle."
    },
    {
      id: 'q18-2',
      difficulty: 'Mitjà',
      question: "Quina és la capacitat de la cisterna d'aigua d'una Bomba Urbana Lleugera (BUL) i d'una Bomba Nodrissa Pesant (BNP) segons les fitxes del capítol 3 de MAN.EQIP.000?",
      options: [
        'BUL: 500 L | BNP: 3.000 L',
        'BUL: 1.000 a 1.650 L | BNP: 7.000 a 10.000 L',
        'BUL: 3.500 L | BNP: 5.000 L',
        'BUL: 2.500 a 3.500 L | BNP: 15.000 L'
      ],
      correctIndex: 1,
      explanation: 'Segons §3.2 i §3.5 de MAN.EQIP.000: la BUL té entre 1.000 i 1.650 L (taula p. 7: 1.000 L) i la BNP entre 7.000 i 10.000 L (taula p. 7: 10.000 L).'
    },
    {
      id: 'q18-3',
      difficulty: 'Mitjà',
      question: "Segons el Reial Decret 836/2012 recollit al manual MAN.EQIP.000, com es classifiquen les ambulàncies assistencials de Suport Vital Bàsic (SVB) i de Suport Vital Avançat (SVA)?",
      options: [
        'Classe A1 per a SVB i Classe A2 per a SVA',
        'Classe B per a SVB i Classe C per a SVA',
        'Classe C per a SVB i Classe D per a SVA',
        'VIR per a SVB i Classe B per a SVA'
      ],
      correctIndex: 1,
      explanation: 'Les ambulàncies assistencials són Classe B (Suport Vital Bàsic - SVB) i Classe C (Suport Vital Avançat - SVA). Les A1 i A2 són no assistencials.'
    },
    {
      id: 'q18-4',
      difficulty: 'Fàcil',
      question: "Quin rang d'alçada útil i quines dues tipologies constructives d'Autoescales (AEA) recull l'apartat 4.2 de MAN.EQIP.000?",
      options: [
        'De 10 a 20 m | Amb cistella fixa vs. sense cistella',
        'De 20 a 42 m | Sense braç articulat (trams rígids) vs. amb braç articulat',
        'De 40 a 70 m | Tracció 4×2 vs. erugues',
        'De 25 a 35 m | Només amb braç telescòpic sense estabilitzadors'
      ],
      correctIndex: 1,
      explanation: "L'apartat 4.2 del manual estableix que les AEA tenen una alçada útil entre 20 i 42 metres i es divideixen en dues tipologies: sense braç articulat (trams rígids) i amb braç articulat."
    },
    {
      id: 'q18-5',
      difficulty: 'Fàcil',
      question: "Quina és la capacitat de càrrega d'aigua dels helicòpters bombarders en comparació amb la dels avions d'extinció segons el capítol 6 del manual?",
      options: [
        'Helicòpters: 100-300 L | Avions: 1.000-2.000 L',
        'Helicòpters: 500-1.500 L | Avions: 3.000-6.000 L',
        'Helicòpters: 3.000-4.000 L | Avions: 10.000-15.000 L',
        'Helicòpters: 2.000-2.500 L | Avions: 2.500-3.000 L'
      ],
      correctIndex: 1,
      explanation: 'Els helicòpters carreguen entre 500 i 1.500 litres, mentre que els avions carreguen entre 3.000 i 6.000 litres.'
    },
    {
      id: 'q18-6',
      difficulty: 'Mitjà',
      question: 'Quines diferències tècniques principals hi ha entre una BUP (Bomba Urbana Pesada) i una BRP (Bomba Rural Pesada) segons el capítol 3 de MAN.EQIP.000?',
      options: [
        "La BUP té xassís 4×4 reforçat i la BRP té xassís 4×2 (<1.650 L) per a carrers estrets.",
        "Totes dues porten 3.000–4.000 L (taula p. 7: BUP 4.000 L, BRP 3.000 L), però la BUP és 4×2 (alguns 4×4) orientada a àmbit urbà i la BRP té tracció 4×4 reforçada, mànegues especialment de 25 mm, ruixadors d'autoprotecció i barres antibolcada.",
        "Totes dues són 6×4 amb 10.000 L i bomba de 5.000 L/min.",
        "La BUP porta ruixadors d'autoprotecció i barres antibolcada i la BRP no disposa de bomba d'alta pressió."
      ],
      correctIndex: 1,
      explanation: "Segons §3.3 i §3.4: BUP = 3.000–4.000 L, 4×2 (alguns 4×4); BRP = 3.000–4.000 L, 4×4 reforçada, mànegues especialment de 25 mm, ruixadors d'autoprotecció i barres de protecció per bolcada."
    },
    {
      id: 'q18-7',
      difficulty: 'Mitjà',
      question: "Quin cabal i pressió màxima de bomba i quina capacitat d'escumogen especifica l'apartat 3.5 de MAN.EQIP.000 per a la Bomba Nodrissa Pesada (BNP)?",
      options: [
        'Fins a 1.000 L/min a 5 bar | 100 L d’escumogen simple',
        'Fins a 2.000 L/min a 40 bar | 200 L d’escumogen',
        'Fins a 5.000 L/min a 10 bar | 500 a 1.000 L d’escumogen multiexpansió i AR',
        'Fins a 10.000 L/min a 2 bar | Sense dipòsit d’escumogen'
      ],
      correctIndex: 2,
      explanation: 'Segons §3.5 de MAN.EQIP.000, la BNP equipa bomba d’alta capacitat fins a 5.000 L/min a 10 bar i transporta entre 500 i 1.000 L d’escumogen multiexpansió i AR (baixa, mitja i alta expansió).'
    },
    {
      id: 'q18-8',
      difficulty: 'Fàcil',
      question: 'Quin vehicle especial (§4.4) transporta equips de detecció i mesura, vestits de protecció tipus 1, sistemes de descontaminació ràpida i materials de contenció o transvasament de fuites?',
      options: [
        'FRQ / Vehicle de risc químic (NRBQ)',
        'FSV (Furgó de Salvament)',
        'UPC (Unitat de Personal i Càrrega)',
        'UCM (Unitat de Comandament Mitjana)'
      ],
      correctIndex: 0,
      explanation: "Segons l'apartat 4.4 del manual, els vehicles de risc químic (FRQ / NRBQ) porten equips de detecció i mesura, vestits de protecció tipus 1, sistemes de descontaminació ràpida i materials de contenció o transvasament de fuites."
    },
    {
      id: 'q18-9',
      difficulty: 'Mitjà',
      question: "Què són la 'Grua pesada' i la 'Grua lleugera' segons l'apartat 4.2.1 (p. 16) del manual MAN.EQIP.000?",
      options: [
        "Dos tipus de camions grua independents assignats exclusivament al Furgó de Salvaments Varis.",
        "Dos modes de funcionament d'una Autoescala (AEA): la grua pesada usa el primer tram amb la resta recollits (només emergència), i la grua lleugera usa tot el braç subjectant la càrrega a l'extrem de l'últim tram.",
        "Dos models d'helicòpter de salvament segons la potència del motor.",
        "Dues categories de remolc logístic per a transport d'escumogen i aigua potable."
      ],
      correctIndex: 1,
      explanation: "Segons §4.2.1, Grua pesada i Grua lleugera són dos modes de funcionament de les Autoescales (AEA). Els camions amb grua i gran capacitat d'elevació apareixen separadament a §5.3.4 (Vehicles de gran càrrega)."
    },
    {
      id: 'q18-10',
      difficulty: 'Mitjà',
      question: "Quina característica defineix el Vehicle d'Intervenció Ràpida (VIR) i quina unitat de comandament disposa de sala de crisi, estació meteorològica i comunicacions satèl·lit per a Grans Emergències?",
      options: [
        'El VIR pot traslladar fins a 2 pacients en llitera | UCM (Unitat de Comandament Mitjana)',
        'El VIR és una ambulància Classe A2 | UCL (Unitat de Comandament Lleugera)',
        'El VIR porta una cisterna de 1.000 L | UPC (Unitat de Personal i Càrrega)',
        "El VIR desplaça l'equip i material SVA però NO pot traslladar pacients en llitera | UCP (Unitat de Comandament Pesant)"
      ],
      correctIndex: 3,
      explanation: 'El VIR porta equip mèdic i material SVA però no pot traslladar pacients en llitera; la UCP (Unitat de Comandament Pesant) compta amb sala de crisi, estació meteorològica i comunicacions satèl·lit.'
    },
    {
      id: 'q18-11',
      difficulty: 'Mitjà',
      question: 'Segons la taula oficial de vehicles sanitaris (§5.1, RD 836/2012 i Ordre PRE/1435/2013), quina dotació correspon respectivament a una ambulància Classe B, Classe C i a un VIR?',
      options: [
        'B: 1 TES | C: 2 TES | VIR: 1 TES + 1 Infermer/a',
        'B: 1 TES + 1 Metge/sa | C: 2 TES | VIR: 1 TES',
        'B: 2 TES | C: 1 TES + 1 Infermer/a (+1 Metge/sa) | VIR: 1 TES + 1 Metge/sa',
        'B: 2 Metges | C: 1 Infermer/a | VIR: 2 TES (sense metge)'
      ],
      correctIndex: 2,
      explanation: 'Taula oficial p. 18–19 (RD 836/2012 i Ordre PRE/1435/2013): A1/A2 = 1 TES; B = 2 TES; C = 1 TES + 1 Infermer/a (+1 Metge/sa); VIR = 1 TES + 1 Metge/sa (atenció sanitària, no transport).'
    },
    {
      id: 'q18-12',
      difficulty: 'Mitjà',
      question: "Segons l'apartat 7.2 (Revisió diària) de MAN.EQIP.000, com s'ha de procedir durant les comprovacions bàsiques de funcionament mecànic amb el vehicle en marxa?",
      options: [
        "Accelerar a fons immediatament en fred per verificar el tall d'injecció.",
        "Sense accelerar en fred, deixar passar uns minuts al ralentí, comprovar que no s'encén cap llum d'error i fer una prova del sistema de bomba d'aigua.",
        "Ometre la prova de la bomba d'aigua i centrar-se només en la neteja exterior.",
        "Fer la revisió únicament una vegada al mes quan el vehicle entra al taller."
      ],
      correctIndex: 1,
      explanation: "Segons §7.2: després de la inspecció visual inicial, amb el vehicle en marxa i sempre sense accelerar en fred, es deixen passar uns minuts al ralentí, es comprova l'absència de llums d'error a la cabina i es prova el sistema de bomba d'aigua."
    },
    {
      id: 'q18-13',
      difficulty: 'Mitjà',
      question: "En la codificació operativa X.YY.ZZ dels vehicles de Bombers de la Generalitat, si ens assignen el vehicle 5.12.40, què indica el nombre '12'?",
      options: [
        'Que pertany a la Regió d’Emergències 12 i al sector operatiu número 5.',
        'Que és el Parc de Bombers número 12 dins de la Regió d’Emergències 5.',
        'Que la seva cisterna d’aigua té una capacitat nominal de 12.000 litres.',
        'Que correspon al vehicle tipus 12 d’autoescala de 40 metres d’alçada.'
      ],
      correctIndex: 1,
      explanation: 'En el format X.YY.ZZ, X (5) és la Regió d’Emergències, YY (12) és el codi del Parc dins la Regió, i ZZ (40) és el tipus funcional i ordre de vehicle.'
    },
    {
      id: 'q18-14',
      difficulty: 'Difícil',
      question: "En relació amb les autobombes de Bombers de la Generalitat (Capítol 3 de MAN.EQIP.000), quina de les afirmacions següents és INCORRECTA?",
      options: [
        'La BUL transporta entre 3 i 6 bombers i una cisterna d’entre 1.000 i 1.650 litres per accedir a carrers estrets.',
        'La BNP compta amb una cisterna de 7.000 a 10.000 litres i una cabina de 6 places per fer atacs interiors.',
        'La BRP té tracció 4×4 reforçada, mànegues especialment de 25 mm, ruixadors d’autoprotecció i barres antibolcada.',
        'La BUP té entre 3.000 i 4.000 litres d’aigua i pot funcionar com a «camió llançadora» en cadenes de reompliment.'
      ],
      correctIndex: 1,
      explanation: 'Afirmació incorrecta: la BNP (Bomba Nodrissa Pesada, 7.000–10.000 L) transporta de 2 a 3 bombers (no 6!), perquè la seva funció principal és el subministrament d’aigua a altres vehicles o zones sense hidrants.'
    },
    {
      id: 'q18-15',
      difficulty: 'Mitjà',
      question: "Quin vehicle especial (§4.3) transporta eines hidràuliques d'excarceració (talladores, separadores, bombes), elevadors pneumàtics, trípodes, llums, cordes i material per a treballs verticals o espais confinats?",
      options: [
        'FSV (Furgó de Salvament).',
        'FRQ (Furgó de Risc Químic).',
        'BUL (Bomba Urbana Lleugera).',
        'BNP (Bomba Nodrissa Pesada).'
      ],
      correctIndex: 0,
      explanation: 'Segons l’apartat 4.3 del manual, l’FSV (Furgó de Salvament) transporta eines hidràuliques d’excarceració, elevadors pneumàtics, eines manuals/elèctriques, trípodes, llums, cordes i material de seguretat per a treballs verticals o espais confinats (salvament atrapats, excarceració, estructures col·lapsades).'
    },
    {
      id: 'q18-16',
      difficulty: 'Mitjà',
      question: "Segons el capítol 7.2 (Revisió diària) de MAN.EQIP.000, quins blocs d'accions formen part de la revisió diària i postoperativa del vehicle?",
      options: [
        'Únicament la revisió visual del motor un cop al mes.',
        'Inspecció visual inicial, comprovacions mecàniques bàsiques (ralentí en fred, llums d’error, prova bomba), revisions estructurals/seguretat passiva (accessos, graons, gomes, mànecs) i revisió del material + neteja postoperativa.',
        'Només comprovar la pressió dels pneumàtics sense engegar el vehicle ni provar la bomba d’aigua.',
        'Només la neteja exterior amb aigua a pressió al final del mes.'
      ],
      correctIndex: 1,
      explanation: 'Segons §7.2, la revisió diària inclou inspecció visual inicial, comprovacions mecàniques bàsiques (ralentí en fred, llums d’error, prova bomba), revisions estructurals i seguretat passiva (accessos, carrosseria, graons, gomes, mànecs), i revisió del material transportat + neteja postoperativa.'
    },
    {
      id: 'q18-17',
      difficulty: 'Fàcil',
      question: "En una gran emergència que requereix desplegar un furgó adaptat amb taula de treball, comunicacions RESCAT múltiples i pantalles SIG per reunir els comandaments del CCA (emergència de tipus mitjà), quin vehicle s'activa?",
      options: [
        'UPC (Unitat de Personal i Càrrega).',
        'UCL (Unitat de Comandament Lleugera).',
        'UCM (Unitat de Comandament Mitjana).',
        'VIR (Vehicle d’Intervenció Ràpida).'
      ],
      correctIndex: 2,
      explanation: 'Segons la secció 5.2, la UCM (Unitat de Comandament Mitjana) és el furgó adaptat amb taula, comunicacions RESCAT i pantalles SIG per a emergències mitjanes (UCL és el 4×4 inicial i UCP el camió/mòdul de grans emergències).'
    },
    {
      id: 'q18-18',
      difficulty: 'Fàcil',
      question: "Quin vehicle s'utilitza principalment per al transport de personal (relleus, GRAF, EPAF) i material lleuger o avituallament dins de l'estructura logística (apartat 5.3)?",
      options: [
        'UPC (Unitat de Personal i Càrrega).',
        'AEA (Autoescala Automàtica).',
        'FSV (Furgó de Salvaments Varis).',
        'Clase A1.'
      ],
      correctIndex: 0,
      explanation: 'La UPC (Unitat de Personal i Càrrega, habitualment pick-up 4×4 o furgó mixt) es destina al transport de personal i material lleuger/avituallament.'
    }
  ]
};
