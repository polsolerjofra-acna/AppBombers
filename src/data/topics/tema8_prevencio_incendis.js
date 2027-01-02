export const tema8PrevencioIncendis = {
  id: 'tema-23',
  number: 23,
  code: 'MAN.SP.000',
  title: "Prevenció bàsica d'incendis",
  category: 'Manual Operatiu SGO — Prevenció, CTE, RSCIEI 2025 i Hidrants',
  estimatedMinutes: 55,
  importance: {
    title: "Radar d'Examen — Tema 23 (MAN.SP.000 V.2): Prevenció Bàsica d'Incendis",
    frequency: 'Molt Alta (5-7 preguntes fixes sobre CTE, Nou RSCIEI RD 164/2025, Euroclasses, Hidrants, CER i FOER)',
    summary:
      "Aquesta és la Versió 2 actualitzada del manual MAN.SP.000: incorpora el NOU RSCIEI (RD 164/2025), el nou Reglament Europeu de Productes de Construcció (UE 2024/3110) i la Classe L (ISO, bateries d'ió liti sense liti metàl·lic). Inclou 5 pàgines de desenvolupament per capítols + 2 pàgines finals de Resum Executiu amb totes les taules numèriques.",
    hotTopics: [
      'Cap. 1: Les 6 exigències bàsiques (SI 1 a SI 6), protecció passiva vs. activa i marc normatiu: Llei 3/2010, CTE DB-SI (RD 314/2006), Nou RSCIEI (RD 164/2025, vigor 10/05/2025), RIPCI (RD 513/2017) i ITCs citades al manual (SP-113, SP-120, SP-133) + DT-12 (TINSCI).',
      'Cap. 2: Espai de maniobra (>9 m d’alçada d’evacuació o >1.000 m² en RSCIEI), façana accessible (≥15% del perímetre en establiments industrials RSCIEI) i escala protegida (≤15 m a la planta de sortida fins a una sortida de l’edifici, EI-120, 1 m² per planta i SP-133: compartimentació a la planta de sortides entre escales ascendents i descendents).',
      'Cap. 3: Euroclasses de Reacció al foc (A1, A2, B, C, D, E, F + fum s1-s3 + gotes d0 [600 s], d1 [>10 s], d2; C-s2,d0 exigit en general pel CTE a sostres i parets ocupables) i Resistència al foc (R-E-I, RD 842/2013 i Reglament UE 2024/3110, mitgera EI 120, franja 1 m EI t/2 al RSCIEI).',
      'Cap. 4: Hidrants públics SP-120 (1.000 L/min a DOS hidrants simultanis durant 2 h = 240 m³, >100 kPa [1 bar], façana <100 m, 100 mm amb 2×70 + 1×100 mm), Hidrants industrials RSCIEI (radi ≤40 m, 5–15 m de façana, 1.500–3.000 L/min a 500 kPa [5 bar] 60–90 min), Columna seca (Ø 80 mm, recorregut <60 m, purga 25 mm, prova 1.470 / 2.450 kPa 2 h), Grup UNE 23500 (aturada manual!) i SCTiEF (UNE 23585).',
      'Cap. 5-7: Prevenció operativa CER (Catàleg d’elements de risc: EGA ≥50 m, túnels ≥400 m, residencial públic >20 places, càmpings <500 m forestal/inundable, hospitalització 24 h), FOER (6 fases i codi PARC-ESTAB-00001), Cap. 6 Divulgació i Classe L (ISO, bateries ió liti sense liti metàl·lic).'
    ],
    traps: [
      'Normativa actualitzada a la V.2: el RSCIEI és el NOU Reial Decret 164/2025 (en vigor 10/05/2025, substitueix el RD 2267/2004) i el Reglament UE de productes de construcció és el (UE) 2024/3110 (en vigor 7/01/2025)!',
      'Parany SP-120: 1.000 L/min a DOS hidrants funcionant simultàniament durant 2 hores = reserva mínima de 240 m³ (1.000 × 2 × 120 = 240.000 L), >100 kPa (1 bar) i a <100 m de la façana accessible!',
      'Parany SP-133: NO tracta la ventilació d’escales, sinó que a la planta de sortides obliga a compartimentar en sectors d’incendi diferents les escales protegides/especialment protegides ascendents respecte de les descendents!',
      'Parany UNE 23500: Les bombes principals d’abastament contra incendis tenen arrencada automàtica però ATURADA EXCLUSIVAMENT MANUAL!'
    ]
  },
  pages: [
    {
      pageNumber: 1,
      shortLabel: 'Pàg. 1 · Cap. 1 Normativa i ITCs',
      title: '1. Les 6 Exigències Bàsiques (SI 1–SI 6), Marc Normatiu (RD 164/2025) i ITCs',
      subtitle: 'Llei 3/2010, CTE DB-SI, Nou RSCIEI RD 164/2025, RIPCI RD 513/2017 i ITCs del manual (SP-113, SP-120, SP-133).',
      blocks: [
        {
          type: 'text',
          heading: '1.1–1.2. Les 6 Exigències Bàsiques i Protecció Passiva vs. Activa',
          paragraphs: [
            "Les 6 exigències bàsiques de seguretat en cas d'incendi en els edificis (1.1) són: Propagació interior, Propagació exterior, Evacuació dels ocupants, Instal·lacions de protecció contra incendis, Intervenció de bombers i Resistència al foc de l'estructura.",
            "No confondre! Protecció Passiva vs. Protecció Activa (1.2): La Protecció Passiva agrupa les mesures que l'edifici ofereix pel seu disseny i materials sense necessitat d'interacció (sectorització, escales protegides i especialment protegides, protecció estructural, segellat de penetracions, reacció al foc). La Protecció Activa inclou els sistemes que detecten, transmeten l'alarma o extingeixen l'incendi (detecció automàtica, polsadors, extintors, BIE, ruixadors, hidrants, SCTiEF)."
          ]
        },
        {
          type: 'table',
          title: '1.4. Marc Normatiu Vigent, DT-12 i ITCs citades a MAN.SP.000 V.2',
          subtitle: 'Lleis, Reials Decrets i Instruccions Tècniques Complementàries (SP) del manual',
          headers: ['Norma / ITC', 'Títol i Àmbit d’Aplicació', 'Detall Clau de la Versió 2 del Manual'],
          rows: [
            ['Llei 3/2010', 'Llei de prevenció i seguretat en matèria d’incendis en establiments, activitats, infraestructures i edificis', 'Determina actes, procediments, òrgans competents, règim sancionador i habilita Instruccions, Reglaments i Guies Tècniques.'],
            ['CTE DB-SI (RD 314/2006)', 'Codi Tècnic de l’Edificació — DB SI (i part del DB SUA)', 'Usos administratiu, aparcament, comercial, docent, hospitalari, pública concurrència, residencial públic i residencial habitatge. Deroga l’NBE-CPI.'],
            ['NOU RSCIEI (RD 164/2025)', 'Reglament de Seguretat Contra Incendis en Establiments Industrials', 'En vigor el 10/05/2025. Substitueix el RD 2267/2004 (amb règim transitori per a obres en execució o llicències dins els 6 mesos posteriors).'],
            ['RIPCI (RD 513/2017)', 'Reglament d’Instal·lacions de Protecció Contra Incendis', 'Empreses instal·ladores/mantenidores, característiques (normes UNE) i manteniment mínim (certificat anual i etiqueta de data).'],
            ['DT-12 (TINSCI) i ITC SP-113', 'Accessibilitat i vials d’accés sense sortida (§2.1)', 'El document DT-12 de la Taula d’Interpretació (TINSCI) i la ITC SP-113 (DGPEIS) concreten les condicions d’accessibilitat i els vials sense sortida.'],
            ['ITC SP-120', 'Hidrants per a l’ompliment de camions de bombers (§4.2.2)', '1.000 L/min a DOS hidrants funcionant simultàniament durant 2 h (reserva 240 m³), >100 kPa (1 bar), façana <100 m.'],
            ['ITC SP-133', 'Compartimentació d’escales a la planta de sortides (§7)', 'A la planta de sortides, les escales protegides/esp. protegides d’evacuació ascendent han d’estar compartimentades en sectors diferents de les descendents.']
          ],
          footnote: 'Memoritza: Llei 3/2010 | Nou RSCIEI RD 164/2025 | RIPCI RD 513/2017 | DT-12 (TINSCI) | ITC SP-113 (vials sense sortida) | SP-120 (hidrants) | SP-133 (compartimentació escales).'
        }
      ]
    },
    {
      pageNumber: 2,
      shortLabel: 'Pàg. 2 · Cap. 2 Accessibilitat',
      title: '2. Accessibilitat per a Bombers (SI 5): Vial d’Aproximació, Espai de Maniobra i Escales',
      subtitle: 'Vies d’intervenció, espais de maniobra (>9 m / >1.000 m²), façana accessible (15% RSCIEI) i escales protegides.',
      blocks: [
        {
          type: 'text',
          heading: '2.1. Condicions d’Accés per l’Exterior (CTE DB-SI 5, RSCIEI, DT-12 i ITC SP-113)',
          paragraphs: [
            "El DB SI (secció SI 5) i el RSCIEI (secció 4 de l'annex II), juntament amb el document DT-12 (TINSCI) i la ITC SP-113 (vials sense sortida), regulen els vials d'aproximació, els espais de maniobra, les façanes accessibles i les obertures d'accés.",
            "• Vies o carrers d'intervenció (2.1.1): vies públiques des del parc fins a la zona d'emplaçament. Regulades quant a amplada, alçada, radi de gir, pendent màxim i capacitat portant. Obstacles habituals: claus de pilones no normalitzades, vehicles mal estacionats, contenidors, bastides o talls per festes.",
            "• Espais de maniobra (2.1.2): concebuts especialment per a l'emplaçament d'autoescales. Es regulen en edificis de més de 9 m d'alçada d'evacuació (≈ PB + 3 pisos) o en establiments industrials si superen els 1.000 m² en planta (dimensions mínimes, separació màxima a façana, distàncies a accessos a peu, pendent màxim i resistència al punxonament). En edificis de menys alçada només es regulen distàncies màximes als accessos a peu i ample mínim de pas."
          ]
        },
        {
          type: 'table',
          title: '2.1.3. Façanes Accessibles i Emplaçament Pràctic dels Vehicles',
          subtitle: 'Condicions recollides a la Secció 2.1 de MAN.SP.000 V.2',
          headers: ['Concepte (Secció)', 'Contingut Oficial del Manual MAN.SP.000 V.2', 'Observació Operativa'],
          rows: [
            ['2.1.3. Façana Accessible (Establiments Industrials)', 'Amb caràcter general, mínim el 15% del perímetre de la planta de l’edifici (sens perjudici de reduccions o increments justificats del RSCIEI).', 'Disposa d’obertures (portals i finestres) per permetre l’accés dels bombers des de l’exterior a cada planta o forjat ocupat.'],
            ['2.1.2. Emplaçament pràctic de vehicles', '1) Emplaçament segur, lluny de possibles col·lapses.\n2) No impedir el pas o emplaçament d’altres vehicles.\n3) Preveure espai per a vehicles d’intervenció en alçada.', 'Vigilar elements que dificulten desplegar l’autoescala: cablejat inadequat i branques d’arbrat públic.']
          ],
          footnote: 'En edificis de >9 m d’alçada d’evacuació o establiments industrials de >1.000 m², la normativa regula les dimensions, pendent, punxonament i separació màxima de l’espai de maniobra (consulteu el text vigent del CTE DB-SI 5 / RSCIEI Annex II).'
        },
        {
          type: 'table',
          title: '2.2. Aproximació per l’Interior: Vies de Penetració Protegides (Escales Protegides)',
          subtitle: 'Les 5 característiques oficials d’una via protegida segons MAN.SP.000 §2.2 i §7 (SP-133)',
          headers: ['Paràmetre d’Escala Protegida', 'Valor Reglamentari (MAN.SP.000 §2.2 / §7)', 'Funció Operativa per a Bombers'],
          rows: [
            ['Recorregut a la planta de sortida de l’edifici', '≤ 15 metres des de la porta de sortida del recinte de l’escala protegida (o desembarcament) fins a una sortida de l’edifici', 'Excepte si el recorregut es fa per un sector de risc mínim, cas en què s’aplica el límit d’aquell sector.'],
            ['Ús i càrrega de foc del recinte', 'Únicament circulació de persones (càrrega de foc molt baixa)', 'Evita incendis dins la pròpia via de penetració i evacuació.'],
            ['Resistència al foc i accessos', 'Elements constructius EI-120 i portes resistents al foc', 'Sempre donen accés a zones de circulació general de l’edifici a cada planta. L’escala especialment protegida afegeix vestíbul d’independència a cada accés.'],
            ['Protecció contra el fum', 'Ventilació natural (finestres practicables ≥ 1 m² per planta), ventilació forçada (conductes entrada/sortida aire fresc) o sistema de pressió diferencial', 'Facilita l’ús de l’escala i la preparació dels bombers abans d’accedir a la planta afectada.'],
            ['ITC SP-133 (planta de sortides)', 'Compartimentació en sectors d’incendi diferents entre escales ascendents i descendents', 'A la planta de sortides, les escales protegides/esp. protegides d’evacuació ascendent han d’estar en sectors diferents de les compartimentades, protegides i esp. protegides descendents.']
          ],
          footnote: 'Una altra via vàlida, però amb menor grau de seguretat, és l’accés a través d’un sector d’incendi diferenciat.'
        }
      ]
    },
    {
      pageNumber: 3,
      shortLabel: 'Pàg. 3 · Cap. 3 Euroclasses i REI',
      title: '3. Límits a l’Extensió: Reacció al Foc (Euroclasses), Resistència (R-E-I) i Sectorització',
      subtitle: 'Euroclasses A1-F (s1-s3, d0-d2), Reglament (UE) 2024/3110, mitgera EI 120 i franges d’1 m (EI t/2).',
      blocks: [
        {
          type: 'text',
          heading: 'No confondre! Reacció al Foc (Euroclasses) vs. Resistència al Foc (R-E-I)',
          paragraphs: [
            "• Reacció al Foc (Euroclasses A1–F + fum s1–s3 + gotes d0–d2): resposta del material mesurada segons la contribució que realitza al desenvolupament del foc mitjançant la seva pròpia combustió. En general, als sostres i parets de zones ocupables del CTE se'ls exigeix una classificació C-s2,d0.",
            "• Resistència al Foc (R-E-I + minuts): capacitat d'un element constructiu per mantenir durant un període de temps determinat la funció portant (R), la integritat (E) i/o l'aïllament tèrmic (I)."
          ]
        },
        {
          type: 'table',
          title: '3.1.1. Euroclasses de Reacció al Foc vs. 3.1.2. Resistència al Foc (R-E-I)',
          subtitle: 'RD 842/2013 i Reglament Europeu de Productes de Construcció (UE) 2024/3110 (en vigor 7/01/2025)',
          headers: ['Concepte', 'Classificació i Simbologia Oficial', 'Significat Exacte al Manual MAN.SP.000 V.2'],
          rows: [
            ['Reacció al Foc (Contribució del material)', '7 Classes principals: A1, A2, B, C, D, E, F', '• A1 = Equivalent a no combustible (sense contribució en grau màxim).\n• A2 = Equivalent a no combustible (sense contribució en grau menor).\n• B = Combustible, contribució molt limitada | C = Limitada | D = Mitjana | E = Alta | F = Comportament no determinat o no classificat.'],
            ['Opacitat dels fums (s = smoke)', 's1, s2, s3', '• s1 = Velocitat i quantitat d’emissió de fum baixes.\n• s2 = Mitjanes.\n• s3 = Elevades (ni s1 ni s2).'],
            ['Caiguda de gotes o partícules inflamades (d = drop)', 'd0, d1, d2', '• d0 = Sense caiguda de gotes i partícules inflamades en 600 s.\n• d1 = Sense caiguda de gotes i partícules inflamades durant més de 10 s.\n• d2 = No classificat (ni d0 ni d1).\nEx.: CTE exigeix en general C-s2,d0 a sostres i parets ocupables.'],
            ['Resistència al Foc: R (Capacitat portant)', 'R + minuts', 'Capacitat de mantenir les accions resistents (pilars, jàsseres, bigues, encavallades).'],
            ['Resistència al Foc: E (Integritat)', 'E + minuts (ex. portes d’ascensors: E-t)', 'Impedeix el pas de flames i gasos calents o l’aparició de flames a la cara no exposada.'],
            ['Resistència al Foc: I (Aïllament tèrmic)', 'I + minuts (EI-t / REI-t / EI2-t-C5)', 'Capacitat de limitar l’increment de temperatura a la cara no exposada per sota d’un valor determinat. Parets no portants = EI-t; forjats/parets portants = REI-t; portes entre sectors = EI2-t-C5 (amb tancament automàtic).']
          ],
          footnote: 'El Reglament (UE) 2024/3110 va entrar en vigor el 7/01/2025 i substitueix progressivament el Reglament (UE) 305/2011 segons el règim transitori.'
        },
        {
          type: 'table',
          title: '3.2–3.3. Propagació Interior i Propagació Exterior (Mitgera EI 120 i Franja d’1 m)',
          subtitle: 'Valors normatius recollits al Capítol 3 de MAN.SP.000 V.2',
          headers: ['Element Sectoritzador', 'Exigència Oficial (MAN.SP.000 V.2)', 'Detall Tècnic'],
          rows: [
            ['3.2. Sector d’incendi i passos ocults', 'Compartimentació contínua en patinets, falsos sostres, terres elevats i passos d’instal·lacions (excepte petita secció).', 'Limita propagació a edificis veïns, dóna temps d’evacuació i facilita l’extinció abans que el foc sigui generalitzat.'],
            ['3.3. Paret Mitgera (CTE / RSCIEI)', 'En l’àmbit del CTE: mínim EI 120. En establiments industrials: segons configuració i risc intrínsec (Annex II RSCIEI).', 'Limita la propagació entre edificis, sectors o establiments veïns.'],
            ['3.3. Façana i trobada forjat-façana (RSCIEI)', 'Angle de 180°: separació horitzontal ≥ 1 m entre zones que no arriben a EI t/2.\nTrobada forjat-façana: franja vertical ≥ 1 m amb EI t/2.', 'EI t és la resistència exigida a l’element de sectorització / forjat.'],
            ['3.3. Coberta i mur tallafocs', 'Franja de separació EI o prolongació de la paret mitgera per sobre de la coberta (mur tallafocs) o franja longitudinal sota coberta resistent al foc.', 'Dimensions i resistència depenen de la normativa aplicable i de la solució constructiva adoptada.']
          ],
          footnote: 'Memoritza: Paret mitgera CTE = EI 120 | RSCIEI façana 180° / trobada forjat-façana = franja ≥ 1 m amb resistència EI t/2.'
        },
        {
          type: 'visualGuide',
          code: 'MAN.SP.000 · §3.3',
          title: 'Propagació Exterior per Façana (180°) i Trobada Forjat–Façana',
          imageSrc: '/manual-figures/t23_propagacio_facana.jpg',
          imageAlt: 'Esquemes CTE DB SI de propagació exterior per façana a 180 graus i trobada forjat-façana',
          sourceLabel: 'Imatge oficial: MAN.SP.000 v.2 (pàg. 14) — Prevenció d’Incendis (CTE DB SI)',
          metrics: [
            { value: 'd ≥ 0,50 m', label: 'CTE façana 180° (EI < 60)' },
            { value: '≥ 1 m', label: 'RSCIEI franja façana / forjat' },
            { value: 'EI t/2', label: 'Resistència mínima franja' }
          ],
          example: 'Si dues obertures no resistents al foc (EI < 60) queden en una mateixa façana a 180°, el CTE exigeix una separació horitzontal mínima de 0,50 m; en edificis industrials (RSCIEI) puja a 1 m amb EI t/2.',
          keyPoint: 'Memoritza el contrast CTE (d ≥ 0,50 m) vs RSCIEI (≥ 1 m amb EI t/2), tant en horitzontal (180°) com en vertical (trobada forjat–façana)!'
        }
      ]
    },
    {
      pageNumber: 4,
      shortLabel: 'Pàg. 4 · Cap. 4 Hidrants i Col. Seca',
      title: '4. Recursos PCI: SCTiEF, Hidrants (SP-120 i Industrials), Columna Seca i Abastament',
      subtitle: 'Hidrants públics SP-120 (2×1.000 L/min × 2 h = 240 m³), industrials (5 bar), Columna seca i UNE 23500.',
      blocks: [
        {
          type: 'text',
          heading: '4.1. Sistemes de Ventilació de Fums (SCTiEF) i Ventilació en Aparcaments',
          paragraphs: [
            "Un Sistema de Control de Temperatura i Evacuació de Fums (SCTiEF, norma de referència UNE 23585) té dos objectius principals: 1) mantenir una capa inferior lliure de fums per a evacuació i intervenció, i 2) controlar la temperatura dels fums per limitar l'acció tèrmica sobre l'estructura (especialment coberta) i dificultar la ignició generalitzada.",
            "Pot ser de ventilació natural (forces de flotació, barreres de fum, obertures a coberta i aportació baixa) o ventilació forçada (ventiladors d'extracció i aportació). En els aparcaments, la ventilació prevista permet fer un escombrat dels fums, sense arribar a complir tots els objectius d'un SCTiEF."
          ]
        },
        {
          type: 'table',
          title: '4.2. Especificacions Tècniques Oficials de les Instal·lacions PCI (MAN.SP.000 V.2)',
          subtitle: 'Totes les xifres del Capítol 4 — El bloc més preguntat de tot el tema!',
          headers: ['Instal·lació PCI (Secció)', 'Valors Numèrics Oficials', 'Norma i Operativa de Bombers'],
          rows: [
            ['4.2.1. Tipus d’hidrants', 'Columna humida, columna seca (risc de gelades) i d’arqueta.', 'Cal distingir entre hidrants per omplir camions (via pública) i hidrants d’impulsió directa (industrials).'],
            ['4.2.2. Hidrant Públic Municipal (ITC SP-120)', '• Qualsevol punt de façana accessible a < 100 m d’un hidrant.\n• Habitualment 100 mm: 2 boques de 70 mm + 1 de 100 mm.\n• 1.000 L/min a DOS hidrants funcionant simultàniament durant 2 hores.\n• Pressió > 100 kPa (1 bar) | Reserva pròpia mínima: 240 m³.', 'Hidrants de columna o soterrats connectats a la xarxa pública per a l’ompliment de vehicles de bombers.'],
            ['4.2.3. Hidrant d’Establiment Industrial (RSCIEI)', '• Radi de cobertura: 40 m | Separació perpendicular a façana: 5 a 15 m.\n• Cabal: 1.500–3.000 L/min durant 60–90 min.\n• Pressió mínima: 500 kPa (~5 bar).', 'Identificats com a impulsió directa. Compte: fer entrar aigua d’aquests hidrants a la bomba a 8–12 bar podria malmetre-la!'],
            ['4.2.4. Columna Seca (RIPCI / RSCIEI)', '• Presa façana: siamesa 2×70 mm + vàlvula purga 25 mm | Acer galvanitzat Ø 80 mm.\n• Sortides siameses 2×45 mm a 90 cm del terra; vàlvules de bola amb palanca.\n• Recorregut màxim d’evacuació fins a la columna: < 60 m.\n• Vàlvula de seccionament cada 4 plantes (per sobre de la sortida).\n• Prova estanqueïtat: 2 h a 1.470 kPa (≤ 30 m) o 2.450 kPa (> 30 m).', 'TRAMPA! RSCIEI (industrial) i descendents: boques a TOTES les plantes | CTE ascendents (no industrials): plantes parelles fins a la 8a i totes des de la 8a.\nObligatòria: industrial (RSCIEI) ≥ 15 m; residencial/adm./docent/comercial/PC > 24 m; hospitalari > 15 m; aparcament > 3 sota rasant o > 4 sobre rasant (sortides a totes).'],
            ['4.2.4. Prova de pressió Columna Seca', 'Durada: 2 hores (estanqueïtat i resistència mecànica).\n• Fins a 30 m: mínim 1.470 kPa (15 kg/cm²).\n• Per sobre de 30 m: mínim 2.450 kPa (25 kg/cm²).', 'S’efectua abans de la posada en servei sense que apareguin fuites a cap punt.'],
            ['4.2.5. Abastament PCI (UNE 23500 / EN 12845)', 'Bomba jockey (manteniment de pressió) + sistema de bombeig principal únic o doble (en doble, només un pot ser elèctric; l’altre dièsel o elèctric d’altra companyia).', 'DADA CRÍTICA UNE 23500: L’aturada del sistema de bombeig principal ha de ser efectuada SEMPRE DE FORMA MANUAL.'],
            ['4.2.6. Extinció automàtica', 'Aigua (ruixadors canonada mullada / seca / acció prèvia), agents gasosos (normalment 2 zones creuades + retard + rètol; atmosfera asfixiant) i pols; cuines (sals de potassi que saponifiquen greixos).', 'Els ruixadors combinen detecció i extinció mitjançant un fusible (ampolla o termofusible).'],
            ['4.2.7. Extintors (CTE DB-SI + RIPCI RD 513/2017 · ref. complementària)', '• Portàtil: ≤ 20 kg | Mòbil (amb rodes): > 20 kg.\n• Eficàcia mínima estàndard: 21A-113B (pols ABC 6 kg).\n• Ubicació: recorregut màx. ≤ 15 m des d’origen d’evacuació; part superior entre 80 i 120 cm del terra.\n• Manteniment: revisió trimestral, revisió anual (UNE 23210), prova hidrostàtica/retimbratge cada 5 anys (màx. 3 cops: 5, 10 i 15 anys) i VIDA ÚTIL MÀXIMA 20 ANYS.', 'Fora de detall literal de MAN.SP.000, però molt preguntat a examen (ex. 81/24)! A partir dels 20 anys es retira obligatòriament.']
          ],
          footnote: 'Compara: Públic SP-120 = 1.000 L/min a 2 hidrants × 2 h = 240 m³, >1 bar, <100 m | Industrial RSCIEI = 1.500–3.000 L/min a 5 bar (60–90 min), radi 40 m, 5–15 m de façana | Columna seca RSCIEI = TOTES les plantes + 2 h a 2.450 kPa si > 30 m (1.470 kPa si ≤ 30 m)!'
        }
      ]
    },
    {
      pageNumber: 5,
      shortLabel: 'Pàg. 5 · Cap. 5-7 CER, FOER i Classe L',
      title: '5–7. Prevenció Operativa: CER, FOER (6 Fases), Divulgació i Glossari (Classe L)',
      subtitle: 'Catàleg d’elements de risc (CER), codi BAD-HOS-00001, Cap. 6 i focs de classe L (ISO).',
      blocks: [
        {
          type: 'table',
          title: '5.1. Llindars Oficials del Catàleg d’Elements de Risc (CER) (MAN.SP.000 V.2)',
          subtitle: 'Infraestructures, edificis i establiments complexos que requereixen visita i fitxa operativa FOER',
          headers: ['Tipologia d’Element de Risc (CER)', 'Llindar / Criteri Oficial al Manual §5.1', 'Notes del Manual'],
          rows: [
            ['1. EGA 50 (Edificis de Gran Alçada)', 'Alçada d’evacuació ≥ 50 metres (qualsevol ús)', 'Es considera qualsevol edifici independentment de l’ús.'],
            ['2. Túnels de carretera i ferroviaris', 'Longitud ≥ 400 metres', 'Tant viaris com ferroviaris.'],
            ['3. Establiments d’ús residencial públic', 'Nombre de places > 20', 'Hotels, hostals, etc. amb més de 20 places.'],
            ['4. Càmpings', 'A < 500 metres de terreny forestal i/o en zona inundable', 'Amb dificultats d’intervenció en cas de forts aiguats.'],
            ['5. Hospitalització de 24 hores', 'Ús hospitalari (24 h) i condicions especials d’evacuació (geriàtrics, residències de dia, salut mental, sanatoris 24 h amb dificultats)', 'Els usuaris passen la nit a l’establiment. També escoles bressol amb dificultats o emplaçament de risc.'],
            ['6. Altres establiments del CER', 'Urbanitzacions que limiten amb massa forestal; indústries Seveso; explosius (RD 130/2017); estacions tren/metro sota rasant; ús docent; grans centres comercials; industrials, ports, aeroports, espectacles, recreatius, aparcaments i zones/nuclis antics amb dificultat d’intervenció.', 'Proposta de la unitat territorial de la regió quan hi ha especial dificultat d’intervenció.']
          ],
          footnote: 'Memoritza els 5 llindars clau del CER: EGA ≥ 50 m | Túnels ≥ 400 m | Residencial públic > 20 places | Càmpings < 500 m forestal/inundable | Hospitalització 24 h.'
        },
        {
          type: 'text',
          heading: '5.2–7. Fitxes FOER (6 Fases), Cap. 6 Divulgació i Classe L (Bateries d’ió liti)',
          paragraphs: [
            "Les Fitxes Operatives d'Elements de Risc (FOER) s'identifiquen amb el codi [Codi PARC (3 o 4 lletres)]-[Codi ESTABLIMENT (3 lletres)]-[Núm. ELEMENT GIS (5 números)] (ex. BAD-HOS-00001 = centre d'ús hospitalari en l'àmbit d'actuació del parc de Badalona, element GIS 00001). La informació escrita es distribueix en 18 camps agrupats en 4 blocs (Dades generals, Dades CI, Riscos principals, Dades intervenció).",
            "El cicle de la FOER té 6 fases (§5.2.1): 1) Preparació de la visita → 2) Visita a l'establiment → 3) Elaboració i introducció de dades al SIG → 4) Validació → 5) Distribució (suport digital i paper) → 6) Manteniment.",
            "Cap. 6 Divulgació de la seguretat en cas d'incendi: dues línies d'actuació (preventiva i autoprotecció a la llar), amb vídeos, consells estacionals, xerrades i visites escolars als parcs.",
            "Cap. 7 Glossari — Classes de foc: UNE-EN 2 manté les classes A, B, C, D i F (la classe E no existeix com a classe específica). Els focs de CLASSE L corresponen a cel·les i bateries d'ió liti que NO contenen liti metàl·lic (incorporada a la classificació internacional ISO). Si hi intervé liti metàl·lic es continua classificant com a classe D."
          ]
        },
        {
          type: 'mnemonic',
          variant: 'mnemonic',
          title: 'Regla Mnemotècnica · Codi FOER i Les 6 Fases d’Elaboració',
          acronym: 'CODI FOER: [PARC 3-4 lletres] - [ESTABLIMENT 3 lletres] - [NÚM. GIS 5 dígits]   (Ex: BAD-HOS-00001)',
          trick:
            "• 6 Fases FOER: 1. Preparació visita → 2. Visita → 3. Elaboració i introducció SIG → 4. Validació → 5. Distribució (digital i paper) → 6. Manteniment.\n• Classe L (ISO): Bateries ió liti sense liti metàl·lic (UNE-EN 2 segueix sent A-B-C-D-F; liti metàl·lic = Classe D).",
          example: 'BAD-HOS-00001 correspon a un Hospital (HOS) dins l’àmbit del PARC de Badalona (BAD), no del municipi genèric.'
        }
      ]
    },
    {
      pageNumber: 6,
      isSummary: true,
      shortLabel: 'Pàg. 6 · 📌 Resum 1/2 (Xifres)',
      title: 'Resum Final (1/2): Taula Mestra de Xifres, Cotes i Pressions (MAN.SP.000 V.2)',
      subtitle: 'Totes les mesures oficials de MAN.SP.000 V.2 reunides per memoritzar.',
      blocks: [
        {
          type: 'table',
          title: 'Síntesi Numèrica Imprescindible d’Examen — Tema 23 (Prevenció d’Incendis V.2)',
          subtitle: 'Les 15 dades oficials del manual MAN.SP.000 que més es pregunten a l’oposició',
          headers: ['Concepte / Instal·lació', 'Valor Exacte (MAN.SP.000 V.2)', 'Detall Normatiu Clau'],
          rows: [
            ['1. Nou RSCIEI i Reglament UE Productes', 'RD 164/2025 (vigor 10/05/2025) | (UE) 2024/3110 (vigor 7/01/2025)', 'Llei 3/2010 | CTE RD 314/2006 | RIPCI RD 513/2017'],
            ['2. Espai de maniobra (§2.1.2)', 'Alçada evacuació > 9 m o indústria > 1.000 m² en planta', 'També DT-12 (TINSCI) i ITC SP-113 (vials sense sortida)'],
            ['3. Façana accessible industrial (§2.1.3)', '≥ 15% del perímetre de la planta de l’edifici', 'Sens perjudici de reduccions/increments del RSCIEI'],
            ['4. Escala protegida (§2.2 / §7)', 'Planta de sortida ≤ 15 m fins a sortida edifici | EI-120 | ≥ 1 m²/planta', 'SP-133: compartimentar escales ascendents vs. descendents'],
            ['5. Euroclasses de reacció al foc (§3.1.1)', 'A1, A2, B, C, D, E, F + fum (s1-s3) + gotes (d0=600 s, d1=>10 s, d2)', 'CTE exigeix en general C-s2,d0 a sostres i parets ocupables'],
            ['6. Resistència al foc (§3.1.2)', 'R (Portant), E (Integritat), I (Aïllament tèrmic)', 'EI-t (envà), REI-t (forjat/portant), EI2-t-C5 (porta), E-t (ascensor)'],
            ['7. Paret mitgera i franja exterior (§3.3)', 'Mitgera CTE = EI 120 | Franja RSCIEI (180° / forjat-façana) = ≥ 1 m EI t/2', 'En coberta: mur tallafocs o franja longitudinal sota coberta'],
            ['8. Hidrant públic SP-120 (§4.2.2)', '1.000 L/min a DOS hidrants simultanis × 2 h = 240 m³ | >100 kPa (1 bar)', 'Façana <100 m | 100 mm: 2×70 mm + 1×100 mm'],
            ['9. Hidrant industrial RSCIEI (§4.2.3)', '1.500–3.000 L/min a ≥ 500 kPa (5 bar), 60–90 min', 'Radi cobertura 40 m | Separació façana: 5 a 15 m'],
            ['10. Columna seca: geometria (§4.2.4)', 'Ø 80 mm | Entrada 2×70 + purga 25 mm | Sortides 2×45 a 90 cm', 'Recorregut <60 m | Clau bola seccionament cada 4 plantes'],
            ['11. Columna seca: obligatorietat (§4.2.4)', 'RSCIEI ≥15 m | Hospital >15 m | Resta >24 m | Pàrquing >3 sota / >4 sobre', 'Ascendents: parells fins 8a i totes des de 8a | Descendents i RSCIEI: totes'],
            ['12. Prova de pressió Columna seca (§4.2.4)', 'Fins a 30 m: 1.470 kPa (15 kg/cm²) | >30 m: 2.450 kPa (25 kg/cm²)', 'Durada de la prova d’estanqueïtat: 2 hores'],
            ['13. Abastament PCI (UNE 23500, §4.2.5)', 'Arrencada automàtica i ATURADA SEMPRE MANUAL', 'Bomba jockey manté pressió; doble bombeig: mín. 1 no depèn mateixa xarxa elèctrica'],
            ['14. Llindars CER (§5.1)', 'EGA ≥ 50 m | Túnels ≥ 400 m | Res. públic > 20 places | Càmping < 500 m', 'Hospitalització 24 h; catàleg d’elements de risc'],
            ['15. FOER (§5.2) i Classe L (§7)', 'BAD-HOS-00001 (PARC-ESTAB-GIS) en 6 fases | 18 camps (4 blocs)', 'Classe L (ISO): bateries ió liti sense liti metàl·lic (liti metàl·lic = D)']
          ],
          footnote: 'Pàgina 1 de 2 del Resum Executiu del Tema 23 (MAN.SP.000 V.2).'
        }
      ]
    },
    {
      pageNumber: 7,
      isSummary: true,
      shortLabel: 'Pàg. 7 · 📌 Resum 2/2 (Punts Clau)',
      title: 'Resum Final (2/2): Claus Conceptuals i Paranys del Tribunal (MAN.SP.000 V.2)',
      subtitle: 'Les 5 comparatives essencials per resoldre qualsevol pregunta trampa de Prevenció.',
      blocks: [
        {
          type: 'mnemonic',
          variant: 'mnemonic',
          title: 'Els 5 Paranys del Tribunal al Tema 23 (Prevenció d’Incendis)',
          acronym: 'SP-120 (2×1.000×2h) | SP-133 (Sectorització) | COL. SECA (1.470/2.450) | UNE 23500 (Manual) | CLASSE L',
          trick:
            "• SP-120: 1.000 L/min a DOS hidrants simultanis durant 2 h = 240 m³ (>100 kPa / 1 bar, <100 m de façana, 100 mm amb 2×70 + 1×100 mm).\n• SP-133: A la planta de sortides, compartimentar escales ascendents vs. descendents en sectors diferents.\n• COLUMNA SECA: fins a 30 m → 1.470 kPa (15 kg/cm²); > 30 m → 2.450 kPa (25 kg/cm²) durant 2 h. Recorregut <60 m, purga 25 mm.\n• UNE 23500: Aturada del bombeig principal SEMPRE MANUAL.\n• CLASSE L (ISO): Bateries ió liti sense liti metàl·lic (UNE-EN 2 només A-B-C-D-F; liti metàl·lic = Classe D).",
          example: 'Si et pregunten per la prova de pressió d’una columna seca de 36 m d’alçada: > 30 m → 2.450 kPa (25 kg/cm²) durant 2 h!'
        }
      ]
    }
  ],
  quiz: [
    {
      id: 'q23-1',
      difficulty: 'Mitjà',
      question: "Segons la ITC SP-120 recollida a l'apartat 4.2.2 del manual MAN.SP.000, quines característiques ha de garantir un hidrant públic per a l'ompliment de camions de bombers?",
      options: [
        '500 L/min a 1 hidrant durant 1 hora a 2 bar (reserva de 60 m³), situat a < 200 m de façana.',
        '1.000 L/min a DOS hidrants funcionant simultàniament durant 2 hores (reserva pròpia mínima de 240 m³), pressió > 100 kPa (1 bar) i façana accessible a < 100 m.',
        '2.000 L/min durant 3 hores a 3 bar (reserva de 360 m³), habitualment de 80 mm amb 1 boca de 70 mm.',
        '1.500 L/min durant 1 hora a 5 bar (reserva de 180 m³), situat entre 5 i 15 m de la façana.'
      ],
      correctIndex: 1,
      explanation: 'Segons la SP-120 (§4.2.2): 1.000 L/min a dos hidrants simultanis durant 2 hores (2 × 1.000 × 120 min = 240.000 L = 240 m³), pressió > 100 kPa (1 bar), façana accessible a < 100 m i habitualment de 100 mm amb 2 boques de 70 mm i 1 de 100 mm.'
    },
    {
      id: 'q23-2',
      difficulty: 'Mitjà',
      question: "Quin Reial Decret aprova el nou Reglament de Seguretat Contra Incendis en els Establiments Industrials (RSCIEI) citat a la Versió 2 del manual MAN.SP.000?",
      options: [
        'RD 1942/1993',
        'RD 164/2025',
        'RD 314/2006',
        'RD 842/2013'
      ],
      correctIndex: 1,
      explanation: "La Versió 2 del manual MAN.SP.000 incorpora el nou RSCIEI aprovat pel Reial Decret 164/2025, de 4 de març (en vigor des del 10/05/2025, substituint el RD 2267/2004)."
    },
    {
      id: 'q23-3',
      difficulty: 'Mitjà',
      question: "En una instal·lació de Columna Seca (§4.2.4), com es distribueixen les boques de sortida i cada quantes plantes hi ha una vàlvula de seccionament?",
      options: [
        'Sortides a totes les plantes només en edificis residencials, amb vàlvula cada 2 plantes.',
        'En ascendents: plantes parelles fins a la 8a i totes a partir de la 8a; en descendents i establiments industrials (RSCIEI): totes les plantes; vàlvula de seccionament cada 4 plantes per sobre de la sortida.',
        'Sortides només a les plantes senars fins a la 10a, amb vàlvula de seccionament cada 3 plantes.',
        'Sortides cada 3 plantes fins a la 12a, amb una única vàlvula de seccionament a la façana.'
      ],
      correctIndex: 1,
      explanation: 'Segons §4.2.4 (RIPCI i RSCIEI vigent), les ascendents tenen sortides (2×45 mm a 90 cm) a les plantes parelles fins a la 8a i a totes a partir d’aquesta; les descendents i industrials RSCIEI tenen sortides a totes les plantes. Vàlvula de bola de seccionament cada 4 plantes per sobre de la sortida.'
    },
    {
      id: 'q23-4',
      difficulty: 'Difícil',
      question: "Segons l'apartat 2.1 del manual MAN.SP.000, a partir de quina alçada d'evacuació o superfície industrial es regulen les característiques dels espais de maniobra, i quins dos documents complementaris se citen expressament per a accessibilitat i vials sense sortida?",
      options: [
        'Edificis > 9 m d’alçada d’evacuació o establiments industrials > 1.000 m² en planta; documents DT-12 (TINSCI) i ITC SP-113 (vials sense sortida).',
        'Edificis > 24 m d’alçada o indústries > 3.000 m²; ITC SP-120 i SP-133.',
        'Edificis > 15 m d’alçada o aparcaments > 2.500 m²; Reglament RD 130/2017.',
        'Només edificis > 50 m (EGA); norma UNE 23585.'
      ],
      correctIndex: 0,
      explanation: "L'apartat 2.1.2 indica que les característiques dels espais de maniobra es regulen per a edificis de > 9 m d'alçada d'evacuació o establiments industrials de > 1.000 m² en planta, i §2.1 cita el document DT-12 (TINSCI) i la ITC SP-113 (vials d'accés sense sortida)."
    },
    {
      id: 'q23-5',
      difficulty: 'Fàcil',
      question: "Segons l'apartat 5.1 (Catàleg d'elements de risc, CER) del manual MAN.SP.000, quins són els llindars d'EGA, túnels, residencial públic i càmpings?",
      options: [
        'EGA ≥ 28 m | Túnel ≥ 200 m | Residencial públic > 50 places | Càmping < 100 m.',
        'EGA ≥ 50 m | Túnel ≥ 400 m | Residencial públic > 20 places | Càmping < 500 m de terreny forestal i/o zona inundable.',
        'EGA ≥ 30 m | Túnel ≥ 1.000 m | Residencial públic > 10 places | Càmping < 1.000 m.',
        'EGA ≥ 100 m | Túnel ≥ 500 m | Residencial públic > 100 places | Càmping < 200 m.'
      ],
      correctIndex: 1,
      explanation: "Els llindars del CER (Catàleg d'elements de risc) a §5.1 són: EGA ≥ 50 m, túnels de carretera/ferroviaris ≥ 400 m, residencial públic > 20 places, càmpings a < 500 m de terreny forestal i/o en zona inundable, i establiments hospitalaris amb hospitalització 24 h."
    },
    {
      id: 'q23-6',
      difficulty: 'Mitjà',
      question: "Quines són les 6 exigències bàsiques de seguretat en cas d'incendi en els edificis recollides a l'apartat 1.1 de MAN.SP.000?",
      options: [
        "Propagació interior, Propagació exterior, Evacuació dels ocupants, Instal·lacions de protecció contra incendis, Intervenció de bombers i Resistència al foc de l'estructura.",
        "Detecció automàtica, Alarma acústica, Extintors portàtils, Hidrants exteriors, Ruixadors automàtics i Columna seca.",
        "Risc baix, Risc mitjà, Risc alt, Ús industrial RSCIEI, Ús hospitalari i Aparcaments subterranis.",
        "Vials d'aproximació, Façana accessible, Escales protegides, Parets mitgeres, Control de fums SCTiEF i PAU."
      ],
      correctIndex: 0,
      explanation: "Les 6 exigències bàsiques (§1.1) són: Propagació interior, Propagació exterior, Evacuació dels ocupants, Instal·lacions PCI, Intervenció de bombers i Resistència al foc de l'estructura."
    },
    {
      id: 'q23-7',
      difficulty: 'Mitjà',
      question: "En la Versió 2 del manual MAN.SP.000, què són els focs de Classe L (§7) i què representa el codi FOER 'BAD-HOS-00001' (§5.2.2)?",
      options: [
        "Focs en líquids inflamables; BAD-HOS-00001 identifica un centre comercial del municipi de Badalona.",
        "Focs d'olis en cuines; BAD-HOS-00001 identifica la revisió d'una columna seca.",
        "Focs en cel·les i bateries d'ió liti sense liti metàl·lic (classificació ISO; UNE-EN 2 manté A-B-C-D-F i el liti metàl·lic és Classe D); BAD-HOS-00001 és [Codi PARC]-[Codi ESTABLIMENT]-[Núm. ELEMENT GIS] (parc de Badalona, hospital, 00001).",
        "Focs en gasos inflamables; BAD-HOS-00001 identifica una nau industrial d'alt risc."
      ],
      correctIndex: 2,
      explanation: "La Classe L (ISO) correspon a cel·les i bateries d'ió liti que no contenen liti metàl·lic (el liti metàl·lic segueix sent Classe D, i UNE-EN 2 manté A-B-C-D-F). El codi FOER segueix [Codi PARC (3-4 lletres)]-[Codi ESTABLIMENT (3 lletres)]-[Núm. ELEMENT GIS (5 dígits)]."
    },
    {
      id: 'q23-8',
      difficulty: 'Mitjà',
      question: "Segons l'apartat 2.1.3 i 2.2 del manual MAN.SP.000, quin percentatge mínim de façana accessible exigeix en general el RSCIEI i a què s'aplica el límit dels 15 metres en una escala protegida?",
      options: [
        "≥ 30% del perímetre; 15 m fins a la porta de qualsevol habitatge a cada planta.",
        "≥ 15% del perímetre de la planta de l'edifici; a la planta de sortida de l'edifici, màxim 15 m des de la porta de sortida de l'escala protegida (o desembarcament) fins a una sortida de l'edifici.",
        "≥ 50% del perímetre; 15 m fins a l'hidrant públic més proper.",
        "≥ 10% del perímetre; 15 m d'alçada total de l'escala protegida."
      ],
      correctIndex: 1,
      explanation: "En establiments industrials, la longitud de façana accessible ha de ser en general ≥ 15% del perímetre (§2.1.3). Els 15 m de l'escala protegida (§2.2) són a la planta de sortida de l'edifici, fins a una sortida de l'edifici (llevat que sigui un sector de risc mínim)."
    },
    {
      id: 'q23-9',
      difficulty: 'Mitjà',
      question: "En la classificació de reacció al foc (apartat 3.1.1 de MAN.SP.000), què signifiquen els subíndexs d0 i d1 de caiguda de gotes o partícules inflamades, i què estableix la ITC SP-133 (§7)?",
      options: [
        "d0 = sense gotes en 600 s, d1 = sense gotes durant més de 10 s | SP-133 obliga a compartimentar a la planta de sortides en sectors diferents les escales ascendents respecte de les descendents.",
        "d0 = gotes abundants, d1 = sense fum | SP-133 exigeix finestres d'1 m² per planta a les escales protegides.",
        "d0 = aïllament tèrmic 600 min, d1 = capacitat portant 10 min | SP-133 regula les cuines industrials.",
        "d0 = toxicitat baixa, d1 = toxicitat mitjana | SP-133 regula les plaques fotovoltaiques."
      ],
      correctIndex: 0,
      explanation: "Segons §3.1.1: d0 = sense caiguda de gotes i partícules inflamades en 600 s; d1 = sense caiguda de gotes i partícules inflamades durant més de 10 s. Segons §7, la ITC SP-133 obliga a compartimentar en sectors d'incendi diferents, a la planta de sortides, les escales protegides/esp. protegides ascendents respecte de les compartimentades/protegides/esp. protegides descendents."
    },
    {
      id: 'q23-10',
      difficulty: 'Mitjà',
      question: "Quins requisits d'ubicació, cabal i pressió ha de complir un hidrant d'impulsió directa en un establiment industrial segons el RSCIEI recollit a l'apartat 4.2.3 del manual?",
      options: [
        "Radi de cobertura de 40 m, separat perpendicularment entre 5 i 15 m de la façana, cabal de 1.500 a 3.000 L/min (60–90 min) i pressió mínima de 500 kPa (~5 bar).",
        "Radi de 100 m, enganxat a la façana (0–2 m), cabal de 500 L/min i pressió d'1 bar durant 60 min.",
        "Separat > 50 m de l'edifici, cabal de 1.000 L/min i pressió d'1 bar durant 2 hores.",
        "Sense límit de distància ni pressió mínima."
      ],
      correctIndex: 0,
      explanation: "Segons §4.2.3, l'hidrant propi industrial cobreix un radi de 40 m, se situa a 5–15 m perpendiculars de la façana, i garanteix 1.500–3.000 L/min durant 60–90 min a ≥ 500 kPa (~5 bar)."
    },
    {
      id: 'q23-11',
      difficulty: 'Difícil',
      question: "En un sistema d'abastament d'aigua PCI dissenyat segons la norma UNE 23500 (apartat 4.2.5 de MAN.SP.000), com ha de realitzar-se l'aturada del sistema de bombeig principal?",
      options: [
        "De forma automàtica quan la bomba jockey recupera la pressió nominal.",
        "Només es pot aturar de forma automàtica en exhaurir el dipòsit de reserva.",
        "L'aturada del sistema de bombeig principal ha de ser efectuada sempre de forma manual.",
        "Ni l'arrencada ni l'aturada poden ser automàtiques en cap bomba PCI."
      ],
      correctIndex: 2,
      explanation: "Segons §4.2.5 (UNE 23500), quan baixa la pressió per sota del mínim de manteniment arrenca la bomba principal, però l'aturada del sistema de bombeig principal ha de ser efectuada sempre de forma manual."
    },
    {
      id: 'q23-12',
      difficulty: 'Difícil',
      question: "Segons l'apartat 3.3 de MAN.SP.000, quina resistència al foc mínima exigeix el CTE a una paret mitgera i quines franges exigeix el RSCIEI en façanes a 180° i en trobades forjat-façana?",
      options: [
        "Mitgera CTE mínim EI 30; franges RSCIEI de 0,30 m amb EI 15.",
        "Mitgera CTE mínim EI 60; franges RSCIEI de 0,50 m amb EI 30.",
        "Mitgera CTE mínim R 90; franges de 2 m de grava sense resistència EI.",
        "Mitgera CTE mínim EI 120; en RSCIEI separació horitzontal ≥ 1 m (angle 180°) i franja vertical ≥ 1 m (trobada forjat-façana) amb resistència mínima EI t/2."
      ],
      correctIndex: 3,
      explanation: "Segons §3.3, en l'àmbit del CTE la mitgera ha de ser com a mínim EI 120. En el RSCIEI, quan les façanes formen 180° les zones que no arriben a EI t/2 han d'estar separades horitzontalment ≥ 1 m, i a la trobada forjat-façana cal una franja vertical ≥ 1 m amb EI t/2."
    },
    {
      id: 'q23-13',
      difficulty: 'Mitjà',
      question: "Quin és l'ordre exacte de les 6 fases del cicle de la FOER segons l'apartat 5.2.1 del manual MAN.SP.000?",
      options: [
        "1. Detecció → 2. Documentació → 3. Visita → 4. Redacció → 5. Simulacre → 6. Arxiu.",
        "1. Preparació de la visita → 2. Visita a l'establiment → 3. Elaboració i introducció de dades al SIG → 4. Validació → 5. Distribució (digital i paper) → 6. Manteniment.",
        "1. Visita → 2. Preparació → 3. Distribució → 4. Validació → 5. Introducció al SIG → 6. Revisió.",
        "1. Redacció → 2. Aprovació → 3. Implantació → 4. Manteniment → 5. Simulacres → 6. Validació."
      ],
      correctIndex: 1,
      explanation: "Segons §5.2.1, les 6 fases de la FOER són: 1. Preparació de la visita, 2. Visita a l'establiment, 3. Elaboració i introducció de dades al SIG, 4. Validació, 5. Distribució (suport digital i paper) i 6. Manteniment."
    },
    {
      id: 'q23-14',
      difficulty: 'Fàcil',
      question: "Segons el glossari (apartat 7) del manual MAN.SP.000, quina velocitat de propagació caracteritza una combustió simple, una deflagrant i una detonant?",
      options: [
        "Simple: < 1 m/s | Deflagrant: > 1 m/s | Detonant: > 340 m/s (velocitat del so).",
        "Simple: < 10 m/s | Deflagrant: > 50 m/s | Detonant: > 1.000 m/s.",
        "Simple: 0 m/s (sense calor) | Deflagrant: < 1 m/s | Detonant: > 1 m/s.",
        "Totes superen els 340 m/s."
      ],
      correctIndex: 0,
      explanation: "Segons el capítol 7 de MAN.SP.000: combustió simple < 1 m/s, combustió deflagrant > 1 m/s i combustió detonant > 340 m/s (velocitat del so)."
    },
    {
      id: 'q23-15',
      difficulty: 'Difícil',
      question: "Quines són les pressions mínimes i la durada de la prova d'estanqueïtat i resistència mecànica d'una columna seca abans de la posada en servei, i quin recorregut màxim i purga exigeix l'apartat 4.2.4?",
      options: [
        "Fins a 30 m: 1.470 kPa (15 kg/cm²) | Per sobre de 30 m: 2.450 kPa (25 kg/cm²) durant 2 hores; recorregut màxim < 60 m i vàlvula de purga de 25 mm.",
        "Sempre 1.000 kPa (10 bar) durant 30 minuts; recorregut màxim < 100 m i purga de 45 mm.",
        "Fins a 15 m: 500 kPa (5 bar) | Per sobre de 15 m: 1.500 kPa (15 bar) durant 1 hora; recorregut màxim < 40 m.",
        "Fins a 30 m: 2.450 kPa (25 kg/cm²) | Per sobre de 30 m: 1.470 kPa (15 kg/cm²) durant 4 hores; purga de 70 mm."
      ],
      correctIndex: 0,
      explanation: "Segons §4.2.4, la prova d'estanqueïtat i resistència mecànica dura 2 hores: fins a 30 m mínim 1.470 kPa (15 kg/cm²) i per sobre de 30 m mínim 2.450 kPa (25 kg/cm²). La presa a façana duu vàlvula de purga de 25 mm i el recorregut màxim d'evacuació fins a la columna ha de ser < 60 m."
    },
    {
      id: 'q23-16',
      difficulty: 'Mitjà',
      question: "Quina és la funció de la bomba auxiliar o bomba jockey en un grup de pressió contra incendis (§4.2.5)?",
      options: [
        "Subministrar tot el cabal nominal als ruixadors durant un incendi real; té arrencada manual i aturada automàtica.",
        "Mantenir automàticament la pressió de la instal·lació i compensar petites pèrdues que pugui tenir.",
        "Buidar el dipòsit d'aigua després d'un servei d'extinció; només funciona amb motor dièsel.",
        "Substituir la bomba principal quan falla el subministrament elèctric durant 60 minuts."
      ],
      correctIndex: 1,
      explanation: "Segons §4.2.5, la bomba auxiliar o jockey està destinada a mantenir automàticament la pressió de la instal·lació i compensar petites pèrdues que pugui tenir."
    },
    {
      id: 'q23-17',
      difficulty: 'Difícil',
      question: "Respecte a la classificació europea de reacció al foc dels materials de construcció (Euroclasses, §3.1.1 de MAN.SP.000), quina afirmació és INCORRECTA?",
      options: [
        "La classificació principal (A1, A2, B, C, D, E, F) avalua la contribució del material al desenvolupament del foc.",
        "Els subíndexs addicionals avaluen l'opacitat/producció de fums (s1, s2, s3) i la caiguda de gotes o partícules inflamades (d0, d1, d2).",
        "Les Euroclasses inclouen un paràmetre obligatori específic per quantificar la toxicitat química dels fums emesos (t1, t2, t3).",
        "En general, als sostres i parets de les zones ocupables afectades pel CTE se'ls exigeix una classificació C-s2,d0."
      ],
      correctIndex: 2,
      explanation: "Afirmació incorrecta: les Euroclasses descrites a §3.1.1 es descomponen únicament en classificació principal (A1–F), opacitat de fums (s1–s3) i caiguda de gotes o partícules inflamades (d0–d2), no pas toxicitat."
    },
    {
      id: 'q23-18',
      difficulty: 'Difícil',
      question: "Quina funció compleix la ventilació d'un aparcament durant un incendi segons l'apartat 4.1 de MAN.SP.000?",
      options: [
        "Crear una capa lliure de fums amb totes les prestacions exigides a un SCTiEF.",
        "Confinar els fums dins la planta incendiada mitjançant barreres resistents al foc.",
        "Garantir una pressurització permanent de totes les vies d'evacuació de l'aparcament.",
        "Realitzar un escombrat dels fums, sense arribar a complir els objectius d'un SCTiEF."
      ],
      correctIndex: 3,
      explanation: "L'apartat 4.1 indica literalment que en el cas dels aparcaments els sistemes de ventilació previstos permeten realitzar un escombrat dels fums, sense arribar a complir els objectius d'un SCTiEF."
    }
  ]
};
