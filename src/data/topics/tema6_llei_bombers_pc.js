export const tema6LleiBombersPc = {
  id: 'tema-6',
  number: 6,
  code: 'Llei 5/1994 · Llei 4/1997 · DL 14/2025',
  title: 'Llei de Bombers (5/1994) i Llei de Protecció Civil (4/1997)',
  category: 'Legislació i Normativa — Bloc General',
  estimatedMinutes: 70,
  importance: {
    title: 'Anàlisi d\'Importància · Tema 6',
    frequency: 'Molt Alta (El cor legal del Cos de Bombers)',
    summary:
      'Tema troncal de l\'oposició. Contrasta dues lleis bessones: Llei 5/1994 (estructura del Cos de Bombers, amb la novetat del DL 14/2025 que crea l\'Escala de Suport amb EPAF al C2, i règim de FALTES) vs Llei 4/1997 (Protecció Civil, plans, evacuació/confinament, autoritats i règim d\'INFRACCIONS).',
    hotTopics: [
      'Novetat DL 14/2025: 4 escales a l\'art. 15 (Superior, Executiva, Tècnica, De suport: TECOR, TEOV, EPAF C2, TELOG)',
      'Agent de l\'autoritat (Cos i entitats locals; NO voluntaris ni bombers d\'empresa) i 2a activitat (3 metges)',
      'Llei 5/1994 FALTES (alcohol = Greu; embriaguesa/drogues = Molt greu) vs Llei 4/1997 INFRACCIONS',
      'Llei 4/1997: Evacuació s\'ORDENA / Confinament es RECOMANA; 2 autoritats (Alcalde i Conseller); plans i homologació'
    ],
    traps: [
      'L\'Escala de suport (art. 15 DL 14/2025) s\'accedeix per concurs oposició lliure i NO pot promocionar a les altres escales!',
      'El Govern NO és autoritat de Protecció Civil (només Alcalde i Conseller)!',
      'Impedir requisa = Molt greu / Obstaculitzar requisa = Greu; però en INSPECCIÓ, tant impedir com obstaculitzar = Molt greu!'
    ]
  },
  pages: [
    {
      pageNumber: 1,
      shortLabel: 'Pàg. 1 · Llei 5/1994: Cos i Escales',
      title: '1. Llei 5/1994 de Bombers: Serveis, Autoritat i Noves Escales (DL 14/2025)',
      subtitle: 'Organització del Cos, antiguitats de promoció i segona activitat',
      isSummary: false,
      blocks: [
        {
          type: 'text',
          heading: '1.1 Naturalesa, prestació vs requisa i agents de l\'autoritat',
          paragraphs: [
            'La Llei 5/1994 té 70 articles vius (79 + 3 bis - 12 derogats). L\'article 3 distingeix entre prestació personal obligatòria (NO s\'indemnitza) i requisa de béns (SÍ s\'indemnitza).',
            'Tenen condició d\'agent de l\'autoritat els membres del Cos de Bombers de la Generalitat i dels serveis locals en acte de servei — i fora de servei si s\'acrediten prèviament en situació d\'urgència.',
            'No confondre! Els bombers voluntaris (vinculats per nomenament, ni funcionaris ni laborals) i els bombers d\'empresa (habilitats per l\'ISPC) NO tenen la condició d\'agent de l\'autoritat.'
          ]
        },
        {
          type: 'text',
          heading: '1.2 Funcions (art. 13), organització territorial i municipis > 20.000 hab.',
          paragraphs: [
            'L\'art. 13 enumera 10 funcions (salvament marítim a requeriment). El comandament superior correspon al titular del Departament; en el sinistre mana el Cos llevat que s\'activi un pla de protecció civil.',
            'L\'organització territorial bàsica és Parc → Zona (comarcal) → Brigada. TRAMPA LITERAL: els municipis de MÉS de 20.000 habitants (> 20.000, NO «a partir de 20.000»!) tenen servei mínim obligatori (o dispensa / actuació subsidiària de la Generalitat).',
            'Jubilació forçosa: 65 anys (DA 7a); l\'escala bàsica està declarada en extinció des de l\'1-1-2024 (DT 12a).'
          ]
        },
        {
          type: 'table',
          title: 'Les 4 Escales de Bombers (art. 15, actualitzat DL 14/2025)',
          subtitle: 'Categories, grups i antiguitat per promocionar',
          headers: ['Escala', 'Categories i Grup', 'Antiguitat / Regla promoció'],
          rows: [
            ['Superior', 'Inspector (Grup A)', '3 anys com a sotsinspector (fins al 65% places promoció)'],
            ['Executiva', 'Sotsinspector (Grup B)', '3 anys com a oficial'],
            ['Tècnica', 'Oficial, Sergent, Caporal, Bomber de 1a (Grup C1)', 'Bomber 1a: 2a/10a/5a · Caporal: 4a (o 2a bàsica) · Sergent/Oficial: 2a'],
            ['De suport (DL 14/2025)', 'TECOR, TEOV, EPAF (grup C2!), TELOG (C1/C2)', 'Concurs oposició lliure · NO pot promocionar a les altres escales!']
          ],
          footnote: 'Art. 39–40 Segona activitat: tribunal de 3 metges (1 Departament, 1 interessat, 1 per sorteig CatSalut).'
        },
        {
          type: 'table',
          title: 'Jerarquia i Accés al Cos de Bombers (Llei 5/1994 + DL 14/2025)',
          subtitle: 'Conseller/a d’Interior (comandament superior i potestat disciplinària) → 4 Escales',
          headers: ['Categoria', 'Escala / Grup', 'Titulació i Antiguitat', 'Sistema d’Accés'],
          rows: [
            ['Inspector/a', 'Superior (A1)', 'Grau universitari · 3 anys com a sotsinspector (PI)', 'Lliure o PI (fins al 65% reserva) · Concurs-oposició + ISPC'],
            ['Sotsinspector/a', 'Executiva (A2)', 'Grau universitari · 3 anys com a oficial (PI)', 'Lliure o PI (fins al 65% reserva) · Concurs-oposició + ISPC'],
            ['Oficial · Sergent · Caporal · Bomber 1a', 'Tècnica (C1)', 'BTX / Grau mitjà · Bomber 1a: 2a/10a/5a · Caporal: 4a · Sergent/Oficial: 2a', 'Bomber 1a: lliure + ISPC + pràctiques · Comandaments: PI'],
            ['TECOR · TEOV · EPAF · TELOG', 'De suport (DL 14/2025 · C1/C2)', 'Segons categoria (EPAF = C2)', 'Concurs-oposició lliure · NO promociona a les altres escales!']
          ],
          footnote: 'Conseller/a d’Interior: direcció, coordinació i inspecció del Cos, desplegament territorial, distincions i potestat disciplinària.'
        },
        {
          type: 'diagram',
          title: 'Esquema Visual: Escales, Categories, Suport (DL 14/2025) i Faltes (Llei 5/1994)',
          diagramType: 't6_bombers_escales_esquema',
          caption: 'Jerarquia completa del Cos de Bombers de la Generalitat i règim disciplinari.'
        }
      ]
    },
    {
      pageNumber: 2,
      shortLabel: 'Pàg. 2 · Llei 5/1994: Deures i Faltes',
      title: '2. Llei 5/1994: Deures i Règim Disciplinari (Faltes)',
      subtitle: 'Faltes molt greus (7), greus (7) i lleus (3) del Cos de Bombers',
      isSummary: false,
      blocks: [
        {
          type: 'text',
          heading: '2.1 Deures (arts. 36–38) i Faltes (arts. 41–45) — Matisos clau',
          paragraphs: [
            'L\'article 36.f obliga a romandre al lloc de treball fins a l\'arribada del relleu O si la gravetat del sinistre ho exigeix. La lletra h (modificada pel DL 14/2025) regula les incompatibilitats. La instrucció d\'expedients disciplinaris l\'incoa sempre la Direcció General.',
            'Quadre de faltes (7 molt greus, 7 greus, 3 lleus) — No confondre!:\n• Alcohol: consumir alcohol en servei = falta GREU; embriagar-se o consumir drogues = falta MOLT GREU.\n• Crides d\'emergència: no acudir estant en servei = MOLT GREU; no comparèixer estant lliure de servei amb ordre expressa = GREU.\n• Faltes lleus (3): portar malament l\'uniforme o no fer el relleu adequadament quan no revesteixi gravetat.'
          ]
        },
        {
          type: 'table',
          title: 'Règim Disciplinari Llei 5/1994: Faltes Molt Greus, Greus i Lleus',
          subtitle: 'Classificació visual i òrgans competents en l’expedient disciplinari',
          headers: ['Tipus de Falta', 'Conductes Clau (art. 41–43)', 'Incoació i Imposició de Sanció'],
          rows: [
            ['Molt Greus (7)', 'Embriagar-se o consumir drogues; negar-se a proves mèdiques; insubordinació; no acudir a crides estant de servei; maltractament greu a ciutadania; falsificació/destrucció de documents; sostracció de material o gratificacions.', 'Incoa: Director General (DGPEIS)\nImposa: Conseller/a d’Interior'],
            ['Greus (7)', 'Consumir alcohol en servei (sense embriaguesa); actes contra el Cos/Institucions; no donar compte a superiors; abús que perjudiqui la ciutadania; ús d’uniforme/material fora de servei; no acudir a crida lliure de servei amb ordre; negar-se a revisions preventives.', 'Incoa: Director General (DGPEIS)\nImposa: Director General (DGPEIS)'],
            ['Lleus (3)', 'Descurança injustificada en la presentació personal; no presentar-se amb l’uniforme al relleu de torn; incompliment de funcions bàsiques (si no és greu ni molt greu).', 'Incoa: Director General (DGPEIS)\nImposa: Director General (DGPEIS)']
          ],
          footnote: 'Prestacions personals (risc greu): obligatòries SENSE indemnització. Requisa/ocupació de béns: DRET a indemnització.'
        }
      ]
    },
    {
      pageNumber: 3,
      shortLabel: 'Pàg. 3 · Llei 4/1997: Plans i Òrgans',
      title: '3. Llei 4/1997 de Protecció Civil: Plans, Autoritats i Infraestructures',
      subtitle: 'Qui mana, com s\'aproven els plans i diferència entre Previsió i Prevenció',
      isSummary: false,
      blocks: [
        {
          type: 'text',
          heading: '3.1 Conceptes clau, plans (art. 15) i autoritats',
          paragraphs: [
            'L\'art. 2 enumera 4 principis d\'inspiració i 8 principis d\'organització. Cal distingir Previsió (saber ON és el risc → Mapa de Protecció Civil, art. 12) de Prevenció (evitar que PASSI → inspecció i vigilància). Durant una emergència, l\'evacuació s\'ORDENA i el confinament es RECOMANA (si no hi ha pla, l\'alcalde pot declarar l\'emergència).',
            'Només hi ha 2 autoritats de Protecció Civil: l\'Alcalde i el Conseller d\'Interior (el Govern NO és autoritat de Protecció Civil!). El CECAT no té personalitat jurídica pròpia. Comissions: de Catalunya (homologa plans), Municipal (obligatòria en municipis > 50.000 hab., NO homologa) i Comarcal (facultativa).',
            'L\'estructura d\'un pla consta de: Comitè d\'Emergència (Director + Consell Assessor + Gabinet d\'Informació), 4 Grups d\'actuació (Intervenció, Ordre, Sanitari, Logístic) i 3 infraestructures (CRA, CCO, CCA). Revisió cada 4 anys. Simulacres escolars ≥ 1 cop/any.'
          ]
        },
        {
          type: 'diagram',
          title: 'Esquema Visual: Sistema de Protecció Civil de Catalunya (Llei 4/1997)',
          diagramType: 't6_proteccio_civil_esquema',
          caption: 'Autoritats, Comissions, 3 tipus de Plans (6 Especials I-S-Q-M-F-V), 4 Grups d’Actuació i 3 Infraestructures.'
        },
        {
          type: 'table',
          title: 'Tipus de Plans de Protecció Civil: Territorials vs Especials (Generalitat vs Municipals)',
          subtitle: 'Noms oficials dels plans, àmbit, obligatorietat i tràmit (Informe previ · Aprovació · Homologació)',
          headers: ['Tipus i Àmbit', 'Nom del Pla / Plans Concrets', 'Què és i Quan és Obligatori', 'Informe Previ · Aprovar · Homologar'],
          rows: [
            ['Territorial · Generalitat', 'PROCICAT (Pla de Protecció Civil de Catalunya)', 'Pla territorial d’àmbit superior i multirisc. Preveu emergències, catàleg de recursos, actuacions i restabliment. El Govern informa anualment al Parlament.', 'Informe: CPCC\nAprova: Govern\nÀmbit català (Llei 4/1997): NO requereix homologació CPCC\nÀmbit estatal: informe/homologació CNPC'],
            ['Territorial · Municipal', 'PBEM (Pla Bàsic d’Emergència Municipal)', 'Posada en pràctica del PROCICAT al municipi. Obligatori en municipis > 20.000 hab., turístics o de risc especial.', 'Informe: CPCM (si n’hi ha)\nAprova: Ple municipal\nHomologa: CPCC'],
            ['Especial · Generalitat', 'AEROCAT (aeronàutic), ALLAUCAT (allaus), CAMCAT (aigües marines), INFOCAT (inc. forestals), INUNCAT (inundacions), NEUCAT (nevades), PANDÈMIES, PLASEQCAT / PLASEQTA (químic Catalunya / Tarragona), RADCAT (radiològic, no PENTA), SISMICAT (terratrèmols), TRANSCAT (MMPP), VENTCAT (ventades)', 'Riscos concrets que requereixen metodologia tècnica-científica pròpia. (Llei 4/1997 art. 15 destaca 6 declarats d’interès de Catalunya: I-S-Q-M-F-V).', 'Informe: CPCC\nAprova: Govern\nÀmbit català (Llei 4/1997): NO requereix homologació CPCC\nÀmbit estatal: informe/homologació CNPC'],
            ['Especial · Municipal', 'PAM (Pla d’Actuació Municipal)', 'Posada en pràctica municipal d’un Pla Especial de la Generalitat (ex: PAM per INUNCAT, INFOCAT, VENTCAT...). Obligatori als municipis afectats pel risc.', 'Informe: CPCM (si n’hi ha)\nAprova: Ple municipal\nHomologa: CPCC'],
            ['Específic · Municipal', 'PEM (Pla Específic Municipal)', 'Per emergències/riscos concrets d’un municipi quan NO hi ha pla especial de la Generalitat. Si després es crea el pla especial, el PEM passa a ser PAM.', 'Informe: CPCM (si n’hi ha)\nAprova: Ple municipal\nHomologa: CPCC'],
            ['Unificació Municipal', 'DUPROCIM (Decret 155/2015)', 'Document Únic de Protecció Civil Municipal que unifica PBEM + PAMs + PEMs en un sol document.', 'Mateix tràmit municipal (Ple + homologació CPCC)'],
            ['Autoprotecció', 'PAU (Pla d’Autoprotecció)', 'Per centres, empreses i instal·lacions amb risc propi o exposició greu (Decret 30/2015). Revisió cada 4 anys.', 'Informe: Ajuntament\nAprova: Òrgan competent\nHomologa: CPCC']
          ],
          footnote: 'Tots els plans de PC es revisen cada 4 anys. Abreviatures: CPCC = Comissió de Protecció Civil de Catalunya · CPCM = Comissió Municipal · CNPC = Comissió Nacional de Protecció Civil. DA 2a Llei 4/1997: centrals nuclears (PENTA) regides per normativa estatal.'
        },
        {
          type: 'table',
          title: 'Situacions Operatives del Sistema Nacional (RD 524/2023 · Norma Bàsica)',
          subtitle: 'Correspondència de fases i nivells operatius (SO.0 a SO.4)',
          headers: ['Situació', 'Fase', 'Danys i Abast', 'Recursos i Direcció'],
          rows: [
            ['SO.0', 'Alerta / Preemergència', 'Sense danys o molt localitzats/lleus; seguiment preventiu.', 'Mobilització mínima o normal; autoprotecció en alguns casos.'],
            ['SO.1', 'Emergència', 'Emergència controlada dins l’àmbit del pla activat.', 'Recursos propis o assignats al pla autonòmic/local.'],
            ['SO.2', 'Emergència', 'Màxim nivell d’emergència a escala autonòmica.', 'Requereix recursos d’altres AAPP no assignats al pla (inclosa l’AGE).'],
            ['SO.3', 'Emergència', 'Emergència d’Interès Nacional (supracomunitària o estats art. 116 CE).', 'Declara i dirigeix el Ministre de l’Interior (tots els recursos).'],
            ['SO.4', 'Recuperació', 'Consecutiva o simultània a l’emergència fins a restablir serveis bàsics.', 'Ajudes no indemnitzatòries; coordinació estatal-autonòmica-local.']
          ]
        },
        {
          type: 'table',
          title: 'Les 2 Autoritats de Protecció Civil (Llei 4/1997): Qui mana i què és delegable?',
          subtitle: 'El Govern NO és autoritat de PC: només ho són el Conseller/a d’Interior i l’Alcalde',
          headers: ['Autoritat', 'Competències Principals', 'Delegació / Indelegables'],
          rows: [
            ['Conseller/a d’Interior\n(autoritat superior a Catalunya)', '• Elaborar i sotmetre al Govern PROCICAT i plans especials.\n• Catàleg de recursos mobilitzables.\n• Activar i desactivar plans d’àmbit de Catalunya.\n• Direcció superior del CECAT i presidir la CPCC.\n• Potestat sancionadora.', 'Sense perjudici de la direcció/coordinació del Govern. Presideix la CPCC (òrgan consultiu, coordinador i homologador superior).'],
            ['Alcalde\n(autoritat local superior)', '• Elaborar i sotmetre al Ple municipal PBEM, PEM i PAM.\n• Activar/desactivar plans municipals.\n• Direcció superior del CECOPAL i presidir la CMPC.\n• Requerir col·laboració i inspecció (art. 25).', 'DELEGABLES: disposicions, activar/desactivar plans municipals, CECOPAL, requerir col·laboració, inspecció i presidir CMPC (art. 40.3: tinents d’alcalde o regidors).\nINDELEGABLES: sotmetre plans al Ple, catàleg de recursos i comandament superior local.']
          ]
        }
      ]
    },
    {
      pageNumber: 4,
      shortLabel: 'Pàg. 4 · Llei 4/1997: Infraccions',
      title: '4. Llei 4/1997: Infraccions i Sancions (i Resum de Xifres)',
      subtitle: 'Requises, inspeccions i quanties en pessetes',
      isSummary: false,
      blocks: [
        {
          type: 'table',
          title: 'Infraccions Llei 4/1997 (7 molt greus, 12 greus, 5 lleus)',
          subtitle: 'Matisos de gravetat i multes màximes (en pessetes a la llei original)',
          headers: ['Supòsit', 'Qualificació', 'Autoritat sancionadora i límit molt greu'],
          rows: [
            ['Impedir requisa de béns', 'Molt greu', 'Alcalde (< 20.000 hab.): fins a 2M pta'],
            ['Obstaculitzar requisa de béns', 'Greu', 'Alcalde (20.000–50.000 / >50.000): 10M / 25M pta'],
            ['Impedir O obstaculitzar inspecció', 'Molt greu (tots dos!)', 'Conseller: fins a 25M pta'],
            ['No acudir a mobilització real', 'Greu', 'Govern: fins a 100M pta'],
            ['No acudir a simulacre', 'Lleu', 'Greus: fins al 50% màxim · Lleus: fins al 10% màxim']
          ],
          footnote: 'Fixa\'t en la diferència: obstaculitzar una requisa és Greu, però obstaculitzar una inspecció és Molt greu!'
        }
      ]
    },
    {
      pageNumber: 5,
      shortLabel: 'Pàg. 5 · Faltes 5/94 vs Infraccions 4/97',
      title: '5. Comparativa: Faltes (Llei 5/1994) vs Infraccions (Llei 4/97) i Escala de Suport',
      subtitle: 'Règim disciplinari vs sancionador, DL 14/2025, Bombers Voluntaris i d\'Empresa',
      isSummary: false,
      blocks: [
        {
          type: 'text',
          heading: '5.1 Trampa d\'examen: Faltes disciplinàries (Llei 5/1994) vs Infraccions administratives (Llei 4/1997)',
          paragraphs: [
            'Una de les confusions més habituals als exàmens d\'oposició és barrejar el règim disciplinari dels membres del Cos de Bombers (Llei 5/1994, arts. 41–45, que tipifica FALTES) amb el règim sancionador en matèria de protecció civil aplicable a ciutadans, empreses i titulars d\'activitats (Llei 4/1997, que tipifica INFRACCIONS).',
            'A la Llei 5/1994 hi ha 7 faltes molt greus, 7 faltes greus i 3 faltes lleus; la instrucció dels expedients disciplinaris correspon sempre a la Direcció General. A la Llei 4/1997 hi ha 7 infraccions molt greus, 12 greus i 5 lleus; les sancions les imposen l\'Alcalde, el Conseller o el Govern.'
          ]
        },
        {
          type: 'table',
          title: 'Comparativa directa: Faltes (Llei 5/1994) vs Infraccions (Llei 4/1997)',
          subtitle: 'Subjectes, classificació, òrgan sancionador i exemples clau d\'examen',
          headers: ['Criteri', 'Règim disciplinari · Llei 5/1994 (FALTES)', 'Règim sancionador · Llei 4/1997 (INFRACCIONS)'],
          rows: [
            ['Subjecte infractor', 'Membres del Cos de Bombers (règim estatutari intern)', 'Ciutadania, empreses, entitats o titulars d\'activitats amb plans'],
            ['Tipologia i recompte', 'Faltes: 7 Molt greus · 7 Greus · 3 Lleus', 'Infraccions: 7 Molt greus · 12 Greus · 5 Lleus'],
            ['Òrgan instructor / sancionador', 'Instrucció: sempre la Direcció General · Sanció: DG / Conseller', 'Alcalde (<20k: 2M; 20k-50k: 10M; >50k: 25M pta), Conseller (25M) o Govern (100M)'],
            ['Exemples Molt Greus', 'Embriaguesa o consum de drogues; no acudir a crida d\'emergència estant en servei', 'Impedir requisa de béns; impedir O obstaculitzar una inspecció'],
            ['Exemples Greus', 'Consumir alcohol en servei; no comparèixer estant lliure de servei amb ordre expressa', 'Obstaculitzar requisa de béns; no acudir a una mobilització real'],
            ['Exemples Lleus', 'Portar malament l\'uniforme; no fer el relleu adequadament (sense gravetat)', 'No acudir a un simulacre; infraccions formals menors de plans o deures']
          ],
          footnote: 'Recorda: en Llei 5/1994 es parla sempre de FALTES (del bomber); en Llei 4/1997 es parla sempre d\'INFRACCIONS (de protecció civil).'
        },
        {
          type: 'text',
          heading: '5.2 Escala de Suport (DL 14/2025), Bombers Voluntaris i Bombers d\'Empresa',
          paragraphs: [
            'El Decret llei 14/2025 modifica l\'article 15 de la Llei 5/1994 per incorporar la 4a escala del Cos: l\'Escala de suport, integrada per les categories de TECOR, TEOV, EPAF (grup C2) i TELOG (C1/C2). S\'hi accedeix per concurs oposició lliure i NO permet promocionar a les altres escales (Superior, Executiva i Tècnica).',
            'Els Bombers Voluntaris estan vinculats per nomenament (no són ni funcionaris ni personal laboral) i col·laboren altruistament en els parcs de bombers voluntaris. Els Bombers d\'Empresa són personal propi d\'establiments industrials o privats habilitats per l\'ISPC per actuar dins les seves instal·lacions.',
            'Cap dels dos col·lectius (ni bombers voluntaris ni bombers d\'empresa) té la condició d\'agent de l\'autoritat, reservada als membres del Cos de Bombers de la Generalitat i dels serveis locals en acte de servei (o fora de servei acreditant-se en situació d\'urgència).'
          ]
        },
        {
          type: 'table',
          title: 'Casos Pràctics i Supòsits Reals',
          subtitle: 'Aplicació pas a pas: Llei 5/1994 (Faltes) vs Llei 4/1997 (Infraccions) i Evacuació vs Confinament',
          headers: ['Supòsit real', 'Anàlisi pas a pas', 'Resolució jurídica'],
          rows: [
            ['Un bomber desobeeix una ordre en servei i el titular d\'una nau impedeix una inspecció', '1. Bomber: membre del Cos en règim estatutari → Llei 5/1994 (FALTA disciplinària, instruïda sempre per la Direcció General).\n2. Titular de la nau: subjecte extern → Llei 4/1997 (INFRACCIÓ molt greu de protecció civil).', 'Al bomber se li imposa sanció disciplinària (DG / Conseller); al titular de la nau, sanció administrativa de protecció civil (Alcalde, Conseller o Govern).'],
            ['Fuites químiques: desallotjar la nau adjacent vs protegir el barri proper (Llei 4/1997)', '1. Nau adjacent en risc directe → mesura d\'evacuació.\n2. Barri proper sense exposició directa → mesura de confinament a interiors.', 'L\'evacuació s\'ORDENA (obligat compliment; desobeir-la és infracció de la Llei 4/1997), mentre que el confinament es RECOMANA.']
          ]
        }
      ]
    },
    {
      pageNumber: 6,
      shortLabel: 'Pàg. 6 · Resum I (Llei 5/1994)',
      title: '6. Resum Imprescindible (I): Llei 5/1994 de Bombers',
      subtitle: 'Novetats DL 14/2025, escales, autoritat i faltes',
      isSummary: true,
      blocks: [
        {
          type: 'table',
          title: 'Taula llampec · Llei 5/1994',
          subtitle: 'Punts clau d\'examen',
          headers: ['Ítem', 'Dada exacta'],
          rows: [
            ['70 articles vius', 'Prestació personal NO s\'indemnitza · Requisa SÍ s\'indemnitza'],
            ['Agent de l\'autoritat', 'Cos + entitats locals (NO voluntaris ni bombers d\'empresa)'],
            ['4 Escales (DL 14/2025)', 'Superior (A), Executiva (B), Tècnica (C1), De suport (TECOR, TEOV, EPAF C2, TELOG — sense promoció)'],
            ['Segona activitat', 'Tribunal 3 metges (Departament, interessat, sorteig CatSalut)'],
            ['Municipis > 20.000 hab.', 'Servei mínim obligatori · Jubilació forçosa: 65 anys (DA 7a)'],
            ['Faltes (7 MG / 7 G / 3 L)', 'Alcohol en servei = Greu · Embriaguesa/drogues = Molt greu · No acudir en servei = Molt greu']
          ],
          footnote: 'DT 12a: escala bàsica declarada en extinció des de l\'1-1-2024.'
        }
      ]
    },
    {
      pageNumber: 7,
      shortLabel: 'Pàg. 7 · Resum II (Llei 4/1997)',
      title: '7. Resum Imprescindible (II): Llei 4/1997 de Protecció Civil',
      subtitle: 'Autoritats, plans, òrgans i infraccions',
      isSummary: true,
      blocks: [
        {
          type: 'table',
          title: 'Taula llampec · Llei 4/1997',
          subtitle: 'Punts clau d\'examen',
          headers: ['Ítem', 'Dada exacta'],
          rows: [
            ['Autoritats PC (només 2)', 'Alcalde i Conseller (el Govern NO és autoritat PC)'],
            ['Previsió vs Prevenció', 'Previsió = saber ON és (Mapa PC) · Prevenció = evitar que passi'],
            ['Evacuació vs Confinament', 'Evacuació s\'ORDENA · Confinament es RECOMANA'],
            ['3 Plans i revisió', 'Territorials, 6 Especials, Autoprotecció · Revisió cada 4 anys · Simulacres escolars ≥ 1/any'],
            ['Comissions', 'Catalunya (homologa), Municipal (> 50.000 hab. obligatòria), Comarcal (facultativa)'],
            ['Infraccions', 'Obstaculitzar requisa = Greu · Obstaculitzar inspecció = Molt greu · Simulacre = Lleu']
          ],
          footnote: '4 grups d\'actuació: Intervenció, Ordre, Sanitari i Logístic. 3 infraestructures: CRA, CCO, CCA.'
        },
        {
          type: 'mnemonic',
          title: 'Truc dels 6 Plans Especials i les 2 Autoritats',
          trick: 'I-S-Q-M-F-V: Inundacions, Sísmics, Químics, Mercaderies perilloses, Forestals, Volcànics. Autoritats PC: només Alcalde i Conseller (no Govern!).',
          example: 'Si et pregunten pel pla especial de neu o allaus, NO és un dels 6 plans especials llistats a la llei!'
        },
        {
          type: 'table',
          title: 'Fonts Oficials Verificades (DOGC · Portal Jurídic)',
          subtitle: 'Textos consolidats oficials del Tema 6',
          headers: ['Norma oficial', 'Identificador i Enllaç'],
          rows: [
            ['Llei 5/1994, de 4 de maig, de regulació dels SPEIS de Catalunya', 'DOGC · portaljuridic.gencat.cat (text consolidat)'],
            ['Decret llei 14/2025, de 15 de juliol (Escala de Suport: TECOR, TEOV, EPAF, TELOG)', 'DOGC · portaljuridic.gencat.cat'],
            ['Llei 4/1997, de 20 de maig, de protecció civil de Catalunya', 'DOGC · portaljuridic.gencat.cat']
          ],
          footnote: 'Verificat amb el DOGC i el Portal Jurídic de Catalunya (incloent-hi la reforma del Decret llei 14/2025).'
        }
      ]
    }
  ],
  quiz: [
    {
      id: 't6-q1',
      difficulty: 'Mitjà',
      question: 'Quines categories formen la nova Escala de suport creada pel DL 14/2025 a l\'article 15 de la Llei 5/1994?',
      options: [
        'TECOR, TEOV, EPAF (grup C2) i TELOG, sense possibilitat de promocionar a les altres escales',
        'Caporal, sergent i oficial (grups C1 i B), amb promoció interna directa cap a l\'Escala Executiva',
        'Bombers voluntaris, bombers d\'empresa i auxiliars forestals, integrats en el règim estatutari ordinari',
        'Inspector i sotsinspector en situació de segona activitat operativa, adscrits a tasques de gestió tècnica'
      ],
      correctIndex: 0,
      explanation: 'L\'Escala de suport (TECOR, TEOV, EPAF [C2], TELOG) accedeix per concurs oposició lliure i no pot promocionar a les altres escales.'
    },
    {
      id: 't6-q2',
      difficulty: 'Mitjà',
      question: 'Qui té la condició d\'agent de l\'autoritat segons la Llei 5/1994?',
      options: [
        'Els membres del Cos de Bombers de la Generalitat i dels serveis locals en acte de servei (i fora de servei acreditant-se en urgència)',
        'Tant els membres del Cos de Bombers de la Generalitat com els bombers voluntaris i els bombers d\'empresa quan actuen en un sinistre',
        'Únicament els titulars de les escales Superior i Executiva (inspectors i sotsinspectors) durant l\'exercici de tasques inspectores',
        'Només els caps de guàrdia i de regió d\'emergències mentre romangui activat formalment un pla territorial de protecció civil'
      ],
      correctIndex: 0,
      explanation: 'Els bombers voluntaris i els bombers d\'empresa NO tenen la condició d\'agent de l\'autoritat.'
    },
    {
      id: 't6-q3',
      difficulty: 'Mitjà',
      question: 'Com es qualifica a la Llei 5/1994 consumir begudes alcohòliques durant el servei respecte d\'embriagar-se o consumir drogues?',
      options: [
        'Consumir alcohol en servei = falta greu; embriagar-se o consumir drogues = falta molt greu',
        'Totes dues conductes es qualifiquen indistintament com a faltes molt greus a l\'article 37',
        'Consumir alcohol en servei = falta lleu; embriagar-se o consumir drogues = falta greu',
        'Només constitueix falta disciplinària si es produeix conduint un vehicle d\'emergència'
      ],
      correctIndex: 0,
      explanation: 'La Llei 5/1994 distingeix consumir alcohol en servei (Greu) d\'embriagar-se o consumir drogues (Molt greu).'
    },
    {
      id: 't6-q4',
      difficulty: 'Fàcil',
      question: 'Quines són les dues úniques autoritats de Protecció Civil segons la Llei 4/1997?',
      options: [
        'L\'Alcalde i el Conseller competent en protecció civil',
        'El President de la Generalitat i el Govern',
        'El Director General i el Cap de Bombers',
        'L\'Alcalde i el Delegat del Govern de l\'Estat'
      ],
      correctIndex: 0,
      explanation: 'El Govern té competències sancionadores i d\'aprovació de plans, però no és autoritat de Protecció Civil.'
    },
    {
      id: 't6-q5',
      difficulty: 'Mitjà',
      question: 'Quina és la diferència jurídica entre l\'evacuació i el confinament a la Llei 4/1997?',
      options: [
        'L\'evacuació s\'ordena; el confinament es recomana',
        'El confinament s\'ordena i l\'evacuació es recomana',
        'Tots dos s\'ordenen obligatòriament',
        'Tots dos són simples consells no obligatoris'
      ],
      correctIndex: 0,
      explanation: 'A la Llei 4/1997, l\'evacuació s\'ordena i el confinament es recomana.'
    },
    {
      id: 't6-q6',
      difficulty: 'Difícil',
      question: 'Com es qualifiquen segons la Llei 4/1997 les conductes d\'obstaculitzar una requisa de béns vs obstaculitzar una inspecció?',
      options: [
        'Obstaculitzar una requisa = greu; obstaculitzar una inspecció = molt greu',
        'Totes dues són infraccions greus',
        'Obstaculitzar una requisa = molt greu; obstaculitzar una inspecció = greu',
        'Totes dues són infraccions lleus'
      ],
      correctIndex: 0,
      explanation: 'Impedir una requisa és molt greu i obstaculitzar-la és greu; en canvi, en inspecció tant impedir com obstaculitzar són molt greus.'
    },
    {
      id: 't6-q7',
      difficulty: 'Mitjà',
      question: 'A partir de quants habitants és obligatòria la Comissió Municipal de Protecció Civil (Llei 4/1997) i a partir de quants és obligatori el servei mínim de bombers (Llei 5/1994)?',
      options: [
        'Comissió Municipal PC: > 50.000 hab. · Servei de bombers: > 20.000 hab.',
        'Comissió Municipal PC: > 20.000 hab. · Servei de bombers: > 50.000 hab.',
        'Totes dues a partir de 20.000 habitants',
        'Totes dues a partir de 50.000 habitants'
      ],
      correctIndex: 0,
      explanation: 'Servei de bombers municipal > 20.000 hab. (Llei 5/1994); Comissió Municipal de Protecció Civil > 50.000 hab. (Llei 4/1997).'
    },
    {
      id: 't6-q8',
      difficulty: 'Fàcil',
      question: 'Cada quants anys s\'han de revisar els plans de protecció civil i quants metges formen el tribunal de segona activitat?',
      options: [
        'Revisió cada 4 anys; tribunal de 3 metges (Departament, interessat i sorteig CatSalut)',
        'Revisió cada 2 anys; tribunal de 5 metges',
        'Revisió cada 5 anys; tribunal de 3 metges tots designats pel Departament',
        'Revisió cada 4 anys; tribunal d\'1 metge de funció pública'
      ],
      correctIndex: 0,
      explanation: 'Plans revisats cada 4 anys (Llei 4/1997); tribunal de segona activitat de 3 metges (art. 40 Llei 5/1994).'
    },
    {
      id: 't6-q9',
      difficulty: 'Difícil',
      question: 'Quin règim s\'aplica a les centrals nuclears segons la Disposició Addicional 2a de la Llei 4/1997?',
      options: [
        'Queden excloses del règim d\'emergència de la llei, però sí que estan subjectes al gravamen',
        'Queden totalment excloses tant del règim d\'emergència com de l\'obligació de pagar el gravamen',
        'Estan incloses dins els sis plans especials de Catalunya i sotmeses al règim ordinari de la llei',
        'Depenen exclusivament de l\'alcalde del municipi afectat pel que fa a l\'emergència i al gravamen'
      ],
      correctIndex: 0,
      explanation: 'DA 2a Llei 4/1997: les centrals nuclears estan excloses de l\'emergència (competència estatal) però sí subjectes al gravamen.'
    },
    {
      id: 't6-q10',
      difficulty: 'Mitjà',
      question: 'Qui homologa els plans territorials bàsics municipals i els plans d\'autoprotecció?',
      options: [
        'La Comissió de Protecció Civil de Catalunya (en els PAU, amb informe favorable de l\'Ajuntament)',
        'El Ple de l\'Ajuntament directament (en els municipals, amb informe previ de la Diputació corresponent)',
        'El Centre de Coordinació Operativa de Catalunya (CECAT) mitjançant resolució executiva del seu director',
        'La Comissió Comarcal de Protecció Civil (en els PAU, amb ratificació posterior del Delegat del Govern)'
      ],
      correctIndex: 0,
      explanation: 'La Comissió de Protecció Civil de Catalunya és l\'òrgan encarregat d\'homologar els plans municipals i d\'autoprotecció.'
    },
    {
      id: 't6-q11',
      difficulty: 'Mitjà',
      question: 'Segons l\'article 3 de la Llei 5/1994, quina diferència econòmica hi ha entre la prestació personal obligatòria i la requisa de béns en una emergència?',
      options: [
        'La prestació personal obligatòria NO dóna dret a indemnització; la requisa de béns SÍ que s\'indemnitza',
        'Totes dues s\'indemnitzen sempre pel seu valor de mercat o segons les hores de dedicació prestades',
        'Cap de les dues dóna dret a indemnització econòmica en situacions de greu risc o catàstrofe pública',
        'La prestació personal s\'indemnitza al doble del salari mínim i la requisa de béns no s\'indemnitza'
      ],
      correctIndex: 0,
      explanation: 'Art. 3 Llei 5/1994: la col·laboració personal ciutadana (prestació personal obligatòria) no s\'indemnitza; en canvi, la requisa o ocupació temporal de béns sí dóna dret a indemnització.'
    },
    {
      id: 't6-q12',
      difficulty: 'Difícil',
      question: 'Com qualifica la Llei 5/1994 la conducta de no acudir a les crides estant lliure de servei malgrat haver rebut ordre expressa de comparèixer?',
      options: [
        'Falta greu (mentre que no acudir estant de servei és falta molt greu)',
        'Falta molt greu en tots dos casos',
        'Falta lleu si no s\'ha produït un incendi forestal',
        'No constitueix falta disciplinària si el bomber estava en dia festiu'
      ],
      correctIndex: 0,
      explanation: 'Trampa clàssica de la Llei 5/1994: no acudir estant en servei = Molt greu; no comparèixer estant lliure de servei amb ordre expressa = Greu.'
    },
    {
      id: 't6-q13',
      difficulty: 'Mitjà',
      question: 'Quina afirmació és INCORRECTA respecte a la Llei 5/1994 de prevenció, extinció d\'incendis i salvaments?',
      options: [
        'Els bombers d\'empresa tenen la condició d\'agent de l\'autoritat quan actuen dins el recinte industrial',
        'En el sinistre mana el Cos de Bombers, llevat que s\'activi un pla de protecció civil',
        'L\'article 36.f obliga a romandre al lloc de treball fins a l\'arribada del relleu o si la gravetat del sinistre ho exigeix',
        'La instrucció dels expedients disciplinaris correspon sempre a la Direcció General'
      ],
      correctIndex: 0,
      explanation: 'Només tenen la condició d\'agent de l\'autoritat els membres del Cos de Bombers de la Generalitat i dels serveis locals; ni els bombers voluntaris ni els bombers d\'empresa (habilitats per l\'ISPC) ho són.'
    },
    {
      id: 't6-q14',
      difficulty: 'Mitjà',
      question: 'Quines antiguitats exigeix l\'article 15 (i normes de promoció) per accedir per promoció interna a les escales Executives i Superior del Cos de Bombers?',
      options: [
        '3 anys com a oficial per a Sotsinspector (Executiva, Grup B) i 3 anys com a sotsinspector per a Inspector (Superior, Grup A)',
        '2 anys com a oficial per a Sotsinspector i 5 anys com a sotsinspector per a Inspector',
        '4 anys com a sergent per a Sotsinspector i 2 anys com a oficial per a Inspector',
        'Es pot accedir directament des de l\'Escala de suport (EPAF C2) a Sotsinspector amb 3 anys d\'antiguitat'
      ],
      correctIndex: 0,
      explanation: 'Per promocionar a Sotsinspector (Grup B) calen 3 anys com a oficial, i a Inspector (Grup A) calen 3 anys com a sotsinspector (fins al 65% de les places). L\'Escala de suport NO pot promocionar a les altres escales.'
    },
    {
      id: 't6-q15',
      difficulty: 'Mitjà',
      question: 'A la Llei 4/1997 de Protecció Civil, què distingeix la "Previsió" de la "Prevenció"?',
      options: [
        'La previsió analitza i determina on són els riscos (Mapa de Protecció Civil, art. 12); la prevenció evita que el risc es produeixi mitjançant inspecció i vigilància',
        'La previsió s\'ocupa exclusivament d\'organitzar els simulacres escolars anuals i la prevenció consisteix en la imposició de multes i sancions administratives',
        'La prevenció elabora els mapes de risc territorial i els catàlegs de recursos (art. 12) i la previsió ordena l\'evacuació immediata de la població afectada',
        'Tots dos termes s\'utilitzen com a sinònims equivalents dins l\'estructura de la Llei 4/1997 sense cap distinció funcional ni de competències administratives'
      ],
      correctIndex: 0,
      explanation: 'Previsió = conèixer i localitzar el risc (Mapa de Protecció Civil, art. 12). Prevenció = mesures d\'inspecció i vigilància per evitar que passi.'
    },
    {
      id: 't6-q16',
      difficulty: 'Mitjà',
      question: 'Quins són els 4 Grups d\'actuació i les 3 infraestructures bàsiques de l\'estructura d\'un Pla de Protecció Civil (Llei 4/1997)?',
      options: [
        '4 Grups: Intervenció, Ordre, Sanitari i Logístic · 3 Infraestructures: CRA, CCO i CCA',
        '4 Grups: Bombers, Mossos, SEM i Voluntaris · 3 Infraestructures: CECAT, 112 i SCB',
        '4 Grups: Direcció, Assessor, Premsa i Intervenció · 3 Infraestructures: Parc, Zona i Brigada',
        '3 Grups: Intervenció, Ordre i Logístic · 4 Infraestructures: CRA, CCO, CCA i SCT'
      ],
      correctIndex: 0,
      explanation: 'Els plans s\'articulen en Comitè d\'Emergència (Director + Consell Assessor + Gabinet Informació), 4 Grups d\'actuació (Intervenció, Ordre, Sanitari, Logístic) i 3 infraestructures (CRA, CCO, CCA).'
    },
    {
      id: 't6-q17',
      difficulty: 'Difícil',
      question: 'Quina afirmació és INCORRECTA respecte als 6 Plans Especials i al règim sancionador de la Llei 4/1997?',
      options: [
        'Els Plans Especials (inundacions, sísmics, químics, mercaderies perilloses, forestals i volcànics) necessiten homologació posterior de la Comissió de Protecció Civil de Catalunya un cop aprovats pel Govern',
        'El Govern pot imposar sancions per infraccions molt greus de fins a 100 milions de pessetes, mentre que el Conseller té un topall màxim de 25 milions de pessetes',
        'No acudir a una mobilització real de mitjans o recursos es tipifica com a infracció greu, mentre que no acudir a un simulacre convocat constitueix una infracció lleu',
        'Els simulacres d\'evacuació o confinament als centres escolars s\'han de realitzar com a mínim una vegada l\'any sota la supervisió dels òrgans competents'
      ],
      correctIndex: 0,
      explanation: 'Segons la Llei 4/1997 (àmbit català), el PROCICAT i els 6 Plans Especials els aprova el Govern amb informe previ de la Comissió de PC de Catalunya (CPCC) i NO necessiten homologació posterior de la CPCC (a diferència dels plans municipals i d\'autoprotecció, que sí s\'homologuen per la CPCC). A nivell estatal, s\'aplica l\'informe/homologació de la CNPC segons la normativa estatal de protecció civil.'
    },
    {
      id: 't6-q18',
      difficulty: 'Mitjà',
      question: 'Quin límit màxim de sanció per infraccions molt greus pot imposar un Alcalde d\'un municipi de 35.000 habitants i un Conseller segons la Llei 4/1997?',
      options: [
        'Alcalde (20.000–50.000 hab.): fins a 10 milions de pessetes · Conseller: fins a 25 milions de pessetes',
        'Alcalde (20.000–50.000 hab.): fins a 2 milions de pessetes · Conseller: fins a 10 milions de pessetes',
        'Alcalde (20.000–50.000 hab.): fins a 25 milions de pessetes · Conseller: fins a 100 milions de pessetes',
        'Els alcaldes no tenen potestat sancionadora a la Llei 4/1997'
      ],
      correctIndex: 0,
      explanation: 'Escala de límits màxims per faltes molt greus (Llei 4/1997): Alcalde <20.000 hab. (2M pta), 20.000–50.000 hab. (10M pta), >50.000 hab. (25M pta); Conseller (25M pta); Govern (100M pta).'
    }
  ]
};
