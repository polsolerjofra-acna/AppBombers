export const tema12RiscosNrbq = {
  id: 'tema-27',
  number: 27,
  code: 'MAN.RRTT.000',
  title: 'Intervenció bàsica en riscos NRBQ',
  category: 'Manual Operatiu SGO — Risc Nuclear, Radiològic, Biològic i Químic',
  estimatedMinutes: 55,
  importance: {
    title: "Radar d'Examen — Tema 27 (MAN.RRTT.000 v.1): Riscos Tecnològics i NRBQ",
    frequency: 'Molt Alta (5-7 preguntes fixes sobre GRIT, Kemler ADR, Font-Flux-Diana, 12 Maniobres i ABD)',
    summary:
      "Manual de 5 capítols sobre incidents NRBQ: grup GRIT (2020/febrer 2020) i riscos a Catalunya (3 reactors, 234 instal·lacions RADCAT, 164 Seveso), identificació ADR/Kemler/NFPA/Raman-FTIR, ordre d'anàlisi (Font→Flux→Diana) vs. intervenció (Diana→Flux→Font), les 12 maniobres ofensives de contenció/mitigació (taponament a pressió atmosfèrica, coixins < 1,5 bar, fase gas) i seguretat (ABD dins Zona Calenta, hipoclorit 0,5% només biològic, EN 943-2 ET).",
    hotTopics: [
      'Cap. 1: Creació del GRIT — Grup de Recolzament en Intervencions Tecnològiques (2020; desplegament previst 1 de gener de 2021, avançat al febrer de 2020 per la Covid-19), dades de Catalunya (3 reactors nuclears [Ascó I, Ascó II, Vandellòs II], 234 instal·lacions radioactives [RADCAT], 9 milions de tones MMPP/any i 164 establiments Seveso [PLASEQCAT/TRANSCAT]).',
      'Cap. 2: Panell taronja ADR (codi de perill Kemler a dalt, número ONU de 4 xifres a baix), codis Kemler especials (X, 22, 323, 333, X423, 44, 539, 606, 90, 99), cisternes §2.2.3 (el·líptica, circular, criogènica i cuba acer inox), rombe NFPA 704 i detectors (electroquímics/catalítics, Raman/FTIR, detector d’isòtops §2.3.2).',
      'Cap. 3 (PARANY ESTRELLA): L’ordre d’ANÀLISI (reconeixement) del sinistre és Font → Flux → Diana, però l’ordre de PRIORITAT D’ACCIÓ / INTERVENCIÓ és l’invers: 1r DIANA (salvar/protegir persones) → 2n FLUX (abatre/contenir núvol o vessament) → 3r FONT (taponar/tallar fuita)!',
      'Cap. 4: Les 12 maniobres ofensives de contenció (7) i mitigació (5): taponament de líquid a pressió atmosfèrica (coixins d’inflat sovint < 1,5 bar), reducció de fuita de gas liquat amb lona (evitar absorbir calor), despressurització sempre en FASE GAS i ventilació prioritàriament natural en ambients explosius.',
      'Cap. 5: Zonificació (Calenta, Tèbia, Freda), ubicació de l’ABD (Àrea Bàsica de Descontaminació: obligatòriament DINS la Zona Calenta com a pas de sortida a la Tèbia, operativa ABANS que entri el primer binomi!), descontaminació (§5.2–5.3: hipoclorit sòdic 0,5% NOMÉS per a biològics; sabonoses/amfòters per a químics) i vestits (EN 465 Tipus 3/4 vs. EN 943-2 Tipus 1 ET per a bombers).'
    ],
    traps: [
      'Confondre l’ordre d’Anàlisi (Font → Flux → Diana) amb l’ordre d’Actuació operativa (1r Diana → 2n Flux → 3r Font)!',
      'Pregunta trampa de l’ABD: On s’ubica i quan es munta l’Àrea Bàsica de Descontaminació (ABD)? Ha d’estar obligatòriament DINS de la Zona Calenta com a pas de sortida a la Zona Tèbia (amb el CACE just davant) i operativa ABANS que el primer binomi entri a intervenir!',
      'Parany del taponament (§4.2.2) i vestits (§5.5.2): El taponament s’aplica a líquids a pressió atmosfèrica (el < 1,5 bar és la pressió d’aire d’inflat dels coixins!); i els bombers usen Tipus 1 ET segons EN 943-2 (EN 943-1 és per a la indústria química, NO per a bombers!).'
    ]
  },
  pages: [
    {
      pageNumber: 1,
      shortLabel: 'Pàg. 1 · Cap. 1 Context NRBQ i GRIT',
      title: '1. Context NRBQ a Catalunya, Grup GRIT (2020) i les 4 Amenaces (N-R-B-Q)',
      subtitle: '3 reactors nuclears, 234 instal·lacions radioactives, 9M tones MMPP, 164 Seveso i efecte dòmino.',
      blocks: [
        {
          type: 'text',
          heading: '1.3–1.4. El Grup GRIT i les 4 Amenaces NRBQ a Catalunya',
          paragraphs: [
            "L'any 2020 es va crear el Grup de Recolzament en Intervencions Tecnològiques (GRIT) dins del Cos de Bombers de la Generalitat. Tot i que estava previst el seu desplegament l'1 de gener de 2021, la irrupció de la pandèmia per Covid-19 al febrer de 2020 va obligar a avançar aquesta acció (residències de gent gran i assessorament en protecció). Des del 2021 participa diàriament donant suport a distància o presencial.",
            "A Catalunya, el risc químic (9 M tones MMPP/any i 164 establiments Seveso) és el més freqüent, seguit del radiològic (234 instal·lacions RADCAT) i el nuclear (3 reactors actius: Ascó I, Ascó II i Vandellòs II)."
          ]
        },
        {
          type: 'table',
          title: '1.3–1.8. Radiografia Oficial del Risc NRBQ a Catalunya i el Grup GRIT (MAN.RRTT.000 Cap. 1)',
          subtitle: 'Xifres literals del primer capítol del manual que cauen als exàmens',
          headers: ['Àmbit / Grup Especial', 'Xifres Oficials de Catalunya al Manual', 'Plans Associats i Característiques'],
          rows: [
            ['1.3. GRIT (Grup de Recolzament en Intervencions Tecnològiques)', 'Creat el 2020 (desplegament previst 1 de gener de 2021, avançat al febrer de 2020 per la Covid-19)', 'Formalitza el coneixement expert de Bombers en intervencions NRBQ/tecnològiques. Des del 2021 dona suport diari a distància o presencial tant en intervencions ordinàries com en grans emergències.'],
            ['1.4.1. Risc Nuclear (N)', '3 reactors nuclears actius a Catalunya (Ascó I, Ascó II i Vandellòs II)', 'Reaccions de fissió nuclear o materials fissibles (urani, plutoni) a Tarragona. Pla estatal PENTA. Radiacions ionitzants d’alta energia.'],
            ['1.4.2. Risc Radiològic (R)', '234 instal·lacions radioactives autoritzades a Catalunya (més de la meitat a Barcelona i rodalia)', 'Hospitals (radioteràpia), indústria (gammagrafia) i recerca (Pla RADCAT), així com transport Classe 7 ADR i obra pública. (Nota complementària: radiació α = paper/pell, β = alumini/metacrilat, γ = plom/formigó.)'],
            ['1.4.3. Risc Biològic (B)', 'Microorganismes o toxines (bacteris, virus, fongs) — fins i tot en ambients insalubres i salvament d’animals no domèstics', 'Pot tenir origen accidental (laboratoris, abocaments) o intencionat (bioterrorisme). Dificultat principal: no és habitual tenir aparells de mesura.'],
            ['1.4.4. Risc Químic (Q)', '• 9 milions de tones de MMPP transportades a l’any per Catalunya.\n• 164 establiments industrials afectats per la Directiva Seveso.', 'És el risc tecnològic més freqüent i perillós per als bombers. Plans Especials: PLASEQCAT (indústria fixa) i TRANSCAT (transport per carretera i ferrocarril).'],
            ['1.8. Efecte Dòmino', 'Concatenació d’accidents on un primer sinistre n’activa de nous en cadena.', 'Propagació per radiació tèrmica, ones de sobrepressió, projecció de fragments o fuites secundàries.']
          ],
          footnote: 'Memoritza les 5 xifres del Capítol 1: GRIT = creat 2020 (previst 01/01/2021, avançat al febrer de 2020 per Covid-19) | 3 reactors nuclears | 234 instal·lacions radioactives | 9 milions de tones MMPP/any | 164 indústries Seveso.'
        }
      ]
    },
    {
      pageNumber: 2,
      shortLabel: 'Pàg. 2 · Cap. 2 ADR, Kemler i Cisternes',
      title: '2. Identificació de Matèries Perilloses: SGA/CLP, Panell ADR (Kemler/ONU), Cisternes i Detectors',
      subtitle: 'Les 9 classes ADR, codis Kemler especials (X, 22, 333, 539, 606), diamant NFPA 704 i Raman/FTIR.',
      blocks: [
        {
          type: 'text',
          heading: '2.2. Identificació Visual: Panell Taronja ADR i Secció de Cisternes',
          paragraphs: [
            "El panell taronja ADR (40 × 30 cm) mostra a dalt el Codi Kemler (perill; una 'X' davant prohibeix tirar aigua) i a baix el Codi ONU de 4 xifres que identifica la substància.",
            "Per la secció transversal distingim ràpidament la càrrega: el·líptica o 'caixa de maleta' = líquids a pressió atmosfèrica (hidrocarburs); circular perfecta = gasos o líquids a pressió."
          ]
        },
        {
          type: 'diagram',
          title: 'Zonatge Operatiu NRBQ (Zona Calenta, Tèbia i Freda) i Direcció del Vent',
          diagramType: 'nrbq_zoning',
          caption:
            'Organització del sinistre NRBQ amb el PMA i la Zona Freda a sobrevent, el corredor de descontaminació obligatori a la Zona Tèbia i la intervenció amb Nivell III/II a la Zona Calenta.'
        },
        {
          type: 'table',
          title: '2.2.1. Classificació CLP / SGA: Els 9 Pictogrames de Perill (Referència complementària · Reglament CE 1272/2008)',
          subtitle: 'Referència normativa complementària als pictogrames CLP citats a MAN.RRTT.000 §2.2.1 (PDF pàg. 12 / doc pàg. 11)',
          headers: ['Codi (1–9)', 'Pictograma CLP', 'Classes de Perill que Identifica', 'Exemples i Paraula d’Advertència'],
          rows: [
            ['1 · GHS01', 'Bomba explotant', 'Explosius inestables/div. 1.1–1.4, autoreactius (tipus A/B) i peròxids orgànics (tipus A/B).', 'Dinamita, pólvora, peròxids orgànics · «Perill».'],
            ['2 · GHS02', 'Flama', 'Gasos, aerosols, líquids i sòlids inflamables; pirofòrics; autoreactius; peròxids orgànics; reactius amb l’aigua.', 'Gasolina, propà, acetona, sodi metàl·lic · «Perill» / «Atenció».'],
            ['3 · GHS03', 'Flama sobre cercle', 'Gasos, líquids i sòlids comburents (aportació d’O₂ que aviva o provoca incendis).', 'Oxigen líquid/comprimit, peròxid d’hidrogen concentrat, nitrats · «Perill» / «Atenció».'],
            ['4 · GHS04', 'Ampolla de gas', 'Gasos a pressió: comprimits, liquats, liquats refrigerats (criogènics) i dissolts.', 'Ampolles d’aire, N₂, CO₂, acetilè, GLP · «Atenció».'],
            ['5 · GHS05', 'Corrosió', 'Corrosius per a metalls; corrosió cutània (1A/1B/1C) i lesions oculars greus (cat. 1).', 'Àcid sulfúric, àcid clorhídric, sosa càustica (NaOH) · «Perill».'],
            ['6 · GHS06', 'Calavera i tíbies creuades', 'Toxicitat aguda greu (categories 1, 2 i 3) per via oral, cutània o inhalatòria.', 'Cianurs, clor, monòxid de carboni, metanol · «Perill».'],
            ['7 · GHS07', 'Signe d’exclamació', 'Toxicitat aguda cat. 4, irritació cutània/ocular, sensibilització cutània, toxicitat orgànica (STOT cat. 3) i perill capa d’ozó.', 'Lleixiu domèstic, amoníac diluït, detergents · «Atenció».'],
            ['8 · GHS08', 'Perill per a la salut (silueta)', 'Carcinogenicitat, mutagenicitat, toxicitat reproductiva (CMR), sensibilització respiratòria, STOT (cat. 1–2) i perill per aspiració.', 'Amiant, benzè, isocianats, dissolvents orgànics · «Perill» / «Atenció».'],
            ['9 · GHS09', 'Medi ambient (peix i arbre)', 'Perillós per al medi ambient aquàtic (toxicitat aguda cat. 1 i crònica cat. 1–2).', 'Gasoil, pesticides, metalls pesants, lleixiu concentrat · «Atenció» (o sense paraula).']
          ],
          footnote: 'Diferència clau d’examen: CLP = rombe amb vora vermella i fons blanc per a envasos/dipòsits fixos; ADR = etiquetes de colors i panell taronja (40×30 cm) per al transport per carretera.'
        },
        {
          type: 'table',
          title: '2.2.2. Les 9 Classes ADR i lectura del Panell Taronja (40 × 30 cm: Codi Kemler / Codi ONU)',
          subtitle: 'Significat del primer i segon dígit del número d’identificació de perill (Codi Kemler)',
          headers: ['Dígit / Classe ADR', 'Matèria o Perill que Identifica', 'Exemples de Codis Kemler Especials del Manual'],
          rows: [
            ['Classe 1 | Classe 2', '1 = Explosius | 2 = Gasos (comprimits, liquats o refrigerats)', '• 20 = Gas asfixiant (N₂) | 22 = Gas liquat refrigerat criogènic (-162 °C GNL) | 23 = Gas inflamable (butà/propà) | 268 = Gas tòxic i corrosiu (amoníac/clor).'],
            ['Classe 3 | Classe 4', '3 = Líquids inflamables | 4.1 Sòlids inflamables, 4.2 Inflamació espontània, 4.3 Que desprenen gas inflamable amb l’aigua', '• 33 = Líquid molt inflamable (gasolina, ONU 1203) | 323 = Líquid inflamable que reacciona amb aigua emetent gasos inflamables | 333 = Líquid pirofòric (s’inflama espontàniament amb l’aire!) | X423 = Sòlid que reacciona perillosament amb l’aigua desprenent gasos inflamables (sodi, potassi) | 44 = Sòlid inflamable fos a alta Tª.'],
            ['Classe 5 | Classe 6', '5.1 Comburents, 5.2 Peròxids orgànics | 6.1 Tòxics, 6.2 Infecciosos', '• 50 = Comburent | 539 = Peròxid orgànic inflamable | 60 = Tòxic | 606 = Matèria infecciosa (biològica)!'],
            ['Classe 7 | Classe 8 | Classe 9', '7 = Radioactius | 8 = Corrosius | 9 = Perills diversos / Medi ambient', '• 70 = Radioactiu | 80 = Corrosiu (X80 = àcid sulfúric, reacciona violentament amb aigua) | 90 = Perillós per al medi ambient | 99 = Matèria perillosa diversa transportada en calent.'],
            ['Prefix "X" i Dígits Dobles/Triples', '• Prefix "X" davant del Kemler = PROHIBICIÓ ABSOLUTA de tirar AIGUA (reacciona perillosament amb l’aigua!).\n• Doblar o triplicar xifra (33, 333, 88) = Intensificació del perill.', 'Nota: El número inferior del panell taronja (4 xifres) és el Codi ONU que identifica la substància concreta (ex: 1202 = Gasoil, 1203 = Gasolina, 1075 = GLP, 1005 = Amoníac, 1017 = Clor).']
          ],
          footnote: 'Memoritza els Kemler especials del manual: 22 (gas refrigerat), 333 (líquid pirofòric), X423 (sòlid + aigua = gas inflamable), 539 (peròxid orgànic inflamable), 606 (infecciós), 99 (transportat en calent).'
        },
        {
          type: 'table',
          title: '2.2.2b. Exempcions ADR (Referència complementària) i Excepcions de lectura Kemler (§2.2.2)',
          subtitle: 'Nota: les exempcions 1.1.3 / LQ / EQ són referència normativa ADR complementària; les combinacions Kemler consten literalment a MAN.RRTT.000 §2.2.2 (doc pàg. 12)',
          headers: ['Exempció / Excepció ADR', 'Abast i Límits Oficials', 'Implicació Operativa per a Bombers'],
          rows: [
            ['1.1.3.1.a) Particulars', 'Ús domèstic, personal o esportiu/esbarjo en envasos venda al detall (líquids inflamables: màx. 60 L/recipient i 240 L per unitat de transport).', 'Vehicle particular sense panell taronja ni carta de port: no fiar-se només de l’absència de plaques!'],
            ['1.1.3.1.d–e) Emergències i Salvament', 'Transport efectuat pels serveis d’intervenció (Bombers) o sota la seva supervisió en emergències o per contenir, recuperar i traslladar MMPP fins al lloc segur més proper.', 'Exempció total de l’ADR per a vehicles de bombers i grues/cistells en rescat o recuperació de càrrega.'],
            ['1.1.3.1.c) Activitat no de transport', 'Empreses (manteniment, obra, jardineria) que porten MMPP per a la seva activitat principal: màx. 450 L/envàs i dins dels límits d’1.1.3.6.', 'Furgonetes d’obra/manteniment amb bombones o bidons sense panell taronja.'],
            ['1.1.3.6) Regla dels 1.000 punts (Quantitats per unitat)', 'Càrrega total ≤ 1.000 punts segons categoria de transport (Cat. 0 = 0; Cat. 1 = ×50; Cat. 2 = ×3; Cat. 3 = ×1; Cat. 4 = il·limitat).', 'Sense panell taronja ni instruccions escrites, però SÍ obligatori: carta de port, extintor mín. 2 kg i etiquetes als embalums.'],
            ['3.4) Quantitats Limitades (LQ)', 'Envasos interiors petits en embalum exterior ≤ 30 kg brut (≤ 20 kg en safates retractilades).', 'Sense panell taronja ni carta de port; porta rombe blanc amb puntes superior/inferior negres (si > 8 t en vehicle > 12 t, marca LQ davant i darrere).'],
            ['3.5) Quantitats Exemptes (EQ)', 'Quantitats mínimes (grams/mL, codis E1 a E5); màxim 1.000 paquets per vehicle/contenidor.', 'Marca quadrada vermella/negra amb la lletra «E» al centre; sense panell taronja.'],
            ['Excepcions de lectura Kemler (MAN.RRTT.000 pàg. 12)', 'Combinacions que NO segueixen la lectura literal per dígits: 22 (gas refrigerat), 323 (líquid inflamable + aigua = gas inflamable), 333 (líquid pirofòric), X423 (sòlid + aigua = gas inflamable), 44 (sòlid inflamable fos), 539 (peròxid orgànic inflamable), 606 (matèria infecciosa), 90 (perillós divers) i 99 (transportat en calent).', 'Cal memoritzar-les de memòria perquè un «606» no és tòxic doble sinó infecciós, i «333» és pirofòric espontani!']
          ],
          footnote: 'Recordatori: l’absència de panell taronja NO garanteix absència de mercaderies perilloses (pot circular sota exempció 1.1.3.6, LQ o activitat auxiliar).'
        },
        {
          type: 'table',
          title: '2.2.2c. Parells NIP / ONU més preguntats a Examen (Referència ADR)',
          subtitle: 'Els codis de panell taronja de més rendibilitat per memoritzar d’un cop d’ull',
          headers: ['NIP (Kemler)', 'ONU', 'Substància', 'NIP (Kemler)', 'ONU', 'Substància'],
          rows: [
            ['239', '1001', 'Acetilè dissolt', '33', '1090', 'Acetona'],
            ['268', '1005', 'Amoníac anhidre', '33', '1170', 'Etanol (alcohol etílic)'],
            ['23', '1011/1012', 'Butà / Butilè', '30', '1202', 'Gasoil'],
            ['20', '1013', 'Diòxid de carboni (CO₂)', '33', '1203', 'Gasolina'],
            ['263', '1016', 'Monòxid de carboni (CO)', '23', '1965/1978', 'Butà / Propà comercial'],
            ['268', '1017', 'Clor', '223', '1966', 'Hidrogen líquid refrigerat'],
            ['23', '1049', 'Hidrogen comprimit', '23', '1971', 'Gas natural comprimit (GNC)'],
            ['25', '1072', 'Oxigen comprimit', '223', '1972', 'Gas natural liquat (GNL)'],
            ['225', '1073', 'Oxigen líquid refrigerat', '25', '1070', 'Òxid nitrós'],
            ['23', '1075', 'GLP', '80', '1789', 'Àcid clorhídric']
          ],
          footnote: 'Truc: tots els ONU de la Classe 1 (explosius) comencen per 0 (0004–0513). Recorda 1202 = Gasoil (30) vs 1203 = Gasolina (33) i 1072 = O₂ comprimit (25) vs 1073 = O₂ líquid (225)!'
        },
        {
          type: 'table',
          title: '2.2.3–2.4. Tipologia de Cisternes, Diamant NFPA 704, Detectors (Raman/FTIR) i Fitxes FDS',
          subtitle: 'Eines de reconeixement visual i instrumental del Capítol 2 de MAN.RRTT.000',
          headers: ['Element / Equip', 'Característica Tècnica Oficial', 'Clau d’Examen'],
          rows: [
            ['2.2.3. Cisternes i Contenidors (4 tipus al manual)', '• Cisterna EL·LÍPTICA: NO pot estar pressuritzada; abaixa el centre de gravetat i la pressió interior és mínima (líquids).\n• Cisterna CIRCULAR: resisteix millor la pressió interior (GLP, amoníac, clor, etc.).\n• Cisterna CRIOGÈNICA (amb aïllament tèrmic): per a gasos liquats com el nitrogen o l’oxigen.\n• Cuba d’ACER INOXIDABLE petita: habitual per a productes corrosius o tòxics en quantitats moderades.', 'El manual MAN.RRTT.000 §2.2.3 recull exactament 4 tipologies: el·líptica, circular, criogènica i cuba d’acer inoxidable petita!'],
            ['2.2.4. Rombe NFPA 704 (Instal·lacions fixes · referència complementària de colors)', 'Rombe dividit en 4 colors amb escala de 0 a 4 (permet saber si és incompatible amb l’aigua, però NO identifica l’estat d’agregació com l’ADR):\n• BLAU (Esquerra) = Salut.\n• VERMELL (Dalt) = Inflamabilitat.\n• GROC (Dreta) = Reactivitat / Inestabilitat.\n• BLANC (Baix) = Risc Específic (W ratllada = No usar aigua; OX = Oxidant; COR = Corrosiu; BIO; RAD).', 'Diferència clau de §2.2.4: NFPA 704 indica incompatibilitat amb l’aigua, però NO identifica l’estat d’agregació del producte (cosa que sí que fa el panell taronja ADR).'],
            ['2.3. Sistemes de detecció in situ (Químics, Radiològics i Biològics)', '• Químics (§2.3.1): Tires o reactius líquids de pH; detectors amb sensors catalítics i/o electroquímics (inflamables, O₂, CO, H₂S…); espectròmetres portàtils (Raman, FTIR); tubs colorimètrics (ppm).\n• Radiològics/Nuclears (§2.3.2): Dosímetres individuals (exposició acumulada), Radiòmetre (nivell de radiació ambiental) i Detector d’isòtops (discrimina el tipus de material radioactiu, ex. cobalt-60, cesi-137).\n• Biològics (§2.3.3): Proves ràpides (antígens, PCR ràpides) i sensors d’aire i superfície.', 'No oblidis el 3r equip de §2.3.2: Detector d’isòtops (ex. cobalt-60, cesi-137)!']
          ],
          footnote: 'Documentació complementària (§2.4): FDS/MSDS, projectes/registres industrials (Seveso), plànols actualitzats i contactes tècnics de l’empresa.'
        }
      ]
    },
    {
      pageNumber: 3,
      shortLabel: 'Pàg. 3 · Cap. 3-4 Font-Flux-Diana i 12 Man.',
      title: '3–4. Metodologia Font-Flux-Diana i les 12 Maniobres Ofensives de Contenció i Mitigació',
      subtitle: 'Inversió d’ordre entre Anàlisi i Intervenció, taponament (pressió atmosfèrica / coixins < 1,5 bar), lona per a gas liquat i despressurització en fase gas.',
      blocks: [
        {
          type: 'text',
          heading: '⚠️ No confondre! Ordre d’Anàlisi (Font → Flux → Diana) vs. Ordre d’Intervenció (Diana → Flux → Font)',
          paragraphs: [
            "• ELEMENTS: FONT = el recipient o canonada amb fuita; FLUX = l'agent perillós que s'escapa (núvol o vessament); DIANA = els receptors vulnerables (persones, bombers, medi ambient).",
            "• ORDRE D'ANÀLISI (entendre què passa): S'estudia de l'origen al receptor → 1r FONT → 2n FLUX → 3r DIANA.",
            "• ORDRE D'INTERVENCIÓ (què fem primer): És exactament A L'INVERS → 1r DIANA (salvar/confinar persones) → 2n FLUX (abatre núvol / fer dics) → 3r FONT (taponar o tancar vàlvula)."
          ]
        },
        {
          type: 'mnemonic',
          variant: 'mnemonic',
          title: '3.2. Regla Mnemotècnica Font-Flux-Diana (Anàlisi vs. Intervenció)',
          acronym: 'ANÀLISI: 1r Font → 2n Flux → 3r Diana   |   INTERVENCIÓ (ACCIÓ): 1r DIANA → 2n FLUX → 3r FONT!',
          trick:
            "• Anàlisi = segueix el camí físic del tòxic (Font → Flux → Diana).\n• Acció operativa = comença sempre per les persones (1r Diana → 2n Flux → 3r Font).",
          example: 'Si hi ha una fuita de clor: 1r Salvem/confinem les persones (DIANA) → 2n Abatem el núvol de clor amb cortina d’aigua (FLUX) → 3r Taponem la vàlvula de la bombona (FONT).'
        },
        {
          type: 'table',
          title: '4.2. Les 12 Maniobres Ofensives de Contenció (7) i Mitigació (5) — Taula Resum MAN.RRTT.000 Cap. 4',
          subtitle: 'Classificació exacta de la taula resum de la pàg. 27 del manual (més 2 maniobres de Protecció: Evacuació i Confinament, §4.1)',
          headers: ['Maniobra Ofensiva (§)', 'Tipus (Taula §4.2)', 'Objectiu i Regles Crítiques del Manual'],
          rows: [
            ['1. Embridament (§4.2.1)', 'CONTENCIÓ (Font)', 'Aturar el flux en canonades o tubs flexibles aplicant mordasses, collarets o pinces sobre la fuita (reforçable amb absorbents).'],
            ['2. Taponament (§4.2.2)', 'CONTENCIÓ (Font)', 'Tallar la fuita d’un líquid contingut a PRESSIÓ ATMOSFÈRICA dins un recipient/cisterna per una esquerda, amb falques de fusta (maceta) i coixins de taponament (el < 1,5 bar és la pressió d’aire d’inflat dels coixins!). Atenció a no engrandir l’esquerda.'],
            ['3. Transvasament (§4.2.3)', 'CONTENCIÓ (Font)', 'Eliminar el risc traslladant el producte a un contenidor segur (ex. GRG). Maniobra tècnica de risc elevat amb control d’atmosferes.'],
            ['4. Abatiment de núvol (§4.2.4)', 'MITIGACIÓ (Flux)', 'Reduir la dispersió de gasos o vapors solubles (ex. amoníac) mitjançant cortina d’aigua polvoritzada (acortinador, llança o monitor) o espumes.'],
            ['5. Supressió de vapors (§4.2.5)', 'MITIGACIÓ (Flux)', 'Evitar emissió de vapors de gasos liquats o líquids volàtils cobrint amb lones o escuma (escollir escumogen segons polaritat i densitat respecte de l’aigua).'],
            ['6. Reducció de fuita (§4.2.6)', 'CONTENCIÓ (Font)', 'Limitar la fuita d’un GAS LIQUAT contingut dins un recipient cobrint-lo amb una lona per evitar que absorbeixi calor de l’ambient i mantenir la temperatura interior.'],
            ['7. Tancament i aïllament (§4.2.7)', 'CONTENCIÓ (Font)', 'Tallar el flux del producte tancant vàlvules, claus de pas o sistemes automàtics (i tall elèctric si hi ha risc d’ignició).'],
            ['8. Diluir (§4.2.8.1)', 'MITIGACIÓ (Flux)', 'Aplicar aigua a un líquid soluble (que no reaccioni perillosament amb aigua) per reduir-ne la concentració. Poc recomanable: genera molt residu líquid; és més eficient absorbir!'],
            ['9. Absorbir (§4.2.8.2)', 'MITIGACIÓ (Flux)', 'Facilitar la recollida d’un líquid vessat aplicant materials absorbents (terres i sepiolita). El material utilitzat és residu contaminat.'],
            ['10. Ventilació (§4.2.9)', 'MITIGACIÓ (Flux)', 'Eliminar gasos/vapors d’espais tancats (ventiladors o obertura estratègica). En ambients potencialment explosius, PRIORITZAR LA VENTILACIÓ NATURAL (els ventiladors no ATEX poden generar ignició o premescles explosives).'],
            ['11. Despressuritzar (§4.2.10)', 'CONTENCIÓ (Font)', 'Reduir la pressió interna d’un dipòsit de gas liquat sobreescalfat obrint controladament una vàlvula de sortida sempre en FASE GAS.'],
            ['12. Contenció i reconducció (§4.2.11)', 'CONTENCIÓ (Flux)', 'Evitar la propagació d’un vessament: 1) Dics/barreres amb mànegues, terra o sepiolita; 2) Tap amb lones i sorra sobre clavegueram; 3) Recipient de fortuna (manegots i lones / capses).']
          ],
          footnote: 'Memoritza: 7 de Contenció (Embridament, Taponament, Transvasament, Reducció de fuita, Tancament/aïllament, Despressuritzar, Contenció i reconducció) + 5 de Mitigació (Abatiment núvol, Supressió vapors, Diluir, Absorbir, Ventilació) | Taponament = líquid a pressió atmosfèrica (coixins d’aire < 1,5 bar) | Despressurització = FASE GAS.'
        }
      ]
    },
    {
      pageNumber: 4,
      shortLabel: 'Pàg. 4 · Cap. 5 Zonatge, ABD i Vestits',
      title: '5. Seguretat NRBQ: Zonificació, ABD, Descontaminació (§5.2–5.3) i Vestits (§5.5)',
      subtitle: 'Ubicació exacta de l’ABD (dins Zona Calenta), 6 passos i 4 tipus de descontaminació, hipoclorit 0,5% (només biològic) i EN 943-2 ET.',
      blocks: [
        {
          type: 'table',
          title: '5.1–5.5. Zonificació NRBQ, ABD, Descontaminació i Vestits (MAN.RRTT.000 Cap. 5)',
          subtitle: 'Protocols estrictes de control de la contaminació i protecció individual',
          headers: ['Element de Seguretat', 'Criteri Oficial del Manual MAN.RRTT.000', 'Detall i Parany d’Examen'],
          rows: [
            ['5.1. Les 3 Zones Operatives', '• Zona Calenta: On hi ha la font de contaminació. Només equips especialitzats amb EPI complet i CACE. Inclou els punts de descontaminació (ABD).\n• Zona Tèbia: Franja segura i transició entre contaminació i zona freda (preparació logística, recanvi d’EPI, comandaments intermedis, equips de relleu).\n• Zona Freda: Lliure de contaminació (CCA, coordinació altres cossos, personal no operatiu/reserva).', 'El CCA i el personal en reserva sempre en Zona Freda (tenint en compte vent, pendents i drenatges!).'],
            ['5.4. ABD (Àrea Bàsica de Descontaminació)', '• QUAN ES MUNTA? Una de les primeres accions; operativa ABANS que comencin les tasques dins la zona contaminada!\n• ON S’UBICA? Obligatòriament DINS DE LA ZONA CALENTA, com a pas de sortida a la Zona Tèbia (§5.1.1 i §5.1.4). Just davant hi ha el CACE.', 'PARANY D’EXAMEN: L’ABD és la porta de sortida de la Zona Calenta cap a la Zona Tèbia — sempre dins la Zona Calenta!'],
            ['5.2.2. Procediment general de descontaminació (6 passos)', '1) Avaluació inicial (tipus i nivell) · 2) Desvestit controlat · 3) Rentat i neutralització · 4) Descontaminació d’equips i materials (inclou rodes de vehicles) · 5) Gestió de residus (Agència Catalana de Residus — ACR, aigües a EDAR, classificació segons Codi Europeu de Residus — CER) · 6) Verificació final (detectors/reactius).', 'No sortir mai de la Zona Calenta sense passar per descontaminació (§5.2.1)!'],
            ['5.3. Els 4 tipus de descontaminació i Hipoclorit 0,5%', '1) A l’aire (venteig): substàncies molt volàtils o gasos lleugers (ex. amoníac).\n2) Amb aigua: baix cabal (cal recollir l’aigua contaminada) o alt cabal.\n3) Química/biològica: per a contaminants químics = solucions sabonoses o agents amfòters (neutralitzen àcids i bases); per a contaminants BIOLÒGICS = hipoclorit sòdic al 0,5%.\n4) Per encapsulament: embolicar/segellar en materials impermeables (no elimina el contaminant).', 'CLAU D’EXAMEN: L’hipoclorit sòdic al 0,5% és NOMÉS per a contaminants biològics! Per a químics s’usen solucions sabonoses o agents amfòters.'],
            ['5.5. Normativa de Vestits Químics', '• Vestits antiesquitxos (§5.5.1): Tipus 3 o 4 segons EN 465 (sobre l’EPI habitual; no estancs al gas, no pressuritzats, sense protecció tèrmica).\n• Vestits NRBQ estancs a gasos (§5.5.2): Bombers / equips d’emergència usen TIPUS 1 (ET) segons EN 943-2 (pressió positiva, costures hermètiques). La norma EN 943-1 (1a = ERA dins, 1b = ERA fora, 1c = línia d’aire extern) és per a treballadors de la INDÚSTRIA QUÍMICA, NO per als equips de bombers!', 'No confondre EN 943-2 (Tipus 1 ET, bombers/emergències) amb EN 943-1 (1a/1b/1c, indústria química)!']
          ],
          footnote: 'Memoritza: ABD = obligatòriament DINS Zona Calenta (sortida a Zona Tèbia) | Hipoclorit sòdic 0,5% = NOMÉS biològic | Bombers = Tipus 1 (ET) EN 943-2.'
        },
        {
          type: 'text',
          heading: '⚠️ No confondre! Ubicació de l’ABD i Irradiació vs. Contaminació (nota complementària de radioprotecció)',
          paragraphs: [
            "• ABD (Àrea Bàsica de Descontaminació): No es munta a la Zona Tèbia ni al final, sinó obligatòriament DINS la Zona Calenta (com a pas de sortida a la Tèbia) i operativa ABANS que entri el primer binomi.",
            "• IRRADIACIÓ vs. CONTAMINACIÓ (concepte complementari de radioprotecció, no inclòs a §5.2): La irradiació és rebre radiació externa (cessa en allunyar-se; es combat amb Distància, Temps i Blindatge). La contaminació implica partícules o líquid radioactiu adherit o inhalat (persisteix fins a descontaminar; es prevé amb protecció estanca + ERA)."
          ]
        },
        {
          type: 'visualGuide',
          code: 'MAN.RRTT.000 · §5.2',
          title: 'Esquema de Muntatge de l’ABD (Àrea Bàsica de Descontaminació)',
          imageSrc: '/manual-figures/t27_muntatge_abd.jpg',
          imageAlt: 'Esquema de muntatge de l’Àrea Bàsica de Descontaminació ABD entre Zona Calenta i Zona Tèbia',
          sourceLabel: 'Imatge oficial: MAN.RRTT.000 v.1 (pàg. 34) — Riscos NRBQ',
          metrics: [
            { value: 'Dins Zona Calenta', label: 'Al límit amb la Zona Tèbia' },
            { value: 'Abans d’entrar', label: 'Operativa abans del 1r equip' },
            { value: 'CACE', label: 'Control d’accés a l’entrada' }
          ],
          example: 'Els intervinents entren per la zona de control (CACE) cap a la Zona Calenta i, en acabar, surten obligatòriament passant per l’ABD abans d’accedir a la Zona Tèbia.',
          keyPoint: 'L’ABD ha d’estar operativa ABANS que entri el primer equip i ubicada DINS la Zona Calenta com a pas de sortida cap a la Zona Tèbia!'
        }
      ]
    },
    {
      pageNumber: 5,
      isSummary: true,
      shortLabel: 'Pàg. 5 · 📌 Resum 1/2 (Xifres i Codis)',
      title: 'Resum Final (1/2): Taula Mestra de Xifres, Codis Kemler i Dades NRBQ (MAN.RRTT.000)',
      subtitle: 'Totes les xifres de Catalunya, codis Kemler especials, pressions i normes del Tema 27.',
      blocks: [
        {
          type: 'table',
          title: 'Síntesi Numèrica i de Codis Imprescindible — Tema 27 (Riscos NRBQ)',
          subtitle: 'Les 15 dades exactes del manual MAN.RRTT.000 que has de portar memoritzades a l’examen',
          headers: ['Concepte / Codi', 'Valor Oficial Exacte (MAN.RRTT.000)', 'Significat / Aplicació Operativa'],
          rows: [
            ['1. Creació i desplegament del GRIT', 'Creat el 2020 | Previst 01/01/2021, avançat al febrer de 2020 (Covid-19)', 'Grup de Recolzament en Intervencions Tecnològiques'],
            ['2. Reactors nuclears i instal·lacions RADCAT', '3 reactors nuclears | 234 instal·lacions radioactives', 'Ascó I, Ascó II i Vandellòs II (PENTA) i 234 instal·lacions (RADCAT)'],
            ['3. Volum MMPP i Indústries Seveso a Catalunya', '9 milions de tones MMPP/any | 164 establiments Seveso', 'Coberts pels plans TRANSCAT (transport) i PLASEQCAT (fix)'],
            ['4. Panell Taronja ADR', 'Dalt: Codi de perill (Kemler) | Baix: Número ONU (4 xifres)', 'Prefix "X" davant del Kemler = reacció violenta amb l’aigua'],
            ['5. Codis Kemler Especials (Gas i Líquids)', '22 = Gas refrigerat | 323 = Líquid inflam. + aigua | 333 = Líquid pirofòric', 'El 333 és matèria líquida pirofòrica'],
            ['6. Codis Kemler Especials (Sòlids i Altres)', 'X423 = Sòlid + aigua → gas inflam. | 44 = Sòlid fos calent | 539 = Peròxid org. inflam.', '606 = Matèria infecciosa | 90 = Perillós divers | 99 = Transportat en calent'],
            ['7. Tipologies de Cisternes (§2.2.3)', 'El·líptica (no pressuritzada, líquids) | Circular (a pressió) | Criogènica | Cuba acer inox petita', '4 tipologies al manual MAN.RRTT.000'],
            ['8. Rombe NFPA 704 (Referència complementària)', 'Blau (Esq) = Salut | Vermell (Dalt) = Foc | Groc (Dreta) = Reactivitat | Blanc (Baix) = Especial', 'Indica incompatibilitat amb aigua però NO estat d’agregació (§2.2.4)'],
            ['9. Detectors In Situ (§2.3)', 'Químics: pH, catalítics/electroquímics, Raman/FTIR, tubs colorimètrics | Rad.: dosímetre, radiòmetre, detector d’isòtops', 'Biològics: proves ràpides (antígens, PCR) i sensors aire/superfície'],
            ['10. Ordre d’Anàlisi vs. Ordre d’Intervenció', 'Anàlisi: Font → Flux → Diana | Intervenció: 1r Diana → 2n Flux → 3r Font', 'Primer es protegeixen les persones (Diana), l’últim és taponar la Font'],
            ['11. Taponament i pressió < 1,5 bar (§4.2.2)', 'Líquid a pressió atmosfèrica | Coixins d’inflat sovint < 1,5 bar', 'Amb falques de fusta i coixins de taponament sobre una esquerda'],
            ['12. Regla de Despressurització d’un Recipient', 'Obrir controladament vàlvula en FASE GAS', 'Redueix pressió interna de dipòsit de gas liquat sobreescalfat'],
            ['13. Ubicació i Moment de Muntatge de l’ABD', 'Operativa ABANS d’entrar | Obligatòriament DINS Zona Calenta (sortida a Tèbia)', 'Just davant hi ha el CACE (§5.4)'],
            ['14. Descontaminació química vs. biològica (§5.3)', 'Biològica: hipoclorit sòdic 0,5% | Química: solucions sabonoses o agents amfòters', 'Aigua baix/alt cabal, aire (venteig) i encapsulament'],
            ['15. Normes de Vestits Químics (§5.5)', 'EN 465 (Tipus 3/4 antiesquitxos) | EN 943-2 Tipus 1 (ET) per a bombers', 'EN 943-1 (1a, 1b, 1c) és per a indústria química, NO bombers!']
          ],
          footnote: 'Pàgina 1 de 2 del Resum Executiu del Tema 27 (MAN.RRTT.000).'
        }
      ]
    },
    {
      pageNumber: 6,
      isSummary: true,
      shortLabel: 'Pàg. 6 · 📌 Resum 2/2 (Paranys)',
      title: 'Resum Final (2/2): Regles d’Or NRBQ i Paranys del Tribunal (MAN.RRTT.000)',
      subtitle: 'Les 4 distincions conceptuals que resolen les preguntes més difícils de Riscos Tecnològics.',
      blocks: [
        {
          type: 'mnemonic',
          variant: 'mnemonic',
          title: 'Els 4 Paranys Clàssics del Tribunal al Tema 27 (NRBQ)',
          acronym: 'DIANA-FLUX-FONT | ABD DINS ZONA CALENTA | EN 943-2 (ET) vs EN 943-1 | HIPOCLORIT 0,5% = BIOLÒGIC',
          trick:
            "1) FONT-FLUX-DIANA vs. DIANA-FLUX-FONT: Anàlisi = Font → Flux → Diana; Intervenció operativa = 1r Diana → 2n Flux → 3r Font.\n2) UBICACIÓ DE L'ABD: Operativa ABANS d'entrar i obligatòriament DINS la Zona Calenta (com a pas de sortida a la Zona Tèbia).\n3) VESTITS QUÍMICS: Bombers = Tipus 1 (ET) EN 943-2; EN 943-1 (1a, 1b, 1c) = indústria química, NO bombers!\n4) HIPOCLORIT SÒDIC 0,5%: NOMÉS per a contaminants biològics; per a químics = solucions sabonoses o agents amfòters (i venteig a l'aire en amoníac!).",
          example: 'En un taponament (§4.2.2), el líquid està a pressió atmosfèrica i el "< 1,5 bar" és la pressió d’aire d’inflat dels coixins de taponament!'
        },
        {
          type: 'table',
          title: 'Casos Pràctics i Supòsits Reals en Servei — Riscos NRBQ (MAN.RRTT.000)',
          subtitle: 'Aplicació operativa de zonificació, codis ADR i protecció en sinistres reals',
          headers: ['Supòsit Real en Servei', 'Identificació i Risc Principal', 'Actuació Operativa Correcta'],
          rows: [
            [
              '1. Cisterna bolcada amb placa taronja 33/1203 (Gasolina)',
              'Kemler 33 (líquid molt inflamable) / ONU 1203 (gasolina). Cisterna el·líptica (1 atm); vapors més pesants que l’aire i vessament.',
              'Emplaçar a sobrevent i part alta del pendent; zonificar (Calenta, Tèbia i Freda) tenint en compte la direcció del vent; muntar l’ABD DINS la Zona Calenta (al límit) ABANS que entri el binomi; 1r Diana → 2n Flux → 3r Font, cobrint el toll amb escuma i descontaminant a la sortida.'
            ],
            [
              '2. Fuita química industrial (PLASEQCAT) amb núvol tòxic (ex. NH₃)',
              'Núvol tòxic que es desplaça a sotavent afectant població propera (Diana) i risc d’inhalació/cremada química.',
              'Prioritzar confinament de població (1r Diana), abatre el núvol amb cortina d’aigua (2n Flux), entrar amb vestit Tipus 1 (ET) estanc a gasos (EN 943-2) + ERA, ABD operativa amb descontaminació a l’aire (venteig, citat al manual per a amoníac) i/o aigua i solucions sabonoses/amfòters (MAI hipoclorit 0,5%, que és només per a biològics!).'
            ],
            [
              '3. Exposició a font radioactiva encapsulada (RADCAT)',
              'Irradiació externa sense pèrdua d’estanqueïtat (no hi ha pols ni líquid radioactiu alliberat).',
              'Aplicar Distància, Temps i Blindatge. Diferenciar irradiació (cessa en allunyar-se; el ferit NO contamina) de contaminació (requeriria vestit estanc + ERA + descontaminació prèvia).'
            ]
          ]
        }
      ]
    }
  ],
  quiz: [
    {
      id: 'q27-1',
      difficulty: 'Mitjà',
      question: "Segons la metodologia de valoració del capítol 3 del manual MAN.RRTT.000, quin és l'ordre de l'esquema d'anàlisi del sinistre i quin és l'ordre de prioritat en les accions d'intervenció?",
      options: [
        'Tant l’anàlisi com la intervenció segueixen estrictament el mateix ordre seqüencial de la cadena de risc: 1r Font → 2n Flux → 3r Diana.',
        'L’anàlisi segueix l’ordre Font → Flux → Diana, però les accions d’intervenció segueixen l’ordre invers: 1r Diana → 2n Flux → 3r Font.',
        'L’anàlisi s’inicia sempre per la Diana → Flux → Font, mentre que la intervenció prioritza actuar primer sobre la Font i després el Flux.',
        'La valoració operativa comença pel Flux → Font → Diana, i la intervenció s’executa en paral·lel prioritzant primer la contenció de la Font.'
      ],
      correctIndex: 1,
      explanation: "El manual estableix que l'incident s'analitza de la Font cap al Flux i la Diana, però s'hi intervé en ordre invers: 1r protegir la Diana (persones), 2n controlar el Flux i 3r contenir la Font."
    },
    {
      id: 'q27-2',
      difficulty: 'Difícil',
      question: "Segons l'apartat 5.4 del manual MAN.RRTT.000, en quin moment i en quina zona s'ha d'instal·lar l'Àrea Bàsica de Descontaminació (ABD) dels bombers?",
      options: [
        'Un cop finalitzada la fase de contenció de la fuita, ubicada dins de la Zona Freda per evitar el contacte amb vapors tòxics.',
        'Abans que el primer binomi entri a intervenir, ubicada obligatòriament dins de la Zona Calenta (com a pas de sortida a la Zona Tèbia).',
        'Simultàniament a la sortida del primer binomi d’intervenció, muntada al perímetre exterior de la Zona Tèbia.',
        'Només quan es confirmi contaminació real d’intervinents, ubicada al costat del Centre de Comandament Avançat (CCA).'
      ],
      correctIndex: 1,
      explanation: "L'ABD ha d'estar operativa abans d'entrar a la Zona Calenta i es munta a la vora interior de la pròpia Zona Calenta per evitar exportar contaminació."
    },
    {
      id: 'q27-3',
      difficulty: 'Mitjà',
      question: "En un panell taronja ADR, què indiquen els codis de perill (Kemler) '333', 'X423' i '606'?",
      options: [
        '333 = Gas liquat refrigerat inflamable | X423 = Matèria explosiva que detona amb l’aigua | 606 = Matèria radioactiva de baixa activitat',
        '333 = Líquid pirofòric (s’inflama espontàniament) | X423 = Sòlid que reacciona perillosament amb l’aigua emetent gasos inflamables | 606 = Matèria infecciosa',
        '333 = Líquid molt inflamable amb risc corrosiu | X423 = Gas tòxic que reacciona amb l’aire | 606 = Matèria comburent molt tòxica',
        '333 = Líquid inflamable a temperatura elevada | X423 = Sòlid corrosiu incompatible amb àcids | 606 = Substància perillosa per al medi ambient'
      ],
      correctIndex: 1,
      explanation: '333 = líquid pirofòric; X423 = sòlid inflamable que reacciona perillosament amb l’aigua desprenent gas inflamable; 606 = matèria infecciosa (Classe 6.2).'
    },
    {
      id: 'q27-4',
      difficulty: 'Fàcil',
      question: "Segons l'apartat 4.2.2 i 4.2.10 del manual MAN.RRTT.000, a què correspon el límit de '< 1,5 bar' en la maniobra de taponament i per quina vàlvula es despressuritza un dipòsit de gas liquat?",
      options: [
        'És la pressió interna màxima de líquid dins una cisterna pressuritzada | Despressuritzar sempre en fase líquida.',
        'El taponament s’aplica a un líquid a pressió atmosfèrica i el < 1,5 bar és la pressió d’aire d’inflat dels coixins de taponament | Despressuritzar obrint vàlvula en fase gas.',
        'És la pressió mínima de les falques de fusta | Despressuritzar indiferentment en fase gas o líquida.',
        'És la pressió residual màxima en una canonada de gas natural | Despressuritzar per la vàlvula de fons.'
      ],
      correctIndex: 1,
      explanation: 'Segons §4.2.2, el taponament redueix la fuita d’un líquid contingut a pressió atmosfèrica dins un recipient/cisterna; els coixins de taponament funcionen amb pressió d’aire sovint per sota d’1,5 bar. Segons §4.2.10, la despressurització es fa obrint controladament una vàlvula de fase gas.'
    },
    {
      id: 'q27-5',
      difficulty: 'Fàcil',
      question: "Quin és el nom oficial del GRIT dins del Cos de Bombers de la Generalitat, en quin any es va crear i per què es va avançar el seu desplegament respecte a l'1 de gener de 2021?",
      options: [
        'Grup de Riscos Tecnològics | Creat el 1999 i desplegat l’1 de març de 1999',
        'Grup de Recolzament en Intervencions Tecnològiques | Creat el 2020; desplegament previst l’1 de gener de 2021 però avançat al febrer de 2020 per la Covid-19',
        'Grup de Rescat i Intervenció Tècnica | Creat el 2015 i operatiu l’1 de juny de 2016',
        'Grup de Recolzament en Incidents Tòxics | Creat el 2022 i operatiu l’1 de gener de 2023'
      ],
      correctIndex: 1,
      explanation: 'Segons la secció 1.3 de MAN.RRTT.000, el Grup de Recolzament en Intervencions Tecnològiques (GRIT) es crea el 2020 i, tot i tenir previst el desplegament l’1 de gener de 2021, la pandèmia per Covid-19 al febrer de 2020 va obligar a avançar aquesta acció.'
    },
    {
      id: 'q27-6',
      difficulty: 'Fàcil',
      question: "Segons les dades oficials del capítol 1 del manual MAN.RRTT.000 sobre el risc NRBQ a Catalunya, quants reactors nuclears actius, quantes instal·lacions radioactives (RADCAT) i quants establiments Seveso hi consten?",
      options: [
        '3 reactors nuclears (Ascó I, Ascó II i Vandellòs II), 234 instal·lacions radioactives i 164 establiments Seveso (amb 9 milions de tones de MMPP/any).',
        '4 reactors nuclears (incloent-hi Vandellòs I en actiu), 185 instal·lacions radioactives i 120 establiments Seveso (amb 6 milions de tones de MMPP/any).',
        '2 reactors nuclears actius (Ascó I i Vandellòs II), 164 instal·lacions radioactives i 234 establiments Seveso (amb 12 milions de tones de MMPP/any).',
        '3 reactors nuclears actius, 310 instal·lacions radioactives autoritzades i 98 establiments Seveso (amb 4,5 milions de tones de MMPP/any).'
      ],
      correctIndex: 0,
      explanation: 'El capítol 1 recull literalment: 3 reactors nuclears actius (Ascó I, Ascó II, Vandellòs II), 234 instal·lacions radioactives autoritzades (RADCAT), 9 milions de tones de MMPP/any i 164 establiments Seveso.'
    },
    {
      id: 'q27-7',
      difficulty: 'Difícil',
      question: "Quin tipus de blindatge atura cada radiació ionitzant i quina diferència hi ha entre irradiació externa i contaminació radiològica?",
      options: [
        'Alfa requereix plom gruixut, Beta s’atura amb paper i Gamma amb alumini prim; tant la irradiació com la contaminació cessen immediatament en allunyar-se de la font sense necessitat de descontaminar.',
        'Alfa, Beta i Gamma s’aturen completament amb un vestit químic hermètic tipus 1a; la irradiació externa converteix el pacient en radioactiu mentre que la contaminació només provoca cremades tèrmiques.',
        'Alfa s’atura amb paper/pell (molt perillosa si s’inhala/ingereix), Beta amb alumini/metacrilat i Gamma/Raigs X amb plom/formigó; la irradiació cessa en allunyar-se mentre que la contaminació persisteix fins a descontaminar.',
        'Alfa s’atura amb alumini, Beta amb formigó i Gamma amb paper/roba gruixuda; un pacient només irradiat externament per una font segellada emet radiació Gamma contínua i contamina l’ambulància durant el trasllat.'
      ],
      correctIndex: 2,
      explanation: 'Alfa = paper/pell; Beta = alumini/metacrilat; Gamma = plom/formigó. La irradiació externa cessa en allunyar-se o interposar blindatge (sense transferir partícules), mentre que la contaminació implica pols/líquid radioactiu adherit o inhalat.'
    },
    {
      id: 'q27-8',
      difficulty: 'Difícil',
      question: "Com distingim visualment per la seva secció transversal una cisterna ADR que transporta hidrocarburs líquids a pressió atmosfèrica d'una que transporta gasos liquats o químics a pressió (secció 2.2.3)?",
      options: [
        'La secció circular perfecta amb taps superiors correspon a hidrocarburs a pressió atmosfèrica; la secció quadrada amb parets planes reforçades correspon exclusivament a gasos liquats criogènics o tòxics a alta pressió.',
        'Totes les cisternes ADR de líquids i gasos presenten secció el·líptica estandarditzada per normativa europea, diferenciant-se únicament pel gruix de la xapa d’acer i pel color de les plaques de perill.',
        'Les cisternes d’hidrocarburs tenen secció circular perfecta amb parasol superior i fons plans, mentre que les cisternes de gasos liquats a pressió presenten secció el·líptica o de caixa de maleta amb múltiples domos.',
        'La secció el·líptica (o caixa de maleta, amb taps/domos superiors) correspon a líquids a pressió atmosfèrica; la secció circular perfecta (sense taps superiors i amb fons bombats) correspon a gasos o líquids a pressió.'
      ],
      correctIndex: 3,
      explanation: 'La secció el·líptica/policèntrica abaixa el centre de gravetat i s’empra en líquids a 1 atm (gasolina, gasoil), mentre que la secció circular perfecta suporta la pressió interna de gasos liquats o productes químics a pressió.'
    },
    {
      id: 'q27-9',
      difficulty: 'Mitjà',
      question: "Al diamant de perill americà NFPA 704 (escala 0 a 4), què representa cadascun dels quatre colors i què significa una 'W' ratllada al quadrant blanc?",
      options: [
        'Blau (esq.) = Salut | Vermell (dalt) = Inflamabilitat | Groc (dreta) = Reactivitat | Blanc (baix) = Risc específic (W ratllada = prohibit usar aigua).',
        'Blau (esq.) = Risc amb aigua | Vermell (dalt) = Corrosivitat | Groc (dreta) = Radioactivitat | Blanc (baix) = Toxicitat (W ratllada = aplicar boira d’aigua).',
        'Blau (esq.) = Inflamabilitat | Vermell (dalt) = Salut | Groc (dreta) = Risc específic | Blanc (baix) = Reactivitat (W ratllada = producte soluble en aigua).',
        'Blau (esq.) = Reactivitat | Vermell (dalt) = Salut | Groc (dreta) = Inflamabilitat | Blanc (baix) = Risc ambiental (W ratllada = contenir amb aigua).'
      ],
      correctIndex: 0,
      explanation: 'En el diamant NFPA 704: Blau = Salut, Vermell = Inflamabilitat, Groc = Reactivitat/Inestabilitat i Blanc = Risc específic (W ratllada = no usar aigua, equivalent al prefix X del codi Kemler).'
    },
    {
      id: 'q27-10',
      difficulty: 'Mitjà',
      question: "Segons l'apartat 5.3 del manual MAN.RRTT.000, per a quin tipus de contaminants s'utilitzen solucions d'hipoclorit sòdic al 0,5% i què s'empra habitualment per a la descontaminació química?",
      options: [
        'Hipoclorit sòdic al 0,5% per a contaminants químics corrosius | Solucions d’amoníac per a contaminants biològics.',
        'Hipoclorit sòdic al 5% per a tot tipus de contaminants | Només aigua d’alt cabal per a contaminants biològics.',
        'Hipoclorit sòdic al 0,5% NOMÉS per a contaminants biològics | Solucions sabonoses o agents amfòters (neutralitzen àcids i bases) per a la descontaminació química.',
        'Hipoclorit sòdic al 0,05% per a gasos volàtils | Encapsulament en sec per a tota contaminació química líquida.'
      ],
      correctIndex: 2,
      explanation: "Segons §5.3, en descontaminació química s'utilitzen habitualment solucions sabonoses o agents amfòters (àcids i bases), mentre que les solucions d'hipoclorit sòdic diluïdes al 0,5% s'empren en el cas de contaminants biològics."
    },
    {
      id: 'q27-11',
      difficulty: 'Difícil',
      question: "Segons el capítol 4 de MAN.RRTT.000, quin és l'objectiu de cobrir un recipient de gas liquat amb una lona (§4.2.6) i quina precaució s'ha de prendre en la ventilació d'ambients potencialment explosius (§4.2.9)?",
      options: [
        'Evitar que el líquid projectat es dispersi horitzontalment | Usar sempre ventiladors mecànics convencionals a màxima potència.',
        'Evitar que el recipient absorbeixi calor de l’ambient i mantenir la temperatura del producte interior | Prioritzar la ventilació natural (obrint punts alts i baixos) perquè els ventiladors no ATEX poden generar ignició.',
        'Absorbir la totalitat del gas liquat dins la lona | Segellar totes les obertures altes i baixes i diluir el gas amb aigua a broll ple.',
        'Refredar el gas liquat mitjançant reacció química exotèrmica | Utilitzar únicament ventilació forçada amb equips de combustió situats dins l’espai confinat.'
      ],
      correctIndex: 1,
      explanation: "Segons §4.2.6, en la reducció de fuita d'un gas liquat contingut en un recipient es cobreix amb una lona per evitar que absorbeixi calor de l'ambient i mantenir la temperatura interior. Segons §4.2.9, en ambients potencialment explosius es recomana prioritzar la ventilació natural."
    },
    {
      id: 'q27-12',
      difficulty: 'Difícil',
      question: "Segons l'apartat 5.5 del manual MAN.RRTT.000, quina norma han de complir els vestits estancs a gasos dels equips de bombers i quina distinció fa el manual respecte a EN 943-1 i EN 465?",
      options: [
        'Bombers: Tipus 3/4 segons EN 465 (estancs a gasos) | EN 943-2 és només per a la indústria alimentària.',
        'Bombers: Tipus 1 (ET) segons EN 943-2 (pressió positiva i costures hermètiques) | EN 943-1 (1a, 1b, 1c) és per a treballadors de la indústria química (NO bombers) | EN 465 és per a vestits antiesquitxos de líquids (Tipus 3 o 4).',
        'Bombers: Tipus 1a segons EN 943-1 | EN 943-2 (ET) és exclusiu per a laboratoris farmacèutics i EN 465 protegeix contra radiació gamma.',
        'Bombers: Tipus 1c segons EN 943-1 amb línia d’aire | EN 465 és per a vestits hermètics a gasos pressuritzats amb protecció tèrmica completa.'
      ],
      correctIndex: 1,
      explanation: "Segons §5.5.2, els equips d'emergència (bombers) utilitzen específicament vestits de Tipus 1 (ET) segons la norma EN 943-2. Els vestits EN 943-1 (1a, 1b, 1c) són per als treballadors de la indústria química, NO per a bombers. Els antiesquitxos (§5.5.1) són Tipus 3 o 4 segons EN 465."
    },
    {
      id: 'q27-13',
      difficulty: 'Fàcil',
      question: "A l'ADR (referència complementària), com s'identifica visualment l'etiqueta de perill de la Classe 9 (matèries i objectes perillosos diversos)?",
      options: [
        "Fons taronja amb una bomba explotant a la meitat superior i el número 9.",
        "Fons blanc amb 7 franges verticals negres a la meitat superior i el número 9 subratllat a l'angle inferior.",
        "Meitat superior blanca amb una calavera i meitat inferior negra amb el número 9.",
        "Fons blau amb una flama blanca a la meitat superior i el número 9 subratllat."
      ],
      correctIndex: 1,
      explanation: "L'etiqueta de la Classe 9 (matèries i objectes perillosos diversos) presenta fons blanc amb 7 barres verticals negres a la meitat superior i el número 9 subratllat a la part inferior."
    },
    {
      id: 'q27-14',
      difficulty: 'Difícil',
      question: "En una intervenció amb mercaderies perilloses on el panell del Regne Unit (codi Hazchem / EAC, referència complementària externa al manual) indica '2XE', quines actuacions principals prescriu als bombers?",
      options: [
        "Aplicar aigua a broll ple, diluir el vessament al clavegueram amb abundant cabal, protecció estructural bàsica amb ERA i sense necessitat de valorar l'evacuació.",
        "Utilitzar aigua polvoritzada/boira (prohibit aigua a broll), contenir el vessament (no diluir), protecció completa per a líquids amb ERA i valorar l'evacuació (E).",
        "Emprar exclusivament escuma química, permetre l'abocament controlat al medi, utilitzar només guants de protecció tèrmica i evacuar obligatòriament a 1 km.",
        "Utilitzar pols química seca o CO₂ (prohibit aplicar aigua en cap format), contenir el vessament i protecció hermètica a gasos Tipus 1a amb evacuació immediata."
      ],
      correctIndex: 1,
      explanation: "En el codi Hazchem 2XE: '2' = aigua en boira/polvoritzada (mai a broll); 'X' = protecció química completa per a líquids + ERA, sense reacció violenta però amb obligació de CONTENIR el vessament; 'E' = considerar l'evacuació."
    },
    {
      id: 'q27-15',
      difficulty: 'Fàcil',
      question: "Quin reglament internacional (referència complementària externa al manual) regula específicament el transport de mercaderies perilloses per ferrocarril?",
      options: [
        "ADR.",
        "IMDG.",
        "RID.",
        "ADN."
      ],
      correctIndex: 2,
      explanation: "El RID regula el transport internacional de mercaderies perilloses per ferrocarril (ADR = carretera; ADN = vies navegables interiors; IMDG = marítim; OACI/IATA = aeri)."
    },
    {
      id: 'q27-16',
      difficulty: 'Fàcil',
      question: "A quina classe de perill de l'ADR corresponen els peròxids orgànics?",
      options: [
        "Classe 4.2.",
        "Classe 5.1.",
        "Classe 5.2.",
        "Classe 6.2."
      ],
      correctIndex: 2,
      explanation: "Dins la Classe 5, la 5.1 correspon a les matèries comburents i la Classe 5.2 correspon als peròxids orgànics (molt sensibles a la calor, la fricció o les impureses, amb risc de descomposició exotèrmica accelerada)."
    },
    {
      id: 'q27-17',
      difficulty: 'Mitjà',
      question: "Segons el Reglament CLP (CE núm. 1272/2008, referència complementària) sobre classificació, etiquetatge i envasament de substàncies i mescles, quina de les dades següents NO és obligatòria a l'etiqueta del producte?",
      options: [
        "La data de fabricació del producte.",
        "Els pictogrames de perill i la paraula d'advertència ('Perill' o 'Atenció').",
        "Les indicacions de perill (frases H) i els consells de prudència (frases P).",
        "La identificació del producte i les dades de contacte del proveïdor."
      ],
      correctIndex: 0,
      explanation: "El Reglament CLP exigeix nom i dades del proveïdor, quantitat nominal (en públic general), identificadors del producte, pictogrames, paraula d'advertència, frases H i frases P; la data de fabricació NO és un element obligatori de l'etiqueta de perill CLP."
    },
    {
      id: 'q27-18',
      difficulty: 'Difícil',
      question: "En una fuita d'amoníac (NH₃) d'una cisterna industrial, un bomber afirma que l'ordre d'anàlisi del sinistre és Diana → Flux → Font i que l'ABD s'instal·la un cop surt el primer binomi dins la Zona Freda. Què és correcte segons MAN.RRTT.000?",
      options: [
        "L'afirmació del bomber és correcta pel que fa a l'anàlisi (Diana → Flux → Font), però l'ABD s'ha de muntar dins la Zona Tèbia un cop es confirmi que el binomi ha quedat contaminat.",
        "És doble error: l'ordre d'anàlisi és Font → Flux → Diana (mentre que l'ordre d'intervenció és 1r Diana → 2n Flux → 3r Font), i l'ABD s'ha de muntar obligatòriament dins la Zona Calenta (com a pas de sortida a la Zona Tèbia) ABANS que entri el primer binomi.",
        "L'ordre d'anàlisi és efectivament Font → Flux → Diana, però la intervenció segueix exactament el mateix ordre i l'ABD es munta al final dins la Zona Freda al costat del CCA.",
        "L'ordre d'intervenció comença sempre taponant la Font per eliminar el risc en origen, i l'ABD s'instal·la dins la Zona Freda un cop s'ha estabilitzat la fuita de la cisterna."
      ],
      correctIndex: 1,
      explanation: "Doble trampa clàssica: Anàlisi = Font → Flux → Diana; Intervenció = 1r Diana → 2n Flux → 3r Font; i l'ABD es munta DINS la Zona Calenta (a la frontera) abans d'entrar el primer binomi."
    },
    {
      id: 'q27-19',
      difficulty: 'Mitjà',
      question: "Davant d'una font encapsulada de radiació Gamma que no s'ha trencat ni ha alliberat pols radioactiva, un treballador ha rebut irradiació externa (concepte complementari de radioprotecció). Quina afirmació és INCORRECTA?",
      options: [
        "Un vestit químic estanc a gasos Tipus 1 (ET) EN 943-2 per si sol no atura la radiació Gamma penetrant, que requereix blindatge de plom o formigó i aplicar Distància, Temps i Blindatge.",
        "La irradiació externa cessa en el moment en què la persona s'allunya de la font o s'interposa un blindatge adequat.",
        "Com que només ha estat irradiat externament sense contaminació superficial ni interna, el pacient no emet radiació ni contamina l'ambulància.",
        "Tot pacient irradiat externament per una font segellada emet radiació Gamma contínua i contamina qualsevol superfície que toqui encara que no hi hagi partícules adherides."
      ],
      correctIndex: 3,
      explanation: "És incorrecte: la irradiació externa sense transferència de material radioactiu no converteix el pacient en radioactiu ni en font de contaminació per als equips d'emergència."
    }
  ]
};
