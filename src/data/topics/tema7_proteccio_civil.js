export const tema7ProteccioCivil = {
  id: 'tema-21',
  number: 21,
  code: 'MAN.GRAL.001',
  title: "Introducció a la gestió d'emergències i el sistema de protecció civil",
  category: 'Manual Operatiu SGO — Protecció Civil i Plans',
  estimatedMinutes: 45,
  importance: {
    title: "Radar d'Examen — Tema 21 (MAN.GRAL.001 V.1): Gestió d'Emergències i Protecció Civil",
    frequency: 'Molt Alta (4-6 preguntes fixes sobre Llei 4/1997, Plans PROCICAT/PAU, Grups Actuants i CCA)',
    summary:
      "Manual de 6 capítols que defineix el marc jurídic i operatiu de la Protecció Civil a Catalunya, l'Estat i la UE. Inclou 4 pàgines de desenvolupament per capítols + 2 pàgines finals de Resum Executiu amb totes les dates, lleis, fases, grups i òrgans operatius.",
    hotTopics: [
      'Cap. 1-2: Cicle de l’emergència (Reducció, Preparació, Resposta, Recuperació), Resiliència i Fórmula del Risc (Perill × Vulnerabilitat × Exposició), i classificació de riscos (naturals [meteorològics, geològics, biològics], tecnològics i socials/antròpics).',
      'Cap. 3: Evolució a Catalunya (1986 Cos de Bombers, Llei 5/1994, 1995 PROCICAT, Llei 4/1997), obligació municipal (>20.000 hab.), Llei estatal 17/2015 (art. 28 interès nacional i UME) i Mecanisme Europeu UCPM (2001, ERCC Brussel·les 24 h i certificació ECPP en 3 passos).',
      'Cap. 4: Plans Especials (INFOCAT, INUNCAT, NEUCAT, VENTCAT, SISMICAT, PLASEQCAT, PLASEQTA, TRANSCAT, CAMCAT, RADCAT, AEROCAT, ALLAUCAT, Pla de Pandèmies), Territorials (PROCICAT, PROCICAT-ferrocarril, PBEM), DUPROCIM, PAU, 4 blocs de contingut, cicle de vida (5 fases / revisió mínim cada 4 anys) i PLEGEM (estatal).',
      'Cap. 5-6: Estructura operativa (Direcció, Comitè d’Emergències, CCA, Grups actuants [Intervenció, Sanitari, Ordre, Logístic, Experts i Judicial], PAG [Pla d’Actuació de Grup], Voluntariat, Confinament/Evacuació, ES-Alert, CECAT Barcelona/Tarragona, CECOPAL, 6 SCT + Sala Central) i Divulgació/sensibilització.'
    ],
    traps: [
      'Confondre qui coordina el CCA: per defecte el màxim responsable del Grup d’Intervenció (Bombers), tret que la Direcció del Pla designi una altra persona; en emergències de caràcter intencionat recau automàticament en el màxim responsable del Grup d’Ordre.',
      'Confondre el PLEGEM (Pla Estatal General d’Emergències de Protecció Civil, d’àmbit estatal) o el PAG (Pla d’Actuació de Grup, que detalla com actua cada grup actuant) amb altres sigles inventades.',
      'Confondre el llindar poblacional que obliga un municipi a tenir servei municipal de Protecció Civil: > 20.000 habitants (amb caràcter general).'
    ]
  },
  pages: [
    {
      pageNumber: 1,
      shortLabel: 'Pàg. 1 · Cap. 1-2 Cicle i Risc',
      title: '1–2. Cicle de Gestió d’Emergències, Resiliència i Equació del Risc',
      subtitle: 'Les 4 fases del cicle (Reducció, Preparació, Resposta, Recuperació) i tipologies de risc.',
      blocks: [
        {
          type: 'text',
          heading: '1.1–1.2. Les 4 Fases del Cicle de l’Emergència i el Concepte de Resiliència',
          paragraphs: [
            "La gestió moderna de les emergències s'estructura com un cicle continu i dinàmic de 4 fases (no seqüencial lineal, sinó de millora contínua):",
            "• 1) Reducció del risc (Mitigation): mesures proactives i preventives per evitar que el risc esdevingui emergència o minimitzar-ne els efectes (reforç d'estructures, barreres, regulació urbanística).",
            "• 2) Preparació (Preparedness): elaboració i implantació de plans, formació, simulacres, sistemes d'alerta primerenca i capacitació ciutadana en autoprotecció.",
            "• 3) Resposta (Response): actuació operativa immediata quan es produeix l'emergència per protegir vides, béns i medi ambient.",
            "• 4) Recuperació (Recovery): restabliment de serveis essencials, assistència a afectats, suport psicosocial, rehabilitació del medi i avaluació per millorar plans.",
            "La RESILIÈNCIA (secció 1.2) és la capacitat d'una persona, comunitat, organització o sistema per resistir, absorbir, adaptar-se i recuperar-se davant d'una situació adversa o emergència, sortint-ne enfortits."
          ]
        },
        {
          type: 'mnemonic',
          variant: 'formula',
          title: '2.1. Equació Fonamental del Risc i els seus 3 Factors',
          formula: 'Risc = Perill × Vulnerabilitat × Exposició',
          variables: [
            { symbol: 'Perill', meaning: 'Probabilitat que es produeixi un fenomen d’una determinada intensitat (ex: desbordament d’un riu, tempesta, terratrèmol)' },
            { symbol: 'Vulnerabilitat', meaning: 'Capacitat o incapacitat d’un element per resistir l’impacte del fenomen (ex: edifici sense mesures antisísmiques)' },
            { symbol: 'Exposició', meaning: 'Nombre i temps que els elements vulnerables estan en contacte amb el perill (ex: escola en zona inundable)' }
          ],
          trick:
            'El risc desapareix si qualsevol dels 3 factors es redueix a ZERO! Tot i que sovint no podem eliminar el perill natural, sí podem reduir la vulnerabilitat o limitar l’exposició.',
          example:
            'Classificació dels riscos (2.2): 1) Naturals (meteorològics, geològics [terratrèmols, allaus, esllavissades, volcans] i biològics [pandèmies, plagues]; al mapa de riscos 2.4 s’hi inclouen els incendis forestals), 2) Tecnològics (químics/nuclears, explosions industrials, transport MMPP, falles en infraestructures crítiques) i 3) Socials o antròpics (accidents de trànsit col·lectius, grans aglomeracions, actes violents, vulnerabilitat social).'
        }
      ]
    },
    {
      pageNumber: 2,
      shortLabel: 'Pàg. 2 · Cap. 3 Sistema PC',
      title: '3. El Sistema de Protecció Civil: Catalunya, Estat (Llei 17/2015) i Europa (UCPM)',
      subtitle: 'Evolució a Catalunya (1986–1997), llindar de >20.000 hab., art. 28 Llei 17/2015 i Mecanisme Europeu.',
      blocks: [
        {
          type: 'table',
          title: '3.2–3.4. Evolució i Nivells Competencials del Sistema de Protecció Civil',
          subtitle: 'Fites legislatives i distribució d’autoritats segons el Capítol 3 de MAN.GRAL.001',
          headers: ['Fita / Nivell Territorial', 'Norma o Data Oficial', 'Contingut i Competències Clau d’Examen'],
          rows: [
            ['1986 (Bombers de la Generalitat)', 'Creació del Cos (1986)', 'Creació del Cos de Bombers de la Generalitat de Catalunya com a servei de resposta a les emergències a Catalunya.'],
            ['Llei de Bombers (1994)', 'Llei 5/1994', 'Llei dels serveis de prevenció i extinció d’incendis de Catalunya.'],
            ['PROCICAT (1995)', 'Aprovació progressiva de plans (1995)', 'Aprovació progressiva dels plans de protecció civil, inclòs el PROCICAT l’any 1995, i posteriorment els plans especials (INFOCAT, INUNCAT, PLASEQCAT, etc.).'],
            ['Llei de PC de Catalunya (1997)', 'Llei 4/1997', 'Llei de protecció civil de Catalunya; juntament amb la creació de la Direcció General de Protecció Civil com a òrgan tècnic de planificació i coordinació.'],
            ['3.3.1 / 3.4.1. Àmbit Local (Municipis)', 'Alcalde/essa | > 20.000 habitants', 'Els municipis de més de 20.000 habitants estan obligats a disposar de servei municipal de PC amb caràcter general. L’alcalde elabora/activa els plans municipals, dirigeix el CECOPAL i presideix la Comissió Municipal de PC.'],
            ['3.3.2 / 3.4.2. Àmbit Autonòmic (Generalitat)', 'Conseller/a d’Interior', 'La DGPC elabora/actualitza plans i gestiona el CECAT. El conseller/a d’Interior activa plans autonòmics, dirigeix estratègicament l’emergència i el CECAT, i presideix la Comissió de PC de Catalunya (òrgan homologador).'],
            ['3.3.3 / 3.4.3. Àmbit Estatal', 'Llei 17/2015 (Sistema Nacional de PC)', 'El Ministeri de l’Interior aprova plans estatals (com el PLEGEM), pot declarar emergències d’interès nacional (art. 28 Llei 17/2015) i activar la UME (que assumeix la direcció operativa si hi ha interès nacional, o actua com a suport si no n’hi ha).'],
            ['3.5. Mecanisme Europeu (UCPM, 2001)', '4 eixos: Activació · ERCC · Mòduls ECPP · Formació/Prevenció', 'L’ERCC (Brussel·les) opera 24 h. Els mòduls d’intervenció (USAR, bombeig, forestals, mèdic, NRBQ) s’inscriuen al pool ECPP i superen una certificació en 3 passos: 1) visita consultiva, 2) exercici de taula/despatx (table-top) i 3) exercici real de camp.']
          ],
          footnote: 'Memoritza: 1986 = Bombers Generalitat | Llei 5/1994 = Bombers | 1995 = PROCICAT | Llei 4/1997 = PC Catalunya | Llei 17/2015 = Sistema Nacional PC | >20.000 hab. = obligació municipal.'
        },
        {
          type: 'text',
          heading: '3.3–3.4. Els 3 Àmbits de Protecció Civil i el Paper de la UME (art. 28 Llei 17/2015)',
          paragraphs: [
            "• Àmbit local (municipal): primera baula del sistema. L'alcalde activa els plans municipals, dirigeix el CECOPAL i presideix la Comissió Municipal de Protecció Civil. Obligació general de servei municipal en municipis > 20.000 habitants.",
            "• Àmbit autonòmic (Generalitat de Catalunya): la DGPC planifica i gestiona el CECAT; el/la conseller/a d'Interior declara emergències autonòmiques, exerceix la direcció estratègica i presideix la Comissió de Protecció Civil de Catalunya.",
            "• Àmbit estatal (Ministeri de l'Interior — Llei 17/2015): pot declarar emergències d'interès nacional (art. 28: estat d'alarma/excepció, afectació de diverses autonomies o magnitud que exigeix coordinació estatal superior). Si es declara l'interès nacional, la UME n'assumeix la direcció operativa sota la direcció del Ministre de l'Interior; si no s'ha declarat, es pot sol·licitar com a recurs de suport."
          ]
        }
      ]
    },
    {
      pageNumber: 3,
      shortLabel: 'Pàg. 3 · Cap. 4 Plans i PLEGEM',
      title: '4. Tipologia de Plans (Especials, Territorials, PAU), Cicle de Vida i PLEGEM',
      subtitle: 'Els 4 blocs de contingut, les 5 fases del cicle de vida (revisió mínim cada 4 anys) i plans estatals.',
      blocks: [
        {
          type: 'table',
          title: '4.1. Classificació Oficial dels Plans de Protecció Civil a Catalunya',
          subtitle: 'Plans Especials, Plans Territorials, PAM/DUPROCIM i Plans d’Autoprotecció (PAU)',
          headers: ['Tipus de Pla', 'Àmbit i Riscos Coberts', 'Plans Oficials citats al Manual MAN.GRAL.001'],
          rows: [
            ['4.1.1. Plans Especials', 'Riscos concrets de naturalesa particular que poden provocar danys greus. Aprovats per la Generalitat per a tot Catalunya.', 'INFOCAT (incendis forestals), INUNCAT (inundacions), NEUCAT (nevades intenses), VENTCAT (vent fort), SISMICAT (risc sísmic), PLASEQCAT (química industrial), PLASEQTA (química sector Tarragona), TRANSCAT (transport MMPP), CAMCAT (contaminació medi marí), RADCAT (radiològic), AEROCAT (aeronàutiques), ALLAUCAT (allaus) i Pla de Pandèmies.'],
            ['4.1.2. Plans Territorials', 'Resposta general davant qualsevol emergència, especialment si no hi ha pla especial aplicable.', '• PROCICAT (Pla territorial de PC de Catalunya; inclou PROCICAT-ferrocarril per a transport de passatgers per ferrocarril).\n• PBEM (Pla Bàsic d’Emergència Municipal): pla municipal multirisc per a riscos no especials.\n• PAM (Plans d’Actuació Municipal) i DUPROCIM (Document Únic de Protecció Civil Municipal que integra el PBEM i els PAM).'],
            ['4.1.3. Plans d’Autoprotecció (PAU)', 'Activitats privades o públiques que poden generar un risc o veure’s afectades (indústries, escoles, esdeveniments, hospitals...).', 'Estableixen l’organització interna d’autoprotecció, prevenció i evacuació. Són validats i homologats per la Generalitat o l’ajuntament segons el catàleg d’activitats, centres i instal·lacions afectades per la normativa de PAU.']
          ],
          footnote: 'Pregunta freqüent: el DUPROCIM integra en un sol document el Pla Bàsic d’Emergència Municipal (PBEM) i els diferents PAM municipals per riscos especials.'
        },
        {
          type: 'text',
          heading: '4.2–4.4. Els 4 Blocs, les 5 Fases del Cicle de Vida (4 anys) i el PLEGEM',
          paragraphs: [
            "Tot pla de protecció civil inclou 4 blocs essencials (4.2): 1. Identificació del risc (escenaris, intensitat/freqüència, afectació), 2. Organització operativa (grups actuants, coordinació/comandament, nivells d'activació i autoritats), 3. Operativitat del pla (procediments, avisos a la població, connexió amb altres plans) i 4. Inventari de recursos i infraestructures (materials/humans, infraestructures crítiques, logística).",
            "El cicle de vida d'un pla té 5 fases (4.3): 1. Redacció → 2. Aprovació → 3. Implantació → 4. Manteniment (revisió periòdica mínim cada 4 anys) → 5. Simulacres i avaluació.",
            "A nivell estatal (4.4), destaca el Pla Estatal General d'Emergències de Protecció Civil (PLEGEM): és el pla operatiu estatal que engloba i integra tots els plans estatals i autonòmics, amb especial atenció a les emergències multirisc (baixa probabilitat, però gran impacte), a més dels plans estatals especials."
          ]
        },
        {
          type: 'mnemonic',
          variant: 'mnemonic',
          title: 'Regla Mnemotècnica · 4 Blocs i 5 Fases del Cicle de Vida d’un Pla',
          acronym: 'R-A-I-M-S (4 anys)   |   PLEGEM = Pla Estatal General d’Emergències',
          trick:
            "• 5 fases del cicle de vida (R-A-I-M-S): 1. Redacció → 2. Aprovació → 3. Implantació → 4. Manteniment (mínim cada 4 anys) → 5. Simulacres i avaluació.\n• 4 blocs: 1. Identificació del risc, 2. Organització operativa, 3. Operativitat del pla, 4. Inventari de recursos i infraestructures.\n• PLEGEM: pla estatal que integra plans estatals i autonòmics (emergències multirisc).",
          example: 'La 5a fase del cicle de vida és Simulacres i avaluació (proves de funcionament i millores posteriors).'
        },
        {
          type: 'visualGuide',
          code: 'MAN.GRAL.001 · §4–5',
          title: 'Situacions PLEGEM i Estructura del Pla PROCICAT',
          imageSrc: '/manual-figures/t21_estructura_procicat.jpg',
          imageAlt: 'Diagrama de fases i situacions operatives PLEGEM i organigrama del pla PROCICAT',
          sourceLabel: 'Imatge oficial: MAN.GRAL.001 v.1 (pàg. 22) — Protecció Civil',
          metrics: [
            { value: 'Comitè d’Emerg.', label: 'Director + Consell + Gabinet' },
            { value: 'CECAT / CCA', label: 'Coordinació i terreny' },
            { value: '4 Grups', label: 'Interv. · Ordre · Sanit. · Logíst.' }
          ],
          example: 'Sota el Director del Pla hi actuen el Consell Assessor i el Gabinet d’Informació, coordinant els 4 Grups Actuants mitjançant el CECAT i el CCA.',
          keyPoint: 'El Director del Pla té el Consell Assessor i el Gabinet d’Informació, i coordina els 4 Grups Actuants mitjançant CECAT i CCA!'
        }
      ]
    },
    {
      pageNumber: 4,
      shortLabel: 'Pàg. 4 · Cap. 5-6 Operativa i Divulgació',
      title: '5–6. Estructura Operativa, Grups Actuants, PAG, Voluntariat, Centres i Divulgació',
      subtitle: 'Comitè d’Emergències, CCA, Grups actuants, PAG, Voluntariat, CECAT/CECOPAL, sales i Cap. 6.',
      blocks: [
        {
          type: 'table',
          title: '5.1–5.6. Òrgans de Comandament, Grups Actuants i PAG (MAN.GRAL.001)',
          subtitle: 'Composició oficial dels plans de protecció civil a Catalunya',
          headers: ['Òrgan / Grup Actuant', 'Qui l’Integra / Qui el Coordina?', 'Funció Específica a l’Emergència'],
          rows: [
            ['5.2. Direcció del Pla', 'Conseller/a d’Interior (o persona en qui delegui), en coordinació amb els alcaldes.', 'Activar/desactivar el pla, decidir actuacions estratègiques, gestionar recursos i definir la informació oficial.'],
            ['5.3. Comitè d’Emergències', 'Encapçalat pel Director del pla: Consell assessor + Gabinet d’informació + CECAT o CECOPAL.', 'Òrgan responsable de prendre les decisions estratègiques i dirigir la resposta (autonòmica al CECAT o municipal al CECOPAL).'],
            ['5.4. CCA (Centre de Comandament Avançat)', 'Per defecte, màxim responsable del Grup d’Intervenció (salvo designació diferent). Si és intencionat: Grup d’Ordre.', 'Espai segur però proper al sinistre des d’on es dirigeixen totes les actuacions in situ en comunicació permanent amb el CECAT.'],
            ['5.5.1. Grup d’Intervenció', 'Coordinador: Bombers de la Generalitat (o municipals). També serveis tècnics d’empresa/manteniment.', 'Extinció d’incendis, salvament i rescat, contenció/neutralització del risc, inspecció tècnica i control de danys estructurals.'],
            ['5.5.2. Grup Sanitari', 'Coordinador: SEM. També xarxa del sistema de Salut, Creu Roja i entitats sanitàries de suport.', 'Assistència sanitària als afectats, transport sanitari i atenció psicològica.'],
            ['5.5.3. Grup d’Ordre', 'Coordinador: Mossos d’Esquadra. També Agents rurals, Policies locals, Guàrdia Civil i Policia Nacional.', 'Control de perímetres i mobilitat, accessos i trànsit, evacuacions, protecció de béns, seguretat ciutadana i col·laboració judicial.'],
            ['5.5.4. Grup Logístic', 'Coordinador: DGPC. També PC local (tècnics/voluntariat), serveis municipals, empreses, Creu Roja/ONG.', 'Atenció a la població afectada, recuperació de serveis bàsics, subministraments, refugis/punts d’acollida i transport de mitjans.'],
            ['5.5.5. Grup d’Experts i Grup Judicial', 'Experts: científics, meteoròlegs, enginyers, químics (coordina segons el risc). Judicial: poder judicial, forenses.', 'Experts: avaluar escenaris i evolució del risc. Judicial: en víctimes múltiples o indicis criminals.'],
            ['5.6. PAG (Pla d’Actuació de Grup)', 'Cada grup actuant disposa del seu propi PAG.', 'Estableix com actua cada grup en les fases de l’emergència, integració al Pla general, protocols amb el CECAT i estructura interna.']
          ],
          footnote: 'No confondre: l’atenció psicològica forma part del Grup Sanitari (SEM), i l’atenció a la població/recuperació de serveis bàsics del Grup Logístic (DGPC). El PAG és el Pla d’Actuació de Grup.'
        },
        {
          type: 'table',
          title: '5.7–5.9 i Cap. 6. Voluntariat, Població, Centres de Coordinació i Divulgació',
          subtitle: 'Articulació del voluntariat, mesures a la població, sales operatives i educació en autoprotecció',
          headers: ['Concepte / Centre', 'Definició i Dades Oficials (MAN.GRAL.001)', 'Detall Clau d’Examen'],
          rows: [
            ['5.7. Voluntariat de PC', 'Associacions inscrites al registre oficial de Catalunya. Depèn funcionalment del municipi.', 'Nomenats per l’alcalde un cop superada una formació bàsica obligatòria. No substitueix els serveis d’intervenció: els complementa (informació, suport logístic, evacuació/acollida).'],
            ['5.8. Zones segures, Confinament i Evacuació', 'Confinament = espai tancat i segur (núvol tòxic, radiològic, fum dens).\nEvacuació = preventiva o urgent fora de la zona de perill.', 'La població és especialment vulnerable durant l’evacuació; amb poc temps material sovint és més segur el confinament. Punts d’acollida (5.8.2): aigua/aliments/mantes, assistència sanitària bàsica, descans, suport psicosocial, registre i seguretat.'],
            ['5.8.3. Alertes i ES-Alert', 'Alertes via SMS (sistema ES-Alert), ràdio/TV, xarxes socials oficials, altaveus i megafonia mòbil.', 'Missatges breus, directes, en llenguatge accessible i amb instruccions concretes, coordinats amb el pla activat.'],
            ['5.9.1–5.9.2. CECAT i CECOPAL', 'CECAT: situat a Barcelona amb una sala secundària a Tarragona (gestionat per DGPC).\nCECOPAL: àmbit municipal.', 'El CECAT monitoritza riscos, activa plans, coordina serveis i emet alertes. El CECOPAL es constitueix en activar-se el pla municipal.'],
            ['5.9.3–5.9.5. Sales de Bombers i 112', '6 sales de coordinació territorial + 1 Sala Central de Bombers (jeràrquicament superior; activa GRAE, GRAF, mitjans aeris).', 'Bombers de Barcelona té sala pròpia. Sistemes: xarxa RESCAT, GIS, connexió Copernicus/GDACS/CENEM. Protocol 112: recepció → validació (carta d’actuació) → difusió → activació.'],
            ['Cap. 6. Divulgació i sensibilització', 'Objectiu: coneixement de riscos, actituds preventives, instruccions d’autoprotecció i cultura de seguretat compartida.', 'Formats: tallers escolars, campanyes, jornades/simulacres i voluntariat. Destinataris (6.4): infants/joves, gent gran, persones amb discapacitat, professionals i ciutadania general.']
          ],
          footnote: 'Xifra exacta de sales de Bombers de la Generalitat al manual: 6 sales de coordinació territorial + 1 Sala Central de Bombers. CECAT: Barcelona (principal) i Tarragona (secundària).'
        }
      ]
    },
    {
      pageNumber: 5,
      isSummary: true,
      shortLabel: 'Pàg. 5 · 📌 Resum 1/2 (Xifres)',
      title: 'Resum Final (1/2): Taula Mestra de Lleis, Dates i Xifres (MAN.GRAL.001)',
      subtitle: 'Totes les lleis, anys, llindars de població i estructures del Tema 21 en una sola taula.',
      blocks: [
        {
          type: 'table',
          title: 'Síntesi Numèrica i Normativa Imprescindible — Tema 21 (Protecció Civil)',
          subtitle: 'Les 14 dades exactes que cauen als exàmens de Bombers sobre MAN.GRAL.001',
          headers: ['Concepte / Normativa', 'Valor Oficial Exacte (MAN.GRAL.001)', 'Clau per a l’Examen'],
          rows: [
            ['1. Les 4 Fases del Cicle de l’Emergència', '1. Reducció → 2. Preparació → 3. Resposta → 4. Recuperació', 'La Resiliència és la capacitat de resistir, absorbir, adaptar-se i recuperar-se'],
            ['2. Fórmula del Risc', 'Risc = Perill × Vulnerabilitat × Exposició', 'Si qualsevol dels 3 factors es redueix a 0, el risc desapareix'],
            ['3. Cronologia a Catalunya', '1986: Cos de Bombers · Llei 5/1994 · 1995: PROCICAT · Llei 4/1997', 'Creació també de la DGPC com a òrgan tècnic de planificació i coordinació'],
            ['4. Llei del Sistema Nacional de PC (Estat)', 'Llei 17/2015 (art. 28: interès nacional)', 'La UME assumeix direcció operativa en interès nacional; si no, recurs de suport'],
            ['5. Llindar d’obligació municipal de PC', '> 20.000 habitants (amb caràcter general)', 'L’alcalde dirigeix el CECOPAL i nomena el voluntariat després de formació bàsica'],
            ['6. Mecanisme Europeu UCPM (2001)', '4 eixos: Activació, ERCC (Brussel·les 24 h), Mòduls ECPP, Formació/Copernicus', 'Certificació ECPP en 3 passos: visita consultiva, table-top i exercici real de camp'],
            ['7. Els 4 Blocs d’un Pla de PC', '1. Identificació risc, 2. Organització operativa, 3. Operativitat, 4. Recursos i infraestructures', 'Recull escenaris, rols, procediments, avisos i recursos disponibles'],
            ['8. Les 5 Fases del Cicle de Vida d’un Pla', '1. Redacció → 2. Aprovació → 3. Implantació → 4. Manteniment → 5. Simulacres i avaluació', 'Revisió periòdica dins de Manteniment: mínim cada 4 anys'],
            ['9. PLEGEM (Estatal)', 'Pla Estatal General d’Emergències de Protecció Civil', 'Integra plans estatals i autonòmics; atenció a emergències multirisc (baixa prob., gran impacte)'],
            ['10. Comitè d’Emergències (5.3)', 'Consell assessor + Gabinet d’informació + CECAT / CECOPAL', 'Encapçalat pel Director del pla per prendre decisions estratègiques'],
            ['11. Els Grups Actuants (5.5)', 'Intervenció (Bombers) · Sanitari (SEM) · Ordre (Mossos) · Logístic (DGPC) · Experts · Judicial', 'Atenció psicològica = Sanitari | Atenció població i serveis bàsics = Logístic'],
            ['12. Coordinació del CCA (5.4)', 'Grup d’Intervenció (salvo designació diferent); intencionat → Grup d’Ordre', 'Espai segur però proper al sinistre, comunicat permanentment amb el CECAT'],
            ['13. PAG (5.6)', 'Pla d’Actuació de Grup', 'Detalla com actua, s’integra i es coordina cada grup actuant'],
            ['14. CECAT i Sales de Bombers (5.9)', 'CECAT: Barcelona + sala secundària Tarragona | 6 sales territorials + Sala Central', 'Bombers BCN té sala pròpia. Xarxa RESCAT i telèfon 112 (carta d’actuació)']
          ],
          footnote: 'Pàgina 1 de 2 del Resum Executiu del Tema 21 (MAN.GRAL.001).'
        }
      ]
    },
    {
      pageNumber: 6,
      isSummary: true,
      shortLabel: 'Pàg. 6 · 📌 Resum 2/2 (Plans i Paranys)',
      title: 'Resum Final (2/2): Mapa de Plans Especials, Confinament vs. Evacuació i Paranys',
      subtitle: 'Totes les sigles dels plans d’emergència de Catalunya i criteris operatius clau.',
      blocks: [
        {
          type: 'mnemonic',
          variant: 'mnemonic',
          title: 'Diccionari Ràpid de Sigles de Plans de Catalunya (No en fallis cap!)',
          acronym: 'PROCICAT | DUPROCIM | PLEGEM | PAG | PAU | INFOCAT | PLASEQCAT | VENTCAT',
          trick:
            "• PROCICAT: Pla Territorial de Catalunya (inclou PROCICAT-ferrocarril) | DUPROCIM: Unifica PBEM i els PAM municipals.\n• PLEGEM: Pla Estatal General d'Emergències (integra plans estatals i autonòmics) | PAG: Pla d'Actuació de Grup (§5.6).\n• PAU: Pla d'Autoprotecció d'activitats privades o públiques (validat/homologat per Generalitat o ajuntament).\n• PLANS ESPECIALS: INFOCAT (forestal), INUNCAT (inundacions), NEUCAT (nevades), VENTCAT (vent fort), SISMICAT (sismes), PLASEQCAT / PLASEQTA (indústria química), TRANSCAT (transport MMPP), CAMCAT (medi marí), RADCAT (radiològic), AEROCAT (aeronàutiques), ALLAUCAT (allaus) i Pla de Pandèmies.\n• CONFINAMENT vs. EVACUACIÓ: Núvol tòxic/radiològic/fum dens o poc temps material → Confinament | Evacuació: preventiva o urgent.",
          example: 'Un accident amb transport de mercaderies perilloses activa el TRANSCAT, no el PLASEQCAT (que és per a accidents químics a la indústria).'
        }
      ]
    }
  ],
  quiz: [
    {
      id: 'q21-1',
      difficulty: 'Mitjà',
      question: "Segons el manual MAN.GRAL.001 (§3.3.1), a partir de quina xifra de població estan obligats els municipis, amb caràcter general, a disposar d'un servei municipal de protecció civil?",
      options: [
        'Més de 5.000 habitants (o municipis inclosos en àrees metropolitanes)',
        'Més de 10.000 habitants (o municipis que formin part d\'una mancomunitat)',
        'Més de 20.000 habitants',
        'Més de 50.000 habitants (o capitals de comarca amb cos de policia local)'
      ],
      correctIndex: 2,
      explanation: 'Els municipis de més de 20.000 habitants estan obligats a disposar d’un servei municipal de protecció civil amb caràcter general (tècnic i/o voluntariat).'
    },
    {
      id: 'q21-2',
      difficulty: 'Mitjà',
      question: "Qui assumeix per defecte la coordinació del Centre de Comandament Avançat (CCA) sobre el terreny, i en quin cas passa automàticament al Grup d'Ordre segons l'apartat 5.4 de MAN.GRAL.001?",
      options: [
        'Sempre l’alcalde del municipi afectat, excepte quan s’activi el PROCICAT i passi directament al director del CECAT.',
        'El màxim responsable del Grup d’Intervenció (salvo que la Direcció del Pla designi una altra persona); si l’emergència té caràcter intencionat, recau automàticament en el màxim responsable del Grup d’Ordre.',
        'Sempre el cap del SEM (Grup Sanitari) quan hi ha múltiples víctimes, excepte en incendis forestals declarats en l’INFOCAT.',
        'El delegat territorial del Govern de la Generalitat, excepte en emergències municipals que coordina la Policia Local.'
      ],
      correctIndex: 1,
      explanation: "L'apartat 5.4 estableix que per defecte coordina el CCA el responsable del Grup d'Intervenció present sobre el terreny, tret que el director del Pla designi un altre responsable. En emergències on es determini caràcter intencionat, recau automàticament en el màxim responsable del Grup d'Ordre."
    },
    {
      id: 'q21-3',
      difficulty: 'Mitjà',
      question: "Segons l'apartat 4.3 del manual MAN.GRAL.001, cada quant de temps s'ha de fer com a mínim la revisió periòdica d'un pla de protecció civil dins la fase de manteniment?",
      options: ['Cada any', 'Cada 2 anys', 'Mínim cada 4 anys', 'Cada 10 anys'],
      correctIndex: 2,
      explanation: "Dins la fase 4 (Manteniment) del cicle de vida d'un pla, s'estableix una revisió periòdica com a mínim cada 4 anys."
    },
    {
      id: 'q21-4',
      difficulty: 'Mitjà',
      question: "Què és el DUPROCIM dins de l'arquitectura de plans de protecció civil de Catalunya, i què és el PLEGEM?",
      options: [
        'DUPROCIM és el pla especial químic de Tarragona; PLEGEM és el pla d’autoprotecció municipal.',
        'DUPROCIM és el Document Únic de Protecció Civil Municipal (integra el PBEM i els PAM municipals); PLEGEM és el Pla Estatal General d’Emergències de Protecció Civil.',
        'DUPROCIM és el protocol d’emergències en ferrocarrils; PLEGEM és el pla intern del Cos de Bombers.',
        'DUPROCIM és el sistema d’alerta ES-Alert; PLEGEM és el centre europeu de Brussel·les (ERCC).'
      ],
      correctIndex: 1,
      explanation: 'El DUPROCIM unifica en un sol document el PBEM i els PAM municipals per riscos especials. El PLEGEM és el Pla Estatal General d’Emergències de Protecció Civil, que integra tots els plans estatals i autonòmics amb especial atenció a les emergències multirisc.'
    },
    {
      id: 'q21-5',
      difficulty: 'Difícil',
      question: "Com s'estructura la xarxa de sales operatives del Cos de Bombers de la Generalitat i on s'ubica el CECAT segons l'apartat 5.9 del manual MAN.GRAL.001?",
      options: [
        '4 sales provincials de Bombers i CECAT situat únicament a Tarragona.',
        '6 sales de coordinació territorial i 1 Sala Central de Bombers (jeràrquicament superior); el CECAT està situat a Barcelona i disposa d’una sala secundària a Tarragona.',
        '10 sales comarcals i 2 CECAT idèntics a Lleida i Girona.',
        '1 sala única al CECAT i 8 sales regionals dependents del 112.'
      ],
      correctIndex: 1,
      explanation: 'Bombers de la Generalitat disposa de 6 sales de coordinació territorial i 1 Sala Central de Bombers (que coordina generalment i activa GRAE, GRAF, mitjans aeris). El CECAT és a Barcelona amb una sala secundària a Tarragona.'
    },
    {
      id: 'q21-6',
      difficulty: 'Mitjà',
      question: "Quines són les 4 fases del cicle de gestió de les emergències segons el capítol 1 del manual MAN.GRAL.001 i què s'entén per resiliència?",
      options: [
        "Reducció, Preparació, Resposta i Recuperació; la resiliència és la capacitat d'una persona, comunitat, organització o sistema per resistir, absorbir, adaptar-se i recuperar-se davant una situació adversa.",
        "Redacció, Aprovació, Implantació i Simulacres; la resiliència és la capacitat operativa d'extingir un incendi en menys d'una hora.",
        "Alerta, Confinament, Evacuació i Acollida; la resiliència és la disponibilitat de vehicles pesants en un parc de bombers.",
        "Prevenció, Sanció, Rehabilitació i Control; la resiliència és l'estabilitat estructural al foc d'un edifici."
      ],
      correctIndex: 0,
      explanation: "El cicle de gestió d'emergències consta de 4 fases (Reducció, Preparació, Resposta i Recuperació) i la resiliència és la capacitat de resistir, absorbir, adaptar-se i recuperar-se d'una emergència sortint-ne enfortits."
    },
    {
      id: 'q21-7',
      difficulty: 'Fàcil',
      question: "Quins tres factors componen la fórmula del risc en protecció civil i què passa si un d'aquests factors es redueix a zero?",
      options: [
        "Risc = Probabilitat + Cost + Temps; si un és zero, el risc augmenta.",
        "Risc = Intensitat × Durada × Superfície; si l'exposició és zero, el risc és màxim.",
        "Risc = Gravetat × Mitjans × Pressió; el risc mai pot ser zero.",
        "Risc = Perill × Vulnerabilitat × Exposició; si qualsevol dels tres components es redueix a zero, el risc desapareix."
      ],
      correctIndex: 3,
      explanation: "La fórmula del risc és Risc = Perill × Vulnerabilitat × Exposició. Com que és un producte, si qualsevol dels tres factors és zero, el risc desapareix."
    },
    {
      id: 'q21-8',
      difficulty: 'Mitjà',
      question: "Quina relació cronològica i normativa és correcta segons el capítol 3 de MAN.GRAL.001?",
      options: [
        "1986: aprovació del PROCICAT | 1995: Llei 5/1994 | 1997: creació del Cos de Bombers de la Generalitat.",
        "1986: creació del Cos de Bombers de la Generalitat | 1995: aprovació progressiva de plans inclòs PROCICAT | Llei 5/1994 (Bombers), Llei 4/1997 (PC Catalunya) i Llei 17/2015 (Sistema Nacional de PC).",
        "1994: Llei 4/1997 de Protecció Civil | 1995: Llei 17/2015 estatal | 1997: creació del Mecanisme Europeu UCPM.",
        "1986: creació de la UME | 1995: Llei 17/2015 | 2001: aprovació del PROCICAT."
      ],
      correctIndex: 1,
      explanation: "El manual situa la creació del Cos de Bombers de la Generalitat el 1986, el PROCICAT el 1995, la Llei 5/1994 (Bombers), la Llei 4/1997 (PC Catalunya) i la Llei 17/2015 (Sistema Nacional de PC)."
    },
    {
      id: 'q21-9',
      difficulty: 'Mitjà',
      question: "Quin és l'ordre exacte de les 5 fases del cicle de vida d'un pla de protecció civil segons l'apartat 4.3 del manual MAN.GRAL.001?",
      options: [
        "Elaboració → Aprovació → Homologació → Implantació → Manteniment.",
        "Redacció → Aprovació → Implantació → Manteniment (revisió mínim cada 4 anys) → Simulacres i avaluació.",
        "Identificació → Organització → Operativitat → Recursos → Desactivació.",
        "Redacció → Simulacres → Aprovació → Manteniment → Implantació."
      ],
      correctIndex: 1,
      explanation: "Segons l'apartat 4.3, les 5 fases del cicle de vida d'un pla són: 1. Redacció, 2. Aprovació, 3. Implantació, 4. Manteniment (revisió periòdica mínim cada 4 anys) i 5. Simulacres i avaluació."
    },
    {
      id: 'q21-10',
      difficulty: 'Mitjà',
      question: "Què és un PAG (apartat 5.6 de MAN.GRAL.001) i quina mesura de protecció a la població és sovint més segura quan hi ha poc temps material davant un núvol tòxic exterior?",
      options: [
        "PAG = Pla d'Actuació de Grup (com actua i s'integra cada grup actuant) | Mesura = Confinament en un espai tancat i segur.",
        "PAG = Punt d'Acollida General de població evacuada | Mesura = Evacuació urgent en vehicles particulars.",
        "PAG = Pla d'Autoprotecció General | Mesura = Mantenir portes i finestres obertes per ventilar.",
        "PAG = Protocol d'Alerta Global | Mesura = Desplaçar la població a la via pública."
      ],
      correctIndex: 0,
      explanation: "El PAG és el Pla d'Actuació de Grup (§5.6), que detalla com actua cada grup actuant i com s'integra dins del pla general. Davant un risc exterior (núvol tòxic, radiològic, fum dens) o poc temps material, el confinament sovint és molt més segur que l'evacuació."
    },
    {
      id: 'q21-11',
      difficulty: 'Difícil',
      question: "Quins són els 3 passos del procés rigorós de certificació dels mòduls d'intervenció registrats a l'ECPP (European Civil Protection Pool) dins el Mecanisme Europeu (UCPM, apartat 3.5.1)?",
      options: [
        "1) Sol·licitud a l'ERCC → 2) Enviament d'ofertes → 3) Acceptació per l'Estat afectat.",
        "1) Visita consultiva → 2) Exercici de taula/despatx (table-top) → 3) Exercici real de camp.",
        "1) Redacció → 2) Homologació → 3) Simulacre nacional.",
        "1) Inscripció al 112 → 2) Validació per la UME → 3) Desplegament automàtic per l'ERCC."
      ],
      correctIndex: 1,
      explanation: "Segons §3.5.1, els mòduls oferts a l'ECPP han de superar una certificació en 3 passos: visita consultiva, exercici de taula/despatx (table-top) i exercici real de camp. El funcionament global de l'UCPM s'articula en 4 eixos: Activació, ERCC (Brussel·les 24 h), Mòduls ECPP i Formació/prevenció (Copernicus)."
    },
    {
      id: 'q21-12',
      difficulty: 'Difícil',
      question: "Quins grups actuants defineix l'apartat 5.5 del manual MAN.GRAL.001, i quin objectiu principal té el PLEGEM (§4.4)?",
      options: [
        "Intervenció, Sanitari, Ordre, Logístic, Grup d'experts i Grup judicial; PLEGEM és el Pla Estatal General d'Emergències que integra tots els plans estatals i autonòmics (emergències multirisc).",
        "Intervenció, Ordre, Sanitari, Logístic i Assistència Social/Psicològica; PLEGEM és el pla intern del Cos de Bombers.",
        "Extinció, Aeri, Marítim, Comunicacions i Jurídic; PLEGEM regula els plans d'autoprotecció d'hospitals.",
        "Municipal, Comarcal, Autonòmic, Estatal i Europeu; PLEGEM regula les sirenes de risc químic."
      ],
      correctIndex: 0,
      explanation: "L'apartat 5.5 defineix els grups actuants: Intervenció (Bombers), Sanitari (SEM, inclou atenció psicològica), Ordre (Mossos), Logístic (DGPC, inclou atenció a població i recuperació de serveis bàsics), Grup d'experts i Grup judicial. El PLEGEM (§4.4) és el pla operatiu estatal que integra plans estatals i autonòmics, amb especial atenció a emergències multirisc de baixa probabilitat però gran impacte."
    },
    {
      id: 'q21-13',
      difficulty: 'Mitjà',
      question: "Segons l'article 28 de la Llei 17/2015 recollit a l'apartat 3.4.3 de MAN.GRAL.001, quin paper assumeix la Unitat Militar d'Emergències (UME) quan es declara una emergència d'interès nacional respecte de quan NO es declara?",
      options: [
        "No pot intervenir mai fora de l'interès nacional; en interès nacional actua sota les ordres directes de l'alcalde del municipi afectat.",
        "En interès nacional assumeix la direcció operativa sota la direcció del Ministre de l'Interior; si no s'ha declarat l'interès nacional, es pot sol·licitar com a recurs de suport.",
        "Sempre assumeix la direcció política i estratègica de tots els plans autonòmics PROCICAT i INFOCAT.",
        "Només intervé en emergències europees activades des de l'ERCC de Brussel·les."
      ],
      correctIndex: 1,
      explanation: "Segons §3.4.3, en una emergència d'interès nacional (art. 28 Llei 17/2015), la UME n'assumeix la direcció operativa sota la direcció del Ministre de l'Interior. Si no s'ha declarat, es pot sol·licitar com a recurs de suport."
    },
    {
      id: 'q21-14',
      difficulty: 'Mitjà',
      question: "D'acord amb l'apartat 5.7 del manual MAN.GRAL.001, de qui depèn funcionalment el voluntariat de protecció civil, qui el nomena i quina és la seva relació amb els serveis d'intervenció?",
      options: [
        "Depèn del Ministeri de l'Interior, el nomena el director de l'ERCC i substitueix el Grup d'Intervenció en incendis urbans.",
        "Depèn funcionalment del municipi, el nomena el seu alcalde un cop superada una formació bàsica obligatòria, i no substitueix els serveis d'intervenció sinó que els complementa.",
        "Depèn exclusivament de la Direcció General de Protecció Civil sense vinculació municipal i no necessita cap formació prèvia.",
        "Només pot actuar fora del seu municipi d'origen i realitza funcions de Grup Judicial."
      ],
      correctIndex: 1,
      explanation: "Segons §5.7, el voluntariat depèn funcionalment del municipi (àmbit propi, i excepcionalment fora per acord o petició autonòmica), és nomenat per l'alcalde un cop superada una formació bàsica obligatòria, i NO substitueix els serveis d'intervenció sinó que els complementa (informació, suport logístic, atenció a afectats, simulacres)."
    },
    {
      id: 'q21-15',
      difficulty: 'Fàcil',
      question: "Quina afirmació recull correctament el capítol 6 (Divulgació i sensibilització) del manual MAN.GRAL.001?",
      options: [
        "La divulgació s'adreça únicament al personal professional de Bombers i evita la participació del voluntariat.",
        "L'educació en autoprotecció genera por i per això només s'imparteix després que s'hagi produït una catàstrofe.",
        "La divulgació ha de ser universal però segmentada (infants/joves, gent gran, persones amb discapacitat, professionals i ciutadania general), i l'autoprotecció genera confiança i capacitat de resposta.",
        "L'únic format vàlid de divulgació són les alertes SMS enviades pel sistema ES-Alert durant l'emergència."
      ],
      correctIndex: 2,
      explanation: "El capítol 6 destaca que la divulgació ha de ser universal però segmentada per col·lectius (§6.4), combina formats com tallers escolars, campanyes, jornades/simulacres i voluntariat (§6.3), i recorda que l'autoprotecció no genera por, sinó confiança i capacitat de resposta (§6.5)."
    },
    {
      id: 'q21-16',
      difficulty: 'Difícil',
      question: "En relació amb les mesures de protecció a la població, el Comitè d'Emergències i els centres de coordinació (Capítol 5 de MAN.GRAL.001), quina afirmació és INCORRECTA?",
      options: [
        "El Comitè d'Emergències (§5.3) està encapçalat pel Director del pla i integrat pel Consell assessor, el Gabinet d'informació i el CECAT o CECOPAL.",
        "El sistema ES-Alert permet enviar alertes via SMS als telèfons mòbils de la zona afectada amb missatges breus, directes i instruccions concretes.",
        "El PAG (Pla d'Actuació de Grup) és un espai físic situat fora del radi d'afectació per allotjar la població evacuada i repartir mantes.",
        "Els punts d'acollida i suport a evacuats (§5.8.2) garanteixen aigua, aliments, mantes, assistència sanitària bàsica, descans, suport psicosocial, registre i seguretat."
      ],
      correctIndex: 2,
      explanation: "Afirmació incorrecta: el PAG (§5.6) és el Pla d'Actuació de Grup (document que detalla l'actuació i integració de cada grup actuant), no pas un espai físic d'acollida."
    },
    {
      id: 'q21-17',
      difficulty: 'Mitjà',
      question: "Quins plans especials de protecció civil de Catalunya citats a l'apartat 4.1.1 de MAN.GRAL.001 s'activen davant una contaminació del medi marí, un episodi de vent fort i una emergència aeronàutica?",
      options: [
        "INUNCAT (medi marí), NEUCAT (vent fort) i TRANSCAT (aeronàutiques).",
        "CAMCAT (medi marí), VENTCAT (vent fort) i AEROCAT (aeronàutiques).",
        "PLASEQCAT (medi marí), VENCAT (vent fort) i RADCAT (aeronàutiques).",
        "SISMICAT (medi marí), ALLAUCAT (vent fort) i Pla de Pandèmies (aeronàutiques)."
      ],
      correctIndex: 1,
      explanation: "Segons §4.1.1 del manual: CAMCAT (contaminació del medi marí), VENTCAT (episodis de vent fort) i AEROCAT (emergències aeronàutiques)."
    },
    {
      id: 'q21-18',
      difficulty: 'Mitjà',
      question: "Dins dels grups actuants descrits a l'apartat 5.5 de MAN.GRAL.001, quin grup inclou l'atenció psicològica i quin s'encarrega de l'atenció a la població afectada i la recuperació de serveis bàsics?",
      options: [
        "Grup d'Ordre (atenció psicològica) i Grup d'Intervenció (recuperació de serveis bàsics).",
        "Grup Sanitari — coordinat pel SEM (inclou atenció psicològica) i Grup Logístic — coordinat per la DGPC (inclou atenció a la població i recuperació de serveis bàsics).",
        "Grup d'Experts (atenció psicològica) i Grup Judicial (atenció a la població afectada).",
        "Grup Logístic (atenció psicològica) i Grup Sanitari (recuperació de serveis bàsics i transport de mitjans)."
      ],
      correctIndex: 1,
      explanation: "Segons §5.5.2, el Grup Sanitari (coordinat pel SEM) realitza assistència sanitària, transport sanitari i atenció psicològica. Segons §5.5.4, el Grup Logístic (coordinat per la DGPC) assumeix l'atenció a la població afectada, la recuperació de serveis bàsics i el suport material/logístic."
    }
  ]
};
