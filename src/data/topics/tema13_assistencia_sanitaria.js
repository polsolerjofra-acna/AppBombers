export const tema13AssistenciaSanitaria = {
  id: 'tema-28',
  number: 28,
  code: 'MAN.SANI.000',
  title: 'Intervenció bàsica en assistència sanitària',
  category: 'Manual Operatiu SGO — Assistència Sanitària, XABCDE i SVB (V.3)',
  estimatedMinutes: 55,
  importance: {
    title: "Radar d'Examen — Tema 28 (MAN.SANI.000 V.3): Assistència Sanitària",
    frequency: 'Molt Alta (5-7 preguntes fixes sobre XABCDE, Constants Vitals, Glasgow, RCP 30:2 i novetats V.3)',
    summary:
      "Versió 3 actualitzada del manual MAN.SANI.000: incorpora la Cadena de Supervivència V.3 de 4 baules (Bombers actuen principalment en les 2 primeres), la Cadena Assistencial, GROS Índia (bomber + infermer), actualització en control d'hemorràgies (pressió directa sense retirar 1a capa, embenat estàndard, compressiu, torniquet 5-7 cm), SPUMA (S = Succés), Pulsicooxímetre per a CO, RCP (5 ventilacions en pediatria/ofegats/allaus) i mobilització (Pont 3+1 i Pont millorat 4+1).",
    hotTopics: [
      'Cap. 1-2: Llei 5/1994, GEM (consolidat anys 90), GROS Índia (unitat mixta formada per un bomber i un infermer) i GROS (suport tàctic, logístic i sanitari en IMV/grans emergències), Cadena Assistencial (4 esglaons §1.3), Cadena de Supervivència V.3 (4 baules, Bombers = 1 i 2), Urgència (24-48 h) vs. Emergència, Classificació de la víctima (4 categories §2.1.h), Tipus d’intervencions (§2.2 a–c), edats i postures (§2.1.f).',
      'Cap. 3: Valoració Primària XABCDE i Constants Vitals (FR 12-20 [alerta >30], SpO₂ 95-100% [hipòxia lleu 90-94%, greu <90%], FC 60-100, PA 120/80 [radial ≥80-90; carotidi ≥60], Ompliment capil·lar <2 s, AVDN, Pupil·les, Tª 36-37,5 °C [hipertèrmia ≥38 °C, hipotèrmia ≤35 °C]), SPUMA (S = Succés), Glasgow (3-15) i TCE (vòmits en escopeta).',
      'Cap. 4.1-4.8: Hemorràgies V.3 (§4.1: pressió directa sense retirar 1a capa + guardar/comptar saturades → embenat estàndard → embenat compressiu → torniquet 5-7 cm anotant hora; elevació i compressió arterial NO prioritàries), Via aèria (§4.2: lactant neutra, nen lleugerament estesa), RCP (§4.5: 30:2, 5 ventilacions en pediatria/ofegats/allaus, ofegats i hipotèrmics = traumàtics, hipotèrmia severa = 1 min constants, 4 criteris d’aturada) i §4.8 Presa de constants (Pulsicooxímetre per a CO).',
      'Cap. 4.9-5: Ferides (§4.9) i Cremades (1r/2n/3r grau), Picades/mossegades (§4.10: paparra sense girar), Hipotèrmia (§4.11: pulsioxímetre no fiable) vs. Cop de calor (§4.12: draps freds aixelles/engonals/coll, Trendelemburg si hipotensió) i Mobilització (§4.13: Pont 3+1 i Pont millorat 4+1 recomanat en trauma vertebral).'
    ],
    traps: [
      'ACTUALITZACIÓ V.3 (Control d’hemorràgies §4.1): Mai es retira la primera capa en contacte amb la ferida (s’afegeixen/canvien capes de sobre i es guarden/compten les saturades). L’elevació i la compressió arterial indirecta ja NO són prioritàries!',
      'Parany del Pulsioxímetre (§4.8 i §4.11): En intoxicació per CO no és fiable (cal un PULSICOOXÍMETRE); i en hipotèrmia severa tampoc és fiable per la baixa temperatura!',
      'SPUMA i Cadena de Supervivència V.3: S = SUCCÉS (Què ha passat? Com es troba? — NO Símptomes!). I la baula 1 de la Cadena V.3 és Prevenció, reconeixement precoç i demanda d’ajuda (112); la 2 és RCP i desfibril·lació precoces!'
    ]
  },
  pages: [
    {
      pageNumber: 1,
      shortLabel: 'Pàg. 1 · Cap. 1-2 GEM/GROS i Conceptes',
      title: '1–2. Introducció (GEM, GROS i GROS Índia), Cadenes (V.3) i Conceptes Generals',
      subtitle: 'Cadena Assistencial, Cadena de Supervivència V.3, Urgència vs. Emergència, 4 categories de víctima i postures (§2.1.f).',
      blocks: [
        {
          type: 'text',
          heading: '1.1–1.4. Competència Sanitària, GEM, GROS, GROS Índia i Cadenes (V.3)',
          paragraphs: [
            "D'acord amb la Llei 5/1994, la carta de serveis, els plans de protecció civil i els protocols SEM-Bombers, el Cos pot dur a terme assistència sanitària immediata i bàsica fins a l'arribada dels equips mèdics del SEM.",
            "• GEM (Grup d'Emergències Mèdiques, §1.4.a): consolidat als anys 90; integrat per personal mèdic i d'infermeria per medicalitzar l'escena en entorns d'alta complexitat.\n• GROS (Grup Operatiu i de Suport, §1.4.b): suport tàctic, logístic i assistencial en grans emergències, IMV o serveis llargs (carpes, llum, aigua, climatització, zones de triatge).\n• GROS Índia (§1.2): unitat específica mixta formada per un bomber i un infermer que actua com a enllaç entre l'atenció tècnica i la sanitària en entorns crítics o de gran complexitat.",
            "• Cadena Assistencial (4 esglaons, §1.3): 1) Testimonis o primers intervinents (112 i SVB), 2) Serveis d'emergència (gestió escena i SVB), 3) Equips especialitzats (SVA, fàrmacs, trasllat medicalitzat) i 4) Atenció hospitalària (diagnòstic, tractament i seguiment).",
            "• Cadena de Supervivència V.3 (4 baules, §1.3): 1) Prevenció de l'aturada cardíaca, reconeixement precoç i demanda d'ajuda (112); 2) RCP i desfibril·lació precoces; 3) Suport vital avançat i cures postressuscitació; 4) Supervivència i recuperació (seguiment i rehabilitació física, neurològica, cognitiva i emocional). Els Bombers participen principalment en les dues primeres baules (1 i 2)!"
          ]
        },
        {
          type: 'diagram',
          title: 'Escala de Coma de Glasgow (GCS: Ocular 4 · Verbal 5 · Motora 6)',
          diagramType: 'glasgow_scale',
          caption:
            'Puntuació completa de l’Escala de Coma de Glasgow (3 a 15 punts) i classificació del TCE (Lleu, Moderat i Greu ≤ 8).'
        },
        {
          type: 'table',
          title: '2.1–2.5. Conceptes Clínics, Franges d’Edat ERC, Anatomia Topogràfica i Postures d’Espera',
          subtitle: 'Definicions literals del Capítol 2 de MAN.SANI.000 V.3',
          headers: ['Concepte / Categoria', 'Definició Oficial al Manual MAN.SANI.000', 'Detall i Parany d’Examen'],
          rows: [
            ['Urgència vs. Emergència (§2.1.b)', '• URGÈNCIA: Situació percebuda per la víctima com a necessitat d’atenció mèdica immediata, sense risc vital imminent; des del punt de vista sanitari, si no és atesa en 24–48 h pot comportar complicacions.\n• EMERGÈNCIA: Risc real per a la vida o la salut; requereix actuació immediata al mateix lloc dels fets i recursos especialitzats disponibles les 24 h.', 'Memoritza: Urgència = percebuda + 24–48 h | Emergència = risc real vital + actuació immediata in situ + 24 h.'],
            ['Signe vs. Símptoma vs. Síndrome (§2.1.c)', '• SIGNE: Manifestació observable i mesurable (pal·lidesa, febre, hemorràgia).\n• SÍMPTOMA: Sensació subjectiva que expressa la víctima i no pot ser mesurada (dolor, set, mareig).\n• SÍNDROME: Conjunt de signes i símptomes que poden indicar una patologia.', 'Si ho pots mesurar o veure tu mateix → SIGNE. Si t’ho ha de dir la víctima → SÍMPTOMA.'],
            ['Classificació d’Edat de la Víctima (§2.1.d)', '• Nadó o nounat: Immediatament després del part.\n• Lactant: Fins a 1 any.\n• Nen/a: D’1 a 12 anys.\n• Adolescent: De 13 a 18 anys.\n• Adult/a: A partir dels 18 anys o persona considerada adulta pel reanimador.', 'En lactants (<1 any) les compressions en RCP es fan preferentment amb encerclament del tòrax amb dos polzes (§4.5).'],
            ['Termes Topogràfics (§2.1.e)', '• Anterior / posterior · Dret / esquerre (sempre referit al cos de la víctima).\n• Superior / inferior · Proximal / distal (extremitats).\n• Intern / extern · Superficial / profund.\n• Cranial / caudal (cap / còccix) · Homolateral / contralateral (mateix costat / costats oposats).', 'El canell és DISTAL respecte del colze, però PROXIMAL respecte dels dits.'],
            ['Postures Anatòmiques Habituals (§2.1.f)', '• Bipedestació o erecte (dempeus).\n• Decúbit supí (estirat d’esquena) · Decúbit pron (estirat de panxa) · Decúbit lateral (especificant costat; embarassades sobre el costat ESQUERRE, §4.7).\n• Trendelemburg: decúbit supí amb el cap més avall que els peus (afavoreix la circulació als òrgans principals).\n• Fowler: decúbit supí amb la part superior del cos a 30°–90° (afavoreix la respiració).', 'Nota: el manual §2.1.f cita aquestes 6 postures (no inclou Antitrendelemburg ni Semifowler).'],
            ['Classificació de la Víctima (§2.1.h)', '• Lleu (menys urgent): estable, sense risc vital, lesions menors.\n• Greu (urgent): lesions importants, requereix atenció ràpida.\n• Molt greu (emergència): alteracions que comprometen la vida, pot derivar a risc vital.\n• Molt greu (reanimació): no respon i no respira o no respira normalment; risc vital imminent.', 'Distinció en 4 categories després de la valoració inicial!'],
            ['Tipus d’Intervencions de Bombers (§2.2 a–c)', '• a) Bàsica (primera resposta): la més freqüent (XABCDE, SVB, OVACE, immobilització bàsica).\n• b) En context de rescat: combinada amb rescat tècnic (muntanya, trànsit, col·lapses).\n• c) Especialitzada (GEM): amb autorització prèvia (canalització venosa, intubació, ventilació assistida, medicació, monitoratge, suport psicològic).', 'Les tres modalitats d’intervenció sanitària del Cos de Bombers.']
          ],
          footnote: 'Memoritza: Embarassada en PLS = costat ESQUERRE (§4.7) | Fowler = 30°-90° (§2.1.f) | 4 categories de classificació (§2.1.h).'
        },
        {
          type: 'text',
          heading: '⚠️ No confondre! Emergència vs. Urgència i Signe vs. Símptoma',
          paragraphs: [
            "• EMERGÈNCIA vs. URGÈNCIA (§2.1.b): L'emergència comporta risc real per a la vida o la salut i requereix actuació immediata in situ (recursos 24 h); la urgència és percebuda per la víctima i, si no s'atén en 24–48 h, pot comportar complicacions.",
            "• SIGNE vs. SÍMPTOMA (§2.1.c): El signe és observable i mesurable (pal·lidesa, febre, hemorràgia); el símptoma és una sensació subjectiva no mesurable (dolor, set, mareig)."
          ]
        }
      ]
    },
    {
      pageNumber: 2,
      shortLabel: 'Pàg. 2 · Cap. 3.1 XABCDE i Constants',
      title: '3.1. Valoració Primària (XABCDE) i Taules Oficials de Constants Vitals',
      subtitle: 'Seqüència X-A-B-C-D-E i tots els rangs numèrics de FR, SpO₂, FC, PA, Capil·lar, AVDN, Pupil·les i Tª.',
      blocks: [
        {
          type: 'text',
          heading: '3.1. Seqüència de Valoració Primària XABCDE',
          paragraphs: [
            "La valoració primària segueix un ordre estricte de letalitat: qualsevol problema detectat en una lletra s'ha de resoldre abans de passar a la següent.",
            "• X (Exsanguinant): Control immediat d'hemorràgies massives (maten en < 3 min). • A (Airway): Via aèria (front-mentó sense trauma; tracció mandibular amb trauma) + control cervical.",
            "• B (Breathing): VOS màx. 10 s, FR i SpO₂. • C (Circulation): Pols, PA, ompliment capil·lar (< 2 s). • D (Disability): AVDN, Glasgow i pupil·les. • E (Exposure): Exposar lesions evitant la hipotèrmia."
          ]
        },
        {
          type: 'mnemonic',
          variant: 'mnemonic',
          title: 'Regla Mnemotècnica · Protocol XABCDE (Prioritat Vital)',
          acronym: 'X (Exsanguinant) → A (Airway + Cervical) → B (Breathing) → C (Circulation) → D (Disability) → E (Exposure)',
          trick:
            "• X va ABANS de l'A perquè una hemorràgia arterial massiva mata abans que una obstrucció de via aèria.\n• A = front-mentó (no trauma) o tracció mandibular (trauma) | B = VOS ≤ 10 s | D = AVDN + Glasgow + pupil·les.",
          example: 'Un problema detectat al pas X o A s’ha de resoldre a l’instant abans de passar a la lletra següent!'
        },
        {
          type: 'table',
          title: '3.1. Taula Mestra de Constants Vitals i Llindars d’Alerta (MAN.SANI.000 V.3 Secció 3.1)',
          subtitle: 'Totes les xifres de les taules de valoració primària del manual — Memorització 100% obligatòria!',
          headers: ['Constant Vital (Lletra)', 'Valors Normals en Adult (i Pediatria)', 'Llindars Crítics i Equivalències del Manual'],
          rows: [
            ['B — Freqüència Respiratòria (FR)', '• Adult (§3.1.3): 12 a 20 rpm.\n• Taquipnea: > 20 rpm · Bradipnea: < 12 rpm.', '• Signe d’alerta crítica en valoració primària: FR > 30 rpm (requereix actuació immediata!).\n• Sons respiratoris: sibilàncies (expiració), estridor (inspiració), crepitants, roncs. Color vermell cirera a la cara = sospita CO. Respiració paradoxal = fallida diafragmàtica.'],
            ['B — Saturació d’Oxigen (SpO₂)', '• Normal: 95% a 100%.', '• Hipòxia lleu: 90% – 94%.\n• Hipòxia greu: < 90%!'],
            ['C — Freqüència Cardíaca (FC)', '• Adult: 60 a 100 bpm.', '• Taquicàrdia: > 100 bpm.\n• Bradicàrdia: < 60 bpm.'],
            ['C — Pressió Arterial (PA) i Estimació pel Pols', '• Normal adult: 120 mmHg (sistòlica) / 80 mmHg (diastòlica).\n• Hipertensió: > 140/90 mmHg · Hipotensió: < 90/60 mmHg.', '• Pols RADIAL present → PA sistòlica ≥ 80 – 90 mmHg.\n• Pols CAROTIDI (palpar un sol costat del coll!) → es manté fins a ~60 mmHg.\n• Hemorràgies internes (§3.1.4): abdomen rígid o «en taula», pelvis inestable (col·locar cinturó pelvià), alineació/deformitat de fèmurs.'],
            ['C — Temps d’Ompliment Capil·lar', '• Normal: < 2 segons.', '• Perfusió reduïda: > 2 segons (hipoperfusió / xoc).'],
            ['D — Pupil·les (Mida i Simetria)', '• Normals: iguals i reactives a la llum.', '• MIOSI (contretes): opioides, antipsicòtics, hemorràgia intracranial o alteracions metabòliques.\n• MIDRIASI (dilatades): TCE greu, hipòxia, estimulants o ACR.\n• ANISOCÒRIA (una més gran): lesió intracranial, compressió del nervi oculomotor o substàncies.'],
            ['E — Temperatura Corporal (Tª)', '• Normal: 36 – 37,5 ºC.', '• Hipertèrmia: ≥ 38 ºC (cop de calor > 40 ºC, §4.12).\n• Hipotèrmia: ≤ 35 ºC (§3.1.6 i §4.11).']
          ],
          footnote: 'Memoritza l’estimació de PA pel pols: Radial ≥ 80-90 mmHg | Carotidi ≥ 60 mmHg. I les 3 pupil·les: Isocòriques (iguals), Miosi (petites), Midriasi (grans), Anisocòria (desiguals = TCE!).'
        },
        {
          type: 'text',
          heading: '⚠️ No confondre! Estimació de PA pel Pols i Alteracions Pupil·lars',
          paragraphs: [
            "• POLS I PRESSIÓ SISTÒLICA: Pols radial palpable = PA ≥ 80–90 mmHg; pols femoral = PA ≥ 70 mmHg; si només hi ha pols carotidi = PA ≥ 60 mmHg.",
            "• PUPIL·LES: Miosi = contretes (opiacis/organofosforats); Midriasi = dilatades (hipòxia greu/ACR); Anisocòria = asimètriques (signe d'alarma de TCE greu / compressió cerebral)."
          ]
        },
        {
          type: 'mnemonic',
          title: 'Regla Mnemotècnica · Pressions Arterials (140/90 · 120/80 · 90/60)',
          acronym: 'Base 120/80  |  ↑ +2 / +1 → 140/90  |  ↓ -3 / -2 → 90/60',
          trick:
            'Parteix sempre de la pressió arterial normal (120/80):\n• Cap amunt (↑ Hipertensió): suma +2 desenes a la sistòlica (+20) i +1 desena a la diastòlica (+10) → 140 / 90 mmHg.\n• Cap avall (↓ Hipotensió): resta -3 desenes a la sistòlica (-30) i -2 desenes a la diastòlica (-20) → 90 / 60 mmHg.',
          example: '120/80 (+2/+1) = 140/90 | 120/80 (-3/-2) = 90/60.'
        }
      ]
    },
    {
      pageNumber: 3,
      shortLabel: 'Pàg. 3 · Cap. 3.2-3.3 Glasgow i SPUMA',
      title: '3.2–3.3. Valoració Secundària (SPUMA), Escala de Coma de Glasgow (3–15) i TCE',
      subtitle: 'Puntuació detallada de Glasgow (Ocular 4 + Verbal 5 + Motora 6) i signes de fractura de base de crani.',
      blocks: [
        {
          type: 'table',
          title: '3.2. Escala de Coma de Glasgow (GCS: Mínim 3 punts — Màxim 15 punts)',
          subtitle: 'Taula completa de puntuació (Ocular 4 + Verbal 5 + Motora 6) i gravetat del TCE (MAN.SANI.000 V.3)',
          headers: ['Paràmetre Avaluat', 'Puntuació Punkt a Punt (De més a menys)', 'Classificació de Gravetat del TCE'],
          rows: [
            ['1. Obertura OCULAR (Màxim 4 punts)', '• 4 punts = Espontània (té els ulls oberts).\n• 3 punts = A l’ordre verbal (els obre quan li parles).\n• 2 punts = A l’estímul dolorós.\n• 1 punt = Cap resposta (no obre els ulls).', '• TCE LLEU: Glasgow de 13 a 15 punts (≥ 13).\n• TCE MODERAT: Glasgow de 9 a 12 punts.\n• TCE GREU / COMA: Glasgow ≤ 8 punts (de 3 a 8 punts → indica pèrdua de reflexos protectors de via aèria i intubació SVA!).'],
            ['2. Resposta VERBAL (Màxim 5 punts)', '• 5 punts = Orientada (sap qui és, on és i quin dia és).\n• 4 punts = Confusa / Desorientada (però parla amb frases).\n• 3 punts = Paraules inapropiades / soltes incoherents.\n• 2 punts = Sons incomprensibles (gemecs, grunyits).\n• 1 punt = Cap resposta verbal.', 'Truc de memòria dels màxims: O-V-M = 4 - 5 - 6 (suma 15). La puntuació MÍNIMA d’un cos (fins i tot en mort) és sempre 3 punts (1+1+1), MAI 0!'],
            ['3. Resposta MOTORA (Màxim 6 punts)', '• 6 punts = Obeeix ordres (mou la mà quan li ho demanes).\n• 5 punts = Localitza el dolor (porta la mà cap al punt on li fas mal).\n• 4 punts = Retirada al dolor (flexió normal d’evitació).\n• 3 punts = Flexió anormal al dolor (rigidesa de DECORTICACIÓ).\n• 2 punts = Extensió anormal al dolor (rigidesa de DESCEREBRACIÓ).\n• 1 punt = Cap resposta motora.', 'En motora: 3 punts = Flexió anormal (Decorticació) | 2 punts = Extensió anormal (Descerebració).']
          ],
          footnote: 'Memoritza: Glasgow va de 3 a 15 (Ocular 4 + Verbal 5 + Motora 6). TCE Lleu = 13-15 | Moderat = 9-12 | Greu ≤ 8.'
        },
        {
          type: 'text',
          heading: '3.2–3.3. Anamnesi SPUMA i Signes de TCE / Fractura de Base de Crani',
          paragraphs: [
            "L'interrogatori SPUMA (§3.2) recull: S = Succés (Què ha passat? Com es troba?), P = Patologies prèvies, U = Última ingesta, M = Medicació habitual i A = Al·lèrgies.",
            "Signes de TCE (§3.3): pèrdua de consciència, desorientació/amnèsia, vòmits no precedits de nàusees projectats violentament (en escopeta), mal de cap intens, somnolència exagerada, irritabilitat, anisocòria, convulsions, i sospita de fractura de base de crani (sortida de sang o líquid transparent per nas/orelles, hematoma periorbitari «ull de mapatxe» i hematoma retroauricular).",
            "⚠️ Evitar mobilitzacions innecessàries, mantenir alineada la columna cervical i no taponar l'oïda o el nas (norma general de seguretat en fractura de base de crani)."
          ]
        },
        {
          type: 'mnemonic',
          variant: 'mnemonic',
          title: '3.2. Regla Mnemotècnica SPUMA i Fractura de Base de Crani',
          acronym: 'SPUMA: Succés · Patologies · Última ingesta · Medicació · Al·lèrgies',
          trick:
            "• S = SUCCÉS (Què ha passat? Com es troba?) — NO Símptomes!\n• Base de crani (§3.3) = Ull de mapatxe + hematoma retroauricular + sang/líquid transparent per nas o orelles (+ vòmits en escopeta en TCE).",
          example: 'Si una víctima presenta "ull de mapatxe", hematoma retroauricular i vòmits en escopeta: sospita TCE greu / fractura de base de crani i mantén alineada la columna cervical!'
        }
      ]
    },
    {
      pageNumber: 4,
      shortLabel: 'Pàg. 4 · Cap. 4.1-4.8 Hemorràgies i RCP',
      title: '4.1–4.8. Control d’Hemorràgies (V.3), Via Aèria, OVACE, RCP, DEA i Constants (§4.8)',
      subtitle: 'Passos exactes §4.1, lactant en posició neutra (§4.2), 5 ventilacions en pediatria/ofegats/allaus, hipotèrmia severa 1 min i pulsicooxímetre.',
      blocks: [
        {
          type: 'table',
          title: '4.1–4.8. Protocols de Suport Vital Bàsic, Hemorràgies V.3 i Presa de Constants',
          subtitle: 'Procediments literals de la Versió 3 del manual MAN.SANI.000',
          headers: ['Maniobra Sanitària', 'Protocol Oficial Exacte (MAN.SANI.000 V.3)', 'Novetat V.3 / Parany del Tribunal'],
          rows: [
            ['4.1. Control d’Hemorràgies Externes (X)', '1r) PRESSIÓ DIRECTA amb la mà (gasa, drap net o el mateix guant). NO retirar la primera capa en contacte amb la ferida; afegir i canviar les capes de sobre si se saturen, i GUARDAR o COMPTAR totes les capes saturades per valorar la pèrdua de sang.\n2n) EMBENAT ESTÀNDARD directament sobre la ferida + pressió manual ferma i directa sobre l’embenat.\n3r) EMBENAT COMPRESSIU un cop controlat el sagnat.\n4t) TORNIQUET en extremitats amb risc vital no controlable amb pressió directa manual: 5–7 cm per sobre la lesió, mai sobre una articulació (si cal per sobre d’ella) i registrar l’hora d’aplicació.', 'NOVETAT CLAU V.3: L’elevació de l’extremitat i la compressió de l’artèria proximal (húmer/engonal) JA NO es consideren tècniques prioritàries!'],
            ['4.2. Obertura de la Via Aèria', '• Front-mentó (inconscients no traumàtics) · Tracció mandibular (traumàtics).\n• LACTANTS: cap en posició neutra (ja tenen la via aèria oberta).\n• NENS: cap lleugerament estesa segons l’edat.', 'Principi clau del manual: "La vida per sobre de la qualitat de vida" (prioritzar la permeabilitat encara que impliqui mobilitzar el coll).'],
            ['4.3. OVACE (Ennuegament per Cos Estrany)', '• Obstrucció parcial (pot tossir): encoratjar-la a tossir amb força.\n• Obstrucció completa (no tus o ho fa molt dèbil): alternar 5 cops interescapulars + 5 compressions abdominals (Heimlich). En embarassades/obesos: compressions toràciques. En lactants (<1 any): 5 copets interescapulars + 5 compressions toràciques (MAI abdominals!).\n• Si queda inconscient: iniciar RCP (30:2) immediatament, retirar cossos estranys visibles i valorar Guedel.', 'En lactants (<1 any) i embarassades NO es fa Heimlich abdominal: compressions toràciques!'],
            ['4.5. RCP en Adult (30:2)', 'Centre del tòrax (meitat inferior de l’estèrnum), 5–6 cm, 100–120 compressions/min, reexpansió completa, mínimes interrupcions. Alternar 30:2 (o compressions contínues si no és possible ventilar).\n• 4 CRITERIS D’ATURADA: 1) mostra signes de vida i respira normalment, 2) equips sanitaris indiquen aturar, 3) entorn insegur, 4) esgotament del rescatador.', 'El manual recull la relació 30:2 (no 15:2) i els 4 criteris exactes d’aturada de la RCP!'],
            ['4.5. RCP Pediàtrica, Ofegats, Allaus i Hipotèrmia Severa', '• PEDIATRIA, OFEGATS (adults i nens) i ALLAUS: iniciar amb 5 VENTILACIONS DE RESCAT abans de les compressions (si el rescatador està sol: 1 minut de RCP abans d’anar a demanar ajuda).\n• Pediatria: lactants = encerclament del tòrax amb dos polzes; >1 any = 1 o 2 mans segons mida i qualitat.\n• Ofegats i hipotèrmics es consideren VÍCTIMES TRAUMÀTIQUES!\n• HIPOTÈRMIA SEVERA: comprovar constants vitals durant 1 MINUT i protegir del fred.', 'PARANY: les 5 ventilacions inicials són per a pediatria, ofegats i allaus (NO intox. per fum!). I en hipotèrmia severa comprovar constants 1 minut!'],
            ['4.6. DEA (Desfibril·lador Extern Automatitzat)', 'No aturar les compressions mentre es col·loquen els pegats, es rasura o s’eixuga el tòrax. Aturar-se NOMÉS quan el DEA analitzi o descarregui. Després, reprendre immediatament RCP (2 minuts fins a nova anàlisi).', 'Minimitzar al màxim les interrupcions de les compressions!'],
            ['4.8. Presa de Constants Vitals (i CO)', 'Un cop estabilitzada la víctima (si hi ha material): FR, FC i SpO₂ (pulsioxímetre). En pediatria adaptar i interpretar segons edat.\n• En sospita d’intoxicació per monòxid de carboni (CO), el pulsioxímetre convencional NO és fiable → cal utilitzar un PULSICOOXÍMETRE.', 'DADA CLAU §4.8: Per descartar intoxicació per CO cal un PULSICOOXÍMETRE (CO-oxímetre)!']
          ],
          footnote: 'Memoritza: Torniquet = 5–7 cm | RCP = 30:2 (100–120/min, 5–6 cm) | 5 ventilacions = Pediatria, Ofegats i Allaus | Hipotèrmia severa = comprovar constants 1 minut.'
        },
        {
          type: 'text',
          heading: '⚠️ No confondre! Hemorràgies V.3, Pulsicooxímetre i RCP Adult vs. Ped./Ofegats/Allaus',
          paragraphs: [
            "• HEMORRÀGIES V.3 (§4.1): 1) Pressió directa (no retirar 1a capa; guardar/comptar saturades) → 2) Embenat estàndard + pressió manual → 3) Embenat compressiu → 4) Torniquet (5–7 cm sobre la lesió, mai articulació, anotar hora).",
            "• PULSIOXÍMETRE vs. PULSICOOXÍMETRE (§4.8 i §4.11): El pulsioxímetre normal no és fiable ni en intoxicació per CO (cal pulsicooxímetre) ni en hipotèrmia severa.",
            "• RCP ADULT vs. PED./OFEGATS/ALLAUS (§4.5): En pediatria, ofegats i allaus s'inicia amb 5 ventilacions de rescat. A més, ofegats i hipotèrmics es consideren víctimes traumàtiques."
          ]
        },
        {
          type: 'visualGuide',
          code: 'MAN.SANI.000 · §4.6–4.7',
          title: 'Seqüència RCP + DEA i Posició Lateral de Seguretat (PLS)',
          imageSrc: '/manual-figures/t28_rcp_pls.jpg',
          imageAlt: 'Il·lustracions oficials de col·locació de pegats DEA i passos de la Posició Lateral de Seguretat PLS',
          sourceLabel: 'Imatge oficial: MAN.SANI.000 v.3 (pàg. 26) — Assistència Sanitària',
          metrics: [
            { value: '30 : 2', label: 'Compressions : ventilacions' },
            { value: 'DEA', label: 'Aturar només anàlisi/descàrrega' },
            { value: 'PLS', label: 'Inconscient que respira' }
          ],
          example: 'La PLS manté la via aèria oberta i evita l’aspiració de secrecions en víctimes inconscients amb respiració espontània i sense sospita de traumatisme.',
          keyPoint: 'En víctimes embarassades en PLS, prioritza recolzar-les sobre el costat ESQUERRE per afavorir la circulació sanguínia!'
        }
      ]
    },
    {
      pageNumber: 5,
      shortLabel: 'Pàg. 5 · Cap. 4.9-5 Cremades i Pont',
      title: '4.9–5. Ferides, Cremades, Paparra, Hipotèrmia/Cop de Calor i Mobilització (Pont 3+1 i 4+1)',
      subtitle: 'Ferides (§4.9), cremades, picades/mossegades (§4.10), emergències tèrmiques (§4.11–4.12) i tècniques de pont (§4.13).',
      blocks: [
        {
          type: 'table',
          title: '4.9–4.13. Ferides, Cremades, Picades (Paparra), Patologies Tèrmiques i Mobilització',
          subtitle: 'Tots els detalls pràctics de la segona meitat del Capítol 4 de MAN.SANI.000 V.3',
          headers: ['Situació / Maniobra', 'Classificació i Procediment Oficial (MAN.SANI.000 V.3)', 'Prohibicions i Detalls d’Examen'],
          rows: [
            ['4.9. Ferides i Cremades (1r, 2n i 3r Grau)', '• FERIDES: valorar profunditat, extensió, sagnat i cossos estranys; netejar amb sèrum fisiològic o aigua neta, assecar suaument i cobrir amb apòsits estèrils. NO retirar cossos estranys clavats profundament (protegir i fixar).\n• 1r Grau (vermellor, dolor): refrescar amb aigua freda uns minuts i cobrir amb apòsits no adherents (evitar aigua massa freda, gel i refredament general).\n• 2n Grau (butllofes): NO rebentar les butllofes; netejar suaument i cobrir amb apòsits no adherents.\n• 3r Grau (carbonització o pell blanca/negra): NO aplicar cap substància, cobrir amb gasa estèril i evitar la pèrdua de calor.', 'Evitar cremes, olis o remeis casolans. Mantenir hidratació i evitar hipotèrmia (manta tèrmica).'],
            ['4.10. Picades i Mossegades (Insectes, Paparra, Animals)', 'Netejar abundantment amb aigua i sabó; NO tallar, xuclar ni aplicar torniquets.\n• Insectes (abelles, vespes): retirar fibló amb cura (no esprémer), fred local, vigilar anafilaxi.\n• Paparra: extreure amb pinces fines, fent tracció suau i contínua SENSE GIRAR. Vigilar aparició d’eritema.\n• Mossegades (gossos, serps, rosegadors): consulta urgent per valorar profilaxi antiràbica i antibiòtica.', 'Paparra (§4.10): pinces fines + tracció suau i contínua SENSE GIRAR!'],
            ['4.11. Hipotèrmia (Tª ≤ 35 ºC)', 'Retirar del fred/vent, treure roba humida si és segur, aïllament tèrmic (mantes seques / manta tèrmica), escalfament progressiu (evitar fonts de calor directes), minimitzar moviments bruscos (en horitzontal), NO donar begudes calentes si alteració de consciència.', 'Valorar pols central; les lectures del PULSIOXÍMETRE NO SÓN FIABLES per la baixa temperatura (§4.11)!'],
            ['4.12. Cop de Calor (Tª > 40 ºC)', 'Retirar a zona ombrívola i ventilada; refredament actiu (aigua fresca, ventilació o draps freds a AIXELLES, ENGONALS i COLL); petits glops d’aigua només si conscient i pot empassar; monitoritzar SpO₂; valorar pols perifèric.', 'En cas d’hipotensió posar la víctima en TRENDELEMBURG! Valorar PLS si no hi ha trauma.'],
            ['4.13. Mobilització: Pont (3+1) vs. Pont Millorat (4+1)', '• PONT: 3 rescatadors aixequen (1 cap/espatlla, 1 pelvis, 1 cames) + 1 introdueix la fusta espinal (3+1 = 4).\n• PONT MILLORAT: 4 rescatadors aixequen (cap, espatlles, pelvis i cames amb avantbraços paral·lels) + 1 introdueix la fusta espinal (4+1 = 5).', 'El PONT MILLORAT (4+1) és la tècnica RECOMANADA per a víctimes traumàtiques amb sospita de lesió vertebral! L’ordre la dóna sempre qui està al cap.']
          ],
          footnote: 'Memoritza: Pont = 3+1 (4) | Pont Millorat = 4+1 (5, recomanat en trauma vertebral) | Cop de calor = draps freds a aixelles, engonals i coll + Trendelemburg si hipotensió.'
        }
      ]
    },
    {
      pageNumber: 6,
      isSummary: true,
      shortLabel: 'Pàg. 6 · 📌 Resum 1/2 (Xifres Vitals)',
      title: 'Resum Final (1/2): Taula Mestra de Constants Vitals, Escales i Xifres (MAN.SANI.000 V.3)',
      subtitle: 'Totes les xifres clíniques del Tema 28 en una sola pàgina per memoritzar-les sense dubtes.',
      blocks: [
        {
          type: 'table',
          title: 'Síntesi Numèrica Imprescindible d’Examen — Tema 28 (Assistència Sanitària V.3)',
          subtitle: 'Els 16 valors oficials que has de clavar al test de MAN.SANI.000',
          headers: ['Paràmetre / Protocol', 'Valor Oficial Exacte (MAN.SANI.000 V.3)', 'Detall Crític d’Examen'],
          rows: [
            ['1. Cadena de Supervivència V.3 (§1.3)', '1) Prevenció/reconeixement/112 · 2) RCP i DEA · 3) SVA i postressuscitació · 4) Supervivència i recuperació', 'Bombers actuen principalment en les baules 1 i 2'],
            ['2. GROS Índia (§1.2) vs. GEM (§1.4.a)', 'GROS Índia = bomber + infermer | GEM = consolidat anys 90 (metge i infermeria)', 'GROS = suport tàctic, logístic i sanitari en grans emergències/IMV'],
            ['3. Freqüència Respiratòria (FR) Adult', 'Normal: 12–20 rpm | Taquipnea > 20 | Bradipnea < 12 | Alerta crítica: > 30 rpm', 'Sibilàncies, estridor, crepitants, color cirera (CO), paradoxal'],
            ['4. Saturació d’Oxigen (SpO₂)', 'Normal: 95–100% | Hipòxia lleu: 90–94% | Hipòxia greu: < 90%', 'Pulsioxímetre no fiable ni en CO (pulsicooxímetre) ni en hipotèrmia severa'],
            ['5. Freqüència Cardíaca (FC) Adult', 'Normal: 60–100 bpm (bradicàrdia < 60; taquicàrdia > 100)', 'Regular o irregular; valorar força del pols'],
            ['6. Pressió Arterial (PA) i Polsos', 'Normal: 120/80 mmHg | HTA > 140/90 | Hipotensió < 90/60', 'Radial ≥ 80–90 mmHg | Carotidi ~60 mmHg (un sol costat del coll!)'],
            ['7. Temps d’Ompliment Capil·lar', 'Normal: < 2 segons', '> 2 segons = perfusió reduïda'],
            ['8. Temperatura Corporal (§3.1.6)', 'Normal: 36–37,5 ºC | Hipertèrmia: ≥ 38 ºC | Hipotèrmia: ≤ 35 ºC', 'Cop de calor > 40 ºC (§4.12): draps freds aixelles/engonals/coll'],
            ['9. Escala de Coma de Glasgow (GCS)', 'Mínim 3 punts — Màxim 15 punts (Ocular 4 + Verbal 5 + Motora 6)', 'TCE lleu ≥ 13 | moderat 9–12 | greu ≤ 8 (risc vital)'],
            ['10. Control d’hemorràgies (§4.1)', '1) Pressió directa (no retirar 1a capa) · 2) Embenat estàndard · 3) Compressiu · 4) Torniquet 5–7 cm', 'Guardar/comptar capes saturades; mai sobre articulació; anotar hora'],
            ['11. RCP Adult (§4.5)', '30 : 2 | Ritme: 100–120/min | Profunditat: 5–6 cm', '4 criteris d’aturada: signes vida, sanitaris, insegur, esgotament'],
            ['12. 5 Ventilacions Inicials (§4.5)', 'Pediatria (infants/lactants), Ofegats i Allaus', 'Si sol: 1 min RCP abans d’alertar | Hipotèrmia severa: constants 1 min'],
            ['13. OVACE (§4.3)', '5 cops interescapulars + 5 compressions abdominals (Heimlich)', 'Lactants, embarassades i obesos: compressions toràciques'],
            ['14. Postura Fowler (§2.1.f) i PLS (§4.7)', 'Fowler: 30°–90° | Embarassada PLS: costat esquerre', 'Trendelemburg en cop de calor si hipotensió (§4.12)'],
            ['15. SPUMA (§3.2)', 'S = Succés · P = Patologies · U = Última ingesta · M = Medicació · A = Al·lèrgies', 'S = Què ha passat? Com es troba? (NO Símptomes!)'],
            ['16. Pont vs. Pont Millorat (§4.13)', 'Pont = 3+1 (4) | Pont Millorat = 4+1 (5, recomanat en trauma vertebral)', 'Les ordres de moviment les dóna sempre qui està al cap']
          ],
          footnote: 'Pàgina 1 de 2 del Resum Executiu del Tema 28 (MAN.SANI.000 V.3).'
        }
      ]
    },
    {
      pageNumber: 7,
      isSummary: true,
      shortLabel: 'Pàg. 7 · 📌 Resum 2/2 (Paranys V.3)',
      title: 'Resum Final (2/2): Actualitzacions de la Versió 3 i Paranys del Tribunal (MAN.SANI.000)',
      subtitle: 'Les 6 regles clíniques on cauen la majoria d’opositors als exàmens de Bombers.',
      blocks: [
        {
          type: 'mnemonic',
          variant: 'mnemonic',
          title: 'Els 6 Paranys Clínics del Manual MAN.SANI.000 V.3',
          acronym: '1a CAPA ES QUEDA | S = SUCCÉS | PULSICOOXÍMETRE | 5 VENT. PED./OFEG./ALLAUS | PAPARRA SENSE GIRAR | PLS ESQUERRA',
          trick:
            "1) HEMORRÀGIES V.3 (§4.1): Mai retirar la 1a capa en contacte (guardar/comptar saturades); elevació i compressió arterial ja no són prioritàries (torniquet 5–7 cm).\n2) SPUMA (§3.2): S = SUCCÉS (Què ha passat? Com es troba?), NO Símptomes!\n3) PULSIOXÍMETRE (§4.8 i §4.11): No fiable en CO (cal PULSICOOXÍMETRE) ni en hipotèrmia severa.\n4) HIPOTÈRMIA SEVERA (§4.5): Comprovar constants durant 1 minut; ofegats i hipotèrmics es consideren víctimes traumàtiques.\n5) PAPARRA (§4.10): Pinces fines, tracció suau i contínua SENSE GIRAR.\n6) EMBARASSADA EN PLS (§4.7): Sobre el costat ESQUERRE.",
          example: 'Si el tribunal pregunta: "Què fem amb les capes saturades de sang en el control d’hemorràgies (§4.1)?", la resposta és: No retirar la primera capa, afegir/canviar capes de sobre i guardar o comptar totes les saturades!'
        }
      ]
    }
  ],
  quiz: [
    {
      id: 'q28-1',
      difficulty: 'Difícil',
      question: "Segons l'actualització de la Versió 3 del manual MAN.SANI.000 sobre el control d'hemorràgies externes (apartat 4.1), quina seqüència és correcta?",
      options: [
        'Retirar la primera gasa saturada per netejar el coàgul, elevar l’extremitat, comprimir l’artèria proximal i posar el torniquet a 1-2 cm per sota de la ferida.',
        'Pressió directa (NO retirar la primera capa; afegir/canviar capes de sobre i guardar/comptar les saturades) → embenat estàndard + pressió manual → embenat compressiu → torniquet 5–7 cm per sobre la lesió (mai sobre articulació) registrant l’hora.',
        'Aplicar directament venda hemostàtica (wound packing), elevar l’extremitat i substituir totes les gases cada 3 minuts sense comptar-les.',
        'Realitzar compressió arterial indirecta a l’húmer o l’engonal com a primera mesura i col·locar el torniquet sobre l’articulació proximal afluixant-lo cada 15 minuts.'
      ],
      correctIndex: 1,
      explanation: "L'apartat 4.1 de MAN.SANI.000 V.3 fixa exactament: 1) pressió directa sense retirar la primera capa (guardar/comptar saturades), 2) embenat estàndard + pressió manual ferma, 3) embenat compressiu un cop controlat, 4) torniquet 5–7 cm per sobre la lesió (mai sobre articulació) registrant l'hora. L'elevació i compressió arterial proximal ja no són prioritàries."
    },
    {
      id: 'q28-2',
      difficulty: 'Fàcil',
      question: "En la valoració primària (C - Circulació), si un pacient traumatitzat té pols radial palpable al canell, quina pressió arterial sistòlica mínima podem estimar que té? I si només té pols carotidi?",
      options: [
        'Radial ≥ 120 mmHg | Carotidi ≥ 90 mmHg',
        'Radial ≥ 80-90 mmHg | Carotidi ≥ 60 mmHg',
        'Radial ≥ 50 mmHg | Carotidi ≥ 30 mmHg',
        'El pols no té cap relació amb la pressió arterial.'
      ],
      correctIndex: 1,
      explanation: 'Segons la taula de constants vitals de MAN.SANI.000, la presència de pols radial indica una PA sistòlica ≥ 80-90 mmHg, i el pols carotidi ≥ 60 mmHg.'
    },
    {
      id: 'q28-3',
      difficulty: 'Mitjà',
      question: "En l'Escala de Coma de Glasgow (GCS), quina és la puntuació màxima de cada resposta (Ocular, Verbal, Motora), quina és la puntuació mínima total possible i a partir de quin valor es considera un TCE greu?",
      options: [
        'Ocular 5, Verbal 5, Motora 5 | Mínim 0 | TCE greu ≤ 5',
        'Ocular 4, Verbal 5, Motora 6 (Total 15) | Mínim 3 punts | TCE greu ≤ 8 punts',
        'Ocular 6, Verbal 4, Motora 5 (Total 15) | Mínim 1 punt | TCE greu ≤ 10 punts',
        'Ocular 3, Verbal 3, Motora 3 (Total 9) | Mínim 3 punts | TCE greu ≤ 4 punts'
      ],
      correctIndex: 1,
      explanation: 'Glasgow suma Ocular (4) + Verbal (5) + Motora (6) = 15 punts màxim i 3 punts mínim. TCE lleu = 13-15; moderat = 9-12; greu = ≤ 8.'
    },
    {
      id: 'q28-4',
      difficulty: 'Mitjà',
      question: "Quina modificació crucial s'aplica a l'inici de la RCP en víctimes pediàtriques (nens i lactants), ofegats en aigua o sepultats per allaus en comparació amb l'aturada cardíaca d'un adult?",
      options: [
        'S’inicien directament 30 compressions toràciques sense ventilacions durant els primers 2 minuts per afavorir la perfusió cerebral i coronària immediata.',
        'S’administren 5 ventilacions de rescat inicials abans de començar les compressions toràciques (i si el socorrista està sol, fa 1 minut de RCP abans d’anar a alertar).',
        'S’aplica immediatament el DEA amb descàrrega d’alta energia sense fer compressions prèvies i, si el socorrista està sol, alerta el 112 abans d’iniciar la RCP.',
        'S’administren 2 ventilacions de rescat inicials seguides d’una seqüència fixa de 60 compressions i 5 ventilacions, alertant el 112 abans de tocar la víctima.'
      ],
      correctIndex: 1,
      explanation: "Com que en nens, ofegats i allaus l'origen de l'aturada és asfíctic (hipòxic), el protocol ERC del manual indica començar amb 5 ventilacions de rescat inicials."
    },
    {
      id: 'q28-5',
      difficulty: 'Mitjà',
      question: "Per què no ens podem fiar d'un pulsioxímetre convencional per valorar la saturació d'oxigen d'una víctima rescatada d'un incendi amb inhalació de fum (monòxid de carboni - CO)?",
      options: [
        'Perquè el sutge i la humitat del fum obstrueixen el sensor infraroig de la pinça digital i fan que l’aparell s’apagui automàticament en menys de deu segons.',
        'Perquè el pulsioxímetre convencional no distingeix la carboxihemoglobina (COHb) de l’oxihemoglobina i marca un fals 99-100%; cal utilitzar un pulsicooxímetre.',
        'Perquè en presència de monòxid de carboni el pulsioxímetre convencional marca sempre un valor erroni del 0% o inferior al 50% encara que el pacient estigui estable.',
        'Perquè la lectura del pulsioxímetre convencional només és fiable a temperatures ambient inferiors a 25 °C i la calor de l’incendi altera la freqüència cardíaca.'
      ],
      correctIndex: 1,
      explanation: "L'apartat 4.8 adverteix que el pulsioxímetre estàndard llegeix la carboxihemoglobina com si fos oxigen, donant valors falsament normals; per detectar COHb cal un pulsicooxímetre."
    },
    {
      id: 'q28-6',
      difficulty: 'Mitjà',
      question: "Segons la Cadena de Supervivència V.3 de l'apartat 1.3 de MAN.SANI.000, quines són les 4 baules oficials i en quines participen principalment els Bombers?",
      options: [
        '1) Prevenció de l’aturada cardíaca, reconeixement precoç i demanda d’ajuda (112) · 2) RCP i desfibril·lació precoces · 3) Suport vital avançat i cures postressuscitació · 4) Supervivència i recuperació | Bombers participen principalment en les baules 1 i 2.',
        '1) Alerta al 112 · 2) RCP per testimonis · 3) Desfibril·lació precoç · 4) SVA | Bombers participen únicament en la baula 3.',
        '1) Seguretat de l’escena · 2) Triatge START · 3) Evacuació medicalitzada · 4) Rehabilitació hospitalària | Bombers participen en totes quatre baules.',
        '1) Detecció de signes vitals · 2) Intubació endotraqueal · 3) Administració de fàrmacs · 4) Cures postressuscitació | Bombers participen en les baules 2 i 3.'
      ],
      correctIndex: 0,
      explanation: "Segons MAN.SANI.000 V.3 (§1.3), les 4 baules són: 1) Prevenció, reconeixement precoç i 112; 2) RCP i desfibril·lació precoces; 3) SVA i cures postressuscitació; 4) Supervivència i recuperació. Els Bombers participen principalment en les dues primeres baules (1 i 2)."
    },
    {
      id: 'q28-7',
      difficulty: 'Mitjà',
      question: "Quina postura d'espera és correcta per a una dona embarassada inconscient que respira normalment sense trauma (§4.7), i quin rang d'inclinació defineix la postura Fowler (§2.1.f)?",
      options: [
        'Embarassada: decúbit supí estricte | Fowler: 10°–20°.',
        'Embarassada: PLS sobre el costat DRET | Fowler: decúbit pron amb cap lateralitzat.',
        'Embarassada: PLS sobre el costat ESQUERRE (afavoreix la circulació) | Fowler: part superior del cos a 30°–90° (afavoreix la respiració).',
        'Embarassada: Trendelemburg | Fowler: 90°–120°.'
      ],
      correctIndex: 2,
      explanation: "Segons §4.7, en embarassades cal prioritzar la PLS sobre el costat esquerre per afavorir la circulació. Segons §2.1.f, la postura Fowler situa la part superior del cos a 30°–90° per afavorir la respiració."
    },
    {
      id: 'q28-8',
      difficulty: 'Difícil',
      question: "Davant d'un traumatisme cranioencefàlic (TCE) que presenta 'ulls d'ós rentador', signe de Battle i sortida de sang o líquid cefaloraquidi per l'oïda (otorràgia/otorrea), què hem de sospitar i com hem d'actuar?",
      options: [
        'Fractura dels ossos propis del nas; s’ha de taponar fortament l’oïda i les fosses nasals amb bena hemostàtica a pressió per aturar la sortida de sang.',
        'Contusió facial lleu amb afectació del timpà; cal rentar el conducte auditiu amb sèrum fisiològic fred i col·locar un tap oclusiu per evitar infeccions.',
        'Lesió cervical alta amb compressió arterial; s’ha de mantenir el cap en hiperextensió forçada i aplicar un embenat compressiu circular sobre el conducte auditiu.',
        'Fractura de base de crani; està PROHIBIT taponar l’oïda o el nas (augmentaria la pressió intracranial) i només s’hi posa una gasa estèril suaument sense fer pressió.'
      ],
      correctIndex: 3,
      explanation: "Els ulls d'ós rentador, el signe de Battle (hematoma retroauricular) i l'otorràgia/rinorrea de LCR són signes de fractura de base de crani. Està prohibit taponar-ho per no elevar la pressió intracranial (PIC)."
    },
    {
      id: 'q28-9',
      difficulty: 'Mitjà',
      question: "Què és la unitat GROS Índia segons l'apartat 1.2 del manual MAN.SANI.000 V.3?",
      options: [
        'Un equip internacional creat arran del terratrèmol de l’Índia format per metges cirurgians i enginyers estructurals.',
        'Una unitat específica mixta formada per un bomber i un infermer que actua com a enllaç entre l’atenció tècnica i la sanitària en entorns de gran complexitat.',
        'Una dotació exclusiva de logística per muntar carpes i generadors en incidents de múltiples víctimes.',
        'La denominació històrica del Grup d’Emergències Mèdiques (GEM) abans de consolidar-se als anys 90.'
      ],
      correctIndex: 1,
      explanation: "Segons §1.2 de MAN.SANI.000 V.3, GROS Índia és una unitat específica mixta formada per un bomber i un infermer que pot actuar com a enllaç entre l'atenció tècnica i la sanitària en entorns de gran complexitat."
    },
    {
      id: 'q28-10',
      difficulty: 'Mitjà',
      question: "Com s'ha d'actuar davant d'una obstrucció greu (completa) de la via aèria per cos estrany (OVACE) en un lactant (<1 any) que està conscient?",
      options: [
        'Mantenir el lactant incorporat i animar-lo a tossir sense tocar-lo ni fer cap escombrada, esperant que expulsi el cos estrany de manera espontània.',
        'Aplicar directament sèries de 5 compressions abdominals (maniobra de Heimlich) amb els dos punys per sobre del melic fins a desobstruir la via aèria.',
        'Alternar 5 cops interescapulars a l’esquena (cap avall) amb 5 compressions toràciques amb 2 dits (prohibit fer Heimlich abdominal pel risc de trencar el fetge).',
        'Iniciar immediatament cicles de 30 compressions toràciques i 2 ventilacions de rescat encara que el lactant mantingui la consciència i la respiració agònica.'
      ],
      correctIndex: 2,
      explanation: "En lactants (<1 any) amb OVACE greu conscient està prohibida la maniobra abdominal de Heimlich pel risc de lesió hepàtica; s'alternen 5 cops interescapulars amb 5 compressions toràciques."
    },
    {
      id: 'q28-11',
      difficulty: 'Mitjà',
      question: "Quines són les 4 categories de classificació de la víctima recollides a l'apartat 2.1.h del manual MAN.SANI.000 V.3?",
      options: [
        'Lleu (menys urgent), Greu (urgent), Molt greu (emergència) i Molt greu (reanimació).',
        'Verd (lleu), Groc (moderat), Vermell (crític) i Negre (expectant/mort).',
        'Classe I (<15%), Classe II (15–30%), Classe III (30–40%) i Classe IV (>40%).',
        'Prioritat 1 (immediata), Prioritat 2 (demorable), Prioritat 3 (ambulatòria) i Prioritat 4 (sense recursos).'
      ],
      correctIndex: 0,
      explanation: "Segons §2.1.h de MAN.SANI.000 V.3, després de la valoració inicial es classifica la víctima en: 1) Lleu (menys urgent), 2) Greu (urgent), 3) Molt greu (emergència) i 4) Molt greu (reanimació)."
    },
    {
      id: 'q28-12',
      difficulty: 'Difícil',
      question: "Quin és el llindar tèrmic d'hipotèrmia i per què s'ha de mobilitzar en horitzontal amb extrema suavitat un hipotèrmic moderat/greu, i quants socorristes participen en el Pont Simple vs. Pont Millorat?",
      options: [
        'Hipotèrmia ≤ 36 °C; es mou incorporat en sedestació per activar el retorn venós cap al cor | Pont Simple = 3 socorristes (2+1); Pont Millorat = 4 socorristes (3+1), donant l’ordre sempre qui subjecta la pelvis.',
        'Hipotèrmia ≤ 35 °C; un moviment brusc envia sang freda perifèrica al cor i pot causar Fibril·lació Ventricular mortal | Pont Simple = 4 socorristes (3+1); Pont Millorat = 5 socorristes (4+1), donant l’ordre sempre qui subjecta el cap.',
        'Hipotèrmia ≤ 32 °C; el risc principal és la fractura òssia per rigidesa muscular i cal fregament vigorós de les extremitats | Pont Simple = 5 socorristes (4+1); Pont Millorat = 6 socorristes (5+1), manant qui porta la llitera.',
        'Hipotèrmia ≤ 35 °C; el moviment brusc només provoca hipertensió transitòria sense risc d’arítmies letals | Pont Simple = 4 socorristes (3+1); Pont Millorat = 5 socorristes (4+1), donant l’ordre sempre qui subjecta les cames.'
      ],
      correctIndex: 1,
      explanation: "La hipotèrmia s'inicia a ≤ 35 °C (<32-28 °C moderada/greu) i els moviments bruscos precipiten fibril·lació ventricular per retorn de sang freda perifèrica. Pont Simple = 3+1 (4); Pont Millorat = 4+1 (5), manant sempre qui controla el cap."
    },
    {
      id: 'q28-13',
      difficulty: 'Mitjà',
      question: "En la valoració secundària (§3.2 de MAN.SANI.000 V.3), què significa la primera 'S' de l'acrònim SPUMA?",
      options: [
        'Símptomes (dolor i sensacions subjectives descrites per la víctima).',
        'Saturació d’oxigen (mesurada amb pulsioxímetre).',
        'Succés (Què ha passat? Com es troba? Mecanisme de lesió o inici del malestar).',
        'Síndrome (conjunt de signes i símptomes simultanis).'
      ],
      correctIndex: 2,
      explanation: "Segons §3.2 de MAN.SANI.000 V.3, SPUMA correspon a: S = Succés (Què ha passat? Com es troba?), P = Patologies prèvies, U = Última ingesta, M = Medicació habitual i A = Al·lèrgies."
    },
    {
      id: 'q28-14',
      difficulty: 'Fàcil',
      question: "Davant d'una obstrucció completa (greu) de la via aèria per cos estrany (OVACE) en un adult conscient que no pot tossir ni parlar, quina és la pauta correcta d'actuació?",
      options: [
        "Animar-lo únicament a tossir amb força mentre se li administren petits glops d'aigua, sense aplicar cops a l'esquena per evitar que el cos estrany baixi més.",
        "Alternar sèries de 5 cops interescapulars a l'esquena amb 5 compressions abdominals (maniobra de Heimlich) fins a resoldre l'obstrucció o que perdi la consciència.",
        "Realitzar directament sèries de 30 compressions toràciques dret contra una paret sense alternar-les amb cops interescapulars ni compressions abdominals.",
        "Fer una escombrada digital a cegues dins la cavitat bucal abans de realitzar cap maniobra de desobstrucció i tot seguit col·locar la víctima en decúbit supí."
      ],
      correctIndex: 1,
      explanation: "En l'OVACE greu en adult conscient (tos ineficaç), el protocol ERC indica alternar 5 cops secs interescapulars a l'esquena amb 5 compressions abdominals (Heimlich). Si queda inconscient, s'inicia RCP immediatament."
    },
    {
      id: 'q28-15',
      difficulty: 'Mitjà',
      question: "Durant una aturada cardiorespiratòria amb dos reanimadors, què ha de fer el primer reanimador mentre el segon arriba amb el DEA i n'enganxa els elèctrodes al tòrax del pacient?",
      options: [
        "Aturar les compressions toràciques des que s'obre el maletí del DEA fins després de la descàrrega per evitar interferències electromagnètiques en la lectura inicial.",
        "Continuar realitzant les compressions toràciques (RCP) sense interrupció mentre l'altre company col·loca els pegats, aturant-se només quan el DEA indiqui que està analitzant el ritme.",
        "Realitzar únicament ventilacions de rescat amb bossa-màscara mentre es col·loquen els pegats al tòrax, suspenent les compressions fins que l'aparell completi la càrrega.",
        "Comprovar el pols carotidi bilateral i la respiració (VOS) durant 30 segons abans d'encendre el DEA i enganxar els elèctrodes sobre la pell seca del pacient."
      ],
      correctIndex: 1,
      explanation: "Per minimitzar les pauses sense flux sanguini, un reanimador manté les compressions toràciques mentre l'altre encén el DEA i col·loca els elèctrodes; només s'atura el massatge quan el DEA ordena no tocar el pacient per analitzar o descarregar."
    },
    {
      id: 'q28-16',
      difficulty: 'Mitjà',
      question: "Segons l'apartat 4.5 del manual MAN.SANI.000 V.3, durant quant de temps s'han de comprovar les constants vitals en una víctima amb hipotèrmia severa i quina consideració comparteix amb els ofegats?",
      options: [
        'Comprovar constants durant 10 segons | Només els ofegats es consideren víctimes traumàtiques.',
        'Comprovar constants durant 1 minut i protegir del fred | Tant els ofegats com els hipotèrmics es consideren víctimes traumàtiques.',
        'Comprovar constants durant 30 segons | Ni els ofegats ni els hipotèrmics es consideren traumàtics si no hi ha ferida visible.',
        'No comprovar constants i iniciar directament descàrrega amb DEA | Els hipotèrmics requereixen 5 ventilacions inicials abans de les compressions.'
      ],
      correctIndex: 1,
      explanation: "Segons §4.5 de MAN.SANI.000 V.3, en hipotèrmia severa cal comprovar les constants vitals durant 1 minut i protegir la víctima del fred. A més, tant els ofegats com els hipotèrmics es consideren víctimes traumàtiques."
    },
    {
      id: 'q28-17',
      difficulty: 'Fàcil',
      question: "En terminologia anatòmica i d'assistència sanitària, què indica el moviment o posició de supinació de l'avantbraç i la mà?",
      options: [
        "Girar l'avantbraç de manera que el palmell de la mà quedi orientat cap avall o cap enrere.",
        "Girar l'avantbraç de manera que el palmell de la mà quedi orientat cap amunt o cap endavant.",
        "Doblegar el canell lateralment cap al dit petit.",
        "Estirar completament el membre inferior cap enrere."
      ],
      correctIndex: 1,
      explanation: "La supinació orienta el palmell de la mà cap amunt (o cap endavant en posició anatòmica), en contraposició a la pronació, que l'orienta cap avall o cap enrere."
    },
    {
      id: 'q28-18',
      difficulty: 'Mitjà',
      question: "En la terminologia clínica del capítol 2 de MAN.SANI.000, quina diferència hi ha entre un SIGNE i un SÍMPTOMA, i quin dels següents exemples és un signe?",
      options: [
        "El signe és una sensació subjectiva que relata la víctima i el símptoma és una dada objectiva mesurable; per exemple, el mareig o les nàusees són signes clínics directes.",
        "El signe és una dada objectiva i mesurable pel socorrista (p. ex., cianosi, FC de 125 bpm o anisocòria), mentre que el símptoma és una sensació subjectiva que només pot explicar el pacient (p. ex., dolor, mareig o nàusees).",
        "Tots dos termes són sinònims clínics equivalents en la valoració XABCDE i s'utilitzen indistintament tant per a les constants vitals com per a la intensitat del dolor referida.",
        "El dolor toràcic opressiu i les nàusees són signes objectius perquè es poden interrogar amb l'esquema SPUMA, mentre que la temperatura de 39 °C i la cianosi són símptomes."
      ],
      correctIndex: 1,
      explanation: "Els signes són dades objectives observables o mesurables (pols, Tª, cianosi, pupil·les), mentre que els símptomes són percepcions subjectives descrites pel pacient (dolor, mareig, nàusees)."
    },
    {
      id: 'q28-19',
      difficulty: 'Mitjà',
      question: "En valorar les pupil·les d'un traumatitzat cranioencefàlic (pas D del XABCDE) i calcular l'Escala de Glasgow, quina afirmació és INCORRECTA?",
      options: [
        "L'anisocòria (una pupil·la més dilatada que l'altra) és un signe d'alerta de TCE greu o compressió cerebral.",
        "La miosi (pupil·les puntuals contretes) es pot observar en intoxicacions per opiacis o organofosforats.",
        "En l'Escala de Glasgow, la puntuació mínima possible d'una víctima és 0 punts (0+0+0) i la rigidesa de decorticació val 2 punts.",
        "Una puntuació de Glasgow ≤ 8 punts defineix un TCE greu amb pèrdua de reflexos protectors de la via aèria."
      ],
      correctIndex: 2,
      explanation: "És incorrecte: la puntuació mínima de Glasgow és sempre 3 punts (1 ocular + 1 verbal + 1 motora, mai 0), i la flexió anormal (decorticació) puntua 3 a la resposta motora (la descerebració/extensió anormal puntua 2)."
    }
  ]
};
