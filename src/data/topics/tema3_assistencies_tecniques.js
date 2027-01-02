export const tema3AssistenciesTecniques = {
  id: 'tema-16',
  number: 16,
  code: 'MAN.ATXX.000',
  title: 'Intervenció en assistències tècniques',
  category: 'Manual Operatiu SGO — Assistències Tècniques',
  estimatedMinutes: 45,
  importance: {
    title: "Radar d'Examen — Tema 16 (MAN.ATXX.000 v.1): Assistències Tècniques",
    frequency: 'Alta (3-4 preguntes sobre motoserra, animals i obertura d’habitatges)',
    summary:
      "Manual estructurat en 5 capítols operatius: 1. Introducció, 2. Intervenció amb animals, 3. Intervencions amb motoserra, 4. Accés a habitatges i 5. Altres assistències (alarmes, sanejament de façanes i neteja de calçada). Inclou 4 pàgines de desenvolupament per capítols + 2 pàgines finals de Resum Executiu.",
    hotTopics: [
      'Cap. 2 (Animals): Gats (evitar llaç de captura; plec del clatell + potes posteriors; 24 h a l’arbre), suids/òvids (perill principal = estampida; tanques/passadissos/elements dissuasius), èquids/bòvids (lateral fora angle cec; mai arrossegar per extremitats posteriors), rèptils (escurçons pirinenc i ibèric verinosos; sauris/quelonis) i himenòpters (criteris intervenció vs derivació apícola; ERA en risc elevat).',
      'Cap. 3 (Motoserra): Parts de la cadena (pas = distància 3 reblons / 2; galga), AGO = Àrea General d’Operacions (Zona A = 2,5 × alçada arbre impedint pas vianants i vehicles; Zona B = 2 m sense ningú), tall vertical deixant 1 m per a jardineria municipal, treballs en alçada ≥ 2 m amb anticaigudes i EPI amb mascareta FFP3.',
      'Cap. 4 (Accés a habitatges): Marc legal (2 casos: perill potencial per a persones o béns, o ordre/requeriment judicial); el manual exclou tècniques d’obertura (impartides presencialment). Tipus de portes (fullola, fusta massissa, blindada, cuirassada), panys (encastats/sobreposats) i eines.',
      'Cap. 5 (Altres assistències): Alarmes antirobatori (només a requeriment, sota responsabilitat i en presència policial) vs. d’incendi sense risc real (NO es manipula); sanejament de façanes (objectiu provisional fins a reparació definitiva); neteja de calçada (absorbents, la barreja manté potencial contaminant, 2 riscos: seguretat viària i contaminació ambiental, grans vessaments = NRBQ).'
    ],
    traps: [
      'Confondre Zona A (2,5 × alçada de l’arbre, impedint pas de vianants i vehicles) amb Zona B (radi de 2 m al voltant de l’operador, sense ningú, ni tan sols altres bombers!).',
      'Creure que la manipulació d’una alarma d’incendi sense risc real la fan els bombers: NO es manipula, es contacta amb central d’alarmes o propietat (i les antirobatori només en presència i a requeriment de la policia!).',
      'Intervenir per un gat dalt d’un arbre abans de confirmar que porta almenys 24 hores, o fer servir llaç de captura amb un gat (alt risc d’asfíxia!).'
    ]
  },
  pages: [
    {
      pageNumber: 1,
      shortLabel: 'Pàg. 1 · Cap. 1-2 Animals',
      title: '1–2. Introducció i Intervenció amb Animals (Domèstics, Granja, Exòtics i Abelles)',
      subtitle: 'Tècniques de captura física/química, regla de les 24 h en gats i protocols per espècie.',
      blocks: [
        {
          type: 'text',
          heading: '1. Introducció i 2.1–2.3. Principis Generals i Captura d’Animals',
          paragraphs: [
            "Les assistències tècniques agrupen totes aquelles intervencions de salvament i protecció de béns que no tenen com a escenari un incendi ni un accident de trànsit: rescat d'animals, caiguda d'arbres sobre vies, obertura forçada d'habitatges, sanejament d'elements constructius amb risc de caiguda i neteja de calçada.",
            "En les intervencions amb animals (Capítol 2), la prioritat és sempre la seguretat dels bombers i ciutadans, minimitzant l'estrès de l'animal (que pot passar de la fugida a l'agressivitat). Es distingeix entre Captura Física (perxa de llaç, xarxes, gàbies trampa, guants reforçats, mantes) i Captura Química (dards anestèsics amb sarbatana o rifle, que NOMÉS pot preparar i disparar personal veterinari qualificat)."
          ]
        },
        {
          type: 'table',
          title: '2.4. Protocol Operatiu Específic per Espècie Animal (MAN.ATXX.000 Secció 2.4)',
          subtitle: 'Criteris d’activació, immobilització i transport segons el manual oficial',
          headers: ['Espècie (Secció)', 'Protocol d’Immobilització i Manipulació', 'Regla Crítica / Parany d’Examen'],
          rows: [
            ['2.4.1. Gossos', 'Aproximació lateral sense mirar fixament als ulls. Ús de perxa de captura (llaç al coll), morrió de cinta o lectura de microxip.', 'En gossos potencialment perillosos (GPP) o agressius, treballar en binomi amb perxa rígida.'],
            ['2.4.2. Gats', 'Embolicar amb una tovallola per immobilitzar i tapar la cara. Si es deixa manipular: agafar pel plec del clatell sostenint alhora les potes posteriors. Transport en gàbia o caixa.', 'EVITAR SEMPRE el llaç de captura (alt risc d’asfíxia!). Confirmar almenys 24 hores a l’arbre abans d’intervenir en alçada.'],
            ['2.4.3. Suids i Òvids (Porcs / Ovelles)', 'Manipulació directa només recomanable en animals joves o amb tècniques específiques de granja. A la resta de casos, utilitzar tanques, passadissos de conducció o elements dissuasius (sorolls o planxes).', 'Perill principal en grup = ESTAMPIDA! Precaució amb les banyes dels marrans i la mossegada forta dels porcs.'],
            ['2.4.4. Èquids i Bòvids (Cavalls / bestiar boví)', 'Aproximar-se pel lateral, sempre fora de l’angle cec. Es pot reduir l’estrès tapant els ulls o aplicant travons (cordes que subjecten una extremitat). Per hissar/immobilitzar: eslingues adaptades ben col·locades.', 'Risc de coces: cavalls principalment cap enrere; bovins també de forma lateral. EN CAP CAS arrossegar o manipular per les extremitats posteriors!'],
            ['2.4.5. Fauna Salvatge (Mamífers Salvatges)', 'Ordre oficial d’actuació (Secció 2.4.5):\n1) Oferir via de fugida i evitar la captura si no hi ha risc immediat.\n2) Si cal actuar: control visual constant i NO donar mai l’esquena.\n3) Manipulació MÍNIM 2 persones (precaució banyes, urpes i ullals).\n4) Captura segons mida: Petits (salabres, xarxes, guants) | Mitjans (xarxes + immobilització física) | Grans/perillosos (NOMÉS captura química amb teleanestèsia + veterinari).', 'Després: higiene estricta (rentat de mans, desinfecció i revisió de paparres/puces).'],
            ['2.4.6. Aus', 'Manipular amb guants, tapant ulls i cos amb tovallola. Petites (dins la mà sense estrènyer), mitjanes (potes enrere i ales recollides), grans (contra el cos amb un braç i l’altre controlant el coll). Transport en ambient fosc; no barrejar espècies.', 'Animals fràgils (fractures d’ales i plomes primàries); oques, cignes o gavines poden atacar amb bec o ales.'],
            ['2.4.7. Rèptils', 'Serps: ganxos o pinces per mantenir distància amb el cap, o recinte fosc on entrar/amagar-se. Sauris (llangardaixos): subjectar per darrere les extremitats anteriors controlant la cua (autotomia). Quelonis (tortugues): agafar pels costats de la closca evitant la boca.', 'A Catalunya hi ha espècies verinoses autòctones: els escurçons (pirinenc i ibèric).'],
            ['2.4.8. Himenòpters (Abelles, Vespes, Vespa velutina) i §2.6.1', 'Intervenir només amb risc immediat (eixams volàtils a via pública/edificis sensibles/finques privades amb afectació directa; vespers/ruscs amb risc immediat en zones de concurrència pública). La resta (eixams establerts en privats sense afectació greu a tercers) es deriva a serveis apícoles especialitzats.', 'Abelles (Apis mellifera, preservar sempre que sigui possible) · Vespes (Vespula, Polistes; nius de cel·lulosa) · Vespa asiàtica (Vespa velutina, invasora molt defensiva). §2.6.1: en risc elevat, afegir ús de l’ERA!']
          ],
          footnote: 'Memoritza: Gat = NO llaç + 24 h | Suids/òvids = estampida + tanques/dissuasius | Èquids/bòvids = lateral fora angle cec + mai extremitats posteriors | Escurçons pirinenc i ibèric = verinosos autòctons.'
        }
      ]
    },
    {
      pageNumber: 2,
      shortLabel: 'Pàg. 2 · Cap. 3 Motoserra',
      title: '3. Intervencions amb Motoserra: Mecànica, Zonatge (AGO) i Tècniques de Tall',
      subtitle: 'Pas i galga de cadena, elements de seguretat, Zona A (2,5×h) i Zona B (2 m), tensions i EPI FFP3.',
      blocks: [
        {
          type: 'table',
          title: '3.2. Parts de la Motoserra, Paràmetres de la Cadena i Elements de Seguretat',
          subtitle: 'Definició tècnica exacta del manual MAN.ATXX.000 (Secció 3.2)',
          headers: ['Element / Paràmetre', 'Definició i Unitats Oficials', 'Funció Operativa / Seguretat'],
          rows: [
            ['1. Pas de cadena (Pitch)', 'Distància entre 3 reblons consecutius dividida entre 2. Es mesura en POLZADES (ex: 3/8", 0.325", 0.404").', 'Ha de coincidir exactament amb el pinyó d’arrossegament i l’estrella de la punta de l’espasa.'],
            ['2. Galga (Gruix)', 'Gruix de la baula motriu que entra dins del canal de l’espasa. Es mesura en MIL·LÍMETRES (ex: 1,3 mm, 1,5 mm, 1,6 mm).', 'Si la galga no coincideix amb el rail de l’espasa, la cadena balla o es gripa.'],
            ['3. Baules de la cadena', '3 tipus: 1) Baula motriu (arrossega i lubrica), 2) Baula d’unió, 3) Dent de tall (tallant superior + limitador de profunditat).', 'El limitador de profunditat regula el gruix de l’encenall i evita que la dent es clavi de cop.'],
            ['4. Fre de cadena', 'S’activa manualment amb el dors del canell esquerre o automàticament per INÈRCIA en cas de rebot (kickback).', 'S’ha de posar SEMPRE abans d’engegar la motoserra i cada cop que es camina amb el motor en marxa.'],
            ['5. Captador de cadena i Fiador d’accelerador', 'Pivó metàl·lic/plàstic sota el càrter i gallet doble a l’empunyadura.', 'El captador atrapa la cadena si es trenca; el fiador impedeix que la cadena giri si no s’agafa l’empunyadura amb tota la mà.']
          ],
          footnote: 'El rebot o "kickback" es produeix quan el QUART SUPERIOR de la punta de l’espasa toca fusta o un obstacle: l’espasa surt disparada cap a la cara de l’operador!'
        },
        {
          type: 'text',
          heading: '3.3–3.4. Zonatge (AGO: Zona A vs. Zona B) i Tècniques de Tall',
          paragraphs: [
            "No confondre! Zona A vs. Zona B (Àrea General d'Operacions — AGO): La ZONA DE RISC A és el perímetre d'abatiment (radi = 2,5 × alçada de l'arbre), impedint el pas tant de vianants com de vehicles dins d'aquest espai. La ZONA DE RISC B és l'espai immediat al voltant de l'operador (radi mínim de 2 metres al voltant del motoserrista): no hi pot haver NINGÚ —ni tan sols altres bombers!— dins d'aquests 2 metres.",
            "Tall vertical d'abatiment (§3.4.1): 1r Tall direccional en forma de falca (marca la direcció de caiguda); 2n Tall des de la part oposada deixant uns centímetres sense tallar perquè faci de FRONTISSA; sempre preveure una via d'escapament. Cal deixar una alçada de tronc d'1 metre per sobre del terra per facilitar la posterior retirada per part dels serveis municipals de jardineria (embragatge i extracció de la resta).",
            "Tall horitzontal (§3.4.2): abans de trossejar, retallar branques secundàries començant per les no recolzades. Amb dos punts de recolzament: 1r tall part superior, 2n tall part inferior. Amb un punt de recolzament (voladís): 1r tall part inferior, 2n tall part superior."
          ]
        },
        {
          type: 'mnemonic',
          variant: 'mnemonic',
          title: 'Regla Mnemotècnica · AGO (2,5×h / 2 m) i Talls de Motoserra',
          acronym: 'ZONA A = 2,5 × h (sense vianants ni vehicles)   |   ZONA B = 2 m (NINGÚ, ni altres bombers)',
          trick:
            "• En tronc recolzat en 2 punts: 1r tall per DALT, 2n tall per BAIX. En 1 punt (voladís): 1r per BAIX, 2n per DALT.\n• En abatiment vertical: deixa uns cm de FRONTISSA, preveu via d'escapament i deixa 1 m d'alçada de tronc (per a retirada/embragatge pels serveis municipals de jardineria).",
          example: 'Tronc recolzat als dos extrems: 1r tall superior i 2n tall inferior.'
        },
        {
          type: 'text',
          heading: '3.5. EPI Obligatori de Motoserrista (Inclou FFP3) i Treballs en Alçada',
          paragraphs: [
            "L'EPI específic per operar amb motoserra (secció 3.5 de MAN.ATXX.000) inclou pantalons antitall i canyalleres, guants específics (també antivibració), protectors de sabates, casc amb pantalla facial i protecció ocular, protecció auditiva (integrada o taps) i màscara filtrant tipus FFP3 davant la pols de fusta.",
            "Treballs en alçada (§3.5): sempre s'ha de prioritzar l'ús d'autoescala i, en treballs a partir de 2 metres, utilitzar tècniques i equips de protecció contra caigudes. L'escala colissa només es pot emprar com a mitjà d'accés a l'arbre i mai per treballar-hi (tret d'estabilitat absoluta garantida). Prop de línies elèctriques: no iniciar l'actuació fins a confirmar el tall del subministrament."
          ]
        },
        {
          type: 'visualGuide',
          code: 'MAN.ATXX.000 · §3.4',
          title: 'Talls de Troncs en Recolzament i Gran Diàmetre',
          imageSrc: '/manual-figures/t16_talls_troncs.jpg',
          imageAlt: 'Seqüència de tall de troncs amb punt de recolzament i gran diàmetre',
          sourceLabel: 'Imatge oficial: MAN.ATXX.000 v.1 (pàg. 18) — Assistències Tècniques',
          metrics: [
            { value: '1r Baix · 2n Dalt', label: 'Recolzat a un punt (voladís)' },
            { value: '1/3 Compressió', label: 'Tall d’alleujament' },
            { value: '2/3 Tracció', label: 'Tall definitiu' }
          ],
          example: 'Quan un tronc recolza sobre un punt (voladís), la cara inferior queda comprimida i la superior en tracció: es comença per sota (1/3) per evitar pinçar l’espasa i es remata per dalt.',
          keyPoint: 'En pont (2 suports) la compressió és a DALT; en voladís (1 suport) la compressió és a BAIX — sempre el 1r tall d’alleujament a la zona de COMPRESSIÓ!'
        }
      ]
    },
    {
      pageNumber: 3,
      shortLabel: 'Pàg. 3 · Cap. 4 Habitatges',
      title: '4. Accés a Habitatges: Marc Legal, Parts del Pany i Tècniques d’Obertura',
      subtitle: 'Marc legal (2 casos), valoració per urgència, tipologia de portes, panys i selecció d’eines (§4.1–4.4).',
      blocks: [
        {
          type: 'text',
          heading: '4.1–4.2. Marc Legal Bàsic i Valoració Prèvia',
          paragraphs: [
            "Nota important del manual (§4): Per motius de seguretat, les tècniques específiques d'obertura de portes (com manipulació de bombins o tècniques de pany) NO es descriuen en aquest manual i s'imparteixen exclusivament en activitats presencials.",
            "Marc legal bàsic (§4.1): Accedir a un domicili sense consentiment explícit del propietari només és legalment possible en DOS casos: 1) Perill potencial per a persones o béns, o 2) Ordre o requeriment judicial. En cas de dubte, actuar amb presència de cossos i forces de seguretat i documentar sempre l'actuació (especialment si no hi ha presència policial).",
            "Valoració prèvia (§4.2): confirmar que hi ha risc imminent o necessitat justificada, determinar el tipus de porta i pany, i decidir si l'obertura serà destructiva o no destructiva segons la urgència (Salvament urgent, Rescat o Treball)."
          ]
        },
        {
          type: 'table',
          title: '4.3–4.4. Tipologia de Portes, Panys i Selecció d’Eines (MAN.ATXX.000)',
          subtitle: 'Què caracteritza cada tipus de porta i quina eina recomana el manual oficial',
          headers: ['Tipus de Porta', 'Característiques Estructurals (Secció 4.3)', 'Eina Recomanada i Criteri Operatiu (4.4)'],
          rows: [
            ['Fullola (interior)', 'Porta interior poc resistent, estructura molt feble i tancament senzill.', 'Radiografia, palanca o mall. Actuació ràpida i mínima.'],
            ['Fusta massissa', 'Porta exterior robusta, habitualment amb diversos punts de tancament (pestells o panys dobles).', 'Palanca, mall. Accés raonablement fàcil.'],
            ['Blindada', 'Porta de fusta massissa amb reforços metàl·lics puntuals i premarc parcialment metàl·lic.', 'Palanca gran, escamotejadora o ariet. Es recomana buscar punts febles.'],
            ['Cuirassada', 'Estructura interior totalment metàl·lica, premarc i marc metàl·lic de gran resistència.', 'Serra o talladora, o accés alternatiu (finestra/balcó). Evitar la porta com a via primària si és possible!'],
            ['Panys (4.3.1) i Bloquejos (4.3.2)', '• Encastats: integrats dins el perfil (només visibles escut, bombí i pestell; més protegits).\n• Sobreposats: visibles per la cara interior (caixa metàl·lica en habitatges antics/reforç).\n• Altres: cadena/forrellat, barra interior, pany electrònic, doble porta+reixa o doble fulla.', 'Urgència (4.2): Salvament urgent (destructiva si cal) → Rescat (ràpida dany mínim) → Treball (no destructiva / accés alternatiu).']
          ],
          footnote: 'Diferència clau d’examen: Blindada = fusta massissa amb reforços metàl·lics puntuals | Cuirassada = estructura interior, marc i premarc totalment metàl·lics!'
        }
      ]
    },
    {
      pageNumber: 4,
      shortLabel: 'Pàg. 4 · Cap. 5 Façanes i Calçada',
      title: '5. Altres Assistències: Alarmes, Sanejament de Façanes i Neteja de Calçada',
      subtitle: 'Desconnexió d’alarmes, posicionament d’AEA en sanejament i ús d’absorbents en vessaments.',
      blocks: [
        {
          type: 'table',
          title: '5.1–5.3. Protocols d’Intervenció en Altres Assistències Tècniques',
          subtitle: 'Criteris operatius i de seguretat del Capítol 5 de MAN.ATXX.000',
          headers: ['Tipus d’Assistència', 'Procediment Operatiu SGO', 'Norma de Seguretat Imprescindible'],
          rows: [
            ['5.1. Desconnexió i gestió d’alarmes', 'Verificació inicial (responsable, propietat o empresa de seguretat).\n• Alarma ANTIROBATORI accidental: només a requeriment, sota responsabilitat i EN PRESÈNCIA de la policia competent (tallar cable altaveu, anul·lar fusible alimentació o desconnectar bateria central).\n• Alarma D’INCENDI sense risc real: NO es manipula el sistema! Es contacta amb la central d’alarmes o la propietat perquè ho solucionin.', 'Traspàs a la policia local i comunicació a propietat/responsable de seguretat.'],
            ['5.2. Retirada d’elements perillosos i sanejament de façanes', 'Delimitar zona de treball i autoprotecció (evitar pas de vianants i projeccions), valorar ús d’AEA o altres tècniques en alçada i retirar, fixar o sanejar l’element minimitzant riscos a altres parts.', 'Objectiu PROVISIONAL fins que l’empresa o la propietat responsable realitzi una reparació definitiva! No fer cap treball en alçada sense assegurar-se prèviament.'],
            ['5.3. Neteja de calçada (Vessaments)', 'Combustibles, lubricants, líquids de frens, refrigerants o petites quantitats de productes transportats (ELS GRANS VESSAMENTS = intervencions NRBQ). Ús d’absorbents i retirada posterior en sacs o contenidors.', '2 riscos principals: 1) Seguretat viària (paviment lliscant) i 2) Contaminació ambiental (arrossegament per pluja/drenatge). La barreja absorbent-contaminant manté el MATEIX potencial contaminant i s’ha de recollir i gestionar correctament!']
          ],
          footnote: 'Recorda: Alarma d’incendi sense risc real = NO es manipula! Grans vessaments a calçada = NRBQ!'
        }
      ]
    },
    {
      pageNumber: 5,
      isSummary: true,
      shortLabel: 'Pàg. 5 · 📌 Resum 1/2 (Xifres)',
      title: 'Resum Final (1/2): Taula Síntesi de Dades Numèriques i Mesures (MAN.ATXX.000)',
      subtitle: 'Totes les distàncies, temps, unitats i regles numèriques del Tema 16 per memoritzar.',
      blocks: [
        {
          type: 'table',
          title: 'Dades Numèriques i Regles Fixes d’Examen — Tema 16 (Assistències Tècniques)',
          subtitle: 'Síntesi d’alta densitat de totes les xifres del manual',
          headers: ['Concepte / Maniobra', 'Valor Oficial (MAN.ATXX.000)', 'Detall Clau d’Examen'],
          rows: [
            ['1. Temps d’espera per rescatar un gat en alçada', 'Mínim 24 hores', 'Si no hi ha risc imminent, s’esperen 24 h perquè solen baixar sols de nit'],
            ['2. Pas de cadena de motoserra', 'En POLZADES (distància entre 3 reblons / 2)', 'Exemples: 3/8", 0.325", 0.404"'],
            ['3. Galga de cadena de motoserra', 'En MIL·LÍMETRES (mm)', 'Gruix de la baula motriu que entra al canal de l’espasa (1,3 a 1,6 mm)'],
            ['4. Zona A de seguretat en tala (AGO)', 'Radi = 2,5 × Alçada de l’arbre', 'Impedint el pas tant de vianants com de vehicles'],
            ['5. Zona B de seguretat en motoserra', 'Radi = 2 metres al voltant de l’operador', 'Dins la Zona B no hi pot haver NINGÚ (ni tan sols altres bombers!)'],
            ['6. Alçada del tall vertical (tronc deixat)', '1 metre per sobre del terra', 'Per facilitar la posterior retirada (embragatge i extracció de la resta) pels serveis municipals de jardineria'],
            ['7. Entall de direcció i Frontissa d’abatiment', 'Tall en forma de falca + deixar uns cm de frontissa', 'La frontissa guia la caiguda i sempre cal preveure via d’escapament'],
            ['8. Treballs en alçada (motoserra §3.5)', 'A partir de 2 metres: equips anticaigudes', 'Prioritzar autoescala; escala colissa només accés (no per treballar-hi)'],
            ['9. Tall horitzontal (2 punts vs. 1 punt recolzament)', '2 punts: 1r superior, 2n inferior | 1 punt: 1r inferior, 2n superior', 'Evita que el moviment pressioni i inutilitzi l’eina'],
            ['10. Protecció respiratòria en l’EPI de motoserra', 'Mascareta FFP3', 'Obligatòria juntament amb casc, pantalla, protectors auditius, pantalons i botes anticall']
          ],
          footnote: 'Pàgina 1 de 2 del Resum Executiu del Tema 16 (MAN.ATXX.000).'
        }
      ]
    },
    {
      pageNumber: 6,
      isSummary: true,
      shortLabel: 'Pàg. 6 · 📌 Resum 2/2 (Punts Clau)',
      title: 'Resum Final (2/2): Maniobres Crítiques i Paranys del Tribunal (MAN.ATXX.000)',
      subtitle: 'Checklist ràpid de seguretat en animals, motoserra, habitatges i sanejaments.',
      blocks: [
        {
          type: 'mnemonic',
          variant: 'mnemonic',
          title: 'Els 6 Paranys Clàssics del Tribunal al Tema 16',
          acronym: 'GATS (NO llaç + 24 h) | SUIDS/ÒVIDS (Estampida) | ÈQUIDS/BÒVIDS (Mai potes post.) | ALARMES | CALÇADA',
          trick:
            "• ANIMALS: Gats = NO llaç + 24 h | Suids/òvids = estampida, preferir tanques/passadissos/dissuasius | Èquids/bòvids = lateral fora angle cec, mai arrossegar per extremitats posteriors | Escurçons (pirinenc i ibèric) = verinosos autòctons | Himenòpters = ERA en risc elevat.\n• MOTOSERRA: AGO = Àrea General d'Operacions (Zona A 2,5×h sense vianants ni vehicles; Zona B 2 m sense ningú) | Tall vertical = deixar 1 m per a retirada municipal | Treballs en alçada ≥ 2 m amb anticaigudes.\n• ALARMES i CALÇADA: Antirobatori = només en presència i a requeriment policial | Incendi sense risc real = NO es manipula | Calçada = barreja absorbent-contaminant manté potencial contaminant; grans vessaments = NRBQ.",
          example: 'Si et pregunten qui pot entrar dins dels 2 metres (Zona B) mentre la motoserra talla: NINGÚ (ni tan sols altres bombers).'
        }
      ]
    }
  ],
  quiz: [
    {
      id: 'q16-1',
      difficulty: 'Mitjà',
      question: "Segons el manual MAN.ATXX.000, quines són les dimensions de la Zona A i de la Zona B dins l'AGO (Àrea General d'Operacions) en una intervenció amb motoserra?",
      options: [
        'Zona A = 1,5 vegades l’alçada de l’arbre | Zona B = 5 metres al voltant de l’operador',
        'Zona A = 2,5 vegades l’alçada de l’arbre (impedint el pas de vianants i vehicles) | Zona B = 2 metres (no hi pot haver ningú, ni altres bombers)',
        'Zona A = 10 metres fixos al voltant del tronc | Zona B = 1 metre al voltant de l’operador',
        'Zona A = 2 metres al voltant del motoserrista | Zona B = 2,5 vegades l’alçada de l’arbre'
      ],
      correctIndex: 1,
      explanation: "Segons §3.3, dins l'AGO (Àrea General d'Operacions), la Zona A té un radi de 2,5 vegades l'alçada de l'arbre (impedint pas de vianants i vehicles), i la Zona B un radi mínim de 2 metres al voltant de l'operador (sense ningú, ni tan sols altres bombers)."
    },
    {
      id: 'q16-2',
      difficulty: 'Mitjà',
      question: "Com es calcula i en quines unitats s'expressa el 'pas de cadena' d'una motoserra, i en quines unitats es mesura la 'galga'?",
      options: [
        'El pas és la distància entre 2 reblons consecutius (en mil·límetres); la galga és l’amplada de la ranura de l’espasa (en polzades).',
        'El pas és la distància entre 3 reblons consecutius dividida entre 2 (en polzades); la galga és el gruix de la baula motriu (en mil·límetres).',
        'El pas és la distància entre 3 reblons consecutius dividida entre 2 (en mil·límetres); la galga és l’alçada de la dent de tall (en mil·límetres).',
        'El pas és el nombre total de dents de tall dividit entre la longitud útil de l’espasa; la galga és el gruix total de la cadena (en polzades).'
      ],
      correctIndex: 1,
      explanation: 'El pas de cadena és la distància entre 3 reblons dividida per 2 i es mesura en polzades (ex. 3/8"); la galga és el gruix de la baula motriu i es mesura en mm (ex. 1,5 mm).'
    },
    {
      id: 'q16-3',
      difficulty: 'Fàcil',
      question: "Segons l'apartat 2.4.7 de MAN.ATXX.000 sobre rèptils, com s'han de manipular respectivament les serps, els sauris (llangardaixos) i els quelonis (tortugues)?",
      options: [
        'Tots els rèptils s’agafen directament per la cua amb la mà nua per immobilitzar-los ràpidament.',
        'Serps amb ganxos/pinces o oferint un recinte fosc; sauris per darrere les extremitats anteriors controlant la cua (risc d’autotomia); quelonis pels costats de la closca evitant la boca.',
        'Serps per la cua; sauris pels costats de la panxa; quelonis subjectant-los directament pel coll.',
        'A Catalunya no hi ha cap espècie verinosa autòctona de rèptils.'
      ],
      correctIndex: 1,
      explanation: "Apartat 2.4.7: a Catalunya hi ha escurçons verinosos autòctons (pirinenc i ibèric). Les serps es manipulen amb ganxos/pinces o recinte fosc; els sauris per darrere les extremitats anteriors controlant la cua (autotomia); i els quelonis pels costats de la closca evitant la boca."
    },
    {
      id: 'q16-4',
      difficulty: 'Mitjà',
      question: "Quan hem de tallar horitzontalment un tronc caigut sotmès a flexió (amb fibres en compressió i fibres en tracció), quin és l'ordre correcte dels talls per evitar que l'espasa quedi pinçada?",
      options: [
        'Fer un únic tall complet de dalt a baix començant directament per la zona de tracció fins a travessar tot el tronc.',
        'Primer un tall d’1/3 del diàmetre a la zona de compressió i després el segon tall de 2/3 a la zona de tracció.',
        'Primer un tall de 2/3 del diàmetre a la zona de tracció i després el segon tall d’1/3 a la zona de compressió.',
        'Practicar primer un tall d’1/3 a la línia neutra central i acabar amb dos talls oblics laterals des de la tracció.'
      ],
      correctIndex: 1,
      explanation: "Sempre es fa el 1r tall d'alleujament (1/3) a la zona de compressió i el 2n tall definitiu (2/3) a la zona de tracció."
    },
    {
      id: 'q16-5',
      difficulty: 'Fàcil',
      question: "Quin tipus de mascareta de protecció respiratòria forma part de l'EPI obligatori per treballar amb motoserra segons el manual MAN.ATXX.000?",
      options: ['Mascareta quirúrgica', 'Mascareta FFP1', 'Mascareta FFP3', 'Cap, n’hi ha prou amb la pantalla de malla'],
      correctIndex: 2,
      explanation: "L'apartat 3.5 del manual inclou explícitament la mascareta FFP3 dins l'equipament de protecció individual del motoserrista."
    },
    {
      id: 'q16-6',
      difficulty: 'Fàcil',
      question: "Si un gat es troba dalt d'un arbre o d'una teulada sense situació de perill imminent, quin criteri d'activació estableix el manual MAN.ATXX.000?",
      options: [
        "No s'activa el servei fins que hagin passat com a mínim 24 hores.",
        "S'ha d'activar una autoescala immediatament en tots els casos.",
        "S'espera un mínim de 72 hores abans de fer cap valoració.",
        'Només s’intervé disparant un dard anestèsic des de terra.'
      ],
      correctIndex: 0,
      explanation: 'Segons la secció 2.4.2, si no hi ha perill imminent, no s’activa el servei fins que el gat porti un mínim de 24 hores dalt de l’arbre o teulada, ja que la majoria baixen sols de nit.'
    },
    {
      id: 'q16-7',
      difficulty: 'Mitjà',
      question: "Segons l'apartat 2.4.3 i 2.4.4 del manual MAN.ATXX.000, quin és el principal perill en grup amb suids/òvids i quina precaució és obligatòria en manipular o aixecar èquids i bòvids?",
      options: [
        'Amb suids/òvids el principal perill és el verí; amb èquids/bòvids cal aproximar-se sempre per darrere i estirar per les potes posteriors.',
        'Amb suids/òvids el perill principal és l’estampida (preferir tanques, passadissos de conducció o elements dissuasius com sorolls/planxes); amb èquids/bòvids cal aproximar-se pel lateral fora de l’angle cec, usar eslingues adaptades i MAI arrossegar o manipular per les extremitats posteriors.',
        'Tant suids com èquids s’han d’hissar sempre pel coll amb eslingues fines i sense tapar els ulls.',
        'Només els cavalls poden donar coces; el bestiar boví mai dona coces laterals.'
      ],
      correctIndex: 1,
      explanation: 'Apartats 2.4.3–2.4.4: en suids i òvids el perill principal és l’estampida (manipulació directa només en joves o tècniques de granja; preferir tanques/passadissos/elements dissuasius). En èquids i bòvids cal aproximar-se pel lateral fora de l’angle cec (bovins coces també laterals), hissar amb eslingues adaptades i mai arrossegar per extremitats posteriors.'
    },
    {
      id: 'q16-8',
      difficulty: 'Difícil',
      question: "Quina part de l'espasa de la motoserra provoca el rebot (kickback) en tocar un obstacle, i quin percentatge aproximat del diàmetre s'ha de deixar a la frontissa durant un abatiment d'arbre?",
      options: [
        "La base de l'espasa prop del pinyó d'arrossegament | 50% del diàmetre (i s'acaba tallant del tot al final de la caiguda).",
        "El quart inferior de la punta de l'espasa | 25% del diàmetre (per evitar que el tronc es giri lateralment abans d'hora).",
        "El quart superior de la punta de l'espasa | 10% del diàmetre (que guia la caiguda i mai s'ha de tallar).",
        "La part central del carter inferior de la cadena | 5% del diàmetre (només en arbres inclinats cap a la via d'escapament)."
      ],
      correctIndex: 2,
      explanation: "El rebot (kickback) es produeix quan el quart superior de la punta de l'espasa toca fusta o un obstacle; en l'abatiment, cal deixar sempre una frontissa d'aproximadament el 10% del diàmetre sense tallar."
    },
    {
      id: 'q16-9',
      difficulty: 'Mitjà',
      question: "En un tall vertical d'abatiment d'un arbre (apartat 3.4.1 de MAN.ATXX.000), quina alçada de tronc s'ha de deixar per sobre del terra i per quin motiu?",
      options: [
        'Arran de terra (0 m), per evitar que tornin a créixer branques.',
        'De 2 metres, per servir de senyalització viària permanent.',
        'De 0,5 metres, perquè sigui més fàcil fer el tall direccional en falca.',
        'D’1 metre per sobre del terra, per facilitar la posterior retirada per part dels serveis municipals de jardineria (embragatge i extracció de la resta).'
      ],
      correctIndex: 3,
      explanation: "Apartat 3.4.1 de MAN.ATXX.000: cal deixar una alçada de tronc d'un metre per sobre del terra per facilitar la posterior retirada per part dels serveis municipals de jardineria, possibilitant l'embragatge i extracció de la resta."
    },
    {
      id: 'q16-10',
      difficulty: 'Mitjà',
      question: "Segons l'apartat 4.1 de MAN.ATXX.000, en quins DOS casos és legalment possible accedir a un domicili sense consentiment explícit del propietari?",
      options: [
        'Només quan hi ha petició verbal d’un veí o avís telefònic anònim al 112.',
        'En cas de perill potencial per a persones o béns, o per ordre o requeriment judicial.',
        'Exclusivament en incendis forestals declarats dins de la interfície urbana.',
        'En qualsevol assistència tècnica rutinària sense necessitat de documentar l’actuació.'
      ],
      correctIndex: 1,
      explanation: "Apartat 4.1 de MAN.ATXX.000: l'accés a un domicili sense consentiment explícit només és legalment possible en dos casos: 1) perill potencial per a persones o béns, i 2) ordre o requeriment judicial. En cas de dubte cal actuar amb presència policial i documentar sempre l'actuació."
    },
    {
      id: 'q16-11',
      difficulty: 'Fàcil',
      question: "Segons els apartats 5.1 i 5.2 de MAN.ATXX.000, com s'ha d'actuar davant d'una alarma antirobatori accidental i davant d'una alarma d'incendi sense risc real, i quin és l'objectiu del sanejament de façanes?",
      options: [
        'Tant les alarmes antirobatori com les d’incendi es manipulen sempre directament sense policia; el sanejament de façanes és una reparació definitiva.',
        'Alarma antirobatori: només es desconnecta a requeriment, sota responsabilitat i en presència de la policia competent; alarma d’incendi sense risc real: NO es manipula (es contacta amb central d’alarmes o propietat); sanejament de façanes: objectiu provisional fins a reparació definitiva.',
        'Les alarmes antirobatori no es poden desconnectar mai ni amb la policia present; en façanes no cal delimitar la zona de treball.',
        'L’alarma d’incendi sense risc real es desconnecta tallant el cable de l’altaveu exterior immediatament.'
      ],
      correctIndex: 1,
      explanation: "Segons §5.1–5.2: les alarmes antirobatori només es desconnecten a requeriment, sota responsabilitat i en presència policial; les d'incendi sense risc real NO es manipulen (contactar central o propietat); i el sanejament de façanes elimina el perill de forma provisional fins a reparació definitiva."
    },
    {
      id: 'q16-12',
      difficulty: 'Difícil',
      question: "Segons l'apartat 5.3 de MAN.ATXX.000 sobre neteja de calçada, quins són els dos riscos principals d'un vessament i com s'ha de gestionar la barreja absorbent-contaminant?",
      options: [
        "Risc d'incendi i risc radiològic; un cop absorbit, el residu es pot deixar a la calçada perquè ja perd el seu potencial contaminant.",
        "Seguretat viària (paviment lliscant) i contaminació ambiental (aigua i sòl); la barreja absorbent-contaminant manté el mateix potencial contaminant i s'ha de recollir i gestionar correctament (els grans vessaments = NRBQ).",
        "Només risc mediambiental; els vessaments grans sempre els gestionen els serveis municipals de jardineria.",
        "Només seguretat viària; els absorbents neutralitzen químicament els àcids i combustibles deixant-los innocu."
      ],
      correctIndex: 1,
      explanation: "Segons l'apartat 5.3, els dos riscos principals són la seguretat viària i la contaminació ambiental. La barreja absorbent-contaminant manté el mateix potencial contaminant i s'ha de retirar en sacs o contenidors; els grans vessaments corresponen a NRBQ."
    },
    {
      id: 'q16-13',
      difficulty: 'Mitjà',
      question: "Segons la classificació per urgència de l'apartat 4.2 de MAN.ATXX.000, quin tipus d'obertura correspon a un 'Rescat' (persona atrapada o amb símptomes mèdics, però conscient)?",
      options: [
        'Sempre obertura destructiva immediata enderrocant el marc i la porta.',
        'Tècnica ràpida amb dany mínim (mentre que en Salvament urgent és destructiva si cal, i en Treball no destructiva o accés alternatiu).',
        'No actuar fins passades 24 hores com en el cas dels gats.',
        'Només s’hi pot accedir mitjançant les tècniques de manipulació de bombins detallades al capítol 4 del manual.'
      ],
      correctIndex: 1,
      explanation: "Segons la taula de §4.2: Salvament urgent (persona inconscient/risc imminent) = obertura immediata destructiva si cal; Rescat (atrapada o símptomes mèdics però conscient) = tècnica ràpida amb dany mínim; Treball (sense risc immediat) = tècniques no destructives o accés alternatiu. (A més, el manual exclou explícitament les tècniques d'obertura, impartides presencialment.)"
    },
    {
      id: 'q16-14',
      difficulty: 'Mitjà',
      question: "En relació amb les intervencions amb animals (Capítol 2 de MAN.ATXX.000), quina de les afirmacions següents és INCORRECTA?",
      options: [
        'La captura química mitjançant dards anestèsics està reservada a veterinaris o personal acreditat.',
        'En un gat, cal evitar sempre l’ús del llaç de captura perquè hi ha un alt risc d’asfíxia.',
        'Els eixams d’abelles establerts en propietats privades sense afectació greu a tercers sempre els eliminen els bombers amb insecticida.',
        'En fauna salvatge, cal oferir una via de fugida i evitar la captura si no hi ha risc immediat.'
      ],
      correctIndex: 2,
      explanation: "Afirmació incorrecta: segons §2.4.8, els eixams establerts en propietats privades sense afectació greu a tercers es deriven a serveis apícoles especialitzats, i cal garantir la preservació de les colònies d'abelles sempre que sigui possible."
    },
    {
      id: 'q16-15',
      difficulty: 'Fàcil',
      question: "Quin element de seguretat de la motoserra s'activa automàticament per inèrcia en cas de rebot (kickback) i s'ha d'accionar sempre manualment abans d'engegar la màquina o caminar amb el motor en marxa?",
      options: [
        'El captador de cadena.',
        'El limitador de profunditat.',
        'El fre de cadena.',
        'El fiador de l’accelerador.'
      ],
      correctIndex: 2,
      explanation: "El fre de cadena bloqueja la cadena a l'instant tant manualment (amb el dors del canell esquerre) com per inèrcia davant d'un rebot."
    },
    {
      id: 'q16-16',
      difficulty: 'Difícil',
      question: "Ens trobem un tronc gruixut caigut que està en voladís (recolzat només per un extrem a un marge i l'altre extrem suspès a l'aire). On es troba la zona de compressió i com l'hem de tallar?",
      options: [
        'La compressió és a la cara superior (pel pes propi de la punta) → 1r tall d’1/3 per dalt i 2n tall de 2/3 per baix.',
        'La compressió és a la cara inferior (s’aixafa pel pes de la punta) → 1r tall d’1/3 per baix i 2n tall de 2/3 per dalt.',
        'Tot el tronc està sotmès a tracció pura sense zona comprimida → es talla d’un sol cop continu de dalt a baix.',
        'Tot el tronc està sotmès a compressió axial → es talla d’un sol cop continu de baix a dalt amb falca lateral.'
      ],
      correctIndex: 1,
      explanation: "En un voladís (a diferència d'un pont recolzat als dos extrems), la part SUPERIOR s'estira (tracció) i la part INFERIOR s'aixafa (compressió). Per tant, el 1r tall d'alleujament (1/3) es fa per BAIX (compressió) i el 2n tall (2/3) per DALT (tracció)."
    },
    {
      id: 'q16-17',
      difficulty: 'Mitjà',
      question: "Segons la tipologia de portes de l'apartat 4.3 de MAN.ATXX.000, quina diferència hi ha entre una porta Blindada i una porta Cuirassada?",
      options: [
        'La blindada és una porta interior de fullola molt feble; la cuirassada és de fusta massissa sense reforços.',
        'La blindada és de fusta massissa amb reforços metàl·lics puntuals i premarc parcialment metàl·lic; la cuirassada té estructura interior, premarc i marc totalment metàl·lics de gran resistència.',
        'Totes dues són portes exclusivament metàl·liques i només es diferencien en el tipus de pany (encastat vs. sobreposat).',
        'La cuirassada sempre s’obre fàcilment amb radiografia o làmina plàstica.'
      ],
      correctIndex: 1,
      explanation: "Segons §4.3 i §4.4 de MAN.ATXX.000: la porta blindada és de fusta massissa amb reforços metàl·lics puntuals (premarc parcialment metàl·lic), mentre que la cuirassada té estructura interior, marc i premarc totalment metàl·lics (evitar com a via primària si és possible)."
    },
    {
      id: 'q16-18',
      difficulty: 'Mitjà',
      question: "Segons l'apartat 2.6.1 de MAN.ATXX.000 sobre protecció personal amb animals, quin equip addicional cal afegir en intervencions apícoles amb risc elevat?",
      options: [
        'Únicament guants de jardineria lleugers i calçat esportiu.',
        'L’ús de l’Equip de Respiració Autònoma (ERA).',
        'Només una pantalla facial de malla sense guants.',
        'No es requereix cap mesura addicional més enllà de la gorra de parc.'
      ],
      correctIndex: 1,
      explanation: "Apartat 2.6.1 (Protecció personal): en intervencions generals amb animals s'empren guants resistents, ulleres de protecció, jaquetó i pantalons d'intervenció; en intervencions apícoles de risc elevat, cal afegir l'ús de l'ERA."
    }
  ]
};
