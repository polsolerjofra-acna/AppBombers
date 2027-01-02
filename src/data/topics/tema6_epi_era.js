export const tema6EpiEra = {
  id: 'tema-20',
  number: 20,
  code: 'MAN.SEGU.000',
  title: "Equips de protecció individual d'intervenció en emergències",
  category: 'Manual Operatiu SGO — EPI, Normes EN i Càlcul ERA',
  estimatedMinutes: 50,
  importance: {
    title: "Radar d'Examen — Tema 20 (MAN.SEGU.000 V.1): EPI, Normes EN i Càlcul d'Autonomia ERA",
    frequency: 'Molt Alta (4-6 preguntes fixes entre normes EN, pressions ERA i problema de càlcul d’autonomia)',
    summary:
      "Manual cabdal que combina normativa de prevenció (Llei 31/1995, RD 773/1997 i Reglament UE 2016/425), totes les normes UNE-EN de les peces d'EPI, els vestits químics Tipus 1 a 6, el funcionament i CÀLCUL D'AUTONOMIA de l'ERA (amb pàgina pròpia de càlcul a la Pàg. 4) i la descontaminació de partícules cancerígenes. A les Pàg. 6 i 7 tens el Formulari i Resum Executiu complet.",
    hotTopics: [
      'Cap. 1-2.1: Llei 31/1995, RD 773/1997 i Categories d’EPI I (risc mínim), II (intermedi: protecció auditiva, vestit lleuger/forestal i guant forestal!) i III (risc greu/mortal/irreversible: ERA, vestit i guant pesants, > 100 °C o < -50 °C, arnesos, guants dielèctrics).',
      'Cap. 2.2-2.4: Normes EN 469 (estructural), EN ISO 15384 (forestal), EN 443 (casc estructural), EN 16471 (casc forestal), EN 16473 (casc rescat), EN 15090 (botes; pictogrames F, P, A), EN 659 (guants), i §2.4 Nivells d’EPI (lleuger, pesant, aquàtic i complements per 8 famílies de risc).',
      'Cap. 3.1-3.3: ERA a 300 bar → reductor de pressió → regulador de pressió (a demanda/pulmoautomàtic), avisos 170 ("Bip-bip" meitat temps) / 110 ("Bip-bip"+"Bip-bip" iniciar sortida) / 60 bar (so continu fins a 0 bar, reserva ~25%), i Home Mort (30" + 10" amb desactivació manual).',
      'Cap. 3.4 (CÀLCUL): Volum d’aire (6,8 L × 300 bar = 2.040 L), Reserva ~25% (510 L), Aire útil (1.530 L) i Autonomia a 50 L/min = 30,6 min.',
      'Cap. 4: Revisió diària (§4.1: 4 principis i 4 criteris) i Gestió de contaminants (§4.2: in situ amb indicadors sensorials i tècnics, a parc a zona bruta, i avançada/especialitzada amb 4 factors).'
    ],
    traps: [
      'Confondre la categoria del Vestit lleuger (forestal) i Guant forestal: són CATEGORIA II (§2.3.2–2.3.3), mentre que el Vestit pesant i el Guant pesant són CATEGORIA III!',
      'Confondre EN 443 (casc foc estructural), EN 16471 (casc foc forestal) i EN 16473 (casc rescat tècnic).',
      'En el càlcul d’autonomia operativa de treball d’un ERA, oblidar descomptar el ~25% de reserva de seguretat (només es calcula amb el 75% de l’aire total!).'
    ]
  },
  pages: [
    {
      pageNumber: 1,
      shortLabel: 'Pàg. 1 · Cap. 1-2.1 Marc i Cat.',
      title: '1–2.1. Marc Normatiu (Llei 31/1995 i RD 773/1997), Categories I-II-III i Pictogrames',
      subtitle: 'Jerarquia preventiva, classificació europea de riscos (Reglament UE 2016/425) i marcatge CE.',
      blocks: [
        {
          type: 'text',
          heading: '1. Marc Legal i Principi de Jerarquia Preventiva',
          paragraphs: [
            "La Llei 31/1995 de Prevenció de Riscos Laborals (LPRL) i el Reial Decret 773/1997 (sobre disposicions mínimes de seguretat i salut relatives a la utilització pels treballadors d'Equips de Protecció Individual) estableixen que l'EPI és sempre l'ÚLTIMA BARRERA de protecció, quan els riscos no s'han pogut eliminar en l'origen ni controlar mitjançant mesures de protecció col·lectiva.",
            "La comercialització i certificació dels EPI a la Unió Europea es regeix pel Reglament (UE) 2016/425, que exigeix el marcatge CE i classifica tots els EPI en 3 categories segons la gravetat del risc."
          ]
        },
        {
          type: 'table',
          title: '2.1. Les 3 Categories d’EPI segons el Reglament (UE) 2016/425',
          subtitle: 'Classificació oficial, marcatge CE i exemples del manual MAN.SEGU.000',
          headers: ['Categoria', 'Nivell de Risc que Protegeix', 'Marcatge CE i Certificació', 'Exemples a Bombers'],
          rows: [
            ['Categoria I', 'Riscos mínims (danys lleus o fàcilment reparables, efectes graduals).', 'Marcatge "CE" simple.', 'Guants de jardineria, calçat lleuger, guants rentavaixelles, folre polar, ulleres de sol.'],
            ['Categoria II', 'Riscos que no poden qualificar-se ni de mínims ni de mortals (danys de gravetat mitjana).', 'Marcatge "CE" (examen UE de tipus).', 'Protecció auditiva, calçat de seguretat, jaquetes d’alta visibilitat, VESTIT LLEUGER / FORESTAL (§2.3.2) i GUANT FORESTAL (§2.3.3)!'],
            ['Categoria III', 'Riscos greus per la salut o mortals (danys irreversibles).', 'Marcatge "CE + 4 dígits" (organisme notificat).', 'ERA, mascaretes autofiltrants, vestits químics, exposició a temperatures extremes (> 100 °C o < -50 °C): vestit pesant i guants pesants/criogènics, arnesos anticaigudes, guants dielèctrics.']
          ],
          footnote: 'Atenció al parany d’examen (§2.3.2–2.3.3): Vestit lleuger (forestal) i Guant forestal = Categoria II | Vestit pesant i Guant pesant = Categoria III!'
        },
        {
          type: 'text',
          heading: 'No confondre! Categoria I vs. II vs. III d’EPI (§2.1.1)',
          paragraphs: [
            "• Categoria I (risc mínim, danys lleus reversibles): guants de jardineria, calçat lleuger, folre polar, ulleres de sol.",
            "• Categoria II (gravetat mitjana, ni mínim ni mortal): protecció auditiva, calçat de seguretat, alta visibilitat, vestit lleuger (forestal) i guant d'incendis de vegetació.",
            "• Categoria III (risc greu, mortal o irreversible): ERA, mascaretes autofiltrants, vestits químics, temperatures extremes (> 100 °C o < -50 °C), vestit i guant pesants, arnesos anticaigudes i guants dielèctrics."
          ]
        }
      ]
    },
    {
      pageNumber: 2,
      shortLabel: 'Pàg. 2 · Cap. 2.2-2.4 Normes i Nivells',
      title: '2.2–2.4. Normes EN, Pictogrames de Botes i Nivells d’EPI al Cos de Bombers',
      subtitle: 'EN 469, EN ISO 15384, EN 443/16471/16473, EN 15090 (F, P, A), EN 659 i §2.4 Nivells i Complements.',
      blocks: [
        {
          type: 'table',
          title: '2.2–2.3. Taula Oficial de Normes UNE-EN dels EPI de Bombers (MAN.SEGU.000)',
          subtitle: 'Codis normatius i paràmetres literals del Capítol 2 de MAN.SEGU.000',
          headers: ['Peça d’EPI', 'Norma Oficial (MAN.SEGU.000)', 'Paràmetres i Detalls Clau'],
          rows: [
            ['Vestit estructural (EPI Pesant, Cat. III)', 'EN 469', 'Multicapa: capa exterior, barrera impermeable, barrera tèrmica i folre interior (§2.2.1; §2.3.2: conjunt 3 capes). Protecció contra flama, calor radiada, convectiva i per contacte, aigua i químics lleus.'],
            ['Vestit forestal (EPI Lleuger, Cat. II)', 'EN ISO 15384', 'Una sola capa ignífuga (Nomex o equivalent), lleugera i transpirable davant flama breu, brases i calor radiant moderada.'],
            ['Casc d’incendi estructural (pesant)', 'EN 443', 'Casc tancat i envoltant (cap, cara, coll i orelles), pantalla facial ampla, clatellera ignífuga i compatibilitat amb ERA.'],
            ['Casc d’incendi forestal (lleuger)', 'EN 16471', 'Casc lleuger i ventilat (poliamida reforçada amb fibra de vidre).'],
            ['Casc de rescat tècnic (lleuger)', 'EN 16473', 'Aplica al casc lleuger quan s’utilitza en rescats i assistències tècniques.'],
            ['Botes de bomber (§2.2.3 i §2.3.4)', 'EN 15090', 'Pictogrames externs: "F" (resistència al foc), "P" (plantilla anti-perforació), "A" (propietat antiestàtica). Cuir estructural vs. forestals/trekking.'],
            ['Guants de protecció (§2.2.3 i §2.3.3)', 'EN 659', 'Pesants (cuir, aramida/Kevlar, Cat. III; no rentar a màquina) vs. Incendis de vegetació (teixit ignífug, lleugers, Cat. II).']
          ],
          footnote: 'Truc per als 3 cascs: 443 = Estructural | 16471 = Forestal | 16473 = Rescat tècnic. Botes: F = Foc, P = anti-Perforació, A = Antiestàtica.'
        },
        {
          type: 'table',
          title: '2.4. Nivells d’EPI al Cos de Bombers i Complements per Risc (MAN.SEGU.000 p. 10–16)',
          subtitle: 'Els 3 nivells principals (§2.4.1–2.4.3) i les 8 famílies de risc dels complements (§2.4.4)',
          headers: ['Nivell / Família de Risc', 'Descripció i Ús Oficial al Cos de Bombers'],
          rows: [
            ['2.4.1. EPI lleuger', 'Incendis forestals, assistències tècniques i rescat en entorns urbans (mobilitat i rapidesa; riscos mecànics moderats, radiació solar, cops lleugers i exposicions tèrmiques puntuals).'],
            ['2.4.2. EPI pesant', 'Situacions d’alt risc tèrmic i exposició intensa, especialment incendis estructurals (urbans, industrials, espais confinats).'],
            ['2.4.3. EPI aquàtic', 'Actuacions en medi aquàtic (rius, llacs, embassaments, zones marítimes): protegeix contra ofegament, hipotèrmia i cops.'],
            ['2.4.4. Complements (8 famílies)', '1) Risc mecànic · 2) Risc tèrmic · 3) Risc químic · 4) Risc biològic · 5) Risc elèctric · 6) Risc mediambiental i meteorològic · 7) Risc per vies aèries · 8) Risc medi aquàtic.'],
            ['Permeabilitat química (§2.4.4)', 'En intervencions NRBQ, les etiquetes de permeabilitat dels vestits químics es determinen en base a 2 factors: 1) Estat d’agregació del producte (sòlid, líquid, gas) i 2) Forma en què s’aplica (esquitx, esprai, a pressió).']
          ],
          footnote: 'Memoritza els 2 factors de permeabilitat química NRBQ: estat d’agregació (sòlid/líquid/gas) i forma d’aplicació (esquitx/esprai/pressió).'
        }
      ]
    },
    {
      pageNumber: 3,
      shortLabel: 'Pàg. 3 · Cap. 3.1-3.3 ERA',
      title: '3.1–3.3. Equips de Protecció Respiratòria (ERA): Parts, Pressions i Alarmes',
      subtitle: 'Parts de l’ERA (300 bar, reductor, regulador de pressió/pulmoautomàtic), avisos 170/110/60 bar i Home Mort.',
      blocks: [
        {
          type: 'text',
          heading: '3.1–3.2. Parts Principals d’un ERA (MAN.SEGU.000 p. 17–20)',
          paragraphs: [
            "L'ús de l'Equip de Respiració Autònoma (ERA) és obligatori en incendis, fuites de productes químics, atmosferes explosives o espais confinats, per subministrar aire respirable de forma segura i constant.",
            "Les parts principals d'un ERA (§3.2) són: 1) Ampolla d'aire comprimit (composite per a ERA, habitualment 300 bar; metàl·liques per a altres usos concrets), 2) Reductor de pressió / Manoreductor (converteix alta pressió a baixa pressió de treball; inclou vàlvules de seguretat), 3) Manòmetre i indicador de pressió, 4) Regulador de pressió (també conegut com a pulmoautomàtic: subministra aire a demanda quan el bomber inspira, connectat directament a la màscara), 5) Màscara facial (segellament complet, visor panoràmic antientelament, pot incloure comunicacions integrades), 6) Arnès o suport dorsal i 7) Dispositiu de control electrònic / connexions i mànegues."
          ]
        },
        {
          type: 'table',
          title: '3.2–3.3. Avisos de Pressió (170 / 110 / 60 bar), Reserva i Home Mort (PASS)',
          subtitle: 'Valors literals del Capítol 3 de MAN.SEGU.000 (doc p. 19–20 / 26)',
          headers: ['Component / Alarma', 'Valor Numèric / Senyal Oficial (MAN.SEGU.000)', 'Funció i Significat Operatiu'],
          rows: [
            ['Alta Pressió (Ampolla)', 'Habitualment 300 bar (composite per a ERA)', 'Inclou vàlvula de sortida i manòmetre d’alta pressió.'],
            ['1r Avís de pressió', '170 bar — «Bip-bip»', 'Arribada a la meitat del temps de treball.'],
            ['2n Avís de pressió', '110 bar — «Bip-bip» + «Bip-bip»', 'Iniciar sortida de la zona calenta.'],
            ['Alarma de reserva d’aire', '60 bar — So continu fins als 0 bar', 'S’activa aproximadament al 25% de la capacitat (60 bar en ampolles de 300 bar). Senyal acústic i/o vibratori per abandonar la zona de risc.'],
            ['Alarma d’immobilitat («home mort»)', '30” sense moviment → alarma | +10” sense moviment → fixada', 'Un cop fixada passats els 10” següents, NOMÉS es pot desactivar manualment des dels botons del dispositiu de control electrònic!'],
            ['3.5. Caputxa de rescat', 'Connectada a l’ERA del bomber', 'Evacuació ràpida de víctimes en fum/manca d’O₂; en compartir el subministrament d’aire, el temps disponible es redueix (no pensada per a ús prolongat).']
          ],
          footnote: 'Memoritza literalment: 170 bar = "Bip-bip" (meitat temps) · 110 bar = "Bip-bip" + "Bip-bip" (iniciar sortida) · 60 bar = so continu fins a 0 bar (reserva ~25%). Home mort: 30" + 10" (desactivació manual!).'
        },
        {
          type: 'visualGuide',
          code: 'MAN.SEGU.000 · §3.2',
          title: 'Les 4 Parts Principals d’un Equip ERA',
          imageSrc: '/manual-figures/t20_parts_era.jpg',
          imageAlt: 'Parts d’un equip ERA: ampolla, reductor de pressió, manòmetre i regulador a demanda',
          sourceLabel: 'Imatge oficial: MAN.SEGU.000 v.1 (pàg. 19) — EPI i ERA',
          metrics: [
            { value: '300 bar', label: 'Ampolla d’aire comprimit' },
            { value: 'Reductor', label: 'Alta → mitja pressió + xiulet' },
            { value: 'Regulador', label: 'A demanda a la màscara' }
          ],
          example: 'El reductor baixa la pressió de 300 bar de l’ampolla a mitja pressió de treball; el regulador subministra aire a demanda quan el bomber inspira.',
          keyPoint: 'El manòmetre permet controlar l’autonomia i la reserva del 25% — la vàlvula a demanda manté pressió positiva dins la màscara!'
        }
      ]
    },
    {
      pageNumber: 4,
      shortLabel: 'Pàg. 4 · Cap. 3.4 🧮 Càlcul ERA',
      title: '3.4. Càlcul de Consums, Reserva del 25% i Autonomia Operativa de l’ERA',
      subtitle: 'Fórmules d’examen per calcular el volum d’aire total, la reserva de seguretat i els minuts de treball.',
      blocks: [
        {
          type: 'text',
          heading: '3.4. Teorema de Boyle Aplicat al Càlcul d’Autonomia d’un ERA',
          paragraphs: [
            "Aplicant la Llei de Boyle-Mariotte (P₁ · V₁ = P₂ · V₂), el volum total d'aire disponible a pressió atmosfèrica (1 bar) contingut en una ampolla és el producte de la seva capacitat hidràulica en litres (V) per la pressió manomètrica de càrrega en bar (P).",
            "Segons el manual MAN.SEGU.000 (secció 3.4), en l'operativa de bombers es reserva sempre un 25% DE L'AIRE TOTAL com a marge de seguretat i retirada (equivalent als últims 75 bar d'una ampolla de 300 bar). Per tant, el Temps de Treball Operatiu (Autonomia Útil) es calcula utilitzant només el 75% de l'aire total!"
          ]
        },
        {
          type: 'mnemonic',
          variant: 'formula',
          title: 'Càlcul Oficial d’Autonomia Total vs. Autonomia Operativa (Reserva 25%)',
          formula: 'V_total = V_amp · P   |   V_útil = 0,75 · (V_amp · P)   |   t_operatiu = V_útil / C',
          variables: [
            { symbol: 'V_amp', meaning: 'Volum geomètric de l’ampolla (típicament 6,8 L de composite o 6 L d’acer)' },
            { symbol: 'P', meaning: 'Pressió de l’ampolla en bar (plena = 300 bar)' },
            { symbol: 'V_total', meaning: 'Litres totals d’aire a 1 bar: 6,8 L × 300 bar = 2.040 litres (en ampolla 6 L = 1.800 L)' },
            { symbol: 'Reserva 25%', meaning: '0,25 × 2.040 L = 510 litres reservats per a la sortida/emergència (equival a 75 bar)' },
            { symbol: 'V_útil (75%)', meaning: '0,75 × 2.040 L = 1.530 litres disponibles per treballar fins a l’avís de retirada' },
            { symbol: 'C', meaning: 'Consum d’aire del bomber en L/min (estàndard d’intervenció = 50 L/min)' }
          ],
          trick:
            'Memoritza les 4 xifres de l’ampolla reglamentària de 6,8 L a 300 bar amb consum d’intervenció de 50 L/min (exemple del PDF pàg. 22, doc p. 21/26):\n• Aire Total = 2.040 L (Autonomia teòrica total fins a 0 bar = 2.040 / 50 = 40,8 min)\n• Reserva ~25% = 510 L (10,2 min de reserva; 60 bar d’alarma en ampolles de 300 bar)\n• Aire Útil (75%) = 1.530 L\n• AUTONOMIA OPERATIVA DE TREBALL = 1.530 / 50 = 30,6 minuts (≈ 30 minuts)!',
          example:
            'Problema resolt pas a pas (MAN.SEGU.000 PDF pàg. 22, doc p. 21/26):\nTenim una ampolla de 6,8 L carregada a 300 bar i un bomber amb un consum mitjà d’intervenció de 50 L/min. Quina és l’autonomia operativa de treball deixant el 25% de reserva?\n1) Volum total = 6,8 L × 300 bar = 2.040 L.\n2) Reserva (25%) = 2.040 × 0,25 = 510 L.\n3) Volum útil de treball (75%) = 2.040 - 510 = 1.530 L.\n4) Temps operatiu = 1.530 L / 50 L/min = 30,6 minuts.'
        },
        {
          type: 'table',
          title: '3.4. Taula Oficial de Consum Respiratori Humà segons el Nivell d’Esforç',
          subtitle: 'Valors de referència (L/min) del manual MAN.SEGU.000 i autonomia resultant (ampolla 6,8 L a 300 bar)',
          headers: ['Activitat / Nivell d’Esforç Físic', 'Consum d’Aire (C)', 'Autonomia Total (2.040 L)', 'Autonomia Operativa 75% (1.530 L)'],
          rows: [
            ['1. Repòs absolut / Estirat', '10 L/min', '204 min', '153 min'],
            ['2. Marxa suau / Esforç lleuger', '20 L/min', '102 min', '76,5 min'],
            ['3. Treball moderat', '30 a 40 L/min', '51 – 68 min', '38,2 – 51 min'],
            ['4. Esforç mitjà-alt d’intervenció (Càlcul Estàndard SGO)', '50 L/min', '40,8 min', '30,6 min (valor oficial del manual!)'],
            ['5. Esforç extrem / Pànic / Pujar escales carregat', '80 a 100 L/min', '20,4 – 25,5 min', '15,3 – 19,1 min']
          ],
          footnote: 'Atenció: En esforç extrem o estrès (100 L/min), una ampolla de 300 bar arriba a la reserva en només 15 minuts!'
        }
      ]
    },
    {
      pageNumber: 5,
      shortLabel: 'Pàg. 5 · Cap. 4 Contaminants',
      title: '4. Revisió Diària (§4.1) i Gestió de Contaminants (§4.2)',
      subtitle: 'Els 4 principis i 4 criteris de revisió diària, i les 3 etapes de gestió de contaminants (in situ, a parc, avançada).',
      blocks: [
        {
          type: 'text',
          heading: '4.1. Revisió i Manteniment Diari (4 Principis i 4 Criteris)',
          paragraphs: [
            "• §4.1.1 Principis bàsics de la revisió diària (4): 1) Regularitat i disciplina, 2) Rigor i detall, 3) Responsabilitat compartida (supervisió del cap de torn; cada bomber és responsable del seu equip) i 4) Traçabilitat i registre.",
            "• §4.1.2 Criteris generals de manteniment (4): 1) Neteja i higiene (nets i secs), 2) Inspecció visual (desgasts, trencaments, cremades o deformacions), 3) Proves funcionals (ERA, detectors, emissores, llanternes) i 4) Emmagatzematge adequat (temperatura, ventilació, protecció contra sol, humitat o químics)."
          ]
        },
        {
          type: 'table',
          title: '4.2. Gestió dels Contaminants als EPI (MAN.SEGU.000 doc p. 24–26)',
          subtitle: 'Els contaminants invisibles poden mantenir-se actius dies o setmanes (risc respiratori i de càncer)',
          headers: ['Etapa (Secció)', 'On i Com es Gestiona?', 'Criteris i Factors Clau del Manual'],
          rows: [
            ['4.2.2. Gestió IN SITU', 'En acabar la intervenció o pràctica, al mateix lloc.', 'Inspecció bàsica (i assistida si cal) per determinar el tipus de gestió segons 2 tipus d’indicadors: INDICADORS SENSORIALS (estat aparent) i INDICADORS TÈCNICS (perfil toxicològic i escenari d’exposició). Si requereix gestió a parc o avançada: encapsular i transportar com més separat millor i de manera segura.'],
            ['4.2.3. Gestió A PARC', 'En un lloc adequat de la zona bruta del parc o instal·lacions amb mitjans adequats.', 'Per als equips que no s’han pogut gestionar in situ o quan la gestió in situ no ha estat suficient, sempre que els indicadors sensorials o tècnics no determinin el contrari.'],
            ['4.2.4. Gestió AVANÇADA o ESPECIALITZADA (fora de parc)', 'Quan cal maquinària o coneixements/habilitats específiques (ex. màscares molt contaminades, jaqueta i sobrepantalons estructurals).', 'Motivada per qualsevol dels 4 factors: 1) L’estat de l’equip segons la inspecció; 2) La manca de mitjans necessaris; 3) Les instruccions del fabricant; 4) Els riscos derivats de la manipulació durant les accions de manteniment requerides.']
          ],
          footnote: 'Cada bomber és responsable de trencar la cadena de transmissió dels contaminants, evitar manipular l’EPI brut sense guants i respectar les zones netes i brutes del parc.'
        }
      ]
    },
    {
      pageNumber: 6,
      isSummary: true,
      isFormulaSheet: true,
      shortLabel: 'Pàg. 6 · 🧮 Formulari i Resum 1/2',
      title: 'Resum Final (1/2) i Formulari de Càlcul d’ERA (MAN.SEGU.000)',
      subtitle: 'Totes les fórmules de consum respiratori, pressions d’ERA i taula numèrica del Tema 20.',
      blocks: [
        {
          type: 'table',
          title: 'Formulari Oficial de Càlcul d’Autonomia d’ERA i Pressions Reglamentàries',
          subtitle: 'Equacions i valors fixos per resoldre tots els problemes del Capítol 3 de MAN.SEGU.000',
          headers: ['Fórmula / Paràmetre', 'Expressió Matemàtica / Valor', 'Aplicació a l’Ampolla Estàndard (6,8 L a 300 bar)'],
          rows: [
            ['1. Volum Total d’Aire (Boyle)', 'V_total (L) = V_ampolla (L) × P (bar)', '6,8 L × 300 bar = 2.040 litres d’aire (en 6 L = 1.800 L)'],
            ['2. Reserva de Seguretat (25%)', 'V_reserva = 0,25 × V_total   (P_res = 0,25 × P)', '0,25 × 2.040 L = 510 litres (equival als últims 75 bar)'],
            ['3. Volum Útil de Treball (75%)', 'V_útil = 0,75 × V_total = V_total - V_reserva', '0,75 × 2.040 L = 1.530 litres útils (consumeix 225 bar)'],
            ['4. Autonomia Total (fins a 0 bar)', 't_total (min) = V_total / Consum (L/min)', 'A C = 50 L/min ⇒ 2.040 / 50 = 40,8 minuts totals'],
            ['5. Autonomia Operativa (75%)', 't_operatiu (min) = (0,75 × V_amp × P) / Consum', 'A C = 50 L/min ⇒ 1.530 / 50 = 30,6 minuts de treball!'],
            ['6. Etapes / Components de l’ERA (§3.2)', 'Ampolla (300 bar) → Reductor de pressió → Regulador de pressió (pulmoautomàtic)', 'El regulador subministra aire a demanda quan el bomber inspira'],
            ['7. Avisos de Pressió i Reserva (§3.2)', '170 bar ("Bip-bip") · 110 bar ("Bip-bip"+"Bip-bip") · 60 bar (so continu fins a 0 bar)', '170 = meitat temps · 110 = iniciar sortida · 60 = reserva (~25%)'],
            ['8. Temps de l’Home Mort (PASS, §3.2)', '30” sense moviment → alarma | +10” → fixada', 'Un cop fixada, només desactivació manual des dels botons del dispositiu']
          ],
          footnote: 'Pàgina 1 de 2 del Resum i Formulari Final del Tema 20 (MAN.SEGU.000).'
        }
      ]
    },
    {
      pageNumber: 7,
      isSummary: true,
      shortLabel: 'Pàg. 7 · 📌 Resum 2/2 (Normes EN)',
      title: 'Resum Final (2/2): Síntesi de Normes UNE-EN, Tipus de Vestits i Paranys d’Examen',
      subtitle: 'Taula ultra-compacta de totes les normes UNE-EN i classificacions d’EPI del Tema 20.',
      blocks: [
        {
          type: 'table',
          title: 'Xifres i Normes UNE-EN Imprescindibles d’Examen — Tema 20 (EPI)',
          subtitle: 'Relació directa Norma ↔ Peça ↔ Detall que pregunta el tribunal',
          headers: ['Norma / Classificació', 'Peça d’EPI o Sistema', 'Dada Clau que Cal Recordar'],
          rows: [
            ['Llei 31/1995 i RD 773/1997', 'Marc legal d’ús dels EPI', 'Reglament (UE) 2016/425 per a comercialització i Categories I, II i III'],
            ['Categoria II (§2.1.1 i §2.3)', 'Riscos ni mínims ni mortals', 'Audició, calçat seguretat, alta visibilitat, vestit lleuger (forestal) i guant forestal'],
            ['Categoria III (§2.1.1 i §2.3)', 'Riscos greus, mortals o irreversibles', 'ERA, autofiltrants, vestits químics, >100 °C o <-50 °C, vestit/guant pesants, arnesos, dielèctrics'],
            ['EN 469 (§2.2.1)', 'Vestit estructural (incendis urbans/industrials)', 'Multicapa: capa exterior, barrera impermeable, barrera tèrmica i folre interior'],
            ['EN ISO 15384 (§2.2.2)', 'Roba d’incendi forestal (EPI Lleuger)', 'Monocapa ignífuga transpirable (Nomex o equiv.)'],
            ['EN 443 (§2.2.3)', 'Casc d’incendi estructural (pesant)', 'Tancat i envoltant, pantalla facial ampla, clatellera ignífuga, compatible ERA'],
            ['EN 16471 i EN 16473 (§2.2.3)', 'Casc forestal (16471) i Casc rescat tècnic (16473)', 'Casc lleuger i ventilat'],
            ['EN 15090 (§2.2.3 i §2.3.4)', 'Botes de bomber', 'Pictogrames: F (foc), P (anti-perforació), A (antiestàtica)'],
            ['EN 659 (§2.2.3 i §2.3.3)', 'Guants de protecció per a bombers', 'Pesants Cat. III (no rentar a màquina) vs. vegetació Cat. II'],
            ['§2.4 Nivells d’EPI i Complements', 'EPI lleuger · EPI pesant · EPI aquàtic + complements (8 famílies risc)', 'Permeabilitat química: 1) estat d’agregació i 2) forma d’aplicació']
          ],
          footnote: 'Pàgina 2 de 2 del Resum Executiu del Tema 20 (MAN.SEGU.000).'
        },
        {
          type: 'table',
          title: 'Casos Pràctics i Supòsits Reals en Servei',
          subtitle: 'Aplicació operativa del manual MAN.SEGU.000 en gestió d’ERA i protecció personal',
          headers: ['Supòsit Real en Servei', 'Protocol / Norma Aplicada', 'Resolució Operativa i Punt Clau'],
          rows: [
            ['1. Alarma de reserva a 60 bar dins d’un pis sense visibilitat', '170 bar ("Bip-bip") → 110 bar ("Bip-bip"+"Bip-bip") → 60 bar (so continu fins a 0 bar)', 'Reserva ~25% de la capacitat (60 bar en ampolles de 300 bar). Cal iniciar la sortida a 110 bar i abandonar la zona de risc abans d’esgotar l’aire.'],
            ['2. Bomber immòbil en edifici ple de fum', 'Alarma d’immobilitat ("home mort"): 30” + 10” fixada', 'Si no detecta moviment en 30” s’activa l’alarma; passats els 10” següents queda fixada i només es desactiva manualment des dels botons del dispositiu.'],
            ['3. Final d’incendi estructural amb contaminants invisibles', 'Gestió in situ (§4.2.2) → A parc (§4.2.3) → Avançada/especialitzada (§4.2.4)', 'Inspecció bàsica amb indicadors sensorials i tècnics; encapsular i transportar separat; a parc a zona bruta; avançada si concorre algun dels 4 factors de §4.2.4.']
          ],
          footnote: 'Recorda: mai treballar sol amb ERA i respectar sempre el marge de reserva del 25%.'
        }
      ]
    }
  ],
  quiz: [
    {
      id: 'q20-1',
      difficulty: 'Fàcil',
      question: "Segons l'apartat 2.2.1 de MAN.SEGU.000, quina norma regula el vestuari de protecció per a incendis estructurals (urbans i industrials) i quines capes defineix?",
      options: [
        'EN ISO 15384 (una sola capa de teixit ignífug lleuger)',
        'EN 469 (estructura multicapa: capa exterior, barrera impermeable, barrera tèrmica i folre interior)',
        'EN 443 (protecció de cap i clatellera ignífuga)',
        'EN 15090 (calçat de protecció)'
      ],
      correctIndex: 1,
      explanation: 'Segons §2.2.1 de MAN.SEGU.000, la norma EN 469 regula el vestuari de protecció per a l’extinció d’incendis estructurals (urbans i industrials), amb estructura multicapa (capa exterior, barrera impermeable, barrera tèrmica i folre interior).'
    },
    {
      id: 'q20-2',
      difficulty: 'Mitjà',
      question: "Un bomber entra a un incendi amb una ampolla d'ERA de 6,8 litres carregada a 300 bar. Si el seu consum mitjà és de 50 L/min i es respecta el 25% de reserva de seguretat del manual MAN.SEGU.000, quina és la seva autonomia operativa de treball?",
      options: [
        '40,8 minuts',
        '30,6 minuts',
        '25,0 minuts',
        '15,3 minuts'
      ],
      correctIndex: 1,
      explanation: 'Volum total = 6,8 × 300 = 2.040 L. Descomptant el 25% de reserva (510 L), queden 1.530 L útils. A 50 L/min: 1.530 / 50 = 30,6 minuts.'
    },
    {
      id: 'q20-3',
      difficulty: 'Mitjà',
      question: "Segons l'apartat 3.2 de MAN.SEGU.000 (doc p. 19–20/26), quins avisos acústics i significats operatius corresponen a les pressions de 170, 110 i 60 bar en un ERA?",
      options: [
        '170 bar: so continu | 110 bar: «Bip-bip» | 60 bar: sense alarma sonora',
        '170 bar: «Bip-bip» (meitat del temps de treball) | 110 bar: «Bip-bip» + «Bip-bip» (iniciar sortida de la zona calenta) | 60 bar: so continu fins als 0 bar (alarma de reserva ~25%)',
        '250 bar: «Bip-bip» | 150 bar: so continu | 75 bar: apagada automàtica',
        '180 bar: «Bip-bip» | 90 bar: «Bip-bip» + «Bip-bip» | 30 bar: so continu'
      ],
      correctIndex: 1,
      explanation: "Segons §3.2 (doc p. 19/26): 170 bar = «Bip-bip» (arribada a la meitat del temps de treball); 110 bar = «Bip-bip» + «Bip-bip» (iniciar sortida de la zona calenta); 60 bar = so continu fins als 0 bar (alarma de reserva d'aire, ~25% capacitat en ampolles de 300 bar)."
    },
    {
      id: 'q20-4',
      difficulty: 'Difícil',
      question: "Quina diferència hi ha entre les normes UNE-EN 443, UNE-EN 16471 i UNE-EN 16473 relatives als cascs de bomber?",
      options: [
        'Totes tres regulen el mateix tipus de casc estructural segons l’any de fabricació i el material.',
        'EN 443 és el casc estructural, EN 16471 és el casc d’incendi forestal i EN 16473 és el casc de rescat tècnic.',
        'EN 443 és el casc d’incendi forestal, EN 16471 és el casc estructural i EN 16473 és el de risc químic.',
        'EN 443 regula el casc de rescat en alçada, EN 16471 les botes forestals i EN 16473 els guants tècnics.'
      ],
      correctIndex: 1,
      explanation: 'EN 443 = casc estructural; EN 16471 = casc forestal; EN 16473 = casc de rescat tècnic.'
    },
    {
      id: 'q20-5',
      difficulty: 'Fàcil',
      question: "Segons el protocol de gestió de contaminants del capítol 4 de MAN.SEGU.000, on s'han de transportar els EPI bruts de sutge un cop finalitzada l'extinció d'un incendi estructural?",
      options: [
        'Posats a sobre del bomber dins la cabina del vehicle per facilitar el retorn ràpid al parc en cas d’activació.',
        'Penjats als seients posteriors de la cabina amb les finestres obertes per ventilar les partícules volàtils.',
        'Dins de bosses estanques tancades, guardades en un cofre o maleter exterior del vehicle (mai dins la cabina).',
        'Es deixen al lloc del sinistre degudament senyalitzats perquè els reculli una empresa de gestió de residus.'
      ],
      correctIndex: 2,
      explanation: "Després de la neteja in situ, els EPI contaminats s'introdueixen en bosses tancades i es transporten als cofres exteriors del vehicle per evitar contaminar la cabina."
    },
    {
      id: 'q20-6',
      difficulty: 'Mitjà',
      question: "Segons l'apartat 2.1.1 de MAN.SEGU.000, quins límits de temperatura extrema determinen que un EPI sigui de Categoria III?",
      options: [
        "Superiors a 50 °C o inferiors a 0 °C.",
        "Superiors a 75 °C o inferiors a -20 °C.",
        "Superiors a 100 °C o inferiors a -50 °C.",
        "Superiors a 200 °C o inferiors a -10 °C."
      ],
      correctIndex: 2,
      explanation: "Segons §2.1.1 (p. 4/26), la Categoria III inclou l'exposició a temperatures extremes superiors a 100 °C o inferiors a -50 °C (ex. jaquetó i sobrepantalons d'intervenció, guants de protecció criogènica)."
    },
    {
      id: 'q20-7',
      difficulty: 'Fàcil',
      question: "Segons l'apartat 2.3.4 de MAN.SEGU.000, què indiquen respectivament els pictogrames externs 'F', 'P' i 'A' en les botes d'intervenció (cuir, EN 15090)?",
      options: [
        "F = resistència al foc | P = plantilla anti-perforació | A = propietat antiestàtica.",
        "F = fred extrem | P = protecció química | A = aïllament acústic.",
        "F = flotabilitat | P = puntera plàstica | A = alta visibilitat.",
        "F = fibra de vidre | P = permeabilitat a gasos | A = amortiment."
      ],
      correctIndex: 0,
      explanation: "Segons §2.3.4 (doc p. 9/26): 'F' = resistència al foc, 'P' = plantilla anti-perforació i 'A' = propietat antiestàtica."
    },
    {
      id: 'q20-8',
      difficulty: 'Mitjà',
      question: "Segons l'apartat 2.4.4 de MAN.SEGU.000, en base a quins DOS factors s'estableix la permeabilitat dels vestits de protecció química en intervencions NRBQ?",
      options: [
        "La marca del fabricant i l'any de fabricació.",
        "El pes del vestit i la talla del bomber.",
        "El color del teixit i la temperatura exterior.",
        "1) Estat d'agregació del producte (sòlid, líquid, gas) i 2) Forma en què s'aplica el producte (esquitx, esprai, a pressió)."
      ],
      correctIndex: 3,
      explanation: "Segons §2.4.4 (doc p. 13/26), la permeabilitat química s'estableix en base a: 1) estat d'agregació del producte (sòlid, líquid, gas) i 2) forma en què s'aplica (esquitx, esprai, a pressió)."
    },
    {
      id: 'q20-9',
      difficulty: 'Mitjà',
      question: "Quina funció compleixen respectivament el Reductor de pressió (manoreductor) i el Regulador de pressió (pulmoautomàtic) en un ERA segons l'apartat 3.2 de MAN.SEGU.000?",
      options: [
        "El reductor converteix l'alta pressió de l'ampolla (300 bar) en una baixa pressió de treball segura (incloent vàlvules de seguretat); el regulador de pressió subministra aire a demanda quan el bomber inspira i va connectat directament a la màscara.",
        "El reductor filtra partícules sòlides del fum i el regulador augmenta la pressió fins a 600 bar.",
        "Tots dos elements fan exactament la mateixa funció i no porten vàlvules de seguretat.",
        "El regulador redueix el soroll de l'alarma d'immobilitat i el reductor subjecta l'ampolla a l'esquena."
      ],
      correctIndex: 0,
      explanation: "Segons §3.2 (doc p. 18/26): el reductor de pressió transforma l'alta pressió de l'ampolla en una pressió de treball segura (amb vàlvules de seguretat), i el regulador de pressió (pulmoautomàtic) subministra aire a demanda quan el bomber inspira, connectat directament a la màscara."
    },
    {
      id: 'q20-10',
      difficulty: 'Mitjà',
      question: "Un bomber treballa amb una ampolla d'acer de 6 litres carregada a 300 bar i té un consum de treball moderat de 30 L/min. Quina serà la seva autonomia operativa de treball si s'aplica el 25% de reserva de seguretat del manual MAN.SEGU.000?",
      options: [
        "60 minuts",
        "30,6 minuts",
        "45 minuts",
        "15 minuts"
      ],
      correctIndex: 2,
      explanation: "Volum total = 6 L × 300 bar = 1.800 L. Descomptant el 25% de reserva (450 L), l'aire útil (75%) és de 1.350 L. Dividit pel consum de 30 L/min: 1.350 / 30 = 45 minuts d'autonomia operativa."
    },
    {
      id: 'q20-11',
      difficulty: 'Difícil',
      question: "Segons l'apartat 3.2 de MAN.SEGU.000, com funciona l'alarma d'immobilitat ('home mort') i com es desactiva un cop ha quedat fixada?",
      options: [
        "S'activa als 60” sense moviment i es desactiva sola en qualsevol moment encara que no es toqui el dispositiu.",
        "S'activa als 10” i es desactiva prement el manòmetre.",
        "S'activa als 45” i només la pot desactivar la Sala de Control remotament.",
        "S'activa quan no detecta moviment durant 30”; si en els 10” següents tampoc detecta moviment, queda fixada i només es pot desactivar manualment des dels botons del dispositiu de control electrònic."
      ],
      correctIndex: 3,
      explanation: "Segons §3.2 (doc p. 20/26): s'activa després de 30” d'immobilitat; si passen 10” més sense moviment, l'alarma queda fixada i només es pot desactivar manualment des dels botons del dispositiu de control electrònic."
    },
    {
      id: 'q20-12',
      difficulty: 'Mitjà',
      question: "Quina afirmació sobre l'alarma de reserva d'aire de l'ERA i l'ús de la caputxa de rescat (§3.5) és correcta segons MAN.SEGU.000?",
      options: [
        "La reserva s'activa al 50% de la capacitat; la caputxa de rescat no altera el temps disponible.",
        "L'alarma de baixa pressió (reserva) s'activa aproximadament al 25% de la capacitat (60 bar en ampolles de 300 bar); la caputxa de rescat comparteix aire amb la víctima i redueix el temps disponible per a l'evacuació.",
        "La reserva s'activa a 170 bar; la caputxa de rescat funciona per a ús operatiu prolongat sense control d'autonomia.",
        "La reserva s'activa a 15 bar; la caputxa de rescat incorpora una ampolla independent de 300 bar."
      ],
      correctIndex: 1,
      explanation: "Segons §3.2 i §3.5: la reserva s'activa ~25% (60 bar en ampolles de 300 bar) i la caputxa de rescat comparteix aire de l'ERA del bomber, reduint el temps disponible per a l'evacuació (no està pensada per a ús prolongat)."
    },
    {
      id: 'q20-13',
      difficulty: 'Mitjà',
      question: "Segons l'apartat 4.1.1 i 4.1.2 de MAN.SEGU.000, quins són els 4 principis bàsics de la revisió diària i els 4 criteris generals de manteniment dels EPI?",
      options: [
        "Principis: improvisació, rapidesa, delegació i confidencialitat | Criteris: pintura, assecat al sol, greixatge i substitució anual.",
        "Principis: regularitat i disciplina, rigor i detall, responsabilitat compartida, traçabilitat i registre | Criteris: neteja i higiene, inspecció visual, proves funcionals i emmagatzematge adequat.",
        "Només regularitat mensual i inspecció visual sense registre ni proves funcionals.",
        "Només emmagatzematge exterior exposat al sol per desinfectar els teixits."
      ],
      correctIndex: 1,
      explanation: "Segons §4.1.1–4.1.2 (doc p. 23–24/26): 4 principis (regularitat i disciplina, rigor i detall, responsabilitat compartida, traçabilitat i registre) i 4 criteris generals (neteja i higiene, inspecció visual, proves funcionals, emmagatzematge adequat)."
    },
    {
      id: 'q20-14',
      difficulty: 'Mitjà',
      question: "Segons els apartats 2.1.1, 2.3.2 i 2.3.3 de MAN.SEGU.000, quina afirmació sobre les categories d'EPI és INCORRECTA?",
      options: [
        "La protecció auditiva, el calçat de seguretat i les jaquetes d'alta visibilitat són Categoria II.",
        "El vestit d'intervenció pesant i el guant d'intervenció pesant són Categoria III.",
        "El vestit d'intervenció lleuger (forestal) i el guant d'intervenció en incendis de vegetació són Categoria II.",
        "El vestit lleuger (forestal) i el guant forestal pertanyen a la Categoria III igual que l'ERA."
      ],
      correctIndex: 3,
      explanation: "Afirmació incorrecta: segons §2.3.2 i §2.3.3 de MAN.SEGU.000, el vestit d'intervenció lleuger (forestal) i el guant d'intervenció en incendis de vegetació són CATEGORIA II, mentre que el vestit pesant, el guant pesant i l'ERA són CATEGORIA III!"
    },
    {
      id: 'q20-15',
      difficulty: 'Difícil',
      question: "Un bomber treballa amb una ampolla de 6,8 L a 300 bar i en un moment d'estrès extrem i pujada d'escales carregat assoleix un consum de 100 L/min. Quina és la seva autonomia operativa de treball aplicant la reserva de seguretat del 25%?",
      options: [
        "30,6 minuts.",
        "20,4 minuts.",
        "15,3 minuts.",
        "10,2 minuts."
      ],
      correctIndex: 2,
      explanation: "Volum total = 6,8 × 300 = 2.040 L. Volum útil (75%) = 1.530 L. A un consum extrem de 100 L/min: 1.530 / 100 = 15,3 minuts fins al marge de reserva del 25%."
    },
    {
      id: 'q20-16',
      difficulty: 'Mitjà',
      question: "Segons l'apartat 2.4 de MAN.SEGU.000, quins són els 3 nivells principals d'EPI al Cos de Bombers de la Generalitat?",
      options: [
        "EPI lleuger, EPI pesant i EPI aquàtic.",
        "EPI urbà, EPI industrial i EPI aeri.",
        "EPI bàsic, EPI intermedi i EPI nuclear.",
        "Tipus 1, Tipus 3 i Tipus 6."
      ],
      correctIndex: 0,
      explanation: "Segons §2.4.1–2.4.3 de MAN.SEGU.000, els tres nivells principals d'EPI al Cos de Bombers són: EPI lleuger, EPI pesant i EPI aquàtic (que es complementen segons les 8 famílies de risc de §2.4.4)."
    },
    {
      id: 'q20-17',
      difficulty: 'Mitjà',
      question: "Quines normes corresponen respectivament al vestuari per a incendis forestals, als guants de protecció per a bombers i al calçat de protecció per a bombers segons §2.2.2–2.2.3 de MAN.SEGU.000?",
      options: [
        "Vestuari forestal: EN 469 | Guants: EN 15090 | Calçat: EN 443.",
        "Vestuari forestal: EN ISO 15384 | Guants: EN 659 | Calçat: EN 15090.",
        "Vestuari forestal: EN 16471 | Guants: EN 16473 | Calçat: EN 659.",
        "Vestuari forestal: EN 15090 | Guants: EN ISO 15384 | Calçat: EN 469."
      ],
      correctIndex: 1,
      explanation: "Segons §2.2.2–2.2.3 de MAN.SEGU.000: vestuari per a incendis forestals = EN ISO 15384; guants de protecció per a bombers = EN 659; calçat de protecció per a bombers = EN 15090."
    },
    {
      id: 'q20-18',
      difficulty: 'Mitjà',
      question: "Segons els apartats 4.2.2 i 4.2.4 de MAN.SEGU.000, quins dos tipus d'indicadors determinen la gestió in situ, i quins 4 factors poden motivar una gestió avançada o especialitzada?",
      options: [
        "Indicadors meteorològics i econòmics | Factors: color, pes, marca i edat.",
        "Només indicadors visuals aparents | Factors: únicament la decisió del fabricant.",
        "Indicadors sensorials (estat aparent) i indicadors tècnics (perfil toxicològic i escenari d'exposició) | Factors: estat de l'equip, manca de mitjans necessaris, instruccions del fabricant i riscos derivats de la manipulació durant el manteniment.",
        "Indicadors de pressió i de bateria | Factors: distància al parc, hora del dia, torn i clima."
      ],
      correctIndex: 2,
      explanation: "Segons §4.2.2, la gestió es determina per indicadors sensorials i indicadors tècnics. Segons §4.2.4, la gestió avançada o especialitzada pot estar motivada per: 1) estat de l'equip, 2) manca de mitjans necessaris, 3) instruccions del fabricant i 4) riscos derivats de la manipulació durant el manteniment requerit."
    }
  ]
};
