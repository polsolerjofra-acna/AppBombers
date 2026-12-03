export const QUESTIONS_EXTRA_MIL_05 = [
  {
    id: "ex-m05-1",
    topic: 14,
    difficulty: "Fàcil",
    question: "En quina zona o fus UTM es troba situada pràcticament la totalitat de Catalunya segons la Cartografia Operativa d’Emergències (COE)?",
    options: [
      "Zona 30T",
      "Zona 31S",
      "Zona 32T",
      "Zona 31T"
    ],
    correctIndex: 3,
    explanation: "Catalunya se situa dins el fus 31 (meridià central 3° E) i la banda de latitud T, formant la zona UTM 31T."
  },
  {
    id: "ex-m05-2",
    topic: 14,
    difficulty: "Mitjà",
    question: "Quin és el desfasament aproximat de posició que es produeix a Catalunya si es llegeix una coordenada UTM en datum ED50 sobre un mapa configurat en datum ETRS89 sense fer la transformació?",
    options: [
      "Uns 20 metres",
      "Uns 2.000 metres",
      "Uns 200 metres",
      "Uns 2 metres"
    ],
    correctIndex: 2,
    explanation: "La diferència entre el datum antic ED50 i l’actual datum oficial ETRS89 a Catalunya és d’aproximadament 200 metres (principalment en direcció nord-est/sud-oest)."
  },
  {
    id: "ex-m05-3",
    topic: 14,
    difficulty: "Fàcil",
    question: "Quantes xifres tenen respectivament les coordenades UTM completes X (Est) i Y (Nord) a Catalunya per expressar una posició amb precisió d’un metre?",
    options: [
      "Ambdues tenen 7 xifres",
      "X té 6 xifres i Y té 7 xifres",
      "X té 5 xifres i Y té 6 xifres",
      "X té 7 xifres i Y té 6 xifres"
    ],
    correctIndex: 1,
    explanation: "En coordenades UTM a Catalunya, la coordenada X (abscissa) consta de 6 dígits (metres respecte al fals origen de 500.000 m) i la Y (ordenada) consta de 7 dígits (distància en metres des de l’equador)."
  },
  {
    id: "ex-m05-4",
    topic: 14,
    difficulty: "Mitjà",
    question: "Quina és l’equidistància entre corbes de nivell i l’interval entre corbes mestres a la Cartografia Operativa d’Emergències (COE) a escala 1:25.000?",
    options: [
      "Equidistància de 10 m i corbes mestres cada 50 m",
      "Equidistància de 5 m i corbes mestres cada 25 m",
      "Equidistància de 20 m i corbes mestres cada 100 m",
      "Equidistància de 25 m i corbes mestres cada 100 m"
    ],
    correctIndex: 0,
    explanation: "La COE 1:25.000 té una equidistància de 10 metres entre isohipses ordinàries i representa una corba mestra (més gruixuda i amb la cota retolada) cada 5 corbes, és a dir, cada 50 metres."
  },
  {
    id: "ex-m05-5",
    topic: 14,
    difficulty: "Mitjà",
    question: "En un mapa topogràfic amb corbes de nivell, com es distingeix visualment una vaguada (barranc) d’un carener (esperó)?",
    options: [
      "A la vaguada les corbes són sempre cercles concèntrics tancats i al carener són línies paral·leles",
      "Al carener les corbes de nivell es tallen entre si, mentre que a la vaguada no es toquen mai",
      "A la vaguada les corbes formen una V que apunta cap a les cotes més baixes; al carener apunten cap a les cotes més altes",
      "A la vaguada les corbes formen una V o U que apunta cap a les cotes més altes; al carener apunten cap a les cotes més baixes"
    ],
    correctIndex: 3,
    explanation: "Les corbes de nivell d’una vaguada dibuixen una V o U amb el vèrtex dirigit aigües amunt (cap a cotes superiors), mentre que en un carener el vèrtex apunta cap a les cotes inferiors."
  },
  {
    id: "ex-m05-6",
    topic: 14,
    difficulty: "Mitjà",
    question: "En un mapa COE 1:25.000, la distància mesurada en línia recta sobre el paper entre dos punts és de 8 cm i el desnivell entre ells és de 200 metres. Quin és el pendent mitjà del terreny?",
    options: [
      "20 %",
      "5 %",
      "10 %",
      "15 %"
    ],
    correctIndex: 2,
    explanation: "A escala 1:25.000, 1 cm equival a 250 m; per tant, 8 cm són 2.000 m de distància horitzontal. El pendent és (200 m / 2.000 m) × 100 = 10 %."
  },
  {
    id: "ex-m05-7",
    topic: 14,
    difficulty: "Fàcil",
    question: "A l’hora d’orientar-se mitjançant el Sol i un rellotge analògic a Catalunya, quina correcció cal aplicar a l’hora oficial per obtenir l’hora solar aproximada?",
    options: [
      "Sumar 1 hora a l’hivern i sumar 2 hores a l’estiu",
      "Restar 1 hora a l’hivern i restar 2 hores a l’estiu",
      "Restar 2 hores a l’hivern i restar 1 hora a l’estiu",
      "No cal aplicar cap correcció perquè Catalunya coincideix amb el meridià de Greenwich"
    ],
    correctIndex: 1,
    explanation: "A l’horari oficial d’hivern (UTC+1) se li resta 1 hora i al d’estiu (UTC+2) se li resten 2 hores per aproximar l’hora solar local."
  },
  {
    id: "ex-m05-8",
    topic: 14,
    difficulty: "Mitjà",
    question: "Seguint el mètode del rellotge analògic en hora solar a l’hemisferi nord, cap a on apunta la bisectriu de l’angle menor format entre la busqueta de les hores (dirigida al Sol) i les 12 del quadrant?",
    options: [
      "Cap al Sud geogràfic",
      "Cap a l’Est geogràfic",
      "Cap a l’Oest geogràfic",
      "Cap al Nord geogràfic"
    ],
    correctIndex: 0,
    explanation: "Quan s’apunta la maneta petita (hores, en hora solar) cap al Sol, la bisectriu entre aquesta maneta i les 12 assenyala el Sud geogràfic."
  },
  {
    id: "ex-m05-9",
    topic: 14,
    difficulty: "Fàcil",
    question: "Com es localitza l’Estrella Polar (Polaris) en una nit serena utilitzant la constel·lació de l’Ossa Major?",
    options: [
      "Traçant una perpendicular des del centre del carro cap a l’Oest",
      "Prolongant 2 vegades la cua del carro de l’Ossa Major cap a l’horitzó sud",
      "Buscant l’estrella més brillant de tot el firmament dins la constel·lació d’Orió",
      "Prolongant 5 vegades la distància entre les dues estrelles del davant del carro (Merak i Dubhe) en línia recta"
    ],
    correctIndex: 3,
    explanation: "L’Estrella Polar, que marca el Nord amb gran precisió, es troba prolongant aproximadament cinc vegades la distància que separa les dues estrelles guardes del carro de l’Ossa Major (Merak i Dubhe)."
  },
  {
    id: "ex-m05-10",
    topic: 14,
    difficulty: "Difícil",
    question: "En l’orientació nocturna mitjançant la Lluna a l’hemisferi nord, si observem la Lluna en fase de quart creixent (amb la part il·luminada a la dreta formant una \"D\"), cap a quin punt cardinal miren les seves banyes (puntes)?",
    options: [
      "Cap a l’Oest",
      "Cap al Nord",
      "Cap a l’Est",
      "Cap al Sud"
    ],
    correctIndex: 2,
    explanation: "En quart creixent a l’hemisferi nord, la panxa il·luminada mira cap a l’Oest (d’on prové el Sol després de pondre’s) i les banyes apunten cap a l’Est."
  },
  {
    id: "ex-m05-11",
    topic: 14,
    difficulty: "Fàcil",
    question: "Quins són els tres segments que integren qualsevol sistema global de navegació per satèl·lit (GNSS)?",
    options: [
      "Segment primari, segment secundari i segment diferencial",
      "Segment espacial, segment de control i segment d’usuari",
      "Segment satel·litari, segment atmosfèric i segment terrestre",
      "Segment orbital, segment cartogràfic i segment ràdio"
    ],
    correctIndex: 1,
    explanation: "Tot sistema GNSS (GPS, Galileo, GLONASS, BeiDou) s’estructura en tres segments: espacial (constel·lació de satèl·lits), de control (estacions de seguiment i correcció a terra) i d’usuari (receptors)."
  },
  {
    id: "ex-m05-12",
    topic: 14,
    difficulty: "Mitjà",
    question: "Quin principi geomètric utilitza un receptor GNSS per determinar la seva posició a partir dels senyals rebuts dels satèl·lits?",
    options: [
      "La trilateració mitjançant mesura de distàncies calculades a partir del temps de viatge del senyal",
      "La interferometria Doppler sobre senyals de ràdio FM",
      "La triangulació mitjançant mesura d’angles d’elevació",
      "La intersecció inversa mitjançant brúixola electrònica"
    ],
    correctIndex: 0,
    explanation: "Els receptors GNSS no mesuren angles (triangulació), sinó distàncies a partir del temps que tarda el senyal de ràdio a viatjar del satèl·lit al receptor (trilateració)."
  },
  {
    id: "ex-m05-13",
    topic: 14,
    difficulty: "Mitjà",
    question: "Per què un receptor GNSS necessita captar com a mínim 4 satèl·lits simultàniament per obtenir una posició 3D fiable (latitud, longitud i altitud)?",
    options: [
      "Perquè cada satèl·lit només transmet una única coordenada geogràfica",
      "Perquè el quart satèl·lit actua sempre com a repetidor de veu d’emergència",
      "Perquè la ionosfera anul·la el senyal de dos dels quatre satèl·lits",
      "Perquè 3 satèl·lits determinen les coordenades X, Y, Z i el quart serveix per corregir el desfasament del rellotge de quars del receptor"
    ],
    correctIndex: 3,
    explanation: "Els satèl·lits porten rellotges atòmics molt precisos, però el receptor té un rellotge intern de quars amb error de sincronització; cal una quarta equació (quart satèl·lit) per resoldre les 4 incògnites: X, Y, Z i l’error de rellotge."
  },
  {
    id: "ex-m05-14",
    topic: 14,
    difficulty: "Mitjà",
    question: "Quina font d’error del GNSS es produeix quan el senyal del satèl·lit rebota en parets de roca, edificis o superfícies d’aigua abans d’arribar a l’antena del receptor?",
    options: [
      "Retard ionosfèric",
      "Deriva del rellotge atòmic",
      "Efecte multicamí (multipath)",
      "Error d’efemèrides"
    ],
    correctIndex: 2,
    explanation: "L’efecte multicamí (multipath) es dona quan els rebots fan que el senyal recorri un camí més llarg del real, provocant que el receptor calculi una distància superior i desplaci la posició."
  },
  {
    id: "ex-m05-15",
    topic: 14,
    difficulty: "Difícil",
    question: "Quines són les sis fonts d’error principals que afecten la precisió d’una mesura GNSS?",
    options: [
      "Ionosfera, humitat del sòl, soroll tèrmic, radiació gamma, pendent i orientació",
      "Ionosfera, troposfera, efemèrides, rellotge del satèl·lit, efecte multicamí i geometria dels satèl·lits (DOP)",
      "Magnetosfera, pressió baromètrica, declinació magnètica, efemèrides, datum i escala",
      "Vent solar, temperatura de la bateria, velocitat del vehicle, altitud, longitud i latitud"
    ],
    correctIndex: 1,
    explanation: "Les sis fonts d’error clàssiques del GNSS són: retard ionosfèric, retard troposfèric, errors d’efemèrides (òrbita), errors de rellotge del satèl·lit, efecte multicamí (rebots) i geometria desfavorable dels satèl·lits (DOP)."
  },
  {
    id: "ex-m05-16",
    topic: 14,
    difficulty: "Fàcil",
    question: "A la Cartografia Operativa d’Emergències (COE) a escala 1:25.000, a quants metres sobre el terreny correspon 1 centímetre mesurat al mapa?",
    options: [
      "250 metres",
      "25 metres",
      "100 metres",
      "2.500 metres"
    ],
    correctIndex: 0,
    explanation: "Una escala 1:25.000 significa que 1 cm al mapa equival a 25.000 cm a la realitat, és a dir, 250 metres."
  },
  {
    id: "ex-m05-17",
    topic: 14,
    difficulty: "Mitjà",
    question: "Segons la classificació de camins per a vehicles BRP a la cartografia COE, quines característiques defineixen un Camí Primari?",
    options: [
      "Amplada mínima de 3 metres en un sol sentit sense sobreamples",
      "Amplada inferior a 2,5 metres apta només per a vehicles tot terreny lleugers",
      "Amplada d’entre 3 i 5 metres, amb sobreamples cada 100-150 metres",
      "Amplada ≥ 6 metres, doble sentit de circulació sense necessitat de sobreamples, representat en groc continu"
    ],
    correctIndex: 3,
    explanation: "Els camins primaris de la COE tenen una amplada igual o superior a 6 metres, permeten el creuament de dos camions BRP i es representen amb traç groc continu."
  },
  {
    id: "ex-m05-18",
    topic: 14,
    difficulty: "Difícil",
    question: "En un Camí Secundari de la cartografia COE (amplada de 3 a 5 metres), cada quina distància disposa de sobreamples i quina és la distància màxima recomanada de circulació marxa enrere?",
    options: [
      "No disposa de sobreamples i no admet marxa enrere",
      "Sobreamples cada 50-75 m i marxa enrere màxima de 50 m",
      "Sobreamples cada 100-150 m i marxa enrere màxima de 150 m",
      "Sobreamples cada 300-400 m i marxa enrere màxima de 300 m"
    ],
    correctIndex: 2,
    explanation: "Els camins secundaris (3-5 m d’amplada) disposen de sobreamples o punts de creuament cada 100-150 metres i estableixen una distància màxima de marxa enrere de 150 metres per a camions BRP."
  },
  {
    id: "ex-m05-19",
    topic: 14,
    difficulty: "Fàcil",
    question: "Quina capacitat mínima ha de tenir un punt d’aigua per ser catalogat com a PAIF (Punt d’Aigua per a Incendis Forestals) a la cartografia COE?",
    options: [
      "Superior a 50 m³ (50.000 litres)",
      "Superior a 200 m³ (200.000 litres)",
      "Superior a 100 m³ (100.000 litres)",
      "Superior a 500 m³ (500.000 litres)"
    ],
    correctIndex: 1,
    explanation: "Un PAIF es defineix amb una capacitat superior a 200 m³ (200.000 litres), apte per a l’abastiment de camions i/o helicòpters."
  },
  {
    id: "ex-m05-20",
    topic: 14,
    difficulty: "Mitjà",
    question: "A la simbologia de punts d’aigua (PAIF) de la COE, què indica la lletra \"T\" situada sobre la icona del punt d’aigua?",
    options: [
      "Que és apte per a la càrrega d’helicòpters",
      "Que es tracta d’un punt d’aigua temporal que s’asseca a l’estiu",
      "Que disposa de hidrant subterrani amb sortida de 70 mm",
      "Que el punt d’aigua és de titularitat privada i requereix clau"
    ],
    correctIndex: 0,
    explanation: "La lletra \"T\" sobre el símbol del PAIF indica que el punt d’aigua permet l’operació de càrrega per a mitjans aeris (helicòpters)."
  },
  {
    id: "ex-m05-21",
    topic: 14,
    difficulty: "Mitjà",
    question: "Com s’interpreta el símbol d’un PAIF representat amb un quadrat ple (ombrejat/farcit) sobre fons groc al mapa COE?",
    options: [
      "Piscina particular apta només per a bombes portàtils",
      "Bassa descoberta de titularitat privada",
      "Punt d’aigua natural en riu o pantà",
      "Dipòsit cobert de titularitat pública"
    ],
    correctIndex: 3,
    explanation: "A la COE, el quadrat buit representa bassa/piscina, el triangle representa punt natural, el quadrat ple indica dipòsit cobert i el fons groc assenyala titularitat pública."
  },
  {
    id: "ex-m05-22",
    topic: 14,
    difficulty: "Fàcil",
    question: "Quines dimensions té un quadrant principal del Codi SOC (per exemple, \"22AP\") i en quantes seccions se subdivideix?",
    options: [
      "Quadrant de 10 × 10 km dividit en 100 seccions d’1 × 1 km",
      "Quadrant de 2 × 2 km dividit en 4 seccions d’1 × 1 km",
      "Quadrant de 5 × 5 km dividit en 25 seccions d’1 × 1 km numerades del 01 al 25",
      "Quadrant de 5 × 5 km dividit en 10 seccions de 500 × 500 m"
    ],
    correctIndex: 2,
    explanation: "Cada quadrant vermell del Codi SOC fa 5 × 5 km (identificat amb 2 números d’Oest a Est i 2 lletres de Nord a Sud) i es divideix en 25 quadrícules d’1 × 1 km numerades del 01 al 25."
  },
  {
    id: "ex-m05-23",
    topic: 14,
    difficulty: "Mitjà",
    question: "En un Codi SOC complet com \"22AP06\", en quin sentit es llegeixen els dos números inicials i les dues lletres que identifiquen el quadrant de 5 × 5 km?",
    options: [
      "Els 2 números indiquen la cota i les 2 lletres el municipi",
      "Els 2 números van d’Oest a Est i les 2 lletres de Nord a Sud",
      "Tant números com lletres augmenten sempre d’Est a Oest",
      "Els 2 números van de Nord a Sud i les 2 lletres d’Oest a Est"
    ],
    correctIndex: 1,
    explanation: "Al Codi SOC, els dos dígits inicials (ex. 22) progressen d’Oest a Est i les dues lletres (ex. AP) de Nord a Sud; les dues xifres finals (01 a 25) situen el quadrat d’1 × 1 km."
  },
  {
    id: "ex-m05-24",
    topic: 14,
    difficulty: "Mitjà",
    question: "En un Sistema d’Informació Geogràfica (SIG), quina diferència fonamental hi ha entre una capa vectorial i una capa ràster?",
    options: [
      "La capa vectorial utilitza punts, línies i polígons amb taula d’atributs; la ràster es basa en una matriu de cel·les o píxels amb un valor per cel·la",
      "No hi ha diferència tècnica, només canvia el nom segons si s’usa en QGIS o en ArcGIS",
      "La capa ràster només serveix per a xarxes de camins i la vectorial per a ortofotos aèries",
      "La capa vectorial perd resolució en fer zoom i la ràster manté sempre contorns infinits"
    ],
    correctIndex: 0,
    explanation: "El model vectorial representa entitats discretes (punts, línies, polígons) vinculades a bases de dades d’atributs, mentre que el model ràster divideix l’espai en una graella regular de píxels (MDE, ortofotos, mapes de pendents)."
  },
  {
    id: "ex-m05-25",
    topic: 14,
    difficulty: "Mitjà",
    question: "Quina eina d’anàlisi SIG utilitzaries per delimitar automàticament una zona de seguretat circular de 500 metres al voltant d’una fuita de mercaderies perilloses?",
    options: [
      "Una anàlisi de conca visual (viewshed)",
      "Una interpolació kriging",
      "Una xarxa d’isòcrones",
      "Un buffer (àrea d’influència)"
    ],
    correctIndex: 3,
    explanation: "Un buffer genera un polígon d’influència a una distància fixa al voltant d’un punt, línia o polígon, ideal per establir radis de seguretat NRBQ o cobertura d’hidrants."
  },
  {
    id: "ex-m05-26",
    topic: 14,
    difficulty: "Mitjà",
    question: "Què representa una capa d’isòcrones generada mitjançant l’anàlisi de xarxes d’un SIG en la planificació d’emergències?",
    options: [
      "Zones amb idèntica probabilitat de caiguda de llamps",
      "Regions visibles des d’una torre de guaita forestal",
      "Àrees o línies que indiquen el mateix temps d’arribada des d’un parc de bombers circulant per la xarxa viària",
      "Línies que uneixen punts amb la mateixa altitud topogràfica"
    ],
    correctIndex: 2,
    explanation: "Les isòcrones representen l’abast territorial en funció del temps de desplaçament (ex. 5, 10, 15 minuts) per la xarxa de carreteres i camins COE."
  },
  {
    id: "ex-m05-27",
    topic: 14,
    difficulty: "Mitjà",
    question: "Per a què serveix l’eina \"viewshed\" (conca visual) en un SIG aplicat a la gestió d’emergències i comunicacions?",
    options: [
      "Per suavitzar les corbes de nivell d’un mapa 1:25.000",
      "Per determinar quines zones del terreny són visibles (o tenen visió directa) des d’un punt elevat com una guaita o repetidor",
      "Per calcular el volum d’aigua d’un embassament",
      "Per convertir coordenades ED50 a ETRS89"
    ],
    correctIndex: 1,
    explanation: "L’anàlisi de conca visual (viewshed), a partir d’un Model Digital d’Elevacions (MDE), identifica les àrees visibles i les zones d’ombra des d’un punt d’observació o antena."
  },
  {
    id: "ex-m05-28",
    topic: 14,
    difficulty: "Fàcil",
    question: "Quins tres tipus bàsics de dades pot contenir un fitxer estàndard GPX (GPS Exchange Format) utilitzat en recerca i muntanya?",
    options: [
      "Waypoints (punts), tracks (traces enregistrades) i routes (rutes planificades)",
      "Píxels, bandes espectrals i metadades EXIF",
      "Vectors de vent, isòbares i temperatures",
      "Polígons cadastrals, referències fiscals i pendents"
    ],
    correctIndex: 0,
    explanation: "El format XML obert GPX emmagatzema punts d’interès (waypoints), recorreguts enregistrats punt a punt (tracks) i itineraris planificats (routes)."
  },
  {
    id: "ex-m05-29",
    topic: 14,
    difficulty: "Fàcil",
    question: "Si prenem una lectura amb brúixola cap a una columna de fum i obtenim un azimut de 115°, quin és el seu contraazimut (azimut invers)?",
    options: [
      "205°",
      "345°",
      "25°",
      "295°"
    ],
    correctIndex: 3,
    explanation: "El contraazimut es calcula sumant 180° si l’azimut és menor de 180°, o restant 180° si és major o igual a 180°. Com que 115° < 180°: 115° + 180° = 295°."
  },
  {
    id: "ex-m05-30",
    topic: 14,
    difficulty: "Mitjà",
    question: "Si des d’un punt elevat observem un vehicle sinistrat amb un azimut de 245°, quin rumb hauria de seguir un equip situat al vehicle per tornar directament cap a nosaltres?",
    options: [
      "295°",
      "115°",
      "65°",
      "155°"
    ],
    correctIndex: 2,
    explanation: "Com que 245° ≥ 180°, el contraazimut es calcula restant 180°: 245° − 180° = 65°."
  },
  {
    id: "ex-m05-31",
    topic: 14,
    difficulty: "Mitjà",
    question: "Com s’indica a la cartografia COE un Camí Terciari apte per a vehicles de bombers?",
    options: [
      "Amplada ≥ 6 metres, doble sentit de circulació",
      "Amplada ≥ 3 metres en un sol sentit, sense sobreamples regulars",
      "Amplada de 3 a 5 metres amb sobreamples obligatoris",
      "Camí de ferradura no transitable per vehicles de quatre rodes"
    ],
    correctIndex: 1,
    explanation: "Els camins terciaris tenen una amplada mínima de 3 metres en un sol sentit de circulació, sense les condicions de creuament ni sobreamples dels primaris i secundaris."
  },
  {
    id: "ex-m05-32",
    topic: 14,
    difficulty: "Difícil",
    question: "Quina diferència hi ha entre la declinació magnètica i la convergència de meridians a l’hora de treballar amb mapa UTM i brúixola?",
    options: [
      "La declinació magnètica és l’angle entre el Nord geogràfic i el Nord magnètic; la convergència de meridians és l’angle entre el Nord geogràfic i el Nord de la quadrícula UTM",
      "La declinació magnètica és constant a tot el planeta (0°) i la convergència només afecta l’equador",
      "La convergència de meridians es mesura només en datum ED50 i desapareix en ETRS89",
      "Són termes sinònims per referir-se a la desviació provocada pel ferro del camió"
    ],
    correctIndex: 0,
    explanation: "Existeixen tres Nords: geogràfic (veritable), magnètic (brúixola) i de quadrícula (eix Y del mapa UTM). La declinació separa el geogràfic del magnètic, mentre que la convergència separa el geogràfic del de quadrícula."
  },
  {
    id: "ex-m05-33",
    topic: 14,
    difficulty: "Mitjà",
    question: "En un mapa topogràfic, què indica un fort acostament entre les corbes de nivell consecutives?",
    options: [
      "La presència obligatòria d’un curs d’aigua navegable",
      "Una zona totalment plana o altiplà",
      "Un error d’impressió en l’equidistància",
      "Un pendent molt pronunciat o cinglera"
    ],
    correctIndex: 3,
    explanation: "Com que el desnivell vertical entre dues corbes consecutives és constant (equidistància), com més juntes apareixen en planta, menor és la distància horitzontal i més fort és el pendent."
  },
  {
    id: "ex-m05-34",
    topic: 14,
    difficulty: "Mitjà",
    question: "Quina utilitat té la funció d’intersecció o càlcul d’azimuts creuats (triangulació topogràfica clàssica) en la localització d’un incendi forestal des de dues guaites?",
    options: [
      "Permet determinar la superfície cremada exactament en hectàrees sense GPS",
      "Serveix per calcular el pendent del terreny sense corbes de nivell",
      "Permet situar el punt exacte de la columna de fum sobre el mapa on es tallen les dues visuals preses des de punts coneguts",
      "Només funciona si les dues guaites es troben a la mateixa cota d’altitud"
    ],
    correctIndex: 2,
    explanation: "Traçant sobre el mapa els azimuts observats des de dues o més estacions de posició coneguda, el punt d’intersecció de les línies indica la ubicació aproximada del focus."
  },
  {
    id: "ex-m05-35",
    topic: 15,
    difficulty: "Fàcil",
    question: "Quin tipus d’esforç pateix principalment un pilar vertical sotmès a les càrregues centrades dels forjats superiors?",
    options: [
      "Torsió",
      "Compressió",
      "Cisallament pur",
      "Tracció pura"
    ],
    correctIndex: 1,
    explanation: "Els elements verticals portants (pilars, murs de càrrega) treballen fonamentalment a compressió en transmetre les càrregues gravitatòries cap als fonaments."
  },
  {
    id: "ex-m05-36",
    topic: 15,
    difficulty: "Mitjà",
    question: "Què és el vinclament (pandeig) i en quins elements estructurals es manifesta de manera crítica?",
    options: [
      "És una deformació lateral sobtada d’elements esvelts sotmesos a compressió axial, com els pilars metàl·lics o de fusta",
      "És la rotació d’una biga en voladís per càrrega asimètrica",
      "És el lliscament d’un mur de contenció sobre el terreny",
      "És l’esquerdament per retracció del formigó fresc durant el curat"
    ],
    correctIndex: 0,
    explanation: "El vinclament és un fenomen d’inestabilitat elàstica que fa que una peça esvelta comprimida axialment s’arquegi lateralment i col·lapsi abans d’assolir la seva resistència màxima a compressió."
  },
  {
    id: "ex-m05-37",
    topic: 15,
    difficulty: "Mitjà",
    question: "En una biga horitzontal simplement recolzada als seus dos extrems i sotmesa a una càrrega vertical cap avall, on es localitzen les tensions de compressió i de tracció degudes a la flexió?",
    options: [
      "Compressió a la fibra inferior i tracció a la fibra superior",
      "Tracció a tota la secció de la biga per igual",
      "Compressió als extrems i torsió al centre de la llum",
      "Compressió a la fibra superior i tracció a la fibra inferior"
    ],
    correctIndex: 3,
    explanation: "En una biga biapoiada que flecta cap avall (panxa avall), la part superior s’escurça (compressió) i la part inferior s’estira (tracció); per això l’armadura principal d’acer es col·loca a la part inferior."
  },
  {
    id: "ex-m05-38",
    topic: 15,
    difficulty: "Mitjà",
    question: "A diferència d’una biga biapoiada, on s’ha de col·locar l’armadura principal d’acer per resistir la tracció en un balcó o biga en voladís?",
    options: [
      "Únicament al centre geomètric (fibra neutra)",
      "Els balcons de formigó no pateixen tracció i no porten acer",
      "A la part superior de la llosa del balcó",
      "A la part inferior de la llosa del balcó"
    ],
    correctIndex: 2,
    explanation: "Un voladís es corba cap avall des de l’encastament: la cara superior s’estira (tracció) i la inferior es comprimeix, per la qual cosa les barres d’acer principals van a la part superior."
  },
  {
    id: "ex-m05-39",
    topic: 15,
    difficulty: "Fàcil",
    question: "En quina zona d’una biga biapoiada són màxims els esforços tallants (cisallament) i com s’acostumen a absorbir en formigó armat?",
    options: [
      "Només a la cara superior, mitjançant capes de morter",
      "A prop dels suports o extrems, mitjançant estreps verticals o inclinats d’acer",
      "Al centre de la biga, mitjançant formigó en massa",
      "A la fibra neutra, mitjançant jàsseres metàl·liques externes"
    ],
    correctIndex: 1,
    explanation: "L’esforç tallant és màxim a les zones properes als suports de la biga i es resisteix mitjançant els estreps (cercos) d’acer que abracen les barres longitudinals."
  },
  {
    id: "ex-m05-40",
    topic: 15,
    difficulty: "Mitjà",
    question: "Per què es combina el formigó amb l’acer per fabricar formigó armat?",
    options: [
      "Perquè el formigó resisteix molt bé la compressió però molt poc la tracció, mentre que l’acer aporta una elevada resistència a la tracció i té un coeficient de dilatació tèrmica similar",
      "Perquè el formigó evita que l’acer s’escalfi fins i tot a 1.200 °C durant hores",
      "Perquè l’acer només aporta pes per evitar que l’edifici s’aixequi amb el vent",
      "Perquè el formigó resisteix millor la tracció que la compressió"
    ],
    correctIndex: 0,
    explanation: "El formigó suporta alts valors de compressió (~1.000 kg/cm² en resistències altes, habitualment 250-350 kg/cm² en obra) però falla fàcilment a tracció (<25 kg/cm²). L’acer absorbeix les traccions i comparteix coeficient de dilatació tèrmica."
  },
  {
    id: "ex-m05-41",
    topic: 15,
    difficulty: "Difícil",
    question: "Quina és la diferència principal entre el formigó armat convencional i el formigó pretensat?",
    options: [
      "El formigó pretensat només utilitza fibres de vidre en lloc d’acer",
      "El formigó pretensat té menor resistència i només s’usa en envans interiors",
      "El formigó pretensat no conté aigua en la seva mescla",
      "En el formigó pretensat es tesen cables o tendrons d’acer d’alta resistència abans que entri en càrrega per introduir una compressió prèvia al formigó i evitar fissures per tracció"
    ],
    correctIndex: 3,
    explanation: "El pretensat (i posttesat) introdueix un estat previ de compressió mitjançant cables tesats que compensa les futures traccions de servei, permetent grans llums i menor fissuració."
  },
  {
    id: "ex-m05-42",
    topic: 15,
    difficulty: "Fàcil",
    question: "Entorn de quina temperatura crítica l’acer estructural sense protecció perd aproximadament el 50 % de la seva resistència i rigidesa, augmentant dràsticament el risc de col·lapse?",
    options: [
      "1.200 °C",
      "150 °C",
      "500 °C",
      "300 °C"
    ],
    correctIndex: 2,
    explanation: "Al voltant dels 500 °C (500-550 °C), l’acer estructural perd prop de la meitat del seu límit elàstic i mòdul d’elasticitat, fent molt probable el vinclament i el col·lapse si està carregat."
  },
  {
    id: "ex-m05-43",
    topic: 15,
    difficulty: "Mitjà",
    question: "Quin efecte mecànic perillós provoca la dilatació tèrmica d’una biga metàl·lica sense protecció durant un incendi en una nau industrial?",
    options: [
      "Es contreu i estira els murs cap a l’interior des del primer minut",
      "S’allarga longitudinalment i pot empènyer cap enfora els murs de càrrega o pilars perimetrals, provocant el seu esfondrament",
      "Es transforma en fosa fràgil instantàniament als 100 °C",
      "No es dilata perquè els suports impedeixen qualsevol variació de longitud"
    ],
    correctIndex: 1,
    explanation: "L’acer té un coeficient de dilatació elevat: en escalfar-se, les bigues llargues s’allarguen i exerceixen empentes horitzontals molt fortes contra els murs de tancament o càrrega, podent-los tombar cap a l’exterior."
  },
  {
    id: "ex-m05-44",
    topic: 15,
    difficulty: "Mitjà",
    question: "Com es comporta una peça de fusta massissa de gran secció (bigues gruixudes) davant d’un incendi estructural?",
    options: [
      "Forma una crosta superficial carbonitzada que actua d’aïllant tèrmic i retarda la pèrdua de resistència del nucli interior sa",
      "Es fon a 350 °C sense produir flames",
      "Perd tota la seva resistència a partir dels 100 °C per evaporació instantània",
      "Col·lapsa més ràpidament que un perfil d’acer desprotegit de la mateixa capacitat portant"
    ],
    correctIndex: 0,
    explanation: "La fusta gruixuda carbonitza progressivament (~0,6-0,7 mm/min); aquesta capa de carbó té baixa conductivitat tèrmica i protegeix la secció interior, mantenint una resistència previsible durant força temps."
  },
  {
    id: "ex-m05-45",
    topic: 15,
    difficulty: "Fàcil",
    question: "Quina afirmació descriu millor el comportament mecànic de les estructures de fàbrica (pedra, maó massís, tàpia)?",
    options: [
      "Suporten grans moments torsors sense necessitat de contraforts",
      "Resisteixen molt bé la tracció però molt malament la compressió",
      "Són completament elàstiques i immunes als assentaments diferencials",
      "Resisteixen bé la compressió però tenen una resistència molt baixa a la tracció i a les empentes laterals"
    ],
    correctIndex: 3,
    explanation: "Els murs de fàbrica treballen molt bé a compressió, però fallen fàcilment davant esforços de tracció, flexió o empentes horitzontals importants."
  },
  {
    id: "ex-m05-46",
    topic: 15,
    difficulty: "Mitjà",
    question: "En un edifici antic amb murs de càrrega, quina funció compleixen els forjats unidireccionals (biguetes i revoltons) respecte a l’estabilitat dels murs?",
    options: [
      "Només serveixen per separar acústicament les plantes",
      "Transmeten tot el pes exclusivament a la façana principal",
      "Actuen com a diafragma rígid que lliga els murs i evita que s’obrin o vinclin lateralment",
      "Redueixen la resistència a compressió del mur en un 50 %"
    ],
    correctIndex: 2,
    explanation: "Els forjats arriostren horitzontalment els murs de càrrega i reparteixen les càrregues verticals; si un incendi destrueix un forjat, el mur queda més esvelt i amb risc de vinclament."
  },
  {
    id: "ex-m05-47",
    topic: 15,
    difficulty: "Mitjà",
    question: "Quin element d’una volta o d’un arc de fàbrica rep les empentes horitzontals inclinades que tendeixen a obrir-lo pels costats?",
    options: [
      "El trasdós superior",
      "Els estreps, murs gruixuts o contraforts laterals",
      "L’armadura de repartiment superior",
      "La clau central"
    ],
    correctIndex: 1,
    explanation: "Els arcs i voltes transformen les càrregues verticals en empentes inclinades cap a fora que han de ser contrarestades per estreps, contraforts o tirants metàl·lics."
  },
  {
    id: "ex-m05-48",
    topic: 15,
    difficulty: "Difícil",
    question: "Què és la \"volta catalana\" (o volta de maó de pla) molt present en edificis històrics i masies de Catalunya?",
    options: [
      "Una volta lleugera construïda amb maons prims (rajols) col·locats de pla i units amb guix o morter ràpid en diverses fulles",
      "Un sostre fals suspès amb cables d’acer pretensat",
      "Una volta pesant de formigó en massa abocat sobre encastats de ferro",
      "Una coberta inclinada formada per encavallades d’acer laminat"
    ],
    correctIndex: 0,
    explanation: "La volta catalana utilitza maons prims col·locats de pla amb guix (sense necessitat d’un cimbre complet) i sovint es dobla amb una o dues capes addicionals amb morter de ciment o calç."
  },
  {
    id: "ex-m05-49",
    topic: 15,
    difficulty: "Mitjà",
    question: "En una encavallada (cerxa) triangular clàssica de fusta per a una coberta inclinada, quin element horitzontal inferior treballa a tracció per evitar que els parells s’obrin?",
    options: [
      "El pendoló central",
      "La corretja de carener",
      "El tornapuntes",
      "El tirant"
    ],
    correctIndex: 3,
    explanation: "El tirant és la peça horitzontal inferior de l’encavallada que treballa a tracció tancant el triangle i absorbint les empentes cap enfora dels parells inclinats."
  },
  {
    id: "ex-m05-50",
    topic: 15,
    difficulty: "Mitjà",
    question: "Quina patologia constructiva típica de les biguetes prefabricades de formigó fabricades entre els anys 50 i 70 a Catalunya provoca una transformació mineralògica amb augment de porositat i forta pèrdua de resistència en presència d’humitat i calor?",
    options: [
      "Reacció àrids-àlcali per gelades",
      "Eflorescència salina superficial",
      "Aluminosi (degradació del ciment aluminós)",
      "Carbonatació alcalina"
    ],
    correctIndex: 2,
    explanation: "L’aluminosi es produeix per la conversió dels aluminats càlcics hexagonals en cúbics en ciments aluminosos exposats a humitat i temperatura, perdent resistència i afavorint la corrosió de les armadures."
  },
  {
    id: "ex-m05-51",
    topic: 15,
    difficulty: "Mitjà",
    question: "Quin signe visual a la superfície d’una biga o pilar de formigó armat indica habitualment la corrosió avançada de les armadures interiors?",
    options: [
      "Esquerdes transversals únicament a 90° al mig del pilar",
      "Fissures longitudinals paral·leles a les barres d’acer amb despreniment del recobriment de formigó (spalling) i taques d’òxid",
      "L’aparició de taques blanques de calç sense fissures",
      "Un augment de la duresa superficial del formigó"
    ],
    correctIndex: 1,
    explanation: "Quan l’acer s’oxida, el seu volum augmenta diverses vegades, generant pressions internes que esquerdar longitudinalment i fan saltar el recobriment de formigó."
  },
  {
    id: "ex-m05-52",
    topic: 15,
    difficulty: "Difícil",
    question: "Quina és la causa més probable d’unes esquerdes inclinades a 45° en un mur de càrrega o envà que comencen prop d’una cantonada o obertura de finestra?",
    options: [
      "Un assentament diferencial de la fonamentació o un esforç tallant excessiu",
      "Retracció tèrmica de la pintura plàstica",
      "Un excés d’aïllament tèrmic a la coberta",
      "La presència de fongs xilòfags al sostre"
    ],
    correctIndex: 0,
    explanation: "Les esquerdes a 45° en murs de fàbrica són característiques de moviments o assentaments diferencials del terreny/fonaments (o d’esforços tallants importants)."
  },
  {
    id: "ex-m05-53",
    topic: 15,
    difficulty: "Mitjà",
    question: "En una inspecció post-incendi o d’emergència d’un pilar de formigó armat, què indica l’aparició de fissures verticals fines al llarg del fust del pilar acompanyades d’esclats laterals?",
    options: [
      "Una patologia estètica sense repercussió estructural",
      "Que la fonamentació s’està aixecant per pressió freàtica",
      "Que el pilar s’està assecant correctament",
      "Un risc imminent d’esgotament per compressió / vinclament del pilar"
    ],
    correctIndex: 3,
    explanation: "Les fissures verticals en pilars sotmesos a compressió són un signe d’alarma greu (aplastament transversal del formigó comprimit o inici de vinclament) que requereix apuntalament i desallotjament preventiu."
  },
  {
    id: "ex-m05-54",
    topic: 15,
    difficulty: "Fàcil",
    question: "Com s’anomena la biga principal sobre la qual es recolzen les biguetes d’un forjat o altres bigues secundàries?",
    options: [
      "Llinda",
      "Revoltó",
      "Jàssera (o biga mestra)",
      "Sòcol"
    ],
    correctIndex: 2,
    explanation: "La jàssera és la biga principal que recull les càrregues de les biguetes o bigues secundàries i les transmet als pilars o murs de càrrega."
  },
  {
    id: "ex-m05-55",
    topic: 15,
    difficulty: "Fàcil",
    question: "Quin tipus d’esforç apareix quan dues forces iguals i de sentit contrari actuen seguint el mateix eix intentant estirar o allargar una peça?",
    options: [
      "Compressió",
      "Tracció",
      "Torsió",
      "Flexió"
    ],
    correctIndex: 1,
    explanation: "La tracció tendeix a estirar la peça en la direcció de les forces aplicades (per exemple, en un tirant metàl·lic o un cable d’ascensor)."
  },
  {
    id: "ex-m05-56",
    topic: 15,
    difficulty: "Mitjà",
    question: "Quina característica defineix les \"pantalles estructurals\" de formigó armat en un edifici en altura?",
    options: [
      "Són murs de formigó armat de gran rigidesa, sovint situats al nucli d’escales i ascensors, per resistir accions horitzontals de vent i sisme",
      "Són plaques solars integrades a la coberta",
      "Són lloses de fonamentació superficials de menys de 10 cm",
      "Són envans lleugers de guix laminat sense funció portant"
    ],
    correctIndex: 0,
    explanation: "Les pantalles estructurals aporten una gran rigidesa lateral a l’edifici davant esforços horitzontals (vent i sisme) i habitualment envolten els nuclis verticals de comunicació."
  },
  {
    id: "ex-m05-57",
    topic: 15,
    difficulty: "Mitjà",
    question: "Quin efecte té el regat directe amb aigua freda sobre elements de pedra natural molt calents o sobre ferro colat durant un incendi estructural?",
    options: [
      "Neutralitza la carbonatació del formigó",
      "Millora la seva resistència mecànica un 20 %",
      "Impedeix la dilatació tèrmica de manera gradual sense danys",
      "Pot provocar un xoc tèrmic amb fissuració sobtada, esclat superficial (spalling) o fractura fràgil"
    ],
    correctIndex: 3,
    explanation: "El refredament brusc amb aigua sobre materials molt calents i fràgils (pedra, fosa/ferro colat o formigó sobreescalfat) genera contraccions diferencials que poden causar fractures o esclats."
  },
  {
    id: "ex-m05-58",
    topic: 15,
    difficulty: "Difícil",
    question: "Què indica una coloració rosada persistent en el formigó després d’un incendi estructural?",
    options: [
      "Que el formigó no ha superat els 100 °C",
      "Que s’ha utilitzat ciment blanc decoratiu",
      "Que el formigó ha assolit temperatures superiors als 300 °C (aprox. 300-600 °C), amb deshidratació i pèrdua significativa de resistència",
      "Que l’incendi s’ha extingit exclusivament amb escuma AFFF"
    ],
    correctIndex: 2,
    explanation: "L’escalfament del formigó per sobre d’uns 300 °C oxida compostos de ferro dels àrids i provoca un canvi de color cap al rosat/vermellós, senyal de degradació tèrmica i pèrdua de resistència."
  },
  {
    id: "ex-m05-59",
    topic: 15,
    difficulty: "Mitjà",
    question: "Com s’anomena l’element horitzontal que salva el buit superior d’una porta o finestra per sostenir el mur que hi ha al damunt?",
    options: [
      "Ampit",
      "Llinda",
      "Biga riostra",
      "Brancal"
    ],
    correctIndex: 1,
    explanation: "La llinda és la peça horitzontal superior (de fusta, pedra, acer o formigó) que suporta les càrregues del mur sobre una obertura."
  },
  {
    id: "ex-m05-60",
    topic: 15,
    difficulty: "Fàcil",
    question: "En la classificació de les càrregues que actuen sobre una estructura, a quin grup pertanyen el pes propi dels forjats, els pilars i els tancaments fixos?",
    options: [
      "Càrregues permanents (accions gravitatòries fixes)",
      "Càrregues dinàmiques d’impacte",
      "Càrregues variables (sobrecàrregues d’ús)",
      "Càrregues accidentals"
    ],
    correctIndex: 0,
    explanation: "Les càrregues permanents són aquelles que actuen de forma contínua durant tota la vida útil de l’edifici (pes propi de l’estructura, paviments, envans fixos)."
  },
  {
    id: "ex-m05-61",
    topic: 15,
    difficulty: "Mitjà",
    question: "Quin esforç actua principalment sobre un eix de transmissió o sobre una biga de vora que suporta un voladís perpendicular sense suport directe?",
    options: [
      "Compressió axial pura",
      "Tracció pura",
      "Vinclament lateral",
      "Torsió"
    ],
    correctIndex: 3,
    explanation: "La torsió tendeix a retorçar una peça al voltant del seu eix longitudinal, com passa en bigues de vora on encasten lloses en voladís."
  },
  {
    id: "ex-m05-62",
    topic: 15,
    difficulty: "Mitjà",
    question: "Quin tipus de coberta té major risc d’acumulació de càrregues d’aigua (embassament) durant una tempesta intensa o una extinció prolongada si s’embussen els embornals?",
    options: [
      "Coberta en dents de serra",
      "Coberta de pissarra amb fort pendent",
      "Coberta plana (terrat) amb petril perimetral",
      "Coberta inclinada a dues aigües de teula àrab"
    ],
    correctIndex: 2,
    explanation: "Les cobertes planes amb petril perimetral poden acumular grans volums d’aigua (10 cm d’alçada equivalen a 100 kg/m²), podent superar la sobrecàrrega de càlcul i provocar el col·lapse del forjat."
  },
  {
    id: "ex-m05-63",
    topic: 15,
    difficulty: "Difícil",
    question: "En les naus industrials modernes construïdes amb estructura metàl·lica lleugera o bigues prefabricades de formigó sense sectorització, quin comportament és habitual en un incendi desenvolupat?",
    options: [
      "Les bigues prefabricades no pateixen mai dilatació tèrmica",
      "La coberta metàl·lica lleugera col·lapsa ràpidament cap a l’interior en pocs minuts per pèrdua de resistència de les corretges i encavallades d’acer",
      "Els pòrtics resisteixen més de 4 hores sense deformar-se",
      "Els pilars s’expandeixen verticalment i aixequen la coberta sense trencar-la"
    ],
    correctIndex: 1,
    explanation: "Les cobertes metàl·liques lleugeres sense protecció passiva assoleixen ràpidament la temperatura crítica de l’acer (~500 °C), provocant un col·lapse ràpid i perillós per als equips interiors."
  },
  {
    id: "ex-m05-64",
    topic: 15,
    difficulty: "Mitjà",
    question: "Què és una sabata (o fonament superficial) en la base d’un pilar?",
    options: [
      "Un element eixamplat de formigó que reparteix la càrrega concentrada del pilar sobre una superfície més gran de terreny per no superar-ne la tensió admissible",
      "Un revestiment decoratiu de marbre al vestíbul",
      "Una junta elàstica entre dues bigues de coberta",
      "Un pilar metàl·lic adossat a un mur de pedra"
    ],
    correctIndex: 0,
    explanation: "La sabata transmet i distribueix les càrregues del pilar al terreny amb una pressió inferior a la resistència admissible del sòl."
  },
  {
    id: "ex-m05-65",
    topic: 15,
    difficulty: "Mitjà",
    question: "Com es coneixen les fissures fines que apareixen a la cara inferior del centre d’una biga de formigó armat per excés de càrrega o insuficiència d’armadura longitudinal?",
    options: [
      "Fissures horitzontals a les cantonades superiors",
      "Esquerdes per gelada externa",
      "Fissures de retracció superficial",
      "Fissures verticals de flexió que s’obren per la part inferior i pugen cap a la fibra neutra"
    ],
    correctIndex: 3,
    explanation: "Com que al centre de la biga biapoiada la flexió genera tracció a la cara inferior, les fissures per excés de flexió neixen verticalment a sota i progressen cap amunt."
  },
  {
    id: "ex-m05-66",
    topic: 15,
    difficulty: "Fàcil",
    question: "Com s’anomena un pilar que es troba parcialment adossat o embegut dins d’un mur de càrrega per reforçar-lo?",
    options: [
      "Voladís",
      "Mènsula",
      "Pilastra",
      "Jàssera"
    ],
    correctIndex: 2,
    explanation: "Una pilastra és un pilar adossat o integrat en un mur que reforça la capacitat portant del pany de paret."
  },
  {
    id: "ex-m05-67",
    topic: 15,
    difficulty: "Difícil",
    question: "Quina diferència hi ha entre una estructura isostàtica i una estructura hiperestàtica davant la fallada local d’un dels seus suports o elements?",
    options: [
      "L’estructura isostàtica té més suports dels estrictament necessaris i redistribueix càrregues fàcilment",
      "L’estructura isostàtica té el nombre mínim de lligams per a l’equilibri, de manera que la fallada d’un element provoca el col·lapse immediat del mecanisme; la hiperestàtica pot redistribuir esforços temporalment",
      "Les estructures hiperestàtiques només es fan de fusta",
      "No hi ha cap diferència en cas d’incendi o sisme"
    ],
    correctIndex: 1,
    explanation: "Les estructures hiperestàtiques disposen de grau d’hiperestaticitat (vincles redundants) que permeten redistribuir càrregues cap a altres camins abans del col·lapse total, a diferència de les isostàtiques."
  },
  {
    id: "ex-m05-68",
    topic: 16,
    difficulty: "Fàcil",
    question: "Abans de realitzar qualsevol maniobra manual de rescat en un ascensor amb persones atrapades, quina és la primera actuació elèctrica obligatòria a la sala de màquines o quadre de maniobra?",
    options: [
      "Desconnectar l’interruptor general de força de l’ascensor mantenint, si és independent, l’enllumenat de cabina i del forat",
      "Tallar l’escomesa elèctrica de tot l’edifici fins i tot si hi ha altres ascensors",
      "Desbloquejar directament les portes de planta amb la clau triangular abans de parar el motor",
      "Premer el botó de crida de la planta baixa repetidament"
    ],
    correctIndex: 0,
    explanation: "Cal tallar l’alimentació de força (interruptor general de força de l’ascensor) per evitar arrencades sobtades i accidents durant la maniobra, preservant la llum si té circuit separat."
  },
  {
    id: "ex-m05-69",
    topic: 16,
    difficulty: "Mitjà",
    question: "En un ascensor elèctric convencional amb sala de màquines, com es duu a terme la maniobra manual de rescat per portar la cabina fins a la planta més propera?",
    options: [
      "Forçant les portes de la cabina des de l’interior amb una palanca",
      "Obrint una vàlvula hidràulica de descens fins que baixi per gravetat",
      "Tallant els cables de tracció i deixant que actuï el paracaigudes",
      "Accionant la palanca d’obertura del fre electromecànic de forma intermitent i girant el volant d’inèrcia si cal, controlant les marques del cable fins a quedar a nivell de planta"
    ],
    correctIndex: 3,
    explanation: "En ascensors elèctrics, s’allibera suaument i intermitentment el fre mentre es controla el moviment (sovint ajudat pel volant d’inèrcia) fins alinear la marca dels cables amb el nivell de planta."
  },
  {
    id: "ex-m05-70",
    topic: 16,
    difficulty: "Mitjà",
    question: "En un ascensor hidràulic, com es fa baixar la cabina fins a una planta inferior durant una maniobra de rescat?",
    options: [
      "Girant el volant d’inèrcia del motor elèctric",
      "Desendollant les bateries d’emergència de la cabina",
      "Accionant la vàlvula manual de descens d’emergència a la centraleta hidràulica per deixar retornar l’oli al dipòsit de manera controlada",
      "Pujant sobre el sostre de la cabina per fer contrapès"
    ],
    correctIndex: 2,
    explanation: "Els ascensors hidràulics baixen per gravetat en obrir progressivament la vàlvula manual de baixada d’emergència (solenoide o cargol manual) que deixa passar l’oli del pistó al tanc."
  },
  {
    id: "ex-m05-71",
    topic: 16,
    difficulty: "Difícil",
    question: "Si en un ascensor hidràulic la cabina ha quedat encallada per sota de la planta més baixa (o s’ha d’elevar lleugerament per alliberar els ocupants), de quin element disposa la centraleta hidràulica?",
    options: [
      "D’un motor dièsel d’arrencada manual",
      "D’una bomba manual de pistó que permet impulsar oli cap al cilindre per fer pujar la cabina",
      "En els ascensors hidràulics és impossible fer pujar la cabina manualment",
      "D’un contrapès auxiliar que s’ha de carregar amb sacs de sorra"
    ],
    correctIndex: 1,
    explanation: "Les centraletes dels ascensors hidràulics incorporen una bomba manual per injectar oli al pistó i elevar la cabina uns centímetres o fins a la planta superior."
  },
  {
    id: "ex-m05-72",
    topic: 16,
    difficulty: "Mitjà",
    question: "Per què mai no s’han d’obrir les portes de planta amb la clau triangular per evacuar ocupants quan la cabina es troba molt desnivellada respecte al replà?",
    options: [
      "Pel greu risc de caiguda al buit pel forat de l’ascensor per sota de la cabina o d’esclafament si es restableix el corrent",
      "Perquè les portes de cabina només s’obren amb clau anglesa",
      "Perquè la clau triangular es trenca si no està alineada",
      "Perquè s’activa automàticament l’extinció per gasos de la sala de màquines"
    ],
    correctIndex: 0,
    explanation: "Si la cabina queda molt per sobre o per sota del replà, queda obert un buit cap al fossat per on una persona pot caure en intentar sortir; cal anivellar la cabina abans d’obrir."
  },
  {
    id: "ex-m05-73",
    topic: 16,
    difficulty: "Mitjà",
    question: "En un ascensor elèctric sense sala de màquines (MRL - Machine Room-Less), on se situa habitualment el quadre de maniobra d’emergència per fer el rescat?",
    options: [
      "Sempre al soterrani, dins del fossat de l’ascensor",
      "Al terrat exterior sense protecció",
      "Dins de la pròpia cabina darrere del mirall",
      "En un armari encastat al replà de l’última planta (o planta definida), amb comandament elèctric de socors alimentat per bateria/SAI i frenada controlada"
    ],
    correctIndex: 3,
    explanation: "Els ascensors MRL integren la màquina dins del forat i ubiquen l’armari de maniobra i rescat al marc o paret d’una planta (habitualment l’última)."
  },
  {
    id: "ex-m05-74",
    topic: 16,
    difficulty: "Fàcil",
    question: "En una obertura d’habitatge per possible persona caiguda a l’interior, quin criteri general s’ha d’aplicar en triar la tècnica d’accés?",
    options: [
      "Trencar sempre el marc de la porta amb el separador hidràulic",
      "Esperar obligatòriament un serraller privat encara que hi hagi risc vital imminent",
      "Prioritzar la tècnica que permeti accedir amb la rapidesa que exigeix la urgència però causant el mínim dany possible (ex. finestra accessible, radiografia si no hi ha clau passada, extractor de bombí)",
      "Utilitzar sempre la serra radial des del primer segon"
    ],
    correctIndex: 2,
    explanation: "Cal adequar el mètode a la urgència vital: si és possible, s’utilitzen tècniques netes (accedir per finestra/balcó o obrir sense dany) i, si la porta té voltes de clau i hi ha urgència, tècniques ràpides sobre el bombí o pany."
  },
  {
    id: "ex-m05-75",
    topic: 16,
    difficulty: "Mitjà",
    question: "Quan funciona eficaçment la tècnica de la làmina plàstica (o radiografia) per obrir la porta d’un habitatge?",
    options: [
      "Únicament en portes corredisses de vidre temperat",
      "Només quan la porta està tancada \"de cop\" (únicament amb el pestell o llengüeta bisellada, sense haver passat les voltes de clau)",
      "Sempre que la porta tingui pany de seguretat amb tres voltes de clau passades",
      "En portes blindades amb pestell antitarja i marc metàl·lic encastat"
    ],
    correctIndex: 1,
    explanation: "La làmina flexible només pot empènyer el bisell del pestell si la clau no s’ha girat i no hi ha pestell antitarja o galga ajustada."
  },
  {
    id: "ex-m05-76",
    topic: 16,
    difficulty: "Mitjà",
    question: "Quina eina específica de serralleria d’emergència permet arrencar o fracturar el cilindre (bombí) d’una porta quan té les voltes de clau passades?",
    options: [
      "L’extractor de bombins (o \"campana\") amb cargol d’extracció",
      "La clau triangular d’ascensors",
      "El tallacinturons d’automoció",
      "La cunya de fusta de motoserrista"
    ],
    correctIndex: 0,
    explanation: "L’extractor de bombins cargola un cargol d’acer endurit al rotor del cilindre i, mitjançant una campana de suport, el parteix pel punt feble del cargol de fixació."
  },
  {
    id: "ex-m05-77",
    topic: 16,
    difficulty: "Mitjà",
    question: "Si hem d’obrir un habitatge on no hi ha cap testimoni ni sol·licitant present al lloc (per exemple, avís d’un veí per olor de cremat o silenci sospitós d’una persona gran), quina actuació complementària és recomanable?",
    options: [
      "Canviar el pany i quedar-nos les claus al parc",
      "No intervenir mai si no hi ha un familiar directe",
      "Entrar, inspeccionar i marxar sense deixar cap nota ni avisar ningú",
      "Sol·licitar la presència de la força policial (Mossos d’Esquadra o Policia Local) perquè aixequi acta i custodiï l’habitatge un cop obert"
    ],
    correctIndex: 3,
    explanation: "Davant d’obertures sense titular present, la coordinació amb la policia garanteix la cobertura legal de l’entrada per estat de necessitat i la posterior custòdia o tancament de l’immoble."
  },
  {
    id: "ex-m05-78",
    topic: 16,
    difficulty: "Fàcil",
    question: "En un sanejament de façana o coberta realitzat des de la cistella d’una autoescala automàtica (AEA), on s’ha de posicionar sempre la cistella respecte a l’element constructiu inestable?",
    options: [
      "A 10 metres de distància llançant aigua a pressió",
      "Just a sota de l’element per recollir els fragments amb la cistella",
      "Per sobre o lateralment respecte a l’element inestable, mai a sota de la seva vertical de caiguda",
      "Recolzada fermament contra la cornisa inestable per subjectar-la"
    ],
    correctIndex: 2,
    explanation: "La cistella de l’AEA s’ha de situar sempre per sobre o al lateral de l’element a sanejar, evitant que una caiguda imprevista impacti sobre els bombers o la cistella."
  },
  {
    id: "ex-m05-79",
    topic: 16,
    difficulty: "Mitjà",
    question: "Abans de deixar caure qualsevol fragment controlat a la via pública durant un sanejament de façana, quina comprovació és imprescindible?",
    options: [
      "Que tots els efectius estiguin pujats a la cistella de l’AEA",
      "Que un bomber situat a terra confirmi que el perímetre balisat està completament lliure de vianants i vehicles",
      "Que els semàfors del carrer estiguin en verd",
      "Que el propietari de l’edifici signi l’autorització prèvia"
    ],
    correctIndex: 1,
    explanation: "Cal mantenir un perímetre de seguretat balisat i un bomber a peu de carrer que vigili i doni l’autorització verbal/ràdio abans de deixar caure cap runa."
  },
  {
    id: "ex-m05-80",
    topic: 16,
    difficulty: "Fàcil",
    question: "En una assistència tècnica per un eixam d’abelles de la mel (Apis mellifera) en una zona urbana, quin és el procediment adequat sabent que és una espècie protegida?",
    options: [
      "No matar-les: recollir l’eixam en una caixa/rusc capturant la reina (o avisar un apicultor/especialista), protegits amb EPI d’apicultor",
      "Cremar l’eixam amb un bufador de gas",
      "Desfer l’eixam amb una mànega de 45 mm a 8 bar",
      "Ruixar l’eixam immediatament amb insecticida piretroide i aigua a pressió"
    ],
    correctIndex: 0,
    explanation: "L’abella mel·lífera (Apis mellifera) és una espècie protegida i beneficiosa; no s’ha d’exterminar amb insecticides, sinó recollir l’eixam viu en una caixa juntament amb la reina."
  },
  {
    id: "ex-m05-81",
    topic: 16,
    difficulty: "Mitjà",
    question: "A diferència de les abelles, com s’ha d’actuar davant d’un niu de vespa asiàtica (Vespa velutina) que suposi un risc imminent per a les persones?",
    options: [
      "Deixar el niu intacte dins d’una escola fins a l’hivern següent",
      "Actuar al migdia sense guants perquè és quan hi ha menys vespes",
      "Recollir-lo amb les mans nues per traslladar-lo a un parc natural",
      "Utilitzar EPI complet d’apicultor segellat amb cinta, actuar preferentment al capvespre o de nit (quan la majoria són dins el niu) i neutralitzar-lo seguint el protocol vigent"
    ],
    correctIndex: 3,
    explanation: "La Vespa velutina és una espècie exòtica invasora molt defensiva; cal intervenir preferentment de nit o al capvespre amb EPI d’apicultor ben segellat (careta, granota i guants) i aplicant les mesures de control establertes."
  },
  {
    id: "ex-m05-82",
    topic: 16,
    difficulty: "Mitjà",
    question: "Quina precaució addicional s’ha de tenir en compte amb la careta i els guants en posar-se l’EPI d’apicultor per intervenir amb vespes (inclosa la Vespa velutina)?",
    options: [
      "Deixar les mànigues i els turmells oberts per evitar la suor",
      "Utilitzar només ulleres de sol i casc forestal",
      "Segellar totes les unions (canells, turmells, coll/cremallera) amb cinta americana o cinta adherent i protegir els ulls perquè la vespa asiàtica pot projectar verí",
      "Mullarse la granota amb benzina per foragitar-les"
    ],
    correctIndex: 2,
    explanation: "El segellat de punys i turmells impedeix que els himenòpters entrin sota la roba, i la protecció ocular és clau perquè la Vespa velutina pot projectar gotes de verí cap als ulls."
  },
  {
    id: "ex-m05-83",
    topic: 16,
    difficulty: "Fàcil",
    question: "Quin EPI específic és obligatori per al bomber que opera una motoserra en la retirada d’arbres caiguts?",
    options: [
      "Equip d’intervenció estructural amb ERA obligatori",
      "Pantalons (o perneres) anticort, casc forestal/tècnic amb pantalla facial i protectors auditius, guants de protecció i botes amb puntera reforçada",
      "Granota d’apicultor i botes d’aigua",
      "Només guants de nitril i casc d’obra"
    ],
    correctIndex: 1,
    explanation: "El treball amb motoserra exigeix teixit anticort a les cames (fibres que bloquegen el pinyó de la cadena), protecció facial, auditiva, mans i peus."
  },
  {
    id: "ex-m05-84",
    topic: 16,
    difficulty: "Mitjà",
    question: "En tallar un tronc caigut que recolza pels dos extrems i fa panxa cap avall (zona superior comprimida i zona inferior en tracció), per quin costat s’ha de fer primer un petit tall de descàrrega per evitar que la cadena quedi pinçada?",
    options: [
      "Primer un tall de descàrrega a la zona comprimida (superior, aprox. 1/3 del diàmetre) i després completar el tall des de la zona en tensió (inferior)",
      "S’ha de tallar sempre amb la punta de l’espasa des del centre del tronc",
      "Per la zona superior (comprimida) fins a travessar tot el tronc d’un sol cop",
      "Per la zona inferior (en tensió/tracció) no importa quina profunditat"
    ],
    correctIndex: 0,
    explanation: "Si es comença tallant directament pel costat comprimit fins al fons, la fusta es tanca i pinça l’espasa. Per això es fa primer una entalla o tall d’alleujament a la zona comprimida (1/3) i es remata des de la zona en tensió."
  },
  {
    id: "ex-m05-85",
    topic: 16,
    difficulty: "Mitjà",
    question: "Quina zona de l’espasa d’una motoserra provoca el fenomen perillós del rebot (kickback) si entra en contacte amb la fusta o un obstacle?",
    options: [
      "La part inferior plana de l’espasa",
      "La zona propera a l’urpa o tope dentat",
      "El fre de cadena",
      "El quadrant superior de la punta de l’espasa"
    ],
    correctIndex: 3,
    explanation: "El quadrant superior de la punta de l’espasa (zona de rebot) llança violentament la motoserra cap amunt i enrere en direcció a l’operador quan toca una superfície dura."
  },
  {
    id: "ex-m05-86",
    topic: 16,
    difficulty: "Mitjà",
    question: "Davant d’una fuita de gas natural a l’interior d’un habitatge o local sense flama activa, quines accions prioritàries s’han d’executar?",
    options: [
      "Aplicar aigua polvoritzada directament sobre el comptador elèctric",
      "Utilitzar un ventilador elèctric domèstic convencional a l’interior del local",
      "Tancar la clau de pas de gas, no accionar interruptors elèctrics ni crear fonts d’ignició, ventilar obrint portes i finestres i mesurar la concentració amb explosímetre",
      "Encendre els llums per veure-hi millor i tancar totes les finestres"
    ],
    correctIndex: 2,
    explanation: "Cal eliminar el subministrament (clau de pas), evitar qualsevol espurna (no tocar interruptors ni timbres), ventilar (natural o amb ventilació ATEX) i controlar els valors respecte al LII amb detector de gasos."
  },
  {
    id: "ex-m05-87",
    topic: 16,
    difficulty: "Difícil",
    question: "Si es produeix una fuita de gas butà o propà (GLP) en un edifici, cap a on tendeix a acumular-se principalment aquest gas en comparació amb el gas natural (metà)?",
    options: [
      "Només es concentra al centre exacte de les habitacions a 1,5 metres d’alçada",
      "Cap a les zones baixes, soterranis, arquetes i fossats, perquè és més dens que l’aire",
      "Cap al sostre i les plantes superiors, perquè és més lleuger que l’aire",
      "Es dissol completament a l’aigua de les canonades en pocs segons"
    ],
    correctIndex: 1,
    explanation: "El propà (~1,5) i el butà (~2,0) tenen densitat relativa superior a 1 respecte a l’aire, per la qual cosa s’acumulen a ras de terra i en espais soterrats; el gas natural (~0,6) puja."
  },
  {
    id: "ex-m05-88",
    topic: 16,
    difficulty: "Mitjà",
    question: "En una intervenció per cable elèctric d’alta o mitjana tensió caigut sobre la calçada o sobre un vehicle, quina és la mesura bàsica de seguretat abans d’apropar-s’hi?",
    options: [
      "Mantenir la distància de seguretat (per evitar arcs i tensions de pas/contacte), balisar la zona i esperar la confirmació de tall i posada a terra per part de la companyia elèctrica",
      "Apartar el cable immediatament amb una perxa d’alumini",
      "Tirar sorra seca sobre el cable per aïllar-lo",
      "Tocar el cable amb guants de treball mecànic per comprovar si té tensió"
    ],
    correctIndex: 0,
    explanation: "En mitjana i alta tensió no s’ha de tocar ni acostar-se a cables caiguts pel perill de tensió de pas i arc elèctric fins que la companyia confirmi el tall efectiu."
  },
  {
    id: "ex-m05-89",
    topic: 16,
    difficulty: "Fàcil",
    question: "Quin producte i procediment s’utilitza habitualment en una assistència tècnica per neteja de calçada després d’un vessament d’oli o gasoil procedent d’un vehicle?",
    options: [
      "Cremar el vessament controladament sobre l’asfalt",
      "Aplicar àcid clorhídric per dissoldre el carburant",
      "Aigua a alta pressió sense cap additiu per escampar-lo cap al clavegueram",
      "Aplicació de material absorbent (sepiolita o similar), recollida mecànica amb escombra/pala i gestió com a residu contaminat"
    ],
    correctIndex: 3,
    explanation: "S’aplica absorbent mineral (sepiolita) per retenir el carburant o oli, s’escombra i es recull en bosses/contenidors adequats per evitar que arribi al clavegueram o deixi la calçada relliscosa."
  },
  {
    id: "ex-m05-90",
    topic: 16,
    difficulty: "Mitjà",
    question: "Quan un nen petit té un dit o una extremitat atrapada dins d’un anell metàl·lic o una reixa rígida sense compromís estructural greu, quina precaució s’ha de prendre si s’utilitza una miniamoladora (Dremel) o talla-anells?",
    options: [
      "Estirar fort el dit amb unes alicates de pressió",
      "Aplicar el disc directament sense protegir la pell per acabar abans",
      "Interposar una làmina metàl·lica fina (ex. espàtula) entre l’anell i la pell, i refrigerar contínuament amb aigua o sèrum fisiològic per evitar cremades per fricció",
      "Escalfar l’anell amb un bufador perquè es dilati"
    ],
    correctIndex: 2,
    explanation: "Protegir el dit amb una làmina metàl·lica i refredar constantment la zona de tall evita tant el tall accidental de la pell com les cremades tèrmiques per l’escalfament del metall."
  },
  {
    id: "ex-m05-91",
    topic: 16,
    difficulty: "Mitjà",
    question: "En el rescat d’un animal domèstic o salvatge atrapat (per exemple, un gos en un pou o un gat en un fals sostre), quin principi regeix la seguretat dels bombers intervinents?",
    options: [
      "S’ha de baixar sense arnes ni detector de gasos en qualsevol pou si l’animal borda",
      "La seguretat dels bombers és sempre prioritària: cal avaluar atmosferes confinades, estabilitat i risc de mossegades o esgarrapades (ús de guants/llaç de captura)",
      "No cal fer servir EPI perquè els animals atrapats mai no ataquen",
      "Sempre s’ha de sedar l’animal amb farmaciola pròpia del parc abans d’acostar-s’hi"
    ],
    correctIndex: 1,
    explanation: "Cap rescat animal justifica assumir riscos incontrolats per al bomber: en pous o arquetes cal controlar l’atmosfera i els ancoratges, i protegir-se de reaccions d’estrès de l’animal."
  },
  {
    id: "ex-m05-92",
    topic: 16,
    difficulty: "Difícil",
    question: "En una desconnexió d’alarma d’incendis o d’intrusió que sona de manera persistent en un edifici tancat sense presència de foc ni titular, quin criteri operatiu s’aplica?",
    options: [
      "Comprovar primer des de l’exterior i accessos comuns que no hi ha cap indici d’incendi ni emergència real, contactar amb policia/titular i, si és accessible el quadre exterior o sirena, actuar causant el mínim dany possible",
      "Ignorar l’avís i no comprovar si hi ha fum a l’interior",
      "Tallar el subministrament d’aigua de tot el barri",
      "Forçar sempre l’entrada i destruir la centraleta d’alarma a cops de destral"
    ],
    correctIndex: 0,
    explanation: "Primer cal descartar una emergència real (incendi o fuita). Si és una falsa alarma sense risc vital, es coordina amb la policia i el titular per evitar danys innecessaris a la propietat."
  },
  {
    id: "ex-m05-93",
    topic: 16,
    difficulty: "Mitjà",
    question: "Durant un buidatge d’aigua en un soterrani inundat per trencament d’una canonada o pluja intensa amb una electrobomba submergible, quina comprovació elèctrica és prioritària abans d’entrar a l’aigua?",
    options: [
      "Treure’s les botes per notar millor el fons del soterrani",
      "Comprovar si la temperatura de l’aigua supera els 40 °C",
      "Connectar l’electrobomba a un endoll que estigui parcialment sota l’aigua",
      "Assegurar que s’ha tallat el subministrament elèctric de la planta inundada (quadres, endolls i instal·lacions submergides) per evitar electrocució"
    ],
    correctIndex: 3,
    explanation: "L’aigua en contacte amb instal·lacions elèctriques en tensió crea un risc mortal d’electrocució; cal verificar el tall de tensió abans d’introduir-s’hi."
  },
  {
    id: "ex-m05-94",
    topic: 16,
    difficulty: "Mitjà",
    question: "En una obertura forçada d’una porta metàl·lica o blindada que s’obre cap a dins mitjançant un separador hidràulic, on és més eficaç aplicar la força?",
    options: [
      "Al centre exacte del panell de fusta de la porta",
      "Exclusivament a la part inferior arran de terra",
      "A l’alçada del pany (entre el full de la porta i el marc), utilitzant un punt de suport sòlid perquè cedeixi el marc o els bulons",
      "Sobre l’espiell òptic de la porta"
    ],
    correctIndex: 2,
    explanation: "Aplicar la força a prop del punt de tancament (pany i bulons) maximitza l’eficàcia mecànica sense dissipar energia deformant la fulla al mig."
  },
  {
    id: "ex-m05-95",
    topic: 16,
    difficulty: "Fàcil",
    question: "Quin risc específic presenta la retirada d’un arbre caigut que està en contacte o enredat amb una línia elèctrica aèria?",
    options: [
      "Només risc que s’embruti la cadena de la motoserra",
      "Risc d’electrocució per derivació de corrent a través de l’arbre humit i de la motoserra; no s’ha d’intervenir fins que la companyia talli i certifiqui la manca de tensió",
      "L’arbre es desmagnetitza automàticament en tocar terra",
      "Cap risc, perquè la fusta sempre és un aïllant perfecte encara que estigui verda o mullada"
    ],
    correctIndex: 1,
    explanation: "La fusta verda o humida condueix l’electricitat, especialment en mitjana o alta tensió. Cal esperar el tall i descàrrega de la línia per part de la companyia."
  },
  {
    id: "ex-m05-96",
    topic: 16,
    difficulty: "Mitjà",
    question: "Quan una persona queda atrapada dins d’un ascensor que s’ha aturat entre plantes, quina informació inicial convé transmetre-li mentre es prepara la maniobra de rescat?",
    options: [
      "Tranquil·litzar-la, indicar-li que no hi ha risc de caiguda ni manca d’aire, i demanar-li que s’allunyi de les portes i no intenti sortir pel seu compte",
      "No comunicar-s’hi per no distreure l’equip de rescat",
      "Demanar-li que intenti obrir les portes interiors a la força i salti cap al replà",
      "Dir-li que pugi al sostre de la cabina per la trapa superior"
    ],
    correctIndex: 0,
    explanation: "La comunicació constant calma els ocupants i evita conductes de risc (intentar forçar la sortida quan l’ascensor podria moure’s o deixar un buit al fossat)."
  },
  {
    id: "ex-m05-97",
    topic: 16,
    difficulty: "Difícil",
    question: "En una operació amb motoserra sobre un arbre gruixut amb risc de caiguda, per què s’ha de mantenir l’anomenada \"frontissa\" de fusta sana entre el tall de direcció (falca) i el tall d’abatiment?",
    options: [
      "Perquè la serradura surti més fina",
      "Per estalviar combustible de la motoserra",
      "Per impedir que la cadena giri massa ràpid",
      "Per guiar la caiguda controlada de l’arbre en la direcció prevista i evitar que el tronc rellisqui o giri descontroladament cap a l’operador"
    ],
    correctIndex: 3,
    explanation: "La frontissa actua com una xarnera mecànica que controla la direcció i la velocitat inicial de tombament del tronc; tallar-la completament fa perdre el control de l’abatiment."
  },
  {
    id: "ex-m05-98",
    topic: 16,
    difficulty: "Mitjà",
    question: "En un sanejament de façana per despreniment d’un revestiment ceràmic o aplacat de pedra, quins elements s’han de retirar durant la intervenció?",
    options: [
      "Tota la façana sencera de l’edifici fins al maó vist",
      "Només els elements de la planta baixa",
      "Tots els elements solts, desadherits o amb risc imminent de caiguda (comprovant-ho amb una eina manual com una palanca o piqueta), deixant la zona segura i senyalitzada si cal revisió posterior d’un tècnic municipal",
      "Únicament els fragments que ja han caigut a la vorera"
    ],
    correctIndex: 2,
    explanation: "L’objectiu del sanejament és eliminar el perill imminent de caiguda a la via pública retirant les peces inestables i delimitant la zona fins que la propietat o l’arquitecte municipal hi actuïn."
  },
  {
    id: "ex-m05-99",
    topic: 16,
    difficulty: "Fàcil",
    question: "Quina diferència visual o de comportament ajuda a distingir un niu primari o secundari de Vespa velutina respecte a un eixam d’abelles?",
    options: [
      "No hi ha cap diferència entre els nius d’abelles i els de vespa asiàtica",
      "Les abelles construeixen bresques obertes de cera o formen raïms d’insectes penjant d’una branca, mentre que la Vespa velutina construeix nius tancats de pasta de cel·lulosa (aspecte de paper/cartró) de forma esfèrica o piriforme",
      "La Vespa velutina només fa nius sota l’aigua",
      "Les abelles construeixen nius grisos de paper de fins a 1 metre als arbres alts"
    ],
    correctIndex: 1,
    explanation: "Les vespes fabriquen nius tancats de fibra vegetal masticada (paper/cel·lulosa), i els nius secundaris de V. velutina poden assolir grans dimensions a les capçades dels arbres o sota coberts."
  },
  {
    id: "ex-m05-100",
    topic: 16,
    difficulty: "Mitjà",
    question: "Quan en una assistència tècnica per obertura d’habitatge s’accedeix per una finestra o balcó mitjançant l’autoescala (AEA) per no danyar la porta blindada, què s’ha de comprovar un cop a dins si l’ocupant necessita assistència sanitària?",
    options: [
      "Obrir immediatament la porta principal des de l’interior (si té la clau posada o baldó) per facilitar l’entrada ràpida del SEM i l’evacuació segura",
      "Tornar a sortir sempre per la mateixa finestra amb la llitera",
      "Tancar la porta principal amb clau per dins perquè ningú no molesti",
      "Desconnectar el quadre elèctric abans de comprovar l’estat de la víctima"
    ],
    correctIndex: 0,
    explanation: "Obrir la porta d’entrada des de l’interior garanteix l’accés immediat dels serveis sanitaris (SEM), policia i resta d’efectius, i permet l’evacuació pel nucli d’escales o ascensor."
  }
];
