export const tema11IncendisVaris = {
  id: 'tema-26',
  number: 26,
  code: 'MAN.INXX.000',
  title: 'Intervenció bàsica en incendis varis',
  category: 'Manual Operatiu SGO — Vehicles (GLP/GNC/GNL/EV), Contenidors i Abocadors',
  estimatedMinutes: 45,
  importance: {
    title: "Radar d'Examen — Tema 26 (MAN.INXX.000 V.2): Incendis Varis",
    frequency: 'Molt Alta (4-5 preguntes fixes sobre etiquetes E/B/XTL, GLP vs GNC vs GNL, EV ≥1h i contenidors)',
    summary:
      "Versió 2 actualitzada del manual MAN.INXX.000: regula l'extinció d'incendis en vehicles de totes les propulsions (gasolina E5/E10/E85, dièsel B7/B10/XTL, GLP, GNC, GNL, elèctrics EV i hidrogen H₂), contenidors urbans (superfície i soterrats) i altres incendis urbans (pneumàtics i abocadors amb novetats de risc biològic i enfonsament). Inclou 4 pàgines de desenvolupament + 2 pàgines finals de Resum Executiu.",
    hotTopics: [
      'Cap. 1-2.5: Estadística 2023 (contenidors i vehicles lideren els incendis no estructurals), riscos de vehicles (CO, HCN, HCl, HF en bateries, amortidors i airbags) i zonatge d’exclusió de 25 metres.',
      'Cap. 2.6: Etiquetes europees UNE-EN 16942 (Cercle = Gasolina E5/E10/E85; Quadrat = Gasoil B7/B10/XTL [punt d’inflamació >62 °C]; Rombe = Gasos LPG, CNG, LNG, H2), camió SEMPRE a la part alta del pendent i aproximació a 45° amb Ø25.',
      'Cap. 2.7.2 (PARANY ESTRELLA): GLP (refredar dipòsit sense apagar la flama de la vàlvula), GNC (PROHIBIT tirar aigua sobre els cilindres de 200 bar!), GNL (desaconsellat tirar aigua al dipòsit criogènic ni a la bassa!) i Vehicle Elèctric EV (aigua en abundància i monitoritzar amb càmera tèrmica mínim 1 HORA després!).',
      'Cap. 3-4: Contenidors (colors, vidre verd amb xoc tèrmic, soterrats per inundació o escuma, foc en somort i risc biològic V.2), Pneumàtics (gran fum negre i piròlisi d’olis) i Abocadors (risc d’enfonsament de maquinària/bombers en cavitats cremades i risc biològic V.2).'
    ],
    traps: [
      'Parany mortal d’examen: En un vehicle de GNC (Gas Natural Comprimit a 200 bar) està PROHIBIT tirar aigua als cilindres perquè el xoc tèrmic fred bloqueja o cristal·litza el fusible tèrmic (TPRD a ~110 °C) i el dipòsit rebenta mecànicament!',
      'En un vehicle de GNL (Gas Natural Liquat criogènic a -162 °C), tirar aigua al dipòsit o al toll aporta calor, accelera l’ebullició i pot provocar un RPT (Rapid Phase Transition)!',
      'Confondre la forma geomètrica de les etiquetes europees de combustible: Cercle = Gasolina (E) | Quadrat = Dièsel (B / XTL) | Rombe = Gasos (LPG / CNG / LNG / H2).'
    ]
  },
  pages: [
    {
      pageNumber: 1,
      shortLabel: 'Pàg. 1 · Cap. 1-2.6 Vehicles i Etiquetes',
      title: '1–2.6. Incendis de Vehicles: Riscos, Zonatge (25 m), Etiquetes Europees i Emplaçament',
      subtitle: 'Gasos tòxics (CO, HCN, HCl, HF), etiquetes cercle/quadrat/rombe, pendent i aproximació a 45°.',
      blocks: [
        {
          type: 'text',
          heading: '1–2.5. Estadística, Riscos d’un Vehicle en Flames i Zonatge de 25 Metres',
          paragraphs: [
            "Segons les dades estadístiques del manual MAN.INXX.000 (any 2023), els incendis de contenidors i els incendis de vehicles constitueixen el gruix principal de les sortides per incendis no estructurals ni forestals a Catalunya.",
            "Un vehicle modern conté 150–200 kg de plàstics, escumes de poliuretà, cautxú i fluids que en cremar alliberen CO, HCN (cianur d'hidrogen), HCl i, en bateries d'ió liti, fluorur d'hidrogen (HF). Per això l'EPI pesant complet i l'ERA són obligatoris des del primer instant.",
            "ZONATGE OFICIAL (Secció 2.5): Es fixa un perímetre de seguretat (Zona Calenta) de MÍNIM 25 METRES al voltant del vehicle incendiat."
          ]
        },
        {
          type: 'table',
          title: '2.6. Etiquetatge Europeu de Combustibles (UNE-EN 16942) i Propulsions del Manual',
          subtitle: 'Formes geomètriques, sigles i propietats fisicoquímiques del Capítol 2 de MAN.INXX.000 V.2',
          headers: ['Forma Geomètrica', 'Codis de l’Etiqueta', 'Combustible i Dades Tècniques Oficials del Manual'],
          rows: [
            ['CERCLE (E = Etanol)', 'E5, E10, E85', 'Gasolina amb 5%, 10% o 85% d’etanol. Líquid molt volàtil amb punt d’inflamació ≈ -40 °C i vapors més pesants que l’aire (d = 3 a 4).'],
            ['QUADRAT (B = Biodièsel / XTL)', 'B7, B10, B20, B30, B100 i XTL', 'Gasoil / Dièsel amb % de biodièsel (FAME) o XTL (dièsel parafínic sintètic). DADA DEL MANUAL: Punt d’inflamació > 62 °C (entre 62 °C i 100 °C).'],
            ['ROMBE (Gasos)', 'LPG (GLP)', 'Gas Liquat del Petroli (propà + butà) emmagatzemat liquat a baixa pressió (~8 a 10 bar; vàlvula de seguretat tarada a ~27 bar). Més pesant que l’aire (d = 1,5–2,0).'],
            ['ROMBE (Gasos)', 'CNG (GNC)', 'Gas Natural Comprimit (metà CH₄) emmagatzemat en fase gasosa a ALTA PRESSIÓ (~200 bar)! Més lleuger que l’aire (d ≈ 0,55). Porta fusible tèrmic TPRD (~110 °C).'],
            ['ROMBE (Gasos)', 'LNG (GNL)', 'Gas Natural Liquat (metà CH₄) emmagatzemat criogènicament a -162 °C en tancs termo-aïllats (~8-16 bar) de camions pesants.'],
            ['ROMBE (Gasos) / EV', 'H2 (Hidrogen) | EV / HEV / PHEV', 'Hidrogen comprimit a 350 bar o 700 bar (flama gairebé invisible de dia, d = 0,07) | Vehicles elèctrics i híbrids amb bateria d’alta tensió (400-800 V) d’ió liti.']
          ],
          footnote: 'Memoritza: Cercle = Gasolina (E5/E10/E85) | Quadrat = Gasoil (B7/B10/XTL, punt inflamació >62 °C) | Rombe = Gasos (LPG 8-10 bar, CNG 200 bar, LNG -162 °C, H2 350/700 bar).'
        },
        {
          type: 'text',
          heading: '2.6.1 i 2.7.1. Ubicació de l’Autobomba en Pendent i Aproximació a 45° amb Ø25',
          paragraphs: [
            "• EMPLAÇAMENT DE L'AUTOBOMBA (2.6.1): L'autobomba s'estaciona sempre a sobrevent i, si la via té pendent, SEMPRE A LA PART ALTA DEL PENDENT (costa amunt respecte del vehicle incendiat) per evitar que un vessament de gasolina o gasoil en flames corri costa avall per sota del camió!",
            "• APROXIMACIÓ DEL BINOMI (2.7.1): S'utilitza línia d'atac de Ø 25 mm aproximant-se sempre en DIAGONAL A 45° (pels angles davanters o posteriors del vehicle), MAI de front ni per darrere."
          ]
        }
      ]
    },
    {
      pageNumber: 2,
      shortLabel: 'Pàg. 2 · Cap. 2.7.2 GLP, GNC, GNL i EV',
      title: '2.7.2. Maniobres Específiques per Propulsió: GLP vs. GNC vs. GNL vs. Elèctric (EV) i H₂',
      subtitle: 'La taula més preguntada del Tema 26: on tirar aigua, on està PROHIBIT i vigilància d’1 hora en EV.',
      blocks: [
        {
          type: 'table',
          title: '2.7.2. Protocol Oficial d’Extinció segons el Sistema de Propulsió del Vehicle (MAN.INXX.000 V.2)',
          subtitle: 'Memorització crítica: l’actuació amb l’aigua canvia radicalment entre GLP, GNC, GNL i EV!',
          headers: ['Propulsió del Vehicle', 'Pressió / Tª del Dipòsit', 'Dispositiu d’Alleujament', 'Maniobra Exacta amb l’Aigua (MAN.INXX.000 Secció 2.7.2)'],
          rows: [
            ['1. GLP (LPG - Autogàs: Propà/Butà)', 'Liquat a 8 – 10 bar', 'Vàlvula de sobrepressió per molla (~27 bar) que obre i tanca a polsacions.', '• SÍ REFRIGERAR EL DIPÒSIT amb abundant aigua per baixar la pressió interna i evitar la BLEVE.\n• NO APAGAR LA FLAMA del dardo que surt per la vàlvula mentre surti gas.'],
            ['2. GNC (CNG - Gas Natural Comprimit)', 'Gas a 200 bar (cilindres d’acer o composite)', 'Fusible tèrmic TPRD (s’obre de forma irreversible quan s’escalfa a ~110 °C).', '• PROHIBIT TIRAR AIGUA SOBRE ELS CILINDRES DE GNC!\n• Si tires aigua i refredes la vàlvula TPRD mentre el cilindre es crema, impedeixes que el fusible s’obri als 110 °C i el cilindre de 200 bar REBENTA mecànicament!'],
            ['3. GNL (LNG - Gas Natural Liquat en camions)', 'Criogènic a -162 °C (8 – 16 bar)', 'Vàlvules d’alleujament per evaporació (boil-off).', '• DESACONSELLAT TIRAR AIGUA sobre el dipòsit criogènic ni sobre un toll de GNL líquid a terra! L’aigua aporta calor al líquid a -162 °C i multiplica la vaporització.'],
            ['4. Vehicle Elèctric / Híbrid (EV / HEV / PHEV - Bateria Li-ion)', 'Alta Tensió (400 – 800 V CC, cables TARONJA)', 'Desconnexió del Service Plug / llaç de tall de 12V.', '• Projectar GRAN QUANTITAT D’AIGUA directament cap a la bateria per aturar l’embalaçament tèrmic (Thermal Runaway).\n• REGLA D’1 HORA: Un cop extingit, MONITORITZAR la bateria amb càmera tèrmica durant MÍNIM 1 HORA.'],
            ['5. Hidrogen (H₂ - Pila de combustible FCEV)', 'Gas comprimit a 350 bar o 700 bar', 'Fusible tèrmic TPRD.', '• Flama gairebé INVISIBLE de dia → usar sempre CÀMERA TÈRMICA per detectar el dardo abans d’acostar-s’hi. No refredar el TPRD ni apagar el dardo.']
          ],
          footnote: 'Resum d’or: GLP = SÍ aigua al dipòsit | GNC = PROHIBIT aigua als cilindres! | GNL = DESACONSELLAT aigua al tanc criogènic! | EV = Molta aigua + monitoritzar ≥ 1 HORA!'
        },
        {
          type: 'text',
          heading: '⚠️ No confondre! GNC (200 bar) vs. GNL (-162 °C) vs. H₂ (350/700 bar) vs. GLP (8–10 bar)',
          paragraphs: [
            "• GLP (8–10 bar, vàlvula de molla ~27 bar): SÍ que es refrigera el dipòsit amb aigua per evitar la BLEVE, però sense apagar la flama del dardo mentre surti gas.",
            "• GNC (200 bar, fusible tèrmic TPRD ~110 °C): PROHIBIT tirar aigua als cilindres! Si refredes el TPRD, impedeixes que s'obri i el cilindre pot rebentar mecànicament.",
            "• GNL (-162 °C criogènic): DESACONSELLAT tirar aigua al tanc o a la bassa! L'aigua aporta calor i dispara la vaporització (risc de RPT).",
            "• Hidrogen H₂ (350/700 bar): Flama gairebé invisible de dia; inspeccionar amb càmera tèrmica i no refredar el TPRD ni apagar el dardo."
          ]
        }
      ]
    },
    {
      pageNumber: 3,
      shortLabel: 'Pàg. 3 · Cap. 3-4 Contenidors i Abocadors',
      title: '3–4. Incendis de Contenidors, Pneumàtics i Abocadors (Risc d’Enfonsament i Biològic V.2)',
      subtitle: 'Tàctiques per fracció selectiva, xoc tèrmic del vidre verd, contenidors soterrats i novetats V.2.',
      blocks: [
        {
          type: 'text',
          heading: '3–4. Novetats V.2 en Contenidors, Pneumàtics i Abocadors',
          paragraphs: [
            "En contenidors de superfície la primera prioritat és protegir vehicles i façanes. La Versió 2 del manual posa èmfasi en el risc de xoc tèrmic al contenidor verd (vidre que esclata en rebre aigua freda) i en el risc biològic als contenidors de resta/orgànica.",
            "En contenidors soterrats està prohibit baixar al fossat (extinció per inundació o escuma des de fora). En abocadors, el foc subterrani en somort crea cavitats ocultes amb risc greu d'enfonsament i risc biològic."
          ]
        },
        {
          type: 'table',
          title: '3.2–3.6 i 4.2–4.4. Operativa en Contenidors, Pneumàtics i Abocadors (MAN.INXX.000 V.2)',
          subtitle: 'Comportament del foc i mesures de seguretat específiques de la Versió 2',
          headers: ['Escenari', 'Comportament i Risc Específic al Manual', 'Maniobra Operativa d’Extinció'],
          rows: [
            ['Contenidor Groc (Plàstics) i Blau (Paper)', 'Groc: flama ràpida, fum tòxic (CO, HCN, HCl) i plàstic fos. Blau: combustió profunda en SOMORT (sense flama, incandescència interna).', '1a prioritat en superfície: protegir vehicles aparcats i façana. En paper/cartró: aigua amb humectant i remogut mecànic amb bichero.'],
            ['Contenidor Verd (Vidre)', 'DADA CLAU DEL MANUAL: El vidre calent pateix XOC TÈRMIC quan li projectem aigua freda i esclata projectant esquirles tallants!', 'Mantenir distància i pantalla facial del casc EN 443 abaixada en aplicar aigua.'],
            ['Contenidor Marró / Gris (Resta)', 'NOVETAT V.2 (3.4): RISC BIOLÒGIC per presència de residus sanitaris domèstics, xeringues i patògens.', 'Evitar esquitxades amb raig a curta distància i usar guants resistents a la punció.'],
            ['Contenidors Soterrats', 'Foc confinat en un fossat de formigó sota terra.', 'NO baixar mai dins del fossat! Extingir des de fora per inundació amb aigua o omplint el fossat amb ESCUMA de mitjana/alta expansió.'],
            ['4.2. Pneumàtics', 'Alt poder calorífic, fum negre densíssim i destil·lació pirolítica d’olis inflamables.', 'Separar amb maquinària pesant i sufocar amb ESCUMA física o sepultar amb terra/sorra.'],
            ['4.4. Abocadors de Residus', 'Combustió subterrània profunda en somort + metà.\n• RISC 1 (V.2): RISC D’ENFONSAMENT en cavitats cremades sota la superfície!\n• RISC 2 (V.2): RISC BIOLÒGIC i lixiviats.', 'Prohibir el pas per sobre de la massa calenta sense assegurar-la; usar maquinària pesant per excavar, refredar i segellar amb capes de TERRA inert; descontaminació final.']
          ],
          footnote: 'Memoritza les novetats V.2: Contenidor verd = Xoc tèrmic (esquirles) | Contenidors i abocadors = Risc biològic + Foc en somort | Abocadors = Risc d’enfonsament!'
        }
      ]
    },
    {
      pageNumber: 4,
      isSummary: true,
      shortLabel: 'Pàg. 4 · 📌 Resum 1/2 (Xifres)',
      title: 'Resum Final (1/2): Taula Mestra de Xifres, Etiquetes i Propulsions (MAN.INXX.000 V.2)',
      subtitle: 'Totes les distàncies, temperatures, pressions i temps del Tema 26 per al repàs ràpid.',
      blocks: [
        {
          type: 'table',
          title: 'Síntesi Numèrica i Normativa Imprescindible — Tema 26 (Incendis Varis V.2)',
          subtitle: 'Les 14 dades exactes del manual MAN.INXX.000 que cauen als qüestionaris',
          headers: ['Concepte / Propulsió', 'Valor Oficial Exacte (MAN.INXX.000 V.2)', 'Detall Operatiu d’Examen'],
          rows: [
            ['1. Zonatge de seguretat en incendi de vehicle', 'Mínim 25 metres de radi', 'EPI estructural complet + ERA obligatori des de l’inici'],
            ['2. Angle d’aproximació i mànega d’atac', 'Aproximació a 45° amb línia de Ø 25 mm', 'Mai aproximar-se pel davant ni pel darrere'],
            ['3. Posició de l’autobomba en pendent', 'Sempre a la PART ALTA del pendent (i a sobrevent)', 'Evita que el combustible ardent vessat corri cap al camió'],
            ['4. Etiqueta CERCLE (Gasolina)', 'E5, E10, E85 (% màxim d’etanol)', 'Punt d’inflamació ≈ -40 °C; vapors més pesants que l’aire'],
            ['5. Etiqueta QUADRAT (Dièsel / Gasoil)', 'B7, B10, B20, B30, B100 i XTL (sintètic)', 'Punt d’inflamació > 62 °C (entre 62 °C i 100 °C)'],
            ['6. Etiqueta ROMBE (Combustibles Gasosos)', 'LPG (GLP), CNG (GNC), LNG (GNL), H2 (Hidrogen)', 'Forma romboïdal per a qualsevol gas d’automoció'],
            ['7. Pressió del GLP (Autogàs)', '8 a 10 bar (liquat) | Vàlvula de molla a ~27 bar', 'SÍ refrigerar el dipòsit amb aigua; NO apagar el dardo de la vàlvula'],
            ['8. Pressió del GNC (Gas Natural Comprimit)', '200 bar (fase gas) | Fusible tèrmic TPRD (~110 °C)', 'PROHIBIT tirar aigua als cilindres de GNC (impedeix l’obertura del TPRD!)'],
            ['9. Temperatura del GNL (Gas Natural Liquat)', '-162 °C (criogènic a 8–16 bar)', 'DESACONSELLAT tirar aigua al tanc o toll de GNL (aporta calor!)'],
            ['10. Pressió de l’Hidrogen (H₂)', '350 bar o 700 bar | Flama invisible de dia', 'Detectar flama amb càmera tèrmica; fusible TPRD'],
            ['11. Temps de vigilància post-extinció en EV', 'Mínim 1 HORA amb càmera tèrmica', 'Bateria Li-ion (400-800 V, cables taronja): refrigerar amb molta aigua'],
            ['12. Contenidor Verd (Vidre)', 'Risc d’esclat d’esquirles per XOC TÈRMIC', 'Quan l’aigua freda toca el vidre roent del contenidor'],
            ['13. Novetat V.2 en Contenidors i Abocadors', 'Inclusió explícita del RISC BIOLÒGIC', 'Presència de residus patògens/punxants i lixiviats'],
            ['14. Risc físic crític en Abocadors (4.4)', 'Risc d’ENFONSAMENT en cavitats cremades sota la superfície', 'El foc en somort buida el subsòl i pot engolir bombers o vehicles']
          ],
          footnote: 'Pàgina 1 de 2 del Resum Executiu del Tema 26 (MAN.INXX.000 V.2).'
        }
      ]
    },
    {
      pageNumber: 5,
      isSummary: true,
      shortLabel: 'Pàg. 5 · 📌 Resum 2/2 (Paranys)',
      title: 'Resum Final (2/2): Regles d’Or en GLP/GNC/GNL/EV i Paranys d’Examen',
      subtitle: 'La guia definitiva per no dubtar mai en la pregunta dels combustibles alternatius.',
      blocks: [
        {
          type: 'mnemonic',
          variant: 'mnemonic',
          title: 'El Semàfor de l’Aigua en Vehicles de Gas i Elèctrics (Pregunta Segura d’Examen!)',
          acronym: 'GLP = SÍ AIGUA  |  GNC = PROHIBIT AIGUA!  |  GNL = NO AIGUA!  |  EV = MOLTA AIGUA + 1 HORA',
          trick:
            "• GLP (8–10 bar, vàlvula molla): SÍ aigua al dipòsit per baixar pressió (NO apagar la flama).\n• GNC (200 bar, fusible TPRD ~110 °C): PROHIBIT aigua als cilindres (refredar el TPRD impedeix la despressurització i fa rebentar el tanc).\n• GNL (-162 °C criogènic): DESACONSELLAT aigua al tanc o toll (aporta calor i provoca vaporització/RPT).\n• EV (Li-ion): Molta aigua a la bateria + monitoritzar amb càmera tèrmica mínim 1 HORA.",
          example: 'Si en un examen llegeixes "cilindres a 200 bar amb vàlvula fusible tèrmic (GNC)", marca sempre: PROHIBIT aplicar aigua sobre els cilindres!'
        },
        {
          type: 'table',
          title: 'Casos Pràctics i Supòsits Reals en Servei — Incendis Varis (MAN.INXX.000 V.2)',
          subtitle: 'Aplicació operativa del protocol en intervencions reals habituals',
          headers: ['Supòsit Real en Servei', 'Risc Crític / Particularitat', 'Actuació Operativa Correcta'],
          rows: [
            [
              '1. Incendi de vehicle elèctric (EV) en aparcament subterrani',
              'Embalament tèrmic (thermal runaway) de bateria Li-ion (400–800 V, cablejat taronja), fum tòxic confinat i risc de reignició.',
              'Zonatge ≥ 25 m, EPI complet + ERA, ventilació del pàrquing, refrigeració directa i continuada de la bateria amb abundant aigua, extracció a l’exterior si és viable i vigilància mínima d’1 HORA amb càmera tèrmica.'
            ],
            [
              '2. Incendi en coberta amb plaques fotovoltaiques',
              'Part de corrent contínua (DC) sempre activa mentre hi hagi llum; risc d’arc elèctric i col·lapse de coberta.',
              'Tallar corrent alterna (AC) a l’inversor/quadre (sabent que les plaques segueixen en tensió), no trepitjar panells, atacar amb aigua polvoritzada a distància de seguretat i revisar punts calents amb càmera tèrmica.'
            ],
            [
              '3. Incendi en contenidor de vidre (verd) vs. contenidor soterrat',
              'Verd: esclat d’esquirles per xoc tèrmic. Soterrat: foc confinat en fossat amb risc biològic (V.2).',
              'Al contenidor verd, mantenir distància i protecció facial en aplicar aigua. Al soterrat, NO baixar mai al fossat: extingir des de fora per inundació o amb escuma de mitjana/alta expansió.'
            ]
          ]
        }
      ]
    }
  ],
  quiz: [
    {
      id: 'q26-1',
      difficulty: 'Difícil',
      question: "Segons l'apartat 2.7.2 del manual MAN.INXX.000, quina és la maniobra correcta respecte a l'aplicació d'aigua sobre els dipòsits d'un vehicle de GLP, un de GNC i un de GNL en cas d'incendi?",
      options: [
        'S’ha de projectar aigua a raig ple directament sobre els dipòsits de tots tres sistemes per igual per reduir la pressió interna i evitar el risc de BLEVE.',
        'En GLP es refrigera el dipòsit (sense apagar la flama); en GNC es PROHIBEIX tirar aigua als cilindres (per no bloquejar el TPRD); en GNL es desaconsella tirar aigua a la bassa.',
        'En GNC s’ha de refrigerar intensament els cilindres amb abundant aigua i en GLP està prohibit aplicar aigua sobre el dipòsit per evitar el bloqueig del fusible.',
        'En cap vehicle propulsat per gasos inflamables o per bateries elèctriques d’ió liti es pot utilitzar aigua d’extinció, havent d’emprar exclusivament pols ABC.'
      ],
      correctIndex: 1,
      explanation: "El manual diferencia clarament: GLP = refrigerar el dipòsit sense apagar el dardo; GNC = prohibit tirar aigua als cilindres perquè refreda el fusible tèrmic i impedeix la despressurització; GNL = desaconsellat tirar aigua perquè aporta calor al líquid criogènic (-162 °C)."
    },
    {
      id: 'q26-2',
      difficulty: 'Mitjà',
      question: "Un cop extingit l'incendi de la bateria d'ió liti d'un vehicle elèctric (EV), durant quant de temps mínim estableix el manual MAN.INXX.000 que cal monitoritzar la temperatura de la bateria amb càmera tèrmica?",
      options: ['10 minuts', '30 minuts', 'Mínim 1 hora', 'No cal monitoritzar un cop apagada la flama'],
      correctIndex: 2,
      explanation: "A causa del risc de reignició per embalaçament tèrmic (Thermal Runaway), cal monitoritzar la bateria amb càmera tèrmica durant un mínim d'1 hora."
    },
    {
      id: 'q26-3',
      difficulty: 'Fàcil',
      question: "En l'etiquetatge europeu de combustibles en vehicles (UNE-EN 16942), quina forma geomètrica correspon a la gasolina (E5/E10/E85), quina al gasoil (B7/B10/XTL) i quina als combustibles gasosos (LPG/CNG/LNG/H2)?",
      options: [
        'Quadrat = Gasolina | Cercle = Gasoil | Triangle = Gasos',
        'Cercle = Gasolina | Quadrat = Gasoil | Rombe = Gasos',
        'Rombe = Gasolina | Cercle = Gasoil | Quadrat = Gasos',
        'Totes les etiquetes són circulars'
      ],
      correctIndex: 1,
      explanation: 'Cercle = Gasolina (E); Quadrat = Gasoil/Dièsel (B i XTL); Rombe = Combustibles gasosos (LPG, CNG, LNG, H2).'
    },
    {
      id: 'q26-4',
      difficulty: 'Fàcil',
      question: "Quin és el radi mínim de la zona d'exclusió (zonatge de seguretat) en un incendi de vehicle, amb quin angle s'ha d'aproximar el binomi i on s'ha d'ubicar el camió si el carrer té pendent?",
      options: [
        '10 metres | Aproximació frontal a 0° | Camió a la part baixa del pendent',
        '25 metres | Aproximació a 45° amb Ø25 | Camió sempre a la part alta del pendent (i a sobrevent)',
        '50 metres | Aproximació lateral a 90° | Camió al costat del vehicle',
        '15 metres | Aproximació per darrere | Camió a sotavent'
      ],
      correctIndex: 1,
      explanation: "El zonatge és de 25 m, l'aproximació es fa a 45° amb mànega de Ø25 i l'autobomba es col·loca sempre a la part alta del pendent."
    },
    {
      id: 'q26-5',
      difficulty: 'Mitjà',
      question: "Quins dos riscos específics destaca la Versió 2 del manual MAN.INXX.000 en els incendis d'abocadors i quin fenomen passa en aplicar aigua freda a un contenidor verd de vidre?",
      options: [
        'Risc d’allau de residus sòlids i risc elèctric d’alta tensió | El vidre es fon instantàniament sense projectar fragments.',
        'Risc d’enfonsament (per cavitats subterrànies cremades) i risc biològic | El vidre calent esclata i projecta esquirles per xoc tèrmic.',
        'Risc radiològic per residus industrials i risc d’inundació | El contenidor verd és ignífug i suporta l’aigua sense fragmentar-se.',
        'Únicament risc de relliscada sobre el paviment mullat | El vidre refredat amb aigua forma una pasta compacta sense projecció.'
      ],
      correctIndex: 1,
      explanation: "En abocadors el manual destaca el risc d'enfonsament del terreny i el risc biològic; en contenidors de vidre destaca l'esclat d'esquirles per xoc tèrmic."
    },
    {
      id: 'q26-6',
      difficulty: 'Fàcil',
      question: "Quins gasos tòxics principals allibera un vehicle modern en flames (especialment amb bateries d'ió liti) i quin equipament de protecció és obligatori des de l'inici de la intervenció segons MAN.INXX.000?",
      options: [
        "CO, HCN, HCl i fluorur d'hidrogen (HF) | Ús obligatori de l'EPI pesant complet i l'ERA des del primer instant.",
        "Només vapor d'aigua net i diòxid de carboni | N'hi ha prou amb una mascareta autofiltrant FFP2 a l'exterior.",
        "Únicament metà i nitrogen sense toxicitat aguda | EPI forestal lleuger sense ERA si hi ha ventilació natural.",
        "Gasos inerts com heli i argó | No cal cap protecció respiratòria específica treballant a sobrevent."
      ],
      correctIndex: 0,
      explanation: "Els plàstics, escumes, cautxú i bateries d'ió liti alliberen CO, HCN, HCl i HF; per això el manual estableix l'obligatorietat de l'EPI pesant complet i l'ERA des del primer instant."
    },
    {
      id: 'q26-7',
      difficulty: 'Mitjà',
      question: "D'acord amb la taula de propietats fisicoquímiques del capítol 2 de MAN.INXX.000, quin és el punt d'inflamació del gasoil/dièsel (B7/B10/XTL) en comparació amb el de la gasolina (E5/E10/E85)?",
      options: [
        'Gasoil ≈ -40 °C (molt volàtil) | Gasolina > 150 °C (vapors més lleugers que l’aire, d < 1).',
        'Tots dos combustibles presenten un punt d’inflamació idèntic al voltant dels 20 °C en via pública.',
        'Gasoil > 62 °C (entre 62 °C i 100 °C) | Gasolina ≈ -40 °C (molt volàtil i vapors més pesants que l’aire, d = 3 a 4).',
        'El gasoil no té punt d’inflamació definit i la gasolina només s’inflama a partir dels 200 °C.'
      ],
      correctIndex: 2,
      explanation: "Segons el manual, la gasolina té un punt d'inflamació d'uns -40 °C amb vapors molt més pesants que l'aire (d = 3 a 4), mentre que el gasoil/dièsel (B/XTL) té un punt d'inflamació > 62 °C (entre 62 °C i 100 °C)."
    },
    {
      id: 'q26-8',
      difficulty: 'Difícil',
      question: "Per quina raó tècnica exacta PROHIBEIX el manual MAN.INXX.000 tirar aigua sobre els cilindres d'un vehicle de Gas Natural Comprimit (GNC) a 200 bar?",
      options: [
        "Perquè el metà comprimit reacciona químicament amb l'aigua freda formant àcid sulfúric corrosiu sobre les vàlvules.",
        "Perquè l'acumulació d'aigua sota el xassís fa surar el vehicle i en dificulta l'estabilització amb falques.",
        "Perquè el GNC s'emmagatzema en estat líquid criogènic a -162 °C i el contacte amb l'aigua congela les canonades.",
        "Perquè el xoc fred de l'aigua impedeix que el fusible tèrmic (TPRD, ~110 °C) s'obri per despressuritzar, fent rebentar el cilindre de 200 bar."
      ],
      correctIndex: 3,
      explanation: "Els cilindres de GNC treballen a 200 bar i porten un fusible tèrmic TPRD (~110 °C). Si es refreda el fusible amb aigua mentre el dipòsit segueix escalfant-se, s'impedeix la despressurització i el cilindre pot rebentar."
    },
    {
      id: 'q26-9',
      difficulty: 'Mitjà',
      question: "En un incendi d'un vehicle propulsat per hidrogen (H₂, pila de combustible FCEV), a quina pressió s'emmagatzema el gas i quina particularitat crítica té la seva flama durant el dia?",
      options: [
        'A 8–10 bar en estat liquat | Flama molt fumosa, densa i de color verd intens visible a llarga distància.',
        'A 350 bar o 700 bar | Flama gairebé invisible de dia, per la qual cosa cal usar sempre càmera tèrmica abans d’acostar-s’hi.',
        'A 2 bar de pressió residual | Gas més pesant que l’aire que no pot generar dardo de foc en cap circumstància.',
        'En estat líquid criogènic a -20 °C | Flama molt lenta i lluminosa de color groc ataronjat amb fum negre.'
      ],
      correctIndex: 1,
      explanation: "L'hidrogen s'emmagatzema comprimit a 350 o 700 bar, té una densitat molt baixa (d = 0,07) i la seva flama és gairebé invisible de dia; cal detectar el dardo amb càmera tèrmica i no refredar el TPRD ni apagar la flama."
    },
    {
      id: 'q26-10',
      difficulty: 'Mitjà',
      question: "Quina és la maniobra correcta per extingir un incendi en un contenidor soterrat segons l'apartat 3 del manual MAN.INXX.000?",
      options: [
        'Baixar un binomi equipat amb ERA i escala corredissa dins del fossat de formigó per remoure la brossa i refredar les brases.',
        'Buidar completament el contenidor amb una grua hidràulica mentre crema per estendre i apagar els residus sobre la calçada.',
        'No baixar mai dins del fossat i extingir des de fora per inundació amb aigua o omplint el fossat amb escuma de mitjana o alta expansió.',
        'Aplicar exclusivament extintors de CO₂ o pols ABC des d’una distància mínima de 25 metres sense utilitzar aigua ni escuma.'
      ],
      correctIndex: 2,
      explanation: "En contenidors soterrats (foc confinat en un fossat sota terra) està prohibit baixar al fossat; s'extingeix des de l'exterior per inundació amb aigua o omplint-lo d'escuma de mitjana/alta expansió."
    },
    {
      id: 'q26-11',
      difficulty: 'Mitjà',
      question: "Quina diferència operativa destaca el manual MAN.INXX.000 V.2 entre l'incendi d'un contenidor blau (paper/cartró) i el d'un contenidor marró/gris (resta)?",
      options: [
        'El blau fa combustió en somort (aigua amb humectant i remogut amb bichero); el marró/gris té risc biològic per residus sanitaris i punxants (guants antipunció).',
        'El blau genera xoc tèrmic amb projecció d’esquirles de vidre i el marró/gris només crema en superfície amb flama groga neta sense risc biològic ni punxants.',
        'Tots dos contenidors s’extingeixen sense aplicar aigua tapant la boca superior amb una lona ignífuga per aconseguir l’extinció per sufocació completa.',
        'El marró/gris només requereix guants de pell fina de rescat mecànic i el blau s’ha d’omplir obligatòriament amb escuma d’alta expansió sense remoure.'
      ],
      correctIndex: 0,
      explanation: "El paper/cartró (blau) presenta combustió en somort que exigeix aigua amb humectant i remogut amb bichero; la fracció resta/orgànica (marró/gris) introdueix a la V.2 el risc biològic (xeringues/patògens)."
    },
    {
      id: 'q26-12',
      difficulty: 'Difícil',
      question: "En un camió de Gas Natural Liquat (GNL) a -162 °C, per què es desaconsella projectar aigua sobre el dipòsit criogènic o sobre una bassa de GNL vessat a terra?",
      options: [
        'Perquè el GNL a baixa temperatura congela instantàniament la bomba centrífuga i les mànegues de Ø25 del camió de bombers.',
        'Perquè l’aigua té una densitat molt inferior al metà líquid i el fa surar en superfície ampliant la zona d’incendi actiu.',
        'Perquè el dipòsit de GNL incorpora un fusible tèrmic TPRD que queda bloquejat a 0 °C si es projecta aigua freda al damunt.',
        'Perquè l’aigua està molt més calenta que el GNL (-162 °C), li aporta calor, multiplica l’ebullició i vaporització i pot provocar una transició ràpida de fase (RPT).'
      ],
      correctIndex: 3,
      explanation: "El GNL es troba a -162 °C (8-16 bar); l'aigua està uns 175 °C més calenta, de manera que aplicar-n'hi aporta calor, accelera brutalment la vaporització i pot desencadenar un RPT (Rapid Phase Transition)."
    },
    {
      id: 'q26-13',
      difficulty: 'Difícil',
      question: "En relació amb la comparativa tècnica i operativa entre vehicles propulsats per GNC, GNL i hidrogen (H₂) segons el manual MAN.INXX.000, quina afirmació és INCORRECTA?",
      options: [
        "El GNC s'emmagatzema en estat gasós a uns 200 bar i disposa de fusibles tèrmics TPRD (~110 °C) que no s'han de refredar amb aigua per evitar que quedin bloquejats i el cilindre rebenti.",
        "El GNL s'emmagatzema en estat líquid criogènic a -162 °C i projectar aigua sobre el dipòsit o una bassa vessada aporta calor i pot provocar una transició ràpida de fase (RPT).",
        "L'hidrogen (H₂) s'emmagatzema comprimit a 350 o 700 bar i genera una flama gairebé invisible de dia que obliga a utilitzar càmera tèrmica abans d'apropar-s'hi.",
        "En un incendi d'un vehicle de GNC o d'H₂ amb el dardo de foc actiu pel TPRD, la primera prioritat és apagar la flama del dardo directament amb aigua i refredar intensament la vàlvula fusible."
      ],
      correctIndex: 3,
      explanation: "És incorrecte: ni en GNC (200 bar) ni en H₂ (350/700 bar) s'ha de refredar el TPRD (~110 °C) ni apagar el dardo de flama mentre hi hagi fuita activa, ja que s'acumularia gas inflamable sense cremar i es podria bloquejar l'alleujament de pressió."
    },
    {
      id: 'q26-14',
      difficulty: 'Difícil',
      question: "Una dotació intervé en dos sinistres consecutius: al primer crema un autobús urbà de GNC (200 bar) i al segon s'ha produït un vessament de GNL (-162 °C) d'un camió cisterna formant una bassa amb núvol fred visible. Quina pauta d'actuació amb aigua correspon a cadascun?",
      options: [
        "En tots dos casos cal aplicar raig ple d'aigua directament sobre els dipòsits i sobre la bassa vessada per diluir el metà i abatre el núvol fred immediatament.",
        "En GNC (200 bar) NO s'ha de tirar aigua als cilindres per no bloquejar el TPRD (~110 °C); en GNL (-162 °C) NO s'aplica aigua a la bassa ni al tanc pel risc de RPT.",
        "En GNC s'aplica escuma d'alta expansió dins dels cilindres i en GNL s'escalfa la bassa amb aigua a pressió per accelerar-ne l'evaporació controlada sense flama.",
        "El GNC s'acumula sempre arran de terra com els vapors de gasolina, mentre que el GNL a -162 °C incorpora vàlvula fusible TPRD tarada a una pressió de 700 bar."
      ],
      correctIndex: 1,
      explanation: "Tant en GNC com en GNL l'aplicació directa d'aigua sobre el dipòsit/bassa està desaconsellada per motius físics oposats: al GNC (200 bar) refreda i bloqueja el TPRD (~110 °C); al GNL (-162 °C) l'aigua aporta calor i dispara la vaporització amb risc de RPT."
    },
    {
      id: 'q26-15',
      difficulty: 'Mitjà',
      question: "A ple migdia crema un turisme d'hidrogen (H₂, pila de combustible) al voral d'una autovia. Des de 25 metres no es veu cap flama sortint de la part posterior, però se sent un fort xiulet de fuita a alta pressió. Quina actuació és la correcta?",
      options: [
        "Apropar-se immediatament pel lateral sense càmera tèrmica perquè, si no es veu cap flama visible a plena llum del dia, vol dir que el gas s'escapa sense cremar.",
        "Usar la càmera tèrmica abans d'acostar-s'hi per detectar un possible dardo invisible (H₂ a 350/700 bar), mantenir zonatge ≥ 25 m i no refredar el TPRD ni apagar el dardo.",
        "Ruixar aigua polvoritzada directament sobre la sortida de la fuita des d'1 metre de distància per comprovar si hi ha temperatura i refredar la vàlvula fusible TPRD.",
        "Tallar els pilars del vehicle amb la cisalla hidràulica pel costat on se sent el xiulet per alliberar la pressió del dipòsit de 700 bar abans d'extingir el foc."
      ],
      correctIndex: 1,
      explanation: "La flama de l'hidrogen (350/700 bar) és pràcticament invisible a la llum del dia i amb d = 0,07 puja verticalment a gran velocitat; cal inspeccionar sempre amb càmera tèrmica des de distància segura (≥ 25 m) abans d'apropar-s'hi."
    },
    {
      id: 'q26-16',
      difficulty: 'Fàcil',
      question: "Respecte a la intervenció en un incendi d'un contenidor soterrat segons el manual MAN.INXX.000, assenyala quina afirmació és INCORRECTA:",
      options: [
        "Està prohibit baixar a l'interior del fossat soterrat pel risc d'enfonsament, atrapament i atmosfera tòxica o anòxica.",
        "L'extinció es realitza des de l'exterior per inundació amb aigua o omplint el fossat amb escuma de mitjana o alta expansió.",
        "Cal equipar-se amb EPI pesant complet i ERA des de l'inici i valorar possibles canalitzacions o acumulació de gasos al subsol.",
        "La maniobra recomanada és baixar una escala dins del fossat amb un binomi per remoure les brases amb el bichero mentre s'aplica CO₂."
      ],
      correctIndex: 3,
      explanation: "És incorrecte: en contenidors soterrats està totalment prohibit baixar dins del fossat; s'extingeix sempre des de fora inundant amb aigua o omplint el fossat d'escuma de mitjana/alta expansió."
    },
    {
      id: 'q26-17',
      difficulty: 'Mitjà',
      question: "En arribar a un incendi de vehicle en via pública amb pendent, quina és la seqüència d'emplaçament i aproximació correcta segons el manual MAN.INXX.000?",
      options: [
        "Emplaçar l'autobomba a la part baixa del pendent a 5 m del vehicle, acostar-se frontalment a 0° amb EPI lleuger i obrir el capó d'una tirada per extingir el motor.",
        "Emplaçar a la part alta del pendent i a sobrevent, zonatge ≥ 25 m, identificar el combustible (UNE-EN 16942) amb EPI complet i ERA, i aproximar-se a 45° amb Ø25.",
        "Estacionar a sotavent per tenir millor visibilitat sota la columna de fum, apropar-se a 90° pel mig de la porta del conductor i aplicar aigua directa durant 30 segons.",
        "Desconnectar primer la bateria d'alta tensió amb eines manuals aïllants abans d'equipar-se amb l'ERA ni desplegar cap línia d'aigua pressuritzada de seguretat."
      ],
      correctIndex: 1,
      explanation: "El procediment estableix emplaçar el camió a la part alta del pendent i a sobrevent, mantenir 25 m de zonatge, identificar el combustible amb EPI complet + ERA i aproximar-se en angle de 45° (mai frontal ni posterior per evitar projeccions de pistons/para-xocs) amb mànega de Ø25."
    },
    {
      id: 'q26-18',
      difficulty: 'Mitjà',
      question: "En quin d'aquests tipus de propulsió SÍ que està indicat refrigerar el dipòsit amb abundant aigua (sense apagar el dardo de la vàlvula) i en quin es produeix una flama gairebé invisible de dia?",
      options: [
        "Refrigerar dipòsit amb aigua = GNC (200 bar) | Flama invisible de dia = Gasolina E10.",
        "Refrigerar dipòsit amb aigua = GLP (8–10 bar, vàlvula de molla) | Flama invisible de dia = Hidrogen H₂ (350/700 bar).",
        "Refrigerar dipòsit amb aigua = GNL (-162 °C) | Flama invisible de dia = GLP.",
        "En cap combustible gasós es pot aplicar aigua ni s'utilitza càmera tèrmica."
      ],
      correctIndex: 1,
      explanation: "En GLP (8–10 bar) sí que es refrigera el dipòsit sense apagar el dardo de la vàlvula de molla; en H₂ (350/700 bar) la flama és gairebé invisible de dia i cal càmera tèrmica abans d'apropar-s'hi."
    },
    {
      id: 'q26-19',
      difficulty: 'Fàcil',
      question: "Segons l'etiquetatge europeu UNE-EN 16942 al manual MAN.INXX.000, quina afirmació sobre els codis XTL, E85 i B100 és INCORRECTA?",
      options: [
        "E85 s'identifica dins d'un cercle i correspon a gasolina amb fins a un 85% d'etanol (punt d'inflamació aproximat de -40 °C).",
        "B100 s'identifica dins d'un quadrat i correspon a biodièsel pur.",
        "XTL s'identifica dins d'un quadrat i correspon a dièsel parafínic sintètic (punt d'inflamació > 62 °C).",
        "XTL i B100 s'identifiquen amb un rombe perquè són gasos liquats emmagatzemats a -162 °C."
      ],
      correctIndex: 3,
      explanation: "És incorrecte: tant B100 com XTL són combustibles dièsel i porten l'etiqueta QUADRADA (punt d'inflamació > 62 °C); el rombe es reserva per als combustibles gasosos (LPG, CNG, LNG, H₂)."
    }
  ]
};
