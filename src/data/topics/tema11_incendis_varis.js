export const tema11IncendisVaris = {
  id: 'tema-26',
  number: 26,
  code: 'MAN.INXX.000',
  title: 'Intervenció bàsica en incendis varis',
  category: 'Manual Operatiu SGO — Vehicles (GLP/GNC/GNL/EV/H₂), Contenidors i Abocadors',
  estimatedMinutes: 45,
  importance: {
    title: "Radar d'Examen — Tema 26 (MAN.INXX.000 V.2): Incendis Varis",
    frequency: 'Molt Alta (4-5 preguntes fixes sobre combustibles/indicadors, GLP/GNC/GNL/EV/H₂, contenidors soterrats i risc biològic V.2)',
    summary:
      "Versió 2 actualitzada del manual MAN.INXX.000: regula la intervenció bàsica en incendis de vehicles (convencionals i alternatius: gasolina, dièsel, GLP, GNC, GNL, hidrogen i híbrids/elèctrics), contenidors urbans (superfície, soterrats i semisoterrats) i altres incendis urbans (material sòlid, pneumàtics, plàstics/gomes i abocadors amb risc biològic i d'enfonsament). Inclou 3 pàgines de desenvolupament + 2 pàgines finals de Resum Executiu.",
    hotTopics: [
      'Cap. 2.2–2.6: Riscos generals (CO, HCN, HCl; airbags, pretensors, suspensions, cilindres hidràulics), GNC i Hidrogen amb FLAMA INVISIBLE, dièsel amb vapors inflamables >62 °C, indicadors (§2.6: E5/E10/E85, B7/B10/XTL, LPG/CNG/LNG, Hybrid/EV/Plug-in), zona d’autoprotecció o AGO complet i camió a la part superior del pendent.',
      'Cap. 2.7: Aproximació en diagonal i a sobrevent, Ø25 alta pressió, escuma baixa expansió per vessaments; GLP (refredar dipòsit, no apagar torxa), GNC (no aigua directa als cilindres!), GNL (desaconsellat aigua directa als cilindres), EV (refredament + vigilància ≥1 h, o valorar deixar cremar si involucra bateria sense afectar entorn!) i H₂ (no atacar flama).',
      'Cap. 3: Contenidors (superfície, soterrats [elevar amb plataforma hidràulica per remoure/buidar!], semisoterrats), continguts (§3.3: paper/cartró = combustió molt ràpida; vidre = xoc tèrmic), riscos generals (§3.4: gasos tòxics, risc biològic V.2, foc en somort, riscos ocults) i maniobres (§3.6: Ø25 alta pressió, abocar a la via permès, escuma baixa/mitja si líquids inflamables).',
      'Cap. 4: Material sòlid (§4.1), Pneumàtics (§4.2: hidrocarburs i metalls pesants, tallafocs, combustió controlada, escuma baixa/mitja expansió), Plàstics/gomes (§4.3) i Abocadors (§4.4: enfonsament, risc biològic V.2, remoció + aigua alta pressió o combustió controlada).'
    ],
    traps: [
      'No ho oblidis: segons §2.2.2 i §2.4.2, TANT el GNC com l’Hidrogen poden presentar FLAMA INVISIBLE a simple vista / ull nu!',
      'En un vehicle elèctric/híbrid (§2.7.2): si involucra la bateria i NO afecta l’entorn, pot valorar-se DEIXAR CREMAR el vehicle (aigua només per protegir exposicions); si s’apaga, monitoritzar la temperatura almenys 1 HORA!',
      'En contenidors soterrats (§3.2 i §3.6): elevar el contenidor amb la PRÒPIA PLATAFORMA HIDRÀULICA per remoure/buidar; i en superfície/general, ABOCAR el contingut a la via per dispersar i refrigerar SÍ que està permès!'
    ]
  },
  pages: [
    {
      pageNumber: 1,
      shortLabel: 'Pàg. 1 · Cap. 1-2.6 Vehicles i Riscos',
      title: '1–2.6. Incendis de Vehicles: Riscos, Indicadors de Combustible, AGO i Pendent',
      subtitle: 'Gasos (CO, HCN, HCl), flama invisible (GNC i H₂), indicadors §2.6, AGO i posició en pendent.',
      blocks: [
        {
          type: 'text',
          heading: '2.2–2.5. Riscos Generals, Flama Invisible i Zonatge (AGO)',
          paragraphs: [
            "Els incendis de vehicles poden produir-se en exterior, o en interiors/entorns amb risc afegit (pàrquings, forestal, industrial), cas en què passen a considerar-se incendis estructurals o forestals (§2.1). A més dels combustibles, els vehicles incorporen sistemes pressuritzats i de seguretat passiva (airbags, pretensors, cilindres hidràulics, suspensions pneumàtiques) que poden activar-se amb la calor fins i tot si ja s'han disparat.",
            "GASOS TÒXICS (§2.4.1): monòxid de carboni (CO), cianur d'hidrogen (HCN, procedent de les escumes dels seients) i clorur d'hidrogen (HCl, dels plàstics). Per això l'ús d'ERA és obligatori de forma contínua.",
            "ZONATGE (§2.5.1): en la majoria d'intervencions n'hi ha prou amb una zona d'autoprotecció; en situacions complexes (túnels, zones urbanes denses, vehicles pesants amb càrregues especials) cal desplegar un AGO complet (Àrea General d'Operacions) amb zones calenta, tèbia i freda. Aproximar-se sempre que sigui possible a sobrevent."
          ]
        },
        {
          type: 'table',
          title: '2.4.2 i 2.6. Riscos per Propulsió i Indicadors d’Identificació del Combustible (MAN.INXX.000 V.2)',
          subtitle: 'Classificació i indicadors visuals oficials del manual',
          headers: ['Sistema / Combustible', 'Indicadors Externs (§2.6)', 'Riscos Principals (§2.2.2 i §2.4.2)'],
          rows: [
            ['Gasolina', 'Boca de càrrega més estreta; etiqueta E5, E10, E85, «unleaded»; tub/s d’escapament.', 'Vapors molt inflamables, incendis ràpids/violents, fusió del dipòsit amb vessament sobtat.'],
            ['Dièsel', 'Boca de càrrega més ampla; etiqueta B7, B10, XTL, «diesel»; tub/s d’escapament.', 'Combustió persistent, fum dens i tòxic, vapors inflamables a més de 62 °C (perill accentuat a l’estiu).'],
            ['GLP (Gas liquat del petroli)', 'Doble boca de càrrega (benzina + gas); etiqueta LPG; tub d’escapament; adhesiu posterior.', 'Risc de BLEVE en cas d’escalfament del dipòsit, efecte torxa, gas pesant acumulable en zones baixes.'],
            ['GNC (Gas natural comprimit)', 'Doble boca de càrrega; etiqueta CNG; tub d’escapament; adhesiu posterior.', 'Alta pressió dels dipòsits, ruptura violenta amb projecció de fragments, possibilitat de FLAMA INVISIBLE a l’ull nu en forma de torxa, atmosfera inflamable en espais confinats.'],
            ['GNL (Gas natural liquat)', 'Doble boca de càrrega; etiqueta LNG; tub d’escapament; adhesiu posterior.', 'Risc criogènic (fred extrem), evaporació sobtada amb núvol inflamable, perill en espais poc ventilats.'],
            ['Hidrogen (pila de combustible)', 'Etiquetatge / identificació del model i fitxa de seguretat.', 'Inflamabilitat molt elevada (rang ampli), alta pressió (projecció/explosió), FLAMA INVISIBLE de difícil detecció, risc molt alt en espais confinats.'],
            ['Elèctrics i híbrids', 'Inscripció «Hybrid», «EV», «Plug-in»; absència de tub d’escapament (elèctrics).', 'Circuits d’alt voltatge (electrocució), bateries ions de liti amb risc de thermal runaway, flama persistent i reignició hores o dies després.']
          ],
          footnote: 'Memoritza els indicadors literals de §2.6: E5/E10/E85 | B7/B10/XTL (>62 °C) | LPG/CNG/LNG | Hybrid/EV/Plug-in. Davant sospita de combustibles alternatius, usar detector de gasos.'
        },
        {
          type: 'text',
          heading: '2.6.1 i 2.7.1. Maniobres Estàndard i Consideracions Especials (Pendents)',
          paragraphs: [
            "• APROXIMACIÓ SEGURA: en diagonal i des de sobrevent (evita fums, calor, projeccions davant/darrere dels eixos i riscos de capó/porta posterior/rodes).",
            "• PENDENTS (§2.6.1): posicionar els vehicles de bombers a la PART SUPERIOR del pendent (mai per sota!), estabilitzar el vehicle afectat si és segur i utilitzar absorbents o terra per contenir líquids.",
            "• COL·LOCACIÓ I EXTINCIÓ (§2.7.1): vehicles fora del radi de risc (habitualment per darrera del sentit de circulació i en diagonal). Línia recomanada: Ø25 en alta pressió (raig directe inicial a màxima distància efectiva; con d'atac per autoprotecció/refredament). Vessaments: escuma de baixa expansió (o absorbents)."
          ]
        },
        {
          type: 'visualGuide',
          code: 'MAN.INXX.000 · §2.6–2.7',
          title: 'Intervenció en Vehicle i Vessament en Pendent',
          imageSrc: '/manual-figures/t26_vessament_pendent.jpg',
          imageAlt: 'Esquema d’aproximació a 45 graus i contenció de vessament en pendent',
          sourceLabel: 'Imatge oficial: MAN.INXX.000 v.2 (pàg. 13) — Incendis Varis',
          metrics: [
            { value: '45°', label: 'Aproximació diagonal segura' },
            { value: 'Sobrevent', label: 'Evita fum, calor i vapors' },
            { value: 'Escuma + Contenció', label: 'Atura vessament pendent avall' }
          ],
          example: 'En un turisme incendiat en pendent, s’ataca en diagonal (45°) i des de sobrevent mentre es conté i s’ofega el vessament combustible aigües avall amb escuma.',
          keyPoint: 'Aproxima’t sempre en diagonal a 45° per evitar l’impacte frontal/posterior de para-xocs o pistons projectats!'
        }
      ]
    },
    {
      pageNumber: 2,
      shortLabel: 'Pàg. 2 · Cap. 2.7.2 Maniobres Propulsió',
      title: '2.7.2. Maniobres Específiques segons el Tipus de Vehicle (GLP, GNC, GNL, EV i H₂)',
      subtitle: 'Actuació oficial amb l’aigua per a cada tecnologia de propulsió segons MAN.INXX.000 V.2.',
      blocks: [
        {
          type: 'table',
          title: '2.7.2. Protocol Oficial d’Extinció segons Propulsió (MAN.INXX.000 V.2)',
          subtitle: 'Contingut literal de l’apartat 2.7.2 del manual',
          headers: ['Propulsió', 'Risc Clau', 'Maniobra Oficial (MAN.INXX.000 §2.7.2)'],
          rows: [
            ['1. Benzina', 'Molt volàtil; possible deflagració o fusió del dipòsit.', 'Refredar dipòsit abans d’aproximar-se; no obrir capó ni portes de cop (entrada sobtada d’oxigen). Segellar vessaments amb escuma.'],
            ['2. Dièsel', 'Menys volàtil però flames molt persistents (vapors > 62 °C).', 'Estratègia similar a benzina; control prioritari de vessaments amb escuma o absorbents.'],
            ['3. GLP', 'Risc de BLEVE i efecte torxa.', 'Refredar els dipòsits amb aigua si estan en flames o afectats per flames. Si hi ha fuita i crema en forma de torxa, NO intentar apagar-la: refredar intensament el dipòsit i l’entorn des de distància segura.'],
            ['4. GNC', 'Alta pressió; dispositius d’alleujament activats per temperatura; possible flama invisible.', 'L’aplicació directa d’aigua sobre els cilindres pot desactivar els dispositius d’alleujament i provocar trencaments sobtats! L’aigua NOMÉS per protegir exposicions properes.'],
            ['5. GNL', 'Risc criogènic i núvols inflamables per evaporació sobtada.', 'L’aplicació directa d’aigua sobre els cilindres està DESACONSELLADA; l’aigua NOMÉS per protegir exposicions properes. Mantenir distància, esperar estabilització i controlar amb ventilació i detectors de gasos.'],
            ['6. Híbrids o elèctrics (EV)', 'Thermal runaway, flama persistent, reignició hores/dies després.', 'Refredament sostingut de les bateries i monitorització de la temperatura ALMENYS DURANT 1 HORA un cop apagat + trasllat a zona segura. Quan involucra la bateria i NO afecta l’entorn, pot valorar-se DEIXAR CREMAR el vehicle (aigua només per protegir exposicions properes)!'],
            ['7. Pila d’hidrogen (H₂)', 'Pressió extrema i invisibilitat de la flama.', 'Establir perímetre de seguretat ampli, refredar l’entorn i evitar atacar directament la flama. Aigua només per protegir exposicions properes; consultar suport tècnic especialitzat en cas de dubte.']
          ],
          footnote: 'Resum d’or: GLP = refredar dipòsit (no apagar torxa) | GNC = no aigua directa als cilindres | GNL = desaconsellat aigua directa als cilindres | EV = refredar + ≥1 h (o deixar cremar protegint exposicions) | H₂ = no atacar la flama!'
        }
      ]
    },
    {
      pageNumber: 3,
      shortLabel: 'Pàg. 3 · Cap. 3-4 Contenidors i Abocadors',
      title: '3–4. Contenidors, Material Sòlid, Pneumàtics, Plàstics/Gomes i Abocadors',
      subtitle: 'Elevació amb plataforma hidràulica, abocar a la via (§3.6), risc biològic V.2 i enfonsament.',
      blocks: [
        {
          type: 'text',
          heading: '3.2–3.6. Incendis de Contenidors (Superfície, Soterrats i Semisoterrats)',
          paragraphs: [
            "Tipologies (§3.2): contenidors de superfície (sovint de polietilè, fonen i propaguen per degoteig), soterrats i semisoterrats. En soterrats/semisoterrats, l'extinció per la bústia pot ser poc eficaç i en moltes ocasions cal ELEVAR EL CONTENIDOR amb la pròpia plataforma hidràulica per completar l'extinció i remoure o buidar el material cremat.",
            "Riscos generals (§3.4): gasos tòxics (ERA necessari), RISC BIOLÒGIC (novetat V.2: residus orgànics, fluids, objectes contaminats, patògens — higiene i descontaminació), risc de propagació, col·lapse estructural, riscos ocults (aerosols, bateries de liti, dissolvents), FOC EN SOMORT (brases latents al fons amb risc de reignició) i, en soterrats, fallada mecànica/circuits elèctrics/oli hidràulic/atrapament.",
            "Maniobres (§3.6): atac amb Ø25 en alta pressió i raig difós a distància prudent; remoure el contingut amb eines manuals (i si no és possible rematar bé, es pot considerar ABOCAR el contingut a la via per dispersar-lo i facilitar la refrigeració completa!). Si hi ha sospita de líquids inflamables (olis, dissolvents, hidrocarburs), usar ESCUMA de baixa o mitjana expansió. Preveure línia secundària de protecció."
          ]
        },
        {
          type: 'table',
          title: '3.3 i Cap. 4. Continguts dels Contenidors i Altres Incendis Urbans (MAN.INXX.000 V.2)',
          subtitle: 'Comportament i maniobres oficials del manual',
          headers: ['Escenari / Fracció', 'Comportament i Riscos al Manual', 'Maniobra Operativa Oficial'],
          rows: [
            ['3.3. Rebuig / Orgànica / Envasos', 'Rebuig: combustió irregular i fum dens. Orgànica: menys intensitat, molt de fum. Envasos: inflamabilitat molt elevada i propagació ràpida.', 'Ø25 alta pressió, raig difós, remoure (o abocar a la via si cal) i vigilar propagació.'],
            ['3.3. Paper i cartró', 'ALTA FACILITAT D’IGNICIÓ, COMBUSTIÓN MOLT RÀPIDA i càrrega de foc considerable.', 'Controlar propagació i rematar bé el foc en somort (risc general §3.4).'],
            ['3.3. Vidre', 'No combustible, però pot trencar-se per XOC TÈRMIC i projectar fragments tallants.', 'Mantenir distància prudent i protecció facial.'],
            ['4.1. Material sòlid a l’exterior', 'Piles de fusta, mobles, runa: càrrega de foc molt elevada, propagació per radiació i convecció.', 'Aigua polvoritzada o con d’atac; en grans acumulacions, humectants o escuma per millorar penetració.'],
            ['4.2. Pneumàtics', 'Fums molt tòxics rics en HIDROCARBURS I METALLS PESANTS; contaminació ambiental; hores o dies.', 'Controlar propagació, establir TALLAFOCS, valorar retirada de material no cremat, ESCUMA de baixa o mitja expansió (flames superficials/fum) o COMBUSTIÓ CONTROLADA.'],
            ['4.3. Plàstics i gomes', 'Fum molt dens i irritant (ERA obligatori) i degoteig en flames (focus secundaris).', 'Aigua polvoritzada + escumògens o humectants per evitar reignicions.'],
            ['4.4. Abocadors i escombraries', 'Penetració en profunditat, RISC D’ENFONSAMENT de la massa de residus i RISC BIOLÒGIC (novetat V.2: lixiviats, patògens, vectors/animals).', 'REMOCIÓ del material amb eines manuals o maquinària pesada + aigua a alta pressió; si l’extinció completa és inviable, valorar COMBUSTIÓ CONTROLADA.']
          ],
          footnote: 'Recorda: foc en somort i risc biològic són riscos generals dels contenidors (§3.4); paper/cartró (§3.3) = alta facilitat d’ignició i combustió molt ràpida!'
        }
      ]
    },
    {
      pageNumber: 4,
      isSummary: true,
      shortLabel: 'Pàg. 4 · 📌 Resum 1/2 (Taula Mestra)',
      title: 'Resum Final (1/2): Taula Mestra de Dades Oficials (MAN.INXX.000 V.2)',
      subtitle: 'Tots els indicadors, riscos i maniobres de Tema 26 estrictament segons el manual.',
      blocks: [
        {
          type: 'table',
          title: 'Síntesi Imprescindible d’Examen — Tema 26 (Incendis Varis V.2)',
          subtitle: 'Les 12 dades oficials del manual MAN.INXX.000',
          headers: ['Concepte / Escenari', 'Contingut Oficial (MAN.INXX.000 V.2)', 'Detall Operatiu d’Examen'],
          rows: [
            ['1. Gasos tòxics vehicles (§2.4.1)', 'CO, HCN (escumes dels seients) i HCl (plàstics)', 'Ús continu obligatori d’ERA'],
            ['2. Flama invisible (§2.2.2 / §2.4.2)', 'GNC i Hidrogen (H₂)', 'Tots dos poden presentar flama invisible a simple vista / ull nu'],
            ['3. Indicadors de combustible (§2.6)', 'Gasolina: E5/E10/E85 · Dièsel: B7/B10/XTL · Gasos: LPG/CNG/LNG · Hybrid/EV/Plug-in', 'Dièsel: vapors inflamables a > 62 °C (§2.4.2)'],
            ['4. Zonatge i aproximació (§2.5 / §2.6.1 / §2.7.1)', 'Zona d’autoprotecció o AGO complet (calenta, tèbia, freda)', 'Diagonal i sobrevent; camió a la part superior del pendent; Ø25 alta pressió'],
            ['5. GLP (§2.7.2)', 'Refredar dipòsit amb aigua; NO apagar la flama en forma de torxa', 'Risc de BLEVE i gas pesant acumulable en zones baixes'],
            ['6. GNC i GNL (§2.7.2)', 'GNC: no aigua directa als cilindres (pot desactivar alleujament) · GNL: desaconsellat aigua directa', 'Aigua NOMÉS per protegir exposicions properes'],
            ['7. Híbrids / Elèctrics EV (§2.7.2)', 'Refredament sostingut + monitorització ALMENYS 1 HORA', 'Si involucra bateria i no afecta entorn: valorar DEIXAR CREMAR (protegir exposicions)'],
            ['8. Hidrogen H₂ (§2.7.2)', 'Perímetre ampli, no atacar directament la flama', 'Aigua només per protegir exposicions; suport tècnic si cal'],
            ['9. Contenidors soterrats (§3.2)', 'Elevar el contenidor amb la PRÒPIA PLATAFORMA HIDRÀULICA', 'Riscos: fallada plataforma, circuits elèctrics, oli hidràulic, atrapament'],
            ['10. Maniobres contenidors (§3.6)', 'Ø25 alta pressió, raig difós, remoure (o ABOCAR A LA VIA per dispersar/refrigerar)', 'Escuma baixa/mitja expansió si sospita de líquids inflamables'],
            ['11. Pneumàtics (§4.2)', 'Hidrocarburs i metalls pesants; hores o dies', 'Tallafocs, retirar no cremat, escuma baixa/mitja expansió o combustió controlada'],
            ['12. Abocadors (§4.4)', 'Risc d’ENFONSAMENT + RISC BIOLÒGIC (V.2)', 'Remoció (eines/maquinària) + aigua alta pressió, o combustió controlada']
          ],
          footnote: 'Pàgina 1 de 2 del Resum Executiu del Tema 26 (MAN.INXX.000 V.2).'
        }
      ]
    },
    {
      pageNumber: 5,
      isSummary: true,
      shortLabel: 'Pàg. 5 · 📌 Resum 2/2 (Paranys)',
      title: 'Resum Final (2/2): Regles d’Or en Vehicles i Paranys d’Examen',
      subtitle: 'Comparativa ràpida entre propulsions i contenidors.',
      blocks: [
        {
          type: 'mnemonic',
          variant: 'mnemonic',
          title: 'El Semàfor de l’Aigua en Vehicles de Gas, Elèctrics i H₂ (§2.7.2)',
          acronym: 'GLP = REFREDAR  |  GNC / GNL = NO AIGUA DIRECTA  |  EV = ≥1 h O DEIXAR CREMAR  |  H₂ = NO ATACAR FLAMA',
          trick:
            "• GLP: refredar dipòsits (no apagar la torxa).\n• GNC: NO aigua directa als cilindres (pot desactivar els dispositius d'alleujament activats per temperatura).\n• GNL: DESACONSELLADA aigua directa als cilindres (risc criogènic/evaporació sobtada).\n• EV/Híbrid: refredament sostingut + monitoritzar ≥ 1 h, o valorar deixar cremar si involucra la bateria i no afecta l'entorn.\n• H₂: no atacar directament la flama (flama invisible, com també pot passar en GNC!).",
          example: 'En contenidors: si no es pot rematar bé dins el contenidor, §3.6 permet valorar abocar el contingut a la via per dispersar-lo i refrigerar-lo completament.'
        }
      ]
    }
  ],
  quiz: [
    {
      id: 'q26-1',
      difficulty: 'Difícil',
      question: "Segons l'apartat 2.7.2 del manual MAN.INXX.000, quina és la maniobra correcta respecte a l'aplicació d'aigua sobre els dipòsits/cilindres d'un vehicle de GLP, un de GNC i un de GNL?",
      options: [
        'Projectar aigua a raig ple sobre els dipòsits de tots tres sistemes per igual.',
        'En GLP es refreda el dipòsit (sense apagar la torxa); en GNC no s’aplica aigua directa als cilindres (pot desactivar l’alleujament per temperatura); en GNL es desaconsella aigua directa als cilindres.',
        'En GNC s’han de refrigerar intensament els cilindres i en GLP està prohibit aplicar aigua.',
        'En cap vehicle de gas o elèctric es pot utilitzar aigua ni per protegir exposicions properes.'
      ],
      correctIndex: 1,
      explanation: "Segons §2.7.2: GLP = refredar dipòsits sense apagar la torxa; GNC = no aigua directa als cilindres (aigua només per protegir exposicions); GNL = desaconsellada aigua directa als cilindres (aigua només per protegir exposicions)."
    },
    {
      id: 'q26-2',
      difficulty: 'Mitjà',
      question: "Un cop apagat un vehicle híbrid o elèctric (EV), durant quant de temps com a mínim indica l'apartat 2.7.2 de MAN.INXX.000 que cal monitoritzar la temperatura?",
      options: ['10 minuts', '30 minuts', 'Almenys durant 1 hora', 'No cal monitoritzar'],
      correctIndex: 2,
      explanation: "Segons §2.7.2, el refredament sostingut de les bateries i la monitorització de la temperatura almenys durant una hora un cop apagat el vehicle són imprescindibles, així com el trasllat a una zona segura."
    },
    {
      id: 'q26-3',
      difficulty: 'Fàcil',
      question: "Quins indicadors de la taula de l'apartat 2.6 de MAN.INXX.000 permeten identificar un vehicle de gasolina, un de dièsel i un d'híbrid/elèctric?",
      options: [
        'Gasolina: E5, E10, E85, «unleaded» (boca estreta) | Dièsel: B7, B10, XTL, «diesel» (boca ampla) | Híbrid/elèctric: «Hybrid», «EV», «Plug-in» (sense tub d’escapament en elèctrics).',
        'Gasolina: B7, B10 | Dièsel: E5, E85 | Elèctric: LPG, CNG.',
        'Gasolina: boca ampla | Dièsel: doble boca | Elèctric: adhesiu LNG.',
        'Tots els vehicles porten exactament la mateixa etiqueta.'
      ],
      correctIndex: 0,
      explanation: "Indicadors literals de §2.6: gasolina (boca estreta, E5/E10/E85, 'unleaded'), dièsel (boca ampla, B7/B10/XTL, 'diesel'), GLP/GNC/GNL (doble boca, LPG/CNG/LNG, adhesiu posterior) i híbrid/elèctric ('Hybrid', 'EV', 'Plug-in', absència tub d'escapament en elèctrics)."
    },
    {
      id: 'q26-4',
      difficulty: 'Fàcil',
      question: "En un incendi de vehicle en via pública amb pendent (§2.6.1 i §2.7.1 de MAN.INXX.000), on s'han de posicionar els vehicles de bombers, com s'aproxima l'equip i quina línia es recomana?",
      options: [
        'Part baixa del pendent, aproximació frontal i línia Ø70.',
        'Part superior del pendent (mai per sota), aproximació en diagonal i des de sobrevent, i línia recomanada Ø25 en alta pressió.',
        'Al costat del vehicle a sotavent i sense línia d’aigua.',
        'Directament davant del capó amb raig difós.'
      ],
      correctIndex: 1,
      explanation: "Segons §2.6.1 i §2.7.1: posicionar els vehicles a la part superior del pendent (mai per sota), aproximar-se en diagonal i des de sobrevent (evitant davant/darrere dels eixos) i usar línia Ø25 en alta pressió."
    },
    {
      id: 'q26-5',
      difficulty: 'Mitjà',
      question: "Quins dos riscos específics destaca la Versió 2 del manual MAN.INXX.000 en els incendis d'abocadors (§4.4) i quin risc presenta el vidre en incendis de contenidors (§3.3)?",
      options: [
        'Abocadors: risc d’allau i risc elèctric | Vidre: es fon sense projectar fragments.',
        'Abocadors: risc d’enfonsament de la massa de residus i risc biològic (lixiviats, patògens, vectors) | Vidre: pot trencar-se per xoc tèrmic i projectar fragments tallants.',
        'Abocadors: risc radiològic | Vidre: és altament combustible.',
        'Abocadors: sense riscos biològics | Vidre: forma escuma protectora.'
      ],
      correctIndex: 1,
      explanation: "En abocadors (§4.4), el manual destaca el risc d'enfonsament i el risc biològic (afegit a la V.2). En contenidors de vidre (§3.3), no és combustible però pot trencar-se per xoc tèrmic i projectar fragments tallants."
    },
    {
      id: 'q26-6',
      difficulty: 'Fàcil',
      question: "Quins gasos tòxics cita literalment l'apartat 2.4.1 del manual MAN.INXX.000 en la combustió dels materials interiors d'un vehicle?",
      options: [
        "Monòxid de carboni (CO), cianur d'hidrogen (HCN, de les escumes dels seients) i clorur d'hidrogen (HCl, dels plàstics).",
        "Només oxigen i nitrogen.",
        "Únicament vapor d'aigua i metà.",
        "Heli, argó i radó."
      ],
      correctIndex: 0,
      explanation: "Segons §2.4.1: monòxid de carboni (CO), cianur d'hidrogen (HCN) procedent de les escumes dels seients i clorur d'hidrogen (HCl) dels plàstics; per això és imprescindible l'ús continu d'ERA."
    },
    {
      id: 'q26-7',
      difficulty: 'Mitjà',
      question: "Segons la taula de riscos de l'apartat 2.4.2 de MAN.INXX.000, a partir de quina temperatura genera vapors inflamables el combustible dièsel?",
      options: [
        'A partir de -40 °C.',
        'A més de 0 °C.',
        'A més de 62 °C (perill accentuat a l’estiu).',
        'Només per sobre dels 250 °C.'
      ],
      correctIndex: 2,
      explanation: "L'apartat 2.4.2 indica literalment per al dièsel: 'Vapors inflamables a més de 62 °C (perill accentuat a l'estiu)'."
    },
    {
      id: 'q26-8',
      difficulty: 'Difícil',
      question: "Quins dos combustibles alternatius poden presentar FLAMA INVISIBLE a simple vista / ull nu segons els apartats 2.2.2 i 2.4.2 de MAN.INXX.000?",
      options: [
        "Gasolina i Dièsel.",
        "GLP i GNL.",
        "GNC (Gas natural comprimit) i Hidrogen.",
        "Només el GNL."
      ],
      correctIndex: 2,
      explanation: "Literalment a §2.2.2: 'GNC i hidrogen: flames invisibles a simple vista', i reiterat a §2.4.2."
    },
    {
      id: 'q26-9',
      difficulty: 'Mitjà',
      question: "En un incendi de vehicle amb pila d'hidrogen (§2.7.2 de MAN.INXX.000), quina actuació és la correcta?",
      options: [
        'Atacar directament la flama amb raig ple des de prop.',
        'Establir perímetre de seguretat ampli, refredar l’entorn i evitar atacar directament la flama (aigua només per protegir exposicions properes; consultar suport tècnic si hi ha dubtes).',
        'Ruixar el dipòsit fins a apagar la flama i marxar immediatament.',
        'No establir perímetre perquè l’hidrogen no és inflamable.'
      ],
      correctIndex: 1,
      explanation: "Segons §2.7.2, en vehicles amb pila d'hidrogen cal un perímetre ampli, refredar l'entorn, evitar atacar directament la flama i usar aigua només per protegir exposicions properes."
    },
    {
      id: 'q26-10',
      difficulty: 'Mitjà',
      question: "Com es resol sovint l'extinció d'un incendi en un contenidor soterrat o semisoterrat segons l'apartat 3.2 de MAN.INXX.000?",
      options: [
        'Sempre n’hi ha prou amb tirar aigua per la bústia exterior.',
        'Elevar el contenidor mitjançant la pròpia plataforma hidràulica per poder completar l’extinció i remoure o buidar el material cremat.',
        'Ruixar escuma d’alta expansió dins el fossat des d’un helicòpter.',
        'Segellar la bústia amb ciment i no tornar-la a obrir.'
      ],
      correctIndex: 1,
      explanation: "Segons §3.2, l'extinció a través de la bústia pot resultar poc eficaç i en moltes ocasions és necessari elevar el contenidor mitjançant la pròpia plataforma hidràulica per completar l'extinció i remoure o buidar el material cremat."
    },
    {
      id: 'q26-11',
      difficulty: 'Mitjà',
      question: "Segons els apartats 3.3 i 3.4 de MAN.INXX.000 V.2, com crema el paper/cartró i com es classifiquen el foc en somort i el risc biològic?",
      options: [
        'Paper i cartró tenen alta facilitat d’ignició, combustió molt ràpida i càrrega de foc considerable; foc en somort i risc biològic són riscos generals associats als incendis en contenidors (§3.4).',
        'El paper no crema i el foc en somort només afecta els contenidors de vidre.',
        'El risc biològic només existeix en incendis de vehicles elèctrics.',
        'Tots els contenidors tenen la mateixa intensitat i velocitat de combustió.'
      ],
      correctIndex: 0,
      explanation: "Segons §3.3, paper i cartró = alta facilitat d'ignició, combustió molt ràpida i càrrega de foc considerable. Segons §3.4, el foc en somort i el risc biològic són riscos generals dels incendis en contenidors."
    },
    {
      id: 'q26-12',
      difficulty: 'Difícil',
      question: "Quin risc principal caracteritza els incendis de pneumàtics (§4.2) i quines maniobres recull el manual MAN.INXX.000?",
      options: [
        'Fums molt tòxics rics en hidrocarburs i metalls pesants; controlar propagació, establir tallafocs, retirar material no cremat, escuma de baixa o mitja expansió (flames superficials/reduir fum) o combustió controlada.',
        'Fum innocent i fàcil extinció amb un sol extintor de CO₂.',
        'Exclusivament risc biològic sense emissió de fums.',
        'Només es pot usar aigua a baixa pressió sense tallafocs.'
      ],
      correctIndex: 0,
      explanation: "Segons §4.2, la combustió de pneumàtics allibera fums molt tòxics rics en hidrocarburs i metalls pesants; es recomana tallafocs, retirada del material no cremat, escuma de baixa o mitja expansió o combustió controlada en grans acumulacions."
    },
    {
      id: 'q26-13',
      difficulty: 'Difícil',
      question: "Quin és l'ordre de la sistemàtica de 7 passos davant un incendi de vehicle modern recollit a l'apartat 2.3 de MAN.INXX.000?",
      options: [
        "1. Aproximació segura, 2. Reconeixement inicial, 3. Valorar riscos per propulsió, 4. Perímetre de seguretat i trànsit, 5. Verificar víctimes i prioritzar rescat, 6. EPI i ERA estrictes, 7. Tàctiques adaptades i vigilància posterior.",
        "1. Obrir capó, 2. Tirar aigua, 3. Retirar-se, 4. Buscar víctimes, 5. Posar-se l'ERA.",
        "Només existeixen 2 passos: tirar aigua i marxar.",
        "Primer desconnectar el vehicle i després posar-se l'EPI."
      ],
      correctIndex: 0,
      explanation: "Aquests són exactament els 7 punts enumerats a l'apartat 2.3 del manual."
    },
    {
      id: 'q26-14',
      difficulty: 'Difícil',
      question: "En un incendi de contenidors (§3.6 de MAN.INXX.000), quan és preferible utilitzar escuma de baixa o mitjana expansió?",
      options: [
        "Sempre que hi hagi vidre a l'interior.",
        "Quan hi hagi sospita de líquids inflamables al contenidor (olis, dissolvents, hidrocarburs).",
        "Exclusivament en contenidors de paper i cartró.",
        "Mai no s'utilitza escuma en contenidors."
      ],
      correctIndex: 1,
      explanation: "Segons §3.6, quan hi ha sospita de líquids inflamables al contenidor (olis, dissolvents, hidrocarburs), és preferible usar escuma de baixa o mitjana expansió."
    },
    {
      id: 'q26-15',
      difficulty: 'Mitjà',
      question: "Quina tècnica és la més efectiva en un incendi d'abocador segons l'apartat 4.4 de MAN.INXX.000, i quina alternativa es valora si l'extinció completa és inviable?",
      options: [
        "Remoció del material (eines manuals o maquinària pesada) mentre s'aplica aigua a alta pressió; alternativa: combustió controlada.",
        "Cobrir l'abocador amb aigua estancada sense remoure el material.",
        "No fer cap intervenció i deixar que s'estengui lliurement.",
        "Aplicar exclusivament pols ABC."
      ],
      correctIndex: 0,
      explanation: "Segons §4.4, la tècnica més efectiva és la remoció del material amb eines manuals (si poca acumulació) o maquinària pesada aplicant aigua a alta pressió; si l'extinció completa és inviable, valorar una combustió controlada."
    },
    {
      id: 'q26-16',
      difficulty: 'Fàcil',
      question: "Respecte a les maniobres d'extinció en contenidors (§3.6 de MAN.INXX.000), assenyala quina afirmació és CORRECTA:",
      options: [
        "Està terminantment prohibit abocar el contingut del contenidor a la via en qualsevol circumstància.",
        "Si no és possible rematar bé el foc, es pot considerar abocar el contingut a la via per dispersar-lo i facilitar la refrigeració completa.",
        "No cal remoure el contingut amb eines manuals un cop apagada la flama.",
        "Cal atacar sempre des de molt a prop amb raig tens i sense ERA."
      ],
      correctIndex: 1,
      explanation: "Segons §3.6, un cop controlat el foc és fonamental remoure amb eines manuals i, si no és possible rematar bé el foc, es pot considerar abocar el contingut a la via per dispersar-lo i facilitar la refrigeració completa."
    },
    {
      id: 'q26-17',
      difficulty: 'Mitjà',
      question: "Què indica l'apartat 2.5.1 de MAN.INXX.000 sobre el zonatge de seguretat en incendis de vehicles?",
      options: [
        "Mai no cal delimitar cap perímetre en incendis de vehicles.",
        "En la majoria d'intervencions n'hi ha prou amb una zona d'autoprotecció; en situacions complexes (túnels, zones urbanes denses, pesants amb càrregues especials) cal un AGO complet (calenta, tèbia i freda).",
        "Cal desplegar sempre un AGO complet fins i tot per a una motocicleta a camp obert.",
        "Cal situar-se sempre a sotavent per veure millor el foc."
      ],
      correctIndex: 1,
      explanation: "Literalment a §2.5.1: zona d'autoprotecció en la majoria de casos; AGO complet (zones calenta, tèbia i freda) en situacions complexes. Aproximació sempre que sigui possible a sobrevent."
    },
    {
      id: 'q26-18',
      difficulty: 'Mitjà',
      question: "En un incendi d'un vehicle elèctric o híbrid que involucra la bateria però NO afecta l'entorn (§2.7.2 de MAN.INXX.000), quina opció permet valorar el manual?",
      options: [
        "Obrir la bateria amb eines metàl·liques per treure les cel·les.",
        "Deixar cremar el vehicle, utilitzant aigua només per protegir exposicions properes.",
        "Abolir la monitorització posterior si s'apaga la flama.",
        "Ruixar amb gasolina per accelerar la combustió."
      ],
      correctIndex: 1,
      explanation: "Segons §2.7.2: 'Quan l'incendi involucra la bateria i no afecta l'entorn pot valorar-se deixar cremar el vehicle, utilitzant aigua només per protegir exposicions properes'."
    },
    {
      id: 'q26-19',
      difficulty: 'Fàcil',
      question: "Quins codis d'etiqueta de dièsel recull la taula de l'apartat 2.6 del manual MAN.INXX.000?",
      options: [
        "E5, E10 i E85.",
        "B7, B10 i XTL.",
        "LPG, CNG i LNG.",
        "Hybrid, EV i Plug-in."
      ],
      correctIndex: 1,
      explanation: "Segons la taula de §2.6, els indicadors de dièsel al manual són B7, B10 i XTL (a més de 'diesel' i boca de càrrega més ampla)."
    }
  ]
};
