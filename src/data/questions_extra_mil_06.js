export const QUESTIONS_EXTRA_MIL_06 = [
  {
    "id": "ex-m06-1",
    "topic": 17,
    "difficulty": "Fàcil",
    "question": "Quina relació física hi ha entre la freqüència (f) i la longitud d'ona (λ) d'una ona electromagnètica que es propaga al buit o a l'aire?",
    "options": [
      "Són inversament proporcionals: a major freqüència, menor longitud d'ona",
      "Són directament proporcionals: a major freqüència, major longitud d'ona",
      "La longitud d'ona és constant i només varia l'amplitud segons la freqüència",
      "Són independents entre si, ja que la velocitat de propagació varia linealment amb f"
    ],
    "correctIndex": 0,
    "explanation": "Com que c = λ · f (on c ≈ 300.000 km/s), la freqüència i la longitud d'ona són inversament proporcionals: com més alta és la freqüència, més curta és la longitud d'ona."
  },
  {
    "id": "ex-m06-2",
    "topic": 17,
    "difficulty": "Mitjà",
    "question": "Com es comporta una emissió en banda VHF (30–300 MHz) respecte a una en banda UHF (300–3.000 MHz) en un escenari d'intervenció?",
    "options": [
      "VHF ofereix més capacitat de penetració en soterranis i edificis de formigó que UHF",
      "VHF presenta millor propagació i difracció en entorns oberts o forestals, mentre que UHF penetra millor per obertures en espais urbans i edificis",
      "UHF té una longitud d'ona més llarga que VHF i per això voreja millor les muntanyes",
      "Ambdues bandes tenen exactament el mateix comportament perquè són ones de ràdio digitals"
    ],
    "correctIndex": 1,
    "explanation": "Les ones VHF (longitud d'ona més llarga) es difracten millor sobre obstacles naturals com turons i boscos. Les ones UHF (longitud d'ona més curta) penetren millor per escletxes, finestres i estructures urbanes."
  },
  {
    "id": "ex-m06-3",
    "topic": 17,
    "difficulty": "Mitjà",
    "question": "Quin estàndard tecnològic utilitza la xarxa RESCAT de la Generalitat de Catalunya i en quina banda de freqüències opera habitualment?",
    "options": [
      "Estàndard DMR en banda VHF (136–174 MHz)",
      "Estàndard analògic FM en banda UHF (446 MHz)",
      "Estàndard digital TETRA en banda UHF (380–400 MHz)",
      "Estàndard LTE/5G en banda de 700 MHz exclusivament"
    ],
    "correctIndex": 2,
    "explanation": "La xarxa RESCAT (Radiocomunicacions d'Emergències i Seguretat de Catalunya) es basa en l'estàndard digital TETRA, que opera en la banda UHF reservada per a serveis d'emergència (380–400 MHz)."
  },
  {
    "id": "ex-m06-4",
    "topic": 17,
    "difficulty": "Difícil",
    "question": "En la tecnologia TETRA de la xarxa RESCAT, com s'organitza l'accés al medi mitjançant TDMA dins d'una portadora de 25 kHz?",
    "options": [
      "Divideix la portadora en 8 ranures temporals exclusives per a dades SDS",
      "Cada portadora de 25 kHz només admet 1 canal de veu simultani en mode símplex",
      "Utilitza 2 subportadores FDMA de 12,5 kHz sense multiplexació temporal",
      "Cada portadora de 25 kHz es divideix en 4 ranures temporals (time slots) independents"
    ],
    "correctIndex": 3,
    "explanation": "TETRA empra TDMA (Accés Múltiple per Divisió en el Temps) amb 4 ranures temporals (time slots) per cada portadora de 25 kHz, permetent fins a 4 comunicacions simultànies (veu o dades)."
  },
  {
    "id": "ex-m06-5",
    "topic": 17,
    "difficulty": "Fàcil",
    "question": "Quina és la diferència fonamental entre treballar en mode TMO i en mode DMO amb un terminal RESCAT?",
    "options": [
      "TMO utilitza la infraestructura d'antenes (TBS) de la xarxa RESCAT, mentre que DMO comunica terminals directament entre si sense passar per la xarxa",
      "TMO és només per a dades i DMO només per a veu",
      "DMO té abast a tot Catalunya gràcies als repetidors de muntanya, i TMO només arriba a 500 metres",
      "TMO requereix polsar dues vegades el PTT i DMO és de transmissió contínua"
    ],
    "correctIndex": 0,
    "explanation": "En TMO (Trunked Mode Operation) el terminal es connecta a les estacions base (TBS) de la xarxa RESCAT. En DMO (Direct Mode Operation) els terminals parlen directament entre ells sense cobertura de xarxa."
  },
  {
    "id": "ex-m06-6",
    "topic": 17,
    "difficulty": "Mitjà",
    "question": "Si un equip de bombers treballa en mode DMO a l'interior d'un soterrani sense cobertura RESCAT i necessita comunicar-se amb la Sala de Control (que opera en TMO), quina funció ha d'activar l'emissora del vehicle estacionat a l'exterior?",
    "options": [
      "Mode Repetidor DMO",
      "Mode Gateway (passarel·la)",
      "Mode Escàner dual",
      "Mode Trucada privada"
    ],
    "correctIndex": 1,
    "explanation": "La funció Gateway (passarel·la) d'una emissora mòbil de vehicle fa de pont bidireccional entre un grup DMO (sense cobertura) i la xarxa TMO (amb cobertura), permetent enllaçar amb Control."
  },
  {
    "id": "ex-m06-7",
    "topic": 17,
    "difficulty": "Mitjà",
    "question": "Per a què serveix específicament la funció de Repetidor DMO en una emissora portàtil o mòbil?",
    "options": [
      "Per connectar un grup DMO amb la Sala de Control en TMO",
      "Per enviar missatges de text SDS a més de 500 caràcters",
      "Per ampliar la distància d'abast entre terminals que operen tots en mode DMO quan hi ha obstacles o molta distància",
      "Per desxifrar les comunicacions d'altres cossos policials"
    ],
    "correctIndex": 2,
    "explanation": "El Repetidor DMO només reemet senyals dins del mateix mode directe (DMO ↔ DMO) per superar zones d'ombra o ampliar l'abast entre terminals, sense connectar amb la xarxa TMO."
  },
  {
    "id": "ex-m06-8",
    "topic": 17,
    "difficulty": "Fàcil",
    "question": "Quina és la fórmula correcta de disciplina de ràdio per iniciar una comunicació per veu entre una dotació i la Sala de Control?",
    "options": [
      "«Aquí [Emissor], respon [Receptor]»",
      "«Atenció xarxa, parla [Emissor]»",
      "«[Emissor] cap a [Receptor], canvi»",
      "«[Receptor] de [Emissor]» (per exemple: «Control Girona de 10.40»)"
    ],
    "correctIndex": 3,
    "explanation": "La regla general de disciplina de ràdio indica anomenar primer el receptor i després l'emissor: «[Receptor] de [Emissor]» (o «[Receptor] per [Emissor]»), per exemple «Control Girona de 10.40»."
  },
  {
    "id": "ex-m06-9",
    "topic": 17,
    "difficulty": "Fàcil",
    "question": "Abans de prémer el botó PTT (Push-To-Talk) per transmetre un missatge per ràdio, què cal fer sempre segons la disciplina de ràdio?",
    "options": [
      "Escuchar/comprovar que el canal està lliure per no trepitjar una transmissió en curs",
      "Prémer el PTT 3 segons en silenci per escalfar l'antena",
      "Canviar de canal TMO a DMO automàticament",
      "Enviar prèviament un missatge SDS de cortesia"
    ],
    "correctIndex": 0,
    "explanation": "Cal escoltar sempre el canal abans d'emetre per assegurar-se que no hi ha cap altra comunicació en curs i evitar interferir o trepitjar missatges."
  },
  {
    "id": "ex-m06-10",
    "topic": 17,
    "difficulty": "Mitjà",
    "question": "Quin temps aproximat s'ha d'esperar després de prémer el PTT abans de començar a parlar en un terminal digital TETRA?",
    "options": [
      "5 segons exactes",
      "Entre 0,5 i 1 segon (esperar el to de permís per parlar)",
      "No cal esperar res, s'ha de parlar abans de prémer el PTT",
      "10 segons mentre la xarxa reassigna les 4 ranures"
    ],
    "correctIndex": 1,
    "explanation": "En sistemes trunking digitals com TETRA, en prémer el PTT la xarxa necessita una fracció de segon (aprox. 0,5–1 s) per assignar el canal i emetre el to de confirmació; si es parla abans, es talla l'inici del missatge."
  },
  {
    "id": "ex-m06-11",
    "topic": 17,
    "difficulty": "Mitjà",
    "question": "Dins dels codis ZULU oficials de l'Annex 2 del MAN.COMU.000, què indica la locució «ZULU PAPA»?",
    "options": [
      "Presència de serveis sanitaris (SEM)",
      "Persona precipitada o atrapada en alçada",
      "Presència de serveis policials",
      "Perill químic o matèria perillosa"
    ],
    "correctIndex": 2,
    "explanation": "Segons l'Annex 2 de MAN.COMU.000, ZULU PAPA identifica els serveis policials (Mossos d'Esquadra, Policia Local, etc.)."
  },
  {
    "id": "ex-m06-12",
    "topic": 17,
    "difficulty": "Mitjà",
    "question": "En una intervenció, una dotació informa per ràdio: «Control, demanem presència ZULU MIKE». Què està sol·licitant?",
    "options": [
      "Suport de helicòpter bombarder",
      "Presència del Cap de Guàrdia territorial",
      "Un vehicle nodrissa de gran capacitat",
      "Presència de serveis sanitaris (ambulància / SEM)"
    ],
    "correctIndex": 3,
    "explanation": "ZULU MIKE identifica els serveis sanitaris (SEM / ambulàncies)."
  },
  {
    "id": "ex-m06-13",
    "topic": 17,
    "difficulty": "Difícil",
    "question": "Quina diferència hi ha entre «ZULU 5» i «ZULU 55» segons els codis ZULU oficials de l'Annex 2 de Bombers?",
    "options": [
      "ZULU 5 identifica un ferit greu (víctima civil) i ZULU 55 identifica un bomber ferit greu",
      "ZULU 5 significa ferit lleu i ZULU 55 significa persona il·lesa",
      "ZULU 5 indica retorn disponible al parc i ZULU 55 indica sortida urgent",
      "ZULU 5 identifica una víctima èxitus i ZULU 55 dues víctimes èxitus"
    ],
    "correctIndex": 0,
    "explanation": "En els codis ZULU de l'Annex 2, ZULU 5 designa una persona ferida greu, mentre que ZULU 55 alerta específicament d'un bomber ferit greu (requereix silenci ràdio i prioritat màxima)."
  },
  {
    "id": "ex-m06-14",
    "topic": 17,
    "difficulty": "Mitjà",
    "question": "Quin codi ZULU s'utilitza en les comunicacions de Bombers per informar que una víctima ha mort (èxitus) sense donar detalls explícits en obert?",
    "options": [
      "ZULU ALFA",
      "ZULU 6",
      "ZULU DELTA",
      "ZULU 9"
    ],
    "correctIndex": 1,
    "explanation": "Segons l'Annex 2 de MAN.COMU.000, ZULU 6 identifica una persona èxitus (morta)."
  },
  {
    "id": "ex-m06-15",
    "topic": 17,
    "difficulty": "Difícil",
    "question": "Com es distingeix una situació delictiva d'un intent d'autòlisi en els codis ZULU de l'Annex 2?",
    "options": [
      "ZULU PAPA és situació delictiva i ZULU 6 és intent d'autòlisi",
      "ZULU ALFA és situació delictiva i ZULU DELTA és intent d'autòlisi",
      "ZULU DELTA és situació delictiva i ZULU ALFA és intent d'autòlisi",
      "ZULU MIKE és situació delictiva i ZULU 55 és intent d'autòlisi"
    ],
    "correctIndex": 2,
    "explanation": "ZULU DELTA identifica una situació delictiva (sovint s'acompanya de petició de ZULU PAPA), mentre que ZULU ALFA identifica un intent d'autòlisi (suïcidi)."
  },
  {
    "id": "ex-m06-16",
    "topic": 17,
    "difficulty": "Mitjà",
    "question": "En els estats codificats d'un vehicle (missatges SDS d'estat), quin codi ZULU envia la dotació quan vol demanar prioritàriament parlar per veu amb la Sala de Control per una urgència ràdio?",
    "options": [
      "Z-0",
      "Z-4",
      "Z-7",
      "Z-9"
    ],
    "correctIndex": 3,
    "explanation": "El codi d'estat Z-9 correspon a la petició prioritària de veu / urgència ràdio amb la Sala de Control."
  },
  {
    "id": "ex-m06-17",
    "topic": 17,
    "difficulty": "Fàcil",
    "question": "Quina és la seqüència cronològica habitual dels codis d'estat ZULU d'una dotació des que rep l'avís fins que torna a estar operativa al parc?",
    "options": [
      "Z-0 (Rebut) → Z-2 (Sortida) → Z-4 (En lloc) → Z-5/Z-6 (Retorn) → Z-7 (Al parc)",
      "Z-2 → Z-0 → Z-4 → Z-7 → Z-5",
      "Z-1 → Z-3 → Z-5 → Z-7 → Z-9",
      "Z-4 → Z-2 → Z-0 → Z-6 → Z-7"
    ],
    "correctIndex": 0,
    "explanation": "La seqüència estàndard d'un servei és: Z-0 (avís rebut), Z-2 (sortida cap al servei), Z-4 (en lloc), Z-5 (retorn disponible) o Z-6 (retorn no disponible), i Z-7 (al parc)."
  },
  {
    "id": "ex-m06-18",
    "topic": 17,
    "difficulty": "Mitjà",
    "question": "Quina diferència hi ha entre enviar l'estat Z-5 i l'estat Z-6 en finalitzar una intervenció i emprendre el retorn?",
    "options": [
      "Z-5 indica que hi ha un ferit lleu a bord i Z-6 que no n'hi ha cap",
      "Z-5 indica retorn al parc amb el vehicle DISPONIBLE per a un nou servei, i Z-6 indica retorn NO DISPONIBLE",
      "Z-6 indica retorn disponible i Z-5 indica avaria mecànica greu",
      "No hi ha diferència operativa; Z-5 s'usa de dia i Z-6 de nit"
    ],
    "correctIndex": 1,
    "explanation": "Tant Z-5 com Z-6 indiquen retorn cap al parc, però Z-5 comunica que la dotació és disponible per atendre un altre servei en ruta, mentre que Z-6 indica que no està disponible (per exemple, sense aigua o amb ERA descarregats)."
  },
  {
    "id": "ex-m06-19",
    "topic": 17,
    "difficulty": "Fàcil",
    "question": "Si hem de lletrejar la matrícula «7429 KQX» per ràdio fent servir l'alfabet fonètic internacional ICAO, quina seria la seqüència correcta per a les lletres?",
    "options": [
      "Kappa - Quebec - X-ray",
      "Kilo - Queen - Xilòfon",
      "Kilo - Quebec - X-ray",
      "Kilo - Qatar - X-ray"
    ],
    "correctIndex": 2,
    "explanation": "A l'alfabet fonètic internacional ICAO/OTAN: K = Kilo, Q = Quebec, X = X-ray."
  },
  {
    "id": "ex-m06-20",
    "topic": 17,
    "difficulty": "Mitjà",
    "question": "Quina longitud màxima tenen els missatges de text curts SDS (Short Data Service) a la xarxa TETRA/RESCAT?",
    "options": [
      "64 caràcters",
      "1.024 caràcters",
      "256 caràcters",
      "120 caràcters alfanumèrics"
    ],
    "correctIndex": 3,
    "explanation": "Els missatges SDS de la xarxa RESCAT admeten un màxim de 120 caràcters alfanumèrics, consumint un ample de banda mínim."
  },
  {
    "id": "ex-m06-21",
    "topic": 17,
    "difficulty": "Mitjà",
    "question": "Quin avantatge principal aporta la modulació digital TETRA respecte als antics sistemes analògics FM?",
    "options": [
      "Permet xifratge de les comunicacions, millor aprofitament de l'espectre (TDMA), qualitat d'àudio constant dins la cobertura i transmissió simultània de dades/estat",
      "No necessita antenes repetidores en cap circumstància",
      "L'ona viatja a major velocitat que la velocitat de la llum",
      "Elimina completament l'efecte d'ombra en túnels profunds sense cobertura"
    ],
    "correctIndex": 0,
    "explanation": "TETRA aporta encriptació, eficiència espectral (4 canals per portadora de 25 kHz), àudio nítid fins al límit de cobertura i integració nativa de veu i dades (SDS, GPS, estats)."
  },
  {
    "id": "ex-m06-22",
    "topic": 17,
    "difficulty": "Fàcil",
    "question": "En la propagació d'ones electromagnètiques, què s'entén per «línia de vista» (Line of Sight) en comunicacions VHF/UHF?",
    "options": [
      "Que l'operador ha de veure físicament l'altra persona amb prismàtics",
      "Que la comunicació directa és més efectiva quan no hi ha obstacles físics (edificis, relleu) que bloquegin la trajectòria recta entre l'antena emissora i la receptora",
      "Que les ones només funcionen de dia amb bona visibilitat meteorològica",
      "Que l'antena s'ha d'orientar horitzontalment cap a terra"
    ],
    "correctIndex": 1,
    "explanation": "Les bandes VHF i UHF es propaguen principalment per ona directa (línia de vista radioelèctrica); els obstacles massius com muntanyes o estructures de formigó atenuen o bloquegen el senyal."
  },
  {
    "id": "ex-m06-23",
    "topic": 17,
    "difficulty": "Mitjà",
    "question": "Com s'ha de subjectar i utilitzar el microaltaveu o emissora portàtil per garantir una transmissió clara i entenedora?",
    "options": [
      "Enganxat directament als llavis i cridant fort",
      "Amb l'antena apuntant cap al terra per reduir interferències",
      "A uns 5–10 cm de la boca, parlant amb to normal, pausat i vocalitzant clarament, mantenint l'antena el més vertical possible",
      "Dins la butxaca del jaquetó per protegir-lo del soroll ambiental"
    ],
    "correctIndex": 2,
    "explanation": "Cal mantenir el micròfon a uns 5–10 cm de la boca (per evitar distorsió per saturació), parlar de forma clara i pausada, i mantenir l'antena en posició vertical per optimitzar la polarització."
  },
  {
    "id": "ex-m06-24",
    "topic": 17,
    "difficulty": "Difícil",
    "question": "Quin fenomen explica que una ona de ràdio pugui arribar a un receptor situat darrere d'un obstacle (com una carena) vorejant-ne la vora superior?",
    "options": [
      "Refracció ionosfèrica",
      "Polarització circular",
      "Absorció tèrmica",
      "Difracció"
    ],
    "correctIndex": 3,
    "explanation": "La difracció és la desviació que experimenten les ones en trobar un obstacle o obertura, permetent que part del senyal arribi a zones d'ombra darrere de carenes o edificis (més acusada en freqüències més baixes)."
  },
  {
    "id": "ex-m06-25",
    "topic": 17,
    "difficulty": "Mitjà",
    "question": "En una escala estàndard de qualitat de recepció d'àudio de l'1 al 5, què significa rebre un control de ràdio «5 sobre 5»?",
    "options": [
      "Senyal màxim (força excel·lent) i claredat/intel·ligibilitat perfecta",
      "Senyal amb molta interferència però intel·ligible",
      "Senyal molt dèbil i inintel·ligible",
      "Que hi ha 5 dotacions connectades al mateix grup DMO"
    ],
    "correctIndex": 0,
    "explanation": "En l'escala 1-5 de qualitat ràdio, el primer número valora la intensitat/força del senyal i el segon la claredat/intel·ligibilitat; «5 sobre 5» (o 5/5) significa recepció òptima."
  },
  {
    "id": "ex-m06-26",
    "topic": 18,
    "difficulty": "Fàcil",
    "question": "Quina capacitat d'aigua aproximada té la cisterna d'una BUP (Bomba Urbana Pesant) i quina configuració de tracció sol tenir?",
    "options": [
      "Entre 1.000 i 2.000 litres, amb tracció 4×4 estreta",
      "Més de 3.000 litres (habitualment 3.000–4.000 L + escumogen), amb tracció 4×2 urbana/carretera",
      "8.000 litres o més, amb 3 eixos i cabina simple",
      "500 litres exclusius per a autoprotecció, sense bomba centrífuga"
    ],
    "correctIndex": 1,
    "explanation": "La BUP (Bomba Urbana Pesant) té una cisterna superior a 3.000 litres (3.000–4.000 L més dipòsit d'escumogen) i xassís 4×2 orientat a incendis estructurals, industrials i rescats viaris."
  },
  {
    "id": "ex-m06-27",
    "topic": 18,
    "difficulty": "Mitjà",
    "question": "Quina característica diferencia principalment una BRP (Bomba Rural Pesant) d'una BUP (Bomba Urbana Pesant) tot i tenir capacitats d'aigua similars (~3.000–3.500 L)?",
    "options": [
      "La BRP no porta bomba d'alta pressió i la BUP sí",
      "La BRP té cabina simple de 2 places i la BUP cabina doble de 6 places",
      "La BRP disposa de xassís 4×4 tot terreny (amb reductora i bloqueig de diferencials) i ruixadors d'autoprotecció de cabina i rodes amb reserva d'aigua pròpia",
      "La BRP només pot treballar en incendis químics de classe D"
    ],
    "correctIndex": 2,
    "explanation": "La BRP és polivalent (forestal/rural i urbana): munta tracció 4×4 tot terreny, reductora, bloquejos de diferencials i sistema d'autoprotecció tèrmica (ruixadors amb reserva pròpia d'uns 300–500 L)."
  },
  {
    "id": "ex-m06-28",
    "topic": 18,
    "difficulty": "Fàcil",
    "question": "Quina és la funció principal d'una BNP (Bomba Nodrissa Pesant) i quina capacitat mínima d'aigua incorpora?",
    "options": [
      "Atac ràpid en nuclis antics estrets, amb 1.500 litres",
      "Transport de personal de relleu, sense cisterna d'aigua",
      "Rescat en alçada fins a 30 metres, amb 2.000 litres",
      "Abastament massiu d'aigua a altres autobombes, amb una cisterna de ≥ 8.000 litres (8.000–12.000 L)"
    ],
    "correctIndex": 3,
    "explanation": "La BNP (Bomba Nodrissa Pesant) té cabina simple (2–3 places) i una cisterna de gran capacitat (≥ 8.000 litres) destinada a subministrar aigua a altres autobombes quan no hi ha hidrants propers."
  },
  {
    "id": "ex-m06-29",
    "topic": 18,
    "difficulty": "Mitjà",
    "question": "Quin vehicle autobomba està dissenyat específicament per accedir per pistes forestals estretes i camins rurals complicats amb una cisterna lleugera/mitjana (~1.000–2.000 L o inferior a la BRP) i tracció 4×4?",
    "options": [
      "BFL (Bomba Forestal Lleugera) / BRL",
      "BNP (Bomba Nodrissa Pesant)",
      "AEA (Autoescala Automàtica)",
      "FSV (Furgó de Salvaments Varis)"
    ],
    "correctIndex": 0,
    "explanation": "Les bombes forestals/rurals lleugeres (BFL / BRL) combinen dimensions més compactes i menor pes que una BRP amb tracció 4×4, per accedir a pistes forestals estretes o amb poca capacitat portant."
  },
  {
    "id": "ex-m06-30",
    "topic": 18,
    "difficulty": "Mitjà",
    "question": "Quin abast d'alçada té una AEA (Autoescala Automàtica) estàndard habitual dels parcs de Bombers de la Generalitat i a quina planta d'edifici equival aproximadament?",
    "options": [
      "15 metres (Planta 4)",
      "30 metres (aproximadament Planta 8)",
      "50 metres (Planta 15)",
      "12 metres (Planta 3)"
    ],
    "correctIndex": 1,
    "explanation": "Tot i que les AEA poden anar de 20 a 42 m, l'estàndard habitual als parcs és de 30 metres, que equival aproximadament a una Planta 8 (PL+8) tenint en compte la separació a façana."
  },
  {
    "id": "ex-m06-31",
    "topic": 18,
    "difficulty": "Fàcil",
    "question": "Quin tipus de vehicle és l'FSV (Furgó de Salvaments Varis) i quin equipament característic transporta?",
    "options": [
      "És una autobomba de 4.000 L per a incendis de vehicles",
      "És un vehicle sanitari tipus C de suport vital avançat",
      "És un vehicle sense cisterna d'aigua amb armaris perimetrals per a assistències tècniques: apuntalaments, esgotament d'aigua, generadors, il·luminació i rescat urbà",
      "És un vehicle d'alçada amb braç articulat de 42 metres"
    ],
    "correctIndex": 2,
    "explanation": "L'FSV no porta cisterna d'aigua; és un furgó carrossat amb material específic de salvaments varis i assistències tècniques (puntals, fusta d'apuntalament, electrobombes, grups electrògens, coixins pneumàtics, etc.)."
  },
  {
    "id": "ex-m06-32",
    "topic": 18,
    "difficulty": "Mitjà",
    "question": "Què signifiquen les sigles UPC en la classificació de vehicles de Bombers i quina és la seva funció?",
    "options": [
      "Unitat de Pressió Combinada: bomba d'alta pressió sobre remolc",
      "Unitat de Primers Auxilis: ambulància no assistencial",
      "Unitat de Protecció Civil: vehicle de megafonia municipal",
      "Unitat de Personal i Càrrega: pick-up 4×4 o furgó mixt per al transport d'efectius, relleus i material lleuger"
    ],
    "correctIndex": 3,
    "explanation": "La UPC (Unitat de Personal i Càrrega) és un vehicle lleuger (pick-up 4×4 o furgó mixt) destinat al transport de personal (relleus, GRAF, etc.), avituallament i càrrega lleugera."
  },
  {
    "id": "ex-m06-33",
    "topic": 18,
    "difficulty": "Difícil",
    "question": "Quina és la funció de la UMC (Unitat Mòbil de Comandament) o UCP/UCL en una gran emergència?",
    "options": [
      "Servir com a centre de coordinació mòbil avançat sobre el terreny (PMA), dotat de comunicacions RESCAT, cartografia, pantalles i espai de reunió per al comandament",
      "Bombejar aigua des de rius fins a la línia de foc",
      "Transportar vestits de risc químic Tipus 1 i dutxes de descontaminació",
      "Remolcar autobusos i camions bolcats a l'autopista"
    ],
    "correctIndex": 0,
    "explanation": "La Unitat Mòbil de Comandament (UMC / UCP / UCL) desplega la infraestructura de comunicacions, informàtica i direcció operativa al Lloc de Comandament Avançat (PMA / CCA)."
  },
  {
    "id": "ex-m06-34",
    "topic": 18,
    "difficulty": "Mitjà",
    "question": "Què és el PMA en l'estructura operativa sobre el terreny d'una emergència i on s'ubica habitualment?",
    "options": [
      "Punt de Muntatge d'Autobombes, situat dins la zona calenta",
      "Lloc de Comandament Avançat (Puesto de Mando Avanzado), ubicat en zona segura però propera a l'emergència per dirigir i coordinar tots els cossos intervinents",
      "Pla de Manteniment Anual dels vehicles del parc",
      "Punt de Mesura d'Aigua en hidrants públics"
    ],
    "correctIndex": 1,
    "explanation": "El PMA (Lloc de Comandament Avançat) és l'espai físic en zona segura (pròxim a l'incident, fora de perill) on es reuneixen els caps operatius dels cossos intervinents per coordinar la resposta."
  },
  {
    "id": "ex-m06-35",
    "topic": 18,
    "difficulty": "Mitjà",
    "question": "En la codificació X.YY.ZZ dels vehicles de Bombers de la Generalitat, què indica cadascun dels tres blocs numèrics?",
    "options": [
      "X = Tipus de vehicle, YY = Any de matriculació, ZZ = Capacitat d'aigua",
      "X = Província, YY = Comarca, ZZ = Número de bastidor",
      "X = Regió d'Emergències, YY = Parc de Bombers, ZZ = Número identificador del vehicle",
      "X = Nombre de places, YY = Potència en CV, ZZ = Parc"
    ],
    "correctIndex": 2,
    "explanation": "La codificació X.YY.ZZ identifica: X = Regió d'Emergències, YY = Parc de Bombers i ZZ = número/tipus de vehicle dins del parc."
  },
  {
    "id": "ex-m06-36",
    "topic": 18,
    "difficulty": "Difícil",
    "question": "Quins dos règims de treball ofereix la bomba centrífuga combinada que munten habitualment les autobombes (BUL, BUP, BRP)?",
    "options": [
      "Pressió hidroestàtica de 100 bar i pressió pneumàtica de 300 bar",
      "Buit absolut (-1 bar) i Mitjana Pressió (5 bar fixos)",
      "Només Baixa Pressió a 2 bar i Súper Alta Pressió a 200 bar",
      "Baixa Pressió (10–15 bar, gran cabal ~2.000–3.000 L/min) i Alta Pressió (35–40 bar, cabal ~250–400 L/min)"
    ],
    "correctIndex": 3,
    "explanation": "Les bombes centrífugues combinades treballen en Baixa Pressió (10–15 bar, gran cabal per a línies de 45/70 mm o monitors) i en Alta Pressió (35–40 bar, per a mànega semirígida de 25 mm)."
  },
  {
    "id": "ex-m06-37",
    "topic": 18,
    "difficulty": "Mitjà",
    "question": "Quin vehicle d'intervenció s'utilitza específicament per a nuclis antics amb carrers molt estrets gràcies a la seva amplada reduïda i una cisterna d'entre 1.000 i 2.000 litres?",
    "options": [
      "BUL (Bomba Urbana Lleugera)",
      "BNP (Bomba Nodrissa Pesant)",
      "ABA (Autobraç Articulat)",
      "FRQ (Furgó de Risc Químic)"
    ],
    "correctIndex": 0,
    "explanation": "La BUL (Bomba Urbana Lleugera) té dimensions compactes i menor radi de gir per entrar a nuclis antics estrets, portant 1.000–2.000 L d'aigua i cabina doble."
  },
  {
    "id": "ex-m06-38",
    "topic": 18,
    "difficulty": "Mitjà",
    "question": "Quin equipament de seguretat imprescindible incorporen les AEA (Autoescales Automàtiques) abans de desplegar el paquet d'escala?",
    "options": [
      "Ruixadors d'autoprotecció a les rodes posteriors",
      "4 estabilitzadors hidràulics (potes) desplegats sobre superfície ferma",
      "Dipòsit de 5.000 litres d'escumogen AFFF",
      "Cadenes de neu obligatòries a l'eix davanter"
    ],
    "correctIndex": 1,
    "explanation": "Abans d'elevar o girar l'escala, cal anivellar i assentar el vehicle mitjançant els 4 estabilitzadors hidràulics per garantir l'estabilitat i evitar el bolcament."
  },
  {
    "id": "ex-m06-39",
    "topic": 18,
    "difficulty": "Difícil",
    "question": "Quin tipus de vehicle és l'FRQ i quin material específic transporta que no porta una BUP convencional?",
    "options": [
      "Furgó de Rescat en Quads, per a pistes de muntanya",
      "Furgó de Reforç Quotidà, per a avituallament de queviures",
      "Furgó de Risc Químic: vestits hermètics Tipus 1, equips de mesura ATEX/multigasos, material de taponament/transvasament i línies de descontaminació",
      "Furgó de Ràdio i Qüestions Tècniques"
    ],
    "correctIndex": 2,
    "explanation": "L'FRQ (Furgó de Risc Químic) transporta l'equipament especialitzat NRBQ/ADR: vestits Tipus 1, detectors de gasos i radioactivitat, kits de taponament de fuites, bombes de transvasament i dutxes de descontaminació."
  },
  {
    "id": "ex-m06-40",
    "topic": 18,
    "difficulty": "Mitjà",
    "question": "Quin avantatge operatiu ofereix un ABA (Autobraç Articulat) respecte a una AEA (Autoescala Automàtica) convencional?",
    "options": [
      "És molt més lleuger i pot circular per camins forestals 4×4",
      "Té una cisterna integrada de 8.000 litres d'aigua",
      "Permet pujar i baixar bombers contínuament a peu pels esglaons sense moure la cistella",
      "Gràcies als trams articulats pot superar obstacles (teulades, arbres, cables) i accedir a zones per darrere d'un parapet o sota el nivell de rasant"
    ],
    "correctIndex": 3,
    "explanation": "L'ABA (Autobraç Articulat) pot articular els seus braços per salvar obstacles en vol i treballar en angles negatius (per sota del nivell del carrer), tot i que no té escala contínua d'evacuació com l'AEA."
  },
  {
    "id": "ex-m06-41",
    "topic": 18,
    "difficulty": "Fàcil",
    "question": "Quina és la missió principal del sistema d'autoprotecció d'una BRP en cas d'atrapament per un front de foc forestal?",
    "options": [
      "Crear una cortina d'aigua polvoritzada sobre la cabina, els vidres i les rodes mentre la dotació es refugia a l'interior de la cabina",
      "Apagar tot l'incendi forestal en 30 segons",
      "Inflar automàticament les rodes amb nitrogen fred",
      "Expulsar escuma de baixa expansió pel tub d'escapament"
    ],
    "correctIndex": 0,
    "explanation": "Els ruixadors d'autoprotecció protegeixen la cabina i els pneumàtics de la radiació tèrmica i les flames mitjançant una reserva d'aigua independent (~300–500 L) que no es pot gastar en l'extinció."
  },
  {
    "id": "ex-m06-42",
    "topic": 18,
    "difficulty": "Mitjà",
    "question": "Quin tipus de material de rescat es troba habitualment als armaris d'una BUP per fer front a accidents de trànsit?",
    "options": [
      "Només una pala forestal i un batefocs",
      "Equip complet d'excarceració hidràulica o a bateria (cisalla, separador, cilindre ram), falques d'estabilització, serra sabre i manta de protecció",
      "Equips de busseig autònom i barca pneumàtica",
      "Vestits hermètics Tipus 1a i comptadors Geiger"
    ],
    "correctIndex": 1,
    "explanation": "La BUP és el vehicle de primera sortida en accidents de trànsit urbans/carretera i incorpora l'equip complet d'excarceració, estabilització de vehicles i protecció de víctimes."
  },
  {
    "id": "ex-m06-43",
    "topic": 18,
    "difficulty": "Difícil",
    "question": "Segons el RD 836/2012 que classifica els vehicles sanitaris, quina diferència hi ha entre una ambulància de classe B i una de classe C?",
    "options": [
      "La classe B és de transport no assistencial individual i la C és col·lectiva",
      "La classe B és un Vehicle d'Intervenció Ràpida (VIR) sense llitera i la C té 4 lliteres",
      "La classe B és de Suport Vital Bàsic (SVB) i la classe C és de Suport Vital Avançat (SVA)",
      "No hi ha cap diferència tècnica; només canvia el color de la carrosseria"
    ],
    "correctIndex": 2,
    "explanation": "D'acord amb el RD 836/2012: A1/A2 són no assistencials, B és Suport Vital Bàsic (SVB) i C és Suport Vital Avançat (SVA)."
  },
  {
    "id": "ex-m06-44",
    "topic": 18,
    "difficulty": "Mitjà",
    "question": "Per a quin tipus de serveis s'activa preferentment una Grua de rescat pesada respecte a una Grua lleugera?",
    "options": [
      "Ambdues serveixen únicament per transportar aigua en cisternes",
      "La grua pesada només s'usa en incendis forestals",
      "La grua lleugera aixeca camions tràiler i la pesada només motos",
      "La grua pesada s'empra per a rescats de vehicles pesants (camions, autobusos bolcats) i grans càrregues; la lleugera per a animals grans (cavalls, vaques) i càrregues mitjanes"
    ],
    "correctIndex": 3,
    "explanation": "La grua pesada té capacitat per hissar o estabilitzar vehicles pesants (camions, autocars), mentre que la lleugera s'usa sovint per a salvament d'animals grans i càrregues mitjanes."
  },
  {
    "id": "ex-m06-45",
    "topic": 18,
    "difficulty": "Mitjà",
    "question": "Quin element d'extinció situat al sostre o a la cistella d'una AEA/BUP permet llançar un gran cabal d'aigua o escuma a llarga distància des d'una posició fixa?",
    "options": [
      "El monitor (canó d'aigua/escuma)",
      "La llança de 25 mm d'alta pressió",
      "El bifurcador de 70 a 45 mm",
      "La vàlvula de peu d'aspiració"
    ],
    "correctIndex": 0,
    "explanation": "El monitor (canó) permet projectar grans cabals (1.000–3.000+ L/min) a gran distància o en atac exterior des de la cistella d'una AEA o el sostre d'una autobomba."
  },
  {
    "id": "ex-m06-46",
    "topic": 18,
    "difficulty": "Fàcil",
    "question": "Quantes places té habitualment la cabina d'una BNP (Bomba Nodrissa Pesant) en comparació amb una BUP?",
    "options": [
      "La BNP té cabina doble per a 8 bombers i la BUP només 2",
      "La BNP té cabina simple (2–3 places) perquè la seva funció és el transport massiu d'aigua, mentre que la BUP té cabina doble (5–6 places)",
      "Totes dues tenen exactament 9 places",
      "La BNP no té cabina de conducció, és un remolc"
    ],
    "correctIndex": 1,
    "explanation": "Com que la BNP prioritza el volum de cisterna (≥ 8.000 L) i el subministrament d'aigua, munta cabina simple (2–3 places), a diferència de la BUP o BRP que porten cabina doble per a la dotació completa."
  },
  {
    "id": "ex-m06-47",
    "topic": 18,
    "difficulty": "Mitjà",
    "question": "En una autobomba, què permet fer el sistema «Pump & Roll» (bombeig en marxa)?",
    "options": [
      "Bombejar aigua només quan el fre d'estacionament està posat",
      "Buidar la cisterna per gravetat sense engegar el motor",
      "Impulsar aigua per la bomba mentre el vehicle avança a baixa velocitat (molt útil en incendis forestals de vores de camí o camps)",
      "Carregar les bateries dels equips hidràulics mentre s'aspira d'un riu"
    ],
    "correctIndex": 2,
    "explanation": "El sistema Pump & Roll permet accionar la bomba mentre el camió circula lentament, facilitant l'extinció en moviment en fronts forestals o agrícoles."
  },
  {
    "id": "ex-m06-48",
    "topic": 18,
    "difficulty": "Difícil",
    "question": "Quina funció té el «màstil d'il·luminació» telescòpic que equipen moltes BUP i FSV?",
    "options": [
      "Mesurar la velocitat del vent en incendis forestals",
      "Detectar fugues de gas natural a distància",
      "Servir d'antena repetidora de televisió comercial",
      "Elevar focus LED o halògens alimentats pel generador o bateries del vehicle per il·luminar l'escena nocturna sense enlluernar arran de terra"
    ],
    "correctIndex": 3,
    "explanation": "El màstil d'il·luminació eleva els focus per proporcionar llum zenital sobre la zona de treball en intervencions nocturnes o de baixa visibilitat."
  },
  {
    "id": "ex-m06-49",
    "topic": 18,
    "difficulty": "Fàcil",
    "question": "Quin component d'una autobomba s'ha d'accionar perquè el motor del vehicle transmeti potència mecànica a la bomba d'aigua?",
    "options": [
      "La presa de força (PTO - Power Take-Off)",
      "El bloqueig del diferencial davanter",
      "El retarder hidràulic",
      "El sensor d'home mort"
    ],
    "correctIndex": 0,
    "explanation": "La presa de força (PTO) acobla el moviment del motor/caixa de canvis a la bomba centrífuga d'extinció."
  },
  {
    "id": "ex-m06-50",
    "topic": 18,
    "difficulty": "Mitjà",
    "question": "Per a quin tipus de vehicle és característica l'existència d'un dipòsit independent d'escumogen i un dosificador (proporcionador) integrat al panell de bomba?",
    "options": [
      "Per a una UPC de transport de personal",
      "Per a una BUP (i altres autobombes pesants d'incendis urbans/industrials)",
      "Per a un Vehicle d'Intervenció Ràpida (VIR) sanitari",
      "Per a una grua lleugera de rescat animal"
    ],
    "correctIndex": 1,
    "explanation": "Les BUP (i autobombes d'atac urbà/industrial) porten dipòsit d'escumogen i proporcionador per generar escuma física en incendis de líquids inflamables (classe B) o sòlids amb brasa."
  },
  {
    "id": "ex-m06-51",
    "topic": 19,
    "difficulty": "Fàcil",
    "question": "Quina és la seqüència correcta de la cadena cinemàtica d'un vehicle pesant 4×4 des del motor fins a les rodes?",
    "options": [
      "Motor → Caixa de transferència → Embragatge → Paliers → Caixa de canvis → Rodes",
      "Motor → Pont diferencial → Caixa de canvis → Embragatge → Paliers → Rodes",
      "Motor → Embragatge → Caixa de canvis → Caixa de transferència → Arbres de transmissió → Pont diferencial → Paliers → Rodes",
      "Motor → Paliers → Arbres de transmissió → Caixa de canvis → Diferencial → Rodes"
    ],
    "correctIndex": 2,
    "explanation": "L'ordre exacte de transmissió del parell motor en un 4×4 és: Motor → Embragatge → Caixa de canvis → Caixa de transferència (reductora) → Arbres de transmissió (cardans) → Pont diferencial → Paliers → Rodes."
  },
  {
    "id": "ex-m06-52",
    "topic": 19,
    "difficulty": "Mitjà",
    "question": "Quina condició és OBLIGATÒRIA per connectar o desconnectar la reductora (passar de 4H a 4L o de 4L a 4H) en un camió 4×4?",
    "options": [
      "Circular a menys de 40 km/h en línia recta",
      "Tenir tots tres diferencials bloquejats prèviament",
      "Circular a 20 km/h en primera marxa i girar el volant al màxim",
      "Tenir el vehicle TOTALMENT ATURAT (0 km/h), amb l'embragatge trepitjat o la caixa de canvis en punt mort (N)"
    ],
    "correctIndex": 3,
    "explanation": "Segons MAN.EQIP.002, el pas entre marxes llargues (4H) i reductora (4L) s'ha de fer SEMPRE amb el vehicle completament aturat (0 km/h) i en punt mort / embragatge trepitjat, per evitar trencar els engranatges."
  },
  {
    "id": "ex-m06-53",
    "topic": 19,
    "difficulty": "Mitjà",
    "question": "Quin efecte produeix la connexió de la reductora (4L) sobre el comportament del vehicle tot terreny?",
    "options": [
      "Desmultiplica el gir: redueix la velocitat d'avanç, multiplica el parell de força (tracció) a les rodes i augmenta notablement la retenció del fre motor en baixades",
      "Duplica la velocitat màxima i redueix el consum de combustible a la meitat",
      "Desconnecta la tracció de l'eix davanter per poder girar més tancat",
      "Bloqueja automàticament les rodes posteriors quan es trepitja l'accelerador"
    ],
    "correctIndex": 0,
    "explanation": "La reductora (4L) redueix la velocitat de gir respecte al motor, multiplicant la força (parell) per pujar pendents o superar fang/pedres i augmentant el poder de retenció en descensos pronunciats."
  },
  {
    "id": "ex-m06-54",
    "topic": 19,
    "difficulty": "Difícil",
    "question": "En un camió 4×4 equipat amb tres diferencials (central, posterior i anterior), quin és l'ORDRE ESTRICTE d'activació dels bloquejos?",
    "options": [
      "1r Anterior → 2n Posterior → 3r Central",
      "1r Central (longitudinal) → 2n Posterior → 3r Anterior",
      "1r Posterior → 2n Anterior → 3r Central",
      "Es poden activar en qualsevol ordre simultàniament a 60 km/h"
    ],
    "correctIndex": 1,
    "explanation": "L'ordre obligatori de bloqueig és: 1r) Central (≤ 40 km/h) → 2n) Posterior (≤ 5 km/h o aturat) → 3r) Anterior (≤ 5 km/h o aturat). Per desbloquejar, l'ordre és l'invers: Anterior → Posterior → Central."
  },
  {
    "id": "ex-m06-55",
    "topic": 19,
    "difficulty": "Mitjà",
    "question": "A quina velocitat màxima es poden connectar el bloqueig del diferencial posterior i el de l'anterior en una BRP?",
    "options": [
      "Fins a 80 km/h en carretera seca",
      "Fins a 40 km/h en corba tancada",
      "A velocitat ≤ 5 km/h o amb el vehicle aturat",
      "Només quan el motor supera les 3.000 rpm"
    ],
    "correctIndex": 2,
    "explanation": "El diferencial central es pot bloquejar en línia recta a ≤ 40 km/h, però els bloquejos transversals d'eix (posterior i anterior) s'han d'activar aturat o a ≤ 5 km/h."
  },
  {
    "id": "ex-m06-56",
    "topic": 19,
    "difficulty": "Mitjà",
    "question": "Quin perill greu comporta activar el bloqueig del diferencial anterior (davanter) en conducció tot terreny?",
    "options": [
      "El camió perd tota la retenció del fre motor",
      "Augmenta la pressió del circuit pneumàtic per sobre dels 300 bar",
      "Es desconnecta automàticament el sistema ABS de l'eix posterior",
      "Les dues rodes davanteres queden solidaritzades a la mateixa velocitat i el vehicle pràcticament no pot girar (tendeix a seguir recte)"
    ],
    "correctIndex": 3,
    "explanation": "El bloqueig del diferencial anterior obliga les dues rodes directrius a girar a les mateixes revolucions, cosa que impedeix girar la direcció i pot danyar els paliers si es força el gir."
  },
  {
    "id": "ex-m06-57",
    "topic": 19,
    "difficulty": "Fàcil",
    "question": "Per què està totalment prohibit circular sobre asfalt sec i adherent amb els diferencials bloquejats?",
    "options": [
      "Perquè en no poder absorbir la diferència de recorregut entre rodes a les corbes, es generen tensions mecàniques enormes que poden trencar paliers, cardans o diferencials",
      "Perquè el motor s'atura per excés de refrigeració",
      "Perquè les rodes giren en sentit contrari",
      "Perquè l'aire condicionat consumeix massa bateria"
    ],
    "correctIndex": 0,
    "explanation": "En terreny adherent (asfalt sec), les rodes no poden patinar per alliberar la diferència de gir en corba; amb els diferencials bloquejats la transmissió pateix sobrecàrregues que trenquen paliers i engranatges."
  },
  {
    "id": "ex-m06-58",
    "topic": 19,
    "difficulty": "Mitjà",
    "question": "Què passa quan un vehicle amb diferencial obert (sense bloquejar) té una roda sobre gel o fang i l'altra sobre terreny ferm?",
    "options": [
      "El diferencial envia tota la força a la roda que té més adherència",
      "El diferencial envia el gir cap a la roda que ofereix menys resistència (la que patina), de manera que aquesta gira ràpidament mentre la roda amb adherència es queda immòbil",
      "Les dues rodes giren exactament igual i el camió surt sense problemes",
      "El motor s'apaga automàticament per protegir l'embragatge"
    ],
    "correctIndex": 1,
    "explanation": "Un diferencial obert reparteix el moviment cap al costat amb menys resistència: la roda sense adherència patina i absorbeix tot el gir, deixant el vehicle immobilitzat."
  },
  {
    "id": "ex-m06-59",
    "topic": 19,
    "difficulty": "Mitjà",
    "question": "En les cotes geomètriques tot terreny d'un vehicle d'emergència, què mesura l'«angle ventral»?",
    "options": [
      "L'angle màxim entre el terra i el para-xocs davanter sense tocar",
      "L'angle màxim d'inclinació lateral abans de bolcar",
      "L'angle màxim de la cresta o canvi de rasant que el vehicle pot superar sense que els baixos (entre l'eix davanter i el posterior) toquin a terra",
      "L'angle entre el terra i el tub d'escapament posterior"
    ],
    "correctIndex": 2,
    "explanation": "L'angle ventral (o angle de trencament de rampa) depèn de la distància entre eixos i l'alçada lliure al terra, i determina si la panxa del camió quedarà encallada en coronar un canvi de rasant."
  },
  {
    "id": "ex-m06-60",
    "topic": 19,
    "difficulty": "Fàcil",
    "question": "Què indiquen l'angle d'atac i l'angle de sortida d'un camió de bombers?",
    "options": [
      "L'angle màxim de gir del volant a esquerra i dreta",
      "L'angle de projecció del monitor d'aigua",
      "La inclinació del seient del conductor",
      "El pendent màxim que pot iniciar a pujar el morro (atac) o acabar de baixar la part posterior (sortida) sense que els voladissos ni els para-xocs colpegin el terra"
    ],
    "correctIndex": 3,
    "explanation": "L'angle d'atac és l'angle màxim frontal sense tocar amb el voladís davanter; l'angle de sortida és l'equivalent al darrere (en una BUP convencional són reduïts, al voltant de 13° i 12° respectivament)."
  },
  {
    "id": "ex-m06-61",
    "topic": 19,
    "difficulty": "Mitjà",
    "question": "Quina és la funció principal del sistema ABS (Anti-lock Braking System) durant una frenada d'emergència?",
    "options": [
      "Evitar el bloqueig de les rodes modulant la pressió de frenada, de manera que el conductor manté la capacitat de dirigir (controlar la trajectòria) mentre frena al màxim",
      "Reduir a zero la distància de frenada sobre gel viu",
      "Substituir completament el fre d'estacionament",
      "Augmentar la pressió del turbo en baixades"
    ],
    "correctIndex": 0,
    "explanation": "L'ABS impedeix que les rodes es bloquegin en frenades fortes, mantenint l'adherència lateral necessària per poder esquivar obstacles amb el volant durant la frenada."
  },
  {
    "id": "ex-m06-62",
    "topic": 19,
    "difficulty": "Mitjà",
    "question": "Per què són indispensables els frens auxiliars (fre motor a l'escapament i retarder/intarder) en baixar un port de muntanya amb una autobomba carregada d'aigua?",
    "options": [
      "Perquè permeten apagar el motor mentre es baixa",
      "Perquè absorbeixen l'energia de retenció sense utilitzar les pastilles/tambors de les rodes, evitant el sobreescalfament i la pèrdua d'eficàcia (efecte fading)",
      "Perquè bloquejen les quatre rodes simultàniament",
      "Perquè escalfen el líquid de frens per millorar-ne la viscositat"
    ],
    "correctIndex": 1,
    "explanation": "En descensos llargs amb vehicles pesants, l'ús continuat del fre de servei provoca sobreescalfament i fading (pèrdua de frenada). El fre motor i el retarder hidràulic/elèctric retenen el vehicle sense desgastar ni escalfar els frens de roda."
  },
  {
    "id": "ex-m06-63",
    "topic": 19,
    "difficulty": "Difícil",
    "question": "En quins anys van passar a ser obligatoris a la Unió Europea l'ABS, els Airbags, l'ESP i el sistema eCall 112 en turismes nous, segons el temari MAN.EQIP.002?",
    "options": [
      "ABS (2006), Airbags (2004), ESP (2018) i eCall (2014)",
      "ABS (1998), Airbags (2002), ESP (2010) i eCall (2022)",
      "ABS (2004), Airbags (2006), ESP (2014) i eCall (2018)",
      "ABS (2010), Airbags (2012), ESP (2016) i eCall (2020)"
    ],
    "correctIndex": 2,
    "explanation": "Les dates d'obligatorietat a la UE recollides al manual són: ABS (2004), Airbags (2006), Control d'estabilitat ESP (2014) i trucada automàtica d'emergència eCall (2018)."
  },
  {
    "id": "ex-m06-64",
    "topic": 19,
    "difficulty": "Fàcil",
    "question": "En conducció d'emergència amb senyals acústics i lluminosos (V-1) activats, què implica fer ús de la prioritat de pas?",
    "options": [
      "Que el conductor del vehicle d'emergència queda exempt de qualsevol responsabilitat si provoca un accident",
      "Que els vianants perden la prioritat fins i tot sense senyal acústic",
      "Que es pot creuar sempre un semàfor en vermell a màxima velocitat sense reduir",
      "Que es pot vulnerar qualsevol norma sota la responsabilitat del conductor, només quan no es posi en perill la resta d'usuaris i s'hagi comprovat que els altres vehicles cedeixen el pas"
    ],
    "correctIndex": 3,
    "explanation": "La conducció en servei urgent permet excepcionalment saltar-se normes de circulació sota la responsabilitat del conductor, sempre sense posar en perill ningú i assegurant-se a les interseccions que la resta d'usuaris ens han vist i ens cedeixen el pas."
  },
  {
    "id": "ex-m06-65",
    "topic": 19,
    "difficulty": "Mitjà",
    "question": "En quin tipus de servei és recomanable desconnectar les sirenes (senyals acústics) a l'aproximar-se al lloc de l'incident per evitar precipitar la situació?",
    "options": [
      "En temptatives de suïcidi (autòlisi / ZULU ALFA)",
      "En incendis industrials de naus buides",
      "En accidents a l'autopista amb boira espessa",
      "En inundacions de baixos comercials"
    ],
    "correctIndex": 0,
    "explanation": "En serveis d'autòlisi (temptatives de suïcidi), l'arribada amb sirenes acústiques pot alarmar la persona i precipitar una acció fatal; per això es recomana aproximar-se sense senyals acústics en el tram final."
  },
  {
    "id": "ex-m06-66",
    "topic": 19,
    "difficulty": "Mitjà",
    "question": "Quin efecte dinàmic provoca l'aigua dins d'una cisterna mig plena (parcialment buida) en prendre un revolt ràpid o fer una frenada brusca?",
    "options": [
      "Millora l'estabilitat perquè baixa el centre de gravetat",
      "L'efecte onada o cop d'ariet de la massa líquida desplaça bruscament el centre de gravetat i pot provocar el bolcament o la pèrdua de control del vehicle",
      "Fa que el retarder funcioni amb el doble de potència",
      "No té cap efecte perquè els camions no tenen suspensió"
    ],
    "correctIndex": 1,
    "explanation": "Una cisterna parcialment plena permet el moviment lliure de l'aigua (efecte onada), generant forces d'inèrcia laterals i longitudinals molt perilloses; els trencaones interiors l'atenuen però no l'eliminen del tot."
  },
  {
    "id": "ex-m06-67",
    "topic": 19,
    "difficulty": "Fàcil",
    "question": "Quina és la posició correcta de les mans al volant durant la conducció d'emergència?",
    "options": [
      "Una sola mà a les 12 en punt per poder descansar l'altre braç",
      "A les «6 i les 6» a la part inferior del volant",
      "A les «9 i les 3» (posició horitzontal simètrica)",
      "Amb els polzes enganxats per dins dels radis del volant"
    ],
    "correctIndex": 2,
    "explanation": "La posició recomanada de seguretat és a les «9 i les 3» (amb els polzes per fora del cèrcol, no enganxats als radis), per maximitzar el control de gir i evitar lesions si salta l'airbag."
  },
  {
    "id": "ex-m06-68",
    "topic": 19,
    "difficulty": "Mitjà",
    "question": "A quina velocitat màxima aproximada es recomana circular quan es munten cadenes de neu en un vehicle?",
    "options": [
      "Fins a 100 km/h",
      "A 10 km/h en primera reductora sempre",
      "Fins a 80 km/h en autopista",
      "Entre 40 i 50 km/h com a màxim"
    ],
    "correctIndex": 3,
    "explanation": "Amb cadenes de neu no s'ha de superar els 40–50 km/h per evitar trencar les cadenes, danyar els passos de roda o perdre l'estabilitat."
  },
  {
    "id": "ex-m06-69",
    "topic": 19,
    "difficulty": "Difícil",
    "question": "En conducció tot terreny per un pendent molt pronunciat (pujada o baixada), com s'ha d'afrontar sempre la trajectòria respecte al desnivell?",
    "options": [
      "Seguint la línia de màxima pendent (completament recte amunt o avall), evitant posar el vehicle de través per prevenir el bolcament lateral",
      "En diagonal o transversal per reduir la inclinació longitudinal",
      "Fent ziga-zagues contínues amb el diferencial anterior bloquejat",
      "En punt mort per estalviar embragatge durant la baixada"
    ],
    "correctIndex": 0,
    "explanation": "Els pendents pronunciats s'han d'afrontar sempre en línia recta (línia de màxima pendent). Posar un camió amb el centre de gravetat alt de través en un pendent multiplica el risc de bolcament lateral."
  },
  {
    "id": "ex-m06-70",
    "topic": 19,
    "difficulty": "Mitjà",
    "question": "Si un camió comença a baixar una pista relliscosa en reductora i es nota que les rodes patinen bloquejades per excés de retenció, què NO s'ha de fer mai?",
    "options": [
      "Mantenir la vista cap al punt de sortida del revolt",
      "Trepitjar el pedal de l'embragatge (desembragar) ni posar punt mort, ja que es perd tota la retenció del motor i el vehicle s'embala",
      "Donar un toc suau de gas si cal recuperar el gir de les rodes",
      "Mantenir la direcció alineada amb el pendent"
    ],
    "correctIndex": 1,
    "explanation": "Desembragar o posar punt mort en una baixada relliscosa deixa el vehicle a la seva pròpia inèrcia sense retenció motora, provocant que s'embali i perdi totalment el control."
  },
  {
    "id": "ex-m06-71",
    "topic": 19,
    "difficulty": "Fàcil",
    "question": "Quin element del pont diferencial rep el moviment directe de l'arbre de transmissió (cardan) per fer girar la corona?",
    "options": [
      "Els planetaris",
      "El palier esquerre",
      "El pinyó d'atac",
      "La ballesta parabòlica"
    ],
    "correctIndex": 2,
    "explanation": "L'arbre de transmissió fa girar el pinyó d'atac, que engrana a 90° amb la corona del diferencial per transmetre el parell als satèl·lits, planetaris i paliers."
  },
  {
    "id": "ex-m06-72",
    "topic": 19,
    "difficulty": "Mitjà",
    "question": "A partir de quina temperatura ambient perden eficàcia els pneumàtics d'estiu convencionals i es recomanen pneumàtics d'hivern?",
    "options": [
      "Per sota de 20 °C",
      "Únicament per sota de 0 °C si hi ha gel",
      "Només per sota de -10 °C",
      "Per sota de 7 °C"
    ],
    "correctIndex": 3,
    "explanation": "Per sota dels 7 °C el cautxú dels pneumàtics d'estiu s'endureix i perd adherència, motiu pel qual es recomanen compostos d'hivern."
  },
  {
    "id": "ex-m06-73",
    "topic": 19,
    "difficulty": "Difícil",
    "question": "Quin tipus de suspensió és habitual en els eixos de camions pesants tot terreny (com una BRP) per la seva robustesa i capacitat de càrrega?",
    "options": [
      "Suspensió de molls de fulla (ballestes)",
      "Suspensió hidropneumàtica de turisme",
      "Suspensió rígida sense cap element elàstic",
      "Suspensió McPherson amb barra estabilitzadora prima"
    ],
    "correctIndex": 0,
    "explanation": "Les ballestes (molls de fulla d'acer) suporten càrregues molt elevades i cops forts en pistes forestals, sent molt habituals en vehicles tot terreny pesants (tot i que alguns camions moderns combinen pneumàtica o helicoïdal)."
  },
  {
    "id": "ex-m06-74",
    "topic": 19,
    "difficulty": "Mitjà",
    "question": "Quin dispositiu de seguretat activa actua sobre la frenada selectiva de rodes individuals i la gestió del motor per corregir subviratges o sobreviratges?",
    "options": [
      "L'ABS",
      "L'ESP (Control d'Estabilitat)",
      "El retarder hidràulic",
      "La caixa de transferència"
    ],
    "correctIndex": 1,
    "explanation": "L'ESP (Electronic Stability Program) detecta desviacions respecte a la trajectòria marcada pel volant i frena rodes concretes de forma selectiva (a més de reduir parell motor) per recuperar l'estabilitat."
  },
  {
    "id": "ex-m06-75",
    "topic": 19,
    "difficulty": "Fàcil",
    "question": "En conduir un camió d'emergència amb boira densa, quina mesura d'il·luminació és correcta?",
    "options": [
      "Encendre els llums llargs (de carretera) per veure més lluny",
      "Apagar tots els llums davanters i deixar només els rotatius blaus",
      "Utilitzar els llums de creuament (curts) i els antiboira, evitant els llargs perquè la boira reflecteix la llum i enlluerna el mateix conductor",
      "Circular pel voral a més de 100 km/h"
    ],
    "correctIndex": 2,
    "explanation": "Amb boira densa, els llums llargs reboten contra les microgotes d'aigua i creen una paret blanca que redueix encara més la visibilitat; cal usar curts i antiboira."
  },
  {
    "id": "ex-m06-76",
    "topic": 20,
    "difficulty": "Fàcil",
    "question": "Dins de quina categoria del Reglament (UE) 2016/425 es classifiquen els EPI principals d'intervenció de bombers (ERA, vestit EN 469, cascs, botes, guants de foc) i quin marcatge porten?",
    "options": [
      "Categoria I, amb marcatge CE simple",
      "Categoria II, amb marcatge CE + any de fabricació",
      "Categoria IV, sense marcatge CE obligatori",
      "Categoria III (riscos molt greus o mortals), amb marcatge CE seguit de 4 dígits de l'organisme notificat"
    ],
    "correctIndex": 3,
    "explanation": "Els EPI que protegeixen contra riscos mortals o danys irreversibles són de Categoria III i han de portar el marcatge «CE» seguit d'un número de 4 xifres corresponent a l'organisme notificat que en controla anualment la producció."
  },
  {
    "id": "ex-m06-77",
    "topic": 20,
    "difficulty": "Mitjà",
    "question": "Quina norma UNE-EN regula el vestit de protecció per a bombers en incendis estructurals (jaquetó i cobre-pantalons) i quin nivell de prestacions utilitzen els Bombers de la Generalitat?",
    "options": [
      "UNE-EN 469 en Nivell 2 (màxima protecció en Xf, Xr, Y i Z)",
      "UNE-EN 15384 en Nivell 1",
      "UNE-EN 443 en Nivell 3",
      "UNE-EN 137 en Nivell 2"
    ],
    "correctIndex": 0,
    "explanation": "La norma UNE-EN 469 regula la roba de protecció per a bombers en incendis estructurals. Avalua quatre paràmetres (Xf flama, Xr radiació, Y impermeabilitat, Z transpirabilitat) i els bombers utilitzen el Nivell 2."
  },
  {
    "id": "ex-m06-78",
    "topic": 20,
    "difficulty": "Difícil",
    "question": "En el pictograma de la norma UNE-EN 469, què indiquen les lletres «Y» i «Z»?",
    "options": [
      "Y = resistència al tall; Z = protecció elèctrica",
      "Y = resistència a la penetració de l'aigua (impermeabilitat); Z = resistència al vapor d'aigua (transpirabilitat)",
      "Y = transferència de calor per flama; Z = transferència de calor radiant",
      "Y = visibilitat nocturna; Z = resistència química a àcids"
    ],
    "correctIndex": 1,
    "explanation": "A l'etiquetatge EN 469: Xf = calor per flama, Xr = calor radiant, Y = impermeabilitat a l'aigua i Z = resistència al vapor d'aigua (transpirabilitat)."
  },
  {
    "id": "ex-m06-79",
    "topic": 20,
    "difficulty": "Mitjà",
    "question": "Quina diferència normativa hi ha entre el casc d'incendi estructural, el casc d'incendi forestal i el casc de rescat tècnic?",
    "options": [
      "Tots tres compleixen únicament la norma EN 397 d'obra civil",
      "Estructural = EN 15090; Forestal = EN 659; Rescat = EN 469",
      "Estructural = EN 443; Forestal = EN 16471; Rescat tècnic = EN 16473",
      "Estructural = EN 16471; Forestal = EN 443; Rescat = EN 137"
    ],
    "correctIndex": 2,
    "explanation": "Les normes de cascs de bombers són: EN 443 (incendis en edificis i estructures), EN 16471 (incendis forestals) i EN 16473 (rescat tècnic)."
  },
  {
    "id": "ex-m06-80",
    "topic": 20,
    "difficulty": "Mitjà",
    "question": "Quina norma UNE-EN certifica el vestit lleuger d'intervenció per a incendis forestals?",
    "options": [
      "EN 659",
      "EN 469",
      "EN 15090",
      "EN ISO 15384"
    ],
    "correctIndex": 3,
    "explanation": "La norma EN ISO 15384 regula la roba de protecció específica per a la lluita contra incendis forestals (més lleugera i transpirable que l'EN 469)."
  },
  {
    "id": "ex-m06-81",
    "topic": 20,
    "difficulty": "Mitjà",
    "question": "Quines normes UNE-EN corresponen respectivament a les botes de bomber i als guants de protecció contra el foc?",
    "options": [
      "Botes = EN 15090 (tipus F1, F2, F3); Guants = EN 659",
      "Botes = EN 659; Guants = EN 15090",
      "Botes = EN 443; Guants = EN 137",
      "Botes = EN 469; Guants = EN 16473"
    ],
    "correctIndex": 0,
    "explanation": "Les botes de bomber es certifiquen sota la norma EN 15090 (classes F1, F2, F3; en bombers F2A o F3A) i els guants d'intervenció en incendis sota la norma EN 659."
  },
  {
    "id": "ex-m06-82",
    "topic": 20,
    "difficulty": "Fàcil",
    "question": "Quina norma regula l'Equip de Respiració Autònoma (ERA) de circuit obert amb aire comprimit?",
    "options": [
      "UNE-EN 469",
      "UNE-EN 137",
      "UNE-EN 149",
      "UNE-EN 388"
    ],
    "correctIndex": 1,
    "explanation": "La norma UNE-EN 137 estableix els requisits dels equips de protecció respiratòria autònoms de circuit obert d'aire comprimit."
  },
  {
    "id": "ex-m06-83",
    "topic": 20,
    "difficulty": "Mitjà",
    "question": "Com funciona el principi de «pressió positiva» a l'interior de la màscara facial d'un ERA de circuit obert?",
    "options": [
      "Crea un buit negatiu perquè no surti aire de la màscara",
      "Injecta oxigen pur a 300 bar directament als pulmons",
      "La vàlvula pulmobanda manté dins la màscara una pressió lleugerament superior a l'atmosfèrica (+1,5 a +3,9 mbar) perquè, en cas de petita fuita d'estanquitat, l'aire net surti cap enfora i mai entri fum tòxic a dins",
      "Només s'activa quan la pressió de l'ampolla baixa dels 55 bar"
    ],
    "correctIndex": 2,
    "explanation": "La pressió positiva (+1,5 a +3,9 mbar) assegura que, si el segellat facial perd estanquitat momentàniament (per exemple en moure el cap o parlar), el flux d'aire sigui sempre de dins cap enfora, impedint l'entrada de gasos tòxics."
  },
  {
    "id": "ex-m06-84",
    "topic": 20,
    "difficulty": "Mitjà",
    "question": "Quines dues etapes de reducció de pressió hi ha en un ERA de 300 bar fins que l'aire arriba a la màscara del bomber?",
    "options": [
      "1a etapa a la màscara (300 → 50 bar); 2a etapa a l'espatllera (50 → 0 bar)",
      "1a etapa: baixa de 300 bar a 150 bar; 2a etapa: baixa de 150 bar a 55 bar",
      "Només hi ha una etapa directa de 300 bar a 1 bar a l'ampolla",
      "1a etapa (manoreductor): baixa de 300 bar a mitjana pressió (6–8 bar); 2a etapa (pulmobanda): baixa de 6–8 bar a pressió respirable (+1,5 a +3,9 mbar)"
    ],
    "correctIndex": 3,
    "explanation": "El manoreductor (1a etapa) redueix l'alta pressió de l'ampolla (fins a 300 bar) a una mitjana pressió constant de 6–8 bar. El pulmobanda (2a etapa) l'adapta a la demanda respiratòria en lleugera sobrepressió."
  },
  {
    "id": "ex-m06-85",
    "topic": 20,
    "difficulty": "Fàcil",
    "question": "A quina pressió s'activa el xiulet acústic d'alarma de reserva d'un ERA segons la norma EN 137 (i quina potència mínima té)?",
    "options": [
      "A 55 ± 5 bar (aproximadament 55–60 bar), amb una potència ≥ 90 dB",
      "A 110 bar, amb una potència mínima de 50 dB",
      "A 20 bar, amb una potència de 70 dB",
      "A 170 bar, quan s'ha consumit un terç de l'ampolla"
    ],
    "correctIndex": 0,
    "explanation": "El xiulet de reserva s'activa a 55 ± 5 bar (al voltant de 55–60 bar) amb un nivell sonor ≥ 90 dB, indicant la necessitat imperativa de sortir cap a zona segura."
  },
  {
    "id": "ex-m06-86",
    "topic": 20,
    "difficulty": "Mitjà",
    "question": "En la seqüència d'avisos progressius de la unitat de control electrònica (balisa) dels ERA de Bombers, quins són els tres llindars principals de pressió en baixar des de 300 bar?",
    "options": [
      "250 bar → 150 bar → 30 bar",
      "170 bar → 110 bar → 60 bar (amb xiulet a 55±5 bar)",
      "200 bar → 100 bar → 10 bar",
      "180 bar → 90 bar → 40 bar"
    ],
    "correctIndex": 1,
    "explanation": "Els avisos escalonats de consum a la balisa són a 170 bar, 110 bar i 60 bar (on s'activa l'alarma principal/xiulet de reserva a 55±5 bar)."
  },
  {
    "id": "ex-m06-87",
    "topic": 20,
    "difficulty": "Mitjà",
    "question": "Com funciona el dispositiu d'«Home Mort» (PASS / sensor d'immobilitat) integrat a l'ERA?",
    "options": [
      "Només s'activa quan la pressió de l'ampolla arriba a 0 bar",
      "S'activa instantàniament als 5 segons de quietud amb una descàrrega elèctrica",
      "Després de 30 segons d'immobilitat activa una prealarma; si passen 10 segons més sense moviment (40 s totals), dispara l'alarma total d'emergència (> 95 dB)",
      "Dispara la prealarma als 2 minuts i l'alarma total als 5 minuts"
    ],
    "correctIndex": 2,
    "explanation": "Si el bomber resta immòbil durant 30 segons, el PASS emet una prealarma (que es cancel·la en moure's); si transcorren 10 segons més sense moviment (40 s totals), s'activa l'alarma total de màxima potència."
  },
  {
    "id": "ex-m06-88",
    "topic": 20,
    "difficulty": "Mitjà",
    "question": "Una ampolla d'ERA de composite té un volum geomètric de 6,8 litres i està carregada a 300 bar. Quin volum total d'aire a pressió atmosfèrica conté (aplicant la llei de Boyle)?",
    "options": [
      "1.800 litres",
      "1.530 litres",
      "2.400 litres",
      "2.040 litres"
    ],
    "correctIndex": 3,
    "explanation": "Volum d'aire = Volum ampolla × Pressió = 6,8 L × 300 bar = 2.040 litres d'aire expandit."
  },
  {
    "id": "ex-m06-89",
    "topic": 20,
    "difficulty": "Difícil",
    "question": "Segons el procediment del manual MAN.SEGU.000 (secció 3.4), quin percentatge de l'aire total es reserva obligatòriament per a la retirada/emergència i quants litres útils queden en una ampolla de 6,8 L a 300 bar?",
    "options": [
      "Es reserva el 25% (510 L, equivalent a 75 bar) i queden 1.530 L d'aire útil",
      "Es reserva el 10% (204 L) i queden 1.836 L útils",
      "Es reserva el 50% (1.020 L) i queden 1.020 L útils",
      "No es descompta cap reserva en els càlculs d'autonomia operativa"
    ],
    "correctIndex": 0,
    "explanation": "Es reserva el 25% de l'aire total (0,25 × 2.040 L = 510 L, equivalents a 75 bar), de manera que el 75% restant (1.530 L) és l'aire útil per al temps de treball operatiu."
  },
  {
    "id": "ex-m06-90",
    "topic": 20,
    "difficulty": "Difícil",
    "question": "Calcula l'autonomia operativa útil (descomptant el 25% de reserva) d'un bomber que porta una ampolla de 6,8 L a 300 bar i té un consum mitjà de 50 L/min.",
    "options": [
      "40,8 minuts",
      "30,6 minuts",
      "25,5 minuts",
      "20,4 minuts"
    ],
    "correctIndex": 1,
    "explanation": "Aire total = 6,8 × 300 = 2.040 L. Aire útil (75%) = 2.040 × 0,75 = 1.530 L. Autonomia operativa = 1.530 L / 50 L/min = 30,6 minuts."
  },
  {
    "id": "ex-m06-91",
    "topic": 20,
    "difficulty": "Difícil",
    "question": "Un bomber inicia una intervenció amb una ampolla d'acer de 6 litres carregada a 300 bar. Si el seu consum en esforç intens és de 60 L/min, quina serà la seva autonomia operativa útil (descomptant el 25% de reserva)?",
    "options": [
      "30 minuts",
      "18 minuts",
      "22,5 minuts",
      "25 minuts"
    ],
    "correctIndex": 2,
    "explanation": "Aire total = 6 L × 300 bar = 1.800 L. Aire útil (75%) = 1.800 × 0,75 = 1.350 L. Autonomia operativa = 1.350 L / 60 L/min = 22,5 minuts."
  },
  {
    "id": "ex-m06-92",
    "topic": 20,
    "difficulty": "Mitjà",
    "question": "Quin efecte té sobre l'autonomia de l'ampolla del bomber connectar una caputxa de rescat (o segon equip) a la presa auxiliar de mitjana pressió (6–8 bar) per evacuar una víctima?",
    "options": [
      "No afecta el consum perquè la caputxa porta una microampolla pròpia",
      "Només es pot connectar quan l'ampolla està per sota de 55 bar",
      "Augmenta la pressió de l'ampolla en 50 bar",
      "Redueix l'autonomia restant aproximadament a la meitat (es consumeix el doble d'aire entre dues persones)"
    ],
    "correctIndex": 3,
    "explanation": "En compartir el mateix dipòsit d'aire amb una víctima mitjançant la caputxa de rescat, el consum total es duplica i l'autonomia restant es redueix aproximadament a la meitat."
  },
  {
    "id": "ex-m06-93",
    "topic": 20,
    "difficulty": "Fàcil",
    "question": "Quina diferència fonamental hi ha entre un ERA de circuit obert i un ERA de circuit tancat (de regeneració)?",
    "options": [
      "Al circuit obert l'aire exhalat s'expulsa a l'exterior (autonomia ~30–45 min), mentre que al circuit tancat l'aire exhalat es recicla filtrant el CO₂ i afegint O₂ (autonomia 2–4 hores)",
      "El circuit tancat només es fa servir en incendis forestals lleugers",
      "El circuit obert utilitza oxigen líquid criogènic a -180 °C",
      "El circuit tancat no porta màscara facial"
    ],
    "correctIndex": 0,
    "explanation": "Els ERA de circuit obert expulsen l'aire exhalat fora de la màscara. Els de circuit tancat (usats en túnels llargs o mines) regeneren l'aire eliminant el CO₂ i reomplint O₂ per assolir autonomies de 2 a 4 hores."
  },
  {
    "id": "ex-m06-94",
    "topic": 20,
    "difficulty": "Mitjà",
    "question": "Quines capes componen habitualment un vestit d'intervenció estructural EN 469?",
    "options": [
      "Una sola capa de cotó ignifugat",
      "Teixit exterior ignífug/mecànic, membrana impermeable i transpirable, barrera tèrmica i folre interior",
      "Dues capes de PVC impermeable sense transpiració",
      "Neoprè de 5 mm recobert d'alumini reflectant"
    ],
    "correctIndex": 1,
    "explanation": "Els vestits EN 469 s'estructuren en múltiples capes funcionals: capa exterior (resistència mecànica i a la flama), barrera d'humitat/membrana (impermeable i transpirable), barrera tèrmica (aïllament) i folre interior."
  },
  {
    "id": "ex-m06-95",
    "topic": 20,
    "difficulty": "Fàcil",
    "question": "Per què és fonamental portar el sotacasc (verdugo) ignífug correctament col·locat per sobre de les espatlles i sota el coll del jaquetó EN 469?",
    "options": [
      "Per evitar que el casc rellisqui quan plou",
      "Per millorar la recepció de la ràdio TETRA",
      "Per protegir zones molt sensibles a les cremades com les orelles, el coll i la zona facial no coberta per la màscara, mantenint el solapament tèrmic",
      "Per subjectar el manòmetre de l'ERA"
    ],
    "correctIndex": 2,
    "explanation": "El sotacasc ignífug garanteix la continuïtat de la protecció tèrmica entre la màscara, el casc i el coll del jaquetó, protegint orelles i coll de la radiació i les flames."
  },
  {
    "id": "ex-m06-96",
    "topic": 20,
    "difficulty": "Mitjà",
    "question": "Quin risc laboral a mitjà i llarg termini es vol prevenir amb els protocols de descontaminació bruta al lloc i neteja separada de l'EPI després d'un incendi estructural?",
    "options": [
      "La corrosió de les sivelles metàl·liques de l'arnès",
      "L'augment de pes del jaquetó per humitat",
      "La pèrdua de color fluorescent del casc",
      "L'exposició i absorció dérmica/inhalatòria de partícules tòxiques i substàncies cancerígenes (HAP, sutge) impregnades al vestit i al casc"
    ],
    "correctIndex": 3,
    "explanation": "El sutge i els gasos de combustió contenen hidrocarburs aromàtics policíclics (HAP) i altres cancerígens que s'absorbeixen per la pell o s'inhalen si no es fa una descontaminació i gestió neta de l'EPI."
  },
  {
    "id": "ex-m06-97",
    "topic": 20,
    "difficulty": "Mitjà",
    "question": "Quin element d'un ERA permet conèixer en tot moment la pressió restant de l'ampolla i s'ha de comprovar abans d'entrar a la zona calenta?",
    "options": [
      "El manòmetre d'alta pressió (analògic o digital a la unitat de control)",
      "El pulmobanda",
      "La vàlvula d'exhalació de la màscara",
      "L'arnès pectoral de l'espatllera"
    ],
    "correctIndex": 0,
    "explanation": "El manòmetre indica la pressió de l'ampolla (en bar); abans d'entrar a un espai confinat o amb fum cal verificar que l'ampolla és plena (≥ 270–300 bar segons protocol) i comprovar l'estanquitat del circuit."
  },
  {
    "id": "ex-m06-98",
    "topic": 20,
    "difficulty": "Difícil",
    "question": "En la prova d'estanquitat prèvia a l'ús de l'ERA (després d'obrir i tornar a tancar l'aixeta de l'ampolla amb el circuit sota pressió), quina caiguda màxima de pressió és admissible en un minut?",
    "options": [
      "Ha de baixar almenys 50 bar en 1 minut",
      "No ha de baixar més de 10 bar en 1 minut",
      "Pot baixar fins a 60 bar en 30 segons",
      "La prova d'estanquitat es fa amb l'aixeta totalment oberta sempre"
    ],
    "correctIndex": 1,
    "explanation": "Amb l'aixeta tancada i el circuit pressuritzat, una pèrdua superior a 10 bar en 1 minut indica una fuita d'alta/mitjana pressió que obliga a revisar o substituir l'equip."
  },
  {
    "id": "ex-m06-99",
    "topic": 20,
    "difficulty": "Fàcil",
    "question": "Quina part de la màscara d'un ERA evita que el visor s'enteli durant la respiració i redueix l'espai mort de CO₂?",
    "options": [
      "L'arnès de 5 punts del cap",
      "El cèrcol metàl·lic exterior",
      "La màscara interior (mascareta buconasal) amb vàlvules unidireccionals d'inhalació",
      "El xiulet de reserva"
    ],
    "correctIndex": 2,
    "explanation": "La mascareta interior buconasal dirigeix l'aire fred inhalat pel visor (desemboirant-lo) i separa l'aire exhalat cap a la vàlvula d'exhalació per evitar reinhalar CO₂."
  },
  {
    "id": "ex-m06-100",
    "topic": 20,
    "difficulty": "Mitjà",
    "question": "Dins la classificació dels vestits de protecció química (Tipus 1 a Tipus 6), quin tipus ofereix estanquitat total als gasos i vapors (hermètic, amb l'ERA portat a l'interior del vestit en la variant 1a)?",
    "options": [
      "Tipus 6",
      "Tipus 3",
      "Tipus 5",
      "Tipus 1"
    ],
    "correctIndex": 3,
    "explanation": "Els vestits Tipus 1 (EN 943-1 / 943-2) són hermètics als gasos i vapors perillosos (1a: ERA a l'interior; 1b: ERA a l'exterior; 1c: aire subministrat). Tipus 3 és hermètic a líquids a pressió, Tipus 5 a partícules i Tipus 6 a esquitxades limitades."
  }
];
