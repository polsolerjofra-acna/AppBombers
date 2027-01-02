export const tema15RescatUrba = {
  id: 'tema-33',
  number: 33,
  code: 'MAN.SVXX.000',
  title: 'Intervenció bàsica en rescat urbà',
  category: 'Manual Operatiu SGO — Treballs en Alçada, Cordes, Polispasts i Ascensors',
  estimatedMinutes: 50,
  importance: {
    title: "Radar d'Examen — Tema 33 (MAN.SVXX.000 V.1): Rescat Urbà (Alçada i Ascensors)",
    frequency: 'Molt Alta (4-6 preguntes fixes sobre RD 2177/2004 >2 m, cordes, polispasts, AEA i 3 sèries d’ascensors)',
    summary:
      "Manual de rescat urbà en 3 capítols: 3 tipologies (§1.3: intervencions en alçada, rescats en ascensors i altres tipus de salvament urbà), intervencions en alçada (RD 2177/2004 > 2 m, corda doble homologació EN 1891 A + EN 892, nusos, polispasts 2:1/3:1/6:1, SAS ≥ 2 punts i 6 modalitats, 10 maniobres §2.3, Retenció vs. Suspensió vs. Anticaigudes i seguretat AEA amb sistema MGO) i ascensors (Electromecànic vs. Hidràulic vs. MRL i activar ≥ 2 de les 3 sèries elèctriques).",
    hotTopics: [
      'Cap. 1-2.1: Les 3 tipologies (§1.3: 1. Intervencions en alçada, 2. Rescats en ascensors, 3. Altres tipus de salvament urbà) i marc legal (Llei 31/1995, RD 486/1997, RD 1215/1997 i RD 2177/2004 → treball en alçada a partir de > 2 METRES!).',
      'Cap. 2.2: Cordes de Bombers amb DOBLE HOMOLOGACIÓ (semiestàtica EN 1891 Tipus A + dinàmica simple EN 892), nusos (vuit doble, vuit simple de topall, ballestrinca o pardal, Prusik i Machard), politges i polispasts (2:1, 3:1 i 6:1) i SAS (6 modalitats, mínim 2 punts i angle < 60° / màx 120°).',
      'Cap. 2.3-2.4: Les 10 maniobres oficials en alçada (§2.3.1–2.3.10), els 3 sistemes de protecció contra caigudes (§2.4.1: Retenció, Sistema de suspensió i Anticaigudes [anella "A", alçada lliure]) i seguretat en AEA (§2.4.2: bomber a la torreta, motor aturat per moure’s pels trams assegurant-se amb el sistema MGO — Mosquetons de Gran Obertura — mans lliures).',
      'Cap. 3: Tipus d’ascensors (1. Electromecànic d’adherència amb contrapès, 2. Hidràulic amb pistó [amb la vàlvula manual d’emergència NOMÉS pot baixar!], 3. Sense cambra de màquines MRL Gearless) i la REGLA D’OR DE SEGURETAT EN ASCENSORS: activar com a mínim 2 de les 3 sèries elèctriques de seguretat (1. Clau triangular de porta de planta, 2. Botó STOP del fossat, 3. Botó STOP del sostre de cabina)!'
    ],
    traps: [
      'Parany de les cordes (2.2.1): La corda reglamentària de rescat de Bombers de la Generalitat té DOBLE HOMOLOGACIÓ (està certificada alhora com a corda semiestàtica Tipus A EN 1891 i com a corda dinàmica en simple EN 892)!',
      'Parany de l’ascensor hidràulic (3.1.2): Amb la maniobra manual de socors (botó o palanca vermella de la central hidràulica), un ascensor hidràulic NOMÉS es pot fer BAIXAR per gravetat (mai pujar manualment sense corrent)!',
      'Parany de les sèries d’ascensor (3.3): Abans d’entrar al forat, fossat o sostre d’un ascensor, és obligatori obrir/activar com a mínim 2 DE LES 3 SÈRIES ELÈCTRIQUES (porta de planta + STOP de fossat o STOP de sostre de cabina).'
    ]
  },
  pages: [
    {
      pageNumber: 1,
      shortLabel: 'Pàg. 1 · Cap. 1-2.2 Alçada i Cordes',
      title: '1–2.2. Marc Normatiu (> 2 m), Cordes (Doble Homologació), Nusos, Polispasts i SAS',
      subtitle: 'RD 2177/2004, corda semiestàtica + dinàmica, nusos autoblocants, polispasts (2:1, 3:1, 6:1) i ancoratges.',
      blocks: [
        {
          type: 'text',
          heading: '1–2.1. Les 3 Tipologies de Rescat Urbà i el Llindar Legal dels 2 Metres (RD 2177/2004)',
          paragraphs: [
            "El manual MAN.SVXX.000 (§1.3) estructura el rescat urbà en 3 tipologies oficials: 1) Intervencions en alçada, 2) Rescats en ascensors i 3) Altres tipus de salvament urbà (persones atrapades sota mobiliari, caigudes dins de patis o pous, atrapaments lleus en espais confinats com rebosts o trasters, etc.).",
            "El marc normatiu de seguretat es fonamenta en la Llei 31/1995 (LPRL), el RD 486/1997 (llocs de treball), el RD 1215/1997 (equips de treball) i el RD 2177/2004 (treballs temporals en alçada). DADA CLAU D'EXAMEN: S'entén legalment i operativament per treball en alçada qualsevol operació amb risc de caiguda a diferent nivell superior a 2 METRES (> 2 m)!"
          ]
        },
        {
          type: 'table',
          title: '2.2. Equipament Tècnic de Rescat en Alçada: Cordes, Nusos, Polispasts i SAS',
          subtitle: 'Especificacions tècniques oficials del Capítol 2 de MAN.SVXX.000',
          headers: ['Element Tècnic (Secció)', 'Característica Oficial al Manual MAN.SVXX.000', 'Detall i Càlcul d’Examen'],
          rows: [
            ['2.2.1. Cordes (Ànima + Camisa)', 'DADA CRÍTICA: La corda de rescat de Bombers té DOBLE HOMOLOGACIÓ: està certificada simultàniament com a corda SEMIESTÀTICA (UNE-EN 1891 Tipus A, baix allargament <5% per a ràpel, treball i hissat) i com a corda DINÀMICA EN SIMPLE (UNE-EN 892, capaç d’absorbir l’impacte d’una caiguda de factor alt!).', 'Parts: l’Ànima (nucli trenat interior que suporta el 80% de la resistència mecànica) i la Camisa o funda exterior (protegeix l’ànima del fregament i els raigs UV).'],
            ['2.2.2. Nusos Reglamentaris', '• Nus d’ancoratge / encordament: Nus del VUIT (i Vuit simple com a nus de topall).\n• Nus d’amarratge / bloqueig a estructura: BALLESTRINCA o pardal.\n• Nusos AUTOBLOCANTS (amb cordino sobre corda): PRUSIK i MACHARD.', 'Tot nus redueix la resistència nominal de la corda entre un 20% i un 50% (el nus del vuit és dels que menys resistència resta, conservant ~75-80%).'],
            ['2.2.3. Politges i Polispasts (Desmultiplicació)', '• Politja simple fixa (1:1): Només canvia la direcció de la corda; NO multiplica la força (per aixecar 100 kg cal estirar amb 100 kg).\n• Polispast 2:1 (1 politja mòbil a la càrrega): Divideix la força per 2 (per 100 kg estires 50 kg, cobrant 2 m de corda per pujar 1 m).\n• Polispast 3:1 (En "Z"): Divideix la força per 3 (per 120 kg estires 40 kg).\n• Polispast 6:1 (3:1 + 2:1 compost): Divideix la força per 6 (per 120 kg estires només 20 kg!).', 'Regla física: Si la politja es mou juntament amb la càrrega (politja mòbil), hi ha avantatge mecànic!'],
            ['2.2.4–2.2.5. Connectors i SAS (Sistema d’Ancoratge de Seguretat)', 'El SAS ha de tenir SEMPRE com a mínim 2 PUNTS D’ANCORATGE independents. 6 modalitats oficials (§2.2.5): SAS simple, SAS en línia, SAS triangulat, SAS de corda, SAS utilitzant un vehicle i SAS amb bomber.', 'Angle de la triangulació del SAS: òptim ≤ 60° (i MAI superar els 90°–120°, perquè a 120° cada punt suporta el 100% de la càrrega total!). Els mosquetons treballen sempre pel seu eix longitudinal amb la virolla tancada.']
          ],
          footnote: 'Memoritza: Treball en alçada > 2 metres | Corda de bombers = Doble homologació (Semiestàtica + Dinàmica simple) | SAS = mínim 2 punts d’ancoratge.'
        }
      ]
    },
    {
      pageNumber: 2,
      shortLabel: 'Pàg. 2 · Cap. 2.3-2.4 Maniobres i AEA',
      title: '2.3–2.4. Les 10 Maniobres en Alçada, Sistemes Contra Caigudes i Seguretat en AEA',
      subtitle: 'Retenció vs. Suspensió vs. Anticaigudes (anella A), factor de caiguda i ús de cordes en autoescala.',
      blocks: [
        {
          type: 'table',
          title: '2.4.1. Els 3 Sistemes de Protecció Contra Caigudes en Alçada (MAN.SVXX.000 Secció 2.4.1)',
          subtitle: 'Diferència essencial d’examen entre Retenció, Posicionament/Suspensió i Anticaigudes',
          headers: ['Sistema de Protecció', 'Objectiu i Funcionament Físic', 'Anella de l’Arnés i Redundància'],
          rows: [
            ['1. Sistema de RETENCIÓ (Limitació)', 'Impedeix físicament que el bomber arribi a la vora o zona on existeix el risc de caiguda (corda tensa més curta que la distància al precipici).', 'És el sistema més segur i prioritari perquè la caiguda és impossible (Factor de caiguda = 0).'],
            ['2. Sistema de SUSPENSIÓ', 'Manté el bomber subjectat en tensió de treball (amb les mans lliures) o penjat d’una corda de treball en un pla vertical.', 'Es connecta a l’anella ventral/esternal (EN 813/EN 358) i ÉS OBLIGATORI combinar-lo sempre amb una 2a corda independent de seguretat (sistema ANTICAIGUDES)!'],
            ['3. Sistema ANTICAIGUDES', 'No impedeix la caiguda, però L’ATURA de manera segura quan es produeix, limitant la força de xoc sobre el cos del bomber a < 6 kN (gràcies a l’absorbidor d’energia o corda dinàmica).', 'Es connecta EXCLUSIVAMENT a les anelles marcades amb la lletra "A" de l’arnés (anella esternal "A" o dorsal "A" segons UNE-EN 361). Exigeix calcular sempre l’ALÇADA LLIURE sota els peus perquè el bomber no piqui contra el terra mentre s’estira l’absorbidor!']
          ],
          footnote: 'Factor de Caiguda (FC = Altura de la caiguda / Longitud de corda disponible): va de 0 (ancoratge a sobre del cap, corda tensa) a 2 (ancoratge als peus, caiguda del doble de la longitud de la corda).'
        },
        {
          type: 'diagram',
          diagramType: 't33_arnes_anelles_abc',
          title: 'Esquema Visual: Les 3 Anelles de Subjecció de l’Arnès Integral (A, B i C)',
          caption: 'Anella A (Anticaigudes esternal/dorsal, EN 361) · Anella B (Ventral de suspensió/retenció, EN 813) · Anelles C (Laterals de posicionament, EN 358).'
        },
        {
          type: 'text',
          heading: '⚠️ No confondre! Retenció vs. Posicionament/Suspensió vs. Anticaigudes',
          paragraphs: [
            "• RETENCIÓ (Limitació): Impedeix físicament arribar a la vora (no hi pot haver caiguda; FC = 0). És el sistema més segur i prioritari.",
            "• POSICIONAMENT / SUSPENSIÓ: Manté el bomber en tensió o penjat amb mans lliures (anella ventral/esternal). Obliga SEMPRE a portar una 2a corda independent anticaigudes!",
            "• ANTICAIGUDES: No evita la caiguda, sinó que l'atura limitant el xoc a < 6 kN. Es connecta EXCLUSIVAMENT a les anelles 'A' (esternal o dorsal) i exigeix calcular el tirant d'aire sota els peus."
          ]
        },
        {
          type: 'text',
          heading: '2.3. Les 10 Maniobres Oficials (§2.3.1–2.3.10) i 2.4.2. Seguretat en Autoescala (AEA)',
          paragraphs: [
            "Les 10 maniobres oficials del manual són: 1) Elements de retenció (§2.3.1), 2) Progressió tipus escalada (§2.3.2), 3) Descens per corda / ràpel (§2.3.3), 4) Ascens per corda fixa (§2.3.4), 5) Progressió i assegurament amb sistema MGO — Mosquetons de Gran Obertura (§2.3.5), 6) Assegurament de víctima amb llitera o triangle (§2.3.6), 7) Sistema de politges / polispast (§2.3.7), 8) Rescat amb autoescala — cistella i/o llitera, incloent gruatge lleuger (§2.3.8), 9) Rescat amb escala colissa i/o de ganxos (§2.3.9) i 10) Ràpel del bomber (§2.3.10, punt fix en risc vital imminent).",
            "Seguretat en AEA (§2.4.2): per moure's pels trams de l'escala cal fer-ho amb el MOTOR ATURAT i assegurant-se amb el sistema MGO (Mosquetons de Gran Obertura, mantenint sempre un punt connectat i les mans lliures). En maniobres de càrrega o accés a plataforma s'ha d'aturar el motor, mantenir un bomber a la torreta, confirmar comunicacions i dur les eines en bosses penjades."
          ]
        },
        {
          type: 'mnemonic',
          variant: 'mnemonic',
          title: 'Regla Mnemotècnica · Sistema MGO i Seguretat en Autoescala (AEA)',
          acronym: 'MGO = Mosquetons de Gran Obertura  |  AEA: Bomber a TORRETA + MOTOR ATURAT + MGO (mans lliures)',
          trick:
            "• MGO NO és un mode de la màquina AEA: són els Mosquetons de Gran Obertura (doble cap d'ancoratge de progressió, mantenint sempre mínim 1 punt connectat).\n• Per moure's pels trams o en maniobres de càrrega/accés a plataforma: MOTOR ATURAT i assegurament amb sistema MGO.",
          example: 'Un bomber que puja pels trams de l’AEA ho fa amb el motor aturat, mans lliures i progressant assegurat amb els dos mosquetons de gran obertura (MGO).'
        }
      ]
    },
    {
      pageNumber: 3,
      shortLabel: 'Pàg. 3 · Cap. 3.1 Tipus d’Ascensors',
      title: '3.1. Intervencions en Ascensors: Electromecànics, Hidràulics (Només Baixen) i Gearless (MRL)',
      subtitle: 'Components mecànics, diferència en la maniobra manual d’emergència i rescat sense cambra.',
      blocks: [
        {
          type: 'table',
          title: '3.1.1–3.1.3. Comparativa Tècnica dels 3 Tipus d’Ascensors (MAN.SVXX.000 Capítol 3)',
          subtitle: 'Com funcionen i com es mou la cabina manualment en cas d’atrapament de persones',
          headers: ['Tipus d’Ascensor (Secció)', 'Mecanisme de Tracció', 'Com es Mou la Cabina en la Maniobra de Socors? (PARANY!)'],
          rows: [
            ['3.1.1. Ascensor Electromecànic d’Adherència (inclou inclinats/funiculars)', 'Motor elèctric + politja tractora + cables d’acer que uneixen la CABINA amb un CONTRAPÈS (el contrapès pesa igual que la cabina buida + el 50% de la càrrega màxima!).', 'A la cambra de màquines: 1) Tallar l’interruptor general de força (deixant encesa la llum de cabina!), 2) Obrir el fre mecànic amb la palanca i girar el VOLANT D’INÈRCIA a mà cap a la planta més propera.\n• ATENCIÓ: Si la cabina va buida o amb 1 sola persona, el CONTRAPÈS pesa més que la cabina → en alliberar el fre, la cabina PUJARÀ sola cap amunt!'],
            ['3.1.2. Ascensor Hidràulic (Pistó d’oli)', 'Central hidràulica amb dipòsit d’oli i grup bomba que impulsa oli a un pistó (directe o indirecte amb cables/politges). Generalment no necessita contrapès (tot i que algunes configuracions d’accionament indirecte poden incorporar-ne).', 'DADA CRÍTICA D’EXAMEN: A l’armari de la central hidràulica, prement el botó o vàlvula vermella de descens manual, l’oli retorna al dipòsit i la cabina NOMÉS POT BAIXAR per gravetat fins a la planta inferior (MAI es pot fer pujar amb la vàlvula d’emergència!).'],
            ['3.1.3. Ascensor Sense Cambra de Màquines (MRL / Gearless)', 'El motor compacte d’imants permanents (Gearless, sense reductor) està instal·lat a DINS mateix del forat superior de l’ascensor. L’armari de control se situa a la planta superior o en una planta intermèdia, depenent del fabricant i l’edifici.', 'Es mou des del quadre exterior mitjançant la botonera elèctrica de socors (alimentada per bateria SAI) o l’alliberament del fre a polsacions controlant els LED indicadors de nivell de planta.']
          ],
          footnote: 'Memoritza aquesta diferència: Electromecànic amb contrapès = pot pujar o baixar (si hi ha poc pes a la cabina, en obrir fre PUJA!) | Hidràulic = amb la vàlvula manual NOMÉS POT BAIXAR!'
        },
        {
          type: 'text',
          heading: '⚠️ No confondre! Electromecànic vs. Hidràulic vs. MRL (Gearless)',
          paragraphs: [
            "• ELECTROMECÀNIC (amb cambra de màquines): Té contrapès (cabina buida + 50% càrrega màxima). Si la cabina té poca càrrega (1 persona), en obrir el fre manualment la cabina tendirà a PUJAR sola!",
            "• HIDRÀULIC (pistó d'oli, generalment sense contrapès, tot i que algun d'indirecte pot dur-ne): Accionant la vàlvula vermella d'emergència, l'oli retorna al dipòsit i la cabina NOMÉS POT BAIXAR per gravetat (mai pujar manualment).",
            "• MRL (Gearless sense cambra de màquines): El motor és dins el forat superior i el quadre a la planta superior o en una planta intermèdia."
          ]
        },
        {
          type: 'visualGuide',
          code: 'MAN.SVXX.000 · §3.1',
          title: 'Els 3 Tipus d’Ascensors i Esquema d’Adherència',
          imageSrc: '/manual-figures/t33_tipus_ascensors.jpg',
          imageAlt: 'Fotografies dels 3 tipus d’ascensors (adherència, hidràulic i MRL) i esquema de politja amb contrapès',
          sourceLabel: 'Imatge oficial: MAN.SVXX.000 v.1 (pàg. 15) — Rescat Urbà',
          metrics: [
            { value: 'Adherència', label: 'Politja + contrapès' },
            { value: 'Hidràulic', label: 'Només baixa per gravetat' },
            { value: 'MRL', label: 'Sense cambra de màquines' }
          ],
          example: 'En un ascensor d’adherència, el contrapès pot fer pujar la cabina en alliberar el fre manualment; en canvi, un ascensor hidràulic només baixa accionant la vàlvula de descens.',
          keyPoint: 'Abans de moure cabina o obrir portes, acciona com a mínim 2 de les 3 sèries elèctriques de seguretat!'
        }
      ]
    },
    {
      pageNumber: 4,
      shortLabel: 'Pàg. 4 · Cap. 3.2-3.3 Rescat i 3 Sèries',
      title: '3.2–3.3. Maniobres de Rescat en Ascensors i la Regla de les 3 Sèries Elèctriques de Seguretat',
      subtitle: 'Comunicació, anivellament de cabina i obligació d’activar mínim 2 de les 3 sèries elèctriques.',
      blocks: [
        {
          type: 'text',
          heading: '3.3. Regla d’Or en Ascensors: Activar Mínim 2 de les 3 Sèries Elèctriques',
          paragraphs: [
            "Abans que cap bomber entri al forat de l'ascensor, al fossat inferior o pugi al sostre de la cabina, cal tallar la força motriu i bloquejar qualsevol moviment obrint com a mínim 2 DE LES 3 SÈRIES ELÈCTRIQUES DE SEGURETAT:",
            "1) Sèrie 1: Obertura i bloqueig d'una porta exterior de planta (clau triangular). 2) Sèrie 2: Botó vermell STOP del fossat inferior. 3) Sèrie 3: Botó vermell STOP del sostre de cabina."
          ]
        },
        {
          type: 'mnemonic',
          variant: 'mnemonic',
          title: '3.3. Regla Mnemotècnica · Les 3 Sèries Elèctriques de Seguretat en Ascensors',
          acronym: 'ACTIVAR MÍNIM 2 DE LES 3 SÈRIES:  1. Porta de Planta  +  2. STOP del Fossat  +  3. STOP del Sostre de Cabina',
          trick:
            "• 1. Porta de planta oberta/bloquejada (clau triangular) + 2. STOP del fossat + 3. STOP del sostre de cabina.\n• Regla obligatòria abans d'accedir al forat o sostre: mínim 2 de les 3 sèries obertes (a més de tallar força general).",
          example: 'Si el tribunal pregunta: "Quantes sèries elèctriques de seguretat s’han d’activar com a mínim abans d’accedir al forat o sostre d’un ascensor?", la resposta exacta del manual és: Com a mínim 2 de les 3 sèries!'
        },
        {
          type: 'table',
          title: '3.2. Protocol Pas a Pas de Rescat de Persones Atrapades en Cabina (MAN.SVXX.000 Secció 3.2)',
          subtitle: 'Prioritat absoluta d’anivellar la cabina amb una planta abans d’obrir portes',
          headers: ['Pas del Protocol', 'Acció Operativa dels Bombers', 'Norma de Seguretat Crítica'],
          rows: [
            ['1. Localització i Comunicació', 'Localitzar a quina planta està aturada la cabina, parlar amb els ocupants per tranquil·litzar-los, demanar-los que s’allunyin de les portes i valorar si hi ha urgència mèdica.', 'NO obrir de cop la porta de planta amb la clau triangular sense mirar primer amb llanterna on és la cabina (pot no ser darrere la porta i caure al buit!).'],
            ['2. Tall de Força (Conservant Enllumenat)', 'Accedir a la cambra de màquines o quadre MRL i desconnectar l’interruptor general trifàsic de força motriu.', 'Mantenir connectat el circuit monofàsic d’enllumenat de cabina i ventilació per no deixar les víctimes a les fosques!'],
            ['3. Anivellament de la Cabina (Prioritari)', 'Moure la cabina fins a deixar-la A NIVELL DE PLANTA (amb volant manual en electromecànic, vàlvula de descens en hidràulic o botonera de socors en MRL).', 'REGLA D’OR: Sempre és molt més segur moure la cabina fins a anivellar-la amb un replà que treure persones a través d’un desnivell entre plantes!'],
            ['4. Extracció amb Desnivell (Si la cabina està clavada per l’encunyament del paracaigudes)', 'Si el paracaigudes mecànic s’ha encunyat a les guies i la cabina no es pot moure, només s’extreuen els ocupants si l’obertura lliure és segura.', 'RISC MORTAL DEL FORAT INFERIOR: Si la cabina ha quedat més alta que el replà de la planta, queda un BUIT OBERT SOTA LA CABINA cap al fossat! ÉS OBLIGATORI tapar i bloquejar físicament aquest forat inferior (amb tauler, escala o bomber assegurat) abans de treure cap víctima perquè no rellisqui i caigui pel forat sota la cabina!']
          ],
          footnote: 'En extracció amb cabina desnivellada per sobre del replà: tapar SEMPRE el buit inferior sota el faldó de la cabina per evitar que la víctima caigui al forat!'
        }
      ]
    },
    {
      pageNumber: 5,
      isSummary: true,
      shortLabel: 'Pàg. 5 · 📌 Resum 1/2 (Xifres)',
      title: 'Resum Final (1/2): Taula Mestra de Xifres, Normes i Polispasts (MAN.SVXX.000)',
      subtitle: 'Totes les dades numèriques de treballs en alçada, cordes, polispasts i ascensors en una sola taula.',
      blocks: [
        {
          type: 'table',
          title: 'Síntesi Numèrica i Normativa Imprescindible — Tema 33 (Rescat Urbà)',
          subtitle: 'Les 14 dades exactes del manual MAN.SVXX.000 que has de clavar al test',
          headers: ['Concepte / Sistema', 'Valor Oficial Exacte (MAN.SVXX.000)', 'Clau per a l’Examen'],
          rows: [
            ['1. Les 3 Tipologies de Rescat Urbà (§1.3)', '1. Intervencions en alçada | 2. Rescats en ascensors | 3. Altres tipus de salvament urbà', 'Classificació del Capítol 1 del manual'],
            ['2. Llindar legal de Treball en Alçada', '> 2 metres d’alçada amb risc de caiguda (RD 2177/2004)', 'Marc legal: Llei 31/1995, RD 486/1997, RD 1215/1997 i RD 2177/2004'],
            ['3. Homologació de la Corda de Bombers', 'DOBLE HOMOLOGACIÓ: Semiestàtica (EN 1891 A) + Dinàmica simple (EN 892)', 'Combina baix allargament en treball i absorció en caiguda'],
            ['4. Pèrdua de resistència d’una corda per un Nus', 'Entre el 20% i el 50% de pèrdua', 'Ancoratge: Vuit (i vuit simple de topall) | Amarratge: Ballestrinca o pardal'],
            ['5. Nusos Autoblocants del Manual', 'Nus PRUSIK i Nus MACHARD (amb cordino auxiliar)', 'Bloqueig sota tensió i lliscament quan s’allibera la càrrega'],
            ['6. Avantatge Mecànic dels Polispasts', 'Politja fixa = 1:1 | Polispast simple = 2:1 | En "Z" = 3:1 | Compost = 6:1', 'Amb un 3:1 per hissar 120 kg només cal fer 40 kg de força'],
            ['7. SAS (6 modalitats, §2.2.5)', 'Mínim 2 punts independents (simple, en línia, triangulat, corda, vehicle, bomber)', 'Angle òptim ≤ 60° (prohibit superar 90°–120°)'],
            ['8. Nombre de Maniobres en Alçada al Manual', '10 maniobres estandarditzades (§2.3.1–2.3.10)', 'Inclou sistema MGO, gruatge lleuger AEA i ràpel del bomber'],
            ['9. Els 3 Sistemes Contra Caigudes (§2.4.1)', '1. Retenció | 2. Sistema de suspensió | 3. Anticaigudes', 'El sistema Anticaigudes es connecta SEMPRE a una anella "A"'],
            ['10. Factor de Caiguda (FC = h / L)', 'Entre 0 (ancoratge a dalt, corda tensa) i 2 (ancoratge als peus)', 'Força de xoc màxima admissible sobre el cos < 6 kN'],
            ['11. Seguretat en AEA (§2.4.2)', 'Bomber a la torreta | Motor aturat per moure’s pels trams | Sistema MGO (mans lliures)', 'MGO = Mosquetons de Gran Obertura (mai deixar els 2 punts lliures)'],
            ['12. Pes del Contrapès d’Ascensor Electromecànic', 'Pes Cabina buida + 50% de la Càrrega Màxima', 'Si hi ha 1 sola persona a la cabina, en obrir fre la cabina PUJA!'],
            ['13. Maniobra Manual en Ascensor Hidràulic', 'Amb la vàlvula manual d’emergència NOMÉS POT BAIXAR', 'L’oli retorna al tanc per gravetat; mai pot pujar manualment'],
            ['14. Sèries Elèctriques de Seguretat en Ascensor', 'Activar MÍNIM 2 de les 3 sèries (1. Porta planta | 2. STOP fossat | 3. STOP sostre)', 'Obligatori abans d’entrar al forat, fossat o sostre de cabina']
          ],
          footnote: 'Pàgina 1 de 2 del Resum Executiu del Tema 33 (MAN.SVXX.000).'
        }
      ]
    },
    {
      pageNumber: 6,
      isSummary: true,
      shortLabel: 'Pàg. 6 · 📌 Resum 2/2 (Paranys)',
      title: 'Resum Final (2/2): Regles Crítiques en Alçada i Ascensors i Paranys d’Examen',
      subtitle: 'Les 5 preguntes trampa que el tribunal planteja sobre MAN.SVXX.000.',
      blocks: [
        {
          type: 'mnemonic',
          variant: 'mnemonic',
          title: 'Els 5 Paranys del Tribunal al Tema 33 (Rescat Urbà)',
          acronym: 'DOBLE HOMOLOGACIÓ | RETENCIÓ vs ANTICAIGUDES (A) | AEA MOTOR ATURAT | HIDRÀULIC NOMÉS BAIXA | 2 DE 3 SÈRIES',
          trick:
            "1) CORDA DE BOMBERS: Doble homologació (Semiestàtica EN 1891 Tipus A + Dinàmica simple EN 892).\n2) PROTECCIÓ CONTRA CAIGUDES (§2.4.1): Retenció (impedeix caure, FC=0) | Sistema de suspensió (requereix 2a corda anticaigudes) | Anticaigudes (anella 'A', calcula alçada lliure).\n3) AEA (§2.4.2): bomber a la torreta + MOTOR ATURAT per moure's pels trams + sistema MGO (Mosquetons de Gran Obertura, mans lliures).\n4) ASCENSORS: Electromecànic amb poca càrrega PUJA en obrir fre; Hidràulic amb vàlvula manual NOMÉS BAIXA.\n5) 3 SÈRIES ASCENSOR: Cal activar-ne mínim 2 de 3 (Porta planta, STOP fossat, STOP sostre cabina).",
          example: 'Si un bomber puja al sostre d’una cabina d’ascensor: obre i bloqueja la porta de planta (Sèrie 1) i prem el botó STOP del sostre de cabina (Sèrie 3) → ja té 2 de les 3 sèries activades!'
        }
      ]
    }
  ],
  quiz: [
    {
      id: 'q33-1',
      difficulty: 'Fàcil',
      question: "Segons el Reial Decret 2177/2004 i l'apartat 2.1 del manual MAN.SVXX.000, a partir de quina alçada amb risc de caiguda a diferent nivell es considera reglamentàriament un 'treball en alçada'?",
      options: [
        'A partir d’1 metre',
        'A partir de 2 metres (> 2 m)',
        'A partir de 3,5 metres',
        'A partir de 5 metres'
      ],
      correctIndex: 1,
      explanation: 'Es considera treball en alçada qualsevol operació amb risc de caiguda superior a 2 metres.'
    },
    {
      id: 'q33-2',
      difficulty: 'Mitjà',
      question: "Quina característica d'homologació tenen les cordes del paquet de rescat en alçada de Bombers de la Generalitat segons l'apartat 2.2.1 del manual MAN.SVXX.000?",
      options: [
        'Són cordes metàl·liques d’acer galvanitzat trenat per resistir el fregament sobre arestes vives d’estructures urbanes.',
        'Tenen doble homologació: estan certificades simultàniament com a corda semiestàtica i com a corda dinàmica en simple.',
        'Són cordes auxiliars estirpables (cordinos de 6 mm d’aramida) homologades únicament per a sistemes de retenció i polispasts.',
        'Estan certificades exclusivament com a cordes semiestàtiques tipus B per a rescat aquàtic i treballs en espais confinats.'
      ],
      correctIndex: 1,
      explanation: "El manual destaca que la corda de rescat de Bombers disposa de doble homologació (semiestàtica + dinàmica simple)."
    },
    {
      id: 'q33-3',
      difficulty: 'Mitjà',
      question: "Segons l'apartat 2.4.2 del manual MAN.SVXX.000, quines mesures de seguretat són obligatòries en moure's pels trams o operar amb l'Autoescala Automàtica (AEA)?",
      options: [
        'Mantenir el motor en marxa al ralentí accelerat mentre el bomber puja pels trams sense assegurar-se.',
        'Moure’s pels trams amb el motor aturat i assegurant-se amb el sistema MGO (Mosquetons de Gran Obertura) mantenint sempre les mans lliures, i disposar d’un bomber a la torreta.',
        'Desplegar només els 2 estabilitzadors del costat de treball i mantenir la torreta desocupada.',
        'Utilitzar un sol mosquetó simple sense doblar el punt d’ancoratge durant la progressió.'
      ],
      correctIndex: 1,
      explanation: "Apartat 2.4.2 de MAN.SVXX.000: MGO significa Mosquetons de Gran Obertura (sistema de progressió i assegurament). Per moure’s pels trams de l’AEA cal fer-ho amb el motor aturat i assegurant-se amb el sistema MGO mantenint les mans lliures, i sempre amb un bomber a la torreta."
    },
    {
      id: 'q33-4',
      difficulty: 'Difícil',
      question: "En una intervenció de rescat en un ascensor HIDRÀULic avariat sense corrent, cap a on es pot moure la cabina accionant la vàlvula manual d'emergència de la central hidràulica? I cap a on tendirà a moure's un ascensor ELECTROMECÀNIC amb contrapès si s'allibera el fre amb una sola persona a dins?",
      options: [
        'L’ascensor hidràulic NOMÉS es pot fer pujar accionant la bomba manual; en canvi, l’electromecànic amb poca càrrega tendirà a BAIXAR pel pes propi de la cabina i dels cables.',
        'L’ascensor hidràulic NOMÉS es pot fer baixar per gravetat; en canvi, l’electromecànic amb poca càrrega a dins tendirà a PUJAR perquè el contrapès pesa més que la cabina.',
        'Tant l’ascensor hidràulic com l’electromecànic amb una sola persona tendiran sempre a PUJAR cap a l’última planta en obrir la vàlvula o el fre mecànic.',
        'Cap dels dos tipus d’ascensor es pot moure manualment sense subministrament elèctric trifàsic, ja que els sistemes de seguretat bloquegen el pistó i el motor.'
      ],
      correctIndex: 1,
      explanation: "En l'ascensor hidràulic la vàlvula manual retorna oli al tanc i la cabina només pot baixar; en l'electromecànic el contrapès equival a la cabina + 50% de la càrrega, de manera que amb 1 sola persona el contrapès pesa més i fa pujar la cabina."
    },
    {
      id: 'q33-5',
      difficulty: 'Difícil',
      question: "Segons l'apartat 3.3 de seguretat en ascensors del manual MAN.SVXX.000, quantes i quines són les sèries elèctriques de seguretat que cal activar per assegurar l'immobilització de l'aparell abans d'accedir al forat o al sostre de cabina?",
      options: [
        'N’hi ha prou amb activar 1 sola sèrie de seguretat: prémer el botó d’STOP o d’alarma interior de la cabina abans d’obrir la porta exterior.',
        'Cal activar com a mínim 2 de les 3 sèries elèctriques de seguretat: 1) Porta exterior de planta (clau triangular), 2) STOP del fossat i 3) STOP del sostre de cabina.',
        'Cal activar obligatòriament totes 4 sèries existents: interruptor general de força, porta del portal, botó de pànic interior i final de cursa superior.',
        'No cal activar sèries elèctriques si l’ascensor és electromecànic: n’hi ha prou amb tallar els cables de tracció amb cisalla hidràulica des de la cambra de màquines.'
      ],
      correctIndex: 1,
      explanation: "La regla de seguretat del manual exigeix activar com a mínim 2 de les 3 sèries elèctriques: enclavament de porta de planta, STOP del fossat i STOP del sostre de cabina."
    },
    {
      id: 'q33-6',
      difficulty: 'Mitjà',
      question: "Quines dues parts formen una corda de rescat (i quin percentatge de resistència aporta el nucli), quin nus reglamentari s'usa per a ancoratge/encordament i quin percentatge de resistència fa perdre qualsevol nus a la corda?",
      options: [
        "Ànima (nucli interior, 80% de la resistència) i Camisa (funda exterior) | Nus del vuit | Tot nus redueix la resistència nominal entre un 20% i un 50%.",
        "Filaments d'acer (50% de la resistència) i recobriment de PVC | Nus pla | Un nus reglamentari augmenta la resistència nominal de la corda fins a un 20%.",
        "Camisa (funda exterior, 80% de la resistència) i Ànima (nucli interior, 20%) | Nus ballestrinca | Els nusos homologats no provoquen cap pèrdua de resistència.",
        "Ànima trenada (60% de la resistència) i Camisa impermeable (40%) | Nus Prusik | Qualsevol nus redueix la resistència nominal únicament entre un 5% i un 10%."
      ],
      correctIndex: 0,
      explanation: "L'ànima suporta el 80% de la resistència mecànica i la camisa la protegeix del fregament i els raigs UV. El nus d'ancoratge/encordament és el del vuit i qualsevol nus resta entre un 20% i un 50% de resistència."
    },
    {
      id: 'q33-7',
      difficulty: 'Mitjà',
      question: "Si hem d'hissar una càrrega de 120 kg, quanta força hem d'aplicar teòricament amb una politja simple fixa (1:1), amb un polispast en 'Z' (3:1) i amb un polispast compost (6:1)?",
      options: [
        '1:1 = 60 kg (divideix per 2) | 3:1 = 30 kg | 6:1 = 10 kg.',
        '1:1 = 120 kg (sense avantatge) | 3:1 = 60 kg | 6:1 = 30 kg.',
        '1:1 = 120 kg (només canvia direcció) | 3:1 = 40 kg | 6:1 = 20 kg.',
        '1:1 = 240 kg (duplica per fregament) | 3:1 = 80 kg | 6:1 = 40 kg.'
      ],
      correctIndex: 2,
      explanation: "Una politja fixa (1:1) no desmultiplica (120 kg). Un polispast 3:1 divideix la força per 3 (120 ÷ 3 = 40 kg) i un polispast compost 6:1 la divideix per 6 (120 ÷ 6 = 20 kg)."
    },
    {
      id: 'q33-8',
      difficulty: 'Difícil',
      question: "En un Sistema d'Ancoratge de Seguretat (SAS) muntat en triangulació sobre un mínim de 2 punts independents, quin és l'angle òptim recomanat i què passa si l'angle arriba als 120°?",
      options: [
        'L’angle òptim és de 120°–150°, perquè a 120° cadascun dels dos punts d’ancoratge suporta únicament el 25% de la càrrega total.',
        'L’angle de triangulació és indiferent per a la càrrega suportada sempre que els dos mosquetons de l’ancoratge tinguin la virolla tancada.',
        'L’angle òptim és de 90°, ja que a 120° la càrrega es reparteix exactament a la meitat (50% sobre cada un dels dos punts d’ancoratge).',
        'L’angle òptim és ≤ 60° (no superar mai els 90°–120°), perquè a 120° cadascun dels dos punts d’ancoratge acaba suportant el 100% de la càrrega total.'
      ],
      correctIndex: 3,
      explanation: "El SAS requereix mínim 2 punts independents amb triangulació d'angle òptim ≤ 60°; a 120°, per descomposició vectorial, cada ancoratge suporta el 100% de la càrrega total."
    },
    {
      id: 'q33-9',
      difficulty: 'Difícil',
      question: "Quin dels tres sistemes de protecció contra caigudes (Retenció, Posicionament/Suspensió i Anticaigudes) s'ha de connectar exclusivament a les anelles marcades amb la lletra 'A' de l'arnés i quina exigència té el treball en suspensió?",
      options: [
        'L’Anticaigudes es connecta a l’anella "A" (esternal o dorsal, limitant xoc < 6 kN i calculant l’alçada lliure); el de Posicionament/Suspensió s’ha de combinar sempre amb una 2a corda independent anticaigudes.',
        'El de Retenció es connecta exclusivament a l’anella "A" (dorsal, limitant la força de xoc a < 12 kN); el de Posicionament/Suspensió pot treballar amb una sola corda semiestàtica sense necessitat de redundància.',
        'Tots tres sistemes s’han de connectar obligatòriament a les anelles laterals de posicionament lumbar de l’arnés, i el treball en suspensió no requereix cap segona corda si l’ancoratge té dos punts.',
        'El sistema Anticaigudes impedeix físicament arribar a la vora del precipici (factor de caiguda 0), mentre que el de Posicionament es connecta a l’anella dorsal "A" sense calcular el tirant d’aire.'
      ],
      correctIndex: 0,
      explanation: "Només el sistema Anticaigudes va a les anelles 'A' (EN 361) i exigeix calcular el tirant d'aire/alçada lliure. El sistema de Posicionament/Suspensió (anella ventral/esternal) sempre necessita una 2a corda de seguretat anticaigudes."
    },
    {
      id: 'q33-10',
      difficulty: 'Mitjà',
      question: "Quines són les 3 tipologies de rescat urbà que recull l'apartat 1.3 de MAN.SVXX.000 i entre quins valors oscil·la el Factor de Caiguda (FC = altura caiguda / longitud corda)?",
      options: [
        '1) Incendis en edificis d’altura, 2) Rescats forestals i 3) Rescat aquàtic | FC entre 1 i 10.',
        '1) Treballs en façanes, 2) Grues torre i 3) Bastides tubulars | FC sempre igual a 5.',
        '1) Intervencions en alçada, 2) Rescats en ascensors i 3) Altres tipus de salvament urbà | FC entre 0 (ancoratge a sobre) i 2 (ancoratge als peus).',
        '1) Accidents viaris, 2) Riscos NRBQ i 3) Allaus de neu | FC entre -1 i +1.'
      ],
      correctIndex: 2,
      explanation: "Segons §1.3 de MAN.SVXX.000, les 3 tipologies són: intervencions en alçada, rescats en ascensors i altres tipus de salvament urbà. El Factor de Caiguda va de 0 a 2."
    },
    {
      id: 'q33-11',
      difficulty: 'Mitjà',
      question: "En el protocol de rescat d'ocupants atrapats dins la cabina d'un ascensor (apartat 3.2), què cal tallar i què cal mantenir encès a la cambra de màquines, i quina és la prioritat abans d'obrir portes?",
      options: [
        'Tallar tant la força motriu trifàsica com l’enllumenat interior de cabina, i evacuar els ocupants per la trapa del sostre encara que la cabina estigui anivellada a planta.',
        'Obrir la porta exterior de planta immediatament amb la clau triangular sense tallar l’interruptor de força, i fer saltar els ocupants abans d’anivellar la cabina.',
        'Mantenir connectat l’interruptor general trifàsic de força per conservar els frens elèctrics, i fer baixar sempre la cabina fins al fossat inferior abans d’obrir portes.',
        'Desconnectar l’interruptor general trifàsic de força deixant connectat l’enllumenat/ventilació de cabina, i prioritzar sempre anivellar la cabina amb una planta abans d’obrir portes.'
      ],
      correctIndex: 3,
      explanation: "S'ha de tallar la força motriu trifàsica mantenint el circuit d'enllumenat i ventilació de cabina, i prioritzar l'anivellament de la cabina amb un replà abans d'evacuar els ocupants."
    },
    {
      id: 'q33-12',
      difficulty: 'Difícil',
      question: "Si en un ascensor el paracaigudes mecànic s'ha encunyat i la cabina ha quedat aturada MÉS ALTA que el replà de la planta (sense poder anivellar-la), quina mesura de seguretat crítica és obligatòria abans de treure les víctimes? I on es troba el motor en un ascensor MRL (Gearless)?",
      options: [
        'Fer sortir les víctimes ràpidament d’una en una saltant cap al replà sense necessitat de cobrir el buit inferior | En un MRL (sense cambra de màquines) el motor compacte és sempre en un soterrani annex al fossat.',
        'Tapar i bloquejar físicament el buit obert que queda sota la cabina cap al fossat (amb tauler, escala o bomber assegurat) | En un MRL (sense cambra de màquines) el motor compacte és dins del propi forat superior i el quadre a la planta superior o en una planta intermèdia.',
        'Retirar el faldó metàl·lic inferior de la cabina amb una palanca per ampliar l’espai lliure de sortida cap al replà | En un MRL no hi ha quadre de maniobra perquè tota la gestió és mecànica dins la cabina.',
        'Desactivar totes les sèries elèctriques de seguretat i obrir el fre manual perquè la cabina baixi per gravetat | El motor d’un ascensor MRL funciona sempre mitjançant un pistó d’oli hidràulic sense contrapès.'
      ],
      correctIndex: 1,
      explanation: "Quan la cabina queda per sobre del replà hi ha risc mortal de caiguda pel buit inferior cap al fossat, per la qual cosa és obligatori tapar-lo físicament abans de rescatar ningú. En els MRL (Gearless), el motor és dins del forat i l'armari de maniobra al replà superior."
    },
    {
      id: 'q33-13',
      difficulty: 'Difícil',
      question: "Respecte als tres sistemes de protecció contra caigudes en alçada (Retenció, Posicionament/Suspensió i Anticaigudes) del manual MAN.SVXX.000, assenyala quina afirmació és INCORRECTA:",
      options: [
        "El sistema de retenció (limitació) impedeix físicament que el bomber arribi a la zona amb risc de caiguda i treballa amb factor de caiguda 0.",
        "El sistema de posicionament o suspensió s'ha de combinar obligatòriament amb una segona corda independent de seguretat (sistema anticaigudes).",
        "El sistema anticaigudes es connecta exclusivament a les anelles marcades amb la lletra 'A' (esternal o dorsal) i limita la força de xoc a menys de 6 kN.",
        "El sistema de retenció es connecta exclusivament a l'anella dorsal 'A' i la seva funció és aturar la caiguda un cop el bomber ja ha caigut al buit."
      ],
      correctIndex: 3,
      explanation: "És incorrecte: aquesta definició correspon al sistema ANTICAIGUDES. El sistema de RETENCIÓ impedeix arribar al precipici perquè no hi pugui haver caiguda."
    },
    {
      id: 'q33-14',
      difficulty: 'Mitjà',
      question: "Un bomber treballa en alçada ancorat a l'alçada dels peus amb un cap d'ancoratge amb absorbidor d'energia d'1 metre de longitud. Si pateix una caiguda vertical de 2 metres, quin és el Factor de Caiguda (FC) i quina força màxima de xoc sobre el cos garanteix el sistema anticaigudes?",
      options: [
        "FC = 0,5 (longitud corda 1 m ÷ altura caiguda 2 m) | Força de xoc màxima limitada a < 12 kN (no cal verificar el tirant d'aire).",
        "FC = 2 (altura caiguda 2 m ÷ longitud corda 1 m) | Força de xoc limitada a < 6 kN (calculem també l'alçada lliure sota els peus).",
        "FC = 1 (altura caiguda 2 m ÷ doble tram de corda) | Força de xoc limitada a < 15 kN (amb absorbidor tèxtil desplegat).",
        "FC = 0 (en portar absorbidor d'energia el factor s'anul·la) | Força de xoc limitada a < 6 kN sense necessitat de calcular l'alçada lliure."
      ],
      correctIndex: 1,
      explanation: "FC = Altura de caiguda / Longitud de corda disponible = 2 m / 1 m = 2 (factor màxim). Els sistemes anticaigudes limiten la força d'impacte a < 6 kN i exigeixen verificar el tirant d'aire (alçada lliure) sota els peus."
    },
    {
      id: 'q33-15',
      difficulty: 'Fàcil',
      question: "En la tècnica de nusos reglamentaris (§2.2.2 de MAN.SVXX.000), quin nus s'usa per a amarratge a una estructura, quin com a nus de topall i quins dos són autoblocants?",
      options: [
        "Amarratge = Ballestrinca o pardal | Nus de topall = Vuit simple | Autoblocants = Prusik i Machard.",
        "Amarratge = Prusik | Nus de topall = Nus pla | Autoblocants = Ballestrinca i vuit.",
        "Amarratge = Machard | Nus de topall = Ballestrinca | Autoblocants = Nus del vuit i vuit simple.",
        "Tots els nusos augmenten un 25% la resistència nominal de la corda."
      ],
      correctIndex: 0,
      explanation: "Apartat 2.2.2 de MAN.SVXX.000: ballestrinca o pardal = amarratge; nus de vuit simple = topall; Prusik i Machard = autoblocants amb cordino; nus del vuit = ancoratge/encordament."
    },
    {
      id: 'q33-16',
      difficulty: 'Mitjà',
      question: "En un ascensor electromecànic d'adherència amb cambra de màquines aturat entre la planta 3 i la planta 4 amb una única persona de 65 kg a dins, s'accedeix a la cambra de màquines, es talla la força i s'obre manualment el fre mecànic. Cap a on tendirà a moure's la cabina per si sola?",
      options: [
        "Sempre baixarà fins al fossat perquè el pes combinat de la cabina i una persona de 65 kg supera sempre el pes del contrapès.",
        "Tendirà a PUJAR cap amunt, perquè el contrapès està equilibrat per a la cabina buida + el 50% de la càrrega màxima i pesa més que la cabina amb una sola persona.",
        "No es mourà en cap direcció en alliberar el fre mecànic, perquè la fricció de les guies manté la cabina bloquejada fins que no entra més càrrega.",
        "S'activarà automàticament la vàlvula vermella de retorn d'oli hidràulic i la cabina descendirà suaument fins a quedar anivellada amb la planta 3."
      ],
      correctIndex: 1,
      explanation: "En un ascensor electromecànic el contrapès pesa com la cabina buida més el 50% de la càrrega nominal. Amb només 1 persona a dins, el contrapès pesa més i, en alliberar el fre, la cabina tendeix a PUJAR."
    },
    {
      id: 'q33-17',
      difficulty: 'Difícil',
      question: "Respecte al protocol d'actuació i seguretat en rescats d'ascensors (apartats 3.2 i 3.3 de MAN.SVXX.000), quina afirmació és INCORRECTA?",
      options: [
        "Abans d'entrar al forat, fossat o sostre de cabina és obligatori activar com a mínim 2 de les 3 sèries elèctriques (porta exterior de planta, STOP del fossat i STOP del sostre de cabina).",
        "En desconnectar l'interruptor general trifàsic de força motriu, cal mantenir connectat el circuit monofàsic d'enllumenat i ventilació de la cabina.",
        "És molt més segur anivellar primer la cabina amb un replà de planta que extreure els ocupants a través d'un desnivell.",
        "Si s'ha de fer una extracció amb la cabina més alta que el replà perquè el paracaigudes s'ha encunyat, cal obrir la porta ràpidament sense tapar el buit inferior perquè els ocupants saltin fora."
      ],
      correctIndex: 3,
      explanation: "És incorrecte: quan la cabina queda més alta que el replà s'obre un buit mortal cap al fossat sota el faldó de la cabina, i és OBLIGATORI tapar-lo i bloquejar-lo físicament (amb tauler, escala o bomber assegurat) abans de treure cap víctima."
    },
    {
      id: 'q33-18',
      difficulty: 'Mitjà',
      question: "Per hissar una llitera amb un pes total de 180 kg mitjançant un polispast compost 6:1 muntat amb politges mòbils sense considerar fregaments, quina força teòrica s'ha d'aplicar a la corda i quants metres de corda cal cobrar per pujar la càrrega 2 metres?",
      options: [
        "Força = 90 kg | Longitud de corda = 4 metres.",
        "Força = 60 kg | Longitud de corda = 6 metres.",
        "Força = 30 kg (180 ÷ 6) | Longitud de corda = 12 metres (2 m × 6).",
        "Força = 180 kg | Longitud de corda = 2 metres."
      ],
      correctIndex: 2,
      explanation: "Un polispast 6:1 divideix la força necessària per 6 (180 ÷ 6 = 30 kg), però a canvi cal recollir 6 vegades més longitud de corda respecte al desplaçament de la càrrega (2 m × 6 = 12 m)."
    }
  ]
};
