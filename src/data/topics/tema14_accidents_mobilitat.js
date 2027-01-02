export const tema14AccidentsMobilitat = {
  id: 'tema-32',
  number: 32,
  code: 'MAN.SVVH.000',
  title: 'Intervenció bàsica en accidents de mobilitat viària',
  category: 'Manual Operatiu SGO — Excarceració, Estabilització i Biomecànica Viària',
  estimatedMinutes: 55,
  importance: {
    title: "Radar d'Examen — Tema 32 (MAN.SVVH.000 v.1): Accidents de Mobilitat Viària",
    frequency: 'Molt Alta (5-7 preguntes fixes sobre muntants A-B-C, atrapament Físic 1 vs 2, Biomecànica i 5a falca)',
    summary:
      "Manual de rescat en sinistres viaris i ferroviaris: anatomia del vehicle (muntants A-B-C-D, vidre laminat vs. temperat), 4 moviments, autobusos (ECE R66, 2,55/2,60 m, 55 places/18 t), camions (configuració d'eixos 4x2/6x2/8x4+, 24 V), ferrocarril (TAV >300 km/h, 1 o 2 bogis), Vehicle A vs. B, atrapament Mecànic vs. Físic 1 i 2, Biomecànica (Ec = ½·m·v², 5 mecanismes), estabilització en 3/4/5 punts (5a falca), La Catalana / La Tenda i AGO.",
    hotTopics: [
      'Cap. 1-2: Anatomia del turisme (Muntants A, B, C, D; vidre laminat al parabrisa vs. temperat a laterals/luneta), els 4 moviments d’inestabilitat (longitudinal, balanceig, capcineig, guinyada), seguretat primària/secundària/terciària (eCall), autobusos (4 m alt / 2,55 m ample [2,60 m casos especials] / 13,5-18,75 m llarg / 55 places i 18 t PMA i ECE R66), camions (configuració d’eixos 4x2, 6x2/6x4, 8x4+ i bateries 24 V) i ferrocarril (TAV >300 km/h, un o dos bogis i confirmació del Centre de Control Ferroviari).',
      'Cap. 3.2.3-3.2.5: Vehicle A (amb víctimes a l’interior) vs. Vehicle B (sense víctimes a l’interior) — §4.1: l’estabilització dels vehicles A serà preferent respecte a la dels B! Atrapament Mecànic vs. Físic 1 (per lesions mèdiques, sense bloqueig estructural) vs. Físic 2 (atrapat físicament per la ferralla!) i Alliberament Controlat vs. Immediat vs. d’Emergència (Rautek: aturada cardíaca presenciada o incendi no controlable).',
      'Cap. 3.2.6 (BIOMECÀNICA): Energia cinètica (Ec = ½ · m · v²), indicadors d’alta energia (>30 km/h sense cinturó/SRI o >45 km/h amb cinturó/SRI, desplaçament del vehicle >7 m, deformacions evidents, airbags, bolcada, precipitació >3 m, expulsió víctimes, TCE sever, fractures extremitats) i els 5 mecanismes (Flexió, Extensió, Tracció, Compressió [comminuta], Torsió [espiroide]) + PAI (Pla A i Pla B).',
      'Cap. 4-5: Estabilització manual (només víctima inconscient, mínim 4 bombers als ponts de roda), primària 3/4/5 punts (5a falca als baixos de darrere evitant para-xocs, recomanable per a cotxes A amb extracció posterior), abordatge (4.2: llauna de sardines 4.2.4.b, desmunt lateral sostre 4.2.4.c), excarceració (4.3, físic 2), complementàries (4.4: la catalana, la tenda) i AGO (Àrea General d’Operacions: zona calenta/tèbia/freda + 3 àrees a la transició calenta–tèbia).'
    ],
    traps: [
      'PARANY ESTRELLA D’EXAMEN (3.2.4): L’Atrapament Físic 1 és quan la víctima NO està bloquejada per la ferralla però no pot sortir per si sola a causa de les seves LESIONS MÈDIQUES (cal crear espai); l’Atrapament Físic 2 és quan sí que hi ha atrapament estructural entre la ferralla (cal maniobres d’excarceració 4.3)!',
      'Confondre Capcineig (moviment pivotant endavant i endarrere) amb Balanceig (pivotant a dreta i esquerra) i Guinyada (gir sobre eix vertical).',
      'Confondre Vehicle A i Vehicle B (§3.2.3 i §4.1): el Vehicle A és aquell en què HI HA víctimes a l’interior; el Vehicle B és aquell en què NO hi ha víctimes. L’estabilització dels vehicles A serà preferent respecte a la dels vehicles B!'
    ]
  },
  pages: [
    {
      pageNumber: 1,
      shortLabel: 'Pàg. 1 · Cap. 1-2 Vehicles i Tren',
      title: '1–2. Anatomia del Vehicle (Muntants i Vidres), 4 Moviments, Autobusos, Camions i Ferrocarril',
      subtitle: 'Estadística (23.591 el 2023), vidre laminat vs. temperat, eCall, configuració d’eixos de camions i TAV.',
      blocks: [
        {
          type: 'text',
          heading: '⚠️ No confondre! Muntants A/B/C/D, Vidre Laminat vs. Temperat i els 4 Moviments',
          paragraphs: [
            "• MUNTANTS (de davant a darrere): A = marc del parabrisa; B = pilar central (pretensor del cinturó); C/D = pilars posteriors. Regla d'or: 'pelar' sempre el plàstic interior abans de tallar!",
            "• VIDRES: Parabrisa davanter = LAMINAT (2 vidres + PVB; no s'engruna, es talla amb serra); Finestres laterals i luneta = TEMPERAT (es trenca en milers de daus amb punxó a una cantonada).",
            "• MOVIMENTS: Balanceig (Roll = lateral esquerra-dreta), Capcineig (Pitch = morro amunt i avall) i Guinyada (Yaw = gir horitzontal sobre eix vertical)."
          ]
        },
        {
          type: 'table',
          title: '2.1. Estructura del Turisme, Vidres, Els 4 Moviments d’Inestabilitat i Seguretat Viària',
          subtitle: 'Conceptes tècnics fonamentals del Capítol 2 de MAN.SVVH.000 (Estadística: ~22.000 accidents/any; 23.591 el 2023)',
          headers: ['Element / Concepte', 'Definició i Classificació Oficial (MAN.SVVH.000)', 'Detall Operatiu i de Tall'],
          rows: [
            ['2.1.1. Muntants o Pilars (A, B, C, D)', 'Es numeren de davant cap enrere:\n• Muntant A: Marc del parabrisa davanter.\n• Muntant B: Pilar central entre portes davantera i posterior (allotja el pretensor i guia del cinturó!).\n• Muntant C (i D en familiars/SUV): Pilar posterior de la luneta.', 'Abans de tallar un muntant amb la cisalla (700 bar), és OBLIGATORI "pelar" (desvestir) el guarnit interior de plàstic per no tallar a cegues una bombona de gas d’airbag de cortina ni el generador del pretensor!'],
            ['2.1.1. Tipus de Vidres d’Automoció', '1) Vidre LAMINAT (2 capes de vidre + làmina polimèrica central): al parabrisa davanter. En trencar-se, els fragments queden adherits; es talla amb serra de vidres o serra de sabre.\n2) Vidre TEMPERAT: a les finestretes laterals i llunes posteriors. Es fragmenta en múltiples trossos petits amb punxó trencavidres.\n3) Policarbonat: Termoplàstic altament resistent als impactes, difícil de trencar.', 'Parabrisa = Laminat (es talla amb serra) | Laterals = Temperat (es punxen a una cantonada després de protegir la víctima).'],
            ['2.1.3. Els 4 Moviments d’Inestabilitat del Vehicle', '1) Desplaçament longitudinal: Moviment horitzontal endavant i endarrere en sentit de la marxa.\n2) Balanceig (Roll): Moviment pivotant a dreta i esquerra sense desplaçament longitudinal.\n3) Capcineig (Pitch): Moviment pivotant endavant i endarrere sense desplaçament longitudinal.\n4) Guinyada (Yaw): Moviment a dreta o esquerra sobre un eix vertical imaginari que passa pel centre del vehicle.', 'L’estabilització amb falques elimina tant la suspensió vertical com els 4 moviments (longitudinal, balanceig, capcineig i guinyada).'],
            ['2.1.4. Seguretat Primària, Secundària i Terciària', '• Primària (Activa): Evita que es produeixi l’accident (ABS, ESP, ajuda a l’estacionament, sensors de fatiga, llums automàtics).\n• Secundària (Passiva): Minimitza les lesions un cop produït l’accident (cinturó, airbags, reposacaps, estructures deformables, seients infantils).\n• Terciària (Post-accident): Actua després de l’accident (sistema automàtic eCall, facilitat d’accés, identificació del vehicle, reducció risc incendi/explosió).', 'Precaució davant coixins de seguretat no activats ("coixins vius", §3.1) — regla complementària 30-60-90: 30 cm volant, 60 cm tablier acompanyant i 90 cm cortina/sostre, i esperar 1–2 min després de desconnectar bateria (pel condensador de reserva!).']
          ],
          footnote: 'Memoritza els 3 nivells de seguretat: Primària = Activa (ABS/ESP) | Secundària = Passiva (Airbag/Cinturó) | Terciària = Post-impacte (eCall / tall combustible).'
        },
        {
          type: 'diagram',
          title: 'Anatomia d’Excarceració: Pilars A/B/C i Riscos en Vehicle Elèctric (HV)',
          diagramType: 'vehicle_extrication_zones',
          caption:
            'Punts crítics structurals (Pilars A, B reforçat i C), ubicació habitual de la bateria d’alta tensió (400-800 V) i cablejat taronja que no s’ha de tallar mai.'
        },
        {
          type: 'table',
          title: '2.2–2.4. Dades Tècniques Oficials d’Autobusos, Camions i Ferrocarril (MAN.SVVH.000 Cap. 2)',
          subtitle: 'Dimensions, tonatges, voltatges i regles de seguretat ferroviària',
          headers: ['Tipus de Transport', 'Xifres Oficials del Manual MAN.SVVH.000', 'Particularitats Operatives de Rescat'],
          rows: [
            ['2.2. Autobusos i Autocars', '• Alçada màxima: 4,00 m.\n• Amplada: fins a 2,55 m (2,60 m en casos especials).\n• Longitud: entre 13,5 i 18,75 m (segons eixos o articulat).\n• Pes: autocar convencional de 55 places fins a 18 tones de PMA.\n• Norma ECE R66 (en vigor des de 1994): criteri mínim de la superestructura en bolcada.', 'Accés habitual per portes dretes (i PMR), finestres i claraboies d’emergència. En alguns models hi ha polsador d’aturada del motor al tauler o part posterior.'],
            ['2.3. Camions (Vehicles Pesants)', '• Configuració d’eixos (§2.3.2):\n  - 2 eixos (4×2): menor tonatge.\n  - 3 eixos (6×2 o 6×4): transports mitjans i pesants.\n  - 4 o més eixos (fins a 8×4 o superiors): tràilers llargs o especials.\n• Sistema elèctric (§2.3.4): Sovint a 24 Volts, amb bateries dobles.', 'La cabina pot ser rígida o basculant (per accedir al motor). Riscos clau (§2.3.5): gran energia cinètica, inestabilitat en bolcades, risc químic (ADR) i alliberament/desplaçament de càrrega.'],
            ['2.4. Ferrocarril i TAV', '• TAV: pot assolir més de 300 km/h en infraestructures específiques.\n• Estructura: sota cada cotxe hi ha UN O DOS BOGIS (cada bogi conté dues rodes solidàries / un eix).\n• Sistemes elèctrics: alta tensió (catenària o tercer rail) amb risc mortal.', 'REGLA MORTAL FERROVIÀRIA (§2.4.5.d): Abans d’intervenir a la via cal coordinació i CONFIRMACIÓ OFICIAL DEL CENTRE DE CONTROL FERROVIARI que la circulació ha estat tallada i el sistema de tracció elèctrica desconnectat.']
          ],
          footnote: 'Memoritza §2.3.2 (camions per eixos: 2 eixos 4×2 · 3 eixos 6×2/6×4 · 4+ eixos 8×4+, sistema elèctric 24 V) i §2.2.3 (autocar 55 places / 18 t PMA, ample 2,55 m o 2,60 m especials).'
        },
        {
          type: 'visualGuide',
          code: 'MAN.SVVH.000 · §2.1',
          title: 'Anatomia Estructural del Vehicle: Muntants A, B, C i D',
          imageSrc: '/manual-figures/t32_muntants_vehicle.jpg',
          imageAlt: 'Anatomia estructural d’un turisme amb muntants A, B, C, D, talonera i túnel de transmissió',
          sourceLabel: 'Imatge oficial: MAN.SVVH.000 v.1 (pàg. 7) — Accidents de Mobilitat',
          metrics: [
            { value: 'Muntants A–D', label: 'De davant cap enrere' },
            { value: 'Talonera', label: 'Reforç lateral inferior' },
            { value: 'Túnel transm.', label: 'Eix estructural central' }
          ],
          example: 'La identificació ordenada A (parabrisa), B (central), C (posterior) i D (familiars/SUV) és clau per coordinar els talls d’excarceració sense ambigüitat.',
          keyPoint: 'Abans de tallar un muntant, retira guarneixements (peel & peek) per localitzar pretensors, bombones d’airbag i cablejat d’alta tensió!'
        }
      ]
    },
    {
      pageNumber: 2,
      shortLabel: 'Pàg. 2 · Cap. 3 Valoració i Atrapaments',
      title: '3. Valoració Viària: Vehicle A vs. B, Atrapament Mecànic vs. Físic I i II, i Tipus d’Alliberament',
      subtitle: 'Diferència exacta entre Atrapament Físic I i Físic II, Hora d’Or (60 min) i Rautek.',
      blocks: [
        {
          type: 'text',
          heading: '⚠️ No confondre! Vehicle A vs. Vehicle B i Atrapament Físic 1 vs. Físic 2',
          paragraphs: [
            "• VEHICLE A vs. B (§3.2.3 i §4.1): Vehicle A = aquell en què HI HA víctimes a l'interior; Vehicle B = aquell en què NO hi ha víctimes a l'interior. L'estabilització dels vehicles A serà PREFERENT respecte a la dels vehicles B! (Si n'hi ha més d'un, s'afegeix el color o model.)",
            "• MECÀNIC: Víctimes il·leses o molt lleus bloquejades per deformació de l'estructura (cal forçar un accés). • FÍSIC 1: Sense atrapament estructural, però les lesions obliguen a crear un major espai per al rescat.",
            "• FÍSIC 2: Sí que hi ha atrapament estructural (víctimes enganxades entre la ferralla; cal desplaçar elements del vehicle — maniobres d'excarceració §4.3)."
          ]
        },
        {
          type: 'table',
          title: '3.2.3–3.2.5. Classificació Oficial de Vehicles (A/B), Atrapaments i Alliberaments (MAN.SVVH.000 Cap. 3)',
          subtitle: 'Definicions literals que el tribunal utilitza per a les preguntes de test',
          headers: ['Concepte / Categoria', 'Definició Exacta del Manual MAN.SVVH.000', 'Prioritat i Execució Operativa'],
          rows: [
            ['3.2.3. Vehicle A vs. Vehicle B', '• VEHICLE A: Aquell en què HI HA víctimes a l’interior.\n• VEHICLE B: Aquell en què NO hi ha víctimes a l’interior.\n(Si hi ha més d’un vehicle A o B en el mateix accident, cal afegir-hi una referència al color o al model.)', 'ORDRE D’ESTABILITZACIÓ (§4.1): "L’estabilització dels vehicles A serà preferent respecte a la dels vehicles B."'],
            ['3.2.4. Atrapament MECÀNIC', 'Les víctimes, il·leses o molt lleus, no poden sortir del vehicle per les deformacions en l’estructura, per la qual cosa cal forçar un accés.', 'Un cop forçada/oberta la porta amb el separador, l’ocupant pot sortir.'],
            ['3.2.4. Atrapament FÍSIC 1 (Per les lesions)', 'Tot i que NO hi ha atrapament estructural, les lesions de les víctimes obliguen a crear un major espai per al rescat per evitar un agreujament (víctima atrapada per les seves pròpies lesions).', 'Evitar mobilitzacions innecessàries; aplicar maniobres d’abordatge (§4.2) per generar un ampli espai d’extracció.'],
            ['3.2.4. Atrapament FÍSIC 2 (Estructural / Ferralla)', 'SÍ que hi ha atrapament estructural: les víctimes estan enganxades entre la ferralla, per la qual cosa és imprescindible desplaçar elements del vehicle per alliberar-les.', 'Aplica maniobres d’excarceració (§4.3: volant/columna, davantal, muntant B, sostre) per alliberar la víctima!'],
            ['3.2.5. Els 3 Tipus d’Alliberament (Extracció)', '1) Alliberament CONTROLAT: La vida no corre perill imminent → prioritat evitar agreujar lesions (ampli espai i màxima qualitat).\n2) Alliberament IMMEDIAT: La vida corre perill imminent → factor temps determinant (mínimes maniobres per espai suficient; un físic 2 ho complica molt!).\n3) Alliberament d’EMERGÈNCIA (Maniobra de Rautek): Cas extrem d’alliberament immediat, aplicat NOMÉS en cas d’aturada cardíaca presenciada o d’incendi no controlable de forma immediata.', 'Referència complementària: l’Hora d’Or de Cowley (60 min: 10+10+20+20).']
          ],
          footnote: 'No confonguis mai: Físic 1 = lesions (abordatge §4.2) | Físic 2 = ferralla (excarceració §4.3) | Vehicle A = amb víctimes (preferent §4.1) vs Vehicle B = sense víctimes.'
        }
      ]
    },
    {
      pageNumber: 3,
      shortLabel: 'Pàg. 3 · Cap. 3.2.6 🧮 Biomecànica',
      title: '3.2.6. Biomecànica de l’Accident (Ec = ½·m·v²), Indicadors de Gravetat i les 5 Fractures',
      subtitle: 'Càlcul d’energia cinètica, els 3 impactes del xoc, llindars de deformació i PAI (Pla A / Pla B).',
      blocks: [
        {
          type: 'mnemonic',
          variant: 'formula',
          title: '3.2.6. Teorema de l’Energia Cinètica Aplicat a la Biomecànica del Xoc',
          formula: 'E_c = ½ · m · v²   (La velocitat actua al QUADRAT!)',
          variables: [
            { symbol: 'E_c', meaning: 'Energia cinètica que s’ha de dissipar en la deformació del vehicle i el cos (Joules)' },
            { symbol: 'm', meaning: 'Massa del vehicle o de l’ocupant en quilograms (kg)' },
            { symbol: 'v', meaning: 'Velocitat en el moment de l’impacte en metres/segon (m/s; recorda: km/h ÷ 3,6 = m/s)' }
          ],
          trick:
            "• Velocitat al quadrat (v²): si dupliques velocitat (50 → 100 km/h), l'energia del xoc es multiplica per 4 (2²); si la tripliques, per 9 (3²).\n• 3 impactes successius: 1r vehicle contra obstacle → 2n cos contra l'interior → 3r òrgans interns contra caixa òssia.",
          example:
            'Indicadors d’impacte d’alta energia al manual (§3.2.6.a):\n• Impacte a > 30 km/h sense cinturó de seguretat/SRI o a > 45 km/h amb cinturó/SRI.\n• Desplaçament del vehicle a > 7 metres del lloc de l’impacte.\n• Evidents deformacions en els vehicles (especialment afectació de l’habitacle).\n• Activació dels coixins de seguretat · Bolcada lateral o total · Precipitació > 3 metres.\n• Expulsió de víctimes · Traumatisme cranial sever amb afectació consciència · Fractures extremitats.'
        },
        {
          type: 'table',
          title: '3.2.6.b. Els 5 Mecanismes Biomecànics de Lesió i 3.3. Pla d’Acció (Pla A vs. Pla B)',
          subtitle: 'Relació directa entre força mecànica i lesió (Secció 3.2.6.b de MAN.SVVH.000)',
          headers: ['Mecanisme de Força (§3.2.6.b)', 'Lesions Resultants al Manual', 'Descripció Biomecànica Oficial'],
          rows: [
            ['1. Flexió', 'Fractures transversals', 'Aplicació d’una força perpendicular a l’eix longitudinal.'],
            ['2. Extensió', 'Fractures transversals i luxacions', 'Moviment contrari a la flexió.'],
            ['3. Tracció', 'Estrips cutanis i musculars, i luxacions', 'Dues forces en sentit oposat que tendeixen a l’estirament.'],
            ['4. Compressió', 'Fractures COMMINUTES', 'Dues forces en sentit oposat que tendeixen a l’escurçament.'],
            ['5. Torsió', 'Fractures ESPIROIDES', 'Força de rotació respecte a l’eix longitudinal.'],
            ['3.3. PAI: Pla A vs. Pla B', '• PLA A: Opció prioritària quan la víctima és estable (maniobra estructurada i progressiva amb gran generació d’espai).\n• PLA B: Opció prevista en paral·lel al Pla A per si hi ha agreujament sobtat que obligui a reduir el temps d’extracció.', 'Tots dos plans han d’estar preestablerts i consensuats prèviament amb el servei sanitari!']
          ],
          footnote: 'Memoritza les dues parelles estrella: COMPRESSIÓ = Fractura COMMINUTA | TORSIÓ = Fractura ESPIROIDE! (I Flexió/Extensió/Tracció → transversals, luxacions i estrips.)'
        }
      ]
    },
    {
      pageNumber: 4,
      shortLabel: 'Pàg. 4 · Cap. 4-5 Estabilització i AGO',
      title: '4–5. Maniobres d’Estabilització (Cinquena Falca), Excarceració i Seguretat (AGO)',
      subtitle: 'Estabilització manual (4 bombers), 3/4/5 punts, La Catalana, La Tenda i les 3 àrees de l’AGO.',
      blocks: [
        {
          type: 'text',
          heading: '4.1–5. Estabilització (5a Falca), Maniobres i Àrea General d’Operacions (AGO)',
          paragraphs: [
            "L'estabilització manual d'emergència (4.1.1) es realitza només quan la víctima està inconscient (accés sanitari urgent), actuant un mínim de 4 bombers sobre els ponts de roda. Després es fa l'estabilització primària amb tacs i cunyes (3, 4 o 5 punts; la 5a falca als baixos de la part de darrere evitant para-xocs, recomanable per a cotxes A amb extracció posterior).",
            "L'AGO (§5.1.a — Àrea General d'Operacions) s'organitza en Zona calenta (salvament/rescat, màxim risc), Zona tèbia (vehicles i mitjans necessaris) i Zona freda (personal aliè). A la transició entre la zona calenta i la zona tèbia es delimiten 3 àrees: Àrea d'eines, Àrea per ferralla i Àrea de relleu i SOS."
          ]
        },
        {
          type: 'table',
          title: '4.1–4.4. Tècniques Oficials d’Estabilització, Abordatge, Excarceració i Complementàries',
          subtitle: 'Classificació exacta segons l’Índex del Capítol 4 de MAN.SVVH.000',
          headers: ['Maniobra (Secció)', 'Execució Tècnica Oficial (MAN.SVVH.000)', 'Clau d’Examen'],
          rows: [
            ['4.1.1. Estabilització Manual d’Emergència', 'Només quan la víctima està INCONSCIENT (accés sanitari urgent). Mínim 4 BOMBERS actuant sobre els ponts de roda per neutralitzar els amortidors.', 'En bolcada lateral evitar desplaçament cap al sostre i vigilar punts calents dels baixos.'],
            ['4.1.2.a. Estabilització Primària en Ordre de Marxa (3, 4 i 5 punts)', '• 3 punts (mínima): normalment vehicles B (sense víctimes).\n• 4 punts (intermèdia): cotxes B o A quan NO es vol fer extracció posterior.\n• 5 punts (completa — "CINQUENA FALCA"): als baixos de la part de darrere del vehicle, evitant recolzar-la en elements tous com els para-xocs!', 'Recomanable per a cotxes A en casos d’extracció posterior de les víctimes.'],
            ['4.2.4.b. Abordatge — "Llauna de sardines"', 'Desmunt parcial de sostre amb serra de sabre en vehicle en ordre de marxa: dos talls propers i paral·lels als travessers longitudinals del sostre (cap a davant o darrere).', 'És una maniobra D’ABORDATGE (4.2)! Sorollosa, amb vibracions i genera cantells vius que cal protegir.'],
            ['4.2.4.c. Abordatge — Desmunt Lateral de Sostre', 'En bolcada lateral (i variant en ordre de marxa): abatre el sostre en direcció al terra treballant sobre els muntants amb eines hidràuliques o serra de sabre horitzontalment per sota del travesser longitudinal.', 'És una maniobra D’ABORDATGE (4.2)! Evita que la víctima que penja del cinturó caigui de cop.'],
            ['4.3. Maniobres d’Excarceració (atrapaments físic 2)', 'Per alliberar víctimes atrapades estructuralment (físic 2): a) Desplaçament de volant i columna de direcció, b) Desplaçament de davantal, c) Desplaçament de muntant B, d) Desplaçament de sostre, e) Elevació de volant.', 'Volant/columna no serveix per a atrapaments d’extremitats inferiors (cal davantal)!'],
            ['4.4.c. Complementàries — "La Catalana" (Abatiment de Seient)', 'Abatiment del respatller del seient amb cisalla o separador quan no pot ser abatut de manera convencional, per generar espai útil a l’habitacle.', 'Complementa l’espai interior i/o exterior (juntament amb tall/desplaçament de pedals, seient i tall de volant).'],
            ['4.4.e. Complementàries — "La Tenda" (Elevació de Sostre amb Separador)', 'Elevació del sostre amb separador per recuperar espai útil en un sostre col·lapsat o crear una obertura addicional d’extracció urgent, especialment en berlines a través del forat de la lluna posterior.', 'En vehicles bolcats sobre sostre, falcat progressiu durant tota l’elevació.']
          ],
          footnote: 'Diferencia bé el Capítol 4: 4.1 Estabilització · 4.2 Abordatge (inclou "llauna de sardines" 4.2.4.b i desmunt lateral 4.2.4.c) · 4.3 Excarceració (físic 2) · 4.4 Complementàries ("la catalana" i "la tenda").'
        },
        {
          type: 'mnemonic',
          variant: 'mnemonic',
          title: '5.1.a. Seguretat i Organització de l’Àrea General d’Operacions (AGO)',
          acronym: 'ZONA CALENTA · ZONA TÈBIA · ZONA FREDA  |  Transició calenta–tèbia: 1. Àrea d’eines · 2. Àrea per ferralla · 3. Àrea de relleu i SOS',
          trick:
            "• ZONA CALENTA: on s'executen les maniobres de salvament i rescat (màxim risc; només cossos actuants equipats).\n• ZONA TÈBIA: vehicles i mitjans necessaris per a l'actuació.\n• ZONA FREDA: personal aliè a la intervenció.\n• TRANSICIÓ CALENTA–TÈBIA (3 àrees): 1) Àrea d'eines, 2) Àrea per ferralla, 3) Àrea de relleu i SOS.",
          example: 'Tots els protectors de talls vius s’han de col·locar immediatament sobre cada muntant tallat per no esquinçar els guants ni ferir la víctima!'
        }
      ]
    },
    {
      pageNumber: 5,
      isSummary: true,
      isFormulaSheet: true,
      shortLabel: 'Pàg. 5 · 📌 Resum 1/2 (Xifres)',
      title: 'Resum Final (1/2) i Formulari Biomecànic: Totes les Xifres de MAN.SVVH.000',
      subtitle: 'Totes les tones, metres, fórmules biomecàniques i temps d’Accidents de Mobilitat Viària.',
      blocks: [
        {
          type: 'table',
          title: 'Síntesi Numèrica i Biomecànica Imprescindible — Tema 32 (Accidents Viària)',
          subtitle: 'Les 16 dades oficials del manual MAN.SVVH.000 per memoritzar abans de l’examen',
          headers: ['Concepte / Vehicle', 'Valor Oficial Exacte (MAN.SVVH.000)', 'Clau Operativa'],
          rows: [
            ['1. Estadística d’accidents al manual', '~22.000 accidents/any (23.591 accidents l’any 2023)', 'Un dels serveis de salvament més freqüents del cos'],
            ['2. Fórmula Biomecànica d’Energia Cinètica', 'Ec = ½ · m · v² (la velocitat va al QUADRAT)', 'Duplicar la velocitat (×2) multiplica l’energia del xoc per 4 (2²)'],
            ['3. Indicadors d’Alta Energia (§3.2.6.a)', '> 30 km/h sense cinturó/SRI o > 45 km/h amb cinturó/SRI | Desplaçament vehicle > 7 m | Precipitació > 3 m', 'També: deformacions evidents (habitacle), airbags, bolcada, expulsió, TCE sever, fractures extremitats'],
            ['4. Els 5 Mecanismes de Lesió (§3.2.6.b)', '1. Flexió | 2. Extensió | 3. Tracció | 4. Compressió | 5. Torsió', 'Compressió = Comminuta | Torsió = Espiroide | Tracció = Estrips i luxacions'],
            ['5. L’Hora d’Or i la Regla 10-10-20-20', '60 minuts totals (10 arribada + 10 valoració + 20 rescat + 20 trasllat)', 'El temps màxim d’excarceració tècnica objectiu és de 20 minuts'],
            ['6. Dimensions Màximes d’un Autobús (§2.2.3)', 'Alçada: 4,00 m | Amplada: 2,55 m (2,60 m especials) | Llargada: 13,5–18,75 m | 55 places / 18 t PMA', 'Normativa estructural de bolcada: ECE R66 (1994)'],
            ['7. Configuració d’Eixos de Camions (§2.3.2)', '2 eixos (4×2) | 3 eixos (6×2 o 6×4) | 4 o més eixos (fins a 8×4 o superiors)', 'Instal·lació elèctrica de camions sovint a 24 Volts (bateries dobles)'],
            ['8. Velocitat i Ferrocarril / TAV (§2.4)', 'TAV > 300 km/h | Un o dos bogis sota cada cotxe (2 rodes solidàries / eix)', 'Confirmació oficial del Centre de Control Ferroviari (tall circulació + electricitat)'],
            ['9. Els 4 Moviments d’Inestabilitat', '1. Longitudinal | 2. Balanceig (Roll) | 3. Capcineig (Pitch) | 4. Guinyada (Yaw)', 'Bloquejats amb l’estabilització primària de falques i puntals'],
            ['10. Regla de Seguretat d’Airbags (30-60-90)', '30 cm del volant | 60 cm del tablier acompanyant | 90 cm de cortina/sostre', 'Complementària a l’alerta de coixins vius (§3.1); esperar 1–2 min després de desconnectar bateria'],
            ['11. Estabilització Manual d’Emergència (§4.1.1)', 'Només víctima INCONSCIENT · Mínim 4 bombers als ponts de roda', 'Neutralitzar amortidors en ordre de marxa per accés sanitari urgent'],
            ['12. La "Cinquena Falca" (§4.1.2.a, 5 punts)', 'Baixos de la part de darrere, evitant elements tous (para-xocs)', 'Recomanable per a cotxes A amb extracció posterior (3 punts: B; 4 punts: B o A sense extracció posterior)'],
            ['13. Pressió de Treball Eines Hidràuliques', 'Fins a 700 bar (70 MPa) per Principi de Pascal', 'Cisalla (tall), Separador (obertura/tracció) i Cilindre RAM (empenta)'],
            ['14. Les 3 Àrees de l’AGO (§5.1.a)', '1. Àrea d’eines | 2. Àrea per ferralla | 3. Àrea de relleu i SOS', 'Ubicades a la transició entre la Zona calenta i la Zona tèbia (més Zona freda)']
          ],
          footnote: 'Pàgina 1 de 2 del Resum Executiu del Tema 32 (MAN.SVVH.000).'
        }
      ]
    },
    {
      pageNumber: 6,
      isSummary: true,
      shortLabel: 'Pàg. 6 · 📌 Resum 2/2 (Paranys)',
      title: 'Resum Final (2/2): Atrapaments (Físic I vs. II), Maniobres i Paranys d’Examen',
      subtitle: 'Les distincions conceptuals que decideixen totes les preguntes de Rescat Viari.',
      blocks: [
        {
          type: 'mnemonic',
          variant: 'mnemonic',
          title: 'Els 5 Paranys del Tribunal al Tema 32 (Accidents de Mobilitat Viària)',
          acronym: 'FÍSIC 1 (Lesions) vs FÍSIC 2 (Ferralla) | VEHICLE A PREFERENT | COMMINUTA vs ESPIROIDE | PLA A / PLA B | LA CATALANA vs LA TENDA',
          trick:
            "1) ATRAPAMENT (§3.2.4): Mecànic (il·lès, forçar accés) | Físic 1 (sense bloqueig estructural, retingut per LESIONS) | Físic 2 (atrapament estructural per FERRALLA).\n2) VEHICLE A vs. B (§3.2.3 i §4.1): Vehicle A = amb víctimes; Vehicle B = sense víctimes → estabilització dels vehicles A és PREFERENT respecte a la dels B!\n3) FRACTURES (§3.2.6.b): Flexió (transversals) · Extensió (transversals + luxacions) · Tracció (estrips + luxacions) · Compressió (comminuta) · Torsió (espiroide).\n4) PLA A vs. PLA B (§3.3): acordats prèviament amb el servei sanitari.\n5) MANIOBRES: Llauna de sardines (4.2.4.b ABORDATGE) | La Catalana (4.4.c COMPLEMENTÀRIA) | La Tenda (4.4.e COMPLEMENTÀRIA).",
          example: 'Si et pregunten quin tipus d’atrapament pateix un conductor amb trauma vertebral greu sense bloqueig estructural: Atrapament Físic 1!'
        },
        {
          type: 'table',
          title: 'Resum Complet Apartat 4 (MAN.SVVH.000): Estabilització (4.1), Abordatge (4.2), Excarceració (4.3) i Complementàries (4.4)',
          subtitle: 'Estructura completa de totes les maniobres de l’Apartat 4 diferenciades per fase i posició del vehicle accidentat',
          headers: ['Posició del Vehicle', '4.1. Estabilització', '4.2. Abordatge i 4.3. Excarceració (físic 2)', '4.4. Maniobres Complementàries'],
          rows: [
            [
              'Sobre les 4 rodes',
              '• Manual d’emergència (4.1.1): només víctima INCONSCIENT, mínim 4 bombers als ponts de roda.\n• Primària (4.1.2.a): 3 punts (normalment B), 4 punts (B o A sense extracció posterior), 5 punts / 5a Falca (baixos part de darrere evitant para-xocs; recomanable A amb extracció posterior).',
              '• Abordatge (4.2): Gestió vidres (4.2.1), Obertura portes (4.2.2), Desmunts laterals (4.2.3), Desmunt sostre (4.2.4: total, parcial, "llauna de sardines" 4.2.4.b i lateral).\n• Excarceració (4.3, físic 2): Desplaçament volant/columna, davantal, muntant B, sostre i elevació de volant.',
              '• Complementàries (4.4): Desplaçament/tall de pedals, Desplaçament/tall de seient, Abatiment de seient ("La Catalana", 4.4.c), Tall de volant, Elevació de sostre amb separador ("La Tenda", 4.4.e).'
            ],
            [
              'Bolcada lateral (sobre un costat)',
              '• Primària (4.1.2.b): falques a la banda del sostre (sota muntants, especialment muntant B) + cunyes sota taloneres. Secundària (4.1.3): puntals, eslingues, coixins, tractel.',
              '• Abordatge (4.2.4.c): Desmunt lateral de sostre en bolcada lateral (abatre sostre cap a terra treballant sobre muntants o serra de sabre per sota del travesser longitudinal).\n• Excarceració (4.3): combinada segons biomecànica.',
              '• Subjectar la víctima abans de tallar o desabrotxar el cinturó superior.\n• Protegir les vores tallades del sostre i muntants.\n• Controlar possibles fuites i punts calents.'
            ],
            [
              'Bolcada sobre el sostre (bolcada total)',
              '• Primària (4.1.2.c): cunyes als travessers longitudinals en el seu mateix sentit i sota els muntants A.',
              '• Abordatge (4.2): obertura de portes/vidres i accessos segons espai.\n• Excarceració (4.3): recuperació d’espai vital amb pistons/separador segons atrapament físic 2.',
              '• Falcat progressiu obligatori durant tota l’elevació.\n• Vigilar víctima invertida (cinturó) i risc de vessaments.'
            ],
            [
              'Vehicles A i B / Autobusos i pesants',
              '• Ordre §4.1: l’estabilització dels vehicles A (amb víctimes) serà PREFERENT respecte a la dels vehicles B (sense víctimes). Secundària (4.1.3) per unir solidàriament si cal.\n• Autobús: falques i puntals pesants.',
              '• Autobús/camió/tren (§4.3): valorar plataformes de treball o AEA per treballar en alçada.\n• Autobús: portes dretes, finestres i claraboies d’emergència.',
              '• Camió/Autobús: instal·lació elèctrica sovint a 24 V (bateries dobles), desconnector de bateria exterior/interior i control de riscos de càrrega/ADR.'
            ]
          ],
          footnote: 'Resum complet de l’Apartat 4 de MAN.SVVH.000: 4.1 Estabilització → 4.2 Abordatge → 4.3 Excarceració → 4.4 Complementàries.'
        },
        {
          type: 'table',
          title: 'Casos Pràctics i Supòsits Reals en Servei — Rescat Viari (MAN.SVVH.000)',
          subtitle: 'Seqüència real d’actuació en vehicles electrificats i escenaris complexos',
          headers: ['Supòsit Real en Servei', 'Riscos Específics i Elements Clau', 'Actuació Operativa Correcta'],
          rows: [
            [
              '1. Excarceració en vehicle híbrid bolcat lateralment (sobre un costat)',
              'Inestabilitat lateral, víctima suspesa del cinturó, alta tensió (cablejat taronja HV) i airbags actius.',
              'Consultar full de rescat Euro NCAP; estabilitzar (falques sota muntant B + estabilització secundària amb puntals/eslingues); desconnectar bateria 12 V i respectar cablejat taronja HV; subjectar la víctima abans de tallar el cinturó i executar el desmunt lateral de sostre (4.2.4.c, abordatge).'
            ],
            [
              '2. Accident múltiple amb Vehicle A (amb víctima) i Vehicle B (sense víctima)',
              'Cal prioritzar recursos d’estabilització i identificar clarament cada vehicle implicat (§3.2.3).',
              'Identificar Vehicle A (amb víctimes; si n’hi ha més d’un, afegir color o model) i Vehicle B (sense víctimes). L’estabilització dels vehicles A és PREFERENT respecte a la dels B (§4.1); un cop assegurada, acordar amb el servei sanitari el Pla A i el Pla B (§3.3).'
            ]
          ]
        }
      ]
    }
  ],
  quiz: [
    {
      id: 'q32-1',
      difficulty: 'Difícil',
      question: "Segons l'apartat 3.2.4 del manual MAN.SVVH.000, quina diferència hi ha entre un 'Atrapament Físic Tipus I' i un 'Atrapament Físic Tipus II' en un accident de trànsit?",
      options: [
        'En el Físic Tipus I les portes estan bloquejades mecànicament però la víctima està il·lesa i conscient; en el Físic Tipus II la víctima està inconscient dins d’un vehicle elèctric o híbrid sense bloqueig estructural.',
        'En el Físic Tipus I la víctima no està bloquejada per l’estructura del vehicle però no pot sortir per si sola a causa de les seves lesions mèdiques (cal crear espai); en el Físic Tipus II alguna part del seu cos està físicament atrapada per la ferralla deformada (cal descarceració interior).',
        'En el Físic Tipus I la víctima té les extremitats atrapades sota els pedals o el tablier (cal emprar el cilindre RAM); en el Físic Tipus II només requereix extracció alineada per una porta oberta perquè no hi ha deformació de l’habitacle.',
        'En el Físic Tipus I l’atrapament afecta exclusivament vehicles lleugers (turismes) amb un sol ocupant; en el Físic Tipus II correspon a accidents amb vehicles pesants (camions o autocars) on cal estabilització amb puntals.'
      ],
      correctIndex: 1,
      explanation: 'El manual defineix: Mecànic (portes bloquejades, il·lès), Físic I (retingut per les seves lesions mèdiques sense bloqueig de ferralla) i Físic II (bloquejat físicament per elements deformats de l’habitacle).'
    },
    {
      id: 'q32-2',
      difficulty: 'Mitjà',
      question: "Segons els apartats 3.2.3 i 4.1 del manual MAN.SVVH.000, com es denominen els vehicles implicats en un accident segons la presència de víctimes i quin té preferència d'estabilització?",
      options: [
        'Vehicle A = sense víctimes a l’interior; Vehicle B = amb víctimes a l’interior; l’estabilització dels vehicles B serà preferent.',
        'Vehicle A = amb víctimes a l’interior; Vehicle B = sense víctimes a l’interior; l’estabilització dels vehicles A serà preferent respecte a la dels vehicles B.',
        'Vehicle A = el més pesant; Vehicle B = el més lleuger; tots dos tenen sempre la mateixa prioritat d’estabilització.',
        'No es diferencien amb lletres A i B, sinó únicament per matrícula i ordre d’arribada dels serveis d’emergència.'
      ],
      correctIndex: 1,
      explanation: "Apartat 3.2.3: Vehicle A = aquell en què hi ha víctimes a l'interior; Vehicle B = aquell en què no hi ha víctimes (si n'hi ha més d'un, s'afegeix color o model). Apartat 4.1: «L'estabilització dels vehicles A serà preferent respecte a la dels vehicles B.»"
    },
    {
      id: 'q32-3',
      difficulty: 'Mitjà',
      question: "Segons l'apartat 3.2.6 de biomecànica de l'accident, quin tipus de fractura òssia característica produeix un mecanisme de COMPRESSIÓ i quin produeix un mecanisme de TORSIÓ?",
      options: [
        'Compressió = Fractura espiroide (en espiral) | Torsió = Fractura comminuta (múltiples fragments)',
        'Compressió = Fractura comminuta (múltiples fragments) | Torsió = Fractura espiroide (en espiral)',
        'Compressió = Fractura transversal neta | Torsió = Fractura per luxació simple',
        'Compressió = Fractura per extensió | Torsió = Fractura longitudinal obliqua'
      ],
      correctIndex: 1,
      explanation: 'Apartat 3.2.6.b: la compressió produeix fractures comminutes; la torsió produeix fractures espiroides; la flexió fractures transversals; l’extensió fractures transversals i luxacions; i la tracció estrips cutanis/musculars i luxacions.'
    },
    {
      id: 'q32-4',
      difficulty: 'Mitjà',
      question: "En l'estabilització primària d'un turisme sobre les 4 rodes (apartat 4.1.2.a), on es col·loca la 'cinquena falca' (estabilització completa de 5 punts) i per a quins vehicles és recomanable?",
      options: [
        'Es col·loca directament sobre el para-xocs davanter per bloquejar la direcció en vehicles B sense víctimes.',
        'Es col·loca als baixos de la part de darrere del vehicle, evitant recolzar-la en elements tous com els para-xocs; és recomanable per a cotxes A en casos d’extracció posterior.',
        'Es col·loca només en vehicles B (sense víctimes) recolzada expressament sobre el para-xocs posterior de plàstic.',
        'Es col·loca sota la roda davantera dreta per substituir les falques de 3 punts en qualsevol posició.'
      ],
      correctIndex: 1,
      explanation: 'Apartat 4.1.2.a: 3 punts (normalment vehicles B), 4 punts (B o A sense extracció posterior) i 5 punts (cinquena falca als baixos de la part de darrere evitant elements tous com els para-xocs; recomanable per a cotxes A en casos d’extracció posterior).'
    },
    {
      id: 'q32-5',
      difficulty: 'Mitjà',
      question: "Com s'anomenen els 4 moviments d'inestabilitat d'un vehicle (§2.1.3) i quines 3 àrees es delimiten a la transició entre zona calenta i zona tèbia de l'Àrea General d'Operacions (AGO, §5.1.a)?",
      options: [
        'Moviments: Transversal, Vertical, Rotacional i Axial | Àrees: Zona Calenta, Zona Tèbia i Zona Freda.',
        'Moviments: Desplaçament longitudinal, Balanceig, Capcineig i Guinyada | Àrees: Àrea d’eines, Àrea per ferralla i Àrea de relleu i SOS.',
        'Moviments: Deriva, Bolcada, Enfonsament i Torsió | Àrees: PMA sanitari, CCA de comandament i Helisuperfície.',
        'Moviments: Compressió, Tracció, Flexió i Extensió | Àrees: Àrea d’estabilització, Àrea de tall i Àrea d’extracció.'
      ],
      correctIndex: 1,
      explanation: "Els 4 moviments són desplaçament longitudinal, balanceig, capcineig i guinyada. A l'AGO (Àrea General d'Operacions: zona calenta, tèbia i freda), a la transició calenta–tèbia s'ubiquen l'Àrea d'eines, l'Àrea per ferralla i l'Àrea de relleu i SOS."
    },
    {
      id: 'q32-6',
      difficulty: 'Mitjà',
      question: "Segons el capítol 2 del manual MAN.SVVH.000, quin tipus de vidre porta el parabrisa davanter i quin les finestres laterals, i què és obligatori fer abans de tallar un muntant (A, B, C o D) amb la cisalla?",
      options: [
        'Parabrisa = vidre laminat (es talla amb serra); laterals = vidre temperat (punxó) | És obligatori "pelar" (desvestir) el guarnit interior per no tallar bombones d’airbag de cortina ni pretensors.',
        'Parabrisa = vidre temperat (s’engruna amb punxó); laterals = vidre laminat (es talla amb serra sabre) | És obligatori tallar directament per la zona superior sense retirar els plàstics per reduir el temps d’excarceració.',
        'Parabrisa = policarbonat multicapa; laterals = vidre laminat reforçat (no es trenquen amb punxó) | És obligatori desmuntar les quatre rodes i buidar el dipòsit de combustible abans d’accionar la cisalla hidràulica.',
        'Parabrisa i finestres laterals són tots de vidre laminat de seguretat | És obligatori ruixar abundant aigua a pressió sobre el guarnit interior del muntant abans de fer el tall per refredar els pretensors.'
      ],
      correctIndex: 0,
      explanation: "El parabrisa és laminat (PVB, es talla amb serra) i els laterals/luneta són temperats (punxó a la cantonada). Abans de tallar muntants cal 'pelar' el revestiment interior per detectar airbags de cortina i pretensors."
    },
    {
      id: 'q32-7',
      difficulty: 'Mitjà',
      question: "Dins dels tres nivells de seguretat del vehicle (primària, secundària i terciària), a quin pertany el sistema eCall, i quines són les distàncies de seguretat davant d'airbags no activats (regla 30-60-90)?",
      options: [
        'Seguretat primària (activa) | 15 cm del volant, 30 cm del tablier de l’acompanyant i 45 cm dels airbags de cortina/sostre sense necessitat d’espera.',
        'Seguretat secundària (passiva) | Un cop aturat el motor de combustió i retirat el contacte no cal mantenir cap distància de seguretat respecte als mòduls.',
        'Seguretat terciària (post-accident) | 30 cm del volant, 60 cm del tablier acompanyant i 90 cm de cortina/sostre (i esperar 1-2 min després de desconnectar bateria).',
        'Seguretat primària (activa) | 60 cm del volant, 90 cm del tablier de l’acompanyant i 120 cm del sostre (esperant 10 minuts després de tallar la bateria).'
      ],
      correctIndex: 2,
      explanation: "L'eCall i el tall automàtic de bateria/combustible són seguretat terciària (post-accident). La regla de seguretat dels airbags no disparats estableix 30 cm (volant), 60 cm (tablier) i 90 cm (cortina/sostre) i esperar 1-2 minuts pel condensador."
    },
    {
      id: 'q32-8',
      difficulty: 'Difícil',
      question: "Segons la fórmula biomecànica de l'energia cinètica (Ec = ½ · m · v²), quant augmenta l'energia d'un impacte si un vehicle duplica la velocitat, i quins són els indicadors d'alta energia de l'apartat 3.2.6.a?",
      options: [
        'Es duplica (×2) | Impacte > 15 km/h sense cinturó o > 25 km/h amb cinturó, desplaçament del vehicle > 3 m i precipitació > 1,5 m.',
        'Es multiplica per vuit (2³ = 8) | Impacte > 20 km/h sense cinturó o > 30 km/h amb cinturó, desplaçament del vehicle > 5 m i precipitació > 2 m.',
        'No depèn de la velocitat sinó únicament de la massa del vehicle | Desplaçament > 15 m i precipitació > 10 m.',
        'Es multiplica per quatre (2² = 4) | Impacte > 30 km/h sense cinturó/SRI o > 45 km/h amb cinturó/SRI, desplaçament del vehicle > 7 m i precipitació > 3 m.'
      ],
      correctIndex: 3,
      explanation: "Com que la velocitat va al quadrat (v²), duplicar la velocitat multiplica l'energia cinètica per 4. Segons l'apartat 3.2.6.a, són indicadors d'alta energia: impacte > 30 km/h sense cinturó/SRI o > 45 km/h amb cinturó/SRI, desplaçament del vehicle > 7 m, deformacions evidents (especialment habitacle), activació d'airbags, bolcada lateral/total, precipitació > 3 m, expulsió de víctimes, TCE sever i fractures d'extremitats."
    },
    {
      id: 'q32-9',
      difficulty: 'Difícil',
      question: "En un accident ferroviari amb Tren d'Alta Velocitat (TAV > 300 km/h i catenària fins a 25.000 V), quina és la regla de seguretat absoluta abans d'entrar a la caixa de vies, i quina particularitat té la cabina d'un camió (24 V)?",
      options: [
        'Cal confirmació oficial del Centre de Control Ferroviari del tall de circulació a totes dues vies i posada a terra de la catenària | En camions cal bloquejar la suspensió pròpia de la cabina respecte al xassís abans d’excarcerar.',
        'N’hi ha prou amb confirmar visualment que la via afectada està lliure i senyalitzar amb cons a 100 metres | Els camions funcionen a 12 V i tenen una cabina rígida solidària al xassís que no requereix bloqueig específic.',
        'Cal col·locar una barra de curtcircuit sobre els raïls i esperar que el maquinista desconnecti el pantògraf | Els camions de 3 eixos tenen una MMA màxima de 12 tones i s’estabilitzen només amb falques sota el dipòsit.',
        'Cal tallar primer els cables auxiliars de la catenària amb guants dielèctrics de baixa tensió i cizalla de 700 bar | En camions mai es fa estabilització de la cabina perquè el pes del motor impedeix qualsevol balanceig.'
      ],
      correctIndex: 0,
      explanation: "En ferrocarril és obligatòria la confirmació oficial del Centre de Control Ferroviari (tall en ambdues vies i posada a terra de la catenària). En camions (24 V) la cabina va suspesa sobre amortidors i cal bloquejar-la respecte al xassís."
    },
    {
      id: 'q32-10',
      difficulty: 'Mitjà',
      question: "Quin temps total comprèn l'Hora d'Or (Regla 10-10-20-20) i en quines situacions s'executa un alliberament d'emergència (maniobra de Rautek)?",
      options: [
        '45 minuts (5 arribada + 10 valoració + 15 excarceració + 15 trasllat) | Quan el pacient té una fractura tancada d’extremitat però manté les constants estables i conscients.',
        '90 minuts (15 arribada + 15 valoració + 30 excarceració + 30 trasllat) | Quan l’equip opta per una extracció controlada a 0° amb abatiment complet del sostre.',
        '60 minuts (10 arribada + 10 valoració + 20 excarceració + 20 trasllat) | Només en cas d’aturada cardíaca presenciada o d’incendi no controlable de forma immediata.',
        '60 minuts (20 arribada + 10 valoració + 10 excarceració + 20 trasllat) | Sempre que es tracti d’un atrapament físic tipus II encara que no hi hagi foc ni risc d’aturada.'
      ],
      correctIndex: 2,
      explanation: "L'Hora d'Or (60 min) es divideix en 10+10+20+20. Segons l'apartat 3.2.5 de MAN.SVVH.000, l'alliberament d'emergència (maniobra de Rautek) s'aplica només en cas d'aturada cardíaca presenciada o d'incendi no controlable de forma immediata."
    },
    {
      id: 'q32-11',
      difficulty: 'Difícil',
      question: "A quin escenari d'excarceració correspon cadascuna de les tres maniobres amb nom propi descrites al manual MAN.SVVH.000: 'llauna de sardines', 'la catalana' i 'la tenda'?",
      options: [
        'Llauna de sardines = elevació amb coixins pneumàtics d’un camió sobre un turisme; La Catalana = extracció en vehicle submergit; La Tenda = creació de tercera porta en un turisme de 3 portes sobre les rodes.',
        'Llauna de sardines = desplaçament frontal del tablier amb doble RAM; La Catalana = retirada completa del sostre en turisme sobre les 4 rodes; La Tenda = obertura lateral del xassís d’un tren d’alta velocitat.',
        'Llauna de sardines = tall seqüencial del muntant B i obertura de porta posterior; La Catalana = retirada del parabrisa laminat amb serra sabre; La Tenda = alliberament dels pedals amb separador hidràulic.',
        'Llauna de sardines = desmunt parcial de sostre amb serra de sabre en ordre de marxa (dos talls paral·lels en direcció de la marxa); La Catalana = abatiment de seient amb cisalla/separador (extracció en sentit de la marxa/maleter); La Tenda = elevació de sostre amb separador (espai/obertura per lluna posterior).'
      ],
      correctIndex: 3,
      explanation: "Segons el manual MAN.SVVH.000 (Cap. 4.2.4.b Abordatge i Cap. 4.4 Complementàries): 'llauna de sardines' és el desmunt parcial de sostre amb serra de sabre en vehicle en ordre de marxa (maniobra d'abordatge); 'la catalana' (4.4.c) és l'abatiment de seient; i 'la tenda' (4.4.e) és l'elevació de sostre amb separador."
    },
    {
      id: 'q32-12',
      difficulty: 'Difícil',
      question: "En una descarceració interior per aixecar o desplaçar el tablier amb un cilindre RAM (700 bar), on es recolza la base del RAM i què cal col·locar a terra sota el llindar del muntant abans d'empènyer?",
      options: [
        'Es recolza a la part superior del muntant B i s’empeny cap al vidre posterior sense fer cap tall d’alleujament ni col·locar cap bloc de suport a terra.',
        'Es recolza a la base del muntant B (després de fer tall d’alleujament a la base del muntant A) i s’ha de col·locar un bloc de fusta sota mateix de la base del muntant A/B a terra perquè la xapa del llindar no s’enfonsi cap avall.',
        'Es recolza directament sobre els rails del seient del conductor sense tall d’alleujament al muntant A, retirant prèviament totes les falques laterals per permetre que el xassís flexi.',
        'Es recolza a l’arc del sostre per empènyer el muntant A cap enrere i es retiren les falques d’estabilització primària del costat del conductor perquè el vehicle recuperi l’alçada.'
      ],
      correctIndex: 1,
      explanation: "Per desplaçar el tablier amb el RAM (recolzat a la base del muntant B amb tall d'alleujament a la base del muntant A) cal posar un bloc de fusta a terra sota el llindar perquè l'empenta hidràulica no aixafi el xassís cap avall."
    },
    {
      id: 'q32-13',
      difficulty: 'Mitjà',
      question: "En una intervenció d'excarceració en un vehicle híbrid o elèctric (HEV/BEV), quin color identifica obligatòriament el cablejat d'alta tensió (HV) i quina funció té el sistema HVIL (High Voltage Interlock Loop)?",
      options: [
        "Color groc | És un sistema pirotècnic que trenca automàticament les finestres laterals i desplega els airbags en detectar una col·lisió frontal.",
        "Color taronja | És un circuit de control en llaç de baixa tensió que recorre connectors i tapes d'alta tensió; si s'obre o es talla, ordena obrir els contactors principals per tallar l'alta tensió de la bateria.",
        "Color blau | És una vàlvula pneumàtica de seguretat que bloqueja la suspensió i despressuritza el circuit hidràulic de frenada quan s'obre el capó.",
        "Color vermell | És un circuit de descàrrega ràpida que buida instantàniament tota l'energia de la bateria de tracció a través de la massa del xassís."
      ],
      correctIndex: 1,
      explanation: "Els cables d'alta tensió en vehicles híbrids i elèctrics són sempre de color TARONJA. El sistema HVIL (High Voltage Interlock Loop) supervisa la continuïtat dels connectors i tapes d'HV: si es desconnecta o es talla el llaç (segons el full de rescat), obre els contactors principals per aïllar la bateria."
    },
    {
      id: 'q32-14',
      difficulty: 'Fàcil',
      question: "Pel que fa a l'anatomia estructural del turisme i les precaucions abans de tallar el pilar B (muntant B) en una excarceració (MAN.SVVH.000), assenyala quina afirmació és INCORRECTA:",
      options: [
        "El pilar B és el muntant central situat darrere de les portes davanteres, entre aquestes i les portes posteriors (o zona lateral posterior en 3 portes).",
        "El pilar B allotja habitualment la guia i el mecanisme pretensor pirotècnic del cinturó de seguretat, a més de possibles reforços d'acer d'alta resistència.",
        "Abans de tallar qualsevol muntant amb la cisalla hidràulica, és obligatori 'pelar' (retirar) el guarnit interior de plàstic per no tallar bombones d'airbag o pretensors.",
        "El pilar B és el marc davanter que subjecta el parabrisa laminat, motiu pel qual no incorpora mai elements pirotècnics ni cablejat."
      ],
      correctIndex: 3,
      explanation: "És incorrecte: el marc del parabrisa davanter és el pilar A (muntant A). El pilar B se situa darrere de les portes davanteres i conté els pretensors del cinturó i sovint elements d'airbag o cablejat, per la qual cosa s'ha de 'pelar' sempre abans de tallar."
    },
    {
      id: 'q32-15',
      difficulty: 'Fàcil',
      question: "Dins la classificació oficial dels sistemes de seguretat del vehicle (MAN.SVVH.000), quina opció agrupa correctament exemples de seguretat ACTIVA (primària) i exemples de seguretat PASSIVA (secundària)?",
      options: [
        "Seguretat activa: airbag frontal i cinturó | Seguretat passiva: ABS i control d'estabilitat (ESP).",
        "Seguretat activa: ABS, control d'estabilitat (ESP), frens i direcció | Seguretat passiva: cinturó de seguretat, airbags, pretensors i reposacaps.",
        "Seguretat activa: sistema eCall 112 i tall automàtic de bateria | Seguretat passiva: pneumàtics i il·luminació.",
        "Seguretat activa: xassís deformable i muntant B | Seguretat passiva: control de tracció i llums de creuament."
      ],
      correctIndex: 1,
      explanation: "La seguretat activa o primària actua abans del sinistre per evitar-lo (ABS, ESP, frens, direcció, llums); la seguretat passiva o secundària redueix les lesions durant l'impacte (cinturó, airbags, pretensors, reposacaps); i l'eCall o tall de bateria són seguretat terciària (post-accident)."
    },
    {
      id: 'q32-16',
      difficulty: 'Mitjà',
      question: "En un turisme sinistrat on cap airbag s'ha disparat i hi ha una víctima amb atrapament físic tipus I dins l'habitacle, quines distàncies mínimes fixa la regla 30-60-90 i quina mesura cal respectar en desconnectar la bateria de 12 V?",
      options: [
        "30 cm del volant, 60 cm del tablier de l'acompanyant i 90 cm dels airbags de cortina/sostre (col·locant protector al volant i esperant 1–2 minuts després de desconnectar la bateria pel condensador de reserva).",
        "30 cm del tablier de l'acompanyant, 60 cm dels airbags de cortina/sostre i 90 cm del volant, podent tallar els pilars a l'instant sense esperar cap temps de descàrrega després de desconnectar la bateria.",
        "15 cm de qualsevol mòdul d'airbag sense necessitat de protector de volant, ja que en posar la posició P i parar el motor de combustió tots els airbags queden desactivats instantàniament.",
        "60 cm del volant, 30 cm del tablier de l'acompanyant i 90 cm de la zona dels pedals, sense necessitat de desvestir els pilars si es desconnecta el born positiu de 12 V."
      ],
      correctIndex: 0,
      explanation: "La regla 30-60-90 estableix mantenir 30 cm respecte al volant, 60 cm al tablier de l'acompanyant i 90 cm als airbags de cortina/sostre (evitant situar-hi el cos o eines), posar protector de volant i esperar 1–2 minuts després de desconnectar la bateria perquè es descarregui el condensador del mòdul SRS."
    },
    {
      id: 'q32-17',
      difficulty: 'Difícil',
      question: "En arribar a un accident de trànsit amb un vehicle elèctric/híbrid en bolcada lateral i un ocupant conscient atrapat a l'interior, quina és la seqüència operativa correcta?",
      options: [
        "Tallar directament els cables taronja amb la cisalla hidràulica de 700 bar amb guants dielèctrics, desconnectar la bateria de 12 V només al final i extreure la víctima pel parabrisa sense estabilitzar el vehicle.",
        "Assegurar l'escena, immobilitzar i desactivar el vehicle (posició P, allunyar clau, desconnectar 12 V / tallar bucle HVIL o service plug segons full de rescat), estabilitzar el vehicle, esperar la descàrrega de condensadors i executar el desmunt lateral de sostre evitant tallar o tocar cables taronja.",
        "Ruixar amb escuma física tot el compartiment del motor abans de comprovar si el quadre està en marxa, retirar les falques de les rodes superiors i trencar primer el parabrisa laminat amb el punxó de vidres.",
        "Desplaçar primer el tablier amb el cilindre RAM des del muntant B per guanyar espai interior abans d'estabilitzar el vehicle ni comprovar si els cables taronja d'alta tensió passen pels estreps o pel pilar B."
      ],
      correctIndex: 1,
      explanation: "La seqüència segura en vehicle electrificat exigeix protegir l'escena, immobilitzar i desconnectar l'alta tensió seguint el full de rescat (12 V + bucle HVIL / service plug), estabilitzar abans de tallar, respectar el temps de descàrrega dels condensadors i no tallar ni manipular mai el cablejat taronja d'HV."
    },
    {
      id: 'q32-18',
      difficulty: 'Mitjà',
      question: "En la descripció dels 4 moviments d'inestabilitat d'un vehicle sinistrat (apartat 2.1.3 de MAN.SVVH.000), a quin moviment correspon l'oscil·lació lateral esquerra-dreta sobre l'eix longitudinal i a quin el balanceig del morro i la part posterior amunt i avall?",
      options: [
        "Lateral esquerra-dreta = Guinyada (Yaw) | Morro amunt i avall = Balanceig (Roll) | Gir sobre eix vertical = Capcineig (Pitch).",
        "Lateral esquerra-dreta = Balanceig (Roll) | Morro amunt i avall = Capcineig (Pitch) | Gir horitzontal sobre eix vertical = Guinyada (Yaw).",
        "Lateral esquerra-dreta = Capcineig (Pitch) | Morro amunt i avall = Moviment longitudinal | Gir sobre eix vertical = Balanceig (Roll).",
        "Lateral esquerra-dreta = Moviment longitudinal | Morro amunt i avall = Guinyada (Yaw) | Gir sobre eix vertical = Capcineig (Pitch)."
      ],
      correctIndex: 1,
      explanation: "Balanceig (Roll) = oscil·lació lateral esquerra-dreta sobre l'eix longitudinal; Capcineig (Pitch) = moviment del morro i maleter amunt i avall sobre l'eix transversal; Guinyada (Yaw) = rotació sobre l'eix vertical."
    },
    {
      id: 'q32-19',
      difficulty: 'Fàcil',
      question: "Respecte als 3 tipus d'alliberament en rescat viari (apartat 3.2.5) i al Pla d'Acció de la Intervenció (PAI: Pla A vs. Pla B), quina afirmació és INCORRECTA?",
      options: [
        "L'alliberament controlat (Pla A) s'aplica a víctimes hemodinàmicament estables buscant la màxima obertura i una extracció alineada a 0°.",
        "L'alliberament immediat (Pla B) s'executa en pocs minuts quan la víctima està inestable o es deteriora el seu XABCDE, prioritzant el temps amb collet i tauler.",
        "L'alliberament d'emergència (maniobra de Rautek) només s'aplica en cas d'aturada cardíaca presenciada o d'incendi no controlable de forma immediata.",
        "El Pla B només es decideix al cap de 20 minuts si ha fallat el Pla A, i mai s'ha de preveure a l'inici de l'excarceració."
      ],
      correctIndex: 3,
      explanation: "És incorrecte: en tota intervenció d'excarceració (apartat 3.3), el comandament i el sanitari han de definir i acordar SEMPRE un Pla A (òptim) i un Pla B (via ràpida) des del minut 1, abans de començar a tallar."
    }
  ]
};
