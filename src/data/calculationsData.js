import { CALCULATION_EXTRA_200 } from './calculationsExtra200';

const BASE_CALCULATION_SECTIONS = [
  {
    id: 'calc-tema-9',
    topicNumber: 9,
    shortTitle: 'T9 · Física i Mecànica',
    title: 'Tema 9 · Física, Cinemàtica, Dinàmica i Màquines Simples',
    subtitle: 'Fórmules d\'examen, trucs de càlcul mental i problemes resolts pas a pas',
    color: 'blue',
    formulas: [
      {
        name: 'Conversió km/h ↔ m/s',
        formula: 'v (m/s) = v (km/h) ÷ 3,6  |  v (km/h) = v (m/s) × 3,6',
        units: '1 m/s = 3,6 km/h',
        when: 'Sempre que mesclis velocitats en km/h amb distàncies en metres o temps en segons.'
      },
      {
        name: 'MRUA (Acceleració i Frenada)',
        formula: 'v = v₀ + a·t  |  Δx = v₀·t + ½·a·t²  |  v² = v₀² + 2·a·Δx',
        units: 'a (m/s²), t (s), Δx (m)',
        when: 'Per calcular distància de frenada, caiguda lliure (a = g ≈ 9,81 o 10 m/s²) o temps d\'aturada.'
      },
      {
        name: 'Pitàgores i Trigonometria (Autoescala)',
        formula: 'h² = a² + b²  |  sin(α) = oposat / hipotenusa  |  cos(α) = adjacent / hipotenusa',
        units: 'Angles típics: 30°, 45°, 60°',
        when: 'Per saber fins a quina finestra arriba l\'autoescala o la tensió en tirolines/polispasts.'
      },
      {
        name: 'Força, Pes i Moment (Palanca)',
        formula: 'F = m·a  |  P = m·g  |  M = F · d  |  F₁ · d₁ = F₂ · d₂',
        units: '1 daN ≈ 1 kgf ≈ 10 N · Moment en N·m',
        when: 'Palanques de rescat, estabilització d\'autoescales i càlcul de càrregues.'
      },
      {
        name: 'Energia, Treball i Potència',
        formula: 'Ec = ½·m·v²  |  Ep = m·g·h  |  W = F·d·cos(α)  |  P = W / t = F·v',
        units: 'Energia/Treball en J (Joules) · Potència en W (Watts)',
        when: 'Impactes de vehicles, energia potencial d\'aigua en altura o potència de bombes/cabrestants.'
      },
      {
        name: 'Polispasts i Politges (Avantatge Mecànic)',
        formula: 'F_aplicada = Càrrega / n  |  L_corda_recollida = n × h',
        units: 'n = trams de corda que sostenen la càrrega mòbil (compost: n_total = n₁ × n₂)',
        when: 'Rescat vertical, tracció de càrregues pesants i polispasts 2:1, 3:1, 4:1 o compostos (9:1).'
      },
      {
        name: 'Pla Inclinat i Torn / Cabrestant',
        formula: 'Pla inclinat: F = P · (h / L) = P · sin(α)  |  Torn: F · R = Q · r',
        units: 'P = m·g (N) · h = alçada · L = longitud rampa · R = braç maneta · r = radi tambor',
        when: 'Pujar càrregues o lliteres per rampes (pla inclinat) o traccionar amb torn manual / cabrestant.'
      }
    ],
    mentalTips: [
      {
        title: 'Truc del ÷ 3,6 i × 3,6 sense calculadora',
        tip: 'Per multiplicar per 3,6: multiplica per 3 i suma la cinquena part del resultat (o divideix per 10 i multiplica per 36). Per passar de km/h a m/s ràpidament: 36→10, 54→15, 72→20, 90→25, 108→30, 126→35!',
        example: '108 km/h: 108 = 3 × 36 → com que 36 km/h = 10 m/s, 108 km/h = 30 m/s exactes.'
      },
      {
        title: 'Triangles màgics 3-4-5 i 5-12-13',
        tip: 'Els examinadors gairebé sempre posen múltiples de 3-4-5 (6-8-10, 9-12-15, 12-16-20, 15-20-25) per no haver de fer arrels quadrades lletges.',
        example: 'Autoescala de 25 m recolzada a 15 m de la façana: 25 = 5×5 i 15 = 3×5 → l\'alçada és 4×5 = 20 m al cap!'
      },
      {
        title: 'Velocitat mitjana per calcular frenades en 5 segons',
        tip: 'Si un camió frena fins a aturar-se (v_final = 0) en un temps t, no facis ½·a·t²! Fes Δx = (v_inicial / 2) × t.',
        example: 'Frenar des de 20 m/s fins a 0 en 4 s → velocitat mitjana = 10 m/s → 10 × 4 = 40 metres.'
      },
      {
        title: 'Regla del quadrat (v²) en corbes i frenades',
        tip: 'Com que tant Ec = ½mv² com Fc = mv²/R i Δx = v₀²/(2a) porten v², si DOBLES la velocitat, la distància de frenada i la força centrífuga es MULTIPLIQUEN PER 4 (no per 2!).',
        example: 'Passar de 50 a 100 km/h multiplica per 4 la distància de frenada.'
      }
    ],
    problems: [
      {
        id: 'p-t9-1',
        title: 'Autoescala en façana (Pitàgores ràpid)',
        statement: 'Un vehicle autoescala té una escala desplegada de 25 m i s\'estaciona de manera que la base de l\'escala queda a 7 m de la façana (en pla). Si la base gira a 2 m del terra, a quina alçada total arriba la punta?',
        hint: 'Busca la terna pitagòrica 7 - 24 - 25 i recorda sumar l\'alçada de la torreta!',
        options: ['26 m', '24 m', '22 m', '27 m'],
        correctIndex: 0,
        solutionSteps: [
          '1. Triangle rectangle: hipotenusa = 25 m, catet horitzontal = 7 m.',
          '2. Per Pitàgores: alçada = √(25² - 7²) = √(625 - 49) = √576 = 24 m (terna clàssica 7-24-25).',
          '3. Sumem els 2 m d\'alçada de la base del camió: 24 + 2 = 26 m.'
        ]
      },
      {
        id: 'p-t9-2',
        title: 'Distància de frenada d\'una autobomba',
        statement: 'Una BUP circula a 72 km/h i frena uniformement fins a aturar-se completament en 5 segons. Quina distància ha recorregut durant la frenada?',
        hint: 'Passa 72 km/h a m/s i multiplica per la velocitat mitjana (v₀/2).',
        options: ['50 m', '100 m', '72 m', '36 m'],
        correctIndex: 0,
        solutionSteps: [
          '1. 72 km/h ÷ 3,6 = 20 m/s.',
          '2. Com que frena uniformement de 20 m/s a 0 m/s, la velocitat mitjana és (20 + 0) / 2 = 10 m/s.',
          '3. Distància = 10 m/s × 5 s = 50 metres.'
        ]
      },
      {
        id: 'p-t9-2b',
        title: 'Frenada en dos trams (20 → 10 → 0 m/s)',
        statement: 'Un vehicle frena uniformement de 20 m/s a 10 m/s en 30 m. Quant espai més necessita per aturar-se si manté la mateixa desacceleració?',
        hint: 'En MRUA l\'espai depèn del quadrat de la velocitat (v_f² - v_i² = 2·a·d). Compara (20² - 10²) amb (10² - 0²)!',
        options: ['10 m', '15 m', '20 m', '30 m'],
        correctIndex: 0,
        solutionSteps: [
          '1. Primer tram (20 → 10 m/s): Δ(v²) = 20² - 10² = 400 - 100 = 300. En 30 m, 2·a·30 = -300 → a = -5 m/s².',
          '2. Segon tram (10 → 0 m/s): Δ(v²) = 10² - 0² = 100. Espai restant = 100 ÷ (2 × 5) = 10 m.',
          '3. Truc ràpid: 300 és 3 vegades 100, per tant el segon tram sempre és 1/3 del primer: 30 ÷ 3 = 10 m!'
        ]
      },
      {
        id: 'p-t9-3',
        title: 'Palanca de 1r gènere per aixecar una llosa',
        statement: 'Volem aixecar una llosa de 600 kg amb una barra rígida de 3 m. Col·loquem el punt de suport (fulcre) a 0,5 m de la llosa. Quina força mínima (en kgf / daN) hem de fer a l\'altre extrem?',
        hint: 'Llei de la palanca: F₁ · d₁ = F₂ · d₂. Compte: d₂ = 3 - 0,5 = 2,5 m!',
        options: ['120 kgf (120 daN)', '100 kgf (100 daN)', '150 kgf (150 daN)', '200 kgf (200 daN)'],
        correctIndex: 0,
        solutionSteps: [
          '1. Braç de la càrrega (d₁) = 0,5 m. Braç de potència (d₂) = 3 - 0,5 = 2,5 m.',
          '2. Relació de braços: 2,5 / 0,5 = 5 (multipliquem la força × 5).',
          '3. Força necessària = 600 kgf ÷ 5 = 120 kgf (≈ 120 daN ≈ 1.200 N).'
        ]
      },
      {
        id: 'p-t9-4',
        title: 'Polispast en rescat vertical',
        statement: 'Hem d\'hissar una llitera amb ferit (massa total 120 kg) amb un polispast 4:1 ideal (4 trams de corda suporten la càrrega mòbil). Si menyspreem el fregament (g = 10 m/s²), quina força ha de fer el bomber?',
        hint: 'Divideix el pes (en N o daN) pel factor del polispast.',
        options: ['300 N (30 daN)', '480 N (48 daN)', '240 N (24 daN)', '600 N (60 daN)'],
        correctIndex: 0,
        solutionSteps: [
          '1. Pes total = 120 kg × 10 m/s² = 1.200 N (o 120 daN).',
          '2. Polispast 4:1 divideix la força per 4: 1.200 N ÷ 4 = 300 N (30 daN).'
        ]
      },
      {
        id: 'p-t9-5',
        title: 'Energia cinètica i impacte',
        statement: 'Quina energia cinètica té un vehicle de 1.000 kg que circula a 36 km/h, i en quant es multiplica si passa a 72 km/h?',
        hint: '36 km/h = 10 m/s. Calcula ½·m·v² i recorda l\'efecte del quadrat.',
        options: [
          '50.000 J (50 kJ); a 72 km/h es multiplica per 4 (200 kJ)',
          '100.000 J (100 kJ); a 72 km/h es multiplica per 2 (200 kJ)',
          '5.000 J (5 kJ); a 72 km/h es multiplica per 4 (20 kJ)',
          '50.000 J (50 kJ); a 72 km/h es multiplica per 2 (100 kJ)'
        ],
        correctIndex: 0,
        solutionSteps: [
          '1. 36 km/h = 10 m/s.',
          '2. Ec = ½ × 1.000 × 10² = 500 × 100 = 50.000 J (50 kJ).',
          '3. Com que 72 km/h és el doble, l\'energia va amb v²: 2² = 4 vegades més (200 kJ).'
        ]
      },
      {
        id: 'p-t9-6',
        title: 'Frenada per trams (MRUA)',
        statement: 'Un vehicle frena uniformement de 20 m/s a 10 m/s en 30 m. Quant espai més necessita per aturar-se si manté la mateixa desacceleració?',
        hint: 'Troba primer l\'acceleració amb v₁² - v₀² = 2·a·Δx₁ i després aplica v₂² - v₁² = 2·a·Δx₂.',
        options: ['10 m', '15 m', '20 m', '30 m'],
        correctIndex: 0,
        solutionSteps: [
          '1. 10² - 20² = 2·a·30 → -300 = 60·a → a = -5 m/s².',
          '2. 0² - 10² = 2·(-5)·Δx₂ → -100 = -10·Δx₂ → Δx₂ = 10 m.'
        ]
      },
      {
        id: 'p-t9-7',
        title: 'Alçada efectiva d\'autoescala (amb torreta)',
        statement: 'Una autoescala de 24 m s\'estén formant un angle de 60° amb l\'horitzontal (sin 60° ≈ 0,866), recolzada sobre una torreta situada a 2 m del terra. A quina alçada arriba respecte del terra?',
        hint: 'Calcula el catet vertical (24 × sin 60°) i recorda sumar l\'alçada de la torreta!',
        options: ['22,8 m', '20,8 m', '14,0 m', '26,0 m'],
        correctIndex: 0,
        solutionSteps: [
          '1. Alçada del tram d\'escala = 24 × 0,866 ≈ 20,8 m.',
          '2. Sumem els 2 m de la torreta: 20,8 + 2 = 22,8 m.'
        ]
      },
      {
        id: 'p-t9-8',
        title: 'Palanca de rescat (Llei de la palanca)',
        statement: 'Volem aixecar una llosa que exerceix 3.000 N a 0,4 m del fulcre. Si apliquem la força a l\'altre extrem a 2,0 m del fulcre, quina força mínima necessitem?',
        hint: 'F₁ · d₁ = F₂ · d₂.',
        options: ['600 N', '1.200 N', '1.500 N', '300 N'],
        correctIndex: 0,
        solutionSteps: [
          '1. Moment resistent = 3.000 N × 0,4 m = 1.200 N·m.',
          '2. F × 2,0 m = 1.200 → F = 1.200 ÷ 2,0 = 600 N.'
        ]
      },
      {
        id: 'p-t9-m1',
        title: 'Pla inclinat · Força necessària per rampa',
        statement: 'Volem pujar un carro de material de 1.200 N per una rampa llisa (sense fregament) de 6 m de longitud que salva un desnivell vertical d’1,5 m. Quina força paral·lela al pla inclinat cal aplicar?',
        hint: 'F · L = P · h → F = P · (h / L).',
        options: ['300 N', '400 N', '600 N', '200 N'],
        correctIndex: 0,
        solutionSteps: [
          '1. Relació del pla inclinat: h / L = 1,5 / 6 = 0,25 (avantatge mecànic 4:1).',
          '2. F = 1.200 N × 0,25 = 300 N.'
        ]
      },
      {
        id: 'p-t9-m2',
        title: 'Pla inclinat · Longitud mínima de rampa',
        statement: 'Per pujar un contenidor de 2.000 N fins a una plataforma situada a 2 m d’alçada aplicant una força màxima de 500 N (sense fregament), quina longitud mínima ha de tenir la rampa?',
        hint: 'L = (P · h) / F.',
        options: ['4 m', '8 m', '10 m', '6 m'],
        correctIndex: 1,
        solutionSteps: [
          '1. Avantatge mecànic necessari: P / F = 2.000 / 500 = 4.',
          '2. L = h × 4 = 2 m × 4 = 8 m.'
        ]
      },
      {
        id: 'p-t9-m3',
        title: 'Pla inclinat amb angle de 30°',
        statement: 'Un vehicle tot terreny de 2.000 kg està estacionat en una rampa de 30° d’inclinació (sin 30° = 0,5; g = 10 m/s²). Quina força tendeix a fer-lo relliscar paral·lelament al pla inclinat?',
        hint: 'Pes P = m·g i component paral·lela F_x = P · sin(30°).',
        options: ['10.000 N', '20.000 N', '5.000 N', '17.320 N'],
        correctIndex: 0,
        solutionSteps: [
          '1. Pes total P = 2.000 kg × 10 m/s² = 20.000 N.',
          '2. Component paral·lela = 20.000 N × sin 30° = 20.000 × 0,5 = 10.000 N.'
        ]
      },
      {
        id: 'p-t9-m4',
        title: 'Pla inclinat · Força normal sobre el terra',
        statement: 'Un bloc de 100 kg reposa sobre un pla inclinat de 60° (cos 60° = 0,5; g = 10 m/s²). Quina força normal exerceix el pla perpendicularment sobre el bloc?',
        hint: 'N = P · cos(α).',
        options: ['866 N', '500 N', '1.000 N', '250 N'],
        correctIndex: 1,
        solutionSteps: [
          '1. Pes P = 100 kg × 10 m/s² = 1.000 N.',
          '2. Força normal N = 1.000 N × cos 60° = 1.000 × 0,5 = 500 N.'
        ]
      },
      {
        id: 'p-t9-m5',
        title: 'Pla inclinat amb fregament',
        statement: 'Pugem una càrrega de 1.000 N per un pla inclinat de 5 m de llarg i 1 m d’alçada. Si la força de fregament amb la rampa és de 80 N, quina força total paral·lela al pla hem d’aplicar?',
        hint: 'F_total = P·(h/L) + F_fregament.',
        options: ['200 N', '280 N', '120 N', '380 N'],
        correctIndex: 1,
        solutionSteps: [
          '1. Força teòrica sense fregament = 1.000 N × (1 / 5) = 200 N.',
          '2. Sumem el fregament que s’oposa al moviment: 200 N + 80 N = 280 N.'
        ]
      },
      {
        id: 'p-t9-m6',
        title: 'Pla inclinat · Càlcul d’alçada salvada',
        statement: 'Apliquem una força de 400 N paral·lela a una rampa sense fregament de 12 m de llarg per sostenir una llitera amb pacient de 1.600 N. Quin desnivell vertical salva la rampa?',
        hint: 'h = (F · L) / P.',
        options: ['3 m', '4 m', '2,5 m', '6 m'],
        correctIndex: 0,
        solutionSteps: [
          '1. F · L = P · h → 400 N × 12 m = 1.600 N × h.',
          '2. h = 4.800 ÷ 1.600 = 3 m.'
        ]
      },
      {
        id: 'p-t9-m7',
        title: 'Politja fixa vs Politja mòbil',
        statement: 'Aixequem una motobomba de 600 N mitjançant una única politja mòbil ideal (2 trams verticals de corda sostenint la càrrega). Quina força hem de fer a la corda tractora?',
        hint: 'Una politja mòbil divideix la càrrega entre 2 trams.',
        options: ['600 N', '300 N', '150 N', '1.200 N'],
        correctIndex: 1,
        solutionSteps: [
          '1. Una politja fixa només canvia la direcció (avantatge 1:1), mentre que una politja mòbil té 2 trams de suport.',
          '2. F = 600 N ÷ 2 = 300 N.'
        ]
      },
      {
        id: 'p-t9-m8',
        title: 'Polispast simple 3:1 · Força i corda recollida',
        statement: 'Muntem un polispast ideal 3:1 (Z-rig) per hissar una càrrega de 1.500 N una alçada de 4 metres. Quina força mínima cal aplicar i quants metres de corda haurem de recollir?',
        hint: 'F = Càrrega / 3 i L_recollida = 3 × h.',
        options: [
          '500 N i 12 m de corda',
          '500 N i 4 m de corda',
          '4.500 N i 12 m de corda',
          '375 N i 16 m de corda'
        ],
        correctIndex: 0,
        solutionSteps: [
          '1. Força aplicada = 1.500 N ÷ 3 = 500 N.',
          '2. Per conservar el treball (W = F·d), cal recollir 3 × 4 m = 12 m de corda.'
        ]
      },
      {
        id: 'p-t9-m9',
        title: 'Polispast compost 3:1 sobre 3:1 (9:1)',
        statement: 'En un rescat en pou vertical muntem un polispast compost format per un 3:1 actuant sobre un altre 3:1. Si la càrrega total (llitera + socorrista) és de 1.800 N, quina força teòrica ha d’aplicar el bomber tractor?',
        hint: 'En un polispast compost els avantatges mecànics es MULTIPLIQUEN (3 × 3).',
        options: ['300 N', '600 N', '200 N', '900 N'],
        correctIndex: 2,
        solutionSteps: [
          '1. Avantatge mecànic total = 3 × 3 = 9 (polispast 9:1).',
          '2. Força teòrica = 1.800 N ÷ 9 = 200 N.'
        ]
      },
      {
        id: 'p-t9-m10',
        title: 'Polispast 4:1 amb politja de reenviament',
        statement: 'Aixequem un bloc de 2.400 N amb un polispast ideal 4:1 que acaba amb una politja fixa de canvi de direcció cap avall (on estiren 2 bombers). Quina força ha de fer cada bomber?',
        hint: 'La politja fixa de reenviament NO aporta avantatge mecànic extra.',
        options: ['600 N en total (300 N cadascun)', '480 N en total (240 N cadascun)', '300 N en total (150 N cadascun)', '1.200 N en total (600 N cadascun)'],
        correctIndex: 0,
        solutionSteps: [
          '1. L’avantatge mecànic és 4:1 (la darrera politja fixa només redirigeix el tir).',
          '2. Força total = 2.400 N ÷ 4 = 600 N → 300 N per bomber.'
        ]
      },
      {
        id: 'p-t9-m11',
        title: 'Polispast amb rendiment real del 80%',
        statement: 'Un polispast 4:1 té un rendiment real del 80% per fregament de les politges. Quina força real cal aplicar per aixecar una càrrega de 1.600 N?',
        hint: 'F_real = (Càrrega / n) ÷ rendiment.',
        options: ['400 N', '500 N', '320 N', '640 N'],
        correctIndex: 1,
        solutionSteps: [
          '1. Força ideal = 1.600 N ÷ 4 = 400 N.',
          '2. Amb un rendiment del 80% (0,8): F_real = 400 ÷ 0,8 = 500 N.'
        ]
      },
      {
        id: 'p-t9-m12',
        title: 'Càrrega sobre l’ancoratge principal d’una politja fixa',
        statement: 'Una politja fixa ancorada al sostre reenvia verticalment cap avall una càrrega de 1.000 N que un bomber aguanta en equilibri estirànt amb 1.000 N cap avall. Quina força total suporta l’ancoratge del sostre?',
        hint: 'L’ancoratge aguanta les dues tensions verticals cap avall!',
        options: ['1.000 N', '500 N', '2.000 N', '1.414 N'],
        correctIndex: 2,
        solutionSteps: [
          '1. Al branc de la càrrega hi ha 1.000 N cap avall, i al branc tractor també hi ha 1.000 N cap avall.',
          '2. L’ancoratge suporta 1.000 + 1.000 = 2.000 N (efecte politja a 0°).'
        ]
      },
      {
        id: 'p-t9-m13',
        title: 'Polispast 5:1 · Desplaçament de càrrega',
        statement: 'Amb un polispast 5:1 recollim 15 metres de corda pel cap tractor. Quants metres puja la càrrega?',
        hint: 'h = L_recollida / n.',
        options: ['3 m', '5 m', '75 m', '2,5 m'],
        correctIndex: 0,
        solutionSteps: [
          '1. En un polispast 5:1 cal recollir 5 m de corda per cada metre que puja la càrrega.',
          '2. Alçada guanyada = 15 m ÷ 5 = 3 m.'
        ]
      },
      {
        id: 'p-t9-m14',
        title: 'Torn manual · Càlcul de força a la maneta',
        statement: 'Un torn manual té un tambor de radi r = 10 cm on s’enrotlla el cable i una maneta de braç R = 50 cm. Quina força hem d’aplicar a la maneta per aixecar una càrrega de 2.000 N?',
        hint: 'F · R = Q · r (equilibri de moments al torn).',
        options: ['400 N', '500 N', '200 N', '1.000 N'],
        correctIndex: 0,
        solutionSteps: [
          '1. Relació de radis = R / r = 50 cm / 10 cm = 5 (avantatge 5:1).',
          '2. F = 2.000 N ÷ 5 = 400 N.'
        ]
      },
      {
        id: 'p-t9-m15',
        title: 'Torn · Càrrega màxima admissible',
        statement: 'Un bomber aplica una força màxima de 250 N sobre la maneta de 60 cm d’un torn amb tambor de 15 cm de radi. Quina càrrega màxima pot aixecar?',
        hint: 'Q = F · (R / r).',
        options: ['1.000 N', '750 N', '1.500 N', '625 N'],
        correctIndex: 0,
        solutionSteps: [
          '1. Avantatge mecànic del torn = 60 cm ÷ 15 cm = 4.',
          '2. Càrrega Q = 250 N × 4 = 1.000 N.'
        ]
      },
      {
        id: 'p-t9-m16',
        title: 'Torn + politja mòbil combinats',
        statement: 'Un torn amb relació R/r = 4 tira del cable d’una politja mòbil (2:1) que sosté un bloc de 3.200 N. Quina força cal aplicar a la maneta del torn?',
        hint: 'Multiplica l’avantatge del torn (4) pel de la politja mòbil (2).',
        options: ['800 N', '400 N', '1.600 N', '200 N'],
        correctIndex: 1,
        solutionSteps: [
          '1. Tensió del cable després de la politja mòbil = 3.200 N ÷ 2 = 1.600 N.',
          '2. Força a la maneta del torn = 1.600 N ÷ 4 = 400 N.'
        ]
      },
      {
        id: 'p-t9-m17',
        title: 'Torn · Diàmetre del tambor vs maneta',
        statement: 'Un torn té un tambor de 16 cm de DIÀMETRE i una maneta de 40 cm de RADI. Quin avantatge mecànic té?',
        hint: 'Compte! Passa el diàmetre del tambor a radi (r = D / 2)!',
        options: ['2,5 : 1', '5 : 1', '8 : 1', '4 : 1'],
        correctIndex: 1,
        solutionSteps: [
          '1. Radi del tambor r = 16 cm ÷ 2 = 8 cm.',
          '2. Avantatge mecànic = R / r = 40 cm ÷ 8 cm = 5 : 1.'
        ]
      },
      {
        id: 'p-t9-m18',
        title: 'Torn · Longitud de cable recollida per volta',
        statement: 'El tambor d’un cabrestant té un radi de 0,10 m (π ≈ 3,14). Quants metres de cable recull en fer 10 voltes completes?',
        hint: '1 volta = 2 · π · r.',
        options: ['3,14 m', '6,28 m', '12,56 m', '1,57 m'],
        correctIndex: 1,
        solutionSteps: [
          '1. Perímetre d’1 volta = 2 × 3,14 × 0,10 m = 0,628 m.',
          '2. En 10 voltes: 0,628 m × 10 = 6,28 m.'
        ]
      },
      {
        id: 'p-t9-m19',
        title: 'Palanca de 1r gènere · Barra d’excarceració',
        statement: 'Amb una barra d’ungla d’1,8 m col·loquem el punt de suport (fulcre) a 0,3 m de la càrrega. Quina força cal fer a l’altre extrem per moure una porta encastada que oposa 1.500 N?',
        hint: 'Calcula el braç de força restant la distància del fulcre a la longitud total (1,8 - 0,3).',
        options: ['250 N', '300 N', '450 N', '500 N'],
        correctIndex: 1,
        solutionSteps: [
          '1. Braç de potència d₁ = 1,8 m - 0,3 m = 1,5 m; braç de resistència d₂ = 0,3 m.',
          '2. F · 1,5 = 1.500 · 0,3 → F = 450 ÷ 1,5 = 300 N.'
        ]
      },
      {
        id: 'p-t9-m20',
        title: 'Palanca de 2n gènere · Carretó de material',
        statement: 'En un carretó de bombers (palanca de 2n gènere: fulcre a la roda), la càrrega de 900 N està situada a 0,4 m de l’eix de la roda i agafem els mànecs a 1,2 m de l’eix. Quina força hem de fer per aixecar els mànecs?',
        hint: 'F₁ · 1,2 = 900 · 0,4.',
        options: ['300 N', '450 N', '225 N', '600 N'],
        correctIndex: 0,
        solutionSteps: [
          '1. Moment resistent = 900 N × 0,4 m = 360 N·m.',
          '2. F = 360 ÷ 1,2 = 300 N.'
        ]
      },
      {
        id: 'p-t9-m21',
        title: 'Palanca · Determinar posició del fulcre',
        statement: 'Tenim una biga rígida de 3 m per aixecar un bloc de 2.000 N fent una força màxima de 500 N a l’altre extrem. A quina distància del bloc hem de posar el fulcre?',
        hint: 'd₁ + d₂ = 3 m i d₁ = 4·d₂ (perquè 2000/500 = 4).',
        options: ['0,6 m del bloc', '0,75 m del bloc', '1,0 m del bloc', '0,5 m del bloc'],
        correctIndex: 0,
        solutionSteps: [
          '1. Avantatge mecànic necessari: 2.000 ÷ 500 = 4 → d₁ = 4·d₂.',
          '2. Com que d₁ + d₂ = 3 m → 5·d₂ = 3 m → d₂ = 0,6 m del bloc.'
        ]
      },
      {
        id: 'p-t9-m22',
        title: 'Palanca · Gènere i avantatge mecànic',
        statement: 'Una eina té el fulcre en un extrem, la força aplicada al mig (a 0,2 m del fulcre) i la resistència a l’altre extrem (a 0,8 m del fulcre). De quin gènere és i quina força cal aplicar per vèncer 100 N?',
        hint: 'Si la potència està entre el fulcre i la resistència és de 3r gènere (sempre té desavantatge mecànic!).',
        options: [
          '2n gènere; 25 N',
          '3r gènere; 400 N',
          '1r gènere; 100 N',
          '3r gènere; 25 N'
        ],
        correctIndex: 1,
        solutionSteps: [
          '1. Potència al mig = palanca de 3r gènere (guanya velocitat/recorregut, però perd força).',
          '2. F · 0,2 = 100 · 0,8 → F = 80 ÷ 0,2 = 400 N.'
        ]
      },
      {
        id: 'p-t9-m23',
        title: 'Palanca · Equilibri de dos pesos',
        statement: 'Una palanca de 1r gènere té un pes de 400 N a 1,5 m a l’esquerra del fulcre. A quina distància a la dreta del fulcre hem de posar un pes de 600 N per equilibrar-la?',
        hint: '400 · 1,5 = 600 · d₂.',
        options: ['1,0 m', '2,25 m', '0,75 m', '1,5 m'],
        correctIndex: 0,
        solutionSteps: [
          '1. Moment esquerre = 400 N × 1,5 m = 600 N·m.',
          '2. d₂ = 600 ÷ 600 = 1,0 m.'
        ]
      },
      {
        id: 'p-t9-m24',
        title: 'Càlcul ràpid · Energia potencial d’un dipòsit d’aigua',
        statement: 'Quina energia potencial gravitatòria té 1 m³ d’aigua (1.000 kg) emmagatzemat en un dipòsit elevat a 15 m d’alçada (g = 10 m/s²)?',
        hint: 'Ep = m · g · h.',
        options: ['15.000 J (15 kJ)', '150.000 J (150 kJ)', '1.500 J (1,5 kJ)', '1.500.000 J (1,5 MJ)'],
        correctIndex: 1,
        solutionSteps: [
          '1. Massa = 1 m³ × 1.000 kg/m³ = 1.000 kg.',
          '2. Ep = 1.000 × 10 × 15 = 150.000 J = 150 kJ.'
        ]
      },
      {
        id: 'p-t9-rend',
        title: 'Rendiment global en etapes successives (Simulacre Òptim D\'26)',
        statement: 'Un sistema mecànic de transmissió té tres etapes successives amb rendiments del 80%, 90% i 75%. Quin és el rendiment global del sistema?',
        hint: 'En etapes en sèrie, passa a decimal i MULTIPLICA (mai sumis!).',
        options: ['54%', '81,7%', '245%', '65%'],
        correctIndex: 0,
        solutionSteps: [
          '1. Expressa cada rendiment en decimal: 0,80 · 0,90 · 0,75.',
          '2. Multiplica: 0,80 × 0,90 = 0,72 → 0,72 × 0,75 = 0,54 = 54% (sempre inferior al menor rendiment parcial!).'
        ]
      }
    ]
  },
  {
    id: 'calc-tema-10',
    topicNumber: 10,
    shortTitle: 'T10 · Química i Gasos',
    title: 'Tema 10 · Química, Lleis dels Gasos, ERA i Termoquímica',
    subtitle: 'Conversions a Kelvin, densitat relativa respecte a l\'aire i càlculs de calor',
    color: 'emerald',
    formulas: [
      {
        name: 'Escala Absoluta (Kelvin)',
        formula: 'T (K) = T (°C) + 273,15  (en càlcul mental: + 273)',
        units: 'Sempre en Kelvin (K) a les lleis dels gasos!',
        when: 'OBLIGATORI abans d\'aplicar Charles, Gay-Lussac o PV = nRT.'
      },
      {
        name: 'Llei General dels Gasos (Boyle, Charles, Gay-Lussac)',
        formula: '(P₁ · V₁) / T₁ = (P₂ · V₂) / T₂',
        units: 'P en bar o atm (absolutes!), V en litres, T en K',
        when: 'Canvis de pressió/volum/temperatura en ampolles ERA o cisternes.'
      },
      {
        name: 'Autonomia i Aire Lliure d\'Ampolla ERA',
        formula: 'V_aire = P_manomètrica (bar) × V_ampolla (L)  |  t (min) = V_aire ÷ Consum (L/min)',
        units: 'Ampolla estàndard: 6 L a 300 bar = 1.800 L · Consum mitjà: 40–50 L/min',
        when: 'Calcular minuts d\'aire disponibles en intervenció.'
      },
      {
        name: 'Densitat Relativa d\'un Gas respecte a l\'Aire',
        formula: 'd_rel = Massa Molar gas (M) ÷ 29',
        units: 'M_aire ≈ 29 g/mol · d < 1 (puja) · d > 1 (s\'acumula a terra)',
        when: 'Preveure si una fuita de gas puja al sostre o s\'escampa per clavegueres/soterranis.'
      },
      {
        name: 'Calor Sensible vs Calor Latent',
        formula: 'Q_sensible = m · c · ΔT  |  Q_latent = m · L',
        units: 'Aigua: c = 1 kcal/(kg·°C) = 4,18 kJ/(kg·°C) · L_fusió = 80 kcal/kg · L_vap = 539 kcal/kg',
        when: 'Calcular quanta energia absorbeix l\'aigua en un incendi fins a evaporar-se.'
      }
    ],
    mentalTips: [
      {
        title: 'Regla del 29 per saber si un gas puja o baixa',
        tip: 'L\'aire pesa ~29 g/mol. Només suma els pesos atòmics (H=1, C=12, N=14, O=16, S=32, Cl=35,5): si < 29 puja (CH₄=16, NH₃=17, CO=28); si > 29 baixa a terra (O₂=32, CO₂=44, Propà C₃H₈=44, Butà=58, Cl₂=71).',
        example: 'CO (12+16 = 28) és gairebé igual que l\'aire (0,96), es barreja per tot arreu. El Propà (44) sempre cau a soterranis!'
      },
      {
        title: 'Boyle en ampolles: no barregis "bar manomètrics" si demanen física pura',
        tip: 'Per al càlcul pràctic d\'aire respirable d\'ERA s\'usa P_man × V (ex: 200 bar × 6 L = 1.200 L). Però en problemes teòrics de Boyle (P₁V₁ = P₂V₂) amb compressió/expansió des d\'1 atm, suma +1 atm per tenir pressió absoluta!',
        example: 'Comprimir un gas d\'1 atm a 4 atm redueix el volum a ¼ (no a 1/3).'
      },
      {
        title: 'Xifra màgica de l\'aigua: 100 kcal per escalfar + 539 kcal per evaporar',
        tip: '1 kg d\'aigua a 0 °C necessita 100 kcal per arribar a 100 °C, però en necessita 539 kcal (més de 5 vegades més!) només per canviar de líquid a vapor a 100 °C.',
        example: 'De 20 °C a vapor a 100 °C: (100 - 20) + 539 = 80 + 539 = 619 kcal per cada litre/kg d\'aigua!'
      }
    ],
    problems: [
      {
        id: 'p-t10-1',
        title: 'Autonomia d\'ampolla ERA en esforç intens',
        statement: 'Un bomber entra amb una ampolla de 6 litres carregada a 250 bar. Si el seu consum respiratori és de 50 litres/minut i volem deixar 50 bar de reserva de seguretat (xiulet), quants minuts de treball efectiu té abans d\'entrar en reserva?',
        hint: 'Resta els 50 bar de reserva als 250 bar inicials abans de multiplicar pels 6 litres!',
        options: ['24 minuts', '30 minuts', '20 minuts', '18 minuts'],
        correctIndex: 0,
        solutionSteps: [
          '1. Pressió útil fins a la reserva = 250 bar - 50 bar = 200 bar.',
          '2. Litres d\'aire útils = 200 bar × 6 L = 1.200 litres.',
          '3. Temps = 1.200 L ÷ 50 L/min = 24 minuts.'
        ]
      },
      {
        id: 'p-t10-2',
        title: 'Variació de pressió d\'una ampolla per calor (Gay-Lussac)',
        statement: 'Una ampolla d\'acer rígida (volum constant) està a 200 bar absoluts a 27 °C. Si en un incendi s\'escalfa fins a 327 °C, quina pressió absoluta tindrà a l\'interior?',
        hint: 'Passa primer 27 °C i 327 °C a Kelvin (+273)!',
        options: ['400 bar', '2.422 bar', '300 bar', '600 bar'],
        correctIndex: 0,
        solutionSteps: [
          '1. T₁ = 27 + 273 = 300 K.',
          '2. T₂ = 327 + 273 = 600 K (la temperatura absoluta s\'ha DOBLAT!).',
          '3. Per Gay-Lussac (P₁/T₁ = P₂/T₂): P₂ = 200 × (600 / 300) = 400 bar.'
        ]
      },
      {
        id: 'p-t10-3',
        title: 'Densitat relativa de l\'amoníac (NH₃) i el propà (C₃H₈)',
        statement: 'Tenint en compte els pesos atòmics (H=1, C=12, N=14) i aire=29, on s\'acumularà una fuita d\'amoníac (NH₃) i on una de propà (C₃H₈)?',
        hint: 'Calcula la massa molar de cada gas i compara-la amb 29.',
        options: [
          'Amoníac (M=17 < 29) pujarà; Propà (M=44 > 29) baixarà a terra',
          'Tots dos pujaran cap al sostre',
          'Amoníac baixarà a terra i Propà pujarà',
          'Tots dos s\'acumularan a les parts baixes'
        ],
        correctIndex: 0,
        solutionSteps: [
          '1. NH₃ = 14 + 3×1 = 17 g/mol → d_rel = 17/29 ≈ 0,59 (< 1 → puja!).',
          '2. C₃H₈ = 3×12 + 8×1 = 44 g/mol → d_rel = 44/29 ≈ 1,52 (> 1 → cau a terra!).'
        ]
      },
      {
        id: 'p-t10-4',
        title: 'Calor total absorbida per l\'aigua en extinció',
        statement: 'Quanta calor (en kcal) absorbeixen 10 litres (10 kg) d\'aigua que entren a 20 °C i s\'evaporen completament a 100 °C? (L_vap = 539 kcal/kg)',
        hint: 'Suma la calor sensible per pujar 80 °C i la calor latent d\'evaporació, i multiplica per 10.',
        options: ['6.190 kcal', '5.390 kcal', '800 kcal', '6.390 kcal'],
        correctIndex: 0,
        solutionSteps: [
          '1. Per cada kg: Q_sensible = 1 × (100 - 20) = 80 kcal.',
          '2. Q_latent = 539 kcal.',
          '3. Total per kg = 80 + 539 = 619 kcal/kg.',
          '4. Per 10 kg: 619 × 10 = 6.190 kcal.'
        ]
      },
      {
        id: 'p-t10-5',
        title: 'Volum d\'un mol de gas en Condicions Normals (CN)',
        statement: 'Quants litres ocupen 64 grams de metà (CH₄, M = 16 g/mol) en condicions normals (0 °C i 1 atm)?',
        hint: 'Calcula quants mols són 64 g i multiplica per 22,4 L/mol.',
        options: ['89,6 litres', '22,4 litres', '44,8 litres', '67,2 litres'],
        correctIndex: 0,
        solutionSteps: [
          '1. Nombre de mols n = 64 g ÷ 16 g/mol = 4 mols.',
          '2. En CN, 1 mol ocupa 22,4 L → 4 × 22,4 = 89,6 litres.'
        ]
      },
      {
        id: 'p-t10-6',
        title: 'Cilindre amb tram fix + mòbil (Boyle-Mariotte)',
        statement: 'En un cilindre tancat, la cambra d\'un gas ideal comprèn un tram fix de 20 mL i un tram graduat mòbil. El tram mòbil passa de 100 a 40 mL a temperatura constant. Si la pressió absoluta inicial és 1,20 bar, quina serà la final?',
        hint: 'Compte amb el tram fix! Suma 20 mL tant al volum inicial com al final.',
        options: ['2,40 bar', '3,00 bar', '1,80 bar', '0,60 bar'],
        correctIndex: 0,
        solutionSteps: [
          '1. V₁ = 20 + 100 = 120 mL; V₂ = 20 + 40 = 60 mL.',
          '2. P₁·V₁ = P₂·V₂ → 1,20 × 120 = P₂ × 60 → P₂ = 2,40 bar.'
        ]
      },
      {
        id: 'p-t10-7',
        title: 'Estequiometria i reactiu limitant',
        statement: 'En un model de reacció es combinen àtoms X i Y per formar X₂Y. Hi ha 0,70 mol d\'àtoms X i 0,45 mol d\'àtoms Y. Quants mols de Y queden sense reaccionar?',
        hint: 'Per formar X₂Y calen 2 mols de X per cada 1 mol de Y.',
        options: ['0,10 mol', '0,05 mol', '0,25 mol', '0,35 mol'],
        correctIndex: 0,
        solutionSteps: [
          '1. 0,70 mol de X consumeixen 0,70 ÷ 2 = 0,35 mol de Y (X és el limitant).',
          '2. Mols sobrants de Y = 0,45 - 0,35 = 0,10 mol.'
        ]
      },
      {
        id: 'p-t10-8',
        title: 'Llei combinada dels gasos en dues etapes',
        statement: 'Una mostra tancada de gas ideal ocupa 12 L a 300 K. Primer es refreda a pressió constant fins a 225 K. Tot seguit, a temperatura constant, es redueix la pressió absoluta a 3/4 de la inicial. Quin és el volum final?',
        hint: 'Aplica primer Charles (V/T = constant) i després Boyle (P·V = constant).',
        options: ['12,0 L', '9,00 L', '6,75 L', '16,0 L'],
        correctIndex: 0,
        solutionSteps: [
          '1. Refredament a P constant: V\' = 12 × (225 ÷ 300) = 9 L.',
          '2. Reducció de pressió a T constant (P₂ = ¾·P₁): V₂ = 9 × (4/3) = 12,0 L.'
        ]
      },
      {
        id: 'p-t10-boyle',
        title: 'Compressió isotèrmica en CN · Boyle-Mariotte (Simulacre Òptim D\'26)',
        statement: 'Un mol d\'un gas ideal es troba a 0 °C i 1 atm (volum molar 22,4 L). Sense variar la temperatura, es comprimeix fins a 4 atm. Quin volum ocuparà finalment?',
        hint: 'Boyle-Mariotte: ↑P implica ↓V (DIVIDEIX, mai multipliquis!).',
        options: ['5,6 L', '11,2 L', '89,6 L', '22,4 L'],
        correctIndex: 0,
        solutionSteps: [
          '1. En Condicions Normals (0 °C, 1 atm), 1 mol ocupa V₁ = 22,4 L.',
          '2. P₁·V₁ = P₂·V₂ → 1 × 22,4 = 4 × V₂ → V₂ = 22,4 ÷ 4 = 5,6 L (comprovació lògica: més pressió = menys volum!).'
        ]
      }
    ]
  },
  {
    id: 'calc-tema-11',
    topicNumber: 11,
    shortTitle: 'T11 · Electricitat',
    title: 'Tema 11 · Electricitat, Circuits AC/DC i Potència',
    subtitle: 'Llei d\'Ohm, Joule, circuits sèrie/paral·lel i càlculs en monofàsica/trifàsica',
    color: 'amber',
    formulas: [
      {
        name: 'Llei d\'Ohm i Efecte Joule',
        formula: 'V = I · R  |  P = V · I = I² · R = V² / R  |  Q = I² · R · t',
        units: 'V (Volts), I (Ampers), R (Ohms Ω), P (Watts W)',
        when: 'Qualsevol circuit en corrent continu o càrrega resistiva.'
      },
      {
        name: 'Potència en Corrent Altern (Monofàsic vs Trifàsic)',
        formula: 'Mono: P = V · I · cos(φ)  |  Trifàsic: P = √3 · V_L · I_L · cos(φ)',
        units: 'Monofàsic = 230 V · Trifàsic = 400 V · √3 ≈ 1,732',
        when: 'Saber quants Ampers consumeix un motor, un grup electrogen o una bomba elèctrica.'
      },
      {
        name: 'Associació de Resistències',
        formula: 'Sèrie: R_eq = R₁ + R₂  |  Paral·lel: 1/R_eq = 1/R₁ + 1/R₂ (2 iguals: R/2)',
        units: 'En paral·lel, R_eq SEMPRE és més petita que la més petita!',
        when: 'Endollar diverses eines en una regleta (paral·lel) o resistències en cadena (sèrie).'
      },
      {
        name: 'Bateries (Ah vs Wh) i Transformador',
        formula: 'Energia (Wh) = Capacitat (Ah) × Voltatge (V)  |  V₁ / V₂ = N₁ / N₂',
        units: '1 kWh = 1.000 Wh = 3,6 MJ',
        when: 'Autonomia de focus/bateries o relació de transformació en alta/baixa tensió.'
      }
    ],
    mentalTips: [
      {
        title: 'El triangle V / (I · R) i P / (V · I)',
        tip: 'Tapa amb el dit la lletra que busques: si tapes I, queda V/R o P/V. A casa (230 V), divideix els Watts per 230 (per anar ràpid mentalment, 2.300 W són exactament 10 A!).',
        example: 'Un calefactor de 2.300 W a 230 V consumeix 2.300 ÷ 230 = 10 A. Un de 4.600 W = 20 A.'
      },
      {
        title: 'Paral·lel de dues resistències diferents: Producte ÷ Suma',
        tip: 'No facis fraccions lentes 1/R₁ + 1/R₂! Si només n\'hi ha dues, fes (R₁ × R₂) ÷ (R₁ + R₂). Si són iguals, divideix per quantes n\'hi ha!',
        example: '6 Ω i 3 Ω en paral·lel: (6 × 3) ÷ (6 + 3) = 18 ÷ 9 = 2 Ω.'
      },
      {
        title: 'Efecte Joule (I²): el perill d\'un mal contacte o sobrecàrrega',
        tip: 'La calor als cables puja amb el QUADRAT de la intensitat (I²). Si dobles els aparells endollats (2×I), el cable s\'escalfa 4 vegades més!',
        example: 'Passar de 5 A a 15 A (×3) multiplica la calor per 3² = 9 vegades!'
      }
    ],
    problems: [
      {
        id: 'p-t11-1',
        title: 'Llei d\'Ohm i magnetotèrmic en un lladre',
        statement: 'En un endoll domèstic de 230 V protegit per un PIA (magnetotèrmic) de 16 A, hi endollem dos radiadors en paral·lel de 2.300 W cadascun. Què passarà?',
        hint: 'Calcula els ampers de cada radiador (P / V) i suma\'ls (en paral·lel les intensitats se sumen).',
        options: [
          'Consumiran 20 A en total i saltarà el magnetotèrmic de 16 A',
          'Consumiran 10 A en total i funcionaran sense problema',
          'Consumiran 16 A exactes',
          'Saltarà el diferencial de 30 mA per sobrecàrrega'
        ],
        correctIndex: 0,
        solutionSteps: [
          '1. Cada radiador: I = 2.300 W ÷ 230 V = 10 A.',
          '2. En paral·lel se sumen les intensitats: 10 A + 10 A = 20 A.',
          '3. Com que 20 A > 16 A, salta el magnetotèrmic (el diferencial només protegeix derivacions a terra, no sobrecàrregues!).'
        ]
      },
      {
        id: 'p-t11-2',
        title: 'Resistència equivalent en paral·lel',
        statement: 'Calculeu la resistència equivalent de dues resistències de 12 Ω i 4 Ω connectades en paral·lel.',
        hint: 'Fes (Producte) ÷ (Suma).',
        options: ['3 Ω', '16 Ω', '8 Ω', '48 Ω'],
        correctIndex: 0,
        solutionSteps: [
          '1. R_eq = (12 × 4) ÷ (12 + 4) = 48 ÷ 16 = 3 Ω (sempre menor que la més petita, 4 Ω).'
        ]
      },
      {
        id: 'p-t11-3',
        title: 'Energia d\'una bateria d\'eina d\'excarceració',
        statement: 'Una bateria d\'una tisora hidràulica té 36 V i una capacitat de 5 Ah. Quanta energia emmagatzema en Wh?',
        hint: 'Multiplica Voltatge × Capacitat (Ah).',
        options: ['180 Wh', '7,2 Wh', '41 Wh', '360 Wh'],
        correctIndex: 0,
        solutionSteps: [
          '1. E = V × Ah = 36 V × 5 Ah = 180 Wh.'
        ]
      },
      {
        id: 'p-t11-4',
        title: 'Transformador de reducció MT/BT',
        statement: 'Un transformador té 2.000 espires al primari (conectat a 20.000 V) i 40 espires al secundari. Quina tensió surt pel secundari?',
        hint: 'Regla de tres directa: V₁/N₁ = V₂/N₂.',
        options: ['400 V', '230 V', '1.000 V', '200 V'],
        correctIndex: 0,
        solutionSteps: [
          '1. Relació de reducció: 2.000 ÷ 40 = 50 vegades menys.',
          '2. V₂ = 20.000 V ÷ 50 = 400 V (tensió trifàsica de baixa tensió!).'
        ]
      },
      {
        id: 'p-t11-5',
        title: 'Intensitat amb cos(φ) en corrent altern',
        statement: 'Un motor monofàsic de 230 V té una potència útil absorbida de 1.840 W amb un factor de potència cos(φ) = 0,8. Quina intensitat consumeix?',
        hint: 'I = P ÷ (V × cos φ). Fixa\'t que 230 × 0,8 = 184!',
        options: ['10 A', '8 A', '12,5 A', '16 A'],
        correctIndex: 0,
        solutionSteps: [
          '1. V × cos(φ) = 230 × 0,8 = 184.',
          '2. I = 1.840 ÷ 184 = 10 A.'
        ]
      },
      {
        id: 'p-t11-6',
        title: 'Resistències en paral·lel i potència',
        statement: 'Dues resistències de 12 Ω i 24 Ω es connecten en paral·lel a una bateria de 24 V en CC. Quina intensitat total i quina potència dissipa el conjunt?',
        hint: 'R_eq = (R₁·R₂)/(R₁+R₂), després I = V/R_eq i P = V·I.',
        options: ['3,0 A i 72 W', '0,67 A i 16 W', '2,0 A i 48 W', '3,0 A i 24 W'],
        correctIndex: 0,
        solutionSteps: [
          '1. R_eq = (12 × 24) ÷ (12 + 24) = 288 ÷ 36 = 8 Ω.',
          '2. I = 24 V ÷ 8 Ω = 3 A.',
          '3. P = 24 V × 3 A = 72 W.'
        ]
      },
      {
        id: 'p-t11-7',
        title: 'Calor dissipada (Llei de Joule)',
        statement: 'Per un cable amb una resistència de 2 Ω hi circula un corrent de 5 A durant 100 segons. Quina energia tèrmica (Joule) es dissipa?',
        hint: 'Q = I² · R · t.',
        options: ['5.000 J (5 kJ)', '1.000 J (1 kJ)', '2.500 J (2,5 kJ)', '10.000 J (10 kJ)'],
        correctIndex: 0,
        solutionSteps: [
          '1. I² = 5² = 25 A².',
          '2. Q = 25 × 2 × 100 = 5.000 J (5 kJ).'
        ]
      },
      {
        id: 'p-t11-8',
        title: 'Focus en paral·lel alimentats a 230 V',
        statement: 'Un grup electrogen de 230 V subministra 4.600 W en total a dos focus halògens idèntics connectats en paral·lel (cos φ = 1). Quina intensitat passa per CADA focus?',
        hint: 'Troba la intensitat total I = P ÷ V i divideix entre els 2 focus.',
        options: ['10 A', '20 A', '5 A', '40 A'],
        correctIndex: 0,
        solutionSteps: [
          '1. I_total = 4.600 W ÷ 230 V = 20 A.',
          '2. Com que són dos focus idèntics en paral·lel: 20 A ÷ 2 = 10 A per focus.'
        ]
      }
    ]
  },
  {
    id: 'calc-tema-13',
    topicNumber: 13,
    shortTitle: 'T13 · Hidràulica i Bombes',
    title: 'Tema 13 · Hidràulica, Pèrdues de Càrrega i Bombes',
    subtitle: 'Pressió hidrostàtica, continuïtat, càlcul de pressió en bomba i aspiració',
    color: 'cyan',
    formulas: [
      {
        name: 'Pressió Hidrostàtica (Columna d\'Aigua)',
        formula: 'P = ρ · g · h  →  10 mca = 1 bar ≈ 1 atm ≈ 1 kgf/cm² ≈ 100 kPa',
        units: '1 metre d\'alçada = 0,1 bar (cada planta d\'edifici ~3 m ≈ 0,3 bar)',
        when: 'Calcular quanta pressió es perd en pujar aigua a pisos alts o quanta pressió hi ha al fons d\'un dipòsit.'
      },
      {
        name: 'Equació de Continuïtat (Cabal i Secció)',
        formula: 'Q = S · v = (π · D² / 4) · v',
        units: '1 m³/s = 1.000 L/s = 60.000 L/min',
        when: 'Si estrenys el diàmetre a la meitat (D/2), la secció es fa 4 cops més petita i la velocitat ×4.'
      },
      {
        name: 'Pressió Necessària en Bomba (Pb)',
        formula: 'P_bomba = P_punta + ΔP_mànegues ± 0,1 · h (desnivell)',
        units: 'Totes les pressions en bar · h en metres (+ si puges, - si baixes)',
        when: 'EL càlcul estrella de bombers: a quina pressió posar la bomba del camió.'
      },
      {
        name: 'Cabal en Llança i Reacció',
        formula: 'Q_1 / Q_2 = √(P_1 / P_2)  |  R ≈ 1,5 · P(bar) · d²(cm) (aprox. en N o kgf)',
        units: 'Doblar el cabal exigeix MULTIPLICAR PER 4 la pressió en punta!',
        when: 'Preveure el retrocés d\'una llança o ajustar el cabal.'
      },
      {
        name: 'Aspiració Màxima d\'una Bomba',
        formula: 'H_teòrica = 10,33 mca  |  H_pràctica ≤ 7,5 m (cavitació)',
        units: 'A més altitud (muntanya) o aigua més calenta, aspira menys metres!',
        when: 'Bombejar d\'un riu, bassa o pou.'
      },
      {
        name: 'Dosificació d\'Escumogen i Litres d\'Escuma (Molt preguntat!)',
        formula: 'V_escumogen = V_solució × (% / 100)  |  V_escuma = V_solució × Coef_expansió',
        units: 'Baixa exp. (1–20) · Mitjana (20–200) · Alta (>200)',
        when: 'Preguntes clàssiques 81/23 i 81/24: quanta aigua/temps/escuma surt d\'un dipòsit o bidó.'
      }
    ],
    mentalTips: [
      {
        title: 'Regla del 0,1 bar per metre (o 0,3 bar per planta)',
        tip: 'No multipliquis mai per 9.810 Pa si l\'enunciat va en bars! Simplement mou la coma un lloc a l\'esquerra: 35 metres de desnivell = 3,5 bar. Si et diuen "8a planta" (8 × 3 m = 24 m), són ~2,4 bar.',
        example: 'Pujada de 40 m → +4 bar a la bomba. Baixada per un barranc de 20 m → -2 bar (la gravetat t\'ajuda!).'
      },
      {
        title: 'Mànegues en paral·lel = pèrdua de càrrega dividida per 4!',
        tip: 'Si portes el mateix cabal total repartit en 2 mànegues iguals en paral·lel, per cada mànega passa la meitat del cabal (Q/2). Com que ΔP va amb Q², la pèrdua de càrrega baixa a (½)² = ¼ (4 vegades menys)!',
        example: 'Una línia perd 4 bar; si tires dues línies iguals en paral·lel amb un bifurcador al principi, només perden 1 bar!'
      },
      {
        title: '1 bar = 10 mca = 100.000 Pa = 100 kPa',
        tip: 'Recorda els zeros: 1 bar = 10⁵ Pa. Si un exercici dóna 450 kPa, divideix per 100 → 4,5 bar.',
        example: '750 kPa = 7,5 bar = 75 mca.'
      }
    ],
    problems: [
      {
        id: 'p-t13-1',
        title: 'Pressió de bomba en un incendi en alçada',
        statement: 'Ataquem un incendi a 30 metres d\'alçada amb una llança que necessita 5 bar en punta. La instal·lació de mànegues té una pèrdua de càrrega total de 2,5 bar. A quina pressió hem de regular la bomba del camió?',
        hint: 'Suma: Pressió en punta + Pèrdues de càrrega + Desnivell (0,1 bar × metres).',
        options: ['10,5 bar', '7,5 bar', '8,0 bar', '12,5 bar'],
        correctIndex: 0,
        solutionSteps: [
          '1. Pressió en punta = 5 bar.',
          '2. Pèrdues de càrrega = 2,5 bar.',
          '3. Alçada = 30 m × 0,1 bar/m = 3,0 bar.',
          '4. P_bomba = 5 + 2,5 + 3,0 = 10,5 bar.'
        ]
      },
      {
        id: 'p-t13-1b',
        title: 'Pressió sobre llosa de formigó (Examen Oficial 81/19)',
        statement: 'Un dipòsit d\'aigua de 20 m³ de capacitat màxima descansa sobre una llosa de formigó plana. El dipòsit té una superfície de 10 m², i està a la meitat de capacitat, assolint una alçada d\'1 m. Quina és la força que exerceix la llosa de formigó en cada metre quadrat?',
        hint: 'P = ρ · g · h (només depèn de l\'alçada de la columna, h = 1 m!). Atenció a les unitats de força (Newtons)!',
        options: ['9.800 N', '9,8 kg', '980 Pa', '98.000 N'],
        correctIndex: 0,
        solutionSteps: [
          '1. Per Stevin: P = ρ · g · h = 1.000 kg/m³ · 9,8 m/s² · 1 m = 9.800 Pa = 9.800 N/m².',
          '2. Comprovació per massa: meitat de 20 m³ = 10 m³ = 10.000 kg → F = 98.000 N repartits en 10 m² = 9.800 N/m².',
          '3. La resposta correcta és 9.800 N (força en Newtons per cada m², mai en kg!).'
        ]
      },
      {
        id: 'p-t13-2',
        title: 'Continuïtat en canvi de diàmetre',
        statement: 'L\'aigua circula per una mànega de 70 mm a 2 m/s i passa a un tram de 35 mm (la meitat de diàmetre). Quina serà la nova velocitat?',
        hint: 'La secció va amb D². Si el diàmetre es divideix per 2, la secció es divideix per 4!',
        options: ['8 m/s', '4 m/s', '1 m/s', '16 m/s'],
        correctIndex: 0,
        solutionSteps: [
          '1. Nou diàmetre = D / 2 → Nova secció = S / 4.',
          '2. Com que Q = S·v és constant, la velocitat es multiplica per 4: 2 m/s × 4 = 8 m/s.'
        ]
      },
      {
        id: 'p-t13-3',
        title: 'Pressió al fons d\'un dipòsit',
        statement: 'Un dipòsit obert està ple d\'aigua fins a 15 metres de profunditat. Quina pressió manomètrica (en kPa i en bar) hi ha al fons?',
        hint: '10 m = 1 bar = 100 kPa.',
        options: ['1,5 bar (150 kPa)', '15 bar (1.500 kPa)', '0,15 bar (15 kPa)', '2,5 bar (250 kPa)'],
        correctIndex: 0,
        solutionSteps: [
          '1. P = 15 m × 0,1 bar/m = 1,5 bar.',
          '2. En kPa: 1,5 × 100 = 150 kPa.'
        ]
      },
      {
        id: 'p-t13-4',
        title: 'Treball en pendent descendent (barranc)',
        statement: 'Bombejem aigua des d\'una carretera cap a un barranc situat 40 metres per sota de la bomba. Volem 4 bar en punta i les mànegues perden 2 bar. A quina pressió posem la bomba?',
        hint: 'Com que baixes 40 m, la gravetat SUMA 4 bar! Per tant, la bomba n\'ha de fer 4 menys.',
        options: ['2 bar', '10 bar', '6 bar', '4 bar'],
        correctIndex: 0,
        solutionSteps: [
          '1. P_bomba = P_punta (4) + ΔP (2) - Desnivell (40 × 0,1 = 4).',
          '2. P_bomba = 4 + 2 - 4 = 2 bar.'
        ]
      },
      {
        id: 'p-t13-5',
        title: 'Temps per buidar una cisterna de BUP',
        statement: 'Una cisterna de 3.000 litres alimenta dues llances de 250 L/min cadascuna (sense hidrant). Quant temps trigarà a buidar-se?',
        hint: 'Suma el cabal de les dues llances i divideix els 3.000 L.',
        options: ['6 minuts', '12 minuts', '5 minuts', '8 minuts'],
        correctIndex: 0,
        solutionSteps: [
          '1. Cabal total = 250 + 250 = 500 L/min.',
          '2. Temps = 3.000 L ÷ 500 L/min = 6 minuts.'
        ]
      },
      {
        id: 'p-t13-6',
        title: 'Temps per esgotar l\'escumogen del camió (Examen 81/24)',
        statement: 'Al camió portem 200 litres d\'escumogen i dosifiquem al 2%. Si la bomba impulsa 1.000 litres/minut d\'aigua cap al dosificador, quant temps trigarem a esgotar tot l\'escumogen?',
        hint: 'Calcula el 2% de 1.000 L/min (quant escumogen gasta cada minut) i divideix 200 L per aquest valor.',
        options: ['10 minuts', '4 minuts', '5 minuts', '40 minuts'],
        correctIndex: 0,
        solutionSteps: [
          '1. Consum d\'escumogen per minut = 1.000 L/min × 2% = 20 L/min.',
          '2. Temps total = 200 L ÷ 20 L/min = 10 minuts.'
        ]
      },
      {
        id: 'p-t13-7',
        title: 'Litres d\'escuma amb coeficient d\'expansió (Examen 81/23)',
        statement: 'Volem obtenir escuma al 3% amb un coeficient d\'expansió de 10. Si gastem tota una garrafa de 6 litres d\'escumogen, quants litres d\'escuma obtindrem?',
        hint: '6 litres són el 3% de la solució espumant: divideix 6 ÷ 0,03 per tenir els litres de solució i multiplica per 10!',
        options: ['2.000 litres', '6.000 litres', '4.000 litres', '5.000 litres'],
        correctIndex: 0,
        solutionSteps: [
          '1. Volum de solució (aigua + escumogen) = 6 L ÷ 0,03 = 200 litres.',
          '2. Volum d\'escuma = 200 L × 10 (expansió) = 2.000 litres d\'escuma.'
        ]
      },
      {
        id: 'p-t13-8',
        title: 'Velocitat a partir de la pressió dinàmica',
        statement: 'La pressió dinàmica (ρ = 1.000 kg/m³) de l\'aigua dins una mànega és de 0,125 bar. A quina velocitat circula?',
        hint: 'Passa primer 0,125 bar a Pascals (1 bar = 100.000 Pa).',
        options: ['5,0 m/s', '2,5 m/s', '10,0 m/s', '25,0 m/s'],
        correctIndex: 0,
        solutionSteps: [
          '1. 0,125 bar = 12.500 Pa.',
          '2. 12.500 = ½ × 1.000 × v² = 500·v² → v² = 25 → v = 5,0 m/s.'
        ]
      },
      {
        id: 'p-t13-9',
        title: 'Pressió en bomba (llança + alçada + pèrdues)',
        statement: 'Volem alimentar una llança a 6 bar en punta situada a 15 m d\'alçada. El tendit té 100 m de mànega de Ø45 mm amb una pèrdua de càrrega d\'1,2 bar per cada 100 m. Quina pressió ha de donar la bomba?',
        hint: 'P_bomba = P_llança + P_alçada (0,1 bar/m) + P_pèrdues.',
        options: ['8,7 bar', '7,2 bar', '7,5 bar', '9,5 bar'],
        correctIndex: 0,
        solutionSteps: [
          '1. Pressió per alçada = 15 m × 0,1 bar/m = 1,5 bar.',
          '2. P_bomba = 6 + 1,5 + 1,2 = 8,7 bar.'
        ]
      },
      {
        id: 'p-t13-10',
        title: 'Pressió i força sobre una llosa',
        statement: 'Un dipòsit de 20 m³ descansa sobre una llosa plana de 10 m². Està a la meitat de capacitat, assolint 1 m d\'alçada d\'aigua. Quina força per m² exerceix la llosa?',
        hint: 'P = ρ · g · h (amb ρ = 1.000 kg/m³ i g = 9,81 m/s²).',
        options: ['9,81 kN/m² (≈ 10 kN/m²)', '4,91 kN/m²', '19,62 kN/m²', '98,1 kN/m²'],
        correctIndex: 0,
        solutionSteps: [
          '1. Meitat de capacitat = 10 m³ sobre 10 m² → h = 1 m.',
          '2. P = 1.000 × 9,81 × 1 = 9.810 N/m² = 9,81 kN/m².'
        ]
      },
      {
        id: 'p-t13-11',
        title: 'Volum d\'aigua retingut en un tendit (Ø70 i Ø45)',
        statement: 'Despleguem un tendit amb 2 trams de 20 m de mànega Ø70 mm (3,85 L/m) i 3 trams de 20 m de Ø45 mm (1,59 L/m). Quants litres d\'aigua hi caben aproximadament dins tot el tendit?',
        hint: 'Cada tram de 20 m de Ø70 porta ~77 L i cada tram de 20 m de Ø45 porta ~31,8 L.',
        options: ['~249 L', '~154 L', '~320 L', '~110 L'],
        correctIndex: 0,
        solutionSteps: [
          '1. Ø70 mm: 2 × 20 m × 3,85 L/m = 154 L.',
          '2. Ø45 mm: 3 × 20 m × 1,59 L/m = 95,4 L.',
          '3. Total ≈ 154 + 95,4 ≈ 249,4 L.'
        ]
      },
      {
        id: 'p-t13-12',
        title: 'Capacitat d\'aigua en mànegues de Ø25 mm i Ø40 mm',
        statement: 'Quina quantitat aproximada d\'aigua contenen 2 trams de 20 m de mànega Ø25 mm i 2 trams de 20 m de mànega Ø40 mm plens?',
        hint: 'En 20 m: Ø25 mm ≈ 9,8 L (~10 L) i Ø40 mm ≈ 25,1 L (π·r²·L).',
        options: ['~70 L', '~40 L', '~100 L', '~25 L'],
        correctIndex: 0,
        solutionSteps: [
          '1. Ø25 mm: 40 m × 0,49 L/m = 19,6 L (≈ 20 L).',
          '2. Ø40 mm: 40 m × 1,26 L/m = 50,3 L (≈ 50 L).',
          '3. Total ≈ 20 + 50 = 70 L.'
        ]
      },
      {
        id: 'p-t13-bernoulli',
        title: 'Continuïtat + Bernoulli en estrenyiment (Simulacre Òptim D\'26)',
        statement: 'Per una conducció horitzontal circula aigua a 2 m/s i 4 bar. El diàmetre es redueix de 50 mm a 25 mm (sense pèrdues). Quina velocitat i pressió tindrà al tram estret?',
        hint: 'D ÷ 2 → A ÷ 4 → v × 4. Per Bernoulli, ↑v SEMPRE RESTA pressió estàtica!',
        options: ['8 m/s i 3,7 bar', '8 m/s i 4,3 bar', '1,5 m/s i 3,7 bar', '4 m/s i 3,9 bar'],
        correctIndex: 0,
        solutionSteps: [
          '1. Continuïtat: el diàmetre baixa a la meitat (÷2), l’àrea baixa ÷4 i la velocitat puja ×4 → v₂ = 2 × 4 = 8 m/s.',
          '2. Bernoulli (horitzontal): ΔP = ½·ρ·(v₂² − v₁²) = 500 × (64 − 4) = 30.000 Pa = 0,3 bar.',
          '3. Signe: com que la velocitat puja, la pressió BAIXA → P₂ = 4 − 0,3 = 3,7 bar (mai sumar!).'
        ]
      }
    ]
  },
  {
    id: 'calc-tema-19',
    topicNumber: 19,
    shortTitle: 'T19 · Conducció i Pendents',
    title: 'Tema 19 · Conducció d\'Emergència, Pendents i Distàncies',
    subtitle: 'Distància de reacció i detenció, pendents en % i força en corbes',
    color: 'rose',
    formulas: [
      {
        name: 'Distància de Reacció (Regla Pràctica)',
        formula: 'd_reacció (m) ≈ (v_km/h ÷ 10) × 3  (per t_reacció ≈ 1,08 s ≈ 1 s)',
        units: 'A 100 km/h recorres ~28–30 metres abans fins i tot de tocar el fre!',
        when: 'Estimar distàncies de seguretat en carretera i codis de circulació.'
      },
      {
        name: 'Pendent en Percentatge (%)',
        formula: 'Pendent (%) = (Desnivell vertical ÷ Distància horitzontal) × 100',
        units: 'Un pendent del 100% equival a 45° (NO a 90°!)',
        when: 'Pistes forestals, rampes d\'accés a garatges i estabilitat de camions.'
      },
      {
        name: 'Força Centrífuga en Corba',
        formula: 'Fc = (m · v²) / R',
        units: 'Augmenta amb el quadrat de la velocitat i inversament amb el radi R',
        when: 'Risc de bolcada d\'autobombes amb cisterna parcialment plena (efecte onada).'
      }
    ],
    mentalTips: [
      {
        title: 'Regla dels 3 dits per a Distància de Reacció i Frenada',
        tip: 'Agafa els km/h i treu el zero: a 80 km/h és "8". Multiplica per 3 → 24 m de reacció (temps ≈ 1 s). Si vols la distància d\'aturada total en asfalt sec aproximada: multiplica el número per si mateix (8 × 8 = 64 m aproximats)!',
        example: 'A 90 km/h: reacció = 9 × 3 = 27 m (exacte: 25 m/s × 1 s = 25 m). Aturada ≈ 9 × 9 = 81 m.'
      },
      {
        title: 'Pendent del 12%: 12 metres per cada 100 metres',
        tip: 'No confonguis % amb graus! 100% són 45°. En un pendent del 15%, si avances 200 m en horitzontal, puges 15 × 2 = 30 m en vertical.',
        example: 'Rampa de 50 m amb pendent del 10%: puja 5 metres.'
      }
    ],
    problems: [
      {
        id: 'p-t19-1',
        title: 'Distància recorreguda durant la reacció',
        statement: 'Un camió de bombers circula a 90 km/h i el conductor té un temps de reacció d\'1 segon davant d\'un obstacle. Quants metres recorre abans de començar a frenar?',
        hint: '90 km/h ÷ 3,6 = m/s.',
        options: ['25 metres', '9 metres', '90 metres', '15 metres'],
        correctIndex: 0,
        solutionSteps: [
          '1. 90 km/h ÷ 3,6 = 25 m/s.',
          '2. En 1 segon de reacció: 25 m/s × 1 s = 25 metres.'
        ]
      },
      {
        id: 'p-t19-2',
        title: 'Pendent d\'una pista forestal',
        statement: 'Un camí forestal puja 36 metres de desnivell vertical al llarg d\'una distància horitzontal de 300 metres. Quin és el pendent en percentatge?',
        hint: '(36 ÷ 300) × 100 = 36 ÷ 3.',
        options: ['12 %', '8,3 %', '18 %', '36 %'],
        correctIndex: 0,
        solutionSteps: [
          '1. Pendent = (36 ÷ 300) × 100 = 36 ÷ 3 = 12 %.'
        ]
      },
      {
        id: 'p-t19-3',
        title: 'Efecte de la velocitat en una rotonda/corba',
        statement: 'Si un vehicle cisterna agafa una corba de radi R a 60 km/h en lloc de 30 km/h, com canvia la força centrífuga que l\'empeny cap enfora?',
        hint: 'Fc = m·v² / R. La velocitat s\'ha doblat!',
        options: [
          'Es multiplica per 4',
          'Es multiplica per 2',
          'Es multiplica per 3',
          'Es manté igual perquè la massa no canvia'
        ],
        correctIndex: 0,
        solutionSteps: [
          '1. 60 km/h és el doble de 30 km/h (×2).',
          '2. Com que Fc depèn de v², 2² = 4 vegades més força centrífuga.'
        ]
      },
      {
        id: 'p-t19-4',
        title: 'Distància total de detenció (reacció + frenada)',
        statement: 'Un camió circula a 72 km/h. Amb un temps de reacció d\'1 segon i una desacceleració de frenada de 5 m/s², quina és la distància total de detenció?',
        hint: 'd_total = d_reacció (v·t) + d_frenada (v² / 2a).',
        options: ['60 m', '40 m', '50 m', '80 m'],
        correctIndex: 0,
        solutionSteps: [
          '1. d_reacció = 20 m/s × 1 s = 20 m.',
          '2. d_frenada = 20² ÷ (2 × 5) = 400 ÷ 10 = 40 m.',
          '3. Total = 20 + 40 = 60 m.'
        ]
      },
      {
        id: 'p-t19-5',
        title: 'Càlcul de desnivell en pista forestal',
        statement: 'Una pista forestal puja amb un pendent constant del 12% durant 500 m de distància horitzontal. Quants metres de desnivell vertical s\'han pujat?',
        hint: 'Desnivell = distància horitzontal × (% ÷ 100).',
        options: ['60 m', '12 m', '41,6 m', '120 m'],
        correctIndex: 0,
        solutionSteps: [
          '1. 12% significa 12 m cada 100 m.',
          '2. En 500 m: 500 × 0,12 = 60 m de desnivell.'
        ]
      },
      {
        id: 'p-t19-6',
        title: 'Autonomia de combustible en ruta',
        statement: 'Una autobomba té un dipòsit de 240 L i consumeix 30 L/100 km. Si fa una ruta d\'anada de 150 km i tornada de 150 km sortint plena, quants litres li quedaran al dipòsit en tornar?',
        hint: 'Calcula el recorregut total (300 km) i resta el consum a 240 L.',
        options: ['150 L', '90 L', '195 L', '120 L'],
        correctIndex: 0,
        solutionSteps: [
          '1. Distància total = 150 + 150 = 300 km.',
          '2. Consum = 3 × 30 L = 90 L.',
          '3. Resten al dipòsit: 240 - 90 = 150 L.'
        ]
      }
    ]
  }
];

export const CALCULATION_SECTIONS = BASE_CALCULATION_SECTIONS.map((sec) => ({
  ...sec,
  problems: [...sec.problems, ...(CALCULATION_EXTRA_200[sec.id] || [])]
}));
