export const tema27Inundacions = {
  id: 'tema-34',
  number: 34,
  code: 'MAN.SVMN.001',
  title: 'Intervenció Bàsica en Inundacions, Hidrologia, Llindars SMC i Rescat Aquàtic',
  category: 'Manual Operatiu SGO — Salvament Aquàtic i Inundacions',
  estimatedMinutes: 50,
  importance: {
    title: "Radar d'Examen — Tema 34 (MAN.SVMN.001 v.1): Inundacions, Període de Retorn i SMC",
    frequency: 'Molt Alta (3-4 preguntes fixes sobre T10/T50/T100/T500, llindars SMC 20/40 mm i 100/200 mm, maniobres i límits Douglas)',
    summary:
      "Manual d'inundacions i rescat aquàtic: impacte (> 40%) i riuades històriques (Vallès 1962 ~1.000 morts, Francolí 2019), dinàmica fluvial (meandre exterior i aiguabarreig), Període de Retorn (T10=10%, T50=2%, T100=1%, T500=0,2%), llindars SMC (30 min >20/>40 mm; 24 h >100/>200 mm, escala 0–6), maniobres (Indirectes prioritàries, Combinades desembragables), límits Douglas (≤2,5 m / Grau 4) i zonatge aquàtic.",
    hotTopics: [
      'Cap. 1: Les inundacions representen > 40% dels desastres naturals mundials. Episodis (§1.2): Vallès Occidental 1962 (gairebé 1.000 morts), Bages/Baix Llobregat 1971 (21 morts), Tarragona 1994, Terres de l’Ebre (2018, 2021, 2023) — més Espluga de Francolí 2019 (GREC, ap. 4.10). Mesures estructurals vs. no estructurals (1.4.b: cartografia i regulació urbanística = acció més important!).',
      'Cap. 2: Parts del riu (2.2: meandre exterior i aiguabarreig), 4 tipus d’inundacions (2.3: fluvials, avinguda sobtada/flash floods, costaneres, urbanes) i Període de Retorn (2.4, P = 1/T: T10=10%, T50=2%, T100=1%, T500=0,2%).',
      'Cap. 3: Llindars SMP del SMC: 30 min (>20 / >40 mm) i 24 h (>100 / >200 mm), escala 0–6. Eines digitals (3.2 — 3 visors!): Mapa interactiu Protecció Civil, Aforadors ACA (conques internes) i SAIH Ebro.',
      'Cap. 4-5: 4 tipus de bombes (4.1), embarcacions (4.6: mai motor amb víctimes submergides properes!), 3 maniobres de rescat (4.4: Indirectes prioritàries, Directes, Combinades desembragables). Zonatge (5.2: Zona Calenta = Zona d’Aigua + Zona Humida), LACES aquàtic (5.3) i altres riscos (5.4: hidrocució, animals perillosos).'
    ],
    traps: [
      'Confondre la probabilitat anual d’un Període de Retorn T50 (P = 1/50 = 0,02 = 2% anual, NO pas 50%!) o T500 (P = 1/500 = 0,2% anual, NO pas 5%)!',
      'Lligar un bomber amb un nus fix a una corda dins d’un riu amb corrent fort: és MORTAL perquè la pressió de l’aigua el submergeix! En maniobres combinades la corda ha d’anar SEMPRE a la zafada ràpida (sistema DESEMBRAGABLE) de l’armilla o a un cap flotant!',
      'Confondre on s’erosiona un meandre: el corrent colpeja i excava la PART EXTERIOR de la corba (on el marge pot col·lapsar sota els peus o el camió!), mentre que a la part interior sedimenta.'
    ]
  },
  pages: [
    {
      pageNumber: 1,
      shortLabel: 'Pàg. 1 · Cap. 1-2 Història i Retorn (T)',
      title: '1–2. Impacte Històric a Catalunya, Dinàmica Fluvial i Període de Retorn (T10 a T500)',
      subtitle: 'Vallès 1962 (~1.000 morts), meandre exterior, aiguabarreig i càlcul de la probabilitat anual (P = 1/T).',
      blocks: [
        {
          type: 'text',
          heading: '1. Impacte de les Inundacions (> 40%) i Episodis Històrics a Catalunya',
          paragraphs: [
            "Les inundacions representen MÉS DEL 40% (> 40%) de tots els desastres naturals mundials. A Catalunya destaquen (§1.2) la riuada del Vallès Occidental de 1962 (gairebé 1.000 morts), les del Bages i Baix Llobregat de 1971 (21 morts), Tarragona 1994 i les Terres de l'Ebre (2018, 2021 i 2023). (Les inundacions de l'Espluga de Francolí de 2019 es citen a l'apartat 4.10 sobre valoració estructural del GREC.)",
            "La protecció combina MESURES ESTRUCTURALS (1.4.a: dics, murs, basses de laminació, clavegueram) i MESURES NO ESTRUCTURALS (1.4.b: la cartografia de zones inundables i la regulació urbanística — que és l'acció més important a nivell de reducció del risc! —, gestió integral de conques, alertes primerenques, plans d'emergència com INUNCAT i educació preventiva).",
            "El GRAE Subaquàtic (amb seu a Cerdanyola) disposa d'embarcacions pneumàtiques tipus RAFT, propulsors aquàtics, robots submarins ROV i equips de busseig."
          ]
        },
        {
          type: 'diagram',
          title: 'Escala de Douglas (Estat de la Mar) i Llindar Operatiu Bombers (> 2,5 m)',
          diagramType: 'douglas_beaufort_scales',
          caption:
            'Graus 0 a 9 de l’Escala de Douglas, alçada d’onades i llindar crític d’entrada a l’aigua per a no especialistes (> 2,5 m).'
        },
        {
          type: 'text',
          heading: '2.1–2.4. Dinàmica Fluvial (2.2), Tipus d’Inundacions (2.3) i Període de Retorn (2.4)',
          paragraphs: [
            "Un riu es divideix en tram Alt (capçalera), Mitjà (meandres) i Baix (plana/desembocadura). Parts d'un riu (§2.2): llera, marge, terrasses fluvials, MEANDRE (erosió i col·lapse a la part exterior de la corba) i AIGUABARREIG (confluència de dos rius on el cabal es pot multiplicar).",
            "• 4 tipus d'inundacions (§2.3): 1) Fluvials (desbordament progressiu de rius i rieres), 2) Avinguda sobtada / flash floods (conques petites i pendents acusades; les més perilloses!), 3) Costaneres (temporals marítims/llevantades) i 4) Urbanes (col·lapse de clavegueram o trencament de xarxa)."
          ]
        },
        {
          type: 'table',
          title: '2.4. Taula Oficial del Període de Retorn (T) i Probabilitat Anual (MAN.SVMN.001)',
          subtitle: 'Fórmula P (%) = (1 / T) × 100 — Pregunta segura d’examen!',
          headers: ['Període de Retorn (T)', 'Probabilitat que passi en 1 Any', 'Classificació Oficial de la Zona Inundable'],
          rows: [
            ['T = 10 anys (T10)', '10% anual (1 / 10)', 'Zona d’inundació FREQÜENT (cobreix T10 i T25 = 4% anual)'],
            ['T = 50 anys (T50)', '2% anual (1 / 50)', 'Zona d’inundació OCASIONAL (T50 a T100)'],
            ['T = 100 anys (T100)', '1% anual (1 / 100)', 'Inundació GREU · Referència principal de limitació en planificació urbanística'],
            ['T = 500 anys (T500)', '0,2% anual (1 / 500)', 'Zona d’inundació EXCEPCIONAL (màxima extensió cartografiada a l’INUNCAT)']
          ],
          footnote: 'Truc matemàtic: Divideix sempre 100 entre els anys T! T10 → 100/10 = 10%; T50 → 100/50 = 2%; T100 → 100/100 = 1%; T500 → 100/500 = 0,2%.'
        },
        {
          type: 'visualGuide',
          code: 'MAN.SVMN.001 · §2.2',
          title: 'Parts d’un Riu i Punts Crítics d’Inundació',
          imageSrc: '/manual-figures/t34_parts_riu.jpg',
          imageAlt: 'Esquema dels trams alt, mitjà i baix d’un riu amb meandre, delta i desembocadura',
          sourceLabel: 'Imatge oficial: MAN.SVMN.001 v.1 (pàg. 9) — Inundacions',
          metrics: [
            { value: 'Tram Alt', label: 'Màxima velocitat i erosió' },
            { value: 'Meandre', label: 'Erosió a la part exterior' },
            { value: 'Aiguabarreig', label: 'Suma cabals (punt crític)' }
          ],
          example: 'Als aiguabarreigs conflueixen dos cursos i el cabal es pot multiplicar de cop; en un meandre, la corba exterior rep la màxima força de l’aigua i pot col·lapsar.',
          keyPoint: 'Les rieres urbanes canalitzades generen una falsa sensació de seguretat, però són zones de risc altíssim de riuades flash (flash floods)!'
        }
      ]
    },
    {
      pageNumber: 2,
      shortLabel: 'Pàg. 2 · Cap. 3 Llindars SMC i Visors',
      title: '3. Meteorologia Operativa: Llindars SMP del SMC (30 min i 24 h), Escala 0–6 i Visors',
      subtitle: 'Intensitat (> 20 / > 40 mm en 30 min) vs. Acumulació (> 100 / > 200 mm en 24 h), ACA i SAIH Ebro.',
      blocks: [
        {
          type: 'text',
          heading: '3.1–3.3. Avisos SMP del Servei Meteorològic de Catalunya (SMC) i Visors',
          paragraphs: [
            "L'SMC emet avisos de Situació Meteorològica de Perill (SMP) per pluja amb dos paràmetres (1 mm = 1 L/m²): 1) INTENSITAT EN 30 MINUTS (xàfecs torrencials: Baix > 20 mm / Alt > 40 mm) i 2) ACUMULACIÓ EN 24 HORES (temporals persistents: Baix > 100 mm / Alt > 200 mm).",
            "La Matriu de Perill de l'SMC assigna un nivell de 0 a 6: Nivell 0 = Verd (sense perill); Nivells 1–3 = llindar baix superat (Groc/Taronja); Nivells 4–6 = llindar alt superat (Taronja/Vermell).",
            "Per valorar el risc i seguir cabals en temps real, l'apartat 3.2 cita 3 VISORS digitals oficials: 1) Mapa interactiu de Protecció Civil de Catalunya (cons de dejecció, zones inundables per període de retorn, passos inundables), 2) Mapa d'aforadors de l'ACA (conques internes, embassaments i radar) i 3) Mapa SAIH Ebro (conca de l'Ebre, menys aforadors)."
          ]
        },
        {
          type: 'text',
          heading: '⚠️ No confondre! Període de Retorn (T10/T100/T500) i Llindars SMC (30 min vs. 24 h)',
          paragraphs: [
            "• PERÍODE DE RETORN (P = 1/T): T50 NO vol dir 50% anual, sinó 1/50 = 2% anual! T10 = 10% (freqüent); T100 = 1% (referència urbanística); T500 = 0,2% (excepcional).",
            "• LLINDARS SMC: En 30 minuts = 20 mm (baix) i 40 mm (alt); en 24 hores = 100 mm (baix) i 200 mm (alt). El llindar alt és sempre el DOBLE del baix."
          ]
        },
        {
          type: 'table',
          title: 'Llindars Oficials d’Avís SMP per Pluja del SMC i Escala 0–6 (MAN.SVMN.001 Cap. 3)',
          subtitle: 'Xifres exactes en mm (L/m²) per a 30 minuts i 24 hores',
          headers: ['Paràmetre Meteorològic SMC', 'Llindar Superat BAIX (Graus 1–3)', 'Llindar Superat ALT (Graus 4–6)', 'Risc Operatiu Associat'],
          rows: [
            ['Intensitat de Pluja (en 30 minuts)', '> 20 mm en 30 min (20 L/m²)', '> 40 mm en 30 min (40 L/m²)', 'Crescudes sobtades (flash floods) en rieres, torrents i passos soterrats'],
            ['Acumulació de Pluja (en 24 hores)', '> 100 mm en 24 h (100 L/m²)', '> 200 mm en 24 h (200 L/m²)', 'Desbordament de grans rius, saturació del terreny i esllavissades'],
            ['Matriu de Perill SMC (Escala 0 a 6)', '0 = Verd | 1–2 = Groc | 3 = Taronja', '4 = Taronja | 5–6 = Vermell (Màxim)', 'Combina el llindar físic amb la probabilitat d’ocurrència'],
            ['3 Visors Hidrològics Oficials (ap. 3.2)', '1. Mapa interactiu PC · 2. Aforadors ACA', '3. SAIH Ebro (Conca de l’Ebre)', 'Cons de dejecció / passos (PC) i cabals/embassaments en temps real (ACA i SAIH)']
          ]
        }
      ]
    },
    {
      pageNumber: 3,
      shortLabel: 'Pàg. 3 · Cap. 4-5 Maniobres i Seguretat',
      title: '4–5. Maniobres (Indirectes, Directes, Combinades), Límits Douglas i Zonatge Aquàtic',
      subtitle: 'Prioritat de maniobres indirectes, sistema desembragable, límit mar 2,5 m / riu Grau 3 i Zona d’Aigua + Humida.',
      blocks: [
        {
          type: 'text',
          heading: '4.1–4.4. Buidatge, Potabilització i Les 3 Categories de Rescat Aquàtic',
          paragraphs: [
            "L'apartat 4.1 enumera 4 tipus de bombes de buidatge: 1) Autobombes, 2) Motobombes, 3) Electrobombes i 4) Bombes especials per a llots i aigües greixoses (més contenció 4.2 i potabilització 4.3 en 2 fases: Clarificació + Desinfecció). En embarcacions (§4.6): sense motor (pantanoses/poc calat/vegetació) vs. amb motor (mai operar amb motor en presència de víctimes submergides properes!).",
            "Les maniobres de rescat aquàtic es divideixen en 3 categories: 1) INDIRECTES (des de fora amb bossa de rescat, perxa, mànega inflada o AEA: són SEMPRE PRIORITÀRIES!), 2) DIRECTES (nedant fins a la víctima, risc molt alt) i 3) COMBINADES (entrar assegurat amb corda).",
            "⚠️ En maniobres COMBINADES la corda MAI es lliga fixa al cos: va al sistema DESEMBRAGABLE (zafada ràpida) de l'armilla o a un cap flotant per evitar morir ofegat per la força del corrent!"
          ]
        },
        {
          type: 'table',
          title: '4.1. Selecció de Bombes en Buidatge i Esgotament d’Aigües i Fangs (MAN.SVMN.001)',
          subtitle: 'Quina bomba triar segons el tipus d’aigua, l’accés i la ventilació de l’espai',
          headers: ['Tipus de Bomba', 'Quan s’Utilitza (Situació del Manual)', 'Avantatge i Precaució Operativa'],
          rows: [
            ['Autobomba (camió)', 'Aigües clares o lleugerament brutes en zones accessibles per al vehicle.', 'Gran cabal sostingut; vigilar aspiració màxima teòrica (≤ 7–7,5 m) i evitar sòlids abrasius.'],
            ['Motobomba (portàtil)', 'Llocs de difícil accés on no pot entrar l’autobomba i no hi ha xarxa elèctrica.', 'Portàtil i autònoma (motor combustió): usar SEMPRE a l’exterior o zones ventilades (mai dins soterranis tancats pel CO!).'],
            ['Electrobomba submergible', 'Interiors, soterranis o espais tancats amb accés elèctric (o grup electrogen a l’exterior).', 'Zero fums de combustió dins l’edifici; tallar abans la instal·lació elèctrica pròpia de l’immoble inundat.'],
            ['Bomba especial de llots / aigües greixoses', 'Buidatge d’aigua amb abundant fang, sorra, greixos o materials en suspensió.', 'Pas ample que evita l’obturació del rodet que sí que bloquejaria una bomba convencional.'],
            ['Turbobomba i Hidroerenjador (equip complementari)', 'Fora de la llista de 4 tipus de l’ap. 4.1: útils per a grans cabals d’aigua bruta/desnivells > 7,5 m impulsats per l’autobomba.', 'Sense risc de cavitació ni peces elèctriques submergides; l’hidroerenjador aprofita l’efecte Venturi.']
          ],
          footnote: 'L’apartat 4.1 llista exactament 4 tipus de bombes (Autobombes, Motobombes, Electrobombes i Bombes especials per a llots i aigües greixoses) i 4 factors: tipus d’aigua, capacitat, distància/desnivell i destí de l’aigua.'
        },
        {
          type: 'diagram',
          title: 'Zonatge Aquàtic (Zona d’Aigua + Zona Humida), Meandre Exterior i Períodes de Retorn / SMC',
          diagramType: 'flood_zones',
          caption:
            'Esquerra: la Zona Calenta integra la Zona d’Aigua i la Zona Humida (marges); sempre amb Guaita AIGÜES AMUNT, equip de seguretat AIGÜES AVALL i vigilant l’erosió a la corba exterior del meandre. Dreta: resum de T10–T500, llindars SMC i límits Douglas.'
        },
        {
          type: 'table',
          title: '5.1–5.5. Límits Operatius per a NO Especialistes, Escala Douglas i Zonatge (MAN.SVMN.001)',
          subtitle: 'Frontera d’actuació entre dotacions de parc i especialistes GRAE',
          headers: ['Àmbit de Seguretat Aquàtica', 'Límit Oficial / Estructura del Manual', 'Regla d’Autoprotecció Obligatòria'],
          rows: [
            ['Límit al Mar (Escala Douglas)', 'Evitar entrar amb onatge > 2,5 m (Maregassa = Grau 5 Douglas: 2,5 a 4 m)', 'Fins a Forta Maror (Grau 4 Douglas: 1,25 a 2,5 m) és el límit màxim per a no especialistes'],
            ['Límit en Rius i Desembossament', 'Evitar entrar en rius d’aigües braves de Grau > 3 (Escala I–VI)', 'PROHIBIT a no especialistes entrar a l’aigua per a maniobres de DESEMBOSSAMENT (efecte sifó mortal!)'],
            ['Zonatge en Rescat Aquàtic (ap. 5.2)', 'ZONA CALENTA = Zona d’Aigua (crítica) + Zona Humida (marges/espigons/rampes)', 'A la Zona Humida és obligatori portar armilla de flotació i casc (MAI l’EPI de foc pesant!)'],
            ['Sistema LACES Aquàtic (ap. 5.3)', 'L Observador · A Punts d’ancoratge · C Comunicacions · E Rutes d’escapament · S Zona segura', 'Línia desembragable/punt segur per retirar-se i zona lliure d’aigua o punts elevats'],
            ['Altres Riscos Habituals (ap. 5.4)', 'Hipotèrmia i HIDROCUCIÓ · Risc elèctric · Col·lapse · Contaminació · Arrossegament · ANIMALS perillosos', 'Accés progressiu i EPI tèrmic; amb animals grans/perillosos: embarcació o maniobres indirectes!']
          ]
        }
      ]
    },
    {
      pageNumber: 4,
      shortLabel: 'Pàg. 4 · Mode Nen Petit i Trucs',
      title: 'Síntesi Visual i Trucs Mnemotècnics: Períodes de Retorn, SMC i Seguretat al Riu',
      subtitle: 'Com memoritzar totes les xifres del manual MAN.SVMN.001 en 1 minut.',
      blocks: [
        {
          type: 'easy',
          title: 'Mode Nen Petit: Per què l’EPI de foc és una àncora mortal a l’aigua i el truc del "20/40 i 100/200"',
          metaphor:
            'Tres regles vitals que salven vides i punts a l’examen:',
          explanation:
            "• 1. ZONA HUMIDA = ARMILLA I CASC (mai jaquetó ni botes de foc!): si caus a l'aigua, el vestit de foc pesa desenes de quilos i t'enfonsa.\n• 2. AL RIU: Guaita AIGÜES AMUNT (avisa de troncs i crescudes) | Equip de Seguretat AIGÜES AVALL (pesca amb bosses de rescat).\n• 3. LLINDARS SMC: 30 min = >20 i el doble (>40 mm) | 24 h = >100 i el doble (>200 mm)!",
          takeaway: 'SMC 30 min = >20 / >40 mm | SMC 24 h = >100 / >200 mm | Mar màx. = 2,5 m (Grau 4) | Riu màx. = Grau 3.'
        }
      ]
    },
    {
      pageNumber: 5,
      isSummary: true,
      shortLabel: 'Pàg. 5 · Resum 1/2',
      title: 'Resum Imprescindible d’Examen (1/2) — Història, Hidrologia, Període de Retorn i SMC',
      subtitle: 'Síntesi d’alta densitat dels Capítols 1, 2 i 3 del manual MAN.SVMN.001.',
      blocks: [
        {
          type: 'table',
          title: 'Quadre Sinòptic 1: Dades Històriques, Períodes de Retorn i Llindars SMC',
          subtitle: 'Totes les xifres dels Capítols 1, 2 i 3',
          headers: ['Concepte', 'Dada Oficial Exacta', 'Detall d’Examen'],
          rows: [
            ['Impacte Mundial i Història (§1.2)', '> 40% dels desastres mundials · Vallès 1962 (gairebé 1.000 morts) · 1971 (21 morts)', 'Tarragona 1994 · Terres de l’Ebre 2018/2021/2023 (Espluga de Francolí 2019: ap. 4.10 GREC)'],
            ['Parts del Riu (2.2) i 4 Tipus (2.3)', 'Meandre: erosió exterior · Aiguabarreig: confluència', '4 tipus: fluvials, avinguda sobtada (flash floods), costaneres i urbanes'],
            ['Període de Retorn (2.4, P = 1/T)', 'T10 = 10% · T50 = 2% · T100 = 1% · T500 = 0,2% de probabilitat anual', 'Freqüent (T10/T25), Ocasional (T50/T100), Excepcional (T500)'],
            ['Intensitat Pluja SMC (30 min)', 'Llindar Baix: > 20 mm / 30 min · Llindar Alt: > 40 mm / 30 min', '1 mm = 1 L/m² (xàfecs torrencials sobtats)'],
            ['Acumulació Pluja SMC (24 h)', 'Llindar Baix: > 100 mm / 24 h · Llindar Alt: > 200 mm / 24 h', 'Matriu SMC escala 0 a 6 (1–3 llindar baix; 4–6 llindar alt)'],
            ['3 Visors Oficials (ap. 3.2)', '1. Mapa interactiu Protecció Civil · 2. Aforadors ACA · 3. SAIH Ebro', 'Cartografia/riscos (PC), conques internes (ACA) i conca Ebre (SAIH)']
          ]
        }
      ]
    },
    {
      pageNumber: 6,
      isSummary: true,
      shortLabel: 'Pàg. 6 · Resum 2/2',
      title: 'Resum Imprescindible d’Examen (2/2) — Maniobres Aquàtiques, Límits Douglas i Zonatge',
      subtitle: 'Síntesi d’alta densitat dels Capítols 4 i 5 del manual MAN.SVMN.001.',
      blocks: [
        {
          type: 'table',
          title: 'Quadre Sinòptic 2: Operativa i Seguretat en Rescat Aquàtic',
          subtitle: 'Totes les regles dels Capítols 4 i 5',
          headers: ['Àmbit Operatiu', 'Regla i Límits Oficials del Manual MAN.SVMN.001', 'Punt Crític de Seguretat'],
          rows: [
            ['4 Tipus Bombes (4.1) i Potabilització (4.3)', 'Autobombes, Motobombes, Electrobombes, Bombes de llots · 2 fases: Clarificació + Desinfecció', 'Embarcacions (4.6): mai motor amb víctimes submergides properes!'],
            ['3 Categories de Maniobres (4.4)', '1. Indirectes (sense entrar a l’aigua: PRIORITÀRIES!) · 2. Directes · 3. Combinades', 'En les Combinades la corda va al sistema DESEMBRAGABLE de l’armilla!'],
            ['Límits NO Especialistes (5.1)', 'Evitar Mar > 2,5 m (Grau 5 Maregassa) · Riu Grau > 3 · Desembossament', 'Forta Maror (Grau 4 Douglas = 1,25 a 2,5 m) és el topall màxim'],
            ['Zonatge Aquàtic (ap. 5.2)', 'Zona Calenta = Zona d’Aigua (crítica) + Zona Humida (marges/riberes)', 'A la Zona Humida és obligatori armilla i casc (mai EPI de foc!)'],
            ['LACES (5.3) i Altres Riscos (5.4)', 'L Observador · A Ancoratge · C Comunicacions · E Escapament · S Zona segura', 'Hidrocució (accés progressiu + EPI tèrmic) i animals perillosos (embarcació/indirectes)']
          ]
        },
        {
          type: 'table',
          title: 'Casos Pràctics i Supòsits Reals en Servei — Inundacions i Rescat Aquàtic (MAN.SVMN.001)',
          subtitle: 'Presa de decisions operativa davant crescudes sobtades i esgotaments',
          headers: ['Supòsit Real en Servei', 'Llindars i Riscos Crítics', 'Actuació Operativa Correcta'],
          rows: [
            [
              '1. Turisme atrapat en riera amb 45 cm d’aigua corrent i xàfec SMC (20/40 mm en 30 min)',
              'Amb 30–50 cm d’aigua corrent el vehicle ja flota/deriva; llindars SMC (> 20 mm / 30 min baix, > 40 mm / 30 min alt) indiquen risc de crescuda sobtada.',
              'Prioritzar maniobres indirectes (sense entrar a l’aigua: bossa de rescat / escala). A la Zona Humida/Aigua, armilla i casc obligatoris (MAI jaquetó ni botes de foc!), regla "Un dins / un fora", guaita AIGÜES AMUNT i equip de seguretat AIGÜES AVALL (corda al sistema desembragable).'
            ],
            [
              '2. Esgotament de soterrani negat amb fang i sòlids en suspensió',
              'Aigua bruta que obtura bombes convencionals; possibles riscos elèctrics i efecte sifó en embornals.',
              'Tallar subministraments (electricitat/gas) abans d’accedir i utilitzar bomba de llots (no turbobomba d’aigua neta), mantenint distància de seguretat respecte a reixes i desguassos.'
            ]
          ]
        }
      ]
    }
  ],
  quiz: [
    {
      id: 't34-q1',
      difficulty: 'Mitjà',
      question: 'Segons la taula de l’apartat 2.4 del manual MAN.SVMN.001, quina és la probabilitat anual que es produeixi una inundació de Període de Retorn T = 10 anys, T = 50 anys, T = 100 anys i T = 500 anys?',
      options: [
        'T10: 20% anual | T50: 5% anual | T100: 2% anual | T500: 0,5% anual.',
        'T10: 10% anual | T50: 2% anual | T100: 1% anual | T500: 0,2% anual.',
        'T10: 1% anual | T50: 5% anual | T100: 10% anual | T500: 50% anual.',
        'T10: 10% anual | T50: 50% anual | T100: 1% anual | T500: 0,5% anual.'
      ],
      correctIndex: 1,
      explanation: 'La probabilitat anual és P = (1 / T) × 100: T10 = 10%, T50 = 2%, T100 = 1% i T500 = 0,2%.'
    },
    {
      id: 't34-q2',
      difficulty: 'Mitjà',
      question: 'Quins són els llindars baix i alt del Servei Meteorològic de Catalunya (SMC) per emetre avís SMP per INTENSITAT de pluja (en 30 minuts) i per ACUMULACIÓ de pluja (en 24 hores)?',
      options: [
        'Intensitat en 30 min: Llindar baix > 10 mm i Llindar alt > 20 mm | Acumulació en 24 h: Llindar baix > 50 mm i Llindar alt > 100 mm.',
        'Intensitat en 30 min: Llindar baix > 20 mm i Llindar alt > 40 mm | Acumulació en 24 h: Llindar baix > 100 mm i Llindar alt > 200 mm.',
        'Intensitat en 30 min: Llindar baix > 30 mm i Llindar alt > 60 mm | Acumulació en 24 h: Llindar baix > 150 mm i Llindar alt > 300 mm.',
        'Intensitat en 30 min: Llindar baix > 40 mm i Llindar alt > 80 mm | Acumulació en 24 h: Llindar baix > 200 mm i Llindar alt > 400 mm.'
      ],
      correctIndex: 1,
      explanation: 'Capítol 3 del manual MAN.SVMN.001: Intensitat en 30 minuts = baix > 20 mm i alt > 40 mm; Acumulació en 24 hores = baix > 100 mm i alt > 200 mm.'
    },
    {
      id: 't34-q3',
      difficulty: 'Difícil',
      question: 'Segons el Capítol 5.1 del manual MAN.SVMN.001, quins són els 3 límits de seguretat que NO han d’ultrapassar mai els rescatadors NO especialitzats (dotacions de parc no GRAE) en medi aquàtic?',
      options: [
        'Evitar entrar al mar amb onatge > 1,25 m (a partir de Forta Maror, Grau 4 Douglas), evitar entrar en rius d’aigües braves de Grau > 2 i no entrar a l’aigua si la profunditat supera els 80 cm.',
        'Evitar entrar al mar amb onatge > 2,5 m (a partir de Maregassa, Grau 5 Douglas), evitar entrar en rius d’aigües braves de Grau > 3 i no entrar a l’aigua per fer maniobres de desembossament.',
        'Evitar entrar al mar amb onatge > 4,0 m (a partir de Mar Gruixuda, Grau 6 Douglas), evitar entrar en rius d’aigües braves de Grau > 4 i no entrar a l’aigua en horari nocturn sense focus.',
        'Poden entrar en qualsevol estat de la mar fins a Grau 6 i en rius de Grau 5 sempre que portin armilla de flotació, casc aquàtic i estiguin assegurats amb corda fixa a la cintura.'
      ],
      correctIndex: 1,
      explanation: 'Apartat 5.1 del manual: els rescatadors no especialitzats han d’evitar entrar a l’aigua amb onatge al mar > 2,5 m (Grau 4 Forta Maror és el límit: 1,25–2,5 m), en rius de grau > 3 o en maniobres de desembossament.'
    },
    {
      id: 't34-q4',
      difficulty: 'Mitjà',
      question: 'De les 3 categories de maniobres de rescat aquàtic (Indirectes, Directes i Combinades), quines són sempre les PRIORITÀRIES i com s’ha de subjectar la corda en una maniobra combinada?',
      options: [
        'Les DIRECTES (nedant directament fins a la víctima) són sempre les prioritàries per guanyar temps; en les Combinades la corda es lliga amb un nus de vuit fix a la cintura del bomber per evitar perdre la línia.',
        'Les INDIRECTES (des de fora de l’aigua: bossa de corda, perxa, AEA) són sempre les prioritàries; en les Combinades la corda ha d’anar connectada al sistema DESEMBRAGABLE (zafada ràpida) de l’armilla o a un cap flotant.',
        'Les COMBINADES (amb EPI estructural d’incendi complet per protegir-se dels cops contra roques) són sempre les prioritàries; la corda s’ancora amb un nus ballestrinca al talús exterior del riu.',
        'Les DIRECTES sense armilla de flotació (per reduir la resistència hidrodinàmica i nedar més ràpid) són prioritàries en corrent fort; en les Combinades es fixa la corda a l’anella dorsal anticaigudes de l’arnés.'
      ],
      correctIndex: 1,
      explanation: 'Apartat 4.4 del manual: les maniobres indirectes són prioritàries perquè no exposen cap bomber dins del corrent; en les combinades la subjecció ha de ser sempre desembragable.'
    },
    {
      id: 't34-q5',
      difficulty: 'Mitjà',
      question: 'Com es subdivideix la Zona Calenta en una intervenció de rescat aquàtic segons l’apartat 5.2 del manual MAN.SVMN.001?',
      options: [
        'En Zona de Corrent Principal (el tram central navegable amb embarcació) i Zona d’Esgotament (on s’instal·len les bombes de llots per drenar les rieres).',
        'En Zona d’Aigua (o crítica, la llera inundada) i Zona Humida (els marges i riberes amb risc de caiguda a l’aigua, on ja és obligatori l’EPI aquàtic i prohibit l’EPI de foc).',
        'En Primer Cercle de Seguretat (operat pels Mossos d’Esquadra a la llera) i Segon Cercle de Seguretat (operat per Bombers a la zona seca).',
        'En Zona de Guaita (aigües amunt del punt d’impacte, sense necessitat d’EPI aquàtic) i Zona de Recuperació (aigües avall, on s’espera el SEM).'
      ],
      correctIndex: 1,
      explanation: 'Apartat 5.2: la Zona Calenta aquàtica comprèn tant la Zona d’Aigua (crítica) com la Zona Humida (franja de ribera propera amb risc de relliscada o esfondrament).'
    },
    {
      id: 't34-q6',
      difficulty: 'Fàcil',
      question: 'En un meandre (corba) d’un riu crescut, quina part de la corba pateix la màxima velocitat, erosió i risc de col·lapse del marge sota els peus dels bombers o dels vehicles?',
      options: [
        'La part INTERIOR de la corba del meandre.',
        'La part EXTERIOR de la corba del meandre.',
        'El centre exacte de la llera del meandre.',
        'Tots dos marges per igual sense diferència.'
      ],
      correctIndex: 1,
      explanation: 'Apartat 2.2 del manual: en un meandre, a la part exterior s’hi erosiona el marge i pot col·lapsar.'
    },
    {
      id: 't34-q7',
      difficulty: 'Mitjà',
      question: 'En el dispositiu de seguretat d’un rescat en riu, on s’ubica el bomber GUAITA i on s’ubica l’equip de SEGURETAT amb bosses de rescat?',
      options: [
        'Tots dos equips s’ubiquen AIGÜES AVALL del punt de rescat per interceptar alhora tant la víctima com els troncs flotants arrossegats pel corrent.',
        'El Guaita s’ubica AIGÜES AMUNT (per alertar d’objectes flotants o crescudes) i l’equip de Seguretat s’ubica AIGÜES AVALL (per recuperar qualsevol rescatador o víctima arrossegada).',
        'El Guaita s’ubica AIGÜES AVALL (per controlar la deriva dels rescatadors) i l’equip de Seguretat s’ubica AIGÜES AMUNT (per llançar bosses a favor de corrent).',
        'Tots dos equips s’ubiquen dins de l’aigua ancorats al centre de la llera amb cordes fixes per reduir la distància de llançament cap al rescatador.'
      ],
      correctIndex: 1,
      explanation: 'Capítol 5 del manual: Guaita sempre aigües amunt i línia de seguretat/recuperació sempre aigües avall del punt de treball.'
    },
    {
      id: 't34-q8',
      difficulty: 'Mitjà',
      question: 'Quin percentatge dels desastres naturals mundials representen les inundacions i quin va ser l’episodi més mortífer de la història contemporània a Catalunya citat al Capítol 1?',
      options: [
        'Aproximadament el 15% dels desastres naturals mundials; els aiguats del novembre de 2019 a les comarques de Tarragona i Lleida.',
        'Més del 40% (> 40%) dels desastres naturals mundials; les riuades del Vallès Occidental del setembre de 1962 (amb prop de 1.000 morts).',
        'Prop del 75% (> 75%) dels desastres naturals mundials; les inundacions del Segre i del Llobregat del novembre de 1982 (amb més de 500 morts).',
        'Al voltant del 25% dels desastres naturals mundials; la riuada del Besòs i el Maresme d’octubre de 1971 (amb prop de 400 morts).'
      ],
      correctIndex: 1,
      explanation: 'Capítol 1 del manual MAN.SVMN.001: les inundacions suposen > 40% dels desastres naturals mundials, i la catàstrofe del Vallès de 1962 va causar prop d’un miler de víctimes mortals.'
    },
    {
      id: 't34-q9',
      difficulty: 'Mitjà',
      question: 'Quines són les 2 fases del procés de potabilització d’aigua en emergències descrites a l’apartat 4.3 del manual?',
      options: [
        '1. Ebullició tèrmica (eliminació de patògens per calor) i 2. Congelació ràpida (separació de sals dissoltes).',
        '1. Clarificació (eliminació de matèria en suspensió i terbolesa) i 2. Desinfecció (eliminació de microorganismes patògens).',
        '1. Salinització controlada (floculació d’argiles) i 2. Bombament a pressió mitjançant turbobomba d’aigua neta.',
        '1. Aireig forçat (eliminació de gasos dissolts) i 2. Neutralització amb escumogen sintètic de baixa expansió.'
      ],
      correctIndex: 1,
      explanation: 'Apartat 4.3: la potabilització consta de dues etapes consecutives: 1) Clarificació i 2) Desinfecció.'
    },
    {
      id: 't34-q10',
      difficulty: 'Fàcil',
      question: 'Quins 3 visors digitals oficials cita l’apartat 3.2 del manual MAN.SVMN.001 per valorar riscos i consultar cabals en temps real a Catalunya?',
      options: [
        'El visor cartogràfic de l’ICGC, el visor de trànsit del Servei Català de Trànsit i el portal d’ADIF.',
        '1) Mapa interactiu de Protecció Civil de Catalunya, 2) Mapa d’aforadors de l’ACA (conques internes) i 3) Mapa SAIH Ebro (conca de l’Ebre).',
        'El visor d’infraestructures d’ADIF, el visor d’AENA i el registre municipal de clavegueram.',
        'Únicament el visor de Protecció Civil (CECAT) i la xarxa d’aforadors de l’Agència Estatal de Meteorologia.'
      ],
      correctIndex: 1,
      explanation: 'Apartat 3.2 del manual: 1) Mapa interactiu de Protecció Civil de Catalunya (cons de dejecció, zones inundables per període de retorn, passos inundables), 2) Mapa d’aforadors de l’ACA (conques internes, embassaments i radar) i 3) Mapa SAIH Ebro (conca de l’Ebre).'
    },
    {
      id: 't34-q11',
      difficulty: 'Difícil',
      question: 'Durant una riuada en un meandre pronunciat amb una persona dalt d’un vehicle atrapat al marge exterior, un bomber pretén acostar-se a la vora de la riba exterior amb el jaquetó i les botes d’incendi estructural per llançar una corda. Quins dos riscos greus incompleix segons MAN.SVMN.001?',
      options: [
        'Cap risc operatiu greu, perquè a la part exterior del meandre el corrent perd velocitat per força centrípeta i el jaquetó d’incendi estructural té càmeres d’aire que actuen com a armilla de flotació.',
        'Incompleix que a la part exterior del meandre hi ha màxima erosió i risc de col·lapse del marge sota el pes, i que a la Zona Humida està prohibit l’EPI de foc (s’amara i enfonsa) sent obligatòria l’armilla de flotació i casc.',
        'Només incompleix la distància mínima de 50 metres per llançar la bossa de rescat, ja que el risc de soscavació i col·lapse del marge afecta únicament la corba interior del meandre on s’acumulen sediments.',
        'Incompleix únicament l’obligació de portar l’ERA posat a la Zona Humida per protegir la via aèria, atès que les botes d’incendi estructural ofereixen la màxima adherència sobre fang i talussos mullats.'
      ],
      correctIndex: 1,
      explanation: 'Doble risc clàssic: 1) la corba exterior del meandre pateix màxima velocitat, soscavació i risc d’esfondrament; 2) a la Zona Humida és obligatori portar armilla de flotació i casc, i mai EPI estructural de foc.'
    },
    {
      id: 't34-q12',
      difficulty: 'Mitjà',
      question: 'En un episodi meteorològic a Catalunya s’han registrat 45 mm de pluja en 30 minuts en una comarca del litoral, i 130 mm acumulats en 24 hores en una comarca del Pirineu. Quins llindars SMP del Servei Meteorològic de Catalunya s’han superat en cada cas?',
      options: [
        '45 mm/30 min = Llindar BAIX d’intensitat (> 20 mm/30 min) | 130 mm/24 h = Llindar ALT d’acumulació (> 100 mm/24 h).',
        '45 mm/30 min = Llindar ALT d’intensitat (> 40 mm/30 min) | 130 mm/24 h = Llindar BAIX d’acumulació (> 100 mm/24 h, sense arribar a > 200 mm).',
        'Cap dels dos registres supera el llindar baix de l’SMC, ja que els avisos SMP s’activen a partir de 50 mm/30 min i 150 mm/24 h.',
        'Tots dos registres superen el llindar ALT (graus 4–6 de la Matriu de Perill), ja que superen els 40 mm/30 min i els 120 mm/24 h.'
      ],
      correctIndex: 1,
      explanation: 'Intensitat en 30 min: Baix > 20 mm / Alt > 40 mm (45 mm supera el llindar alt). Acumulació en 24 h: Baix > 100 mm / Alt > 200 mm (130 mm supera el llindar baix, però no l’alt).'
    },
    {
      id: 't34-q13',
      difficulty: 'Fàcil',
      question: 'A l’escala de la Matriu de Perill de l’SMC (de 0 a 6), a quins graus correspon la superació del llindar baix i a quins la del llindar alt, i a quants litres per metre quadrat equival 1 mm de precipitació?',
      options: [
        'Llindar baix: graus 1–3 | Llindar alt: graus 4–6 | 1 mm = 1 L/m².',
        'Llindar baix: graus 0–2 | Llindar alt: graus 3–5 | 1 mm = 10 L/m².',
        'Llindar baix: graus 4–6 | Llindar alt: graus 1–3 | 1 mm = 0,1 L/m².',
        'Només existeix escala d’1 a 3 i 1 mm = 100 L/m².'
      ],
      correctIndex: 0,
      explanation: 'La Matriu de Perill SMC va de 0 (Verd, sense perill) a 6: els nivells 1–3 corresponen a la superació del llindar baix i els nivells 4–6 a la superació del llindar alt. 1 mm de pluja equival exactament a 1 L/m².'
    },
    {
      id: 't34-q14',
      difficulty: 'Difícil',
      question: 'Respecte a la classificació oficial dels Períodes de Retorn (T) i zones inundables del Capítol 2.4 de MAN.SVMN.001, assenyala quina afirmació és INCORRECTA:',
      options: [
        'Un període de retorn T = 10 anys correspon a una probabilitat anual del 10% (zona d’inundació freqüent).',
        'Un període de retorn T = 100 anys correspon a una probabilitat anual de l’1% i és la referència principal en planificació urbanística.',
        'Un període de retorn T = 500 anys correspon a una probabilitat anual del 0,2% (zona d’inundació excepcional).',
        'Un període de retorn T = 50 anys significa que cada any hi ha exactament un 50% de probabilitat que es produeixi la riuada.'
      ],
      correctIndex: 3,
      explanation: 'És incorrecte: la probabilitat anual és P = (1 / T) × 100. Per a T = 50 anys, P = 1/50 = 0,02 = 2% anual (mai el 50%!).'
    },
    {
      id: 't34-q15',
      difficulty: 'Difícil',
      question: 'Sobre les categories de rescat aquàtic i les normes de seguretat al riu (MAN.SVMN.001 Cap. 4–5), assenyala quina afirmació és INCORRECTA:',
      options: [
        'Les maniobres indirectes (bossa de rescat, perxa, AEA) sense que el bomber entri dins l’aigua són sempre les prioritàries.',
        'En les maniobres combinades, la corda que assegura el rescatador des de la riba ha d’anar connectada al sistema desembragable (zafada ràpida) de l’armilla o a un cap flotant.',
        'En un rescat amb corda en corrent fort, el procediment més segur és lligar la corda directament al cos del rescatador amb un nus de vuit fix perquè el corrent no el separi de la línia.',
        'La regla de seguretat al riu estableix "Un dins / un fora", amb un guaita situat aigües amunt i un equip de seguretat situat aigües avall.'
      ],
      correctIndex: 2,
      explanation: 'És incorrecte (i mortal!): lligar un bomber amb un nus fix al cos dins d’un corrent fort provoca que la pressió hidrodinàmica l’enfonsi sota l’aigua sense poder alliberar-se; ha d’anar sempre a un sistema desembragable.'
    },
    {
      id: 't34-q16',
      difficulty: 'Mitjà',
      question: 'D’acord amb l’escala de l’estat de la mar de Douglas i la graduació d’aigües braves (Cap. 5.1 de MAN.SVMN.001), quin és el límit màxim d’onatge i de grau de riu per a dotacions no especialistes (no GRAE)?',
      options: [
        'Al mar fins a Grau 4 Douglas (Forta Maror: 1,25 a 2,5 m; evitar entrar amb > 2,5 m = Grau 5 Maregassa) i en rius fins a Grau 3 (evitar Grau > 3 i maniobres de desembossament).',
        'Al mar fins a Grau 6 Douglas (Mar Gruixuda: 4 a 6 m; evitar entrar amb > 6 m = Grau 7) i en rius fins a Grau 5 (evitar únicament els salts d’aigua de Grau 6).',
        'Al mar fins a Grau 2 Douglas (Marejol: màxim 0,5 m d’onatge) i en rius fins a Grau 1 exclusivament (aigües tranquil·les sense cap ràpid ni remolí).',
        'Al mar fins a Grau 5 Douglas (Maregassa: 2,5 a 4 m) i en rius fins a Grau 4 sempre que el rescatador porti corda fixa a la cintura i botes d’intervenció urbana.'
      ],
      correctIndex: 0,
      explanation: 'El manual fixa com a límits per a no especialistes: al mar evitar onatge > 2,5 m (Maregassa Grau 5; topall Grau 4 Forta Maror 1,25–2,5 m), en rius evitar Grau > 3 i no entrar per desembossar (efecte sifó).'
    },
    {
      id: 't34-q17',
      difficulty: 'Fàcil',
      question: 'Dins la gestió del risc d’inundacions (Cap. 1 de MAN.SVMN.001), quin exemple correspon a una mesura NO estructural i quina és la seu del GRAE Subaquàtic?',
      options: [
        'Mesura no estructural = construcció d’un dic de contenció, esculleres i murs de defensa | Seu GRAE Subaquàtic = Lleida.',
        'Mesura no estructural = pla especial INUNCAT, cartografia de zones inundables i sistemes d’alerta meteorològica | Seu GRAE Subaquàtic = Cerdanyola del Vallès.',
        'Mesura no estructural = bassa de laminació, canalització de riera urbana i sobreeixidors | Seu GRAE Subaquàtic = Valls.',
        'Mesura no estructural = ampliació de la xarxa de clavegueram, col·lectors i embornals | Seu GRAE Subaquàtic = Olot.'
      ],
      correctIndex: 1,
      explanation: 'Les mesures estructurals són obres d’enginyeria física (dics, basses, canalitzacions); les no estructurals inclouen planificació urbanística, cartografia, alertes i el pla INUNCAT. El GRAE Subaquàtic té la base a Cerdanyola.'
    },
    {
      id: 't34-q18',
      difficulty: 'Fàcil',
      question: 'En una intervenció d’esgotament d’un soterrani negat d’aigua amb abundant fang i sòlids en suspensió (apartat 4.1), quin equip de bombament específic és el més indicat i com s’anomena la confluència de dos rius on es multiplica sobtadament el cabal?',
      options: [
        'Bomba de llots | Aiguabarreig.',
        'Turbobomba d’aigua neta | Meandre interior.',
        'Motobomba d’alta pressió d’incendis | Delta.',
        'Llança de Ø25 en con obert | Curs alt.'
      ],
      correctIndex: 0,
      explanation: 'Per bombejar aigua carregada de fang i sòlids en suspensió s’utilitzen bombes de llots. La confluència de dos rius s’anomena aiguabarreig.'
    }
  ]
};
