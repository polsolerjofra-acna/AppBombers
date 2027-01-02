export const tema1TeoriaFoc = {
  id: 'tema-8',
  number: 8,
  code: 'MAN.GRAL.008',
  title: 'Teoria del foc i agents extintors',
  category: 'Manual Operatiu SGO — Fonaments del Foc',
  estimatedMinutes: 50,
  importance: {
    title: "Radar d'Examen — Tema 8 (MAN.GRAL.008 V.1): Teoria del Foc i Extinció",
    frequency: 'Molt Alta (5-7 preguntes fixes a cada convocatòria)',
    summary:
      "Manual de 13 capítols que defineix tota la fisicoquímica de l'incendi. Estudia els 6 blocs teòrics seguint l'índex oficial del PDF i repassa les 2 últimes pàgines (Pàg. 7 i 8) amb el Resum Executiu de totes les xifres i paranys d'examen.",
    hotTopics: [
      'Cap. 2-4: Velocitat de combustió (§3.1.1: lenta sense flama, ràpida amb flama, explosió: deflagració >1 m/s subsònica vs. detonació supersònica amb ona de xoc) i Triangle vs. Tetraedre.',
      'Cap. 5-8: Estat físic (§5.1) i reacció al foc / Euroclasses EN-13501-1 (§5.2), punts d’inflamació/combustió/autoignició, LII-LSI, % d’O₂ (≥16% flama, <14% extinció flama, 5–8% brases; 24% ×2 i 40% ×4) i ILC vs. ILV.',
      'Cap. 9-10: Transmissió (Conducció, Convecció, Radiació T⁴), cicle de propagació en 4 passos (§9.2) i efectes en Acer (pèrdua ràpida des de 300 °C, pràcticament inútil >550–600 °C), Formigó (Spalling) i Fusta.',
      'Cap. 11-12: Flashover (tant en bona ventilació com en ventilació limitada) vs. Backdraft (reignició explosiva per entrada d’O₂), gasos (CO, HCN, CO₂) i Boil-over (§13.2.1).',
      'Cap. 13: Mecanismes d’extinció, classes UNE-EN 2 (A, B, C, D, F — §13.2), Aigua (1 L → 1.700 L vapor a 100 °C), Escuma (baixa ≤20:1, mitjana 20:1–200:1, alta >200:1; 3F/FFF; prohibició PFAS/AFFF/FFFP 4/07/2025), Pols (10-20 µm) i Gasos (sufocació vs. inhibició).'
    ],
    traps: [
      'Confondre Deflagració (> 1 m/s però subsònica, sense ona de xoc d’alta energia) amb Detonació (supersònica, creant una potent ona de xoc).',
      'Confondre Punt d’Inflamació o Flash Point (no manté flama de forma continuada) amb Punt de Combustió o Fire Point (manté la flama de forma continuada) i Autoignició (sense font externa).',
      'Data normativa del manual: prohibició d’escumes amb PFAS (AFFF i FFFP) a partir del 4 de juliol de 2025.'
    ]
  },
  pages: [
    {
      pageNumber: 1,
      shortLabel: 'Pàg. 1 · Cap. 1-4 Combustió',
      title: '1–4. Reaccions d’Oxidació, Velocitat de Combustió, Triangle i Tetraedre',
      subtitle: 'Naturalesa REDOX del foc, classificació per velocitat i comburent, i els 4 factors del foc.',
      blocks: [
        {
          type: 'text',
          heading: '1–3. Reaccions d’Oxidació-Reducció i Tipus de Combustió',
          paragraphs: [
            "El foc és la manifestació visual i tèrmica d'una reacció química d'oxidació-reducció (REDOX) fortament exotèrmica entre una substància reductora (el combustible, que s'oxida perdent electrons) i una substància oxidant (el comburent, generalment l'O₂, que es redueix guanyant electrons). L'incendi és un foc no controlat en l'espai ni en el temps.",
            "Segons la quantitat de comburent disponible (secció 3.1.2), la combustió és COMPLETA quan hi ha suficient O₂ i els productes s'oxiden al seu grau màxim (CO₂, H₂O, SO₂; flama blavosa i poc fum), o INCOMPLETA quan hi ha dèficit d'O₂, generant productes parcialment oxidats, tòxics i inflamables (monòxid de carboni CO, sutge C, cianur d'hidrogen HCN; flama groga/ataronjada).",
            "Oxidació termita (reacció aluminotèrmica): és una reacció REDOX fortament exotèrmica entre un metall molt reductor (alumini en pols, Al) i un òxid metàl·lic oxidant (habitualment òxid de ferro(III), Fe₂O₃): 2 Al + Fe₂O₃ → Al₂O₃ + 2 Fe + calor (superant els 2.500 ºC). Com que l'oxigen ja forma part de l'òxid metàl·lic, NO necessita oxigen atmosfèric per cremar: no es pot extingir per sufocació (CO₂ o escuma) i l'aigua pot descompondre's tèrmicament generant hidrogen explosiu.",
            "Reacció EXOTÈRMICA vs. ENDOTÈRMICA: Tota combustió és una reacció EXOTÈRMICA (allibera calor al medi, ΔH < 0). En canvi, la piròlisi dels sòlids i el canvi d'estat de l'aigua líquida a vapor són processos ENDOTÈRMICS (absorbeixen calor del medi, ΔH > 0), fet que permet extingir per refredament."
          ]
        },
        {
          type: 'table',
          title: '3.1.1. Classificació de les Combustions segons la Velocitat de Propagació',
          subtitle: 'Classificació exacta del manual MAN.GRAL.008 (§3.1.1)',
          headers: ['Tipus de Combustió', 'Velocitat del Front', 'Ona de Xoc / Pressió', 'Característiques i Exemples'],
          rows: [
            ['1. Combustió lenta', 'Molt baixa (sense flama visible)', 'Nul·la', 'Despreniment de calor molt gradual, sense flama visible (soca/brasa, cigarreta).'],
            ['2. Combustió ràpida', 'Velocitat moderada (amb flama)', 'Sense augment brusc destructiu', 'El que coneixem com a foc, amb flama, calor i llum intenses.'],
            ['3. Explosió — Deflagració', '> 1 m/s però inferior a la velocitat del so en el medi (subsònica)', 'Pressió notable per expansió ràpida de gasos calents, sense ona de xoc d’alta energia', 'Augment brusc de temperatura, volum i pressió (ex.: explosió de núvol de gas o pols).'],
            ['3. Explosió — Detonació', 'Supersònica (superior a la velocitat del so en el medi)', 'Potent i destructiva ona de xoc', 'Tota la massa del combustible entra gairebé instantàniament en combustió.']
          ],
          footnote: 'Diferència clau de MAN.GRAL.008 §3.1.1: Deflagració = > 1 m/s però subsònica (sense ona de xoc d’alta energia) | Detonació = supersònica (amb potent ona de xoc).'
        },
        {
          type: 'easy',
          title: '4. Triangle del Foc (3 costats) vs. Tetraedre del Foc (4 cares)',
          metaphor:
            'El Triangle del Foc és un tamboret de 3 potes que explica com comença una brasa; el Tetraedre és una piràmide de 4 cares que explica com es manté viva una flama.',
          explanation:
            "• TRIANGLE DEL FOC (Combustió sense flama / incandescència o brasa): 1) Combustible + 2) Comburent + 3) Energia d'activació (Calor).\n• TETRAEDRE DEL FOC (Combustió amb flama, que sempre es produeix en fase gasosa): afegeix el 4t element: la REACCIÓ EN CADENA (transmissió de radicals lliures OH*, H*, O* entre molècules que autoalimenta la flama).",
          takeaway: 'Sense Reacció en Cadena no hi ha flama (només brasa). La pols química ABC i els gasos halogenats ataquen directament aquesta 4a cara!'
        },
        {
          type: 'diagram',
          title: 'Corba d’Evolució d’un Incendi Interior (Ignició → Flashover → ILV → Backdraft)',
          diagramType: 'fire_tetrahedron_curve',
          caption:
            'Fases tèrmiques d’un incendi confinat: transició d’incendi limitat pel combustible (ILC) a incendi limitat per la ventilació (ILV) després del flashover (~500-600 °C) i risc de backdraft en fase de decaïment.'
        },
        {
          type: 'mnemonic',
          title: 'Regles Mnemotècniques · Redox (PORC/GROC) i Fases vs. Etapes',
          acronym: 'PORC (Combustible) · GROC (Comburent) | Fases → Foc · Etapes → Equips',
          trick:
            '• REDOX: PORC = el combustible Perd electrons, s’Oxida i actua com a agent Reductor. GROC = el comburent Guanya electrons, es Redueix i actua com a agent Oxidant.\n• FASES vs. ETAPES: Fases → Foc (F: Actiu, Estabilitzat, Controlat i Extingit) | Etapes → Equips d’extinció (E: Actiu/Atac, Remat i Rereguarda).',
          example:
            'Si a l’examen pregunten per l’evolució del foc parlen de FASES (F: Actiu, Estabilitzat, Controlat, Extingit); si pregunten per la feina dels bombers parlen d’ETAPES (E: Actiu/Atac, Remat, Rereguarda).'
        }
      ]
    },
    {
      pageNumber: 2,
      shortLabel: 'Pàg. 2 · Cap. 5-7 Combustibles',
      title: '5–7. Combustibles, Classes de Foc UNE-EN 2, Punts Crítics i LII/LSI',
      subtitle: 'Paràmetres tèrmics (Flash Point, Fire Point, Autoignició), rang d’inflamabilitat, comburents i fonts d’ignició.',
      blocks: [
        {
          type: 'text',
          heading: '5.1. Estat Físic i 5.2. Reacció al Foc (Euroclasses EN-13501-1)',
          paragraphs: [
            "• §5.1 Segons l'estat físic (a temperatura i pressió ambient): 1) Gasosos (ja en fase gasosa, propagació molt ràpida i risc d'explosió: metà, propà, butà, hidrogen, acetilè), 2) Líquids (el que crema són els vapors que desprenen: gasolina, dièsel, alcohol, querosè, olis de cuina) i 3) Sòlids (es fonen i emeten vapors com cera/plàstics, o pateixen piròlisi com fusta, paper, carbó).",
            "• §5.2 Segons la reacció al foc dels materials: No combustibles/incombustibles (roca, vidre, ceràmica, metalls en massa), Combustibles (fusta, cartró, plàstics, gasoil), Inflamables (alcohol, acetona) i Molt inflamables (gasolina, gas natural, cel·luloide, porexpan, pols de farina/sucre glaç). En construcció s'apliquen les Euroclasses (norma EN-13501-1)."
          ]
        },
        {
          type: 'table',
          title: '13.2. Classificació Europea de Focs segons Norma UNE-EN 2 (A, B, C, D, F)',
          subtitle: 'Recollida a la secció 13.2 del manual MAN.GRAL.008 (no inclou Classe L ni Classe E)',
          headers: ['Classe de Foc', 'Naturalesa del Combustible', 'Exemples Típics', 'Agent Extintor més Adeqüat'],
          rows: [
            ['Classe A', 'Sòlids (generalment orgànics) que formen brases', 'Fusta, paper, cartró, carbó, teixits, palla, plàstics que deixen brases', 'Aigua (raig/polvoritzada amb humectant), escuma, pols ABC'],
            ['Classe B', 'Líquids inflamables o sòlids liquables', 'Gasolina, gasoil, olis, dissolvents, alcohols, pintures, vernissos, quitrà, ceres', 'Escuma física, pols ABC/BC, gasos (CO₂/agents nets)'],
            ['Classe C', 'Gasos inflamables', 'Propà, butà, gas natural (metà), acetilè, hidrogen', 'Tallar subministrament / pols ABC o BC / gasos'],
            ['Classe D', 'Metalls combustibles', 'Magnesi, alumini, sodi, potassi, titani, zirconi', 'Pols química especial Classe D. MAI aigua!'],
            ['Classe F (abans K)', 'Olis i greixos d’origen animal o vegetal en aparells de cuina', 'Restaurants i cuines industrials (alt punt d’autoignició)', 'Agents per saponificació: transformen el greix en SABÓ no combustible (trampa: no és «solidificar» ni emulsió aquosa!)']
          ],
          footnote: 'Nota literal del manual (§13.2): NO existeix una Classe E de focs elèctrics (l’electricitat no crema; hi ha focs A, B, C... amb presència d’electricitat). La norma UNE-EN 2 tampoc defineix cap Classe L.'
        },
        {
          type: 'table',
          title: '5.3. Paràmetres Fisicoquímics dels Combustibles (Definició Literal MAN.GRAL.008)',
          subtitle: 'Els 6 indicadors que determinen la perillositat d’un líquid o gas inflamable',
          headers: ['Paràmetre', 'Definició Exacta (MAN.GRAL.008)', 'Detall / Exemple Operatiu'],
          rows: [
            ['1. Punt d’Inflamació (Flash Point)', 'Tª mínima a la qual un combustible emet prou vapors per formar una barreja inflamable amb l’aire que s’encén momentàniament amb font externa, però la flama no es manté de forma continuada i s’apaga.', 'Gasolina < -20 °C | Gasoil 60 °C | Alcohol etílic 12 °C | Acetona -19 °C | Aiguarràs 35 °C.'],
            ['2. Punt de Combustió (Fire Point)', 'Tª mínima (sempre lleugerament superior al punt d’inflamació, normalment uns pocs graus més alt) a la qual emet prou vapors per mantenir la combustió (flama) de forma continuada un cop encesa amb font externa.', 'Sòlids i líquids (no aplica a gasos).'],
            ['3. Punt d’Autoinflamació o Autoignició', 'Tª a la qual un combustible s’encén espontàniament SENSE necessitat de cap font d’ignició externa (aplica a sòlids, líquids i gasos).', 'Gasolina ≈ 220 °C | Gasoil 220–300 °C | Alcohol etílic 370 °C | Acetona 465 °C | Metà 540 °C | Propà 465 °C | Butà 360 °C | Hidrogen 560 °C | Acetilè 350 °C.'],
            ['4. LII i LSI (Rang d’Inflamabilitat)', 'LII (Límit Inferior) = % mínim en volum (sota el LII és massa pobra). LSI (Límit Superior) = % màxim (sobre el LSI és massa rica i falta O₂).', 'Propà: 2,1%–9,5% | Butà: 1,8%–8,4% | Gasolina: 1,4%–7,6% | Metà: 5%–15% | CO: 12,5%–74% | Hidrogen: 4%–75%.'],
            ['5. Densitat Relativa de Vapor (d)', 'Relació entre la massa d’un volum de gas/vapor i el mateix volum d’aire a la mateixa T i P (Aire = 1).', 'd < 1 puja al sostre (H₂ ≈ 0,07, Metà ≈ 0,55) | d ≈ 1 (CO ≈ 0,97) | d > 1 baixa a terra (Propà ≈ 1,55, Butà ≈ 2,0, Gasolina ≈ 3–4, Acetona ≈ 2,0, Toluè ≈ 3,1).'],
            ['6. Poder Calorífic (PCI)', 'Quantitat d’energia (calor) alliberada per la combustió completa d’una unitat de massa (MJ/kg).', 'Hidrogen 120 | Metà 50 | Propà 46,3 | Butà 45,7 | Gasolina 44 | Gasoil 43 | Polietilè 43 | Fusta de pi seca 18,5 MJ/kg.']
          ],
          footnote: 'Els punts d’inflamació i combustió només apliquen a sòlids i líquids; l’autoinflamació aplica a sòlids, líquids i gasos (taula §5.3.1).'
        },
        {
          type: 'text',
          heading: '6. Comburents i 7. Fonts d’Ignició (4 orígens)',
          paragraphs: [
            "6. Comburents: L'aire sec conté aproximadament un 21% d'O₂. La majoria de materials necessiten almenys un 16% d'oxigen per mantenir una flama. Alguns compostos porten oxigen integrat a la seva estructura química (càtodes de bateries d'ió liti en Thermal Runaway, nitrats com nitrat d'amoni, clorats, peròxids) i existeixen altres comburents gasosos (clor Cl₂, o nitrogen N₂ amb alumini/magnesi).",
            "7. Fonts d'ignició: Es classifiquen en 4 orígens: 1) Tèrmiques (flames obertes, materials incandescents, superfícies calentes, soldadura/oxitall i fenòmens naturals: radiació solar concentrada i els llamps), 2) Mecàniques (fricció/fregament i guspires mecàniques per impacte), 3) Elèctriques (sobrecàrregues, curtcircuits, guspires elèctriques, arcs voltaics i descàrregues d'electricitat estàtica) i 4) Químiques (reaccions exotèrmiques i combustió espontània)."
          ]
        },
        {
          type: 'visualGuide',
          code: 'MAN.GRAL.008 · §5.3',
          title: 'Rang d’Inflamabilitat (LII / LSI)',
          imageSrc: '/manual-figures/t08_rang_inflamabilitat.jpg',
          imageAlt: 'Corba d’intensitat de combustió en funció de la concentració de gasos entre LII i LSI',
          sourceLabel: 'Imatge oficial: MAN.GRAL.008 v.1 (pàg. 12) — Teoria del Foc',
          metrics: [
            { value: '< LII', label: 'Mescla massa pobra (no crema)' },
            { value: 'LII – LSI', label: 'Rang inflamable / explosiu' },
            { value: '> LSI', label: 'Mescla massa rica (falta O₂)' }
          ],
          example: 'El metà té un rang del 5% al 15% en aire; una concentració del 2% no crema per manca de combustible, i una del 25% no crema per excés de gas (fins que entri aire!).',
          keyPoint: 'Si puja la temperatura, el LII baixa i el LSI puja → el rang d’inflamabilitat s’amplia!'
        }
      ]
    },
    {
      pageNumber: 3,
      shortLabel: 'Pàg. 3 · Cap. 8-9 Calor i O₂',
      title: '8–9. Condicionants de la Combustió (O₂, ILC/ILV) i Transmissió de Calor',
      subtitle: 'Efectes del % d’oxigen, incendis limitats pel combustible vs. ventilació i llei de Stefan-Boltzmann (T⁴).',
      blocks: [
        {
          type: 'table',
          title: '8.1. Efectes de la Concentració d’Oxigen (O₂) sobre el Foc',
          subtitle: 'Escala crítica de percentatges d’oxigen en aire (MAN.GRAL.008 Seccions 4.1, 6 i 8.1)',
          headers: ['% d’Oxigen (O₂) en Aire', 'Comportament de la Combustió', 'Detall Operatiu / Manual'],
          rows: [
            ['> 21% (Atm. rica en oxigen)', 'Accelera la velocitat de combustió, intensitat de flames i Tª; amplia el rang LII-LSI (sobretot el LSI).', '24% O₂ → velocitat ×2 | 40% O₂ → velocitat ×4! Materials com llana d’acer o pols d’Al cremen vivament.'],
            ['21% (Atmosfera normal)', 'Combustió ordinària amb flama i brasa.', 'Aire atmosfèric normal.'],
            ['≥ 16%', 'Mínim necessari en la majoria de focs per mantenir una flama (§4.1 i §6).', 'En reduir-se per sota del 21%, disminueixen la intensitat i la mida de les flames.'],
            ['< 14%', 'Per la majoria de combustibles, s’extingeix la flama (§8.1.2).', 'Però una baixa [O₂] no garanteix l’extinció total del foc!'],
            ['5% – 8%', 'Els materials poden continuar cremant sense flama (foc latent / brases).', 'Risc greu en espais confinats: segueix la piròlisi i una entrada sobtada d’aire pot causar Backdraft!']
          ],
          footnote: 'Memoritza MAN.GRAL.008: ≥ 16% O₂ per mantenir la flama en la majoria de focs | < 14% O₂ s’extingeix la flama | 5–8% O₂ persisteixen brases (foc latent) | 24% → ×2 i 40% → ×4.'
        },
        {
          type: 'text',
          heading: '8.2–8.5. Superfície/Massa, Humitat, Temperatura i Ventilació (ILC vs. ILV)',
          paragraphs: [
            "• Relació Superfície/Massa (8.2): Com més dividit està un sòlid (encenalls o pols en suspensió vs. tronc massís), més superfície està en contacte amb l'O₂ i més ràpid crema (la pols en suspensió arriba a deflagrar).\n• Humitat (8.3): L'aigua continguda al combustible (especialment en forestal) absorbeix calor per evaporar-se (539 cal/g), retardant la ignició.",
            "• Ventilació — ILC (8.4): Un incendi en les seves fases inicials o a l'aire lliure és un Incendi Limitat pel Combustible (ILC): té O₂ de sobres i la seva evolució depèn del combustible disponible.",
            "• Ventilació — ILV (8.4): Quan l'incendi es desenvolupa dins d'un recinte tancat i consumeix l'oxigen (< 15% O₂), passa a ser un Incendi Limitat per la Ventilació (ILV): queden molts gasos de piròlisi calents per sobre del LSI esperant que algú obri una porta o finestra per inflamar-se (risc de Backdraft!)."
          ]
        },
        {
          type: 'table',
          title: '9.1. Els 3 Mecanismes de Transmissió de la Calor',
          subtitle: 'Conducció, Convecció i Radiació (Secció 9.1 de MAN.GRAL.008)',
          headers: ['Mecanisme', 'Física del Transport', 'Llei i Impacte en l’Incendi'],
          rows: [
            ['9.1.1. Conducció', 'Contacte directe molècula a molècula sense desplaçament significatiu de matèria (principal en sòlids).', 'Parets, bigues metàl·liques o conductes que escalfen combustibles al costat oposat. No és el mecanisme més important en incendis.'],
            ['9.1.2. Convecció', 'Moviment real d’un fluid calent (gasos o líquids) per diferència de densitat.', 'Capa de fums calents al sostre que s’estén horitzontalment i es propaga per portes, finestres, escales i conductes.'],
            ['9.1.3. Radiació', 'Ones electromagnètiques en línia recta i en totes direccions; NO necessita medi material (viatja pel buit).', 'Llei de Stefan-Boltzmann: potència proporcional a la quarta potència de la Tª absoluta (T⁴) i inversament proporcional al quadrat de la distància (1/d²). Un dels mecanismes més importants!']
          ],
          footnote: 'El manual MAN.GRAL.008 §9.1 només estableix 3 mecanismes de transmissió de calor: conducció, convecció i radiació (la projecció de partícules enceses es tracta dins el pas 4 de §9.2!).'
        },
        {
          type: 'text',
          heading: '9.2. Cicle de Propagació en 4 Passos Seqüencials (MAN.GRAL.008)',
          paragraphs: [
            "1) Transmissió de calor: els combustibles adjacents reben calor, principalment per radiació (flames i gasos calents) i per convecció (contacte amb gasos de combustió calents).",
            "2) Augment de la temperatura: la calor rebuda eleva la temperatura del combustible no cremat.",
            "3) Emissió de gasos combustibles: el combustible s'escalfa i allibera vapors i gasos inflamables per piròlisi o evaporació.",
            "4) Ignició dels gasos: s'encenen per contacte directe amb la flama, per autoignició (si assoleixen la temperatura d'autoignició) o per projecció de partícules enceses (brases arrossegades pel vent, degoteig de materials fosos encesos o caiguda de materials encesos col·lapsats)."
          ]
        }
      ]
    },
    {
      pageNumber: 4,
      shortLabel: 'Pàg. 4 · Cap. 10 Materials',
      title: '10. Efectes de la Temperatura en els Materials Constructius',
      subtitle: 'Comportament estructural de l’acer (300 °C / 550 °C), el formigó (Spalling) i la fusta davant del foc.',
      blocks: [
        {
          type: 'text',
          heading: '10.1. Dilatació Tèrmica i Pèrdua de Capacitat Portant',
          paragraphs: [
            "Tots els materials experimenten dilatació tèrmica en escalfar-se. Si un element estructural (com una biga d'acer) té els extrems encastats i no es pot dilatar lliurement, exerceix empentes horitzontals enormes que poden tombar pilars o murs de càrrega, o bé es vincla (pandeig) i col·lapsa."
          ]
        },
        {
          type: 'table',
          title: '10.2. Comparativa Oficial de Comportament al Foc: Acer vs. Formigó vs. Fusta',
          subtitle: 'Temperatures crítiques i fenòmens de col·lapse (Capítol 10 de MAN.GRAL.008)',
          headers: ['Material Constructiu', 'Temperatures Crítiques', 'Comportament i Fenomen Característic', 'Risc per al Bomber'],
          rows: [
            ['Acer estructural', '300 °C (pèrdua ràpida) | > 550–600 °C (pràcticament inútil)', 'Perd ràpidament la seva capacitat de càrrega a partir dels 300 °C i esdevé pràcticament inútil per sobre dels 550–600 °C. Gran dilatació tèrmica i deformació.', 'Col·lapse estructural per debilitament i deformació o empenta lateral sobre murs i unions.'],
            ['Formigó armat', '> 300 °C (microfissures) | > 500 °C (descomposició hidròxid càlcic)', 'Baixa conductivitat tèrmica (protegeix l’armadura), però pateix SPALLING (esclats o desconxats explosius de la capa superficial pel vapor d’aigua atrapat als porus).', 'Quan salta el recobriment per Spalling, les barres d’acer interiors queden nues al foc i l’estructura cau ràpidament.'],
            ['Fusta (Massissa)', '~200-280 °C (piròlisi) | ~300 °C (carbonització)', 'És combustible (Classe A), però la capa exterior de carbó vegetal formada (~0,6-0,8 mm/min) actua com a excel·lent AÏLLANT tèrmic que protegeix el nucli sa interior.', 'Comportament molt previsible en bigues gruixudes, però les unions metàl·liques fallen abans que la fusta.']
          ],
          footnote: 'Segons MAN.GRAL.008 §10.2: l’acer perd ràpidament la seva capacitat de càrrega a partir dels 300 °C i esdevé pràcticament inútil a temperatures superiors als 550–600 °C.'
        }
      ]
    },
    {
      pageNumber: 5,
      shortLabel: 'Pàg. 5 · Cap. 11-12 Fenòmens',
      title: '11–12. Fenòmens Extrems (Flashover, Backdraft, BLEVE, Boil-over) i Gasos',
      subtitle: 'Desenvolupament d’incendis en interiors, explosions físiques/químiques i toxicitat de productes.',
      blocks: [
        {
          type: 'table',
          title: '11. Fenòmens Extrems: Backdraft vs. Flashover (i Boil-over de §13.2.1)',
          subtitle: 'Nota: el Capítol 11 de MAN.GRAL.008 tracta exclusivament Backdraft i Flashover; Boil-over es descriu a §13.2.1 (BLEVE, Slop-over i Froth-over no figuren al Cap. 11)',
          headers: ['Fenomen Extrem', 'Definició i Règim (ILC / ILV)', 'Indicadors i Valors Crítics', 'Actuació Operativa'],
          rows: [
            ['Flashover (§11.2)', 'Transició ràpida d’un incendi localitzat a totalment desenvolupat on totes les superfícies combustibles s’encenen gairebé alhora per acumulació de calor i radiació. Pot produir-se TANT en espais amb bona ventilació COM amb ventilació limitada (en aquests, una entrada d’aire pot accelerar-lo!).', 'Elevada càrrega de foc i combustibles amb baix punt d’ignició; radiació intensa dels gasos del sostre i flames (orientativament ~500–600 °C i ~20 kW/m²).', 'Refredament dels gasos del sostre amb aigua polvoritzada i mantenir-se ajupit sota el pla neutre.'],
            ['Backdraft (§11.1)', 'Reignició explosiva d’un incendi en fase de ventilació limitada (compartiment tancat sense flama activa però amb gasos de piròlisi calents) quan s’obre una porta o finestra i entra oxigen sobtadament.', 'Fum espès i sense moviment de color marronós o groguenc, "respiracions" a les escletxes (fum pulsant).', 'Controlar la ventilació abans d’obrir; evitar aportació sobtada i no controlada d’aire.'],
            ['Boil-over (§13.2.1)', 'En focs de líquids inflamables menys densos que l’aigua continguts en recipients (hidrocarburs), l’aigua d’extinció s’enfonsa al fons sota el combustible, se sobreescalfa per sobre de 100 °C sense bullir per la pressió hidroestàtica del combustible superior, i en baixar el nivell del combustible bull de cop i projecta el combustible en flames fora del recipient.', 'Es produeix de cop, massivament i sense senyals d’avís quan baixa la pressió del combustible sobre l’aigua sobreescalfada.', 'Evitar projectar aigua a l’interior de recipients amb hidrocarburs menys densos que l’aigua.'],
            ['BLEVE / Slop-over / Froth-over (Annex complementari)', 'Conceptes complementaris fora del Cap. 11 de MAN.GRAL.008: BLEVE = explosió física de líquid sobreescalfat en recipient tancat a pressió; Slop-over/Froth-over = vessaments o espumejos per contacte d’aigua amb líquid/asfalt calent.', 'No es desenvolupen al Cap. 11 del manual oficial.', 'En risc de BLEVE, refrigerar la fase gas de la cisterna des de lluny.']
          ],
          footnote: 'FLASHOVER (§11.2) = fenomen tèrmic (radiació i calor), possible tant en bona ventilació com en ventilació limitada | BACKDRAFT (§11.1) = reignició explosiva per entrada d’O₂ en fase de ventilació limitada | BOIL-OVER (§13.2.1) = aigua d’extinció sobreescalfada >100 °C sota hidrocarbur menys dens.'
        },
        {
          type: 'table',
          title: '12. Productes de la Combustió: Els 3 Gasos Tòxics Principals i el Fum',
          subtitle: 'Mecanisme toxicològic i origen de cada gas (Capítol 12 MAN.GRAL.008)',
          headers: ['Producte', 'Propietats Físiques', 'Mecanisme de Toxicitat i Origen'],
          rows: [
            ['Monòxid de Carboni (CO)', 'Incolor, inodor, insípid, inflamable (LII 12,5% - LSI 74%), d ≈ 0,97.', 'Asfixiant químic: s’uneix a l’hemoglobina formant Carboxihemoglobina (COHb) amb una afinitat 200-250 VEGADES superior a l’O₂! Es forma en tota combustió incompleta.'],
            ['Àcid Cianhídric (HCN)', 'Incolor, olor d’ametlles amargues, molt volàtil i inflamable.', 'Asfixiant cel·lular fulminant (inhibeix el citocrom oxidasa; 20-30 vegades més tòxic que el CO). Prové de cremar plàstics amb nitrogen: poliuretà (escuma de sofàs/matalassos), niló, llana, acrílics.'],
            ['Diòxid de Carboni (CO₂)', 'Incolor, inodor, no inflamable, més pesant que l’aire (d ≈ 1,52).', 'En concentracions moderades pot ser lleugerament tòxic (mal de cap, falta de concentració, somnolència); a concentracions extintores és extremadament perillós tant per la seva TOXICITAT DIRECTA (mal de cap, desorientació, pèrdua de consciència) com per desplaçar l’O₂ (asfíxia).'],
            ['Fum i Fibrociment', 'Suspensió de partícules sòlides (sutge C) i gotes líquides en gasos.', 'Redueix visibilitat i irrita vies. En cobertes de fibrociment (uralita), el foc fa esclatar el ciment i allibera fibres d’AMIANT (risc d’asbestosi i càncer de pleura → obligatori ERA i descontaminació).']
          ],
          footnote: 'El binomi letal dels incendis d’habitatge moderns ("Bessons Tòxics") és la combinació sinèrgica de CO + HCN.'
        }
      ]
    },
    {
      pageNumber: 6,
      shortLabel: 'Pàg. 6 · Cap. 13 Extintors',
      title: '13. Teoria de l’Extinció i Agents Extintors (Aigua, Escuma, Pols i Gasos)',
      subtitle: 'Els 4 mecanismes d’extinció, expansió de l’escuma, prohibició PFAS (4/07/2025) i pols química.',
      blocks: [
        {
          type: 'table',
          title: '13.1. Els 4 Mecanismes d’Extinció (sobre quin element del Tetraedre actuen)',
          subtitle: 'Relació directa entre cara del Tetraedre, mecanisme i agent extintor principal',
          headers: ['Mecanisme d’Extinció', 'Cara del Tetraedre Eliminada', 'Acció Física / Química', 'Agent Extintor Estrella'],
          rows: [
            ['1. Refredament (Refrigeració)', 'Calor (Energia d’activació)', 'Roba calor fins a baixar la Tª sota el punt d’inflamació/piròlisi.', 'AIGUA polvoritzada (absorbeix 619 kcal/L evaporat).'],
            ['2. Sufocació', 'Comburent (Oxigen O₂)', 'Aïlla el combustible de l’aire o dilueix l’O₂ per sota del 15%.', 'ESCUMA física (manta), CO₂ i vapor d’aigua en espai tancat (1 L → 1.700 L).'],
            ['3. Eliminació del combustible (Inanició o separació)', 'Combustible', 'Retira o separa el material que crema o podria cremar (tallar gas/líquid, cremes d’eixamplament).', 'Tancament de clau de pas, retirada de combustible, cremes d’eixamplament.'],
            ['4. Inhibició (Catalítica negativa)', 'Reacció en Cadena (Radicals lliures)', 'Captura químicament els radicals lliures (OH*, H*) de la flama.', 'POLS QUÍMICA SECA (BC/ABC) i agents gasosos halogenats.']
          ],
          footnote: 'Cada agent combina diversos mecanismes, però sempre en té un de PRINCIPAL i un de SECUNDARI.'
        },
        {
          type: 'table',
          title: '13.2. Dades Tècniques Oficials dels Agents Extintors (MAN.GRAL.008 Secció 13.2)',
          subtitle: 'Valors numèrics i classificacions literals del manual',
          headers: ['Agent Extintor', 'Dades Numèriques i Classificació del Manual', 'Incompatibilitats i Normativa 2025'],
          rows: [
            ['13.2.1. Aigua', '• Mecanismes: Refredament (principal: elevada calor específica i latent de vaporització) + Sufocació (secundari: 1 L → ~1.700 L de vapor a 100 °C).\n• Additius: agents humectants/tensioactius (baixen tensió superficial), espessidors (augmenten viscositat), agents escumògens (per generar escuma en B i A) i agents encapsulants (ex.: F-500, eFP-600).', 'Conductora de l’electricitat: «No s’ha d’utilitzar en presència de tensió elèctrica». En líquids Classe B menys densos que l’aigua pot provocar escampament o Boil-over. Prohibida en metalls Classe D (allibera H₂).'],
            ['13.2.2. Escuma Física (Aigua + Escumogen + Aire)', '• Coeficient d’expansió: Baixa (fins a 20:1), Mitjana (20:1 a 200:1), Alta (> 200:1) i multi-expansió.\n• Composició química: Proteíniques (P), Fluoroproteíniques (FP i FFFP), Sintètiques (S), AFFF i Lliures de fluor (3F o FFF - Fluorine-Free Foams); també AR (resistents a alcohols) i polivalents.\n• Aplicació: prebarrejadors/dosificació en bomba (1%, 3% o 6%), generadors amb ventilador (alta expansió) i sistemes CAF (Compressed Air Foam).', 'PROHIBICIÓ 4 DE JULIOL DE 2025 (PFAS): prohibides les escumes amb tensioactius fluorats (FFFP i AFFF), substituïdes per escumes 3F o FFF (i AR-FFF). Pols incompatible pot trencar la manta d’escuma.'],
            ['13.2.3. Pols Química Seca', '• Mida de partícula: entre 10 i 20 micres (µm).\n• Pols ABC (Polivalent): fosfat monoamònic.\n• Pols BC (Convencional): bicarbonat de sodi o potassi.\n• Pols especials Classe D: específiques per a cada metall o grup de metalls.', 'No adequada per a electrònica delicada; risc de reignició; difícil neteja (ABC enganxosa i corrosiva); baixa visibilitat i risc respiratori en espais tancats.'],
            ['13.2.4. Agents Extintors Gasosos (2 branques)', '• a) Gasos per SUFOCACIÓ: CO₂ (sufocació principal + refredament secundari; toxicitat directa + desplaçament d’O₂ + possible xoc tèrmic) vs. Gasos inerts (Nitrogen, Argó, IG-55, IG-541: exclusivament sufocació, sense toxicitat directa ni xoc tèrmic; nivell O₂ d’extinció 10–12,5%).\n• b) Gasos per INHIBICIÓ QUÍMICA (agents nets): Halons (prohibits el 1994, Protocol de Montreal, tret d’usos crítics) vs. Substituts dels Halons (HFCs, FK-5-1-12: inhibició principal + refredament secundari).', 'Sense residus i no conductors d’electricitat. Ineficaços en Classe A profunds i en exteriors/molta ventilació. Risc de reignició. Sistemes d’inundació total requereixen alarmes predescàrrega.']
          ],
          footnote: 'Memoritza: 4 de juliol de 2025 = Prohibició europea de PFAS (AFFF i FFFP) | 3F o FFF = lliures de fluor | Pols química = 10–20 µm | Expansió: ≤20:1 / 20:1–200:1 / >200:1.'
        }
      ]
    },
    {
      pageNumber: 7,
      isSummary: true,
      shortLabel: 'Pàg. 7 · 📌 Resum 1/2 (Xifres)',
      title: 'Resum Final (1/2): Taula Mestra de Totes les Xifres i Dades de MAN.GRAL.008',
      subtitle: 'Tots els números, temperatures, percentatges i llindars imprescindibles del Tema 8 en una sola pàgina.',
      blocks: [
        {
          type: 'table',
          title: 'Síntesi Numèrica Imprescindible d’Examen — Tema 8 (Teoria del Foc)',
          subtitle: 'Repàs ultra-ràpid de les 18 xifres que cauen als qüestionaris oficials',
          headers: ['Concepte / Fenomen', 'Xifra Exacta del Manual MAN.GRAL.008', 'Observació / Parany del Tribunal'],
          rows: [
            ['1. Deflagració vs. Detonació (§3.1.1)', 'Deflagració: > 1 m/s però subsònica | Detonació: supersònica', 'Detonació crea una potent ona de xoc; deflagració, sense ona de xoc d’alta energia'],
            ['2. Composició de l’Aire Normal', '21% O₂ + 78% N₂ + 1% altres gasos (Argó, CO₂)', 'Referència de densitat de gasos: Aire = 1'],
            ['3. Atm. rica en O₂ (§8.1.1)', '24% O₂ → velocitat ×2 | 40% O₂ → velocitat ×4', 'Amplia el rang LII-LSI (sobretot el LSI)'],
            ['4. Mínim per flama / Extinció flama', '≥ 16% O₂ mantenir flama (§4.1, §6) | < 14% s’extingeix la flama (§8.1.2)', 'Per sota de 14% segueix havent-hi risc de foc latent (brases)'],
            ['5. Foc latent (Brases)', '5% – 8% O₂ (§8.1.2)', 'Pot continuar pirolitzant i desencadenar un Backdraft si entra aire'],
            ['6. Llei de Radiació (Stefan-Boltzmann)', 'E ∝ T⁴ (Quarta potència de la Tª en Kelvin)', 'Si es duplica T (K), l’energia radiada es multiplica per 16 (2⁴)'],
            ['7. Temperatura Crítica de l’Acer (§10.2)', 'Pèrdua ràpida a partir de 300 °C | Pràcticament inútil > 550–600 °C', 'Gran dilatació tèrmica i col·lapse per deformació'],
            ['8. Formigó i Fusta al Foc', 'Formigó: Spalling (>300-500 °C) | Fusta: carbonitza ~0,7 mm/min', 'La capa carbonitzada de la fusta aïlla el nucli interior'],
            ['9. Condicions del Flashover', '500 – 600 °C al sostre i 20 kW/m² de radiació al terra', 'Passa en recinte ventilat per radiació del coixí de gasos'],
            ['10. Afinitat del CO per l’Hemoglobina', '200 a 250 vegades superior a l’O₂ (forma Carboxihemoglobina)', 'LII-LSI del CO: 12,5% a 74% (és tòxic I inflamable!)'],
            ['11. Toxicitat de l’HCN (Cianhídric)', '20 a 30 vegades més tòxic que el CO (asfixiant cel·lular)', 'Prové de cremar poliuretà, llana, niló i plàstics nitrogenats'],
            ['12. Expansió de l’Aigua a Vapor', '1 L d’aigua líquida → 1.700 L de vapor a 100 °C', 'A 650 °C supera els 4.000 litres de vapor per cada litre d’aigua'],
            ['13. Calor Específica i Latent de l’Aigua', 'c = 1 kcal/(kg·°C) (4,186 kJ/kg·°C) | Latent = 540 kcal/kg', 'Escalfar 1 L de 20 °C a 100 °C (80 kcal) + evaporar (540 kcal) = 620 kcal (procés endotèrmic)'],
            ['14. Coeficients d’Expansió d’Escuma', 'Baixa < 20 | Mitjana 20 a 200 | Alta > 200', 'En líquids polars (alcohols) és obligatori escumogen AR (Antialcohol)'],
            ['15. Prohibició Europea de PFAS', '4 de juliol de 2025', 'Prohibides les escumes fluorades amb PFAS a partir del 04/07/2025'],
            ['16. Mida Partícula Pols Química', '10 a 20 micròmetres (µm)', 'Pols BC = Bicarbonat (sòdic/potàssic) | Pols ABC = Fosfat monoamònic'],
            ['17. Temperatura Neu Carbònica (CO₂)', '-78,5 °C a la sortida del difusor (~60 bar a l’ampolla a 20 °C)', 'El CO₂ és dielèctric (no condueix l’electricitat) i sublima sense residu'],
            ['18. Rang LII-LSI dels Gasos Clau', 'Propà 2,1-9,5% | Metà 5-15% | H₂ 4-75% | Acetilè 2,5-82%', 'Si puja la temperatura, baixa el LII i puja el LSI (el rang s’amplia)']
          ],
          footnote: 'Pàgina 1 de 2 del Resum Executiu del Tema 8. Activa el "Mode Memorització" per posar-te a prova amb les 18 xifres!'
        }
      ]
    },
    {
      pageNumber: 8,
      isSummary: true,
      shortLabel: 'Pàg. 8 · 📌 Resum 2/2 (Punts Clau)',
      title: 'Resum Final (2/2): Conceptes Imprescindibles, Comparatives i Paranys d’Examen',
      subtitle: 'Les distincions conceptuals que decideixen l’examen oficial en Teoria del Foc.',
      blocks: [
        {
          type: 'mnemonic',
          variant: 'mnemonic',
          title: 'Les 5 Parelles de Conceptes que Mai Has de Confondre a l’Examen',
          acronym: 'FLASH vs FIRE | ILC vs ILV | FLASHOVER vs BACKDRAFT | BOIL-OVER vs BLEVE | BC vs ABC',
          trick:
            "1) PUNT D'INFLAMACIÓ vs. COMBUSTIÓ vs. AUTOIGNICIÓ:\n• Inflamació (Flash Point): s'encén momentàniament amb font externa, però la flama no es manté continuada i s'apaga.\n• Combustió (Fire Point): manté la flama de forma continuada un cop encesa amb font externa.\n• Autoignició: s'encén espontàniament sense cap font externa.\n\n2) ILC vs. ILV:\n• ILC (Limitat pel Combustible): sobra O₂, el foc està governat per la disponibilitat de combustible.\n• ILV (Limitat per la Ventilació): falta O₂ (<14%), s'acumulen gasos de piròlisi; una entrada sobtada d'aire pot desencadenar una reignició violenta (Backdraft!).\n\n3) FLASHOVER vs. BACKDRAFT:\n• Flashover (§11.2) = fenomen tèrmic (radiació i calor), que pot produir-se TANT en espais amb bona ventilació COM amb ventilació limitada.\n• Backdraft (§11.1) = reignició explosiva induïda per l'entrada d'OXIGEN en un recinte tancat amb ventilació limitada.\n\n4) BOIL-OVER (§13.2.1) vs. BLEVE:\n• Boil-over = l'aigua d'extinció s'enfonsa sota un hidrocarbur menys dens, se sobreescalfa (>100 °C) per la pressió hidroestàtica del combustible i bull de cop en baixar el nivell.\n• BLEVE (fora del Cap. 11) = tanc TANCAT a pressió amb líquid sobreescalfat que rebenta mecànicament.\n\n5) POLS BC vs. POLS ABC:\n• Pols BC (bicarbonat de sodi o potassi): focs B i C.\n• Pols ABC (fosfat monoamònic): polivalent per a focs A, B i C.",
          example: 'Si en un enunciat llegeixes "tanc obert de cru + aigua al fons + ona de calor" → marca sempre BOIL-OVER.'
        },
        {
          type: 'table',
          title: 'Matriu Ràpida d’Agents Extintors: Principi d’Actuació i Idoneïtat per Classe de Foc',
          subtitle: 'Síntesi operativa del Capítol 13 de MAN.GRAL.008 + RIPCI vigent (RD 513/2017): principal, secundari i usos A–F',
          headers: ['Agent Extintor', 'Principi d’Extinció (Principal / Secundari)', 'Classe A', 'Classe B', 'Classe C', 'Classe D', 'Classe F (Olis)', 'Tensió Elèctrica'],
          rows: [
            ['Aigua a Raig', 'REFREDAMENT (principal) + SUFOCACIÓ (secundari)', 'Excel·lent', 'PROHIBIT', 'No (refrigerar)', 'PROHIBIT (H₂)', 'PROHIBIT', 'PROHIBIT'],
            ['Aigua Polvoritzada', 'REFREDAMENT (principal) + SUFOCACIÓ (vapor 1:1.700)', 'Excel·lent', 'Acceptable', 'Refrigeració', 'PROHIBIT', 'PROHIBIT', 'Amb prudència BT'],
            ['Escuma Física', 'SUFOCACIÓ (manta) + REFREDAMENT (secundari)', 'Bona', 'EXCEL·LENT (AR polars)', 'No (tret GNL)', 'PROHIBIT', 'No específica', 'PROHIBIT'],
            ['Pols ABC (Polivalent)', 'INHIBICIÓ (radicals) + SUFOCACIÓ (crosta)', 'Molt bona', 'Molt bona', 'Bona', 'NO', 'No recomanada', 'Fins a 1.000 V'],
            ['Pols BC (Convencional)', 'INHIBICIÓ (principal; nul refredament)', 'Inadequada', 'Excel·lent', 'Bona', 'NO', 'No recomanada', 'Fins a 1.000 V'],
            ['CO₂ (Anhídrid carbònic)', 'SUFOCACIÓ (principal) + REFREDAMENT (-78,5 °C)', 'Petits superf.', 'Bona interior', 'Poca eficàcia', 'PROHIBIT (Mg)', 'No recomanada', 'EXCEL·LENT (net)'],
            ['Gasos / Halons (substituts FK-5-1-12, HFC)', 'INHIBICIÓ (principal) + SUFOCACIÓ / refredament', 'Acceptable', 'Adequada', 'Limitada', 'NO', 'NO', 'EXCEL·LENT (net)'],
            ['Acetat de potassi (sals)', 'SUFOCACIÓ (principal: capa sabonosa) + REFREDAMENT (secundari)', 'No', 'No', 'No', 'NO', 'EXCEL·LENT', 'No (solució aquosa)']
          ],
          footnote: 'Pàgina 2 de 2 del Resum Executiu del Tema 8. Normativa vigent de manteniment/instal·lació: RIPCI RD 513/2017 (l’antic RD 1942/1993 està derogat!). Combustió = EXOTÈRMICA (ΔH < 0) | vaporització/piròlisi = ENDOTÈRMICA (ΔH > 0).'
        },
        {
          type: 'table',
          title: 'Casos Pràctics i Supòsits Reals en Intervenció',
          subtitle: 'Aplicació operativa dels fenòmens tèrmics crítics (MAN.GRAL.008)',
          headers: ['Supòsit d’Intervenció', 'Diagnòstic i Fenomen Crític', 'Actuació Operativa de Bombers'],
          rows: [
            ['Pis tancat: fum dens, polsant i brut amb finestres calentes vs. sala ventilada a 550 °C', 'En pis tancat (ILV, O₂ < 15%): risc de BACKDRAFT en obrir. En sala ventilada (~20 kW/m², 500–600 °C): risc imminent de FLASHOVER.', 'Backdraft: no obrir de cop; refredar gasos abans i controlar ventilació. Flashover: polvorització al sostre (refredament dels gasos) abans d’avançar.'],
            ['Incendi amb flama directa sobre cisterna de GLP vs. tanc obert de petroli cru', 'Cisterna tancada a pressió (flama en fase gas): risc de BLEVE. Tanc obert amb aigua al fons i ona de calor descendent: risc de BOIL-OVER.', 'BLEVE: refrigerar massivament la fase gas (part superior) i allunyar-se de les tapes. Boil-over: vigilar escuma/temps d’ona tèrmica i perimetrar zona de projecció.']
          ],
          footnote: 'Recorda: Flashover = induït per calor (ILC→ILV) | Backdraft = induït per entrada d’O₂ | BLEVE = tanc tancat a pressió | Boil-over = tanc obert amb aigua al fons.'
        }
      ]
    }
  ],
  quiz: [
    {
      id: 'q8-1',
      difficulty: 'Mitjà',
      question: "Segons el manual MAN.GRAL.008 (§3.1.1), quina és la diferència fonamental entre una deflagració i una detonació?",
      options: [
        'La deflagració es propaga només per conducció tèrmica en líquids pesants i la detonació únicament en mescles gasoses estequiomètriques.',
        'La deflagració es propaga a més d’1 m/s però per sota de la velocitat del so (subsònica, sense ona de xoc d’alta energia), i la detonació es propaga a velocitat supersònica creant una potent ona de xoc.',
        'La deflagració es propaga a velocitat supersònica sense generar ona de pressió perceptible i la detonació es propaga a velocitat subsònica.',
        'La detonació és una reacció química endotèrmica que absorbeix calor de l’entorn i la deflagració és una reacció exotèrmica sense expansió de gasos.'
      ],
      correctIndex: 1,
      explanation: 'Segons MAN.GRAL.008 §3.1.1, ambdues són explosions: la deflagració es propaga a > 1 m/s però subsònica (sense ona de xoc d’alta energia), mentre que la detonació es propaga a velocitat supersònica creant una potent i destructiva ona de xoc.'
    },
    {
      id: 'q8-2',
      difficulty: 'Mitjà',
      question: "Segons l’apartat 10.2 del manual MAN.GRAL.008, a partir de quina temperatura perd ràpidament l’acer la seva capacitat de càrrega i a partir de quina esdevé pràcticament inútil?",
      options: [
        'Perd capacitat a partir de 100 °C i és inútil a 250 °C',
        'Perd ràpidament capacitat a partir dels 300 °C i esdevé pràcticament inútil per sobre dels 550–600 °C',
        'Perd capacitat a partir de 600 °C i és inútil a 1.000 °C',
        'Perd capacitat a partir de 550 °C i és inútil a 1.500 °C'
      ],
      correctIndex: 1,
      explanation: "Segons el capítol 10.2 de MAN.GRAL.008, l’acer perd ràpidament la seva capacitat de càrrega a partir dels 300 °C i esdevé pràcticament inútil a temperatures superiors als 550–600 °C."
    },
    {
      id: 'q8-3',
      difficulty: 'Mitjà',
      question: "Segons l’apartat 13.2.1 del manual MAN.GRAL.008, quin fenomen es produeix quan l’aigua d’extinció s’enfonsa sota un hidrocarbur menys dens, se sobreescalfa per sobre de 100 °C per la pressió hidroestàtica del combustible i bull de cop en baixar-ne el nivell, projectant el combustible en flames?",
      options: ['BLEVE', 'Backdraft', 'Boil-over', 'Froth-over'],
      correctIndex: 2,
      explanation: "Tal com descriu §13.2.1 de MAN.GRAL.008, el boil-over es produeix quan l’aigua d’extinció va al fons sota un líquid inflamable menys dens, s’escalfa > 100 °C sense bullir per la pressió del combustible superior i, en consumir-se el combustible i baixar aquesta pressió, bull violentament projectant el combustible en flames."
    },
    {
      id: 'q8-4',
      difficulty: 'Difícil',
      question: "Segons l'apartat 13.2.2 del manual MAN.GRAL.008, a partir de quina data queda prohibit l'ús d'escumes extintores que continguin compostos fluorats PFAS i quina és la mida òptima de partícula de la pols química seca?",
      options: [
        '1 de gener de 2024 | 100-200 µm',
        '4 de juliol de 2025 | 10-20 µm',
        '31 de desembre de 2026 | 1-5 mm',
        '4 de juliol de 2025 | 200-500 µm'
      ],
      correctIndex: 1,
      explanation: "El manual especifica que l'ús d'escumes amb PFAS queda prohibit a partir del 4 de juliol de 2025, i que la granulometria de la pols química seca se situa entre 10 i 20 micròmetres (µm)."
    },
    {
      id: 'q8-5',
      difficulty: 'Fàcil',
      question: "Segons el manual MAN.GRAL.008 (§4.1, §6 i §8.1.2), quin % d’oxigen (O₂) necessiten la majoria de focs per mantenir una flama, per sota de quin valor s’extingeix la flama i fins a quin rang poden persistir brases (foc latent)?",
      options: [
        '≥ 19% per mantenir flama | < 17% s’extingeix | brases fins al 12%',
        '≥ 16% per mantenir flama | < 14% s’extingeix la flama | brases fins al 5–8%',
        '≥ 12% per mantenir flama | < 10% s’extingeix | brases fins al 1%',
        '≥ 18% per mantenir flama | < 15% s’extingeix | brases fins al 10%'
      ],
      correctIndex: 1,
      explanation: "Segons MAN.GRAL.008: la majoria de focs necessiten almenys un 16% d’O₂ per mantenir la flama (§4.1 i §6); per sota d’aproximadament el 14% d’O₂ la flama s’extingeix, però la combustió sense flama (brases/foc latent) pot continuar fins al 5–8% d’O₂ (§8.1.2)."
    },
    {
      id: 'q8-6',
      difficulty: 'Fàcil',
      question: "Quin és el quart element que afegeix el Tetraedre del foc respecte al Triangle del foc i què explica la seva presència?",
      options: [
        'La pressió atmosfèrica, que explica la velocitat de detonació en espais oberts.',
        'La reacció en cadena (transmissió de radicals lliures), que explica el manteniment de la combustió amb flama.',
        'El comburent secundari, que explica la combustió incandescent sense flama.',
        'La humitat relativa del combustible, que determina la temperatura de piròlisi.'
      ],
      correctIndex: 1,
      explanation: 'El Triangle del foc explica la combustió sense flama (brasa), mentre que el Tetraedre afegeix la reacció en cadena (radicals lliures OH*, H*, O*) que manté viva la flama.'
    },
    {
      id: 'q8-7',
      difficulty: 'Mitjà',
      question: "Com es defineix el Punt de Combustió (Fire Point) d'un combustible segons l'apartat 5.3.1 del manual MAN.GRAL.008?",
      options: [
        "Temperatura mínima a la qual la substància s'inflama espontàniament sense cap font d'ignició externa.",
        'Temperatura mínima a la qual emet vapors que s’encenen momentàniament amb font externa, però la flama no es manté i s’apaga.',
        "Temperatura mínima (lleugerament superior al punt d'inflamació) a la qual emet prou vapors per mantenir la combustió (flama) de forma continuada un cop s'ha encès amb una font externa.",
        'Temperatura fixa de 550 °C a la qual tots els sòlids inicien la seva piròlisi.'
      ],
      correctIndex: 2,
      explanation: "Segons §5.3.1 de MAN.GRAL.008, el Punt de Combustió (Fire Point) és la temperatura mínima —sempre lleugerament superior al punt d'inflamació— a la qual un combustible emet prou vapors per mantenir la flama de forma continuada un cop encesa amb una font externa."
    },
    {
      id: 'q8-8',
      difficulty: 'Difícil',
      question: "Segons la llei de Stefan-Boltzmann recollida al capítol 9 del manual, si es duplica la temperatura absoluta T (en Kelvin) d'una font radiant, com varia l'energia transmesa per radiació?",
      options: [
        'Es duplica (×2), ja que l\'energia radiada creix de manera lineal i proporcional a la temperatura absoluta (T).',
        'Es quadruplica (×4), ja que l\'energia radiada és directament proporcional al quadrat de la temperatura absoluta (T²).',
        'Es multiplica per 8 (×8), ja que l\'energia radiada varia proporcionalment al cub de la temperatura absoluta (T³).',
        "Es multiplica per 16 (×16), ja que l'energia radiada creix amb la quarta potència de la temperatura absoluta (T⁴)."
      ],
      correctIndex: 3,
      explanation: 'La llei de Stefan-Boltzmann estableix que E ∝ T⁴. Si la temperatura absoluta en Kelvin es duplica, l’energia radiada augmenta en 2⁴ = 16 vegades.'
    },
    {
      id: 'q8-9',
      difficulty: 'Mitjà',
      question: 'Segons l’apartat 11.2 del manual MAN.GRAL.008, com es caracteritza el Flashover pel que fa al mecanisme i a la ventilació?',
      options: [
        "És principalment un fenomen tèrmic (acumulació de calor i radiació) i pot produir-se tant en espais amb bona ventilació com en espais amb ventilació limitada.",
        "Concentració d'oxigen inferior al 5% i absència total de radiació tèrmica en un recinte hermètic.",
        "Només es pot produir en un recinte hermètic on una entrada sobtada d'aire encén gasos sense flama.",
        "Ruptura catastròfica d'un recipient tancat a pressió amb líquid sobreescalfat per sobre del seu punt d'ebullició."
      ],
      correctIndex: 0,
      explanation: 'Segons §11.2 de MAN.GRAL.008, el Flashover és principalment un fenomen tèrmic impulsat per la calor i la radiació, i pot produir-se tant en espais amb bona ventilació (si hi ha prou combustible) com en espais amb ventilació limitada (on una entrada d’aire pot accelerar el procés).'
    },
    {
      id: 'q8-10',
      difficulty: 'Mitjà',
      question: "Quin gas tòxic té una afinitat per l'hemoglobina 200 a 250 vegades superior a l'oxigen (formant carboxihemoglobina) i quin actua com a asfixiant cel·lular fulminant inhibint el citocrom oxidasa?",
      options: [
        'El diòxid de carboni (CO₂) forma carboxihemoglobina i el monòxid de carboni (CO) inhibeix el citocrom oxidasa.',
        "El monòxid de carboni (CO) forma carboxihemoglobina i l'àcid cianhídric (HCN) inhibeix el citocrom oxidasa.",
        "L'àcid cianhídric (HCN) forma carboxihemoglobina i el metà (CH₄) inhibeix el citocrom oxidasa.",
        'El monòxid de carboni (CO) i el diòxid de carboni (CO₂) actuen tots dos exclusivament com a asfixiants simples.'
      ],
      correctIndex: 1,
      explanation: 'El CO forma carboxihemoglobina (afinitat 200-250× superior a l’O₂), mentre que l’HCN (provinent de poliuretà, niló o llana) inhibeix el citocrom oxidasa i és 20-30 vegades més tòxic.'
    },
    {
      id: 'q8-11',
      difficulty: 'Fàcil',
      question: "Segons la norma UNE-EN 2 recollida al manual (§13.2), a quina classe corresponen els focs d'olis i greixos de cocció en aparells de cuina, i quin agent extintor NO s'ha d'utilitzar mai en focs de Classe D (metalls combustibles)?",
      options: [
        'Classe B | Pols química especial de grafit',
        'Classe C | Escumogen antialcohol AR',
        'Classe F | Aigua',
        'Classe D | Agents per saponificació'
      ],
      correctIndex: 2,
      explanation: 'Segons UNE-EN 2 (§13.2 de MAN.GRAL.008), els focs d’olis i greixos de cuina són Classe F (abans Classe K en altres normes; requereixen agents per saponificació) i les classes existents són A, B, C, D i F (no existeix Classe E ni Classe L a la UNE-EN 2). Els metalls Classe D reaccionen violentament amb l’aigua.'
    },
    {
      id: 'q8-12',
      difficulty: 'Difícil',
      question: "Quins són els rangs del coeficient d'expansió de l'escuma física (baixa, mitjana i alta) segons §13.2.2 i quin és el compost principal de la pols química ABC (polivalent) segons §13.2.3?",
      options: [
        'Baixa fins a 10:1, Mitjana 10:1–100:1, Alta > 100:1 | Bicarbonat de sodi',
        'Baixa fins a 50:1, Mitjana 50:1–500:1, Alta > 500:1 | Clorur sòdic',
        'Baixa fins a 20:1, Mitjana 20:1–200:1, Alta > 200:1 | Bicarbonat de potassi',
        'Baixa fins a 20:1, Mitjana 20:1–200:1, Alta > 200:1 | Fosfat monoamònic'
      ],
      correctIndex: 3,
      explanation: "L'escuma física es classifica en baixa (fins a 20:1), mitjana (20:1 a 200:1) i alta (> 200:1) expansió; la pols ABC (polivalent) està composta principalment per fosfat monoamònic (i la BC per bicarbonat de sodi o potassi)."
    },
    {
      id: 'q8-13',
      difficulty: 'Mitjà',
      question: "Disposem d'un dipòsit amb 200 litres d'escumogen i treballem amb una dosificació al 2% i un cabal d'escumant de 1.000 L/min. Si el coeficient d'expansió és 8, quina autonomia d'aplicació tindrem i quin volum total d'escuma física generarem?",
      options: [
        "5 minuts d'autonomia i 40.000 litres d'escuma.",
        "10 minuts d'autonomia i 80.000 litres d'escuma.",
        "20 minuts d'autonomia i 160.000 litres d'escuma.",
        "10 minuts d'autonomia i 10.000 litres d'escuma."
      ],
      correctIndex: 1,
      explanation: "Al 2% de 1.000 L/min consumim 20 L/min d'escumogen (i 980 L/min d'aigua). Amb 200 L d'escumogen tenim 200 / 20 = 10 minuts d'autonomia. El volum total d'escumant serà 1.000 L/min × 10 min = 10.000 L, que multiplicats per l'expansió 8 donen 80.000 L d'escuma."
    },
    {
      id: 'q8-14',
      difficulty: 'Mitjà',
      question: "Ordena els següents hidrocarburs gasosos de MENOR a MAJOR Límit Inferior d'Inflamabilitat (LII) en aire a pressió i temperatura ambient:",
      options: [
        'Metà, Età, Propà, Butà.',
        'Propà, Butà, Metà, Età.',
        'Butà, Propà, Età, Metà.',
        'Età, Metà, Butà, Propà.'
      ],
      correctIndex: 2,
      explanation: "En els alcans, a mesura que augmenta la massa molecular disminueix el LII: Butà (~1,4–1,8%) < Propà (~2,1%) < Età (~3,0%) < Metà (~4,4–5,0%)."
    },
    {
      id: 'q8-15',
      difficulty: 'Mitjà',
      question: "Quin és el mecanisme físic principal que desencadena el fenomen de la BLEVE (Boiling Liquid Expanding Vapor Explosion) en un dipòsit que conté un líquid liquat a pressió?",
      options: [
        "L'entrada sobtada d'aire fresc exterior en un recinte confinat saturat de fums i gasos de piròlisi per sobre del límit superior d'inflamabilitat.",
        "La fallada mecànica del recipient i la baixada sobtada de pressió fins a la pressió atmosfèrica, que provoca l'ebullició instantània i massiva del líquid sobreescalfat.",
        "La reacció química altament exotèrmica entre l'aigua projectada per a l'extinció i un metall alcalí fos a temperatures superiors als 800 °C.",
        "L'arribada de l'ona de calor descendent fins al coixí d'aigua decantada al fons d'un tanc obert d'hidrocarbur pesant, projectant el combustible en flames."
      ],
      correctIndex: 1,
      explanation: "La BLEVE es produeix quan el recipient falla i pateix una baixada sobtada de pressió; com que el líquid interior està a una temperatura molt superior al seu punt d'ebullició a pressió atmosfèrica, vaporitza de manera instantània i explosiva."
    },
    {
      id: 'q8-16',
      difficulty: 'Fàcil',
      question: "Ordena els següents materials de construcció de MAJOR a MENOR conductivitat tèrmica (capacitat de transmetre calor per conducció):",
      options: [
        'Acer > Coure/Alumini > Fusta > Formigó.',
        'Formigó > Acer > Coure/Alumini > Fusta.',
        'Coure/Alumini > Acer > Formigó > Fusta.',
        'Coure/Alumini > Formigó > Acer > Fusta.'
      ],
      correctIndex: 2,
      explanation: "Els metalls bons conductors (coure ~380 W/m·K, alumini ~200 W/m·K) superen àmpliament l'acer (~50 W/m·K), seguit de materials de construcció com el formigó (~1,4 W/m·K) i aïllants com la fusta (~0,15 W/m·K)."
    },
    {
      id: 'q8-17',
      difficulty: 'Mitjà',
      question: "Quina afirmació és INCORRECTA respecte a les característiques i limitacions del diòxid de carboni (CO₂) com a agent extintor?",
      options: [
        "Pot provocar cremades criogèniques per contacte amb la neu carbònica (a uns -78,5 °C) i risc d'asfíxia en espais tancats.",
        "Té un abast reduït i baixa efectivitat en exteriors en presència de vent.",
        "Produeix una forta corrosió química i deixa residus conductors sobre els equips electrònics sota tensió.",
        "És inadequat en focs de classe D (metalls combustibles) i té poca capacitat de refredament en brases profundes de classe A."
      ],
      correctIndex: 2,
      explanation: "El CO₂ és un agent net i dielèctric: no condueix l'electricitat, s'evapora sense deixar residus i NO produeix corrosió electrònica, motiu pel qual és apte per a quadres elèctrics i equips electrònics."
    },
    {
      id: 'q8-18',
      difficulty: 'Mitjà',
      question: "Segons el manual MAN.GRAL.008 (§5.3.1), quina afirmació és CORRECTA sobre els punts d'inflamació, combustió i autoinflamació?",
      options: [
        "Al punt d'inflamació s'encén momentàniament amb font externa però la flama no es manté; al de combustió manté la flama continuada; i a l'autoinflamació s'encén espontàniament sense font externa.",
        "Al punt d'inflamació s'encén espontàniament sense font externa; al de combustió necessita una espurna contínua; i a l'autoignició només crema sense flama.",
        "Els punts d'inflamació i combustió apliquen sobretot als gasos inflamables i no tenen sentit per a líquids o sòlids.",
        "A la taula del manual (§5.3.1), la gasolina té un punt d'autoinflamació molt més alt (~450 °C) que el gasoil (~220 °C)."
      ],
      correctIndex: 0,
      explanation: "Segons §5.3.1: Flash Point = flama momentània que no es manté; Fire Point = uns graus per sobre, manté la flama de forma continuada; Autoignició = ignició espontània sense font externa. Taula §5.3.1: Gasolina (inflamació < -20 °C, autoinflamació ≈ 220 °C) vs. Gasoil (inflamació 60 °C, autoinflamació 220–300 °C)."
    }
  ]
};
