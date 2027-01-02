// Les 10 preguntes reals fallades al Simulacre MODEL D'26 (24/10/26) d'Òptim,
// fet en paper el 02/01/2027 (60 encerts / 10 errors / 0 blanc = 8,21 / 10 amb -0,25).

export const QUESTIONS_OPTIM_D26_PAPER = [
  {
    id: 'optim-d26-q1',
    topic: 23,
    difficulty: 'Difícil',
    question:
      "En un establiment industrial subjecte al RSCIEI s'instal·la una columna seca ascendent de 32 m d'alçada. Quina de les configuracions següents compleix els requisits establerts per a aquesta instal·lació?",
    options: [
      "Boques de sortida a totes les plantes, situades a 90 cm del terra, vàlvules de seccionament cada 4 plantes i prova d'estanqueïtat durant 2 hores a una pressió mínima de 2.450 kPa.",
      "Boques de sortida a totes les plantes, situades a 90 cm del terra, vàlvules de seccionament cada 2 plantes i prova d'estanqueïtat durant 2 hores a una pressió mínima de 2.450 kPa.",
      "Boques de sortida a les plantes parelles fins a la vuitena i a totes les plantes superiors, situades a 90 cm del terra, vàlvules de seccionament cada 4 plantes i prova d'estanqueïtat durant 2 hores a 2.450 kPa.",
      "Boques de sortida a totes les plantes, situades a 90 cm del terra, vàlvules de seccionament cada 4 plantes i prova d'estanqueïtat durant 2 hores a una pressió mínima de 1.470 kPa."
    ],
    correctIndex: 0,
    explanation:
      "Trampa del simulacre (vas marcar parelles fins a la 8a): en establiments industrials (RSCIEI) i en columnes seques descendents hi ha boques de sortida a TOTES les plantes (les parelles fins a la 8a només són en ascendents CTE no industrials). Vàlvules de seccionament cada 4 plantes i, com que supera 30 m (32 m), prova d'estanqueïtat de 2 h a 2.450 kPa (fins a 30 m = 1.470 kPa)."
  },
  {
    id: 'optim-d26-q7',
    topic: 9,
    difficulty: 'Difícil',
    question:
      "En un sistema mecànic format per diverses etapes successives de transmissió d'energia, com s'obté el rendiment global a partir dels rendiments parcials?",
    options: [
      "Sumant tots els rendiments parcials expressats en forma decimal.",
      "Dividint el rendiment més elevat entre el més baix del sistema.",
      "Calculant la mitjana aritmètica dels rendiments parcials del sistema.",
      "Multiplicant tots els rendiments parcials expressats en forma decimal."
    ],
    correctIndex: 3,
    explanation:
      "Trampa del simulacre (vas marcar sumar): el rendiment global de diversos sistemes en sèrie s'obté MULTIPLICANT tots els rendiments parcials en forma decimal (η_total = η₁ · η₂ · …). Per exemple, 0,80 × 0,90 = 0,72 (72%), mai sumant!"
  },
  {
    id: 'optim-d26-q10',
    topic: 8,
    difficulty: 'Difícil',
    question:
      "En els focs de classe F, associats a olis i greixos d'origen animal o vegetal utilitzats en aparells de cuina, s'empren agents extintors que actuen mitjançant el procés de saponificació. En què consisteix aquest procés?",
    options: [
      "En transformar el greix en sabó, generant un producte que no crema i dificultant la continuïtat de la combustió.",
      "En descompondre el greix en vapors no inflamables que desplacen l'oxigen de la superfície del combustible.",
      "En transformar el greix en una emulsió aquosa que redueix progressivament la temperatura del combustible.",
      "En solidificar el greix mitjançant una reacció química que impedeix que continuï alliberant vapors combustibles."
    ],
    correctIndex: 0,
    explanation:
      "Trampa del simulacre (vas marcar solidificar): saponificació ve de «sapo» = SABÓ. L'agent extintor reacciona amb l'oli/greix calent i el transforma en una capa de sabó no combustible que dificulta la continuïtat de la combustió."
  },
  {
    id: 'optim-d26-q13',
    topic: 24,
    difficulty: 'Difícil',
    question:
      "En una intervenció d'extinció d'un incendi estructural, l'aplicació d'un cabal d'aigua excessiu pot provocar un fenomen conegut com a efecte pistó. En què consisteix aquest fenomen?",
    options: [
      "En el desplaçament dels fums cap a altres zones a causa de la saturació de l'espai.",
      "En l'acumulació de vapor d'aigua que impedeix la refrigeració dels gasos calents.",
      "En l'augment sobtat de la pressió de l'aigua que provoca el retrocés de la llança.",
      "En la concentració dels fums a la zona del focus a causa de l'aplicació d'aigua."
    ],
    correctIndex: 0,
    explanation:
      "Trampa del simulacre (vas marcar concentració al focus): l'efecte pistó es produeix quan un cabal d'aigua excessiu satura l'espai i EMPENY / DESPLAÇA els fums cap a altres zones (com un pistó dins un cilindre)."
  },
  {
    id: 'optim-d26-q28',
    topic: 10,
    difficulty: 'Difícil',
    question:
      "Un mol d'un gas ideal es troba inicialment a 0 °C i 1 atm. Sense variar-ne la temperatura, el gas es comprimeix fins que la pressió arriba a 4 atm. Quin volum ocuparà finalment?",
    options: ['5,6', '11,2', '89,6', '22,4'],
    correctIndex: 0,
    explanation:
      "Trampa de signe invertit (vas fer 22,4 × 4 = 89,6): a temperatura constant (Boyle-Mariotte), P₁ · V₁ = P₂ · V₂. Si la pressió puja ×4 (d'1 a 4 atm), el volum es DIVIDEIX ÷4: V₂ = 22,4 L ÷ 4 = 5,6 L."
  },
  {
    id: 'optim-d26-q42',
    topic: 22,
    difficulty: 'Difícil',
    question:
      "Quina diferència estableix el SISCOM entre els principis de cadena de comandament i línia de comandament?",
    options: [
      "La cadena ordena jeràrquicament l'autoritat i la línia estableix la dependència de cada unitat respecte d'un únic superior.",
      "La cadena estableix la dependència de cada unitat respecte d'un únic superior i la línia ordena jeràrquicament l'autoritat.",
      "La cadena regula les comunicacions entre unitats i la línia determina el nombre màxim de subordinats.",
      "La cadena determina els objectius operatius i la línia estableix les prioritats estratègiques."
    ],
    correctIndex: 0,
    explanation:
      "Trampa de parell invertit a T22 SISCOM (vas marcar-les al revés): CADENA = ordena jeràrquicament l'autoritat (esglaons). LÍNIA = dependència de cada unitat respecte d'un únic superior (no es pot tenir dos caps)."
  },
  {
    id: 'optim-d26-q53',
    topic: 13,
    difficulty: 'Difícil',
    question:
      "Per una conducció horitzontal circula aigua a 2 m/s i 4 bar de pressió. En un punt de la instal·lació, el diàmetre interior de la conducció es redueix de 50 mm a 25 mm. Negligint les pèrdues de càrrega, quina velocitat i pressió correspondran al tram de menor diàmetre?",
    options: [
      '1,5 m/s i 3,7 bar.',
      '8 m/s i 3,7 bar.',
      '8 m/s i 4,3 bar.',
      '1,5 m/s i 4,3 bar.'
    ],
    correctIndex: 1,
    explanation:
      "Trampa de signe a Bernoulli (vas clavar v₂ = 8 m/s però vas sumar +0,3 bar): D ÷ 2 ⇒ Àrea ÷ 4 ⇒ v₂ = 2 × 4 = 8 m/s. Per Bernoulli, en augmentar la velocitat la pressió estàtica SEMPRE BAIXA: ΔP = ½ · 1.000 · (8² − 2²) = 500 · 60 = 30.000 Pa = 0,3 bar ⇒ P₂ = 4 − 0,3 = 3,7 bar."
  },
  {
    id: 'optim-d26-q64',
    topic: 22,
    difficulty: 'Difícil',
    question:
      "Què estableix el concepte «+1/-1» aplicat a la cadena i la línia de comandament del SISCOM?",
    options: [
      "Que cada comandament disposa d'un relleu del nivell superior i designa un responsable entre els seus subordinats.",
      "Que cada comandament supervisa els seus subordinats directes i cada unitat respon davant d'un únic superior jeràrquic.",
      "Que cada unitat informa un comandament superior i un altre del mateix nivell dins de l'estructura jeràrquica.",
      "Que cada comandament assumeix una funció del nivell superior i en delega una altra al nivell immediatament inferior."
    ],
    correctIndex: 1,
    explanation:
      "2n error a T22 SISCOM: el concepte «+1/-1» significa que cada comandament supervisa els seus subordinats directes (−1) i cada unitat respon únicament davant d'un sol superior jeràrquic (+1)."
  },
  {
    id: 'optim-d26-q65',
    topic: 31,
    difficulty: 'Difícil',
    question:
      "Un grup d'excursionistes ha de sortir d'una zona de muntanya davant l'arribada d'una tempesta. Tots poden caminar i una dotació de Bombers els acompanya fins a un indret segur, donant suport puntual als qui tenen més dificultats, sense utilitzar lliteres ni vehicles. Segons el recurs físic emprat, a quin tipus d'evacuació correspon aquesta actuació?",
    options: [
      "Evacuació autònoma o assistida.",
      "Evacuació combinada.",
      "Evacuació amb transport manual.",
      "Evacuació amb mitjans terrestres."
    ],
    correctIndex: 0,
    explanation:
      "Trampa del simulacre (vas marcar transport manual): si poden caminar i només reben acompanyament/suport puntual sense lliteres ni vehicles, és evacuació AUTÒNOMA o ASSISTIDA. El transport manual implica carregar la víctima (llitera o a coll)."
  },
  {
    id: 'optim-d26-q67',
    topic: 6,
    difficulty: 'Difícil',
    question:
      "D'acord amb la Llei 5/1994, de 4 de maig, de regulació dels serveis de prevenció i extinció d'incendis i de salvaments de Catalunya, a partir de quin nombre d'habitants és obligatori que un municipi disposi d'un servei de prevenció i extinció d'incendis i de salvaments?",
    options: [
      'Més de 20.000 habitants.',
      'A partir de 50.000 habitants.',
      'Més de 50.000 habitants.',
      'A partir de 20.000 habitants.'
    ],
    correctIndex: 0,
    explanation:
      "Trampa literal clàssica de llei (vas marcar «a partir de 20.000»): la Llei 5/1994 diu literalment «MÉS de 20.000 habitants» (> 20.000, estrictament superior), NO «a partir de 20.000» (≥ 20.000)."
  }
];

