export const tema20Cartografia = {
  id: 'tema-14',
  number: 14,
  code: 'MAN.GRAL.002',
  title: 'Cartografia, Coordenades UTM, Orientació i Cartografia Operativa (COE)',
  category: 'Manual Operatiu SGO — Cartografia i Navegació',
  estimatedMinutes: 50,
  importance: {
    title: "Radar d'Examen — Tema 14 (MAN.GRAL.002 v.1): Cartografia, UTM i Codi SOC",
    frequency: 'Molt Alta (3-4 preguntes fixes sobre zona 31T, ETRS89, camins COE, PAIF i Codi SOC)',
    summary:
      "Aquest manual cobreix les coordenades UTM (Catalunya = zona 31T, X de 6 xifres i Y de 7 xifres, Datum ETRS89), l'orientació diürna i nocturna (hora solar -2h estiu / -1h hivern, rellotge, Estrella Polar i Lluna), els sistemes GNSS (mínim 4 satèl·lits) i la Cartografia Operativa d'Emergències (COE 1:25.000, equidistància 10 m, camins Primari/Secundari/Terciari/No accessible/No classificades, PAIF > 200 m³ i Codi SOC). Inclou 6 pàgines d'estudi i 2 pàgines finals de Resum.",
    hotTopics: [
      'Cap. 2: UTM (60 fusos de 6° i 20 bandes C a X sense I ni O; des de la N = hemisferi Nord). Catalunya = 31T. Coordenada X = 6 xifres (Est-Oest, meridià central 500.000 m); Y = 7 xifres (Nord-Sud). Datum oficial = ETRS89 (antic ED50 desfasat ~200 m).',
      'Cap. 2.3: Escales (1:25.000 ⇒ 1 cm = 250 m), corbes de nivell (corba mestra cada 5 corbes) i ombrejat (llum simulada generalment des del nord-oest, orientació arbitrària).',
      'Cap. 3: Hora solar (estiu -2 h, hivern -1 h), mètode del rellotge (agulla petita al Sol → bisectriu amb les 12 = Sud), Estrella Polar (4× Ossa Major / bisectriu Cassiopea) i Lluna (Creixent = panxa a l’Oest; Minvant = panxa a l’Est).',
      'Cap. 4: GNSS (3 segments: Espacial, Control, Usuari; trilateració amb mínim 4 satèl·lits per a 3D; GPS, Galileo, GLONASS, BeiDou) i drons (RTH/RTL i Geofence).',
      'Cap. 5: COE (Escala 1:25.000, equidistància 10 m, ETRS89), Camins (Primari ≥6 m groc continu; Secundari 3–5 m amb sobreamples cada 100–150 m; Terciari ≥3 m 1 sentit; No accessibles BRP; No classificades traç negre continu), PAIF (>200 m³, lletra "T" helicòpter), hidrants (aspa = fa temps no revisat) i Codi SOC (quadrant 5×5 km + 25 seccions 1×1 km del 01 al 25).'
    ],
    traps: [
      'Confondre el nombre de xifres a Catalunya: la coordenada X (Est-Oest) té sempre 6 xifres en metres (ex. 425.000 m), mentre que la Y (Nord-Sud, distància a l’Equador) té sempre 7 xifres (ex. 4.615.000 m)!',
      'En el mètode del rellotge analògic per trobar el Sud, abans cal passar l’hora oficial a HORA SOLAR (restant 2 hores a l’estiu i 1 hora a l’hivern)!',
      'Al Codi SOC (ex. 22AP06), el quadrant vermell fa 5×5 km (2 números O→E + 2 lletres N→S) i es divideix en 25 quadrats petits d’1×1 km numerats del 01 al 25!',
      'El GPS / GNSS calcula la posició per TRILATERACIÓ (distàncies mesurades pel temps del senyal de ràdio), MAI per triangulació (que mesura angles)!'
    ]
  },
  pages: [
    {
      pageNumber: 1,
      shortLabel: 'Pàg. 1 · Cap. 2 UTM 31T i ETRS89',
      title: '1–2. Projeccions, Coordenades UTM (Zona 31T), Datum ETRS89 i El Mapa',
      subtitle: 'Coordenades geogràfiques vs. UTM (X de 6 xifres, Y de 7 xifres), càlcul d’escales i corbes de nivell.',
      blocks: [
        {
          type: 'text',
          heading: '2.1–2.3. Projecció UTM, Zona 31T i Datum ETRS89',
          paragraphs: [
            "La projecció oficial a Bombers és la UTM (Universal Transversa de Mercator), una projecció cilíndrica conforme que divideix la Terra en 60 FUSOS verticals de 6° de longitud (numerats de l'1 al 60 des de l'antimeridià 180° cap a l'Est) i 20 BANDES horitzontals de 8° de latitud (lletres de la C a la X, sense I ni O).",
            "De la banda C a la M correspon a l'Hemisferi Sud, i de la N a la X a l'Hemisferi Nord. Catalunya es troba ÍNTEGRAMENT dins de la zona 31T (Fus 31, Banda T).",
            "En coordenades UTM (en metres): la coordenada X (Easting, Est-Oest) pren el meridià central del fus com a 500.000 m per evitar negatius i a Catalunya té sempre 6 XIFRES. La coordenada Y (Northing, Nord-Sud) mesura la distància a l'Equador i a Catalunya té sempre 7 XIFRES (≈ 4.500.000–4.750.000 m). La distància recta entre dos punts UTM es calcula per Pitàgores: d = √(ΔX² + ΔY²).",
            "El DATUM oficial vigent a la UE i a Bombers és l'ETRS89 (equivalent al WGS84 del GPS). L'antic datum ED50 presentava un desfasament d'uns 200 metres respecte a l'ETRS89."
          ]
        },
        {
          type: 'table',
          title: 'Paràmetres Cartogràfics, Escales i Corbes de Nivell (MAN.GRAL.002 Cap. 2)',
          subtitle: 'Conceptes essencials de lectura de mapes topogràfics',
          headers: ['Concepte Cartogràfic', 'Definició i Regla Oficial del Manual', 'Exemple / Detall d’Examen'],
          rows: [
            ['Zona UTM de Catalunya', 'Fus 31 · Banda T (31T) · Datum ETRS89', 'X = 6 xifres (meridià central 500.000 m) | Y = 7 xifres (distància Equador)'],
            ['Mapa Ràster vs. Vectorial', 'Ràster = matriu de píxels (ortofoto) | Vectorial = punts, línies i polígons', 'El vectorial no es pixela en fer zoom i permet càlculs en SIG'],
            ['Escala Numèrica (1 : E)', '1 : 25.000 ⇒ 1 cm al mapa = 25.000 cm = 250 m a la realitat', 'Com més GRAN és el denominador E, més PETITA és l’escala!'],
            ['Corbes de Nivell (Isohipses)', 'Equidistància = desnivell constant entre corbes (10 m a la COE)', 'Corba Mestra: cada 5 corbes (més gruixuda i amb la cota escrita)'],
            ['Carena vs. Vall (Tàlveg) i Ombrejat', 'Carena (divisòria): la V apunta cap a cotes BAIXES | Vall: la V apunta cap a cotes ALTES', 'L’ombrejat simula un focus de llum generalment des del nord-oest (orientació arbitrària)']
          ]
        },
        {
          type: 'mnemonic',
          title: 'Truc per a Càlcul Mental d’Escales i per Distingir Carena de Vall (Tàlveg)',
          trick:
            '• Càlcul d’escala en 2 segons: Treu els dos últims zeros del denominador i tindràs els metres que equivalen a 1 cm! (A 1:25.000 → treus dos zeros = 250 m per cada cm; a 1:50.000 → 1 cm = 500 m; a 1:10.000 → 1 cm = 100 m).\n• Carena vs. Fondalada (Vall): En un torrent o vall, el "bec" de la V de les corbes de nivell apunta sempre AIGÜES AMUNT (cap al cim, cotes més altes).',
          example:
            'Problema resolt: En un mapa COE a escala 1:25.000, la distància entre el parc de bombers i l’incendi és de 6 cm. Quina distància real hi ha?\n• 6 cm × 250 m/cm = 1.500 metres (1,5 km).'
        },
        {
          type: 'visualGuide',
          code: 'MAN.GRAL.002 · §2.3.3',
          title: 'Corbes de Nivell (Isohipses) i Equidistància',
          imageSrc: '/manual-figures/t14_corbes_nivell.jpg',
          imageAlt: 'Representació 3D del relleu comparada amb les corbes de nivell al mapa',
          sourceLabel: 'Imatge oficial: MAN.GRAL.002 v.1 (pàg. 12) — Cartografia',
          metrics: [
            { value: 'Juntes', label: 'Pendent fort' },
            { value: 'Separades', label: 'Terreny pla' },
            { value: 'Mestra', label: 'Cada 5 corbes (traç gruixut)' }
          ],
          example: 'Les línies tancades concèntriques indiquen un turó o cim; si estan molt juntes, l’accés amb vehicles pesants tindrà un pendent pronunciat.',
          keyPoint: 'Els cursos d’aigua tallen les corbes en forma de «V» amb el vèrtex apuntant sempre aigües amunt!'
        }
      ]
    },
    {
      pageNumber: 2,
      shortLabel: 'Pàg. 2 · Cap. 3-4 Orientació i GNSS',
      title: '3–4. Orientació (Brúixola, Sol, Rellotge, Polar i Lluna) i Sistemes GNSS / Drons',
      subtitle: 'Hora solar (-2h estiu / -1h hivern), mètodes naturals d’orientació i trilateració amb mínim 4 satèl·lits.',
      blocks: [
        {
          type: 'text',
          heading: '3. Orientació Instrumental, Rumb vs. Azimut i Mitjans Naturals',
          paragraphs: [
            "Per orientar-nos amb precisió sobre el mapa i el terreny cal distingir el Nord Geogràfic o vertader (indicat per la quadrícula o vores del mapa) del Nord Magnètic (on apunta l'agulla imantada de la brúixola). La desviació entre tots dos (declinació magnètica) varia segons el lloc i els anys, però a Catalunya és molt petita (no arriba als 2°), de manera que a efectes pràctics fem coincidir el nord del mapa amb l'agulla.",
            "Important amb la brúixola (§3.1.1): cal mantenir-la sempre horitzontal (si s'inclina massa, l'agulla es pot travar) i allunyada de camps magnètics o objectes metàl·lics (torres elèctriques, cotxes, dispositius electrònics, estructures d'acer/formigó armat).",
            "Azimut o rumb (§3.1.1): el manual utilitza els termes «azimut» o «rumb» indistintament per referir-se a l'angle mesurat respecte al Nord que indica la direcció cap a un objectiu. Per localitzar un punt llunyà (com una columna de fum) per triangulació calen com a mínim 2 observadors ben separats que prenguin la visual des de posicions conegudes.",
            "Orientació amb el Sol i rellotge analògic: A Catalunya, per passar de l'hora oficial a l'HORA SOLAR cal restar -2 HORES a l'estiu i -1 HORA a l'hivern. A les 12:00 h solars el Sol és al Sud. Amb rellotge d'agulles en hora solar, apuntem l'agulla petita (hores) al Sol i la BISECTRIU entre aquesta agulla i les 12 assenyala el SUD.",
            "Orientació nocturna: 1) L'Estrella Polar (Nord) es troba prolongant 4 vegades la distància entre les dues últimes estrelles del carro de l'Ossa Major (Merak i Dubhe) o amb la bisectriu de la 'W' de Cassiopea. 2) La Lluna en Quart Creixent ('D') té la panxa il·luminada cap a l'OEST; en Quart Minvant ('C') té la panxa cap a l'EST.",
            "Indicis naturals: la molsa i els anells d'arbre més junts indiquen el NORD; l'absis de les esglésies romàniques mira cap a l'EST; les plaques solars miren cap al SUD."
          ]
        },
        {
          type: 'table',
          title: '4. Sistemes Globals de Navegació per Satèl·lit (GNSS) i Drons (MAN.GRAL.002)',
          subtitle: 'Segments, constel·lacions mundials i funcions de seguretat RPAS',
          headers: ['Concepte GNSS / Dron', 'Especificació Tècnica Oficial', 'Detall d’Examen'],
          rows: [
            ['Els 3 Segments GNSS', '1. Segment Espacial (satèl·lits) · 2. Segment de Control (estacions) · 3. Segment d’Usuari (receptors)', 'El receptor d’usuari només REP senyal (no emet res cap als satèl·lits!)'],
            ['Mínim de Satèl·lits (Trilateració)', 'Mínim 4 satèl·lits visibles per obtenir posició 3D (Latitud, Longitud, Altitud + correcció rellotge)', 'Es calcula pel temps que triga el senyal de ràdio; cal sincronització perfecta dels rellotges satèl·lit-receptor'],
            ['Constel·lacions Mundials', 'GPS (EUA) · Galileo (Unió Europea) · GLONASS (Rússia) · BeiDou (Xina)', 'Sistemes regionals: QZSS (Japó) i NavIC / IRNSS (Índia)'],
            ['Funcions de Seguretat en Drons', 'RTH / RTL (Return To Home/Launch) i Geofence (tanca virtual)', 'RTH fa tornar el dron automàticament al punt d’enlairament si perd senyal o bateria']
          ]
        },
        {
          type: 'table',
          title: '4.2. Les 6 Fonts d’Error del GNSS (Molt preguntat a examen!)',
          subtitle: 'Factors que degraden o desplacen la posició calculada pel receptor (MAN.GRAL.002)',
          headers: ['Font d’error GNSS', 'Com afecta el senyal i la posició'],
          rows: [
            ['1. Errors de propagació atmosfèrica', 'Els senyals de ràdio es veuen afectats en travessar la ionosfera i la troposfera.'],
            ['2. Geometria dels satèl·lits', 'L’angle amb què es reben els senyals influeix en la precisió: cal que els satèl·lits estiguin ben repartits per l’espai damunt nostre, i no tots al mateix costat o cap a l’horitzó.'],
            ['3. Ocultació del senyal', 'Obstacles com edificis, barrancs o interiors (edificis, túnels, boscos densos...) bloquegen o debiliten el senyal.'],
            ['4. Rebots (efecte multicamí)', 'Els senyals reboten en superfícies properes (edificis, parets de roca...) i arriben per camins més llargs; el receptor calcula una distància més gran i la posició queda desplaçada.'],
            ['5. Errors del receptor', 'Calibratge, problemes de programari o ús d’un datum incorrecte que pot desplaçar la posició final.'],
            ['6. Error intencionat', 'En zones de conflicte, el senyal es pot degradar deliberadament per a ús civil.']
          ],
          footnote: 'Recorda: la trilateració (no triangulació!) mesura distàncies a partir del temps de viatge del senyal de ràdio, i exigeix sincronització perfecta entre els rellotges dels satèl·lits i del receptor.'
        },
        {
          type: 'table',
          title: '4.1. Diferència entre els 3 Segments del GNSS i Nombre de Satèl·lits (2D vs 3D)',
          subtitle: 'Què fa cada segment i per què calen 4 satèl·lits (no 3) per a una posició 3D',
          headers: ['Element GNSS', 'Funció i característica clau'],
          rows: [
            ['Segment Espacial', 'Conjunt de satèl·lits en òrbita (ex. GPS / Galileo). Emeten contínuament senyals de ràdio amb la seva posició (efemèrides) i l’hora atòmica exacta.'],
            ['Segment de Control (Terra)', 'Estacions terrestres de seguiment i control mestre. Vigilen les òrbites, corregeixen desviacions i sincronitzen els rellotges atòmics dels satèl·lits.'],
            ['Segment d’Usuari', 'Receptors GNSS (GPS de mà, vehicle, mòbil). Són passius: NOMÉS reben senyals (no emeten cap senyal als satèl·lits) i calculen la posició per trilateració.'],
            ['1 o 2 Satèl·lits', 'Insuficients per posicionar: 1 satèl·lit defineix una esfera de distància; 2 satèl·lits defineixen un cercle d’intersecció.'],
            ['3 Satèl·lits (Posició 2D)', 'Només determinen una posició en 2D (latitud i longitud), assumint l’altitud i sense poder corregir el desfasament del rellotge intern del receptor.'],
            ['4 Satèl·lits (Mínim 3D)', 'Mínim indispensable per a una posició 3D precisa (latitud, longitud i altitud): el 4t satèl·lit resol l’error/sincronització del rellotge del receptor.']
          ]
        },
        {
          type: 'diagram',
          title: 'Esquema Visual: Els 3 Segments del GNSS i Trilateració (1, 2, 3 vs 4 Satèl·lits)',
          diagramType: 't14_gnss_segments_satelits',
          caption: 'Diferència funcional entre Segment Espacial, Control i Usuari, i evolució geomètrica d’1 a 4 satèl·lits.'
        }
      ]
    },
    {
      pageNumber: 3,
      shortLabel: 'Pàg. 3 · Cap. 5-6 Cartografia COE i SOC',
      title: '5–6. Cartografia Operativa d’Emergències (COE), Camins, PAIF i Codi SOC',
      subtitle: 'Classificació de camins per a BRP, Punts d’Aigua (> 200 m³), codificació MTN i quadrícula SOC.',
      blocks: [
        {
          type: 'text',
          heading: '5.1–5.3. La Cartografia Operativa d’Emergències (COE) i el Codi SOC',
          paragraphs: [
            "La COE és la cartografia oficial desplegada pel Cos de Bombers de la Generalitat de Catalunya a partir de la base cartogràfica de l'ICGC (també disponible en format digital al SIG-Bombers). Té 7 característiques clau: cobertura de tot Catalunya, escala 1:25.000 (1 cm = 250 m), equidistància de 10 metres (corbes mestres cada 50 m), doble sistema de coordenades (UTM i geogràfiques), Datum ETRS89, codi SOC i representació clara de les infraestructures operatives.",
            "Codificació MTN: cada full del Mapa Topogràfic Nacional 1:50.000 (identificat per un número de 3 xifres, ex. 522) es divideix en 4 quarts a escala 1:25.000 numerats de l'1 al 4 (1 i 2 a dalt; 3 i 4 a baix → ex. 522-1).",
            "El CODI SOC (Sistema d'Orientació Cartogràfica) permet donar una posició per emissora en segons: divideix el mapa en QUADRANTS vermells de 5 × 5 km (2 números d'Oest a Est + 2 lletres de Nord a Sud, ex. '22AP').",
            "Cada quadrant de 5 × 5 km se subdivideix internament en 25 SECCIONS grises d'1 × 1 km numerades del '01' al '25' d'esquerra a dreta i de dalt a baix (ex. '22AP06')."
          ]
        },
        {
          type: 'diagram',
          title: 'Estructura Visual del Codi SOC (5×5 km → 25 seccions d’1×1 km) i Camins de la COE',
          diagramType: 'cartography_soc',
          caption:
            'Esquerra: cada quadrant vermell de 5×5 km (ex. 22AP) conté 25 cel·les d’1×1 km numerades del 01 al 25 per files (01 a 05 a la fila superior, 06 a l’inici de la 2a fila...). Dreta: simbologia i amplades dels camins Primari, Secundari, Terciari i No accessible a BRP.'
        },
        {
          type: 'table',
          title: '5.2. Classificació Oficial de Camins i Punts d’Aigua (PAIF) a la Cartografia COE',
          subtitle: 'Amplades, simbologia de colors i capacitats (MAN.GRAL.002 Cap. 5.2)',
          headers: ['Categoria de Camí / Punt d’Aigua', 'Amplada i Capacitat Operativa per a BRP', 'Simbologia Exacta al Mapa COE'],
          rows: [
            ['Camí Primari', 'Amplada ≥ 6 m · Es poden CREUAR 2 camions BRP en qualsevol punt', 'Traç GROC continu (o marró si és pavimentat)'],
            ['Camí Secundari', 'Amplada 3 a 5 m · Amb sobreamples (> 5 m) cada 100–150 m per creuar-se (marxa enrere màx. 150 m)', 'Traç groc amb puntejat verd al damunt'],
            ['Camí Terciari', 'Amplada ≥ 3 m SENSE sobreamples · Circulació d’1 sol sentit per a BRP (no es poden creuar)', 'Alternança de trams grocs i verds foscos'],
            ['Camí NO accessible a BRP', 'No apte per a autobomba BRP (en general sí per a vehicle lleuger)', 'Traç discontinu VERMELL sobre fons blanc amb vores vermelles'],
            ['No classificades (5a categoria)', 'Camins de la base cartogràfica no revisats (característiques desconegudes; cal revisar abans d’entrar-hi)', 'Traç NEGRE continu'],
            ['Vores del camí (Asfaltat vs. Terra)', 'Indica el ferm del vial', 'Vores NEGRES = pavimentat (asfalt/formigó; primàries canvien el centre de groc a marró) | Vores VERDES = no pavimentat'],
            ['Carreteres simplificades (Llegenda operativa)', 'No segueix els criteris de l’ICGC per facilitar la lectura de pistes i camins forestals', 'Color BLAU = xarxa de carreteres/autopistes i autovies | Color VERMELL = nacionals, comarcals i locals'],
            ['Punts d’Aigua, PAIF i Hidrants', 'PAIF = Capacitat > 200 m³ (inclou antics > 120 m³), accessible a mitjans aeris (helicòpters) i terrestres', 'Quadrat = bassa/piscina | Triangle = natural | Quadrat ple = dipòsit cobert | Lletra "T" = helicòpter | Fons groc = públic | Hidrant amb ASPA = fa temps que no ha estat revisat (no és garantia de funcionament)']
          ]
        }
      ]
    },
    {
      pageNumber: 4,
      shortLabel: 'Pàg. 4 · Cap. 6 SIG',
      title: '6. Sistemes d’Informació Geogràfica (SIG) a Bombers (§6.1–6.5)',
      subtitle: 'Mapes base, capes per nivell de zoom, elements puntuals, edició col·laborativa i eines disponibles.',
      blocks: [
        {
          type: 'text',
          heading: '6.1–6.4. Funcionalitats Clau dels SIG en Emergències',
          paragraphs: [
            "Els SIG són eines informàtiques que permeten recollir, emmagatzemar, analitzar i representar informació geogràfica, combinant dades cartogràfiques (mapes, coordenades, imatges de satèl·lit) amb dades descriptives (població, usos del sòl, infraestructures...). Tant en treball de camp com en centres de comandament i sales de control, faciliten el treball col·laboratiu i simultani en temps real per construir una consciència situacional comuna (si bé cal tenir present l'elevada dependència del sistema).",
            "• 6.1. Mapes base: permeten escollir entre una gran varietat de mapes base sobre els quals es carreguen les diferents capes d'informació, adaptant-los a les necessitats de cada moment.",
            "• 6.2. Capes: la informació s'estructura de forma jeràrquica i modular en capes temàtiques (hidrografia, xarxa de camins, posicionament dels vehicles, etc.). Es poden activar o desactivar i configurar perquè només es mostrin a partir d'un determinat nivell d'escala o de zoom, evitant sobrecàrrega visual.",
            "• 6.3. Elements puntuals i maniobres: capes de punts concrets amb interès específic (hidrants, fàbriques, túnels, urbanitzacions) que incorporen informació addicional mitjançant atributs associats.",
            "• 6.4. Edició d’elements gràfics: permet representar sobre el mapa maniobres, punts d'interès, accessos o zones d'evacuació i compartir-los en temps real perquè diferents usuaris (equips de camp, centres de comandament i altres organismes) els actualitzin i consultin simultàniament."
          ]
        },
        {
          type: 'table',
          title: '6.5. Eines Disponibles als SIG Operatius (MAN.GRAL.002 p. 37–38)',
          subtitle: 'Funcionalitats integrades per al treball de camp i la coordinació des de sales/centres de comandament',
          headers: ['Eina SIG (§6.5)', 'Aplicació directa en emergències'],
          rows: [
            ['Cerca d’actuacions urgents', 'Localitzar ràpidament les actuacions urgents actives dins la zona visualitzada al mapa.'],
            ['Seguiment en temps real', 'Visualitzar la posició actualitzada d’unitats i recursos sobre el territori.'],
            ['Funció de rastre', 'Registrar i consultar el recorregut/moviments efectuats pels recursos.'],
            ['Conversions de coordenades', 'Garantir la compatibilitat entre diferents sistemes de referència (UTM, geogràfiques, etc.).'],
            ['Filtres per a gestió de flotes', 'Visualitzar i analitzar únicament els recursos seleccionats segons la necessitat operativa.'],
            ['Eines d’anàlisi de població', 'Planificar actuacions tenint en compte la distribució i la densitat demogràfica.']
          ]
        },
        {
          type: 'diagram',
          title: 'Esquema Visual: Arquitectura per Capes d’un SIG Operatiu (Vectorial, Ràster i Anàlisi)',
          diagramType: 't14_sig_capes_esquema',
          caption: 'Integració de mapes base i capes temàtiques configurables per nivell de zoom i edició col·laborativa en temps real.'
        }
      ]
    },
    {
      pageNumber: 5,
      shortLabel: 'Pàg. 5 · Operativa de Camp: Rumb i Relleu',
      title: '7. Operativa de Camp: Azimut, Contraazimut, Pendents i Lectura del Relleu',
      subtitle: 'Càlcul ràpid de rumbs de tornada, pendents crítics i interpretació de corbes de nivell.',
      blocks: [
        {
          type: 'text',
          heading: '7.1. Azimut, Contraazimut (±180°) i Triangular una Posició',
          paragraphs: [
            "L'azimut és l'angle mesurat en sentit horari des del Nord (0° a 360°) cap a un objectiu. Per tornar pel mateix camí o projectar una visual inversa, calculem el contraazimut (azimut invers): si l'azimut és menor de 180°, hi sumem 180°; si és igual o major de 180°, hi restem 180° (ex. anada 60° → tornada 240°).",
            "Intersecció inversa (triangulació sobre mapa): des d'un punt desconegut, prenem l'azimut cap a 2 o 3 referències visibles (ex. un cim i un campanar), calculem els seus contraazimuts i tracem les línies des d'aquestes referències al mapa; el punt on es tallen és la nostra posició."
          ]
        },
        {
          type: 'text',
          heading: '7.2. Càlcul de Pendents (%) i Formes del Relleu',
          paragraphs: [
            "El pendent es calcula com Pendent (%) = (Desnivell Δh / Distància horitzontal d) × 100. Per exemple, pujar 25 m de desnivell en 100 m horitzontals equival a un pendent del 25% (a les pistes forestals, pendents > 15–20% comprometen vehicles pesants i pendents > 30% acceleren dràsticament el foc).",
            "Interpretació ràpida de les corbes de nivell: 1) Vaguada o barranc: les corbes fan forma de «V» amb el vèrtex apuntant cap a les cotes ALTES (per on baixa l'aigua; perill d'efecte xemeneia en incendis i riuades); 2) Carener o esperó: les corbes fan forma de «U» apuntant cap a les cotes BAIXES; 3) Coll: depressió entre dos cims que accelera el vent i canalitza el foc."
          ]
        },
        {
          type: 'diagram',
          title: 'Dibuix Tècnic: Azimut/Contraazimut (±180°), Càlcul de Pendent (%) i Vaguada vs Carener',
          diagramType: 't14_operativa_rumb_pendent_esquema',
          caption: 'Guia visual per orientar-se al terreny, calcular desnivells i reconèixer barrancs i crestes sobre la COE.'
        }
      ]
    },
    {
      pageNumber: 6,
      shortLabel: 'Pàg. 6 · Operativa PMA, SOC i Recerca',
      title: '8. Cartografia Aplicada al PMA, Recerques i Comunicació Operativa',
      subtitle: 'Integració pràctica de Codi SOC, UTM, Camins COE, PAIF i SIG sobre el terreny.',
      blocks: [
        {
          type: 'table',
          title: '8.1. Flux Operatiu en Emergències: Del Despatx al Terreny',
          subtitle: 'Com es combinen les eines cartogràfiques en una intervenció real',
          headers: ['Fase operativa', 'Eina / Criteri cartogràfic aplicat'],
          rows: [
            ['1. Sortida i aproximació (Sala → Parc)', 'Assignació per Codi SOC (ex. 22AP06) + ruta per Camins COE (Primari ≥ 6 m, Secundari 3–5 m amb sobreamples cada 100–150 m, marxa enrere màx. 150 m).'],
            ['2. Transmissió de posició (Ràdio / PMA)', 'Donar sempre Datum ETRS89 (evitant desfasament ~200 m amb ED50) i coordenada UTM Zona 31T (X 6 xifres, Y 7 xifres) o Codi SOC per rapidesa.'],
            ['3. Abastiment d’aigua (Incendis)', 'Localització de PAIF (> 200 m³) a la COE i càlcul de temps/pendents fins a la línia de foc; verificació de símbol «T» per a càrrega d’helicòpters.'],
            ['4. Recerca i Salvament (GRAE / PMA)', 'Recollida de tracks GPX de cada equip sobre ortofoto i MDT al SIG per detectar zones no batudes (buits de batuda) i assignar nous sectors.'],
            ['5. Drons (RPAS) i Seguretat', 'Configuració de Geofence al perímetre del sector i RTH/RTL segur sobre cotes màximes del MDT per evitar col·lisions en retorn automàtic.']
          ]
        },
        {
          type: 'easy',
          title: 'Mode Nen Petit: Com recordar cap a on mira la Lluna i com funciona el Codi SOC',
          metaphor:
            'Dues regles infal·libles per no dubtar mai a l’examen:',
          explanation:
            "• 1. 'La Lluna és una MENTIDERA': Quan té forma de lletra C (sembla Creixent), en realitat és MINVANT i la panxa mira a l'EST (matinada). Quan té forma de D, és CREIXENT i la panxa mira a l'OEST.\n• 2. El Codi SOC és com llegir una pàgina: primer dius el quadrant gran de 5×5 km ('22AP') i després la cel·la d'1×1 km comptant d'esquerra a dreta i de dalt a baix (01–05 a dalt, 06–10 a la segona fila... fins al 25).",
          takeaway: 'Lluna amb panxa a l’Oest = Creixent (D) | Panxa a l’Est = Minvant (C) | Codi SOC = 5×5 km (22AP) + 1×1 km (01 a 25).'
        },
        {
          type: 'mnemonic',
          title: 'Regla Mnemotècnica · Orientació amb la Lluna (Maresme ↔ Pallars)',
          acronym: 'Petit al Maresme (Est) = Decreix  |  Gran al Pallars (Oest) = Creix',
          trick:
            '• De petit vivia al Maresme (que és a l’EST) i era petit (Lluna minvant / decreixent, forma de C) → la panxa apunta cap a l’EST.\n• Ara que em faig gran (Lluna creixent, forma de D) visc al Pallars (que és a l’OEST) i creixo → la panxa apunta cap a l’OEST.',
          example:
            'Recorda el viatge vital: Maresme (Est, petit/decreix) → Pallars (Oest, gran/creix)!'
        }
      ]
    },
    {
      pageNumber: 7,
      isSummary: true,
      shortLabel: 'Pàg. 7 · Resum 1/2',
      title: 'Resum Imprescindible d’Examen (1/2) — Cartografia, UTM i Orientació',
      subtitle: 'Síntesi d’alta densitat dels Capítols 2, 3 i 4 del manual MAN.GRAL.002.',
      blocks: [
        {
          type: 'table',
          title: 'Quadre Sinòptic 1: Coordenades UTM, Orientació i GNSS',
          subtitle: 'Totes les xifres dels primers 4 capítols',
          headers: ['Concepte', 'Dada Oficial Exacta', 'Recordatori Ràpid'],
          rows: [
            ['Divisió UTM Mundial', '60 fusos de 6° (1 a 60) · 20 bandes de 8° (C a X, sense I ni O)', 'Banda N a X = Hemisferi Nord | C a M = Hemisferi Sud'],
            ['Catalunya en UTM', 'Zona 31T íntegra · Datum oficial ETRS89 (antic ED50 desfasat ~200 m)', 'X (Est-Oest) = 6 xifres (centre 500.000 m) | Y (Nord-Sud) = 7 xifres'],
            ['Corbes i Ombrejat', 'Corba mestra cada 5 corbes · Ombrejat generalment des del nord-oest (orientació arbitrària)', 'Distància UTM: d = √(ΔX² + ΔY²)'],
            ['Hora Solar i Rellotge', 'Estiu: Hora oficial - 2 h | Hivern: Hora oficial - 1 h', 'Agulla d’hores al Sol → bisectriu amb les 12 = SUD'],
            ['Orientació Nocturna', 'Estrella Polar = NORD (4× Ossa Major / bisectriu Cassiopea)', 'Lluna Creixent (D) = panxa OEST | Minvant (C) = panxa EST'],
            ['Indicis Naturals', 'Molsa i anells d’arbre més junts = NORD | Absis romànic = EST', 'Plaques solars = SUD | Declinació magnètica a Catalunya < 2°'],
            ['GNSS i Drons', '3 segments · Trilateració (temps senyal, mín. 4 satèl·lits 3D, rellotges sincronitzats)', 'GPS (EUA), Galileo (UE), GLONASS (Rússia), BeiDou (Xina) · Dron RTH/Geofence'],
            ['6 Fonts d’Error GNSS', '1. Atmosfèrica (ionosfera/troposfera) · 2. Geometria · 3. Ocultació', '4. Rebots (multicamí) · 5. Receptor / datum · 6. Error intencionat (conflicte)']
          ]
        }
      ]
    },
    {
      pageNumber: 8,
      isSummary: true,
      shortLabel: 'Pàg. 8 · Resum 2/2',
      title: 'Resum Imprescindible d’Examen (2/2) — Cartografia Operativa COE, Camins, PAIF i SOC',
      subtitle: 'Síntesi d’alta densitat dels Capítols 5 i 6 del manual MAN.GRAL.002.',
      blocks: [
        {
          type: 'table',
          title: 'Quadre Sinòptic 2: Paràmetres Oficials de la Cartografia COE de Bombers',
          subtitle: 'Valors que cauen a totes les convocatòries',
          headers: ['Element de la COE', 'Valors i Característiques Oficials', 'Simbologia / Detall Clau'],
          rows: [
            ['Paràmetres Mapa COE', 'Escala 1:25.000 (1 cm = 250 m) · Equidistància 10 m · Datum ETRS89', 'Divisió MTN: 1 full 1:50.000 (3 xifres) = 4 fulls 1:25.000 (1, 2, 3, 4)'],
            ['Camí Primari COE', 'Amplada ≥ 6 metres (es creuen 2 camions BRP en qualsevol punt)', 'Línia GROGA contínua (marró si és pavimentat)'],
            ['Camí Secundari COE', 'Amplada 3 a 5 m amb sobreamples (> 5 m) cada 100–150 m', 'Marxa enrere màxima 150 m · Groc amb puntejat verd'],
            ['Camí Terciari COE', 'Amplada ≥ 3 m SENSE sobreamples (1 sol sentit per a BRP)', 'Alternança de trams grocs i verds foscos'],
            ['No accessible a BRP', 'Vial no apte per a BRP (sovint apte per a lleuger)', 'Traç discontinu vermell sobre blanc amb vores vermelles'],
            ['No classificades', 'Camins no revisats (característiques desconegudes; revisar abans d’entrar)', 'Traç negre continu'],
            ['Carreteres simplificades', 'Llegenda operativa específica de Bombers (no segueix ICGC)', 'Blau = carreteres/autopistes i autovies | Vermell = nacionals, comarcals i locals'],
            ['Punts d’Aigua, PAIF i Hidrants', 'PAIF: > 200 m³ (inclou antics > 120 m³), helicòpter i terrestre', 'Lletra "T" = helicòpter | Fons groc = públic | Hidrant amb aspa = fa temps no revisat'],
            ['Codi SOC (ex. 22AP06)', 'Quadrant vermell de 5 × 5 km (2 núm. O→E + 2 lletres N→S)', 'Dividit en 25 seccions grises d’1 × 1 km numerades del 01 al 25']
          ]
        }
      ]
    }
  ],
  quiz: [
    {
      id: 't14-q1',
      difficulty: 'Mitjà',
      question: 'En quina zona UTM (fus i banda), amb quin Datum oficial i amb quantes xifres en metres s’expressen les coordenades X i Y a Catalunya?',
      options: [
        'Zona 30S · Datum ED50 · Coordenada X (Est-Oest) de 7 xifres i Coordenada Y (Nord-Sud) de 6 xifres.',
        'Zona 31T · Datum ETRS89 · Coordenada X (Est-Oest) de 6 xifres i Coordenada Y (Nord-Sud) de 7 xifres.',
        'Zona 31N · Datum WGS72 · Coordenada X (Est-Oest) de 5 xifres i Coordenada Y (Nord-Sud) de 6 xifres.',
        'Zona 30T · Datum ETRS89 · Coordenada X (Est-Oest) de 7 xifres i Coordenada Y (Nord-Sud) de 7 xifres.'
      ],
      correctIndex: 1,
      explanation: 'Catalunya es troba íntegrament al fus 31 banda T (31T), amb Datum oficial ETRS89. La coordenada X té sempre 6 xifres en metres i la Y (distància a l’Equador) en té 7.'
    },
    {
      id: 't14-q2',
      difficulty: 'Mitjà',
      question: 'Segons la classificació de la Cartografia Operativa d’Emergències (COE), quines característiques defineixen un Camí Primari i un Camí Secundari?',
      options: [
        'Primari: amplada ≥ 10 m sempre asfaltat (traç blau continu) | Secundari: amplada < 2 m sense sobreamples i només apte per a vehicles lleugers.',
        'Primari: amplada ≥ 6 m (es poden creuar 2 BRP en qualsevol punt, traç groc continu) | Secundari: amplada de 3 a 5 m amb sobreamples (> 5 m) cada 100–150 m.',
        'Primari: amplada ≥ 3 m sense sobreamples (1 sol sentit) | Secundari: traç vermell discontinu sobre fons blanc no accessible per a vehicles BRP.',
        'Primari: amplada ≥ 4 m amb sobreamples cada 500 m | Secundari: amplada de 2 a 3 m sense possibilitat de creuament ni maniobra de gir per a BRP.'
      ],
      correctIndex: 1,
      explanation: 'Apartat 5.2.1 del manual MAN.GRAL.002: Camí Primari ≥ 6 m (es creuen 2 BRP); Camí Secundari de 3 a 5 m amb sobreamples cada 100–150 m; Camí Terciari ≥ 3 m sense sobreamples (1 sol sentit).'
    },
    {
      id: 't14-q3',
      difficulty: 'Mitjà',
      question: 'Quines dimensions tenen el quadrant principal (en vermell) i les 25 seccions internes (en gris, del 01 al 25) del Codi SOC (Sistema d’Orientació Cartogràfica) a la COE?',
      options: [
        'Quadrant de 10 × 10 km (2 lletres + 2 números) dividit en 100 seccions d’1 × 1 km (numerades del 00 al 99).',
        'Quadrant de 5 × 5 km (2 números + 2 lletres) dividit en 25 seccions d’1 × 1 km (numerades del 01 al 25).',
        'Quadrant d’1 × 1 km (2 números + 2 lletres) dividit en 25 seccions de 200 × 200 m (numerades del 01 al 25).',
        'Quadrant de 25 × 25 km (2 lletres + 2 números) dividit en 25 seccions de 5 × 5 km (numerades del 01 al 25).'
      ],
      correctIndex: 1,
      explanation: 'El Codi SOC (ex. 22AP06) consta d’un quadrant de 5 × 5 km (2 números que creixen O→E i 2 lletres que creixen N→S) subdividit en 25 quadrats d’1 × 1 km numerats del 01 al 25.'
    },
    {
      id: 't14-q4',
      difficulty: 'Mitjà',
      question: 'Quina és la capacitat mínima d’aigua d’un PAIF (Punt d’Aigua per a Incendis Forestals) i què indica la lletra "T" situada sobre el símbol d’un punt d’aigua a la COE?',
      options: [
        'Capacitat > 50 m³ (50.000 litres); la lletra "T" indica que l’aigua és tèrbola o no apta per a bombes centrífugues.',
        'Capacitat > 200 m³ (200.000 litres, incloent antics de > 120 m³); la lletra "T" indica que és apte per a la càrrega d’helicòpters.',
        'Capacitat > 1.000 m³ (1.000.000 litres); la lletra "T" indica que és de titularitat privada i requereix clau d’accés.',
        'Capacitat > 100 m³ (100.000 litres); la lletra "T" indica que disposa de boca de connexió normalitzada tipus Storz.'
      ],
      correctIndex: 1,
      explanation: 'Segons l’apartat 5.2.2 del manual MAN.GRAL.002, els PAIF tenen una capacitat superior a 200 m³ (incloent antics > 120 m³) i la lletra "T" sobre el símbol indica que és accessible per a helicòpters.'
    },
    {
      id: 't14-q5',
      difficulty: 'Mitjà',
      question: 'Si volem orientar-nos amb el Sol i un rellotge d’agulles a Catalunya durant l’horari oficial d’ESTIU, quantes hores hem de restar per obtenir l’hora solar i quin punt cardinal ens marca la bisectriu entre l’agulla de les hores i les 12?',
      options: [
        'Restar 1 hora a l’estiu (-2 hores a l’hivern); s’apunta l’agulla de les hores al Sol i la bisectriu amb les 12 marca el NORD.',
        'Restar 2 hores a l’estiu (-1 hora a l’hivern); s’apunta l’agulla de les hores al Sol i la bisectriu amb les 12 marca el SUD.',
        'Sumar 2 hores a l’estiu (+1 hora a l’hivern); s’apunta el número 12 cap al Sol i la bisectriu amb les hores marca l’EST.',
        'No cal restar cap hora respecte a l’hora oficial; s’apunta l’agulla dels minuts al Sol i la bisectriu marca el NORD.'
      ],
      correctIndex: 1,
      explanation: 'A Catalunya l’hora solar és -2 h a l’estiu i -1 h a l’hivern respecte a l’hora oficial. Apuntant l’agulla petita (hores) al Sol, la bisectriu amb les 12 assenyala el Sud.'
    },
    {
      id: 't14-q6',
      difficulty: 'Mitjà',
      question: 'Durant una recerca nocturna, observem la Lluna en fase de Quart Creixent (forma de "D"). Cap a quin punt cardinal apunta la seva panxa o part corba il·luminada?',
      options: [
        'Cap al NORD (i si és Quart Minvant, amb forma de "C", la panxa apunta igualment cap al SUD).',
        'Cap a l’EST (i si és Quart Minvant, amb forma de "C", la panxa apunta cap a l’OEST).',
        'Cap a l’OEST (i si és Quart Minvant, amb forma de "C", la panxa apunta cap a l’EST).',
        'Cap al SUD (i si és Quart Minvant, amb forma de "C", la panxa apunta cap al NORD).'
      ],
      correctIndex: 2,
      explanation: 'Apartat 3.2.3 del manual: en fase creixent el cantó il·luminat (panxa) assenyala cap a l’Oest; en fase minvant o decreixent, el cantó il·luminat assenyala cap a l’Est.'
    },
    {
      id: 't14-q7',
      difficulty: 'Fàcil',
      question: 'Quina és l’escala i l’equidistància entre corbes de nivell normals de la Cartografia Operativa d’Emergències (COE) i quants metres reals equivalen a 4 cm mesurats sobre aquest mapa?',
      options: [
        'Escala 1:50.000, equidistància 20 m; 4 cm = 2.000 m.',
        'Escala 1:25.000, equidistància 10 m; 4 cm = 1.000 metres (1 km).',
        'Escala 1:10.000, equidistància 5 m; 4 cm = 400 m.',
        'Escala 1:100.000, equidistància 50 m; 4 cm = 4.000 m.'
      ],
      correctIndex: 1,
      explanation: 'La COE té escala 1:25.000 (1 cm = 250 m) i equidistància de 10 m. Per tant, 4 cm × 250 m/cm = 1.000 m (1 km).'
    },
    {
      id: 't14-q8',
      difficulty: 'Fàcil',
      question: 'Quants satèl·lits com a mínim necessita veure simultàniament un receptor GNSS (GPS / Galileo) per calcular una posició tridimensional (3D: latitud, longitud i altitud) per trilateració?',
      options: [
        '1 satèl·lit.',
        '2 satèl·lits.',
        '4 satèl·lits com a mínim.',
        '12 satèl·lits com a mínim.'
      ],
      correctIndex: 2,
      explanation: 'Segons el Capítol 4 del manual MAN.GRAL.002, es necessiten com a mínim 4 satèl·lits per determinar la posició 3D i sincronitzar l’error de rellotge del receptor.'
    },
    {
      id: 't14-q9',
      difficulty: 'Mitjà',
      question: 'Des de quina direcció se simula habitualment el focus de llum en l’ombrejat dels mapes topogràfics per generar sensació visual de relleu 3D?',
      options: [
        'Sempre exactament des del Sud-Est real del solstici d’hivern.',
        'Generalment des del nord-oest (tot i que l’orientació d’aquest «sol» és arbitrària).',
        'Obligatòriament de forma vertical des del zenit.',
        'Sempre des del Sud magnètic.'
      ],
      correctIndex: 1,
      explanation: 'Segons l’apartat 2.3.5 del manual, l’ombrejat enfosqueix àrees com si la llum provingués generalment del nord-oest, però remarca que l’orientació d’aquest «sol» és totalment arbitrària i no sempre correspon a una posició real.'
    },
    {
      id: 't14-q10',
      difficulty: 'Mitjà',
      question: 'En les bandes de latitud de la quadrícula UTM (lletres de la C a la X sense I ni O), a partir de quina lletra comença l’Hemisferi Nord?',
      options: [
        'A partir de la lletra A (de la A a la L és Hemisferi Nord; de la M a la Z és Hemisferi Sud).',
        'A partir de la lletra N (de la N a la X és Hemisferi Nord; de la C a la M és Hemisferi Sud).',
        'A partir de la lletra T (de la T a la X és Hemisferi Nord; de la C a la S és Hemisferi Sud).',
        'A partir de la lletra M (de la M a la X és Hemisferi Nord; de la C a la L és Hemisferi Sud).'
      ],
      correctIndex: 1,
      explanation: 'Les bandes C a M corresponen a l’Hemisferi Sud i les bandes N a X corresponen a l’Hemisferi Nord (fàcil de recordar: N de Nord!).'
    },
    {
      id: 't14-q11',
      difficulty: 'Mitjà',
      question: 'Segons l’apartat 3.1.1 del manual MAN.GRAL.002 sobre la brúixola, quina afirmació sobre la desviació entre Nord magnètic i Nord geogràfic i les precaucions d’ús és correcta?',
      options: [
        'La desviació supera sempre els 15° a Catalunya i obliga a corregir qualsevol orientació ràpida del mapa amb brúixola.',
        'La desviació és molt petita (no arriba als 2°), per la qual cosa a efectes pràctics fem coincidir el nord del mapa amb l’agulla; cal mantenir la brúixola horitzontal i allunyada de camps magnètics i objectes metàl·lics.',
        'Cal inclinar la brúixola uns 45° per facilitar el gir de l’agulla imantada a prop de torres elèctriques i vehicles.',
        'La brúixola indica sempre el Nord geogràfic vertader i no es veu afectada per estructures d’acer ni formigó armat.'
      ],
      correctIndex: 1,
      explanation: 'Apartat 3.1.1: la desviació entre Nord magnètic i Nord geogràfic no arriba als 2°, i a efectes pràctics s’alinea el nord del mapa amb l’agulla. És essencial mantenir la brúixola horitzontal i allunyada de camps magnètics o objectes metàl·lics.'
    },
    {
      id: 't14-q12',
      difficulty: 'Mitjà',
      question: 'Segons l’apartat 3.1.1 del manual MAN.GRAL.002, com s’obté l’angle respecte al Nord (azimut o rumb) cap a una columna de fum i quants observadors calen com a mínim per triangular-ne la posició?',
      options: [
        'Es gira la brúixola fins que l’agulla apunti al Sud i calen com a mínim 4 observadors simultanis.',
        'Es dirigeix la fletxa de direcció cap a l’objectiu, es gira el limbe fins alinear l’agulla amb el nord del limbe (l’angle indicat és l’azimut o rumb) i calen com a mínim 2 observadors separats per triangular.',
        'Es mesura únicament la distància en metres amb l’escala gràfica; un sol observador pot triangular sense cap altra visual.',
        'El manual estableix que l’azimut i el rumb són conceptes incompatibles i que només es pot triangular mitjançant GPS amb 3 satèl·lits.'
      ],
      correctIndex: 1,
      explanation: 'El manual (apartat 3.1.1) utilitza indistintament «azimut o rumb» per designar l’angle respecte al nord indicat al limbe de la brúixola, i estableix que per triangular una posició calen com a mínim dos observadors prou separats.'
    },
    {
      id: 't14-q13',
      difficulty: 'Mitjà',
      question: 'En un mapa topogràfic, observem unes corbes de nivell que formen una "V" amb el vèrtex apuntant cap a les cotes més ALTES. Quina forma del relleu indiquen?',
      options: [
        'Una carena o divisòria d’aigües.',
        'Un esperó o cim aïllat.',
        'Una vall, torrent o tàlveg (fondalada).',
        'Un penya-segat vertical.'
      ],
      correctIndex: 2,
      explanation: 'En una vall o tàlveg, el vèrtex de la "V" apunta aigües amunt (cap a cotes altes). En canvi, en una carena o divisòria, la "V" apunta cap a les cotes baixes.'
    },
    {
      id: 't14-q14',
      difficulty: 'Difícil',
      question: 'En relació amb la Cartografia Operativa d’Emergències (COE), quina de les afirmacions següents és INCORRECTA?',
      options: [
        'Un Camí Secundari té una amplada de 3 a 5 m i disposa de sobreamples (> 5 m) cada 100–150 m per facilitar el creuament de vehicles.',
        'Un Camí Terciari té una amplada ≥ 3 m sense sobreamples i és de circulació d’un sol sentit per a BRP.',
        'Les vores de color negre en un camí indiquen que el vial és de terra sense pavimentar, mentre que les vores verdes indiquen que és asfaltat.',
        'Un traç discontinu vermell sobre fons blanc amb vores vermelles indica un camí NO accessible per a camions BRP.'
      ],
      correctIndex: 2,
      explanation: 'Afirmació incorrecta: a la llegenda COE és just al revés! Les vores NEGRES indiquen vial pavimentat/asfaltat, i les vores VERDES indiquen camí de terra / no asfaltat.'
    },
    {
      id: 't14-q15',
      difficulty: 'Mitjà',
      question: 'Dos equips forestals comuniquen les seves coordenades UTM (31T, ETRS89): l’equip A és a X = 420.300 m, Y = 4.610.400 m, i l’equip B és a X = 420.600 m, Y = 4.610.800 m. Quina distància recta els separa?',
      options: [
        '300 metres.',
        '400 metres.',
        '500 metres.',
        '700 metres.'
      ],
      correctIndex: 2,
      explanation: 'ΔX = 420.600 - 420.300 = 300 m; ΔY = 4.610.800 - 4.610.400 = 400 m. Aplicant Pitàgores: d = √(300² + 400²) = √(90.000 + 160.000) = √250.000 = 500 m.'
    },
    {
      id: 't14-q16',
      difficulty: 'Fàcil',
      question: 'Quina diferència operativa hi ha entre el datum oficial actual ETRS89 i l’antic datum ED50 si introduïm per error coordenades ED50 en un GPS configurat en ETRS89?',
      options: [
        'No hi ha cap diferència apreciable (menys d’1 metre).',
        'Hi ha un desfasament d’aproximadament 200 metres sobre el terreny.',
        'La coordenada apareix situada a l’hemisferi Sud.',
        'El desfasament és exactament de 500 quilòmetres cap a l’Est.'
      ],
      correctIndex: 1,
      explanation: 'L’antic datum ED50 té un desfasament d’uns 200 metres respecte a l’actual datum oficial ETRS89 (pràcticament coincident amb WGS84).'
    },
    {
      id: 't14-q17',
      difficulty: 'Mitjà',
      question: 'Quants fulls a escala 1:25.000 conté un sol full del Mapa Topogràfic Nacional (MTN) a escala 1:50.000, i com es codifica el quadrant superior dret del full 522?',
      options: [
        'Conté 2 fulls; el superior dret seria 522-2.',
        'Conté 4 fulls numerats de l’1 al 4; el superior dret és 522-2.',
        'Conté 4 fulls numerats de l’1 al 4; el superior dret és 522-3.',
        'Conté 25 fulls numerats del 01 al 25; el superior dret és 522-05.'
      ],
      correctIndex: 1,
      explanation: 'Cada full MTN 1:50.000 es divideix en 4 quarts 1:25.000: 1 (superior esquerre), 2 (superior dret), 3 (inferior esquerre) i 4 (inferior dret). Per tant, és el 522-2.'
    },
    {
      id: 't14-q18',
      difficulty: 'Fàcil',
      question: 'En un mapa topogràfic amb equidistància de 10 metres entre corbes de nivell, cada quants metres de desnivell apareix dibuixada una corba mestra (més gruixuda i amb la cota numèrica)?',
      options: [
        'Cada 20 metres (cada 2 corbes).',
        'Cada 50 metres (cada 5 corbes).',
        'Cada 100 metres (cada 10 corbes).',
        'Cada 250 metres (cada 25 corbes).'
      ],
      correctIndex: 1,
      explanation: 'Les corbes mestres es dibuixen cada 5 corbes de nivell normals. Amb una equidistància de 10 m, això correspon a cada 50 m de desnivell.'
    },
    {
      id: 't14-q19',
      difficulty: 'Mitjà',
      question: 'Com calcula la posició un receptor GNSS i quin requisit temporal és indispensable perquè el càlcul sigui precís (MAN.GRAL.002)?',
      options: [
        'Per triangulació angular de 3 satèl·lits geostacionaris, sense necessitat de sincronitzar rellotges.',
        'Per trilateració (mesurant distàncies a partir del temps que triga el senyal de ràdio des d’un mínim de 4 satèl·lits per a 3D), exigint que els rellotges dels satèl·lits i del receptor estiguin perfectament sincronitzats.',
        'Per radar Doppler actiu emès pel receptor cap als satèl·lits, amb un mínim de 2 satèl·lits per a 3D.',
        'Per trilateració amb un màxim de 3 satèl·lits en òrbita polar, compensant l’error amb el baròmetre intern.'
      ],
      correctIndex: 1,
      explanation: 'El GNSS calcula la posició per trilateració (temps del senyal de ràdio, mínim 4 satèl·lits per a 3D) i requereix una sincronització perfecta entre els rellotges dels satèl·lits i del receptor.'
    },
    {
      id: 't14-q20',
      difficulty: 'Mitjà',
      question: 'Què provoca l’efecte multicamí (rebots) en un receptor GNSS quan operem prop d’edificis o parets de roca?',
      options: [
        'El senyal arriba per camins més curts i el receptor aproxima la posició cap a la paret.',
        'El senyal rebota en superfícies properes i arriba per camins més llargs; el receptor calcula una distància més gran a aquest satèl·lit i la posició queda desplaçada.',
        'El senyal es bloqueja completament a la troposfera i el receptor canvia automàticament al datum ED50.',
        'Els satèl·lits es concentren tots a l’horitzó i el receptor passa a calcular únicament l’altitud.'
      ],
      correctIndex: 1,
      explanation: 'En l’efecte multicamí (rebots), el senyal arriba per camins més llargs i fa que el receptor calculi una distància superior a la real, desplaçant la posició calculada.'
    },
    {
      id: 't14-q21',
      difficulty: 'Mitjà',
      question: 'Quina de les opcions següents recull exclusivament fonts d’error pròpies d’un sistema GNSS segons l’apartat 4.2 del manual?',
      options: [
        'Propagació atmosfèrica (ionosfera i troposfera), geometria dels satèl·lits, ocultació, efecte multicamí, errors del receptor (calibratge/datum) i error intencionat.',
        'Declinació magnètica, convergència de meridians, equidistància de corbes i inversió tèrmica nocturna.',
        'Únicament els errors de programari del receptor i la manca de cobertura de telefonia mòbil 4G/5G.',
        'Només l’ocultació en túnels i la distorsió angular de la projecció cònica de Lambert.'
      ],
      correctIndex: 0,
      explanation: 'Les 6 fonts d’error del GNSS són: propagació atmosfèrica (ionosfera/troposfera), geometria dels satèl·lits, ocultació del senyal, rebots (multicamí), errors del receptor (calibratge, programari o datum) i error intencionat en zones de conflicte.'
    },
    {
      id: 't14-q22',
      difficulty: 'Mitjà',
      question: 'En l’arquitectura d’un sistema GNSS, quina funció correspon al Segment de Control i quina al Segment d’Usuari?',
      options: [
        'El Segment de Control són els satèl·lits en òrbita i el Segment d’Usuari són les estacions terrestres que els sincronitzen.',
        'El Segment de Control (estacions terrestres) vigila les òrbites, corregeix desviacions i sincronitza rellotges; el Segment d’Usuari (receptors) només rep senyals sense emetre’n cap als satèl·lits.',
        'El Segment d’Usuari emet un senyal de resposta cap als satèl·lits perquè el Segment Espacial calculi la seva posició.',
        'El Segment de Control únicament comercialitza els receptors i el Segment d’Usuari regula la potència del senyal en zones de conflicte.'
      ],
      correctIndex: 1,
      explanation: 'Els 3 segments són: Espacial (satèl·lits en òrbita), Control (estacions a terra que vigilen òrbites i sincronitzen rellotges) i Usuari (receptors passius que només reben senyal).'
    },
    {
      id: 't14-q23',
      difficulty: 'Mitjà',
      question: 'Segons el Capítol 6 (apartats 6.1–6.5) del manual MAN.GRAL.002 sobre els SIG a Bombers, quina afirmació descriu correctament les seves funcionalitats?',
      options: [
        'No permeten triar mapes base ni amagar capes segons el nivell de zoom, i només admeten consulta individual sense edició col·laborativa.',
        'Permeten escollir mapes base, activar/desactivar capes configurables per escala/zoom, gestionar elements puntuals amb atributs, editar elements gràfics col·laborativament en temps real i disposar d’eines com cerca d’actuacions, seguiment, rastre, filtres de flota i anàlisi de població.',
        'Només s’utilitzen fora de línia en paper imprès i no integren posicionament d’unitats en temps real ni conversions de coordenades.',
        'Els elements puntuals (hidrants, fàbriques, túnels) no poden incorporar informació addicional mitjançant atributs associats.'
      ],
      correctIndex: 1,
      explanation: 'Segons §6.1–6.5 del manual, els SIG integren mapes base, capes temàtiques configurables per nivell de zoom, elements puntuals amb atributs, edició col·laborativa en temps real i eines de cerca d’actuacions urgents, seguiment, rastre, conversions de coordenades, filtres de flotes i anàlisi de població.'
    },
    {
      id: 't14-q24',
      difficulty: 'Mitjà',
      question: 'Si avancem amb un azimut de 75° cap a un punt d’aigua i volem tornar al punt d’origen seguint la direcció oposada exacta (contraazimut), quin angle hem de seguir?',
      options: [
        '105°',
        '255°',
        '180°',
        '285°'
      ],
      correctIndex: 1,
      explanation: 'El contraazimut es calcula sumant o restant 180° a l’azimut original: com que 75° < 180°, hi sumem 180° (75° + 180° = 255°).'
    }
  ]
};
