export const tema10IncendisForestals = {
  id: 'tema-25',
  number: 25,
  code: 'MAN.INVE.000',
  title: 'Intervenció bàsica en incendis forestals',
  category: 'Manual Operatiu SGO — Incendis Forestals (Vegetació)',
  estimatedMinutes: 55,
  importance: {
    title: "Radar d'Examen — Tema 25 (MAN.INVE.000 v.1): Incendis Forestals",
    frequency: 'Molt Alta (5-7 preguntes fixes sobre 6 Generacions, CPS Campbell, Sectors, 3 Etapes vs 4 Fases, LACES/RAF i Atrapament)',
    summary:
      "Manual de 5 capítols amb la doctrina forestal de Bombers i GRAF: fites històriques (1982–2006), Paradoxa de l'Extinció i 6 Generacions, parts i sectors (imparells/parells), entorns (§2.3), combustible (§2.4), patrons (§3.1), columna de fum (§3.2) i CPS de Campbell (5 passos), maniobres directes/indirectes, 3 Etapes vs. 4 Fases INFOCAT, i seguretat RAF/LACES (OACEL, R ≥ 4×alçada flama) i atrapament en autobomba (Situacions 1–3, 45°–60°).",
    hotTopics: [
      'Cap. 1: Fites històriques (1982 institucionalització Cos Bombers, 1986 >65.000 ha / ADF, 1994 >76.000 ha / Foc Verd, 1999 [1 març] GRAF, 2006 regulació ús del foc), Paradoxa de l’extinció (99% afecten <10 ha; GIF >90% superfície cremada total) i 6 Generacions.',
      'Cap. 2: Parts del foc, Sectorització (imparells 1, 3, 5 = flanc esquerre; parells 2, 4, 6 = flanc dret), Classificació per entorn (§2.3: agrícola, forestal, IUF, vegetació urbana), Combustible (§2.4: superfície baixa <1 m / mitjana fins a 3 m / alta >5 m; capçades: antorxeig, passiu, actiu) i Conat (<1 ha), IF, GIF (>500 ha).',
      'Cap. 3: Patrons (3.1.1 topogràfic, 3.1.2 vent, 3.1.3 convectiu [pirocúmuls/PyroCb, indraft/downdraft], 3.1.4 tempesta propera), Columna de fum (§3.2: inclinació, concentració, color, nombre/dispersió focus) i CPS de Campbell (0/3 a 3/3 i 5 passos oficials).',
      'Cap. 4: Atac directe (línia d’aigua, eines manuals per Lf <1 m i v <1 km/h, mitjans aeris) i indirecte (maquinària pesada, foc tècnic, retardants/escumes), 3 Etapes d’extinció (Atac, Remat, Rereguarda) vs. 4 Fases de l’incendi (INFOCAT).',
      'Cap. 5: RAF = Recomanació d’Actuacions Forestals (§5.3, butlletí diari campanya forestal), LACES / OACEL (Anchor + Awareness, radi = 4 × alçada de flama esperada) i Atrapament en autobomba (Situacions 1, 2 [45°–60°, dins cabina, CODI VERMELL] i 3 [sortir del vehicle, fase crítica]).'
    ],
    traps: [
      'Paradoxa de l’Extinció (§1.3): el 99% dels incendis afecten < 10 hectàrees (NO <10% de superfície!), mentre que els GIF són responsables de > 90% de la superfície cremada total!',
      'RAF (§5.3): significa Recomanació d’Actuacions Forestals (document diari de la guàrdia de suport durant la campanya forestal), NO «Reagrupament, Autoprotecció, Fugida»!',
      'Atrapament en autobomba (§5.5): en Situació 2 el vehicle s’orienta a 45°–60° respecte al front i la dotació roman DINS LA CABINA activant ruixadors (CODI VERMELL); és en Situació 3 (condicions insostenibles) quan se surt del vehicle!'
    ]
  },
  pages: [
    {
      pageNumber: 1,
      shortLabel: 'Pàg. 1 · Cap. 1 Història i 6 Gen.',
      title: '1. Fites Històriques (1982–2006), Paradoxa de l’Extinció i les 6 Generacions',
      subtitle: 'Evolució dels incendis a Catalunya, creació del GRAF (1/03/1999) i les 6 generacions.',
      blocks: [
        {
          type: 'text',
          heading: '1.3–1.5. La Paradoxa de l’Extinció i el GRAF',
          paragraphs: [
            "La Paradoxa de l'Extinció (§1.3) explica que l'eficàcia del sistema fa que el 99% dels incendis afectin menys de 10 hectàrees; però aquesta eficàcia també afavoreix l'acumulació de combustible que incrementa el risc i la intensitat dels grans incendis forestals (GIF), responsables de més del 90% de la superfície cremada total.",
            "El GRAF (Grup de Recolzament d'Actuacions Forestals) es va crear l'1 de març de 1999 per la DGPEIS, especialment després del gran incendi de la Catalunya Central de 1998. Té una Unitat Tècnica central a Bellaterra i unitats territorials, i aporta anàlisi tàctica/estratègica, foc tècnic (cremes d'eixamplament i contrafocs), eines manuals (com la pulaski), recerca (Fire Paradox, FIRE-RES, EWED) i formació a l'ISPC."
          ]
        },
        {
          type: 'table',
          title: '1.1. Cronologia Oficial dels Incendis Forestals a Catalunya (MAN.INVE.000 Cap. 1)',
          subtitle: 'Dates històriques literals del manual',
          headers: ['Any / Data', 'Esdeveniment Històric i Operatiu', 'Impacte en el Cos de Bombers'],
          rows: [
            ['1982', 'Institucionalització del Cos de Bombers de la Generalitat', 'Creació com a servei públic estructurat amb la lluita contra els incendis forestals com a eix central.'],
            ['1986', 'Es cremen > 65.000 ha — naixement de les ADF', 'La crisi dona lloc a les Agrupacions de Defensa Forestal (ADF), voluntariat local per a prevenció forestal.'],
            ['1994', 'Es cremen > 76.000 ha — creació del programa Foc Verd', 'Incorpora la prevenció (gestió forestal, tallafocs, franges i neteges), tot i mantenir un model principalment reactiu.'],
            ['1999 (1 de març)', 'Creació del GRAF (Grup de Recolzament d’Actuacions Forestals)', 'Després del gran incendi de la Catalunya Central (1998), introdueix l’anàlisi, el foc tècnic i la lectura del comportament del foc.'],
            ['2006', 'Regulació de l’ús del foc com a eina de gestió', 'Es legalitza i formalitza el foc tècnic; neixen les cremes prescrites com a pràctica de gestió planificada.']
          ],
          footnote: 'Memoritza exactament: 1982 Cos de Bombers | 1986 >65.000 ha / ADF | 1994 >76.000 ha / Foc Verd | 01/03/1999 GRAF | 2006 ús del foc / cremes prescrites.'
        },
        {
          type: 'table',
          title: '1.4. Les 6 Generacions d’Incendis Forestals (MAN.INVE.000)',
          subtitle: 'Període, problema principal i solució/resposta oficial del manual',
          headers: ['Generació (Període)', 'Problema / Característica Principal', 'Solució / Resposta'],
          rows: [
            ['1a Generació (1950–1970)', 'Continuïtat del combustible (boscos densos o paisatges abandonats).', 'Tallafocs i sectorització del territori per trencar la continuïtat.'],
            ['2a Generació (1970–1980)', 'Gran velocitat de propagació que supera la resposta inicial.', 'Augment de recursos i desplegament immediat.'],
            ['3a Generació (1980–2000)', 'Alta intensitat i capacitat de generar focus secundaris a gran distància.', 'Anàlisi tècnic del foc i ús del foc tècnic com a eina d’extinció.'],
            ['4a Generació (2000–2010)', 'Interfície urbana-forestal (IUF): amenaça directa a habitatges i infraestructures.', 'Defensa de nuclis habitats i ús generalitzat de tecnologia per a seguiment i planificació.'],
            ['5a Generació (2010)', 'Simultaneïtat de diversos grans incendis afectant alhora nuclis de població.', 'Gran coordinació interterritorial i ús del foc en la gestió forestal preventiva.'],
            ['6a Generació (a partir de 2016)', 'Extremadament intensos, amb dinàmica pròpia, ràpida i poc previsible; superen la capacitat convencional.', 'Prevenció, adaptació del territori i resiliència col·lectiva.']
          ],
          footnote: 'No barregis: focus secundaris a llarga distància = 3a generació | ús del foc en gestió preventiva = 5a generació.'
        }
      ]
    },
    {
      pageNumber: 2,
      shortLabel: 'Pàg. 2 · Cap. 2 Parts, Entorn i Comb.',
      title: '2. Parts de l’Incendi, Sectors, Classificació per Entorn (§2.3), Combustible (§2.4) i Mida',
      subtitle: 'Parells/senars, els 4 entorns, superfície (<1 / fins 3 / >5 m), capçades (3 categories) i Conat/IF/GIF.',
      blocks: [
        {
          type: 'text',
          heading: '⚠️ No confondre! Numeració de Sectors Forestals (§2.2.1) vs. Façanes Urbanes',
          paragraphs: [
            "En incendis forestals, mirant des del darrere (cua) cap al cap de l'incendi: els sectors del FLANC ESQUERRE s'identifiquen amb números IMPARELLS (1, 3, 5...) i els del FLANC DRET amb números PARELLS (2, 4, 6...).",
            "No ho confonguis amb les façanes A-B-C-D d'edificis (en sentit horari mirant A), ni amb altres països (França: Zonage; EUA: Divisions A, B, C... en sentit horari)."
          ]
        },
        {
          type: 'mnemonic',
          variant: 'mnemonic',
          title: '2.1–2.2. Parts de l’Incendi i Numeració Oficial de Sectors Forestals',
          acronym: 'IMPARELLS (1, 3, 5...) = FLANC ESQUERRE   |   PARELLS (2, 4, 6...) = FLANC DRET',
          trick:
            "• Parts (§2.1): Cap (més ràpid/intens), Flancs (dret i esquerre mirant de cua a cap), Cua (posterior, menys activa), Eix de propagació (punt d'inici → cap), Perímetre i Focus secundaris (per brases, control prioritari!).\n• Sectors (§2.2.1): imparells = flanc esquerre; parells = flanc dret.",
          example: 'Si el comandament t’assigna el "Sector 3", vas al Flanc Esquerre; si t’assigna el "Sector 4", vas al Flanc Dret!'
        },
        {
          type: 'diagram',
          title: 'Parts d’un Incendi Forestal i Direcció d’Atac',
          diagramType: 'forest_fire_parts',
          caption:
            'Geometria completa d’un incendi forestal (Cap, Flanc Esquerre, Flanc Dret, Cua, Zona Negra i Focus Secundaris) amb referència des del darrere cap al cap.'
        },
        {
          type: 'table',
          title: '2.3–2.5. Classificació per Entorn (§2.3), Estructura del Combustible (§2.4) i Afectació (§2.5)',
          subtitle: 'Classificacions oficials literals del Capítol 2 de MAN.INVE.000',
          headers: ['Classificació', 'Categories Oficials del Manual', 'Característiques Clau'],
          rows: [
            ['2.3. Segons l’entorn de l’incendi', '2.3.1. Agrícola (cereal sec, restes)\n2.3.2. Forestal (bosc, sotabosc, matollar, ribera)\n2.3.3. IUF (interfície urbà-forestal)\n2.3.4. Vegetació urbana (parcs, rambles, solars)', 'Agrícola: alta velocitat, gran superfície, molt sensible al vent. IUF: risc altíssim per a persones/béns (doble prioritat: propagació + protecció). Vegetació urbana: propera a edificis/vehicles.'],
            ['2.4.1. Focs de subsòl (o sotabosc latent)', 'Arrels, humus, torba, matèria orgànica sota terra.', 'Propagació lenta però persistent, molt de fum; pot seguir latent dies o setmanes si no es remata bé.'],
            ['2.4.2. Focs de superfície (3 nivells d’intensitat)', '• Baixa intensitat: flames < 1 m.\n• Mitjana intensitat: fins a 3 m.\n• Alta intensitat: > 5 m.', 'Baixa: fàcilment aturats per petits obstacles. Mitjana: poden saltar pistes i afectar puntualment capçades. Alta: focus secundaris a llarga distància, salten carreteres, fora de capacitat d’extinció.'],
            ['2.4.3. Focs de capçades (3 categories)', '1) Antorxeig (esporàdic, alimentat pel sotabosc).\n2) Foc de capçades passiu (superfície i capçades simultàniament).\n3) Foc de capçades actiu (propagació sostinguda per capçades, sovint independent de la superfície).', 'El foc de capçades actiu és el més perillós: gran rapidesa, intensitat i focus secundaris.'],
            ['2.5. Segons l’afectació (extensió)', '• Conat: no supera 1 ha.\n• Incendi forestal: desenes o centenars d’ha controlables amb recursos locals/regionals.\n• GIF (Gran Incendi Forestal): supera capacitat d’extinció, pot afectar població o afecta > 500 ha.', 'Memoritza els llindars exactes: Conat ≤ 1 ha (< 1 ha) | GIF > 500 ha.']
          ],
          footnote: 'Superfície (§2.4.2): Baixa <1 m · Mitjana fins a 3 m · Alta >5 m. Capçades (§2.4.3): Antorxeig · Passiu · Actiu.'
        },
        {
          type: 'visualGuide',
          code: 'MAN.INVE.000 · §2.1',
          title: 'Parts d’un Incendi Forestal i Forces d’Alineació',
          imageSrc: '/manual-figures/t25_parts_incendi.jpg',
          imageAlt: 'Esquema de les parts d’un incendi forestal: cua, flanc, cap i focus secundari',
          sourceLabel: 'Imatge oficial: MAN.INVE.000 v.1 (pàg. 10) — Incendis Forestals',
          metrics: [
            { value: 'Cap', label: 'Màxima velocitat i risc' },
            { value: 'Flancs', label: 'Atac directe o combinat' },
            { value: 'Cua + Focus sec.', label: 'Ancoratge i vigilància' }
          ],
          example: 'El vent, el combustible i el pendent empenyen el front des de la cua cap al cap, on es concentra la màxima radiació i poden saltar focus secundaris.',
          keyPoint: 'Els flancs es nomenen mirant des de la cua cap al cap; mai s’ataca frontalment un cap plenament alineat!'
        }
      ]
    },
    {
      pageNumber: 3,
      shortLabel: 'Pàg. 3 · Cap. 3 Patrons, Fum i CPS',
      title: '3. Valoració Tàctica: Patrons (§3.1), Columna de Fum (§3.2) i CPS en 5 Passos (§3.3)',
      subtitle: 'Topogràfic, vent, convectiu (pirocúmuls/PyroCb), tempesta propera, 4 elements del fum i sistema CPS.',
      blocks: [
        {
          type: 'table',
          title: '3.1. Els 3 Patrons + Condicional de Tempesta Propera (MAN.INVE.000 Cap. 3)',
          subtitle: 'Diferència clau entre 3.1.3 Convectiu (pirocúmuls/PyroCb) i 3.1.4 Tempesta propera',
          headers: ['Patró / Condicional', 'Factor Dominant', 'Comportament i Risc Principal'],
          rows: [
            ['3.1.1. Foc topogràfic', 'Pendent, orientació i vents topogràfics.', 'Propagació ascendent ràpida (vents ascendents de dia, descendents de nit). Risc: acceleració sobtada en vessant ascendent.'],
            ['3.1.2. Foc de vent', 'Vent general.', 'Ràpida i extensa; incendis allargats amb flancs estesos i cua lenta. Risc: focus secundaris.'],
            ['3.1.3. Foc convectiu (de combustible)', 'Combustible acumulat (microclima propi).', 'Desenvolupa PIROCÚMULS o PIROCUMULONIMBUS (PyroCb): generen aspiració cap al pirocúmul (INDRAFT) i, en el PyroCb, desplom de columna (DOWNDRAFT) amb vents descendents que amplien el perímetre en qualsevol direcció.'],
            ['3.1.4. Tempesta propera (condicional extern)', 'Tempesta meteorològica propera.', 'En formació: corrents ascendents atrauen el foc cap al nucli tempestuós. En descàrrega: corrents descendents projecten vents cap a fora en múltiples direccions (canvi sobtat de direcció i intensitat).']
          ],
          footnote: 'Diferència crítica: Pirocúmuls i PyroCb (indraft/downdraft) pertanyen a 3.1.3 CONVECTIU! 3.1.4 és una tempesta meteorològica externa propera!'
        },
        {
          type: 'table',
          title: '3.2. Anàlisi Bàsic: Els 4 Elements Clau de la Columna de Fum',
          subtitle: 'Observació immediata sobre el comportament actual i evolució del foc (§3.2.1)',
          headers: ['Element de la Columna', 'Lectura', 'Indicació Operativa'],
          rows: [
            ['1. Inclinació', 'Vertical / inclinada / partida', 'Vertical: vent escàs · Inclinada: vent dominant i eix de propagació · Partida: vents canviants o inestabilitat (tempesta propera).'],
            ['2. Concentració', 'Compacta i definida vs. difusa', 'Compacta: molta energia, foc intens, convecció forta · Difusa: foc feble.'],
            ['3. Color', 'Blanca / grisa / negra', 'Blanca: matèria verda/humida, vapor · Grisa: combustió parcial, humitat mitjana · Negra: materials secs molt disponibles, risc elevat.'],
            ['4. Nombre i dispersió de focus', 'Una columna vs. diverses columnes', 'Una: foc concentrat · Diverses petites: ignicions múltiples, focus secundaris o propagació erràtica.']
          ]
        },
        {
          type: 'text',
          heading: '3.3. Sistema de Predicció de Campbell (CPS): Alineació (0/3 a 3/3) i 5 Passos',
          paragraphs: [
            "El CPS (Doug Campbell, finals anys 80) valora 3 factors: Orientació (solell/orientació calenta = +1), Pendent (ascendent = +1) i Vent (a favor = +1). Suma: 0/3 fora d'alineació · 1/3 poca · 2/3 mitja · 3/3 plena alineació.",
            "Els 5 passos oficials (§3.3.3) són: 1) Identificar la tipologia d'incendi → 2) Determinar l'alineació de forces actual → 3) Localitzar els punts de canvi d'alineació (a millor o a pitjor) → 4) Interpretar l'efecte del canvi (a millor/pitjor) → 5) Planificar l'actuació en funció del comportament previst (oportunitat, punt crític, finestra d'actuació)."
          ]
        },
        {
          type: 'visualGuide',
          code: 'MAN.INVE.000 · §3.3',
          title: 'Corbes d’Inflamabilitat CPS segons Orientació i Hora',
          imageSrc: '/manual-figures/t25_corbes_cps.jpg',
          imageAlt: 'Corbes d’inflamabilitat horàries del sistema CPS per orientació',
          sourceLabel: 'Imatge oficial: MAN.INVE.000 v.1 (pàg. 25) — Incendis Forestals',
          metrics: [
            { value: 'Est', label: 'Pic de calor al matí' },
            { value: 'Sud / Oest', label: 'Pic migdia i tarda' },
            { value: '0/3 – 3/3', label: 'Alineació Vent + Pendent + Sol' }
          ],
          example: 'Al matí un vessant Est amb vent a favor i pendent ascendent suma 3/3; quan el foc traspassa la carena cap a l’Oest i baixa pendent, perd alineació i obre finestra d’atac.',
          keyPoint: 'Les oportunitats tàctiques s’obren a 0/3 o 1/3, sovint en creuar una carena (trigger point) cap a una orientació freda!'
        }
      ]
    },
    {
      pageNumber: 4,
      shortLabel: 'Pàg. 4 · Cap. 4 Maniobres i Fases',
      title: '4. Maniobres d’Extinció (Directes vs. Indirectes), 3 Etapes i 4 Fases INFOCAT',
      subtitle: 'Classificació oficial MAN.INVE.000: atac directe, indirecte, eines manuals, foc tècnic, etapes i fases.',
      blocks: [
        {
          type: 'text',
          heading: '4.1 i 4.2. Atac Directe vs. Atac Indirecte (o Paral·lel)',
          paragraphs: [
            "En l'ATAC DIRECTE s'actua directament sobre el front de flama o zona de combustió activa (p. ex. eines manuals per a flames fins a 1 m i velocitats < 1 km/h, línia d'aigua, mitjans aeris). En l'ATAC INDIRECTE (o paral·lel) es treballa a distància sobre el combustible no cremat per crear franges o línies de contenció."
          ]
        },
        {
          type: 'table',
          heading: 'Classificació Oficial de Maniobres (MAN.INVE.000 Cap. 4)',
          headers: ['Tipus', 'Maniobra / Recurs', 'Com actua i aplicació clau'],
          rows: [
            ['Atac Directe', '4.1.1. Línia d’aigua (estesa de mànegues)', "Alta pressió directa sobre flames baixes/superfície; rebaixa intensitat abans d'eines manuals i és clau en remat."],
            ['Atac Directe', '4.1.2. Eines manuals (batefocs, rasclet, pala forestal, motxilles, gorgui/pulaski)', "Fins a 1 m de llargada de flama i velocitats < 1 km/h (més si hi ha suport aeri). Inclou: atac directe, obertura de caixa, condicionament d'espais oberts i línia de defensa fins a sòl mineral."],
            ['Atac Directe', '4.1.3. Mitjans aeris', "Helicòpters (precisió) i avions (grans volums). Efecte temporal: necessita seguiment i rematada terrestre."],
            ['Atac Directe', '4.3. Helitransport de personal', "Equips reduïts i ràpids en atac inicial directe (incendis de llamp o punts crítics de difícil accés)."],
            ['Atac Indirecte / Paral·lel', '4.2.1. Maquinària pesada', "Buldòzers i tractors per obrir línies de defensa àmplies fins a sòl mineral; serveix també com a ancoratge."],
            ['Atac Indirecte / Paral·lel', '4.2.2. Foc tècnic (definició perímetre, crema d’eixamplament, contrafoc)', "Executat només per personal format i validat pel cap d'intervenció. Contrafoc: encendre nou front contra l'incendi principal (alt risc, finestres molt curtes)."],
            ['Atac Indirecte / Paral·lel', '4.2.3. Retardants o escumes', "Retardants (fosfats amònics, persistents després de l'evaporació, sobretot aeris). Escumògens (efecte de curta durada: aïllen O₂ i afavoreixen absorció d'humitat)."]
          ]
        },
        {
          type: 'table',
          title: '4.4. Les 3 Etapes d’Extinció vs. 4.5. Les 4 Fases de l’Incendi (INFOCAT)',
          subtitle: 'Mentre les etapes descriuen què fan els equips, les fases descriuen com es troba el foc',
          headers: ['Classificació', 'Noms Oficials per Ordre', 'Definició del Manual MAN.INVE.000'],
          rows: [
            ['4.4. Les 3 ETAPES (què fan els equips)', '1) Atac\n2) Remat\n3) Rereguarda', '• Atac: frenar la propagació activa (estabilitzar) i aconseguir ancoratges.\n• Remat: un cop controlat, eliminar focus calents i restes actives dins el perímetre.\n• Rereguarda: vigilància activa (patrulles mòbils) fins que s’extingeix.'],
            ['4.5. Les 4 FASES (estat del foc, INFOCAT)', '1) Actiu\n2) Estabilitzat\n3) Controlat\n4) Extingit', 'Descriuen el grau de perillositat i la situació operativa de l’incendi (Actiu → Estabilitzat → Controlat → Extingit).']
          ],
          footnote: 'No barregis mai: 3 ETAPES (equips) = Atac, Remat, Rereguarda | 4 FASES (INFOCAT) = Actiu, Estabilitzat, Controlat, Extingit.'
        }
      ]
    },
    {
      pageNumber: 5,
      shortLabel: 'Pàg. 5 · Cap. 5 RAF, LACES i Atrapament',
      title: '5. Seguretat: RAF (§5.3), LACES / OACEL (§5.4) i Atrapament en Autobomba (§5.5)',
      subtitle: 'Recomanació d’Actuacions Forestals, radi 4×alçada flama esperada i Situacions 1, 2 i 3.',
      blocks: [
        {
          type: 'text',
          heading: '5.3. Consciència de Situació i el Document RAF (Recomanació d’Actuacions Forestals)',
          paragraphs: [
            "La consciència de situació es construeix a partir de la informació prèvia i diària que proporciona la guàrdia de suport (meteorologia, episodis de risc, lliçons apreses) i es concreta en el document RAF (Recomanació d'Actuacions Forestals), que es publica diàriament durant la campanya forestal.",
            "Per aquest motiu, després de diversos accidents, la lletra A del LACES va evolucionar d'«Ancoratge» (Anchor point) a «Ancoratge i Awareness» (consciència de situació)."
          ]
        },
        {
          type: 'mnemonic',
          variant: 'formula',
          title: '5.4. El Protocol LACES (OACEL en castellà) i Radi de la Zona de Seguretat',
          formula: 'Radi Zona de Seguretat = 4 × Alçada de Flama Esperada',
          variables: [
            { symbol: 'L (Lookout)', meaning: 'Guaita: observador permanent del front, columna, equip i zona segura' },
            { symbol: 'A (Anchor + Awareness)', meaning: 'Punt d’ancoratge segur (carretera, tallafoc, riu, cremat) + Consciència de situació compartida' },
            { symbol: 'C (Communications)', meaning: 'Comunicacions clares i provades, codis comuns i avisos d’emergència' },
            { symbol: 'E (Escape routes)', meaning: 'Rutes d’escapament planificades, senyalitzades i dimensionades' },
            { symbol: 'S (Safety zones)', meaning: 'Zones de seguretat on refugiar-se sense protecció addicional (radi = 4 × alçada de flama esperada)' }
          ],
          trick:
            'En castellà l’acrònim oficial del manual és OACEL (no OCEL!). Recorda: Zona de seguretat = radi igual a 4 vegades l’alçada de flama esperada.',
          example: 'Si l’alçada de flama esperada és de 5 m, la zona de seguretat ha de tenir un radi de 4 × 5 = 20 metres!'
        },
        {
          type: 'table',
          title: '5.5. Maniobra d’Autoprotecció en Cas d’Atrapament d’Autobomba (Situacions 1, 2 i 3)',
          subtitle: 'Les 3 fases oficials literals de MAN.INVE.000 §5.5',
          headers: ['Situació / Fase', 'Descripció', 'Maniobra Oficial (MAN.INVE.000 §5.5)'],
          rows: [
            ['Situació 1 · Fase prèvia o de prevenció', 'Accions abans de l’atrapament per tenir vehicle i dotació preparats.', 'Al parc: comprovar finestres, conductes d’aire i ruixadors de cabina. En moviment per zones forestals: seguiment continu del foc, identificar zones segures accessibles i planificar rutes i zones segures.'],
            ['Situació 2 · Vehicle com a eina de protecció', 'No es pot sortir de la zona amb seguretat; es localitza la zona segura més propera.', 'Emplaçar el vehicle amb la CABINA A L’OMBRA DEL FOC, orientat a 45°–60° respecte al front de flames, línia de 25 mm pressuritzada (llança a la zona d’ombra) i materials que obstaculitzin el pas d’aire calent per sota. La dotació es manté AGRUPADA DINS LA CABINA i activa els ruixadors de protecció quan s’acosta el front. El cap de la UBI declara per emissora: «CODI VERMELL».'],
            ['Situació 3 · Fase crítica i sortida del vehicle', 'Condicions dins la cabina insostenibles (o no s’ha pogut executar la Sit. 2).', 'Aturar el vehicle al lloc més ampli i lliure de vegetació possible. SORTIR del vehicle, desplegar línies de protecció a l’ombra del vehicle i cobrir els baixos. Si l’aigua és insuficient o s’esgota, posar-se a terra amb els EPI i aïllants. El cap de la UBI declara: «CODI VERMELL, dotacions atrapades en fase crítica».']
          ],
          footnote: 'Diferència clau: Sit. 2 = dotació DINS la cabina (45°–60°, ruixadors, «CODI VERMELL») | Sit. 3 = SORTIR del vehicle («CODI VERMELL, dotacions atrapades en fase crítica»).'
        }
      ]
    },
    {
      pageNumber: 6,
      isSummary: true,
      shortLabel: 'Pàg. 6 · 📌 Resum 1/2 (Xifres)',
      title: 'Resum Final (1/2): Taula Mestra de Xifres, Dates i Llindars (MAN.INVE.000)',
      subtitle: 'Totes les xifres oficials d’Incendis Forestals per memoritzar.',
      blocks: [
        {
          type: 'table',
          title: 'Síntesi Numèrica Imprescindible d’Examen — Tema 25 (Incendis Forestals)',
          subtitle: 'Els 14 valors oficials del manual MAN.INVE.000',
          headers: ['Concepte Forestal', 'Valor Oficial Exacte (MAN.INVE.000)', 'Clau Operativa'],
          rows: [
            ['1. Fites històriques (§1.1 / §1.5)', '1982 Bombers · 1986 >65.000 ha (ADF) · 1994 >76.000 ha (Foc Verd) · 01/03/1999 GRAF · 2006 ús del foc', 'GRAF = Grup de Recolzament d’Actuacions Forestals'],
            ['2. Paradoxa de l’Extinció (§1.3)', '99% afecten < 10 ha | GIF > 90% de la superfície cremada total', 'Més eficàcia en petits focs acumula combustible'],
            ['3. 6 Generacions (§1.4)', '1a (1950–70) a 6a (≥ 2016)', '3a = focus secundaris llarga distància | 5a = ús foc gestió preventiva'],
            ['4. Sectors (§2.2.1)', 'Imparells (1, 3, 5...) = Flanc esquerre | Parells (2, 4, 6...) = Flanc dret', 'Mirant des del darrere cap al cap'],
            ['5. 4 Entorns (§2.3)', '2.3.1 Agrícola · 2.3.2 Forestal · 2.3.3 IUF · 2.3.4 Vegetació urbana', 'Agrícola = alta velocitat; IUF = doble prioritat'],
            ['6. Superfície (§2.4.2) i Capçades (§2.4.3)', 'Superfície: Baixa <1 m · Mitjana fins 3 m · Alta >5 m | Capçades: Antorxeig · Passiu · Actiu', 'Actiu = sostingut per capçades, sovint independent'],
            ['7. Extensió (§2.5)', 'Conat ≤ 1 ha (<1 ha) | IF (desenes/centenars ha) | GIF > 500 ha', 'GIF supera capacitat d’extinció o afecta > 500 ha'],
            ['8. Patrons (§3.1)', 'Topogràfic · Vent · Convectiu (pirocúmuls/PyroCb, indraft/downdraft) + Tempesta propera (3.1.4)', 'Pirocúmuls/PyroCb = 3.1.3 Convectiu!'],
            ['9. Columna de fum (§3.2)', 'Inclinació · Concentració · Color (blanca/grisa/negra) · Nombre i dispersió', 'Columna partida = vents canviants / inestabilitat'],
            ['10. CPS en 5 passos (§3.3.3)', '1) Tipologia, 2) Alineació actual, 3) Punts de canvi, 4) Efecte (millor/pitjor), 5) Planificar actuació', 'Alineació 0/3 a 3/3 (Orientació + Pendent + Vent)'],
            ['11. Eines manuals (§4.1.2)', 'Flama ≤ 1 m i velocitat < 1 km/h', 'Batefocs, rasclet, pala forestal, motxilles, gorgui/pulaski'],
            ['12. 3 Etapes vs. 4 Fases (§4.4–4.5)', 'Etapes (equips): Atac, Remat, Rereguarda | Fases (INFOCAT): Actiu, Estabilitzat, Controlat, Extingit', 'No barrejar etapes amb fases'],
            ['13. RAF (§5.3) i LACES/OACEL (§5.4)', 'RAF = Recomanació d’Actuacions Forestals | Radi zona seguretat = 4 × alçada de flama esperada', 'A = Anchor point + Awareness'],
            ['14. Atrapament Autobomba (§5.5)', 'Sit. 1 (prèvia) · Sit. 2 (45°–60°, dins cabina, CODI VERMELL) · Sit. 3 (sortir, fase crítica)', 'Línia 25 mm pressuritzada a la zona d’ombra']
          ],
          footnote: 'Pàgina 1 de 2 del Resum Executiu del Tema 25 (MAN.INVE.000).'
        }
      ]
    },
    {
      pageNumber: 7,
      isSummary: true,
      shortLabel: 'Pàg. 7 · 📌 Resum 2/2 (Punts Clau)',
      title: 'Resum Final (2/2): Maniobres, Seguretat LACES/RAF i Paranys del Tribunal',
      subtitle: 'Les distincions clau d’Incendis Forestals per no caure en cap parany de l’examen.',
      blocks: [
        {
          type: 'mnemonic',
          variant: 'mnemonic',
          title: 'Els 5 Paranys del Tribunal al Tema 25 (Incendis Forestals)',
          acronym: 'PARADOXA (99% <10 ha) | RAF (Butlletí) | 3.1.3 PyroCb vs 3.1.4 | OACEL (4×alçada) | SIT. 2 vs SIT. 3',
          trick:
            "1) PARADOXA (§1.3): 99% afecten < 10 ha; GIF > 90% de la superfície cremada total.\n2) RAF (§5.3): Recomanació d'Actuacions Forestals (document diari campanya forestal).\n3) 3.1.3 vs 3.1.4: Pirocúmuls/PyroCb (indraft/downdraft) = 3.1.3 Convectiu; 3.1.4 = tempesta meteorològica propera.\n4) LACES / OACEL (§5.4): Radi zona de seguretat = 4 × alçada de flama esperada.\n5) ATRAPAMENT (§5.5): Sit. 2 = 45°–60°, dotació DINS cabina («CODI VERMELL»); Sit. 3 = SORTIR del vehicle («CODI VERMELL, dotacions atrapades en fase crítica»).",
          example: 'Si l’alçada de flama esperada és 10 m → radi mínim zona de seguretat = 4 × 10 = 40 metres.'
        }
      ]
    }
  ],
  quiz: [
    {
      id: 'q25-1',
      difficulty: 'Mitjà',
      question: "En la sectorització operativa d'un incendi forestal segons l'apartat 2.2.1 de MAN.INVE.000 (mirant des del darrere cap al cap), com es numeren els sectors del flanc esquerre i del flanc dret?",
      options: [
        'Lletres A-B al flanc esquerre i C-D al flanc dret (segons ordre d’arribada).',
        'Números imparells (1, 3, 5...) al flanc esquerre i números parells (2, 4, 6...) al flanc dret.',
        'Números parells (2, 4, 6...) al flanc esquerre i números imparells (1, 3, 5...) al flanc dret.',
        'Divisions A, B, C en sentit horari com als Estats Units.'
      ],
      correctIndex: 1,
      explanation: "Segons §2.2.1 del model de Bombers de la Generalitat, els sectors del flanc esquerre porten números imparells (1, 3, 5...) i els del flanc dret números parells (2, 4, 6...)."
    },
    {
      id: 'q25-2',
      difficulty: 'Mitjà',
      question: "Segons l'apartat 4.1.2 de MAN.INVE.000, en quines condicions aproximades és adequada la maniobra d'atac directe amb eines manuals (batefocs, motxilles, gorgui/pulaski/pala)?",
      options: [
        'Fins a 3 m de longitud de flama i velocitats de 5 km/h.',
        'Fins a 1 m de longitud de flama i velocitats de propagació inferiors a 1 km/h aproximadament (més si hi ha suport aeri).',
        'Fins a 5 m de longitud de flama sense límit de velocitat.',
        'Només en focs de capçades actius.'
      ],
      correctIndex: 1,
      explanation: "Segons §4.1.2, l'atac directe amb eines manuals és adequat per a focs de baixa intensitat: fins a 1 m de longitud de flama i velocitats inferiors a 1 km/h aproximadament (si hi ha descàrregues aèries per davant es poden afrontar longituds i velocitats superiors)."
    },
    {
      id: 'q25-3',
      difficulty: 'Mitjà',
      question: "Segons el manual MAN.INVE.000 (§4.4–4.5), quines són les 3 Etapes en l'extinció i quines són les 4 Fases d'un incendi forestal (INFOCAT)?",
      options: [
        '3 Etapes: Inici, Desenvolupament i Final | 4 Fases: G0, G1, G2 i G3.',
        '3 Etapes: Atac, Remat i Rereguarda | 4 Fases: Actiu, Estabilitzat, Controlat i Extingit.',
        '3 Etapes: Actiu, Controlat i Extingit | 4 Fases: Atac, Defensa, Remat i Vigilància.',
        '3 Etapes: Detecció, Confinament i Liquidació | 4 Fases: Flanc esquerre, Flanc dret, Cap i Cua.'
      ],
      correctIndex: 1,
      explanation: 'Les 3 etapes operatives (què fan els equips) són Atac, Remat i Rereguarda; les 4 fases (com es troba el foc) són Actiu, Estabilitzat, Controlat i Extingit.'
    },
    {
      id: 'q25-4',
      difficulty: 'Fàcil',
      question: "Segons el protocol de seguretat LACES (o OACEL en castellà, §5.4 de MAN.INVE.000), quin radi ha de tenir com a norma una Zona de Seguretat (S)?",
      options: [
        'Igual a l’alçada de flama esperada (1 × alçada)',
        '2 vegades l’alçada de flama esperada',
        '4 vegades l’alçada de flama esperada',
        'Sempre 15 metres fixos'
      ],
      correctIndex: 2,
      explanation: "Segons §5.4, com a norma una zona de seguretat ha de tenir un radi igual a 4 vegades l'alçada de flama esperada."
    },
    {
      id: 'q25-5',
      difficulty: 'Difícil',
      question: "En quina data es va crear oficialment el GRAF (Grup de Recolzament d'Actuacions Forestals) i quins són els 3 factors del sistema CPS de Doug Campbell?",
      options: [
        '1 de març de 1999 | Orientació (radiació solar), Pendent i Vent',
        '15 de juliol de 1994 | Temperatura, Humitat i Pressió atmosfèrica',
        '1 de gener de 2006 | Alçada d’arbre, Humitat i Cabal d’aigua',
        '20 de maig de 1982 | Combustible, Oxigen i Calor'
      ],
      correctIndex: 0,
      explanation: 'El GRAF (Grup de Recolzament d’Actuacions Forestals) es va crear l’1 de març de 1999 arran del gran incendi de la Catalunya Central de 1998. El CPS de Campbell valora Orientació, Pendent i Vent (0/3 a 3/3).'
    },
    {
      id: 'q25-6',
      difficulty: 'Mitjà',
      question: "Què descriu literalment la 'Paradoxa de l'Extinció' a l'apartat 1.3 del manual MAN.INVE.000?",
      options: [
        "El 99% dels incendis afecten menys de 10 hectàrees, però aquesta eficàcia acumula combustible i els GIF són responsables de més del 90% de la superfície cremada total.",
        "El 99% dels incendis cremen més de 100 hectàrees i els conats representen el 90% de la superfície total.",
        "El 90% dels incendis superen les 500 ha quan l'atac inicial es fa amb mitjans aeris.",
        "L'ús d'aigua en atac directe augmenta sempre la intensitat de les flames."
      ],
      correctIndex: 0,
      explanation: "Segons §1.3, el 99% dels incendis afecten menys de 10 hectàrees, mentre que els grans incendis forestals (GIF) són responsables de més del 90% de la superfície cremada total."
    },
    {
      id: 'q25-7',
      difficulty: 'Fàcil',
      question: "Quines 4 categories inclou la classificació d'incendis segons l'entorn a l'apartat 2.3 del manual MAN.INVE.000?",
      options: [
        "1) Agrícola, 2) Forestal, 3) Interfície urbà-forestal (IUF) i 4) Vegetació urbana.",
        "1) Subterràni, 2) Superfície, 3) Capçades i 4) Mixt.",
        "1) Topogràfic, 2) Vent, 3) Convectiu i 4) Tempesta.",
        "1) Conat, 2) Incendi mitjà, 3) GIF i 4) Megaincendi."
      ],
      correctIndex: 0,
      explanation: "L'apartat 2.3 classifica els incendis segons l'entorn en: 2.3.1 Incendi agrícola, 2.3.2 Incendi forestal, 2.3.3 Incendi d'interfície urbà-forestal (IUF) i 2.3.4 Incendi de vegetació urbana."
    },
    {
      id: 'q25-8',
      difficulty: 'Mitjà',
      question: "Dins les 6 Generacions d'incendis forestals (§1.4 de MAN.INVE.000), què caracteritza la 3a i la 5a generació?",
      options: [
        "3a: intensitat i focus secundaris a gran distància (resposta: anàlisi tècnic i foc tècnic); 5a: simultaneïtat de diversos GIF afectant nuclis (resposta: coordinació interterritorial i ús del foc en gestió preventiva).",
        "3a: continuïtat horitzontal (tallafocs); 5a: només crema de pastures.",
        "3a: incendis de subsòl de torba; 5a: incendis agrícoles de baixa intensitat.",
        "3a: interfície urbana-forestal; 5a: megaincendis amb PiroCb a partir de 2016."
      ],
      correctIndex: 0,
      explanation: "Segons §1.4: 3a gen (1980–2000) = intensitat i focus secundaris a gran distància → anàlisi/foc tècnic; 4a gen (2000–2010) = IUF; 5a gen (2010) = simultaneïtat GIF → coordinació interterritorial i ús del foc en gestió preventiva; 6a gen (≥2016) = prevenció, adaptació del territori i resiliència col·lectiva."
    },
    {
      id: 'q25-9',
      difficulty: 'Mitjà',
      question: "Segons l'apartat 2.4.2 i 2.4.3 de MAN.INVE.000, quins són els 3 nivells d'intensitat dels focs de superfície i les 3 categories dels focs de capçades?",
      options: [
        "Superfície: baixa (< 1 m), mitjana (fins a 3 m) i alta (> 5 m) | Capçades: antorxeig, passiu i actiu.",
        "Superfície: baixa (< 0,5 m), mitjana (1–2 m) i alta (> 3 m) | Capçades: incipient, passiu i independent.",
        "Superfície: lenta (< 2 m), ràpida (2–5 m) i extrema (> 10 m) | Capçades: superficial, lateral i frontal.",
        "Superfície: única categoria | Capçades: 4 categories (antorxeig, passiu, actiu i independent)."
      ],
      correctIndex: 0,
      explanation: "Segons §2.4.2, els focs de superfície són de baixa (<1 m), mitjana (fins a 3 m) i alta intensitat (>5 m). Segons §2.4.3, els focs de capçades són: antorxeig, foc de capçades passiu i foc de capçades actiu."
    },
    {
      id: 'q25-10',
      difficulty: 'Mitjà',
      question: "Quina diferència estableix el manual MAN.INVE.000 entre el patró 3.1.3 (Foc convectiu) i l'apartat 3.1.4 (Incendis forestals amb tempesta propera)?",
      options: [
        "Els pirocúmuls i pirocumulonimbus (indraft/downdraft) pertanyen a 3.1.3 (Foc convectiu, generat pel propi combustible acumulat); 3.1.4 és una tempesta meteorològica externa propera (vents cap al nucli mentre es forma, i cap a fora en descarregar).",
        "Els pirocúmuls pertanyen a 3.1.4 (Tempesta propera) i no tenen relació amb el combustible.",
        "Tots dos termes descriuen exactament el mateix fenomen meteorològic.",
        "En 3.1.3 sempre domina el pendent topogràfic i en 3.1.4 no canvien mai la direcció ni la intensitat del foc."
      ],
      correctIndex: 0,
      explanation: "Segons §3.1.3, els pirocúmuls i pirocumulonimbus (amb indraft i downdraft) són fenòmens de piroconvecció del foc convectiu (de combustible). Segons §3.1.4, la tempesta propera és externa: en formació atrau el foc; en descàrrega projecta vents descendents cap a fora."
    },
    {
      id: 'q25-11',
      difficulty: 'Difícil',
      question: "Què signifiquen les sigles RAF (§5.3) i per què va evolucionar la lletra A del protocol LACES (OACEL en castellà, §5.4)?",
      options: [
        "RAF = Reagrupament, Autoprotecció, Fugida | La A va passar a significar 'Atac'.",
        "RAF = Recomanació d'Actuacions Forestals (document publicat diàriament durant la campanya forestal) | La A va evolucionar d'«Ancoratge» a «Ancoratge i Awareness» (consciència de situació).",
        "RAF = Ràdio, Aigua, Foc | La A significa 'Avions amfibis'.",
        "RAF = Rescat en Altura Forestal | La A significa 'Autobomba'."
      ],
      correctIndex: 1,
      explanation: "Segons §5.3, el RAF (Recomanació d'Actuacions Forestals) és el document que publica diàriament la guàrdia de suport durant la campanya forestal per construir consciència de situació. Per això la A de LACES va evolucionar d'Anchor point a Anchor point + Awareness."
    },
    {
      id: 'q25-12',
      difficulty: 'Difícil',
      question: "Segons l'apartat 5.5 de MAN.INVE.000 (atrapament en autobomba), què diferencia la Situació 2 de la Situació 3?",
      options: [
        "Sit. 2: vehicle a 45°–60° respecte al front, cabina a l'ombra del foc, línia 25 mm pressuritzada, dotació DINS LA CABINA activant ruixadors i el cap UBI declara «CODI VERMELL» | Sit. 3: condicions insostenibles → SORTIR del vehicle, línies a l'ombra del vehicle o a terra amb EPI/aïllants («CODI VERMELL, dotacions atrapades en fase crítica»).",
        "Sit. 2: sortir del vehicle a peu immediatament | Sit. 3: tancar-se dins la cabina amb el motor parat.",
        "Sit. 2: aparcar perpendicular a 90° | Sit. 3: abandonar totes les mànegues i pujar pel vessant.",
        "En ambdues situacions la dotació resta sempre fora del vehicle."
      ],
      correctIndex: 0,
      explanation: "Literalment a §5.5: en Situació 2 (vehicle com a protecció) s'orienta a 45°–60°, cabina a l'ombra, línia 25 mm pressuritzada, dotació agrupada dins la cabina amb ruixadors i «CODI VERMELL». En Situació 3 (fase crítica i sortida) se surt del vehicle, línies a l'ombra/a terra amb EPI i aïllants i «CODI VERMELL, dotacions atrapades en fase crítica»."
    },
    {
      id: 'q25-13',
      difficulty: 'Mitjà',
      question: "Respecte a les maniobres d'atac directe i indirecte a MAN.INVE.000 (§4.1–4.2), quina afirmació és INCORRECTA?",
      options: [
        "L'atac directe s'aplica directament sobre el front de flama o la zona de combustió activa.",
        "L'atac indirecte es realitza a distància del front de foc creant franges o línies de contenció.",
        "El foc tècnic (cremes d'eixamplament, definició de perímetre o contrafocs) es classifica com a atac directe.",
        "Els retardants (fosfats amònics) mantenen part de l'eficàcia fins i tot després de l'evaporació."
      ],
      correctIndex: 2,
      explanation: "Afirmació incorrecta: el foc tècnic (§4.2.2) és una maniobra d'ATAC INDIRECTE."
    },
    {
      id: 'q25-14',
      difficulty: 'Difícil',
      question: "Quin és l'ordre exacte dels 5 passos del procés de valoració del sistema CPS (apartat 3.3.3 de MAN.INVE.000)?",
      options: [
        "1) Planificar actuació, 2) Tipologia, 3) Efecte, 4) Alineació, 5) Punts de canvi.",
        "1) Identificar la tipologia d'incendi, 2) Determinar l'alineació de forces actual, 3) Localitzar els punts de canvi d'alineació, 4) Interpretar l'efecte del canvi (a millor/pitjor) i 5) Planificar l'actuació en funció del comportament previst.",
        "1) Observar fum, 2) Demanar mitjans aeris, 3) Atacar el cap, 4) Fer remat, 5) Marxar.",
        "1) LACES, 2) RAF, 3) Codi Vermell, 4) Contrafoc, 5) Rereguarda."
      ],
      correctIndex: 1,
      explanation: "Els 5 passos oficials de §3.3.3 són: 1) Identificar la tipologia d'incendi, 2) Determinar l'alineació de forces actual, 3) Localitzar els punts de canvi d'alineació, 4) Interpretar l'efecte del canvi (a millor/pitjor) i 5) Planificar l'actuació en funció del comportament previst."
    },
    {
      id: 'q25-15',
      difficulty: 'Mitjà',
      question: "Si l'alçada de flama esperada en un front és de 3,5 metres, quin radi ha de tenir com a norma la Zona de Seguretat (S) segons el protocol LACES (§5.4)?",
      options: [
        "7 metres (2 × alçada).",
        "14 metres (4 × alçada de flama esperada).",
        "3,5 metres (1 × alçada).",
        "10 metres fixos."
      ],
      correctIndex: 1,
      explanation: "Segons §5.4, el radi de la zona de seguretat ha de ser igual a 4 vegades l'alçada de flama esperada: 4 × 3,5 m = 14 m."
    },
    {
      id: 'q25-16',
      difficulty: 'Mitjà',
      question: "Respecte als 4 elements clau de la columna de fum (§3.2.1 de MAN.INVE.000), què indica una columna partida?",
      options: [
        "Que el foc s'ha extingit completament.",
        "Vents canviants o presència d'inestabilitat atmosfèrica (com una tempesta propera).",
        "Combustió exclusiva de vegetació verda sense vent.",
        "Que l'efecte del vent és nul i l'incendi és lent."
      ],
      correctIndex: 1,
      explanation: "Segons §3.2.1 (Inclinació), una columna partida pot indicar vents canviants o la presència d'inestabilitat atmosfèrica, com pot ser una tempesta propera."
    },
    {
      id: 'q25-17',
      difficulty: 'Mitjà',
      question: "En la seqüència d'etapes d'extinció (§4.4 de MAN.INVE.000), quin és l'objectiu principal de l'etapa de remat i quan comença?",
      options: [
        "Comença quan el foc ja està controlat, per eliminar tots els focus calents i restes actives dins el perímetre i evitar reactivacions.",
        "Comença abans de l'atac per obrir tallafocs preventius.",
        "És la fase d'espera al parc abans de sortir a l'incendi.",
        "Substitueix l'etapa de rereguarda i finalitza quan encara hi ha flames vives avançant lliurement."
      ],
      correctIndex: 0,
      explanation: "Segons §4.4.2, un cop el foc ja està controlat comença l'etapa de rematada per eliminar focus calents i restes actives; una rematada deficient és la causa més habitual de represes."
    },
    {
      id: 'q25-18',
      difficulty: 'Mitjà',
      question: "Segons les fites històriques de l'apartat 1.1 de MAN.INVE.000, què va succeir els anys 1986, 1994 i 2006?",
      options: [
        "1986: >65.000 ha i naixement de les ADF | 1994: >76.000 ha i creació programa Foc Verd | 2006: regulació de l'ús del foc com a eina de gestió (cremes prescrites).",
        "1986: creació del GRAF | 1994: creació de les ADF | 2006: institucionalització del Cos de Bombers.",
        "1986: programa Foc Verd | 1994: cremes prescrites | 2006: creació del GRAF.",
        "1986: creació de la UME | 1994: creació del GRAF | 2006: naixement de les ADF."
      ],
      correctIndex: 0,
      explanation: "Fites literals de §1.1: 1982 institucionalització Cos Bombers, 1986 >65.000 ha i ADF, 1994 >76.000 ha i Foc Verd, 1999 (1 març) GRAF, 2006 regulació ús del foc / cremes prescrites."
    },
    {
      id: 'q25-19',
      difficulty: 'Difícil',
      question: "Un vehicle rep l'ordre de treballar al Sector 4, mentre un altre equip executa una crema d'eixamplament des d'un ancoratge. On treballa el primer i com es classifica la maniobra del segon?",
      options: [
        "Sector 4 = Flanc esquerre | Crema d'eixamplament = Atac directe.",
        "Sector 4 = Flanc dret (sectors parells) | Crema d'eixamplament (foc tècnic) = Atac indirecte.",
        "Sector 4 = Cua | Crema d'eixamplament = Etapa de rereguarda.",
        "Sector 4 = Façana oposada (sentit horari)."
      ],
      correctIndex: 1,
      explanation: "Els sectors parells (2, 4, 6...) corresponen al flanc dret (§2.2.1), i la crema d'eixamplament forma part del foc tècnic dins de l'atac indirecte (§4.2.2)."
    },
    {
      id: 'q25-20',
      difficulty: 'Mitjà',
      question: "Quin avantatge diferencial ofereixen els escumògens respecte als retardants (fosfats amònics) segons l'apartat 4.2.3 de MAN.INVE.000?",
      options: [
        "Els retardants mantenen eficàcia després de l'evaporació; els escumògens tenen efecte de curta durada, envolten el combustible aïllant-lo de l'O₂, afavoreixen l'absorció d'humitat i redueixen el consum d'aigua.",
        "Els escumògens són molt més persistents que els retardants després de l'evaporació.",
        "Els retardants només es poden aplicar amb motxilles manuals.",
        "Tots dos tenen exactament la mateixa composició química (fosfat amònic)."
      ],
      correctIndex: 0,
      explanation: "Segons §4.2.3, els retardants (principalment fosfats amònics) persisteixen després de l'evaporació, mentre que els escumògens tenen efecte curt, aïllen de l'oxigen, milloren penetració/absorció d'humitat i redueixen consum d'aigua."
    }
  ]
};
