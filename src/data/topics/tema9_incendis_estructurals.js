export const tema9IncendisEstructurals = {
  id: 'tema-24',
  number: 24,
  code: 'MAN.INES.000',
  title: 'Intervenció bàsica en incendis estructurals',
  category: 'Manual Operatiu SGO — Incendis Estructurals i Urbans',
  estimatedMinutes: 55,
  importance: {
    title: "Radar d'Examen — Tema 24 (MAN.INES.000 v.1): Incendis Estructurals",
    frequency: 'Molt Alta (5-7 preguntes fixes sobre façanes A-B-C-D, cabals Ø25/Ø45, recerca, entrada segura i CACE)',
    summary:
      "Manual de 5 capítols operatius: Introducció (Flying 1990, Windsor 2005, Badalona 2020), Coneixements bàsics (7 entorns §2.2 i Façanes A-B-C-D), Valoració (6 cares, Planta 8 AEA, Ruta freda i lectura del fum §3.3), Maniobres (cabals 250/400 L/min, 5 parts de la línia §4.1.4, atac a gasos O/Z/8, recerca §4.3.1 i ventilació §4.4) i Seguretat (zona calenta 15 m vs 2×Alçada, CACE §5.3, Codi Vermell/Equip SOS §5.4 i entrada segura en 4 fases §5.7.2).",
    hotTopics: [
      'Cap. 1-2: Incendis històrics (Flying 1990, Windsor 2005, Badalona 2020), els 7 entorns constructius (§2.2.1–2.2.7) i nomenclatura de façanes A, B, C, D en sentit HORARI (§2.2.8).',
      'Cap. 3: Valoració de les 6 cares del sinistre, dificultat de salvament per façana a partir de la Planta 8, Ruta Freda i lectura de la columna de fum (§3.3.1–3.3.4: Color [negre fosc/negre, gris fosc, gris clar/blanc], Densitat, Velocitat i turbulència, Direcció i punt de sortida).',
      'Cap. 4.1: Cabals orientatius (Ø25 = 250 L/min; Ø45 ≈ 400 L/min), les 5 parts de la línia interior (§4.1.4: Subministrament, Aproximació, Vertical, Atac, Llança), control de gasos calents (O/Z/8; <1 s espais petits vs 1–5 s espais amplis; pintat de parets) i maniobra transicional (§4.1.6).',
      'Cap. 4.3-4.4: Ordre de prioritat de recerca segons probabilitat de supervivència (1r Baixa [6–10 min] → 2n Mitja [>10 min] → 3r Mínima [<6 min] → 4t Alta [quasi il·limitada]) i Ventilació (Natural, Antiventilació, VPP i VPN mecànica/hidràulica).',
      'Cap. 5: Zona calenta (15 m habitatges/convencionals vs 2 × alçada de la façana en naus industrials), CACE (§5.3: hora entrada, binomi, zona, tasca), Codi Vermell i activació de l’Equip SOS (§5.4), prohibit equips de 3 (§5.5) i Entrada Segura en 4 fases (§5.7.2).'
    ],
    traps: [
      'Parany estrella del tribunal: L’ordre de prioritat de recerca per probabilitat de supervivència (§4.3.1) és: 1r BAIXA (6–10 min) → 2n MITJA (>10 min) → 3r MÍNIMA (<6 min) → 4t ALTA (quasi il·limitada)!',
      'Confondre Codi Vermell amb SOS: al manual (§5.4), el Codi Vermell és el protocol d’emergència quan un binomi pateix una incidència greu dins l’estructura (pèrdua de comunicació, desorientació, accident, atrapament o emergència mèdica), i activa l’Equip SOS de rescat!',
      'Parany Entrada Segura Fase 4 (§5.7.2): un cop decidida l’entrada, el binomi avança TANCANT IMMEDIATAMENT LA PORTA AL DARRERE per evitar que l’aire exterior provoqui una reactivació del foc (NO posar-hi falca!).'
    ]
  },
  pages: [
    {
      pageNumber: 1,
      shortLabel: 'Pàg. 1 · Cap. 1-2 Entorns i A-B-C-D',
      title: '1–2. Incendis Històrics, 7 Entorns Constructius (§2.2) i Façanes (A-B-C-D)',
      subtitle: 'Flying (1990), Windsor (2005), Badalona (2020), els 7 entorns d’intervenció i sentit horari.',
      blocks: [
        {
          type: 'text',
          heading: '1.3. Els 3 Grans Incendis Històrics de Referència',
          paragraphs: [
            "El manual MAN.INES.000 destaca tres incendis estructurals que van marcar la cultura operativa dels Bombers:",
            "1) Discoteca Flying (Saragossa, 1990): víctimes mortals i gran càrrega tèrmica en espai interior; va evidenciar la necessitat de millorar evacuació i detecció.",
            "2) Edifici Windsor (Madrid, 2005): col·lapse estructural d'un gratacel i gran impacte; va impulsar l'atenció sistemàtica al risc d'esfondrament.",
            "3) Nau abandonada a Badalona (2020): dificultats d'intervenció amb moltes persones atrapades i problemes d'accés."
          ]
        },
        {
          type: 'table',
          title: '2.2. Els 7 Entorns d’Intervenció i Nomenclatura de Façanes A-B-C-D (MAN.INES.000 Cap. 2)',
          subtitle: 'Particularitats segons l’estructura afectada (§2.2.1–2.2.7) i sistema horari de façanes (§2.2.8)',
          headers: ['Entorn / Concepte', 'Característiques i Riscos al Manual (§2.2)', 'Clau Operativa'],
          rows: [
            ['2.2.1. Habitatges unifamiliars o plurifamiliars', 'Escenaris més freqüents. En plurifamiliars, escales i ascensors són comuns i poden convertir-se en xemeneia de fums.', 'Protegir accessos verticals; sovint maniobres simultànies d’extinció i recerca/salvament.'],
            ['2.2.2. Locals comercials', 'Gran càrrega de foc, públic, diverses plantes/magatzems, accessos posteriors ocults i reixes tancades.', 'Ventilació irregular; localitzar ràpidament quadres elèctrics i subministraments.'],
            ['2.2.3. Naus industrials', 'Gran superfície, altes càrregues de foc, productes químics/processos industrials i propagació molt ràpida.', 'Alt risc de col·lapse estructural: plantejar treball exterior amb monitors i grans cabals.'],
            ['2.2.4. Centres educatius, sanitaris o residencials', 'Persones vulnerables o amb mobilitat reduïda (no autosuficients); plantes extenses i falsos sostres/conductes.', 'Identificar ràpidament necessitats d’evacuació o confinament; controlar climatització.'],
            ['2.2.5. Infraestructures subterrànies (aparcaments, túnels...)', 'Ventilació natural limitada, fum calent confinat i progressió sota rasant llarga i complexa.', 'Alt risc d’atrapament, esgotament i desorientació; orientació i comunicació primordials.'],
            ['2.2.6. Edificis de gran alçada', 'Dificultats d’accés, llargues distàncies, dependència de mitjans verticals i vent en alçada.', 'El fum es desplaça a plantes superiors limitant la supervivència; risc d’incendis sobrealimentats pel vent.'],
            ['2.2.7. Interior de grans vaixells', 'Entorn hostil: compartimentat, passadissos estrets, atmosferes irrespirables, moviment i sortides limitades.', 'Propagació impredictible i alt risc de desorientació i atrapament.'],
            ['2.2.8. Nomenclatura de Façanes (A, B, C, D)', '• A = accés principal (o el que determini el CI).\n• B = esquerra respecte d’A.\n• C = oposada a A (en planta quadrada).\n• D = dreta respecte d’A.', 'S’anomenen amb lletres ordenades sempre en SENTIT HORARI.']
          ],
          footnote: 'Memoritza els 7 entorns de §2.2 i el sentit horari de les façanes A → B → C → D.'
        },
        {
          type: 'text',
          heading: '⚠️ No confondre! Façanes A-B-C-D (Urbà) vs. Sectors (Forestal)',
          paragraphs: [
            "En incendis estructurals, mirant des de la façana principal (A), les façanes B (esquerra), C (oposada) i D (dreta) s'ordenen sempre en SENTIT HORARI.",
            "No ho confonguis amb incendis forestals: allà, mirant des del darrere cap al cap, el flanc esquerre rep els sectors imparells (1, 3, 5...) i el flanc dret els parells (2, 4, 6...)."
          ]
        }
      ]
    },
    {
      pageNumber: 2,
      shortLabel: 'Pàg. 2 · Cap. 3 Valoració i Fum',
      title: '3. Valoració de l’Incendi: Les 6 Cares, Planta 8, Ruta Freda i Lectura del Fum',
      subtitle: 'Avaluació 360° + superior/inferior, accessibilitat i els 4 indicadors de la columna de fum (§3.3).',
      blocks: [
        {
          type: 'text',
          heading: '3.1–3.2. Valoració de les 6 Cares, Plantes Altes (Planta 8) i Ruta Freda',
          paragraphs: [
            "La valoració inicial abans de definir el Pla d'acció ha d'incloure les 6 CARES de l'estructura afectada: el 360° (façanes A, B, C, D) més la part superior i la part inferior de l'estructura.",
            "Segons §3.2.2, en plantes altes hi ha més dificultat d'accés, pèrdues de càrrega en línies i dificultats o impossibilitat de fer salvaments per façana a partir de la PLANTA 8 o superior. En plantes soterrani, cal buscar una ruta freda per evitar treballar en ruta calenta (sense visibilitat, calor i contaminants). No s'ha de fer ús dels ascensors durant la fase activa de l'incendi llevat que es coneguin les condicions tècniques i s'autoritzi (§3.2.3)."
          ]
        },
        {
          type: 'table',
          title: '3.3–3.4. Lectura de la Columna de Fum (4 Indicadors) i 3 Mecanismes de Propagació',
          subtitle: 'Interpretació oficial del fum (§3.3.1–3.3.4) i propagació (§3.4.1–3.4.3) a MAN.INES.000',
          headers: ['Paràmetre / Propagació', 'Descripció Oficial al Manual', 'Significat Tàctic i Risc Associat'],
          rows: [
            ['3.3.1. Color del fum', '• Negre fosc o negre.\n• Gris fosc.\n• Gris clar o blanc.', '• Negre fosc/negre: combustió incompleta (plàstics, sintètics, petroquímics) i dèficit d’oxigen (no ventilat).\n• Gris fosc: materials orgànics (mobles, fusta) amb ventilació parcial/infraventilat.\n• Gris clar/blanc: si dens i fred = vapor/extinció; si calent i turbulent = foc incipient.'],
            ['3.3.2. Densitat del fum', '• Molt dens i opac.\n• Lleuger i transparent.', '• Molt dens/opac: gran volum de combustibles i/o poca ventilació; major risc de backdraft o flashover.\n• Lleuger/transparent: foc incipient, allunyat o restes extingides.'],
            ['3.3.3. Velocitat de sortida i turbulència', '• Sortida lenta i suau.\n• Gran velocitat, turbulent i a capes.', '• Lenta/suau: baixa pressió, fase inicial o espai obert.\n• Gran velocitat/turbulent: alta pressió interna, altes Tª i presagi de flashover o backdraft.'],
            ['3.3.4. Direcció i punt de sortida', 'Localització per on surt el fum (finestres, esquerdes, marcs, teulada).', 'Indica la ubicació aproximada del focus o ruta del fum. Fum per esquerdes/marcs pot evidenciar pressió interna elevada en espais tancats.'],
            ['3.4. Les 3 Vies de Propagació', '1) Per flames (radiació i contacte directe: façanes, façanes ventilades — incendis envoltants —, buits tècnics i falsos sostres).\n2) Per fums calents (convecció: escales obertes, patis/celoberts, acumulació).\n3) Per degoteig (conducció vertical descendent: plàstics/cautxús fosos o forats estructurals).', 'Generalment, el VOLUM del fum determina la quantitat de material combustible involucrat (§3.3).']
          ],
          footnote: 'Els 4 indicadors de §3.3.1–3.3.4: Color · Densitat · Velocitat/turbulència · Direcció/punt de sortida.'
        },
        {
          type: 'text',
          heading: '⚠️ No confondre! Flashover vs. Backdraft',
          paragraphs: [
            "• FLASHOVER (inflamació generalitzada): transició tèrmica per radiació en un incendi ventilat (controlat pel combustible).",
            "• BACKDRAFT: deflagració violenta provocada per una entrada sobtada d'aire en un incendi amb dèficit d'oxigen (no ventilat) on s'han acumulat gasos combustibles calents. Signes: fum molt fosc, dens, turbulent o que 'batega'."
          ]
        }
      ]
    },
    {
      pageNumber: 3,
      shortLabel: 'Pàg. 3 · Cap. 4.1 Extinció i Línies',
      title: '4.1. Maniobres d’Extinció: Cabals (250 / 400 L/min), 5 Parts de la Línia i Gasos Calents',
      subtitle: 'Mànegues Ø25 vs. Ø45, les 5 parts de la línia interior (§4.1.4), O/Z/8, pintat de parets i atac transicional.',
      blocks: [
        {
          type: 'table',
          title: '4.1.2–4.1.4. Cabal Operatiu (Ø25 vs. Ø45) i les 5 Parts de la Línia Interior',
          subtitle: 'Dades literals del Capítol 4 de MAN.INES.000',
          headers: ['Element / Mànega', 'Especificació Oficial del Manual MAN.INES.000', 'Funció i Criteri Operatiu'],
          rows: [
            ['Línia de 25 mm (§4.1.2–4.1.3)', 'Cabal genèric: 250 L/min', 'Maniobres ràpides, alta mobilitat; primers atacs o edificis amb poca càrrega de foc.'],
            ['Línia de 45 mm (§4.1.2–4.1.3)', 'Cabal genèric: sobre 400 L/min', 'Més cabal i rendiment de refredament; alta càrrega tèrmica o incendis d’alt potencial.'],
            ['1. Punt de subministrament', 'Vehicle autobomba, connexió de BIE o columna seca.', 'Origen de l’aigua cap a la instal·lació interior.'],
            ['2. Tram d’aproximació', 'Mànega (habitualment 45 mm o 25 mm) entre subministrament i accés a l’edifici.', 'Sovint queda a l’exterior o a peu de façana.'],
            ['3. Tram vertical', 'Transcorre per escales, passadissos o patis interiors fins a la planta/porta afectada.', 'Porta el cabal fins a la zona d’operació.'],
            ['4. Tram d’atac', 'Últim tram fins al punt on s’efectua el llançament d’aigua sobre el focus.', 'Garanteix mobilitat i abast interior.'],
            ['5. Llança', 'Configuracions: raig tens, con d’atac i con de protecció.', 'Permet adaptar el patró a la dinàmica del foc i als gasos calents.']
          ],
          footnote: 'Memoritza §4.1.4: 1. Punt de subministrament → 2. Tram d’aproximació → 3. Tram vertical → 4. Tram d’atac → 5. Llança. (En situacions complexes es pot instal·lar una segona línia pressuritzada a l’exterior.)'
        },
        {
          type: 'table',
          title: '4.1.5–4.1.7. Control de Gasos Calents, Maniobra Transicional i Cabals Elevats',
          subtitle: 'Durada de polsacions (<1 s vs. 1–5 s), patrons O/Z/8, pintat de parets i atac transicional',
          headers: ['Tècnica d’Extinció', 'Aplicació i Durada (§4.1.5–4.1.7)', 'Objectiu Operatiu'],
          rows: [
            ['Polsació curta (< 1 s)', 'Espais petits o passadissos, cap al sostre.', 'Refredar la capa de gasos sense alterar-ne l’equilibri ni generar excessiu vapor.'],
            ['Polsació llarga (1–5 s)', 'Edificis grans o espais amplis.', 'Refredar grans volums de gasos calents.'],
            ['Moviments amplis ("O", "Z", "8")', 'Durant el progrés interior.', 'Desplaçar gasos i refredar uniformement per poder avançar.'],
            ['"Pintat de parets"', 'Refredament de superfícies combustibles (ex. cases de fusta).', 'Limitar la pirolització dels materials de les parets.'],
            ['4.1.6. Maniobra transicional', 'Atac ofensiu exterior directe a nivell de terra (finestres, portes obertes o façanes trencades) abans d’entrar.', 'Reduir la temperatura i energia del motor de l’incendi i augmentar la supervivència. NO substitueix l’atac interior: el prepara i el fa més segur.'],
            ['4.1.7. Monitors i cabals elevats', 'Monitors portàtils/fixos o autoescales amb canó.', 'Quan l’incendi està molt desenvolupat o hi ha risc d’esfondrament.']
          ],
          footnote: 'TRAMPA EFECTE PISTÓ: un cabal d’aigua excessiu satura l’espai i DESPLAÇA els fums cap a altres zones (no els concentra al focus!), a més de generar danys innecessaris i dificultar la maniobrabilitat.'
        },
        {
          type: 'visualGuide',
          code: 'MAN.INES.000 · §4.1',
          title: 'Maniobra d’Atac Transicional Exterior',
          imageSrc: '/manual-figures/t24_atac_transicional.jpg',
          imageAlt: 'Esquema de maniobra d’atac transicional exterior i rangs d’atac',
          sourceLabel: 'Imatge oficial: MAN.INES.000 v.1 (pàg. 21) — Incendis Estructurals',
          metrics: [
            { value: 'Des de fora', label: 'Raig directe al sostre' },
            { value: 'Refreda gasos', label: 'Baixa Tª abans d’entrar' },
            { value: 'Accés segur', label: 'Prepara l’atac interior' }
          ],
          example: 'Abans de penetrar a una planta superior amb flama sortint per finestra, un raig exterior curt dirigit contra el sostre rebaixa de sobte la temperatura i frena la propagació.',
          keyPoint: 'L’atac transicional NO substitueix l’extinció interior, però redueix ràpidament la potència del motor abans de l’entrada!'
        }
      ]
    },
    {
      pageNumber: 4,
      shortLabel: 'Pàg. 4 · Cap. 4.3-4.5 Recerca i Vent.',
      title: '4.3–4.5. Recerca i Salvament (Probabilitat de Supervivència), Ventilació i Serveis',
      subtitle: 'Prioritat de recerca (Baixa → Mitja → Mínima → Alta), tècniques de rastreig i VPP vs. VPN.',
      blocks: [
        {
          type: 'text',
          heading: '⚠️ No confondre! VPP (Pressió Positiva) vs. VPN (Pressió Negativa)',
          paragraphs: [
            "• VPP (§4.4.3): ventiladors mecànics que introdueixen aire net per crear sobrepressió i evacuar fums per una sortida prèviament establerta. Mai aplicar sense punt de sortida identificat ni directament al focus; la porta d'entrada ha de quedar ben segellada pel flux d'aire.",
            "• VPN (§4.4.4): extracció de fums per diferencial de pressions amb mitjans mecànics o hidràulics situats dins del recinte prop de la sortida. Avantatges: no dispersa fums a locals no afectats, simple/ràpida si s'aprofiten instal·lacions, pocs riscos induïts, bona extracció amb gasos més pesants que l'aire i apta per a soterranis."
          ]
        },
        {
          type: 'table',
          title: '4.3.1. Prioritat de Recerca segons Probabilitat de Supervivència (MAN.INES.000 pàg. 22)',
          subtitle: 'Classificació dels espais per risc tèrmic i respiratori (ordre oficial: 1r Baixa → 2n Mitja → 3r Mínima → 4t Alta)',
          headers: ['Prioritat', 'Categoria', 'Característiques de l’Espai', 'Supervivència Estimada', 'Exemples'],
          rows: [
            ['1r', 'Baixa', 'Porta oberta cap al focus de l’incendi.', '6 – 10 min', 'Habitació contigua amb porta oberta'],
            ['2n', 'Mitja', 'Separació per una sola porta tancada.', '> 10 min', 'Habitació propera però tancada'],
            ['3r', 'Mínima', 'Dins el recinte de l’incendi (no compatible amb la vida; només si no hi ha altres opcions o indicis clars).', '< 6 min', 'Sector on s’ha iniciat el foc'],
            ['4t', 'Alta', 'Espai protegit per dues portes tancades, o una porta EI.', 'Quasi il·limitada', 'Habitació llunyana i protegida']
          ],
          footnote: 'Ordre oficial de recerca: 1r Baixa (6–10 min) → 2n Mitja (>10 min) → 3r Mínima (<6 min) → 4t Alta (quasi il·limitada).'
        },
        {
          type: 'table',
          title: '4.3.5–4.3.7 & 5.6. Progressió i Orientació dins l’Incendi (MAN.INES.000)',
          subtitle: 'Tècniques de desplaçament segons visibilitat/calor i referències d’orientació en binomi',
          headers: ['Tècnica de Progressió', 'Quan s’Aplica', 'Execució Segura en Binomi'],
          rows: [
            ['Desplaçament a mitja alçada (4.3.5)', 'Certa visibilitat i risc tèrmic baix.', 'Tronc inclinat mantenint contacte visual amb l’entorn i el company (més rapidesa).'],
            ['Progressió en rastreig total (4.3.5)', 'Visibilitat nul·la i acumulació de calor o risc elevat.', 'A tocar de terra amb tres punts de recolzament (braços i cames).'],
            ['Paret de referència · dreta/esquerra (4.3.6–4.3.7)', 'Habitacions i recintes sense visibilitat.', 'Direcció de gir constant; revisar darrere portes, sota llits/taules, banys, armaris i racons protegits.'],
            ['Línia guia (mànega o corda guia) (4.3.6)', 'Grans espais (aparcaments, grans superfícies, vaixells).', 'Seguir la mànega d’atac o corda guia per orientar-se i tornar a la sortida.'],
            ['Avanç interior + Càmera tèrmica (5.6)', 'De zona calenta cap a zona crítica.', 'Moviments curts i sincronitzats, línia de retirada clara, aigua al sostre i patró adaptat (raig tens / con d’atac / con de protecció).']
          ],
          footnote: 'Decàleg (5.8): progressa per la ruta freda, no nedis a contracorrent contra fluxos unidireccionals de gasos i NO deixis l’incendi a sota!'
        },
        {
          type: 'mnemonic',
          variant: 'mnemonic',
          title: '4.3.1. Ordre Oficial de Prioritat de Recerca segons la Probabilitat de Supervivència',
          acronym: '1r BAIXA (6–10 min)  →  2n MITJA (> 10 min)  →  3r MÍNIMA (< 6 min)  →  4t ALTA (Quasi il·limitada)',
          trick:
            "• 1r BAIXA (6–10 min): porta oberta al focus, temps molt limitat però encara salvables.\n• 2n MITJA (> 10 min): separació per 1 porta tancada.\n• 3r MÍNIMA (< 6 min): dins el recinte d'origen (no compatible amb la vida; només si no hi ha altres opcions o indicis clars).\n• 4t ALTA (quasi il·limitada): 2 portes tancades o porta EI.",
          example: 'Si el test pregunta: "Quina zona es prioritza en 1r lloc segons la probabilitat de supervivència?", la resposta correcta és: 1r Probabilitat Baixa (6–10 min)!'
        },
        {
          type: 'table',
          title: '4.4. Tàctiques de Ventilació Operativa en Incendis Estructurals',
          subtitle: 'Natural, Antiventilació, VPP i VPN (§4.4.1–4.4.4)',
          headers: ['Tàctica de Ventilació', 'Mecanisme', 'Consideracions Oficials'],
          rows: [
            ['4.4.1. Ventilació natural', 'Obertura controlada de portes, finestres o sortides per convecció natural.', 'Coordinar amb equip interior; no obrir finestres per curiositat ni a diverses façanes alhora.'],
            ['4.4.2. Antiventilació', 'Mantenir espais tancats (o cortina smoke stopper) fins tenir l’atac interior a punt.', 'Útil en foc latent/no ventilat o per confinar un sector mentre se’n ventila un altre.'],
            ['4.4.3. VPP (Pressió positiva)', 'Ventiladors mecànics que creen sobrepressió amb sortida prèviament definida.', 'Mai aplicar sense sortida identificada ni directe al focus. Porta d’entrada segellada pel flux d’aire.'],
            ['4.4.4. VPN (Pressió negativa)', 'Mitjans mecànics o hidràulics dins el recinte prop de la sortida que extreuen fum per depressió.', 'Sense dispersió a locals no afectats; bona amb gasos més pesants que l’aire; aplicable a soterranis.']
          ],
          footnote: '4.5. Control de serveis: localitzar i tallar electricitat (atenció a plaques fotovoltaiques!) i gas preventivament; controlar escomesa d’aigua per tallar fuites o supervisar BIE/ruixadors/hidrants.'
        },
        {
          type: 'visualGuide',
          code: 'MAN.INES.000 · §4.4',
          title: 'Ventilació per Pressió Negativa (Mecànica vs Hidràulica)',
          imageSrc: '/manual-figures/t24_ventilacio_hidraulica.jpg',
          imageAlt: 'Esquema de diferència de pressions i ventilació hidràulica',
          sourceLabel: 'Imatge oficial: MAN.INES.000 v.1 (pàg. 29) — Incendis Estructurals',
          metrics: [
            { value: 'Sense dispersió', label: 'No envia fum a locals sans' },
            { value: 'Gasos pesants', label: 'Bona extracció en soterranis' },
            { value: 'Subordinada', label: 'Autoritzada pel Cap d’Intervenció' }
          ],
          example: 'Amb la llança en con buit orientada cap a fora des de l’interior d’una finestra, el raig arrossega els fums i crea pressió negativa per evacuar el recinte.',
          keyPoint: 'En cas de dubte, espera o aplica antiventilació fins que tinguis el control de l’incendi!'
        }
      ]
    },
    {
      pageNumber: 5,
      shortLabel: 'Pàg. 5 · Cap. 5 Seguretat i CACE',
      title: '5. Seguretat Operativa: Zonatge (15 m / 2×Alçada), CACE, Codi Vermell i 4 Fases d’Entrada',
      subtitle: 'Zona calenta, registre CACE, Codi Vermell/Equip SOS, treball en binomi i Entrada Segura (§5.7.2).',
      blocks: [
        {
          type: 'table',
          title: '5.2–5.5. Zonatge, CACE, Codi Vermell (Equip SOS) i Binomi',
          subtitle: 'Protocols de seguretat del Capítol 5 de MAN.INES.000',
          headers: ['Protocol de Seguretat', 'Valor o Definició Oficial (MAN.INES.000)', 'Aplicació Pràctica'],
          rows: [
            ['5.2.1. Zona lliure davant façana A', 'Espai lliure davant la façana principal.', 'Emplaçament de vehicles (sobretot AEA per treballar en les dues façanes pròximes) i protecció d’evacuació.'],
            ['5.2.2. Zona calenta', '• Habitatges o edificis convencionals: radi de 15 m al voltant de l’entrada i projecció a façana.\n• Naus industrials: doble de l’alçada de la façana (2 × alçada).', 'Riscos de caiguda d’objectes, deflagracions i col·lapse parcial de façana o estructures.'],
            ['5.3. Control d’accessos i ERA (CACE)', 'Registre d’entrada/sortida de la zona calenta per un responsable (fitxes, pissarra o app).', 'Registra: hora d’entrada, binomi que el forma, zona de treball assignada i tasca o objectiu a assolir. Autocontrol i revisió mútua prèvia d’EPI i ERA.'],
            ['5.4. Codi Vermell i Equip SOS', 'Protocol quan un binomi pateix una incidència greu dins l’estructura (pèrdua de comunicació, desorientació, accident, atrapament o emergència mèdica).', '1) Comunicació immediata al CI i a tot el dispositiu (aturar maniobres de risc).\n2) Activació de l’Equip SOS (recerca i extracció).\n3) Preparació de suport i atenció sanitària a l’exterior.'],
            ['5.5. Equip de treball en binomi', 'Criteri bàsic en interiors; mantenir-lo tota la intervenció.', 'NO s’han de formar equips de tres, ni canviar el binomi sense autorització!']
          ],
          footnote: 'Memoritza: Zona calenta = 15 m (habitatges/convencionals) vs. 2 × alçada de la façana (naus industrials)!'
        },
        {
          type: 'text',
          heading: '5.7.2. Tècnica d’Entrada Segura en 4 Fases (Obertura de Porta)',
          paragraphs: [
            "Després d'identificar el millor accés (com una ruta freda), el binomi executa les 4 fases de §5.7.2:",
            "• a) Avaluació de la porta: observar sortida de fum per escletxes, temperatura de la porta o presència de flama; valorar risc de backdraft o flashover induït si el fum és molt fosc, dens i 'batega'.",
            "• b) Obertura parcial i pols d'aigua: obrir només uns centímetres i fer una polvorització curta cap al sostre amb raig difós/polvoritzat; observar el comportament del fum.",
            "• c) Tancament i valoració: si hi ha comportament agressiu (flama viva, gasos molt calents), tancar la porta, refredar de nou i esperar; si baixa la temperatura i és estable, s'entra.",
            "• d) Entrada i tancament controlat: un cop decidida l'entrada, el binomi avança tancant immediatament la porta al darrere per evitar que l'aire exterior provoqui una reactivació del foc."
          ]
        },
        {
          type: 'mnemonic',
          variant: 'mnemonic',
          title: 'Regla Ràpida · Les 4 Fases d’Entrada Segura i Codi Vermell',
          acronym: 'a) Avaluar porta → b) Obrir uns cm + pols → c) Tancar i valorar → d) Entrar i TANCAR AL DARRERE',
          trick:
            "• Fase d (§5.7.2): tancar IMMEDIATAMENT la porta al darrere (no deixar-la oberta amb falca!) per evitar que l'aire exterior reactivi el foc.\n• Codi Vermell (§5.4): incidència greu d'un binomi dins l'estructura → atura maniobres de risc i activa l'Equip SOS de rescat.",
          example: '5.7.3: Evitar atacar el focus amb víctimes a prop (el vapor pot causar cremades greus): prioritzar recerca i extracció immediata.'
        }
      ]
    },
    {
      pageNumber: 6,
      isSummary: true,
      shortLabel: 'Pàg. 6 · 📌 Resum 1/2 (Xifres)',
      title: 'Resum Final (1/2): Taula Mestra de Xifres, Cabals i Metres (MAN.INES.000)',
      subtitle: 'Totes les dades numèriques d’Incendis Estructurals reunides en una sola taula.',
      blocks: [
        {
          type: 'table',
          title: 'Síntesi Numèrica Imprescindible d’Examen — Tema 24 (Incendis Estructurals)',
          subtitle: 'Les 12 dades oficials del manual MAN.INES.000',
          headers: ['Concepte Operatiu', 'Valor Exacte (MAN.INES.000)', 'Recordatori Tàctic'],
          rows: [
            ['1. Els 3 Incendis Històrics (§1.3)', 'Flying (1990) | Torre Windsor (2005) | Badalona (2020)', 'Flying = interior/evacuació | Windsor = col·lapse gratacel | Badalona = atrapats/accés'],
            ['2. Nomenclatura de Façanes (§2.2.8)', 'A = Principal | B = Esquerra | C = Oposada | D = Dreta', 'Numerades sempre en SENTIT HORARI'],
            ['3. Valoració Tridimensional (§3)', 'Les 6 cares de l’estructura', '360° (4 façanes) + part superior + part inferior'],
            ['4. Salvaments en plantes altes (§3.2.2)', 'A partir de la Planta 8 o superior', 'Dificulta o impossibilita el salvament per façana'],
            ['5. Cabals genèrics (§4.1.3)', 'Ø 25 mm = 250 L/min | Ø 45 mm = sobre 400 L/min', 'Cabal operatiu suficient per refredar gasos i garantir seguretat'],
            ['6. Les 5 Parts de la Línia Interior (§4.1.4)', '1. Punt subministrament | 2. Tram aproximació | 3. Tram vertical | 4. Tram atac | 5. Llança', 'En casos complexes, 2a línia pressuritzada a l’exterior'],
            ['7. Polsacions control de gasos (§4.1.5)', '< 1 s (espais petits/passadissos) | 1–5 s (espais amplis)', 'Traços "O", "Z" o "figura de 8" + "pintat de parets"'],
            ['8. Ordre de Recerca (Probabilitat de supervivència, §4.3.1)', '1r Baixa (6–10 min) → 2n Mitja (>10 min) → 3r Mínima (<6 min) → 4t Alta (quasi il·limitada)', 'Risc tèrmic i respiratori; ordre segons portes i protecció'],
            ['9. Zona Calenta (§5.2.2)', 'Habitatges/convencionals: radi 15 m | Naus industrials: 2 × alçada façana', 'Protecció davant caiguda d’objectes, deflagracions i col·lapse'],
            ['10. Registre CACE (§5.3)', 'Hora d’entrada, binomi, zona assignada i tasca/objectiu', 'Autocontrol i revisió mútua prèvia d’EPI i ERA'],
            ['11. Codi Vermell i Equip SOS (§5.4)', 'Incidència greu d’un binomi dins l’estructura → activa Equip SOS', 'Prohibit equips de 3 (§5.5)'],
            ['12. Les 4 Fases d’Entrada Segura (§5.7.2)', 'a) Avaluació porta → b) Obertura parcial + pols → c) Tancament i valoració → d) Entrada i tancament controlat', 'Tancar IMMEDIATAMENT la porta al darrere en entrar']
          ],
          footnote: 'Pàgina 1 de 2 del Resum Executiu del Tema 24 (MAN.INES.000).'
        }
      ]
    },
    {
      pageNumber: 7,
      isSummary: true,
      shortLabel: 'Pàg. 7 · 📌 Resum 2/2 (Punts Clau)',
      title: 'Resum Final (2/2): Maniobres Clau, Decàleg i Paranys d’Examen (MAN.INES.000)',
      subtitle: 'Les regles tàctiques i distincions operatives que garanteixen l’encert al test.',
      blocks: [
        {
          type: 'mnemonic',
          variant: 'mnemonic',
          title: 'Els 5 Punts Crítics del Tema 24 que Sempre Pregunta el Tribunal',
          acronym: 'FAÇANES HORÀRIES | 5 PARTS LÍNIA | RECERCA (Baixa 6–10 min) | PORTA TANCADA | CODI VERMELL → SOS',
          trick:
            "1) FAÇANES A-B-C-D (§2.2.8): Sentit horari (A = principal, B = esquerra, C = oposada, D = dreta).\n2) 5 PARTS LÍNIA (§4.1.4): Subministrament, Aproximació, Vertical, Atac, Llança.\n3) RECERCA — Probabilitat de supervivència (§4.3.1): 1r Baixa (6–10 min) → 2n Mitja (>10 min) → 3r Mínima (<6 min) → 4t Alta (quasi il·limitada).\n4) ENTRADA SEGURA (§5.7.2): en entrar, tancar IMMEDIATAMENT la porta al darrere (no deixar-la oberta).\n5) CODI VERMELL (§5.4): incidència greu d'un binomi dins l'estructura que activa l'Equip SOS de rescat.",
          example: 'Decàleg (§5.8): "Deixar l’incendi enrere sense controlar pot ser perillós. Deixar-lo a sota, pot ser mortal." / "Qui controla la ventilació, controla l’incendi."'
        },
        {
          type: 'table',
          title: 'Casos Pràctics i Supòsits Reals en Servei',
          subtitle: 'Aplicació operativa del manual MAN.INES.000 en incendis d’interior',
          headers: ['Supòsit Real en Servei', 'Tàctica / Control Aplicat', 'Resolució Operativa i Punt Clau'],
          rows: [
            ['1. Incendi en tercer pis amb escala plena de fum', 'Ventilació defensiva amb VPP (§4.4.3)', 'Porta del pis tancada, sortida de fums validada (finestra o claraboia) i ventilador al replà per ventilar l’escala.'],
            ['2. Foc desenvolupat accessible per finestra de planta baixa', 'Maniobra transicional (§4.1.6) + Entrada Segura (§5.7.2)', 'Aplicar aigua des de fora abans d’entrar per reduir energia del motor; després entrar aplicant les 4 fases i tancant immediatament la porta al darrere.'],
            ['3. Fum molt fosc, dens i turbulent que "batega"', 'Lectura del fum (§3.3) + Antiventilació (§4.4.2)', 'Presagi de backdraft o flashover: evitar obertures innecessàries fins tenir l’atac interior a punt.']
          ],
          footnote: 'Recorda (§5.7.3): evitar atacar el focus amb víctimes a prop (el vapor pot causar cremades greus).'
        }
      ]
    }
  ],
  quiz: [
    {
      id: 'q24-1',
      difficulty: 'Difícil',
      question: "Segons l'apartat 4.3.1 del manual MAN.INES.000, quin és l'ordre de prioritat de recerca de víctimes en un incendi estructural en funció de la probabilitat de supervivència?",
      options: [
        '1r Supervivència Mínima (< 6 min) → 2n Baixa (6–10 min) → 3r Mitja (> 10 min) → 4t Alta',
        '1r Supervivència Baixa (6–10 min) → 2n Mitja (> 10 min) → 3r Mínima (< 6 min) → 4t Alta (quasi il·limitada)',
        '1r Supervivència Alta → 2n Mitja (> 10 min) → 3r Baixa (6–10 min) → 4t Mínima (< 6 min)',
        'Es fa sempre a l’atzar sense tenir en compte les portes ni el temps estimat'
      ],
      correctIndex: 1,
      explanation: "El manual (§4.3.1) classifica els espais per probabilitat de supervivència i fixa l'ordre de recerca: 1r Baixa (6–10 min, porta oberta), 2n Mitja (> 10 min, 1 porta tancada), 3r Mínima (< 6 min, recinte del foc) i 4t Alta (2 portes tancades o EI, quasi il·limitada)."
    },
    {
      id: 'q24-2',
      difficulty: 'Fàcil',
      question: "En la nomenclatura estàndard de façanes (A, B, C, D) de l'apartat 2.2.8 de MAN.INES.000, si la Façana A és l'accés principal, quina és la Façana B i quina la Façana D?",
      options: [
        'Façana B = Oposada | Façana D = Esquerra',
        'Façana B = Esquerra respecte d’A | Façana D = Dreta respecte d’A (sentit horari)',
        'Façana B = Dreta respecte d’A | Façana D = Esquerra respecte d’A (sentit antihorari)',
        'Façana B = Coberta | Façana D = Soterrani'
      ],
      correctIndex: 1,
      explanation: 'Ordenades en sentit horari (§2.2.8): A = accés principal, B = esquerra respecte d’A, C = oposada a A i D = dreta respecte d’A.'
    },
    {
      id: 'q24-3',
      difficulty: 'Mitjà',
      question: "Segons l'apartat 4.1.3 del manual MAN.INES.000, quin cabal genèric aporten una línia de 25 mm i una línia de 45 mm?",
      options: [
        'Ø25: 100 L/min | Ø45: 200 L/min',
        'Ø25: 250 L/min | Ø45: sobre 400 L/min',
        'Ø25: 400 L/min | Ø45: 800 L/min',
        'Totes dues treballen a 150 L/min'
      ],
      correctIndex: 1,
      explanation: 'L’apartat 4.1.3 indica literalment que les línies de 25 mm aporten 250 L/min i les línies de 45 mm sobre 400 L/min, de forma genèrica.'
    },
    {
      id: 'q24-4',
      difficulty: 'Mitjà',
      question: "Segons l'apartat 5.2.2 de MAN.INES.000, quines dimensions corresponen a la zona calenta en habitatges o edificis convencionals i en naus industrials?",
      options: [
        '5 metres en habitatges i 15 metres en naus industrials',
        'Radi de 15 m al voltant de l’entrada i projecció a façana en habitatges/convencionals, i doble de l’alçada de la façana en naus industrials',
        '25 metres en habitatges i 50 metres fixos en naus industrials',
        '10 metres en habitatges i 1 vegada l’alçada de la façana en naus industrials'
      ],
      correctIndex: 1,
      explanation: "L'apartat 5.2.2 estableix: radi de 15 m al voltant de l'entrada i projecció de l'incendi a la façana en habitatges o edificis convencionals, i doble de l'alçada de la façana en naus industrials."
    },
    {
      id: 'q24-5',
      difficulty: 'Mitjà',
      question: "Segons l'apartat 5.4 de MAN.INES.000, què és el 'Codi Vermell' i quin equip activa?",
      options: [
        'És un codi exclusiu d’incendis forestals sense relació amb incendis estructurals.',
        'És el protocol d’actuació immediata quan un binomi pateix una incidència greu dins l’estructura (pèrdua de comunicació, desorientació, accident, atrapament o emergència mèdica), i activa l’Equip SOS de rescat.',
        'És l’ordre de demanar un reforç de cabal d’aigua des de l’hidrant més proper.',
        'És la fase final d’extinció quan ja s’ha iniciat la ventilació post-incendi.'
      ],
      correctIndex: 1,
      explanation: 'Segons §5.4, el Codi Vermell és el protocol d’emergència davant una incidència greu d’un binomi dins l’estructura; comporta comunicació immediata al CI/dispositiu, activació de l’Equip SOS de rescat i preparació del suport sanitari exterior.'
    },
    {
      id: 'q24-6',
      difficulty: 'Mitjà',
      question: "Quines 6 cares s'inclouen en la valoració inicial d'un incendi estructural (§3) i a partir de quina planta s'indica que es dificulten o impossibiliten els salvaments per façana (§3.2.2)?",
      options: [
        "Les 4 façanes, la coberta i el nucli d'escala; a partir de la Planta 5.",
        "El 360° (4 façanes) i la part superior i inferior de l'estructura; a partir de la Planta 8 o superior.",
        "Les 6 plantes superiors al focus; a partir de la Planta 12.",
        "Només les façanes A i C; a partir de la Planta 3."
      ],
      correctIndex: 1,
      explanation: "La valoració inclou les 6 cares: 360° + part superior + part inferior (§3). En plantes altes (§3.2.2), hi ha dificultats o impossibilitat de fer salvaments per façana a partir de la planta 8 o superior."
    },
    {
      id: 'q24-7',
      difficulty: 'Mitjà',
      question: "Quins són els 4 indicadors de la columna de fum descrits a l'apartat 3.3.1–3.3.4 de MAN.INES.000 i quins tres colors de fum recull el manual?",
      options: [
        "Color, Densitat, Velocitat de sortida/turbulència i Direcció/localització del punt de sortida; colors: negre fosc/negre, gris fosc i gris clar/blanc.",
        "Temperatura, Pressió, Humitat i Olor; colors: groguenc, vermell i blau.",
        "Alçada, Amplada, Pes i Flama; colors: blanc, taronja i marró.",
        "Durada, Lluminositat, So i Radiació; colors: transparent, groc i violeta."
      ],
      correctIndex: 0,
      explanation: "Els 4 apartats de §3.3 són: Color (§3.3.1: negre fosc/negre, gris fosc, gris clar/blanc), Densitat (§3.3.2), Velocitat de sortida i turbulència (§3.3.3) i Direcció i localització del punt de sortida (§3.3.4)."
    },
    {
      id: 'q24-8',
      difficulty: 'Mitjà',
      question: "Quines són les 5 parts d'una línia d'aigua interior per a incendi d'habitatge o similar segons l'apartat 4.1.4 de MAN.INES.000?",
      options: [
        "1) Hidrant, 2) Bomba, 3) Mànega Ø70, 4) Ràcord Barcelona i 5) Llança.",
        "1) Alimentació, 2) Estesa, 3) Bifurcació, 4) Línia d'atac i 5) Línia de seguretat.",
        "1) Bomba, 2) Columna seca, 3) Reducció, 4) Bucle i 5) Escuma.",
        "1) Punt de subministrament, 2) Tram d'aproximació, 3) Tram vertical, 4) Tram d'atac i 5) Llança."
      ],
      correctIndex: 3,
      explanation: "L'apartat 4.1.4 enumera literalment les 5 parts: Punt de subministrament, Tram d'aproximació, Tram vertical, Tram d'atac i Llança."
    },
    {
      id: 'q24-9',
      difficulty: 'Mitjà',
      question: "Segons l'apartat 4.1.5 de MAN.INES.000, quina durada tenen les polsacions de control de gasos calents en espais petits/passadissos i en edificis grans/espais amplis, i què és el 'pintat de parets'?",
      options: [
        "Curta de 5–10 s i llarga de 30 s; el pintat de parets és marcar portes amb guix.",
        "Molt curtes (< 1 s) en espais petits/passadissos i una mica més llargues (1–5 s) en edificis grans/espais amplis; el pintat de parets és el refredament de superfícies combustibles (ex. cases de fusta) per limitar la pirolització.",
        "Exclusivament polsacions de 10 s; el pintat de parets és l'aplicació d'escuma a façanes.",
        "No hi ha polsacions, només raig tens continu."
      ],
      correctIndex: 1,
      explanation: "Segons §4.1.5: < 1 s en espais petits o passadissos (cap al sostre sense alterar l'equilibri ni generar massa vapor), 1–5 s en edificis grans o espais amplis, moviments en 'O', 'Z' o 'figura de 8', i 'pintat de parets' per refredar superfícies combustibles i limitar la pirolització."
    },
    {
      id: 'q24-10',
      difficulty: 'Mitjà',
      question: "Quin avantatge específic destaca l'apartat 4.4.4 de MAN.INES.000 respecte a la Ventilació per Pressió Negativa (VPN, mecànica o hidràulica)?",
      options: [
        "No dispersa fums a locals no afectats, ofereix pocs riscos induïts, fa bona extracció de gasos més pesants que l'aire i es pot utilitzar en soterranis.",
        "Es pot aplicar sense identificar cap obertura de sortida i directament sobre el focus de l'incendi.",
        "Crea una forta sobrepressió interior que empeny el fum cap a les plantes superiors.",
        "Només funciona en naus industrials amb coberta col·lapsada."
      ],
      correctIndex: 0,
      explanation: "Segons §4.4.4, la VPN (mitjans mecànics o hidràulics situats dins del recinte prop de la sortida) no dispersa fums a locals no afectats, és simple i ràpida si aprofita instal·lacions muntades, ofereix pocs riscos induïts, és bona amb gasos més pesants que l'aire i es pot usar en soterranis."
    },
    {
      id: 'q24-11',
      difficulty: 'Difícil',
      question: "Quins 7 entorns d'intervenció diferencia l'apartat 2.2 del manual MAN.INES.000 segons les particularitats de l'estructura afectada?",
      options: [
        "1) Habitatges, 2) Locals comercials, 3) Naus industrials, 4) Centres educatius/sanitaris/residencials, 5) Infraestructures subterrànies (aparcaments, túnels...), 6) Edificis de gran alçada i 7) Interior de grans vaixells.",
        "1) Fusta, 2) Formigó, 3) Acer, 4) Pedra, 5) Vidre, 6) Porexpan i 7) Plàstic.",
        "1) Forestal, 2) Agrícola, 3) IUF, 4) Vegetació urbana, 5) Vehicles, 6) Contenidors i 7) Abocadors.",
        "1) Baix, 2) Mitjà, 3) Alt, 4) Soterrani, 5) Coberta, 6) Façana i 7) Pati interior."
      ],
      correctIndex: 0,
      explanation: "L'apartat 2.2 enumera exactament aquests 7 entorns: 2.2.1 Habitatges unifamiliars o plurifamiliars, 2.2.2 Locals comercials, 2.2.3 Naus industrials, 2.2.4 Centres educatius, sanitaris o residencials, 2.2.5 Infraestructures subterrànies, 2.2.6 Edificis de gran alçada i 2.2.7 Interior de grans vaixells."
    },
    {
      id: 'q24-12',
      difficulty: 'Difícil',
      question: "Quines són les 4 fases de la tècnica d'entrada segura (§5.7.2) i quines dades registra el control d'accessos i ERA (CACE, §5.3)?",
      options: [
        "a) Projectar aigua per sota la porta → b) Forçar pany → c) Entrar de peu → d) Ventilar; el CACE només registra la matrícula del camió.",
        "a) Avaluació de la porta → b) Obertura parcial (uns cm) i pols d'aigua al sostre → c) Tancament i valoració → d) Entrada i tancament controlat (tancant immediatament la porta al darrere); el CACE registra hora d'entrada, binomi, zona assignada i tasca/objectiu.",
        "a) Connectar ERA dins el pis → b) Obrir finestres → c) Deixar falca → d) Entrar; el CACE només controla les càmeres tèrmiques.",
        "a) Obrir del tot la porta → b) Atacar focus → c) Tancar porta → d) Sortir; el CACE registra només l'hora de sortida."
      ],
      correctIndex: 1,
      explanation: "Segons §5.7.2, en la fase d) el binomi avança tancant immediatament la porta al darrere per evitar que l'aire exterior reactivi el foc. Segons §5.3, el CACE registra hora d'entrada, binomi que el forma, zona de treball assignada i tasca o objectiu a assolir."
    },
    {
      id: 'q24-13',
      difficulty: 'Mitjà',
      question: "Mirant des de la façana principal A, surt un fum negre molt dens, opac i a gran velocitat amb moviment turbulent per la façana oposada, i cal situar un vehicle a la façana dreta. Com s'identifiquen aquestes façanes (§2.2.8) i què indica el fum (§3.3)?",
      options: [
        "Oposada = B; dreta = C | Fum en fase d'extinció.",
        "Oposada = C; dreta = D (sentit horari, B a l'esquerra) | Combustió incompleta/dèficit d'oxigen, alta pressió interna, temperatures elevades i presagi de flashover o backdraft.",
        "Oposada = B; dreta = D | Només vapor d'aigua net.",
        "Oposada = 2; dreta = 1 (nomenclatura forestal)."
      ],
      correctIndex: 1,
      explanation: "Segons §2.2.8 (sentit horari): A = principal, B = esquerra, C = oposada, D = dreta. Segons §3.3, fum negre fosc/negre molt dens i turbulent a gran velocitat anuncia combustió incompleta, alta pressió/Tª i risc de flashover o backdraft."
    },
    {
      id: 'q24-14',
      difficulty: 'Mitjà',
      question: "Respecte a la maniobra transicional (§4.1.6) i el control de gasos calents (§4.1.5) de MAN.INES.000, quina afirmació és INCORRECTA?",
      options: [
        "La maniobra transicional és un atac ofensiu exterior directe a nivell de terra abans d'entrar per reduir temperatura i energia del motor de l'incendi.",
        "La maniobra transicional es pot fer per finestres, portes obertes o façanes trencades.",
        "La maniobra transicional substitueix completament l'atac interior, de manera que ja no cal entrar a l'estructura.",
        "En el control de gasos calents s'usen moviments amplis ('O', 'Z' o 'figura de 8') i polsacions curtes (<1 s) o llargues (1–5 s)."
      ],
      correctIndex: 2,
      explanation: "És incorrecte: §4.1.6 especifica literalment que la maniobra transicional NO substitueix l'atac interior, sinó que el prepara i el fa més segur."
    },
    {
      id: 'q24-15',
      difficulty: 'Difícil',
      question: "Segons l'apartat 2.2.3 i 2.2.5 de MAN.INES.000, quina característica és pròpia respectivament d'una nau industrial i d'una infraestructura subterrània (aparcament/túnel)?",
      options: [
        "Nau industrial: treball exterior possible amb monitors i grans cabals per alt risc de col·lapse | Subterrània: ventilació natural limitada, fum calent confinat i risc elevat d'atrapament, esgotament i desorientació.",
        "Nau industrial: propagació lenta i risc nul de col·lapse | Subterrània: ventilació natural abundant i visibilitat garantida.",
        "Totes dues presenten exactament les mateixes condicions que un habitatge unifamiliar.",
        "Nau industrial: prohibit usar monitors exteriors | Subterrània: es recomana fer servir l'ascensor en fase activa."
      ],
      correctIndex: 0,
      explanation: "Segons §2.2.3, en naus industrials amb alt risc de col·lapse un plantejament possible és el treball exterior amb monitors i grans cabals. Segons §2.2.5, sota rasant la ventilació natural és limitada i l'orientació/comunicació són primordials davant el risc d'atrapament, esgotament i desorientació."
    },
    {
      id: 'q24-16',
      difficulty: 'Difícil',
      question: "En la fase d) de la tècnica d'entrada segura (§5.7.2) i respecte a la regla del binomi (§5.5) de MAN.INES.000, quina actuació és la correcta?",
      options: [
        "Deixar sempre la porta oberta amb una falca i formar un equip de tres bombers per reforçar la línia interior.",
        "Avançar tancant immediatament la porta al darrere per evitar que l'aire exterior provoqui una reactivació del foc, mantenint el binomi (no formar equips de tres ni canviar-lo sense autorització).",
        "Separar el binomi perquè un bomber busqui víctimes sol mentre l'altre ataca el focus.",
        "Aplicar VPP directa contra el focus abans d'obrir cap sortida de fum."
      ],
      correctIndex: 1,
      explanation: "Segons §5.7.2 d), s'avança tancant immediatament la porta al darrere; segons §5.5, el treball en binomi s'ha de mantenir tota la intervenció: no s'han de formar equips de tres ni canviar el binomi sense autorització."
    },
    {
      id: 'q24-17',
      difficulty: 'Mitjà',
      question: "S'observa un fum molt dens i opac sortint a gran velocitat per les esquerdes i el marc d'una porta tancada, sense flama visible. Quina interpretació correspon segons §3.3.2–3.3.4 de MAN.INES.000?",
      options: [
        "Incendi ja extingit i fred.",
        "Pressió interna elevada en un espai tancat, alta temperatura i risc de flashover o backdraft.",
        "Corrent d'aire net exterior sense risc de combustió.",
        "Fum lleuger i transparent propi d'un foc allunyat."
      ],
      correctIndex: 1,
      explanation: "Segons §3.3.2–3.3.4, el fum molt dens/opac a gran velocitat i sortint per esquerdes o marcs evidencia pressió interna elevada, temperatures elevades i risc imminent de flashover o backdraft."
    },
    {
      id: 'q24-18',
      difficulty: 'Mitjà',
      question: "Quina diferència bàsica recull el manual sobre la Ventilació per Pressió Positiva (VPP, §4.4.3) i l'Antiventilació (§4.4.2)?",
      options: [
        "VPP introdueix aire net per sobrepressió amb punt de sortida prèviament identificat; Antiventilació manté espais tancats (p. ex. amb cortina smoke stopper) per limitar l'aportació d'aire fins que l'atac interior estigui a punt.",
        "VPP tanca portes i finestres; Antiventilació col·loca ventiladors apuntant directament al focus.",
        "Són sinònims exactes i s'apliquen sense autorització del CI.",
        "VPP s'usa només en incendis forestals i Antiventilació només en vehicles."
      ],
      correctIndex: 0,
      explanation: "La VPP (§4.4.3) crea sobrepressió amb sortida definida (mai directa al focus); l'Antiventilació (§4.4.2) evita aportació d'aire mantenint els espais tancats (cortines bloquejadores smoke stopper)."
    },
    {
      id: 'q24-19',
      difficulty: 'Mitjà',
      question: "Respecte a les consideracions d'entrada segura (§5.7.3) i al decàleg (§5.8) del manual MAN.INES.000, quina afirmació és INCORRECTA?",
      options: [
        "Cal evitar atacar el focus amb víctimes a prop, ja que el vapor pot causar cremades greus; s'ha de prioritzar la recerca i extracció immediata.",
        "L'absència de fum no indica absència d'incendi.",
        "Deixar l'incendi enrere sense controlar pot ser perillós; deixar-lo a sota pot ser mortal.",
        "Les persones són la nostra prioritat, per tant el rescat sempre ha de ser la primera acció a executar abans de qualsevol control del foc o autoprotecció."
      ],
      correctIndex: 3,
      explanation: "Afirmació incorrecta: el decàleg (§5.8) diu literalment: 'Les persones són la nostra prioritat, però el rescat potser no ha de ser la primera acció a executar' (i §5.7.3 precisa que es pot fer un atac inicial al foc si és imprescindible per garantir l'autoprotecció dels intervinents)."
    }
  ]
};
