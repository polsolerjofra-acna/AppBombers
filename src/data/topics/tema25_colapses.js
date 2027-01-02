export const tema25Colapses = {
  id: 'tema-30',
  number: 30,
  code: 'MAN.SVES.000',
  title: 'Intervenció Bàsica en Estructures Col·lapsades, Apuntalaments i INSARAG',
  category: 'Manual Operatiu SGO — Salvament en Estructures Col·lapsades',
  estimatedMinutes: 45,
  importance: {
    title: "Radar d'Examen — Tema 30 (MAN.SVES.000 V.1): Col·lapses, GREC, Apuntalaments i Senyals",
    frequency: 'Molt Alta (3-4 preguntes fixes sobre GREC 2021, puntals ≤1 m / 1.000 kg, marcatge INSARAG, LACES i senyals acústics)',
    summary:
      "Manual de rescat en col·lapses: història d'INSARAG (Mèxic 1985, Armènia 1988) i creació del GREC (2021 / STRAC 2025), 3 fases de recerca (Física, Instrumentalitzada amb geòfons, Canina per venteig), apuntalaments (≤ 1 m, 1.000 kg/puntal, Sotapont-Puntals-Jaç, tornapuntes 45°–60°), marcatge INSARAG (V ~50 cm, L-n, D-n, ratllat = Clear), distància mínima de dues edificacions no afectades, protocol LACES (§6.4) i senyals acústics (§6.5).",
    hotTopics: [
      'Cap. 1: Terratrèmols de Mèxic (1985) i Armènia (1988) → creació d’INSARAG (ONU, anys 90), OSOCC i equips USAR (lleugers, mitjans, pesats). GREC (Grup de Recolzament en Estructures Col·lapsades) constituït l’any 2021 (certificació europea STRAC iniciada el 2025).',
      'Cap. 2-3: Col·lapse Total, Parcial i Secundari (el més perillós per als bombers durant el rescat) i les 3 fases de recerca: 1) Física (avanç en línia, cercles concèntrics, habitacions múltiples + Crida i escolta), 2) Instrumentalitzada (geòfons sísmics/acústics i càmeres) i 3) Canina (gossos ensinistrats/guia caní, maniobra de Venteig en silenci i sense gent).',
      'Cap. 4 (Apuntalaments): Distància màxima entre puntals ≤ 1 metre · Resistència considerada per puntal = 1.000 kg (1 tona) · Apuntalaments verticals (§4.1): 1. Sotapont (recull i reparteix), 2. Puntals (traslladen), 3. Jaç de taulons (reparteix) · Horitzontals (§4.2) · Inclinats (§4.3, tracció i compressió diagonal, tornapuntes 45°–60°).',
      'Cap. 5-6: Marcatge INSARAG de víctimes (V ~50 cm, L-n vives, D-n mortes; ratllar línies fins a «Clear»), emplaçament de vehicles a una distància mínima de dues edificacions no afectades i per sobre de l’edificació afectada en pendents (§6.1), protocol LACES (§6.4) i senyals acústics (§6.5: 3 tocs curts = evacuació immediata; 1 toc llarg = aturada mantenint posicions; 1 toc llarg + 1 curt = reprendre; tocs curts repetitius = socors).'
    ],
    traps: [
      'Confondre els senyals acústics (§6.5, doc pàg. 23 / PDF pàg. 24): 3 tocs curts = EVACUACIÓ IMMEDIATA! 1 toc llarg = ATURADA DE TOTES LES OPERACIONS MANTENINT POSICIONS! 1 toc llarg + 1 toc curt = REPRENEM LES OPERACIONS! Tocs curts repetitius = SOCORS!',
      'Superar 1 metre de separació entre puntals o atribuir més de 1.000 kg de càrrega a un puntal estàndard en càlculs d’apuntalament d’emergència.',
      'Invertir les 3 parts d’un apuntalament vertical (§4.1): a dalt sota el sostre va el SOTAPONT (recull i reparteix la càrrega), al mig els PUNTALS (traslladen la càrrega) i a baix a terra el JAÇ DE TAULONS (reparteix la càrrega)!'
    ]
  },
  pages: [
    {
      pageNumber: 1,
      shortLabel: 'Pàg. 1 · Cap. 1-3 INSARAG, GREC i Recerca',
      title: '1–3. Història d’INSARAG, el Grup GREC (2021), Tipus de Col·lapses i les 3 Fases de Recerca',
      subtitle: 'Mèxic 85 i Armènia 88, equips USAR, col·lapse secundari i recerca física, instrumental i canina.',
      blocks: [
        {
          type: 'text',
          heading: '1. Origen d’INSARAG (ONU), Equips USAR i Creació del GREC (2021 / STRAC 2025)',
          paragraphs: [
            "Arran dels terratrèmols de Mèxic (1985) i Armènia (1988), les Nacions Unides van crear als anys 1990 el grup INSARAG (International Search and Rescue Advisory Group) per estandarditzar el rescat urbà.",
            "INSARAG coordina els centres OSOCC (On-Site Operations Coordination Centre) i classifica els equips internacionals USAR (Urban Search And Rescue) en 3 categories: Lleugers, Mitjans i Pesats.",
            "Als Bombers de la Generalitat, l'any 2021 es va constituir oficialment el GREC (Grup de Recolzament en Estructures Col·lapsades), especialista en apuntalaments i rescat USAR (Badalona 2020 i 2024, Pont de Vilomara 2022, Armènia 2024 i certificació europea STRAC el 2025)."
          ]
        },
        {
          type: 'table',
          title: '2–3. Tipus de Col·lapses i Les 3 Metodologies de Recerca de Víctimes (MAN.SVES.000)',
          subtitle: 'Classificació d’esfondraments i fases de localització sota runa',
          headers: ['Concepte / Fase de Recerca', 'Definició i Mètode Oficial del Manual', 'Condició Operativa Clau'],
          rows: [
            ['Col·lapse Total vs. Parcial', 'Total: esfondrament complet de l’edifici · Parcial: només una part cedeix', 'Generen cavitats o buits de supervivència sota elements rígids'],
            ['Col·lapse Secundari', 'Segon esfondrament d’elements inestables mentre els bombers estan treballant', 'És el PRINCIPAL RISC MORTAL per als rescatadors (cal apuntalar i vigilar!)'],
            ['1. Recerca Física (§3.1)', 'Inspecció visual/auditiva + Crida i escolta. Patrons: avanç en línia, cercles concèntrics i habitacions múltiples', 'Es demana silenci absolut, un bomber crida/pica i la resta escolten'],
            ['2. Recerca Instrumentalitzada (§3.2)', 'Ús de GEÒFONS (sensors sísmics/acústics de vibració) i CÀMERES endoscòpiques/pèrtiga', 'Exigeix aturar generadors i maquinària (silenci absolut: 1 toc llarg!)'],
            ['3. Recerca Canina (§3.3)', 'Gossos ensinistrats amb guia caní fent la maniobra de VENTEIG (olor humana a l’aire)', 'Exigeix silenci, immobilitat i retirar equips de la zona calenta']
          ]
        }
      ]
    },
    {
      pageNumber: 2,
      shortLabel: 'Pàg. 2 · Cap. 4 Apuntalaments',
      title: '4. Apuntalaments d’Emergència: Parts, Distància (≤ 1 m), Càrrega (1.000 kg) i Angles',
      subtitle: 'Sotapont, puntals i jaç de taulons, apuntalaments horitzontals i inclinats (45° a 60°).',
      blocks: [
        {
          type: 'text',
          heading: '4.1–4.3. Principis de l’Apuntalament d’Emergència i les Seves 3 Parts',
          paragraphs: [
            "Un apuntalament d'emergència no pretén aixecar ni retornar l'estructura deformada a la seva posició original (forçar-la podria trencar-la!), sinó CONSOLIDAR i sostenir els elements danyats per evitar un col·lapse secundari i obrir un corredor segur.",
            "Criteris numèrics oficials (Cap. 4): separació màxima entre puntals consecutius ≤ 1 METRE, i càrrega màxima segura considerada de 1.000 kg (1 tona) per puntal.",
            "Un apuntalament vertical (§4.1) consta de 3 PARTS (de dalt a baix):",
            "• 1) SOTAPONT (a dalt, contra el sostre o biga): La seva funció és RECOLLIR I REPARTIR la càrrega de l'element danyat.",
            "• 2) PUNTALS (al mig, verticals): La seva funció és TRASLLADAR la càrrega cap avall.",
            "• 3) JAÇ DE TAULONS o Solera (a baix, sobre el terra): La seva funció és REPARTIR la càrrega en més superfície per no punxar el forjat inferior."
          ]
        },
        {
          type: 'text',
          heading: '⚠️ No confondre! Vertical (§4.1) vs. Horitzontal (§4.2) vs. Inclinat (§4.3)',
          paragraphs: [
            "• VERTICAL (§4.1): Sotapont (dalt, recull i reparteix) → Puntals (mig, traslladen, ≤ 1 m, 1.000 kg/u) → Jaç de taulons (baix, reparteix).",
            "• HORITZONTAL (§4.2): Estampa o sosté murs enfrontats o parets d'una rasa. • INCLINAT (§4.3): Conté façanes o murs amb risc de bolcada treballant en tracció i compressió diagonal (tornapuntes a 45°–60°)."
          ]
        },
        {
          type: 'diagram',
          title: 'Esquema de les 3 Parts de l’Apuntalament (≤ 1 m · 1.000 kg), Marcatge INSARAG i Senyals Acústics',
          diagramType: 'shoring_insarag',
          caption:
            '1) De dalt a baix: Sotapont (recull i reparteix) → Puntals (traslladen, separats ≤ 1 m, 1.000 kg/puntal) → Jaç de taulons (reparteix). 2) Marcatge INSARAG amb V (~50 cm), L-n vives, D-n mortes i ratllat = Clear. 3) Senyals acústics (§6.5).'
        },
        {
          type: 'table',
          title: 'Tipologia d’Apuntalaments i Paràmetres Tècnics (MAN.SVES.000 Cap. 4)',
          subtitle: 'Verticals, horitzontals i inclinats (tornapuntes)',
          headers: ['Tipus d’Apuntalament', 'Aplicació Principal', 'Xifres i Angles Oficials d’Examen'],
          rows: [
            ['1. Apuntalament Vertical (§4.1)', 'Sostenir forjats, bigues, jàsseres o obertures (portes/finestres)', 'Separació entre puntals ≤ 1 m · Resistència considerada = 1.000 kg (1 t) per puntal'],
            ['2. Apuntalament Horitzontal (§4.2)', 'Estampar o sostenir dues parets paral·leles o les parets d’una rasa/excavació', 'Transmet l’empenta horitzontal d’un mur sà a l’altre'],
            ['3. Apuntalament Inclinat o Oblic (§4.3)', 'Estabilitzar façanes o murs de càrrega amb risc de bolcada cap a fora', 'Treballa en tracció i compressió diagonal; tornapuntes a 45°–60° amb el terra']
          ]
        }
      ]
    },
    {
      pageNumber: 3,
      shortLabel: 'Pàg. 3 · Cap. 5-6 INSARAG, LACES i Senyals',
      title: '5–6. Senyalització INSARAG de Víctimes, Emplaçament, LACES i Senyals Acústics',
      subtitle: 'Marcatge V (~50 cm), L-n, D-n, emplaçament (2 edificacions), protocol LACES (§6.4), EPI (§6.3) i codi de botzina/xiulet.',
      blocks: [
        {
          type: 'text',
          heading: '5. Senyalització INSARAG i 6. Seguretat Operativa (§6.1–§6.6)',
          paragraphs: [
            "En una zona de col·lapse s'utilitzen cintes i bastons lluminosos: VERMELL indica zona de perill o accés prohibit (creu 'X' = no passar), mentre que VERD indica ruta segura.",
            "Per marcar VÍCTIMES (Cap. 5) s'utilitza el sistema INSARAG: es pinta una 'V' (~50 cm) amb fletxa cap al punt potencial; un cop confirmades s'anota 'L - n' (vives) i 'D - n' (mortes). Quan totes les línies 'L' o 'D' hagin estat ratllades, s'entén que totes les víctimes detectades han estat evacuades i la zona queda revisada, sense víctimes ni indicis ('Clear').",
            "Emplaçament i seguretat (§6.1): els vehicles s'han de col·locar a una distància mínima de dues edificacions no afectades respecte el lloc del col·lapse, i en carrers amb pendent per sobre de l'edificació afectada. Control d'accessos, identificació de riscos principals, guaita i Equip SOS (sense cap altra funció operativa).",
            "Població afectada (§6.2): perímetre de seguretat, desallotjament preventiu, control de circulació i atenció psicosocial (ex. Torroella de Montgrí 2021). EPI (§6.3): mascareta FFP3 (pols en suspensió), ERA (amiant o partícules tòxiques) i botes amb protecció davantera i sola antiperforació.",
            "Protocol LACES (§6.4): L — Look (guaita: vigilància constant); A — Ancoratge (punt d'entrada controlat i identificable per a la traçabilitat i registre de l'equip); C — Comunicacions (ràdio o visual contínua); E — Escapament (rutes d'evacuació ràpides, clares i lliures); S — Seguretat / refugi (zones segures o de refugi dins l'escenari, fins i tot dins zona calenta: espais apuntalats, racons de murs intactes, vehicles blindats).",
            "6 riscos específics (§6.6): col·lapse secundari, caigudes a diferent nivell, atmosferes tòxiques (CO, CO₂, metà, amiant), risc elèctric, fuites/acumulacions d'aigua i incendis latents."
          ]
        },
        {
          type: 'table',
          title: '6.5. Taula Oficial de Senyals Acústics d’Emergència en Col·lapses (MAN.SVES.000 doc pàg. 23 / PDF pàg. 24)',
          subtitle: 'Codi universal de botzina / sirena / xiulet — MEMORITZACIÓ OBLIGATÒRIA!',
          headers: ['Ordre Operativa', 'Senyal Acústic Oficial', 'Actuació Immediata'],
          rows: [
            ['🚨 EVACUACIÓ IMMEDIATA', '3 tocs curts', 'Evacuació immediata de la zona per perill imminent cap al punt de reunió'],
            ['✋ ATURADA DE TOTES LES OPERACIONS', '1 toc llarg', 'Aturada de totes les operacions, mantenint posicions'],
            ['▶ REPRENEM LES OPERACIONS', '1 toc llarg + 1 toc curt', 'Situació estabilitzada; es reprenen les operacions'],
            ['🆘 SOCORS', 'Tocs curts repetitius', 'Activació immediata d’ajuda cap al punt d’emissió del so']
          ]
        },
        {
          type: 'visualGuide',
          code: 'MAN.SVES.000 · §5',
          title: 'Marcatge INSARAG de Víctimes',
          imageSrc: '/manual-figures/t30_marcatge_insarag.jpg',
          imageAlt: 'Taula oficial INSARAG amb exemples de marcatge de víctimes V, L i D',
          sourceLabel: 'Imatge oficial: MAN.SVES.000 v.1 (pàg. 20) — Estructures Col·lapsades',
          metrics: [
            { value: 'V · ~50 cm', label: 'Víctimes potencials' },
            { value: 'L - n', label: 'Vives confirmades' },
            { value: 'D - n', label: 'Mortes confirmades' }
          ],
          example: 'Si hi ha 2 víctimes vives detectades (L-2) i se’n rescata 1, es ratlla L-2 i s’escriu L-1 a sota. Quan totes les línies L i D queden ratllades, no queda cap víctima pendent.',
          keyPoint: 'No esborris mai el marcatge anterior: es RATLLA la xifra antiga i s’escriu la restant perquè quedi traçabilitat completa!'
        },
        {
          type: 'visualGuide',
          code: 'MAN.SVES.000 · §6.1',
          title: 'Emplaçament Segur de Vehicles en Col·lapses',
          imageSrc: '/manual-figures/t30_emplacament_2h.jpg',
          imageAlt: 'Distància segura de vehicles igual o superior a 2 vegades l’alçada de l’edifici',
          sourceLabel: 'Imatge oficial: MAN.SVES.000 v.1 (pàg. 20) — Estructures Col·lapsades',
          metrics: [
            { value: '≥ 2 × h', label: 'Distància segura mínima' },
            { value: 'h', label: 'Alçada de l’edifici afectat' },
            { value: 'Via lliure', label: 'Sortida immediata' }
          ],
          example: 'Davant d’un edifici inestable de 12 m d’alçada, la zona d’exclusió i emplaçament segur per als vehicles s’estableix com a mínim a 24 m (2 × 12 m) de la façana.',
          keyPoint: 'Mai aparquis dins el radi de caiguda de façana — mantén una distància mínima de 2 vegades l’alçada h!'
        }
      ]
    },
    {
      pageNumber: 4,
      shortLabel: 'Pàg. 4 · Mode Nen Petit i Trucs',
      title: 'Síntesi Visual i Trucs Mnemotècnics: Apuntalaments i Codi de Xiulet',
      subtitle: 'Com no confondre mai els senyals acústics ni les parts d’un apuntalament.',
      blocks: [
        {
          type: 'easy',
          title: 'Mode Nen Petit: L’Entrepà de l’Apuntalament i el Semàfor Sonor de la Botzina!',
          metaphor:
            'Pensa en un apuntalament vertical com un entrepà que aguanta el sostre:',
          explanation:
            "• DALT (Sotapont): Toca el sostre i RECULL I REPARTEIX el pes.\n• MIG (Puntals): Separats ≤ 1 m (1.000 kg/u), TRASLLADEN el pes cap avall.\n• BAIX (Jaç de taulons): Fa de llit a terra i REPARTEIX el pes.\n• Botzina (§6.5): 3 tocs curts = EVACUACIÓ IMMEDIATA! | 1 toc llarg = ATURAR mantenint posicions | 1 toc llarg + 1 toc curt = REPRENDRE | Tocs curts repetitius = SOCORS!",
          takeaway: 'Sotapont (dalt, recull i reparteix) → Puntals (mig, ≤ 1 m, 1.000 kg) → Jaç (baix, reparteix) | 3 curts = Evacuar | 1 llarg = Aturar mantenint posicions.'
        },
        {
          type: 'mnemonic',
          title: 'Regla Mnemotècnica · Codi Complet d’Avisos Sonors en Col·lapses (§6.5)',
          acronym: '3 CURTS = EVACUAR  |  1 LLARG = ATURAR (manté posicions)  |  1 LLARG + 1 CURT = REPRENDRE  |  REPETITIUS = SOCORS',
          trick:
            '• 3 tocs curts → Evacuació immediata de la zona per perill imminent.\n• 1 toc llarg → Aturada de totes les operacions, mantenint posicions.\n• 1 toc llarg + 1 toc curt → Reprenem les operacions, situació estabilitzada.\n• Tocs curts repetitius → Socors.',
          example:
            'Si sents 3 tocs curts seguits, deixa les eines i evacua al moment. Si sents 1 toc llarg, atura les operacions mantenint posicions.'
        }
      ]
    },
    {
      pageNumber: 5,
      isSummary: true,
      shortLabel: 'Pàg. 5 · Resum 1/2',
      title: 'Resum Imprescindible d’Examen (1/2) — INSARAG, GREC, Recerca i Apuntalaments',
      subtitle: 'Síntesi d’alta densitat dels Capítols 1 a 4 del manual MAN.SVES.000.',
      blocks: [
        {
          type: 'table',
          title: 'Quadre Sinòptic 1: Història, Recerca i Xifres d’Apuntalament',
          subtitle: 'Dades clau dels Capítols 1, 2, 3 i 4',
          headers: ['Concepte', 'Dada Oficial Exacta', 'Detall d’Examen'],
          rows: [
            ['Origen INSARAG i USAR', 'Terratrèmols Mèxic (1985) i Armènia (1988) → INSARAG (anys 90)', 'Centre OSOCC · Equips USAR: Lleugers, Mitjans i Pesats'],
            ['Grup GREC (Bombers)', 'Constituït oficialment l’any 2021 (certificació STRAC el 2025)', 'Intervencions: Badalona 2020/2024, Pont de Vilomara 2022, Armènia 2024'],
            ['3 Fases de Recerca', '1. Física (Crida i escolta) · 2. Instrumental (Geòfons/Càmeres) · 3. Canina (Venteig)', 'En recerca instrumental i canina cal silenci i zona lliure de personal'],
            ['Xifres de Puntals', 'Distància màxima entre puntals ≤ 1 metre · Resistència = 1.000 kg/puntal', 'No es busca aixecar l’estructura sinó consolidar-la'],
            ['3 Parts Apuntalament Vertical', '1. Sotapont (dalt: recull i reparteix) → 2. Puntals (mig: traslladen) → 3. Jaç de taulons (baix: reparteix)', 'Apartat 4.1 de MAN.SVES.000'],
            ['Apuntalament Inclinat', 'Tornapuntes amb angle òptim de 45° a 60° amb el terra', 'Per contenir façanes o murs amb risc de bolcada exterior']
          ]
        }
      ]
    },
    {
      pageNumber: 6,
      isSummary: true,
      shortLabel: 'Pàg. 6 · Resum 2/2',
      title: 'Resum Imprescindible d’Examen (2/2) — Marcatge INSARAG, LACES i Senyals Acústics',
      subtitle: 'Síntesi d’alta densitat dels Capítols 5 i 6 del manual MAN.SVES.000.',
      blocks: [
        {
          type: 'table',
          title: 'Quadre Sinòptic 2: Codis Visuals i Acústics de Seguretat en Col·lapses',
          subtitle: 'Dades clau dels Capítols 5 i 6',
          headers: ['Àmbit de Seguretat', 'Codi / Xifra Oficial Exacta', 'Significat Operatiu'],
          rows: [
            ['Cintes i Sticks de Color', 'Vermell = Perill / No passar (X) · Verd = Ruta segura', 'Abalisament dinàmic de corredors d’entrada i sortida'],
            ['Marcatge Víctimes INSARAG', 'Lletra "V" (~50 cm) + fletxa · "L - n" (Vives) · "D - n" (Mortes)', 'Es ratllen les línies en evacuar-les; totes ratllades = revisada "Clear"'],
            ['Emplaçament de Vehicles (§6.1)', 'Distància mínima de dues edificacions no afectades', 'En carrers amb pendent, per sobre de l’edificació afectada'],
            ['Protocol LACES (§6.4)', 'Look (guaita) · Ancoratge · Comunicacions · Escapament · Seguretat (refugi)', 'Obligatori dins l’escenari de col·lapse estructural'],
            ['Senyal d’EVACUACIÓ (§6.5)', '3 tocs curts', 'Evacuació immediata de la zona per perill imminent'],
            ['ATURADA / REPRENDRE / SOCORS (§6.5)', '1 toc llarg (aturada mantenint posicions) | 1 llarg + 1 curt (reprenem) | Curts repetitius (socors)', 'Comunicació acústica universal a tota la zona calenta']
          ]
        },
        {
          type: 'table',
          title: 'Casos Pràctics i Supòsits Reals en Servei — Col·lapses Estructurals (MAN.SVES.000)',
          subtitle: 'Resolució operativa d’esfondraments i senyalització INSARAG sobre el terreny',
          headers: ['Supòsit Real en Servei', 'Avaluació de Riscos Estructurals', 'Actuació Operativa i Marcatge INSARAG'],
          rows: [
            [
              '1. Esfondrament parcial amb víctima localitzada sota una llosa inclinada',
              'Risc de col·lapse secundari per vibracions, sobrecàrrega o rèpliques; pols/amiant possible.',
              'Vehicles a mínim dues edificacions no afectades (§6.1), guaita i Equip SOS, FFP3 (o ERA si amiant), recerca en silenci (Física → Instrumental → Canina), apuntalament vertical (§4.1: Sotapont + Puntals ≤ 1 m, 1.000 kg/u + Jaç de taulons), abalisament verd/vermell i marcatge INSARAG ("V" ~50 cm + fletxa, "L-1").'
            ],
            [
              '2. Façana desplomada amb risc de bolcada cap a la via pública',
              'Pèrdua d’estabilitat lateral del mur amb perill de caiguda sobre l’àrea de treball.',
              'Perímetre de seguretat (mínim 2 edificacions no afectades), apuntalament inclinat (§4.3: tracció i compressió diagonal, tornapuntes a 45°–60°), protocol LACES i control acústic (3 tocs curts = evacuació immediata; 1 toc llarg = aturada mantenint posicions).'
            ]
          ]
        }
      ]
    }
  ],
  quiz: [
    {
      id: 't30-q1',
      difficulty: 'Mitjà',
      question: 'Segons el Capítol 6.5 del manual MAN.SVES.000, quin és el senyal acústic d’emergència que ordena EVACUACIÓ IMMEDIATA i quin ordena ATURADA DE TOTES LES OPERACIONS mantenint posicions?',
      options: [
        'Evacuació immediata: 1 toc llarg | Aturada de totes les operacions: 3 tocs curts.',
        'Evacuació immediata: 3 tocs curts | Aturada de totes les operacions: 1 toc llarg.',
        'Evacuació immediata: 1 toc llarg + 1 toc curt | Aturada de totes les operacions: 2 tocs llargs.',
        'Evacuació immediata: tocs curts repetitius | Aturada de totes les operacions: 2 tocs curts.'
      ],
      correctIndex: 1,
      explanation: 'Apartat 6.5 (doc pàg. 23 / PDF pàg. 24): 3 tocs curts = evacuació immediata per perill imminent; 1 toc llarg = aturada de totes les operacions mantenint posicions; 1 toc llarg + 1 toc curt = reprenem operacions; tocs curts repetitius = socors.'
    },
    {
      id: 't30-q2',
      difficulty: 'Mitjà',
      question: 'En un apuntalament d’emergència (Cap. 4 del manual MAN.SVES.000), quina és la distància màxima permesa entre puntals i quina resistència màxima de càrrega es considera per a cada puntal?',
      options: [
        'Distància màxima entre puntals: ≤ 2 metres (no pot superar els 2 metres) | Resistència màxima considerada: 2.500 kg (2,5 tones) per puntal.',
        'Distància màxima entre puntals: ≤ 1 metre (no pot superar el metre) | Resistència màxima considerada: 1.000 kg (1 tona) per puntal.',
        'Distància màxima entre puntals: ≤ 0,5 metres (no pot superar els 50 cm) | Resistència màxima considerada: 500 kg (0,5 tones) per puntal.',
        'Distància màxima entre puntals: ≤ 1,5 metres (no pot superar el metre i mig) | Resistència màxima considerada: 3.000 kg (3 tones) per puntal.'
      ],
      correctIndex: 1,
      explanation: 'Segons el Capítol 4 del manual MAN.SVES.000, la distància entre puntals no ha de superar 1 metre i es calcula una capacitat portant segura de 1.000 kg (1 tona) per cada puntal.'
    },
    {
      id: 't30-q3',
      difficulty: 'Mitjà',
      question: 'Quines són les 3 parts fonamentals d’un apuntalament vertical (§4.1) ordenades de DALT a BAIX i quina funció compleix cadascuna?',
      options: [
        '1. Jaç de taulons (a dalt, recull la càrrega del sostre) → 2. Tornapuntes (al mig, transmeten l’empenta) → 3. Sotapont (a baix, reparteix la càrrega al terra).',
        '1. Sotapont (a dalt, recull i reparteix la càrrega) → 2. Puntals (al mig, traslladen la càrrega) → 3. Jaç de taulons (a baix sobre el terra, reparteix la càrrega).',
        '1. Solera (a dalt, fixa els puntals al forjat) → 2. Estampidors (al mig, suporten la compressió) → 3. Sotapont (a baix, evita el punxonament del terra).',
        '1. Falques (a dalt, ajusten l’alçada) → 2. Jàssera (al mig, rebrà l’esforç) → 3. Sabata metàl·lica (a baix, absorbeix l’empenta lateral).'
      ],
      correctIndex: 1,
      explanation: 'Apartat 4.1 del manual (apuntalaments verticals; §4.2 són els horitzontals): el Sotapont (superior) recull i reparteix la càrrega de l’element danyat; els Puntals la traslladen; i el Jaç de taulons (inferior) la reparteix al terra.'
    },
    {
      id: 't30-q4',
      difficulty: 'Mitjà',
      question: 'En un apuntalament inclinat o oblic per contenir un mur o façana, quin és l’angle òptim que han de formar les tornapuntes amb el terra?',
      options: [
        'Entre 10° i 20°.',
        'Entre 45° i 60°.',
        'Exactament 90°.',
        'Entre 75° i 85°.'
      ],
      correctIndex: 1,
      explanation: 'Apartat 4.3 del manual: en els apuntalaments inclinats les tornapuntes treballen de manera òptima formant un angle d’entre 45° i 60° amb l’horitzontal.'
    },
    {
      id: 't30-q5',
      difficulty: 'Mitjà',
      question: 'A quina distància mínima de seguretat s’han d’emplaçar els vehicles d’emergència en arribar a una estructura amb risc de col·lapse segons l’apartat 6.1 de MAN.SVES.000?',
      options: [
        'A una distància mínima d’una edificació no afectada, situant-los preferentment a la part baixa del pendent per facilitar l’accés.',
        'A una distància mínima de dues edificacions no afectades respecte el lloc del col·lapse, i en carrers amb pendent per sobre de l’edificació afectada.',
        'A una distància fixa mínima de 15 metres de la façana principal, sempre en línia perpendicular al carrer.',
        'Just davant la façana principal afectada per reduir el recorregut de les mànegues i eines.'
      ],
      correctIndex: 1,
      explanation: 'Apartat 6.1 del manual MAN.SVES.000: els vehicles s’han de col·locar a una distància mínima de dues edificacions no afectades respecte el lloc del col·lapse, i en carrers amb pendent per sobre de l’edificació afectada.'
    },
    {
      id: 't30-q6',
      difficulty: 'Fàcil',
      question: 'En quin any es va constituir oficialment el GREC (Grup de Recolzament en Estructures Col·lapsades) als Bombers de la Generalitat i quins dos terratrèmols històrics van motivar la creació d’INSARAG?',
      options: [
        'GREC: 1997 (amb certificació INSARAG el 2010) | Terratrèmols de Lisboa (1969) i San Francisco (1989).',
        'GREC: 2021 (amb procés de certificació STRAC el 2025) | Terratrèmols de Mèxic (1985) i Armènia (1988).',
        'GREC: 2011 (arran de la creació del GRAE urbà) | Terratrèmols d’Haití (2010) i Fukushima (2011).',
        'GREC: 2007 (integrat al Grup de Riscos Tecnològics) | Terratrèmols d’Itàlia (2009) i Lorca (2011).'
      ],
      correctIndex: 1,
      explanation: 'Capítol 1 del manual MAN.SVES.000: INSARAG neix arran dels terratrèmols de Mèxic (1985) i Armènia (1988), i el GREC es constitueix oficialment a Bombers de la Generalitat l’any 2021.'
    },
    {
      id: 't30-q7',
      difficulty: 'Mitjà',
      question: 'En el sistema de marcatge INSARAG de víctimes (Cap. 5 de MAN.SVES.000), què indiquen la lletra "V" (~50 cm), els codis "L - 2" i "D - 1", i com es marca que la zona queda revisada («Clear»)?',
      options: [
        'V = Vehicle sepultat; L - 2 = 2 víctimes Lleus; D - 1 = 1 víctima Desapareguda; es pinta una X verda en sortir.',
        'V = ubicació de víctima potencial; L - 2 = 2 víctimes vives; D - 1 = 1 víctima morta; quan totes les línies "L" o "D" hagin estat ratllades, s’entén que totes han estat evacuades i la zona queda revisada ("Clear").',
        'V = Zona Verda segura; L - 2 = 2 nivells de runa; D - 1 = 1 cavitat; es tanca amb un triangle blau.',
        'V = Via d’accés apuntalada; L - 2 = 2 línies de vida actives; D - 1 = 1 detector sísmic; es deixa sense ratllar.'
      ],
      correctIndex: 1,
      explanation: 'Capítol 5 del manual: V (~50 cm) + fletxa assenyala el punt de víctimes; L-n indica vives i D-n mortes; en evacuar-les es ratllen les línies fins que totes ratllades indiquen zona revisada, sense víctimes ni indicis («Clear»).'
    },
    {
      id: 't30-q8',
      difficulty: 'Mitjà',
      question: 'Quina maniobra olfactiva utilitzen els gossos ensinistrats amb guia caní (§3.3 de MAN.SVES.000) en estructures col·lapsades i quina condició ha de complir la zona calenta?',
      options: [
        'Maniobra de RASTREIG amb corretja curta seguint la petjada directa sobre la runa, amb un binomi de bombers avançant al costat.',
        'Maniobra de VENTEIG, exigint silenci i immobilitat i retirar els equips de la zona calenta perquè els gossos no marquin els bombers.',
        'Maniobra de MARCATGE PASSIU amb manteniment dels grups electrògens engegats.',
        'Els gossos ensinistrats només s’utilitzen un cop les retroexcavadores han retirat tots els forjats.'
      ],
      correctIndex: 1,
      explanation: 'Apartat 3.3 del manual: els gossos ensinistrats guiats pel guia caní treballen per venteig i requereixen silenci, immobilitat i retirar els equips de la zona calenta.'
    },
    {
      id: 't30-q9',
      difficulty: 'Fàcil',
      question: 'Segons §6.5 de MAN.SVES.000, quin senyal acústic indica que reprenem les operacions (situació estabilitzada)?',
      options: [
        '3 tocs curts.',
        '1 toc llarg seguit d’1 toc curt.',
        '1 sol toc llarg.',
        'Tocs curts repetitius.'
      ],
      correctIndex: 1,
      explanation: '1 toc llarg + 1 toc curt indica «Reprenem les operacions, situació estabilitzada» (§6.5, doc pàg. 23 / PDF pàg. 24).'
    },
    {
      id: 't30-q10',
      difficulty: 'Fàcil',
      question: 'Quins aparells s’utilitzen en la Fase 2 de Recerca Instrumentalitzada per detectar mínimes vibracions o cops de víctimes sepultades sota metres de runa?',
      options: [
        'Els explosímetres catalítics de %LII, els anemòmetres de paleta i els detectors multigas PID.',
        'Els GEÒFONS (sensors sísmics i acústics d’alta sensibilitat) i les càmeres endoscòpiques o de pèrtiga.',
        'Els dosímetres personals de radiació ionitzant i els espectròmetres portàtils de masses (FTIR).',
        'Els higròmetres ambientals, les brúixoles digitals de precisió i els inclinòmetres làser manuals.'
      ],
      correctIndex: 1,
      explanation: 'Apartat 3.2 del manual: la recerca instrumentalitzada empra geòfons (detecció acústica/sísmica de vibracions) i càmeres de cerca visual en cavitats.'
    },
    {
      id: 't30-q11',
      difficulty: 'Difícil',
      question: 'En una intervenció en un edifici d’habitatges de 4 plantes (PB + 3), la jàssera principal de la planta 2 presenta una fissura greu amb fletxa evident i risc de col·lapse secundari. Quina actuació operativa és IMPRESCINDIBLE en muntar l’apuntalament vertical?',
      options: [
        'Apuntalar únicament la planta 2 recolzant els puntals directament sobre el forjat d’aquesta planta sense element repartidor, ja que el formigó armat absorbeix la càrrega puntual.',
        'Apuntalar la jàssera afectada a la planta 2 i replicar l’apuntalament a totes les plantes inferiors (planta 1 i planta baixa) fins a transmetre la càrrega als fonaments o terreny ferm.',
        'Col·locar puntals només a la planta 3 (per sobre de la jàssera danyada) per suspendre-la mitjançant eslingues des del forjat de coberta i evitar sobrecarregar la planta 1.',
        'Aplicar força hidràulica amb els puntals telescòpics fins a retornar la jàssera a la seva cota horitzontal original abans que arribin els tècnics municipals a inspeccionar-la.'
      ],
      correctIndex: 1,
      explanation: 'Quan s’apuntala una jàssera o forjat en una planta elevada, el forjat inferior no sol estar dimensionat per suportar una càrrega puntual transmesa des de dalt; per això cal continuar apuntalant totes les plantes inferiors fins arribar a planta baixa / fonaments.'
    },
    {
      id: 't30-q12',
      difficulty: 'Mitjà',
      question: 'Respecte als elements i principis d’un apuntalament vertical d’emergència (MAN.SVES.000), assenyala quina afirmació és INCORRECTA:',
      options: [
        'La peça horitzontal superior en contacte directe amb el sostre o la jàssera danyada s’anomena sotapont i té la funció de recollir la càrrega.',
        'El jaç de taulons o solera es col·loca a la base inferior sobre el terra per repartir la càrrega i evitar el punxonament del forjat.',
        'Els puntals han de quedar aplomats verticalment (90°) mitjançant falques contraposades i amb una separació màxima entre puntals d’1 metre.',
        'La peça sotapont es col·loca sota les falques del terra per facilitar el desplaçament lateral del puntal quan augmenta la càrrega.'
      ],
      correctIndex: 3,
      explanation: 'És incorrecte: el sotapont sempre va a la part SUPERIOR (al sostre o jàssera danyada) per recollir la càrrega i repartir-la cap als puntals; a la base inferior hi va el jaç de taulons (solera).'
    },
    {
      id: 't30-q13',
      difficulty: 'Mitjà',
      question: 'Com afecta l’increment d’alçada d’un puntal vertical a la seva capacitat de càrrega admissible i quin fenomen mecànic en limita la resistència?',
      options: [
        'Augmenta la seva resistència proporcionalment a l’alçada perquè treballa millor a tracció que a compressió.',
        'No varia amb l’alçada: un puntal telescòpic de 4,5 metres suporta exactament la mateixa càrrega que un d’1,8 metres.',
        'Disminueix progressivament en augmentar l’alçada a causa del risc de vinclament (pandeig lateral per compressió), fent necessari l’arriostrament en grans alçades.',
        'Només disminueix en puntals de fusta, mentre que en els metàl·lics la resistència es duplica a partir dels 3 metres.'
      ],
      correctIndex: 2,
      explanation: 'A mesura que augmenta l’alçada (esveltesa) d’un puntal sotmès a compressió, la seva càrrega crítica disminueix dràsticament per vinclament; per això cal aplomar-los a 90° i arriostrar-los quan superen certes alçades.'
    },
    {
      id: 't30-q14',
      difficulty: 'Mitjà',
      question: 'Què significa cada lletra del protocol de seguretat LACES adaptat als col·lapses estructurals (§6.4 de MAN.SVES.000)?',
      options: [
        'L: Localització · A: Alerta · C: Contenció · E: Evacuació · S: Silenci.',
        'L: Look (guaita) · A: Ancoratge (punt d’entrada controlat i registre) · C: Comunicacions · E: Escapament · S: Seguretat (refugi).',
        'L: Límit · A: Apuntalament · C: Control d’accessos · E: Equip SOS · S: Senyals acústics.',
        'L: Llindar · A: Aïllament · C: Coordinació · E: Estabilització · S: Salvament.'
      ],
      correctIndex: 1,
      explanation: 'Apartat 6.4 del manual MAN.SVES.000: L = Look (guaita), A = Ancoratge (punt d’entrada controlat per a traçabilitat i registre), C = Comunicacions, E = Escapament (rutes lliures d’obstacles) i S = Seguretat (refugi dins l’escenari).'
    },
    {
      id: 't30-q15',
      difficulty: 'Difícil',
      question: 'En una intervenció per esfondrament parcial d’un edifici amb possibles víctimes atrapades sota runa, quin és l’ordre seqüencial d’actuació operativa correcte abans d’iniciar el desenrunament pesat?',
      options: [
        'Entrar directament amb retroexcavadores pesants per retirar la runa superficial, emplaçar els camions a la façana per facilitar el desenrunament i fer sondeig caní al final.',
        'Emplaçar vehicles a una distància mínima de dues edificacions no afectades (i per sobre en pendents), assegurar subministraments/guaita/Equip SOS, fer la recerca en silenci (física, instrumentalitzada i canina per venteig), marcar segons INSARAG i obrir corredors apuntalats.',
        'Marcar immediatament la façana com a "Clear" abans de confirmar víctimes i mantenir els grups electrògens engegats durant la recerca canina.',
        'Apuntalar primer els murs sans exteriors amb tornapuntes a 15° i esperar els tècnics municipals abans de tallar el gas i l’electricitat.'
      ],
      correctIndex: 1,
      explanation: 'Segons MAN.SVES.000: emplaçament segur (mínim dues edificacions no afectades i part alta en pendent, §6.1), guaita i Equip SOS, recerca en silenci (física, instrumentalitzada i canina per venteig), marcatge INSARAG (Cap. 5) i apuntalaments consolidats (Cap. 4).'
    },
    {
      id: 't30-q16',
      difficulty: 'Mitjà',
      question: 'Quin tipus d’apuntalament s’utilitza per contenir les dues parets paral·leles d’una rasa o excavació, i quin per estabilitzar una façana exterior amb risc de bolcada cap al carrer?',
      options: [
        'Rasa = Apuntalament inclinat amb tornapuntes a 15° sobre el fons | Façana = Jaç de taulons horitzontal sense puntals verticals ni inclinats.',
        'Rasa = Apuntalament horitzontal (estampidor) que transmet l’empenta d’un mur a l’altre | Façana = Apuntalament inclinat o oblic amb tornapuntes formant un angle òptim de 45° a 60° amb el terra.',
        'Rasa = Apuntalament vertical amb sotaponts i puntals separats 3 metres | Façana = Apuntalament vertical aplomat a 90° arran de vorera.',
        'Rasa = Sotapont vertical amb falques contraposades a la base | Façana = Apuntalament horitzontal (estampidor) ancorat a 90° contra la calçada.'
      ],
      correctIndex: 1,
      explanation: 'L’apuntalament horitzontal (estampidor) conté dues parets paral·leles o d’una rasa; l’apuntalament inclinat/oblic amb tornapuntes a 45°–60° estabilitza façanes o murs amb risc de bolcada.'
    },
    {
      id: 't30-q17',
      difficulty: 'Fàcil',
      question: 'En una operació de rescat en edifici col·lapsat (MAN.SVES.000), quina afirmació sobre la senyalització INSARAG i els senyals acústics (§6.5) és INCORRECTA?',
      options: [
        'Un senyal acústic de 3 tocs curts ordena l’evacuació immediata de la zona per perill imminent.',
        'Quan totes les línies "L" o "D" d’una marca INSARAG han estat ratllades, s’entén que totes les víctimes detectades han estat evacuades i la zona queda revisada ("Clear").',
        'La lletra "V" del marcatge INSARAG de víctimes fa aproximadament 50 cm d’alçada amb una fletxa que assenyala la possible ubicació.',
        'Un senyal acústic d’1 toc llarg ordena l’evacuació immediata de tots els bombers, mentre que 3 tocs curts ordenen aturar operacions mantenint posicions.'
      ],
      correctIndex: 3,
      explanation: 'És incorrecte (estan invertits!): 3 tocs curts = evacuació immediata per perill imminent; 1 toc llarg = aturada de totes les operacions mantenint posicions (§6.5).'
    }
  ]
};