export const OPTIM_D26_PAPER_MISTAKES = Object.fromEntries(
  QUESTIONS_OPTIM_D26_PAPER.map((q) => [
    q.id,
    {
      id: q.id,
      topicId: `tema-${q.topic}`,
      topicNumber: q.topic,
      pageNumber: null,
      sectionTitle: "Simulacre Òptim D'26 (02/01)",
      question: q.question,
      correctAnswer: q.options[q.correctIndex] || '',
      explanation: q.explanation,
      count: 1,
      reviewStage: 0,
      streak: 0,
      lastFailedAt: '2027-01-02',
      lastReviewedAt: '2027-01-02',
      nextReviewAt: '2027-01-02'
    }
  ])
);

export const OPTIM_D26_WEAK_SUBTOPICS = [
  {
    id: 'seed-optim-d26-t22',
    topicId: 'tema-22',
    topicNumber: 22,
    subtopic: 'SISCOM: Cadena vs Línia de comandament i regla +1/-1 (2 errors)',
    createdAt: '2027-01-02'
  },
  {
    id: 'seed-optim-d26-t13',
    topicId: 'tema-13',
    topicNumber: 13,
    subtopic: 'Bernoulli/Venturi: ↑v sempre RESTA pressió estàtica (4 − 0,3 = 3,7 bar)',
    createdAt: '2027-01-02'
  },
  {
    id: 'seed-optim-d26-t10',
    topicId: 'tema-10',
    topicNumber: 10,
    subtopic: 'Boyle-Mariotte (T=cte): ↑P sempre DIVIDEIX volum (22,4 ÷ 4 = 5,6 L)',
    createdAt: '2027-01-02'
  },
  {
    id: 'seed-optim-d26-t9',
    topicId: 'tema-9',
    topicNumber: 9,
    subtopic: 'Rendiment global en sèrie: MULTIPLICAR decimals (η₁·η₂), mai sumar',
    createdAt: '2027-01-02'
  },
  {
    id: 'seed-optim-d26-t23-t6',
    topicId: 'tema-23',
    topicNumber: 23,
    subtopic: 'Columna seca RSCIEI (totes plantes + 2.450 kPa >30 m) i Llei 5/94 (>20.000 hab.)',
    createdAt: '2027-01-02'
  }
];
