export const tema26MediNatural = {
  id: 'tema-31',
  number: 31,
  code: 'MAN.SVMN.000',
  title: 'Intervenció Bàsica en Salvaments i Recerques en el Medi Natural Terrestre',
  category: 'Manual Operatiu SGO — Salvament en Medi Natural i Muntanya',
  estimatedMinutes: 45,
  importance: {
    title: "Radar d'Examen — Tema 31 (MAN.SVMN.000 v.1): GRAE, GRCR i Metodologies de Recerca",
    frequency: 'Molt Alta (3-4 preguntes sobre creació GRAE 1997 i les 4 seus, GRCR 2007/2022 i les 2 seus, tipus de recerca i UPA)',
    summary:
      "Manual de salvaments i recerques al medi natural: història i seus del GRAE (1997: Cerdanyola, Olot, la Seu d'Urgell, Valls) i GRCR (2007/2022: Lleida, Vic), 4 grans tipus d'intervencions (2.2.1 Rescats, 2.2.2 Evacuacions, 2.2.3 Guiatges i acompanyaments, 2.2.4 Recerques), les 8 maniobres amb cordes (4.2), metodologies de recerca (Extensiva, Intensiva, Punts probables, Contenció), Rastreig vs. Venteig i protecció de l'UPA.",
    hotTopics: [
      'Cap. 1: Llei 5/1994, plans NEUCAT i ALLAUCAT. GRAE creat l’any 1997 (fusió GRM Muntanya + GRS Grup de Rescat i Salvaments Subaquàtics) amb 4 seus de muntanya: Cerdanyola, Olot, la Seu d’Urgell i Valls (+ GEM). GRCR (Grup Caní de Recerca, ap. 1.5) creat el 2007 i consolidat el 2022 amb 2 seus fixes: Lleida i Vic.',
      'Cap. 2-4: 4 grans tipus d’intervencions (ap. 2.2): 2.2.1 Rescats (ferit o bloquejat), 2.2.2 Evacuacions (preventiva per risc extern), 2.2.3 Guiatges (remot per telèfon a persona il·lesa) i acompanyaments (presencial sense maniobra tècnica) i 2.2.4 Recerques (sense comunicació). Les 8 maniobres bàsiques amb cordes (4.2).',
      'Cap. 5: Metodologies de Recerca: 1) Extensiva (5.1: pistes/camins; víctima EN MOVIMENT; baixa necessitat de personal, alta velocitat), 2) Intensiva (5.2, víctima ESTÀTICA): 5.2.1 Per línies naturals (més personal, alta velocitat d’execució i alta efectivitat nocturna) i 5.2.2 Per sectors (molt personal, baixa velocitat, minuciositat molt alta), 3) Punts probables (5.3: en moviment O estàtica; baix personal, velocitat mitja, efectivitat nocturna alta) i 4) Per Contenció (5.4: tancar perímetre cap al centre; ideal per a NENS).',
      'Cap. 5.6-6: Recerca Canina: Rastreig (5.6.1: olor al terra, en suspensió i als elements en contacte, des de l’UPA amb mostra d’olor) vs. Venteig (5.6.2: olor dispersa a l’aire en grans àrees/allaus). UPA (6.1): abalisar i protegir immediatament; el Centre de Comandament (6.2) s’ubica a prop però ALLUNYAT de l’UPA!'
    ],
    traps: [
      'Confondre la hipòtesi de la Recerca EXTENSIVA (pressuposa que la persona està EN MOVIMENT per camins/pistes) amb la Recerca INTENSIVA (pressuposa que la persona està ESTÀTICA o inconscient)!',
      'Confondre Guiatge (es fa de manera REMOTA per telèfon quan tenim contacte amb una persona il·lesa desorientada) amb Acompanyament (és PRESENCIAL sobre el terreny sense maniobres tècniques)!',
      'Instal·lar el Centre de Comandament o aparcar els camions just a sobre de l’UPA (Últim Punt d’Albirament): això contamina i destrueix el rastre olfactiu per als gossos de Rastreig del GRCR!'
    ]
  },
  pages: [
    {
      pageNumber: 1,
      shortLabel: 'Pàg. 1 · Cap. 1-3 GRAE, GRCR i Tipus',
      title: '1–3. Marc Legal, El Grup GRAE (1997), el Grup Caní GRCR (2007/2022) i Tipologia',
      subtitle: 'Les 4 seus del GRAE Muntanya, les 2 seus del GRCR i diferència entre rescat, evacuació, guiatge i recerca.',
      blocks: [
        {
          type: 'text',
          heading: '1. Història i Seus Oficials del GRAE (1997) i del GRCR (2007 / 2022)',
          paragraphs: [
            "La Llei 5/1994, de 4 de maig, assigna als Bombers de la Generalitat les funcions de salvament i rescat en el medi natural (integrades en plans com el NEUCAT per nevades o l'ALLAUCAT per allaus).",
            "El GRAE (Grup de Recolzament d'Actuacions Especials) es va crear oficialment l'any 1997 fruit de la unificació de dos grups històrics: el GRM (Grup de Rescat de Muntanya) i el GRS (Grup de Rescat i Salvaments Subaquàtics). Actualment el GRAE Muntanya es distribueix en 4 SEUS operatives a Catalunya: 1) Cerdanyola del Vallès (on també té la base el GRAE Subaquàtic i l'helicòpter de rescat amb grua i metge del GEM), 2) Olot, 3) la Seu d'Urgell i 4) Valls.",
            "El GRCR (Grup Caní de Recerca, ap. 1.5) es va crear l'any 2007 i es va consolidar professionalment l'any 2022 amb 2 SEUS fixes a Catalunya: 1) Lleida i 2) Vic."
          ]
        },
        {
          type: 'table',
          title: '2.2. Els 4 Grans Tipus d’Intervencions en el Medi Natural (MAN.SVMN.000)',
          subtitle: '2.2.1 Rescats · 2.2.2 Evacuacions · 2.2.3 Guiatges i acompanyaments · 2.2.4 Recerques',
          headers: ['Tipus d’Intervenció (ap. 2.2)', 'Definició Oficial al Manual MAN.SVMN.000', 'Exemple / Detall Clau d’Examen'],
          rows: [
            ['2.2.1. Rescats', 'Extracció i assistència a persones FERIDES, atrapades o en situació de risc (hipotèrmia, esgotament, bloqueig)', 'A peu/vehicle, parets/cingleres, barrancs/rius, coves o condicions hivernals'],
            ['2.2.2. Evacuacions', 'Treure persones d’una zona amb risc (esllavissades, tempestes, incendis forestals) abans o quan el perill ja és imminent', 'Segons nombre (1, petits grups, col·lectius) o recurs físic: autònoma/assistida (caminen amb suport puntual, sense llitera ni vehicle), transport manual (llitera/a coll), mitjans terrestres (4×4), aeris o combinada'],
            ['2.2.3. Guiatges i acompanyaments', 'Persona perduda IL·LESA que pot contactar amb Bombers: es dirigeix remotament (guiatge) o amb una dotació presencial sense maniobres tècniques (acompanyament)', 'Guiatge = remot | Acompanyament = presencial amb coneixement de l’entorn i comunicació'],
            ['2.2.4. Recerques de persones', 'Localitzar persones DESAPAREGUDES, desorientades o que no han tornat, i amb les quals NO es pot establir comunicació', 'S’activa l’UPA (6.1) i les metodologies extensiva, intensiva, punts probables, contenció, aèria i canina']
          ]
        },
        {
          type: 'text',
          heading: '⚠️ No confondre! Guiatge vs. Acompanyament i Rescat vs. Evacuació',
          paragraphs: [
            "• GUIATGE vs. ACOMPANYAMENT: Tots dos són per a persones il·leses. El Guiatge es fa de manera REMOTA (per telèfon/app quan hi ha comunicació); l'Acompanyament és PRESENCIAL sobre el terreny caminant amb ella sense maniobra tècnica.",
            "• RESCAT vs. EVACUACIÓ: El Rescat auxilia una persona ferida o bloquejada físicament; l'Evacuació treu persones il·leses preventivament per un risc extern (allau, riuada, foc)."
          ]
        }
      ]
    },
    {
      pageNumber: 2,
      shortLabel: 'Pàg. 2 · Cap. 4 Maniobres i Cordes',
      title: '4. Maniobres Bàsiques de Salvament i Les 8 Maniobres amb Cordes',
      subtitle: 'Progressió segura, estabilització i les 8 tècniques verticals del manual MAN.SVMN.000.',
      blocks: [
        {
          type: 'text',
          heading: '4.1–4.2. Les 8 Maniobres Oficials amb Cordes en Salvament al Medi Natural',
          paragraphs: [
            "Quan els bombers d'un parc convencional (no GRAE) intervenen en un talús, barranc o pista forestal amb desnivell, utilitzen l'equipament de salvament en alçada per garantir la seguretat del binomi i de la víctima.",
            "El Capítol 4.2 enumera les 8 MANIOBRES BÀSIQUES AMB CORDES: 1) Instal·lació d'ancoratges (4.2.1: naturals com arbres, blocs de roca o formacions sòlides; i artificials com pitons, parabolts, espits o ancoratges mòbils com friends o tascons), 2) Descens per corda / ràpel (4.2.2), 3) Ascens tipus escalada (4.2.3) i 4) Ascens per corda fixa amb bloquejadors (puny), pedal i arnès (4.2.4).",
            "Les quatre restants són: 5) Tirolina (4.2.5: una o més cordes fortament tensionades entre dos punts elevats per travessar obstacles com rius, barrancs o pendents amb una politja), 6) Assegurament de la víctima amb llitera o rescatador (4.2.6), 7) Sistemes de politges / polispast (4.2.7) i 8) Passamans (4.2.8: cordes entre dos punts fixos per al desplaçament horitzontal o lleugerament inclinat en zones exposades)."
          ]
        },
        {
          type: 'table',
          title: 'Resum de les 8 Maniobres amb Cordes (MAN.SVMN.000 Cap. 4.2)',
          subtitle: 'Funció operativa de cada tècnica',
          headers: ['Núm. i Maniobra', 'Funció Tècnica', 'Observació de Seguretat'],
          rows: [
            ['4.2.1. Ancoratges (Naturals / Artificials)', 'Naturals: arbres, blocs de roca, formacions sòlides · Artificials: pitons, parabolts, espits, friends o tascons', 'Han de ser sòlids, redundants i testejats abans d’utilitzar-los (ap. 7.1)'],
            ['4.2.2. Descens per corda (ràpel)', 'Descens controlat per corda amb dispositiu de frenada', 'Inclou punts d’ancoratge sòlids, línia principal i, si escau, línia de seguretat/anticaigudes'],
            ['4.2.3. Ascens tipus escalada / 4.2.4. Corda fixa', 'Escalada assegurada (quan no es pot instal·lar corda des de dalt) / Ascens amb bloquejador (puny), pedal i arnès', 'Corda de treball i corda de seguretat sempre separades (ap. 7.1)'],
            ['4.2.5. Tirolina / 4.2.6. Assegurament víctima', 'Cordes fortament tensionades amb politja per travessar rius, barrancs o pendents / Connectar la víctima a llitera o rescatador', 'Prevenir caigudes o desplaçaments incontrolats durant l’estabilització i evacuació'],
            ['4.2.7. Polispast / 4.2.8. Passamans', 'Multiplicar la força aplicada en càrregues o lliteres / Cordes entre dos punts fixos en zones exposades', 'Al passamans cada membre s’hi assegura amb mosquetons i bagues d’ancoratge']
          ]
        }
      ]
    },
    {
      pageNumber: 3,
      shortLabel: 'Pàg. 3 · Cap. 5-6 Recerca i UPA',
      title: '5–6. Metodologies de Recerca (Extensiva, Intensiva, Contenció, Canina) i l’UPA',
      subtitle: 'Hipòtesis de víctima en moviment vs. estàtica, rastreig vs. venteig i protecció de l’Últim Punt d’Albirament.',
      blocks: [
        {
          type: 'text',
          heading: '5.1–5.4. Les 4 Metodologies de Recerca Humana en Medi Natural',
          paragraphs: [
            "1) RECERCA EXTENSIVA (5.1): Primera batuda ràpida i àmplia per carreteres, pistes i camins. Hipòtesi: víctima EN MOVIMENT; baixa necessitat de personal, gran cobertura i alta velocitat d'execució.",
            "2) RECERCA INTENSIVA (5.2): Hipòtesi que la víctima està ESTÀTICA. Modalitat 5.2.1 Per Línies Naturals (vorals, marges, zones ombrívoles propers a camins/rieres/barrancs; requereix MÉS PERSONAL, però té ALTA VELOCITAT d'execució i ALTA EFECTIVITAT NOCTURNA). Modalitat 5.2.2 Per Sectors (escombrat en paral·lel amb solapament; quantitat important de personal, baixa velocitat i grau de minuciositat molt alt).",
            "3) PUNTS PROBABLES (5.3): Revisar ubicacions concretes on és probable que la persona s'hi dirigeixi (EN MOVIMENT) o hi romangui (ESTÀTICA): masies, cases de colònies, punts habituals de fugida... Baixa necessitat de personal, velocitat mitja i EFECTIVITAT NOCTURNA ALTA. 4) CONTENCIÓ (5.4): Tancar progressivament una àrea des del perímetre exterior cap a l'interior per evitar que la persona en moviment en surti; gran volum de personal en poc temps (ex. NENS PETITS)."
          ]
        },
        {
          type: 'text',
          heading: '5.6. Recerca Canina (GRCR) i 6.1–6.2. Protecció de l’UPA i Centre de Comandament',
          paragraphs: [
            "• Gossos de RASTREIG (5.6.1): Segueixen el recorregut de la persona a partir de les partícules d'olor AL TERRA, EN SUSPENSIÓ i ALS ELEMENTS ALS QUÈ HA ESTAT EN CONTACTE. Cal una mostra d'olor (roba, objectes personals) i preservar de contaminacions l'UPA.",
            "• Gossos de VENTEIG (5.6.2): Detecten l'olor humana dispersa a l'AIRE dins d'un escenari determinat (grans àrees, allaus, entorns aquàtics); imprescindible mantenir la zona al més lliure possible de persones.",
            "• UPA (6.1 — Últim Punt d'Albirament): Darrer lloc confirmat on es va veure la víctima (vehicle, cruïlla, refugi). Cal localitzar-lo, protegir-lo i senyalitzar-lo immediatament! El Centre de Comandament (6.2) s'ubica a prop de la zona de recerca però ALLUNYAT de l'UPA per no contaminar l'olor!"
          ]
        },
        {
          type: 'text',
          heading: '⚠️ No confondre! Extensiva vs. Intensiva i Rastreig vs. Venteig',
          paragraphs: [
            "• EXTENSIVA (5.1) = persona EN MOVIMENT (pistes, baix personal, alta velocitat) vs. INTENSIVA (5.2) = persona ESTÀTICA (5.2.1 Línies naturals = més personal, alta velocitat, alta efectivitat nocturna; 5.2.2 Sectors = molt personal, baixa velocitat, màxima minuciositat).",
            "• RASTREIG (5.6.1) = olor AL TERRA, en suspensió i elements en contacte (mostra + UPA) vs. VENTEIG (5.6.2) = olor humana dispersa a l'AIRE en zona lliure de persones."
          ]
        },
        {
          type: 'diagram',
          title: 'Comparativa Visual de les Metodologies de Recerca en Medi Natural i Canina (MAN.SVMN.000)',
          diagramType: 'mountain_search',
          caption:
            'Síntesi de les 4 metodologies humanes (Extensiva = en moviment; Intensiva = estàtica per línies naturals o per sectors; Punts probables; Contenció = nens) i les 2 canines (Rastreig al terra des de l’UPA vs. Venteig a l’aire).'
        },
        {
          type: 'table',
          title: 'Taula Comparativa de les Metodologies de Recerca (MAN.SVMN.000 Cap. 5)',
          subtitle: 'Hipòtesi sobre la víctima, volum de personal, velocitat i efectivitat',
          headers: ['Metodologia de Recerca', 'Hipòtesi sobre la Víctima', 'Personal i Velocitat', 'Característica Clau d’Examen'],
          rows: [
            ['5.1. Recerca Extensiva', 'Víctima EN MOVIMENT', 'Baix personal · Alta velocitat', '1a batuda ràpida per carreteres, pistes i camins (gran cobertura)'],
            ['5.2.1. Intensiva per Línies Naturals', 'Víctima ESTÀTICA prop d’un recorregut', 'MÉS personal · ALTA velocitat', 'Vorals, marges i zones fosques · ALTA EFECTIVITAT NOCTURNA!'],
            ['5.2.2. Intensiva per Sectors', 'Víctima ESTÀTICA', 'MOLT personal · Baixa velocitat', 'Escombrat en paral·lel amb solapament (minuciositat molt alta)'],
            ['5.3. Punts Probables', 'EN MOVIMENT o ESTÀTICA', 'Baix personal · Velocitat mitja', 'Masies, cases de colònies, punts de fugida · EFECTIVITAT NOCTURNA ALTA!'],
            ['5.4. Recerca per Contenció', 'En moviment dins d’una àrea concreta', 'Gran volum de personal en poc temps', 'Perímetre exterior cap a l’interior (ex. desaparició de NENS PETITS)'],
            ['5.6. Canina: Rastreig vs. Venteig', 'Rastreig = olor terra/suspensió/contacte | Venteig = aire', 'Binomi guia + gos GRCR', '5.6.1 Rastreig: mostra d’olor + UPA protegit | 5.6.2 Venteig: zona lliure de gent']
          ]
        },
        {
          type: 'visualGuide',
          code: 'MAN.SVMN.000 · §5.2–5.3',
          title: 'Recerca Intensiva per Sectors vs Punts Probables',
          imageSrc: '/manual-figures/t31_recerca_sectors.jpg',
          imageAlt: 'Mapa aeri de recerca intensiva per sectors en medi natural',
          sourceLabel: 'Imatge oficial: MAN.SVMN.000 v.1 (pàg. 21) — Medi Natural',
          metrics: [
            { value: 'Intensiva', label: 'Batuda paral·lela · alta precisió' },
            { value: 'Punts probables', label: 'Masies, refugis · útil de nit' },
            { value: 'Solapament', label: 'Evita zones sense cobrir' }
          ],
          example: 'La recerca intensiva escombra el sector en paral·lel marcant els extrems amb cintes visibles i solapant franges per no deixar zones fosques.',
          keyPoint: 'La recerca intensiva requereix molt personal i té baixa velocitat, però garanteix la màxima cobertura solapant sectors!'
        }
      ]
    },
    {
      pageNumber: 4,
      shortLabel: 'Pàg. 4 · Mode Nen Petit i Trucs',
      title: 'Síntesi Visual i Trucs Mnemotècnics: Seus del GRAE/GRCR i Recerques',
      subtitle: 'Com memoritzar les 4 seus del GRAE, les 2 del GRCR i les diferències de recerca.',
      blocks: [
        {
          type: 'easy',
          title: 'Mode Nen Petit: Extensiva vs. Intensiva i Rastreig vs. Venteig',
          metaphor:
            'Imagina que se t’ha perdut l’avi boletaire al bosc:',
          explanation:
            "• 1. EXTENSIVA: Envies 2 vehicles per pistes pensant que l'avi encara CAMINA (en moviment).\n• 2. INTENSIVA PER LÍNIES NATURALS: Si es fa fosc i creus que ha caigut (ESTÀTIC), mires vorals i marges amb llanternes (molt efectiva de nit!).\n• 3. INTENSIVA PER SECTORS: De dia amb 50 persones pintes el bosc en paral·lel.\n• 4. GOSSOS: RASTREIG = nas al TERRA des de l'UPA amb roba seva | VENTEIG = nas a l'AIRE en sector buit!",
          takeaway: 'Extensiva = En moviment (pistes) | Intensiva = Estàtica (Línies naturals = nocturna; Sectors = escombrat) | Rastreig = terra (UPA) | Venteig = aire.'
        },
        {
          type: 'mnemonic',
          title: 'Truc Mnemotècnic: Les 4 Seus del GRAE Muntanya ("COS-V") i les 2 del GRCR ("Lle-Vi")',
          trick:
            '• GRAE (creat el 1997 = GRM + GRS) → 4 seus de Muntanya "C – O – S – V":\n  1. C-erdanyola del Vallès (també seu del GRAE Subaquàtic!)\n  2. O-lot\n  3. La S-eu d’Urgell\n  4. V-alls.\n• GRCR (Grup Caní, creat el 2007 i consolidat el 2022) → 2 seus "Lle – Vi":\n  1. LLE-ida\n  2. VI-c.',
          example:
            'Pregunta trampa: Quina diferència hi ha entre Guiatge i Acompanyament? El GUIATGE és a distància (per telèfon amb la persona perduda però il·lesa); l’ACOMPANYAMENT és presencial caminant amb ella sense necessitat de maniobra tècnica de rescat!'
        }
      ]
    },
    {
      pageNumber: 5,
      isSummary: true,
      shortLabel: 'Pàg. 5 · Resum 1/2',
      title: 'Resum Imprescindible d’Examen (1/2) — GRAE, GRCR, Tipologia i Maniobres amb Cordes',
      subtitle: 'Síntesi d’alta densitat dels Capítols 1 a 4 del manual MAN.SVMN.000.',
      blocks: [
        {
          type: 'table',
          title: 'Quadre Sinòptic 1: Organització GRAE/GRCR, Tipologia i Cordes',
          subtitle: 'Dades clau dels Capítols 1, 2, 3 i 4',
          headers: ['Concepte', 'Dada Oficial Exacta', 'Detall d’Examen'],
          rows: [
            ['Creació i Fusió del GRAE', 'Creat l’any 1997 de la fusió del GRM (Muntanya) i GRS (Grup de Rescat i Salvaments Subaquàtics)', 'Treballa conjuntament amb els metges del GEM'],
            ['Les 4 Seus GRAE Muntanya', '1. Cerdanyola · 2. Olot · 3. La Seu d’Urgell · 4. Valls', 'El GRAE Subaquàtic té la seu a Cerdanyola'],
            ['Grup Caní de Recerca (GRCR, ap. 1.5)', 'Creat l’any 2007 i consolidat el 2022 · 2 seus: Lleida i Vic', 'Especialitats canines: Rastreig (5.6.1) i Venteig (5.6.2)'],
            ['2.2.1 Rescats · 2.2.2 Evacuacions', 'Rescat = ferit, atrapat o en risc | Evacuació = treure d’una zona amb risc imminent', 'Marc legal (1.2): Llei 5/1994, NEUCAT i ALLAUCAT'],
            ['2.2.3 Guiatges i acompanyaments · 2.2.4 Recerques', 'Guiatge = REMOT (il·lès) | Acompanyament = PRESENCIAL sense maniobra tècnica', 'Recerca (2.2.4) = persona desapareguda sense comunicació'],
            ['Les 8 Maniobres amb Cordes (4.2)', '1. Ancoratges · 2. Ràpel · 3. Escalada · 4. Corda fixa · 5. Tirolina · 6. Assegurament · 7. Polispast · 8. Passamans', 'Ancoratges naturals (arbres, roques) o artificials (pitons, parabolts, espits, friends, tascons)']
          ]
        }
      ]
    },
    {
      pageNumber: 6,
      isSummary: true,
      shortLabel: 'Pàg. 6 · Resum 2/2',
      title: 'Resum Imprescindible d’Examen (2/2) — Metodologies de Recerca, Canina i UPA',
      subtitle: 'Síntesi d’alta densitat dels Capítols 5 i 6 del manual MAN.SVMN.000.',
      blocks: [
        {
          type: 'table',
          title: 'Quadre Sinòptic 2: Totes les Metodologies de Recerca i Operativa UPA',
          subtitle: 'Dades clau dels Capítols 5 i 6',
          headers: ['Metodologia / Concepte', 'Definició i Hipòtesi Oficial', 'Clau Operativa'],
          rows: [
            ['Recerca Extensiva (5.1)', 'Hipòtesi: víctima EN MOVIMENT · Baix personal, alta velocitat', '1a batuda ràpida per carreteres, pistes i camins'],
            ['Intensiva Línies Naturals (5.2.1)', 'Hipòtesi: víctima ESTÀTICA prop de vorals/marges · Més personal, alta velocitat', 'Té una ALTA EFECTIVITAT NOCTURNA'],
            ['Intensiva per Sectors (5.2.2)', 'Hipòtesi: víctima ESTÀTICA · Molt personal, baixa velocitat', 'Escombrat paral·lel amb solapament (minuciositat molt alta)'],
            ['Punts Probables (5.3) i Contenció (5.4)', 'Punts probables = moviment O estàtica (baix personal, vel. mitja, efectivitat nocturna alta) · Contenció = perímetre cap a dins', 'Contenció: gran volum de personal en poc temps (ex. NENS)'],
            ['Canina: Rastreig (5.6.1) vs. Venteig (5.6.2)', 'Rastreig = olor al terra, en suspensió i elements en contacte (mostra + UPA) | Venteig = olor a l’AIRE', 'En Venteig el sector ha d’estar al més lliure possible de persones'],
            ['UPA (6.1) i Centre Comandament (6.2)', 'Últim punt confirmat on es va veure la víctima (o el seu vehicle)', 'Protegir i senyalitzar UPA immediatament! Comandament proper però ALLUNYAT de l’UPA']
          ]
        }
      ]
    }
  ],
  quiz: [
    {
      id: 't31-q1',
      difficulty: 'Mitjà',
      question: 'En quin any es va crear el GRAE (de la fusió del GRM i el GRS) i quines són les 4 seus actuals del GRAE Muntanya a Catalunya segons el manual MAN.SVMN.000?',
      options: [
        'Creat l’any 2005; les 4 seus del GRAE Muntanya són: Barcelona, Tarragona, Lleida i Girona (i GRAE Subaquàtic a Tarragona).',
        'Creat l’any 1997; les 4 seus del GRAE Muntanya són: Cerdanyola, Olot, la Seu d’Urgell i Valls (i GRAE Subaquàtic a Cerdanyola).',
        'Creat l’any 1985; les 4 seus del GRAE Muntanya són: Vic, Manresa, Sort i Reus (i GRAE Subaquàtic a Mataró).',
        'Creat l’any 2001; les 4 seus del GRAE Muntanya són: Sabadell, Figueres, Tremp i Tortosa (i GRAE Subaquàtic a Badalona).'
      ],
      correctIndex: 1,
      explanation: 'Apartat 1.4 del manual MAN.SVMN.000: el GRAE neix l’any 1997 unificant GRM (Grup de Rescat de Muntanya) i GRS (Grup de Rescat i Salvaments Subaquàtics), i té les seves 4 bases de muntanya a Cerdanyola, Olot, la Seu d’Urgell i Valls.'
    },
    {
      id: 't31-q2',
      difficulty: 'Fàcil',
      question: 'En quin any es va crear i consolidar el GRCR (Grup Caní de Recerca) dels Bombers de la Generalitat i quines són les seves 2 seus fixes?',
      options: [
        'Creat l’any 2007 i consolidat l’any 2022; les seves 2 seus són Lleida i Vic.',
        'Creat l’any 1997; les seves seus són Olot i Valls.',
        'Creat l’any 2021; té una única seu a Cerdanyola.',
        'Creat l’any 2015; les seves seus són Girona i Tarragona.'
      ],
      correctIndex: 0,
      explanation: 'Apartat 1.5 del manual: el GRCR es crea el 2007 i es consolida el 2022 amb dues bases operatives fixes als parcs de Lleida i Vic.'
    },
    {
      id: 't31-q3',
      difficulty: 'Mitjà',
      question: 'Segons el Capítol 5 del manual MAN.SVMN.000, de quina hipòtesi sobre l’estat de la víctima parteix la Recerca EXTENSIVA i de quina parteix la Recerca INTENSIVA?',
      options: [
        'Extensiva: parteix de la hipòtesi que la persona està ESTÀTICA (escombrat lent i minuciós per sectors) | Intensiva: parteix de la hipòtesi que la persona està EN MOVIMENT (poc personal i alta velocitat per pistes).',
        'Extensiva: parteix de la hipòtesi que la persona està EN MOVIMENT (poc personal, alta velocitat per camins) | Intensiva: parteix de la hipòtesi que la persona està ESTÀTICA (per línies naturals o per sectors).',
        'Extensiva: pressuposa que la persona ja ha sortit de la zona boscana cap a nuclis urbans | Intensiva: s’executa exclusivament mitjançant helicòpter de rescat i càmeres tèrmiques sense desplegament a peu.',
        'Extensiva: només es fa amb gossos de rastreig des de l’UPA durant les primeres 2 hores | Intensiva: només es fa de dia per punts probables (refugis i masies) quan s’ha descartat qualsevol moviment previ.'
      ],
      correctIndex: 1,
      explanation: 'Apartats 5.1 i 5.2: la recerca extensiva busca algú en moviment al llarg de vies de comunicació amb poc personal i rapidesa; la intensiva busca algú estàtic.'
    },
    {
      id: 't31-q4',
      difficulty: 'Mitjà',
      question: 'Quina modalitat de recerca intensiva destaca al manual per tenir una ALTA EFECTIVITAT NOCTURNA?',
      options: [
        'La recerca intensiva per SECTORS (fent un escombrat en línia paral·lela camp a través amb desenes de voluntaris coordinats durant la matinada).',
        'La recerca intensiva per LÍNIES NATURALS (explorant els vorals i marges propers als camins i cursos d’aigua amb suport de llum i crida i escolta).',
        'La recerca EXTENSIVA amb vehicles tot terreny a gran velocitat per pistes forestals secundàries sense aturar-se a realitzar crida i escolta.',
        'La recerca de PUNTS PROBABLES executada exclusivament amb helicòpter sense càmera tèrmica ni focus d’il·luminació per evitar enlluernaments.'
      ],
      correctIndex: 1,
      explanation: 'Apartat 5.2.1 del manual: la recerca intensiva per línies naturals (vorals, marges i zones fosques propers a camins) requereix més personal, però presenta una alta velocitat d’execució i una alta efectivitat en recerca nocturna.'
    },
    {
      id: 't31-q5',
      difficulty: 'Mitjà',
      question: 'Quina és la diferència exacta entre un GUIATGE i un ACOMPANYAMENT segons el Capítol 2 del manual MAN.SVMN.000?',
      options: [
        'El Guiatge és una actuació PRESENCIAL dels bombers especialistes GRAE amb cordes de seguretat sobre terreny abrupte, mentre que l’Acompanyament el fan els Mossos d’Esquadra per carretera fins al centre sanitari més proper.',
        'El Guiatge es fa de manera REMOTA (a distància per telèfon quan hi ha comunicació amb una persona il·lesa desorientada), mentre que l’Acompanyament és PRESENCIAL sobre el terreny amb una persona il·lesa sense necessitat de maniobra tècnica.',
        'El Guiatge s’aplica únicament a ferits greus que no poden caminar i requereixen extracció amb llitera i polispast, mentre que l’Acompanyament és l’evacuació preventiva d’un càmping o casa rural davant d’una crescuda sobtada.',
        'Tots dos termes són sinònims operatius per a l’auxili presencial d’una persona esgotada en un sender, diferenciant-se únicament en si la víctima disposa o no de cobertura de telefonia mòbil per contactar amb el 112.'
      ],
      correctIndex: 1,
      explanation: 'Apartat 2.2.3 del manual (dins els 4 grans tipus de l’ap. 2.2: 2.2.1 Rescats, 2.2.2 Evacuacions, 2.2.3 Guiatges i acompanyaments, 2.2.4 Recerques): Guiatge = direcció remota; Acompanyament = activació presencial d’una dotació sense maniobres tècniques de rescat.'
    },
    {
      id: 't31-q6',
      difficulty: 'Difícil',
      question: 'Quina diferència hi ha entre la recerca canina per RASTREIG i la recerca canina per VENTEIG (Cap. 5.6)?',
      options: [
        'El Rastreig s’aplica exclusivament en allaus de neu i estructures col·lapsades sense mostra d’olor, mentre que el Venteig segueix la petjada exacta sobre l’asfalt o camins forestals amb corretja curta des de l’UPA.',
        'El Rastreig segueix el recorregut a partir de les partícules d’olor de la persona al TERRA, EN SUSPENSIÓ i ALS ELEMENTS en contacte (amb mostra d’olor i preservant l’UPA), mentre que el Venteig detecta olor humana dispersa a l’AIRE en grans àrees (amb la zona al més lliure possible de persones).',
        'El Venteig necessita obligatòriament corretja curta de 2 metres, una peça de roba de la víctima i la presència d’un binomi de bombers caminant al costat del gos, mentre que el Rastreig es fa sempre amb el gos solt.',
        'Els gossos del GRCR només treballen per Rastreig en el medi natural quan ha plogut recentment, i reserven la tècnica de Venteig únicament per a la recerca de víctimes sota runa en edificis urbans col·lapsats.'
      ],
      correctIndex: 1,
      explanation: 'Apartat 5.6.1 (Rastreig) = partícules d’olor al terra, en suspensió i als elements als què ha estat en contacte (mostra d’olor + UPA protegit). Apartat 5.6.2 (Venteig) = olor humana dispersa a l’aire dins una zona al més lliure possible de persones.'
    },
    {
      id: 't31-q7',
      difficulty: 'Mitjà',
      question: 'Què és l’UPA (Últim Punt d’Albirament) i quina és la primera acció obligatòria que han de fer els bombers en arribar-hi?',
      options: [
        'És el punt de trobada amb l’helicòpter medicalitzat del SEM; cal netejar la zona de vegetació i aparcar-hi tots els vehicles d’emergència per facilitar el transbordament ràpid del ferit.',
        'És l’últim lloc confirmat on es va veure la persona desapareguda (o el seu vehicle); cal PROTEGIR-LO i ABALISAR-LO immediatament per no contaminar l’olor, ubicant el Centre de Comandament allunyat de l’UPA.',
        'És el perímetre exterior on s’inicien les línies de contenció; cal desplegar-hi immediatament totes les patrulles a peu per trepitjar el terreny abans que s’esborrin les petjades visuals.',
        'És el punt de màxima alçada topogràfica de la zona de recerca; cal instal·lar-hi el repetidor de comunicacions i el Centre de Comandament Avançat per garantir la cobertura de ràdio.'
      ],
      correctIndex: 1,
      explanation: 'Apartats 6.1 i 6.2 del manual: l’UPA (6.1) s’ha de protegir i senyalitzar immediatament per evitar la contaminació del rastre; el Centre de Comandament (6.2) ha de situar-se en un punt proper a la zona de recerca però allunyat de l’UPA.'
    },
    {
      id: 't31-q8',
      difficulty: 'Mitjà',
      question: 'Quina metodologia de recerca consisteix a tancar primer un perímetre exterior i avançar cap al centre, i és especialment indicada quan es disposa de molt personal immediatament (com en la pèrdua de nens petits)?',
      options: [
        'La recerca extensiva.',
        'La recerca per CONTENCIÓ.',
        'El guiatge telefònic.',
        'La recerca de punts probables.'
      ],
      correctIndex: 1,
      explanation: 'Apartat 5.4 del manual: la recerca per contenció estableix un cèrcol perimetral que es va tancant cap a l’interior per impedir que la víctima (ex. un nen petit) surti de la zona.'
    },
    {
      id: 't31-q9',
      difficulty: 'Fàcil',
      question: 'Quina de les següents opcions recull les 8 maniobres amb cordes descrites a l’apartat 4.2 del manual MAN.SVMN.000?',
      options: [
        'Ancoratges, Ràpel, Ascens tipus escalada, Ascens per corda fixa, Tirolina, Assegurament de víctima, Polispast i Passamans.',
        'Ancoratges, Ràpel guiat, Rescat en allau, Estabilització de talús, Tirolina, Polispast compost, Apuntalament i Passamans.',
        'Ràpel amb llitera, Escalada artificial, Descens en helicòpter, Tirolina doble, Tall amb serra sabre, Polispast 3:1 i Busseig.',
        'Ancoratges naturals, Ràpel invertit, Pont de mico, Rescat aquàtic, Evacuació en grua, Polispast simple i Passamans fix.'
      ],
      correctIndex: 0,
      explanation: 'Les 8 maniobres del Capítol 4.2 són: 1. Ancoratges, 2. Ràpel, 3. Ascens tipus escalada, 4. Ascens per corda fixa, 5. Tirolina, 6. Assegurament de víctima, 7. Polispast i 8. Passamans.'
    },
    {
      id: 't31-q10',
      difficulty: 'Fàcil',
      question: 'Com s’anomena l’actuació en què els bombers traslladen persones il·leses fora d’una casa rural o càmping únicament per protegir-les d’un risc extern imminent (com una crescuda o una allau)?',
      options: [
        'Rescat tècnic.',
        'Evacuació.',
        'Guiatge.',
        'Recerca intensiva.'
      ],
      correctIndex: 1,
      explanation: 'Apartat 2.2.2 del manual: quan les persones s’han de treure d’una zona amb risc abans que es produeixi l’emergència o quan el perill ja és present o imminent, es tracta d’una Evacuació.'
    },
    {
      id: 't31-q11',
      difficulty: 'Mitjà',
      question: 'S’activa un dispositiu ampli de recerca immediatament després de desaparèixer un nen de 5 anys en una zona boscosa propera a un càmping, amb disponibilitat immediata de desenes d’efectius de Bombers i Mossos. Quina metodologia de recerca humana és la més indicada d’entrada?',
      options: [
        'Recerca intensiva per sectors en línia paral·lela, avançant lentament des del càmping sense establir cap control perimetral previ.',
        'Recerca per CONTENCIÓ (tancant primer un perímetre exterior a pistes, cruïlles i carreteres per anar tancant el cercle cap al centre).',
        'Guiatge remot per telèfon mòbil i senyals acústics des del Centre de Comandament Avançat esperant que el nen respongui.',
        'Recerca exclusiva amb helicòpter tèrmic a gran alçada sense desplegar efectius a terra per no trepitjar possibles rastres.'
      ],
      correctIndex: 1,
      explanation: 'Apartat 5.4 del manual: la recerca per contenció tanca un perímetre exterior cap al centre i és la metodologia idònia quan es disposa de molt personal immediat, especialment en desaparicions de nens petits.'
    },
    {
      id: 't31-q12',
      difficulty: 'Mitjà',
      question: 'A les 23:30 h, un boletaire sense mòbil ni llanterna no ha tornat al seu cotxe. Després d’una recerca extensiva sense èxit, el comandament decideix revisar minuciosament a peu els vorals, marges i zones fosques dels camins i rieres. Quina metodologia s’aplica i quines característiques té segons l’apartat 5.2.1?',
      options: [
        'Recerca extensiva (5.1), perquè pressuposa víctima en moviment i requereix baixa necessitat de personal per pistes principals.',
        'Recerca intensiva per LÍNIES NATURALS (5.2.1), perquè pressuposa víctima estàtica i requereix més personal, però té alta velocitat d’execució i alta efectivitat nocturna.',
        'Recerca per contenció (5.4), perquè tanca un perímetre exterior amb poc personal quan la víctima es troba en moviment durant la nit.',
        'Recerca canina per venteig (5.6.2) dins de l’edifici del Centre de Comandament per detectar la direcció del vent abans de sortir a peu.'
      ],
      correctIndex: 1,
      explanation: 'Apartat 5.2.1 del manual MAN.SVMN.000: la recerca intensiva per línies naturals explora vorals, marges i zones fosques sota la hipòtesi que la persona es troba estàtica; requereix més personal, però té una alta velocitat d’execució i una alta efectivitat en recerca nocturna.'
    },
    {
      id: 't31-q13',
      difficulty: 'Difícil',
      question: 'Respecte a les metodologies de recerca humana en el medi natural (MAN.SVMN.000), assenyala quina afirmació és INCORRECTA:',
      options: [
        'La recerca extensiva parteix de la hipòtesi que la víctima està en moviment i utilitza poc personal a alta velocitat per pistes i camins.',
        'La recerca intensiva per sectors realitza un escombrat total en paral·lel, requereix molt personal, té baixa velocitat i màxima minuciositat.',
        'La recerca de punts probables comprova directament refugis, masies abandonades, coves, fonts o miradors freqüentats.',
        'La recerca extensiva parteix de la hipòtesi que la víctima està inconscient i immòbil fora dels camins, per la qual cosa és la metodologia més lenta i minuciosa de totes.'
      ],
      correctIndex: 3,
      explanation: 'És incorrecte: la recerca extensiva pressuposa víctima EN MOVIMENT i és ràpida amb poc personal per camins i pistes; la que pressuposa víctima estàtica/inconscient i és lenta i minuciosa és la recerca intensiva per sectors.'
    },
    {
      id: 't31-q14',
      difficulty: 'Difícil',
      question: 'Sobre l’actuació del Grup Caní de Recerca (GRCR) i la gestió de l’UPA (Últim Punt d’Albirament) al manual MAN.SVMN.000, quina afirmació és INCORRECTA?',
      options: [
        'Els gossos de rastreig segueixen el recorregut a partir de les partícules d’olor al terra, en suspensió i als elements en contacte, amb mostra d’olor i preservant l’UPA.',
        'Els gossos de venteig treballen solts detectant cons d’olor humana genèrica dispersa a l’aire, i requereixen que la zona estigui lliure d’altres cercadors.',
        'La primera dotació que arriba a l’UPA ha d’abalisar-lo i protegir-lo immediatament perquè ningú no contamini el rastre olfactiu.',
        'Per coordinar millor l’operatiu, el Centre de Comandament i l’estacionament de tots els camions s’han d’ubicar just damunt mateix de l’UPA.'
      ],
      correctIndex: 3,
      explanation: 'És incorrecte: aparcar camions o muntar el Centre de Comandament damunt de l’UPA destrueix i contamina el rastre olfactiu per als gossos de rastreig. El CCA s’ha d’ubicar a prop però ALLUNYAT de l’UPA.'
    },
    {
      id: 't31-q15',
      difficulty: 'Mitjà',
      question: 'Una dotació de bombers localitza un excursionista perdut però COMPLETAMENT IL·LÈS, lleugerament esgotat, sense cap lesió ni bloqueig físic, i l’acompanya caminant pel sender fins al seu vehicle donant-li aigua i llum sense fer cap maniobra tècnica de cordes. Com classifica el Capítol 2 aquesta intervenció?',
      options: [
        'Guiatge.',
        'Acompanyament.',
        'Rescat.',
        'Evacuació.'
      ],
      correctIndex: 1,
      explanation: 'L’Acompanyament és l’auxili PRESENCIAL d’una persona il·lesa o esgotada fins a lloc segur sense maniobres tècniques. (El Guiatge és remot per telèfon; el Rescat és amb persona ferida o bloquejada; l’Evacuació és preventiva per un risc extern).'
    },
    {
      id: 't31-q16',
      difficulty: 'Difícil',
      question: 'Segons les maniobres bàsiques amb cordes de l’apartat 4.2 del manual MAN.SVMN.000, quina classificació d’ancoratges (4.2.1) i quina definició de tirolina (4.2.5) són correctes?',
      options: [
        'Ancoratges artificials: exclusivament vehicles i maquinària pesant | Tirolina: descens controlat individual amb bloquejador de puny i pedal.',
        'Ancoratges naturals (arbres, blocs de roca, formacions sòlides) i artificials (pitons, parabolts, espits, friends o tascons) | Tirolina: una o més cordes fortament tensionades entre dos punts elevats amb una politja per travessar rius, barrancs o pendents.',
        'Ancoratges naturals: únicament pitons i espits | Tirolina: línia de vida horitzontal perquè cada membre progressi amb baga d’ancoratge.',
        'Ancoratges artificials: exclusivament arbres caiguts i troncs | Tirolina: ascens pel terreny natural mitjançant tècniques d’escalada assegurada.'
      ],
      correctIndex: 1,
      explanation: 'Apartat 4.2.1: els ancoratges poden ser naturals (arbres, blocs de roca, formacions sòlides) o artificials (pitons, parabolts, espits o ancoratges mòbils com friends o tascons). Apartat 4.2.5: la tirolina consisteix en una o més cordes fortament tensionades entre dos punts elevats sobre les quals llisca una politja.'
    },
    {
      id: 't31-q17',
      difficulty: 'Fàcil',
      question: 'Quina seu del GRAE a Catalunya concentra també la base del GRAE Subaquàtic i l’helicòpter de rescat amb grua i personal mèdic del GEM, i quins dos plans especials de protecció civil s’integren al Capítol 1 de MAN.SVMN.000?',
      options: [
        'Seu d’Olot | Plans INFOCAT (incendis forestals) i INUNCAT (inundacions), sota el marc de la Llei 5/1994.',
        'Seu de Cerdanyola del Vallès | Plans NEUCAT (nevades) i ALLAUCAT (allaus), sota el marc de la Llei 5/1994.',
        'Seu de Valls | Plans PLASEQCAT (risc químic) i TRANSCAT (accidents de trànsit), sota el marc de la Llei 5/1994.',
        'Seu de la Seu d’Urgell | Plans PENTA (energia elèctrica) i RADCAT (risc radiològic), sota el marc de la Llei 5/1994.'
      ],
      correctIndex: 1,
      explanation: 'A Cerdanyola del Vallès hi ha una de les 4 seus del GRAE Muntanya (juntament amb Olot, la Seu d’Urgell i Valls), a més del GRAE Subaquàtic i l’helicòpter de rescat amb grua i metge del GEM. Els plans del Capítol 1 són NEUCAT i ALLAUCAT.'
    },
    {
      id: 't31-q18',
      difficulty: 'Mitjà',
      question: 'Quina és la diferència principal entre la Recerca Intensiva per Sectors i la Recerca de Punts Probables segons el Capítol 5 del manual MAN.SVMN.000?',
      options: [
        'La intensiva per sectors fa un escombrat en línia paral·lela cobrint el 100% d’una parcel·la (molt personal, baixa velocitat, màxima minuciositat), mentre que la de punts probables comprova directament llocs d’interès concrets (masies, refugis, coves, fonts).',
        'La intensiva per sectors es fa únicament en vehicle tot terreny a gran velocitat per pistes asfaltades (poc personal, alta velocitat), mentre que la de punts probables tanca un perímetre exterior amb desenes de patrulles per contenir una víctima en moviment.',
        'La de punts probables és una tècnica exclusiva dels gossos de venteig en zones sense vegetació, mentre que la intensiva per sectors s’executa exclusivament des de l’aire amb helicòpter i càmera tèrmica durant les primeres hores de recerca diürna.',
        'Totes dues metodologies parteixen de la hipòtesi que la víctima camina a gran velocitat per carreteres secundàries, però la intensiva per sectors utilitza guiatge telefònic remot i la de punts probables utilitza ràpel guiat i tirolines.'
      ],
      correctIndex: 0,
      explanation: 'La recerca intensiva per sectors pentina minuciosament tota una parcel·la en paral·lel (molt personal, baixa velocitat); la de punts probables envia equips ràpids a comprovar refugis, cabanes, masies o zones freqüentades.'
    }
  ]
};
