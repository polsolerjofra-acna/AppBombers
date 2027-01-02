export const tema4Comunicacions = {
  id: 'tema-17',
  number: 17,
  code: 'MAN.COMU.000',
  title: 'Comunicacions per ràdio',
  category: 'Manual Operatiu SGO — Comunicacions i Xarxa RESCAT',
  estimatedMinutes: 45,
  importance: {
    title: "Radar d'Examen — Tema 17 (MAN.COMU.000 v.1): Comunicacions per Ràdio",
    frequency: 'Molt Alta (4-5 preguntes per examen sobre RESCAT, canals, PTT i codis ZULU)',
    summary:
      "Manual de 5 capítols + 2 Annexos oficials: 1. Introducció (SIG i apagada tecnològica abril 2025), 2. Fonaments (elements bàsics) i PTT, 3. Estructura de missatges, regla dels 30 s i escala 1-5 (Intel·ligible), 4. Organització de canals en intervencions habituals i gran emergència, 5. Xarxa RESCAT (TETRA: Mode Xarxa, Mode Directe, tecla 0 durant 2 s, SDS 120 car., Pont Ràdio i Mode Repetidor) i Annexos (Marcadors i Codis ZULU). Inclou 4 pàgines d'estudi + 2 pàgines finals de Resum Executiu.",
    hotTopics: [
      'Cap. 1-2: Apagada tecnològica de l’abril de 2025 (resiliència de la ràdio), §2.1 elements bàsics de la comunicació, PTT (2-3 cm de la boca i esperar 1-2 s abans de parlar) i regla jeràrquica (+1 / -1 nivell).',
      'Cap. 3: Ordre d’inici de trucada ("RECEPTOR de EMISSOR"), regla dels 30 segons (esperar 30 s si no hi ha resposta immediata abans de repetir) i escala 1 a 5 (Inintel·ligible → Perfectament intel·ligible).',
      'Cap. 4: Intervencions habituals (§4.2: canal de treball d’agrupació, mode directe, grups especials) vs. Gran emergència (§4.3: trànsit, servei/comandament, sector i directe).',
      'Cap. 5: Xarxa RESCAT (TETRA), Mode Xarxa vs. Mode Directe (500 m–1 km, sense GPS ni SDS, emergència NO arriba a sala), trucada individual/telefònica (no es rep canal operatiu), tecla 0 (2 s → POSICIO), SDS (120 caràcters) i Pont Ràdio vs. Mode Repetidor.',
      'Annexos 1 i 2: Marcadors estàndard de comunicació i Codis ZULU oficials (ZULU PAPA, ZULU MIKE, ZULU 5, ZULU 55, ZULU 6, ZULU DELTA, ZULU ALFA).'
    ],
    traps: [
      'Invertir l’ordre de crida: a Bombers de la Generalitat SEMPRE es diu primer a qui crides i després qui ets ("RECEPTOR de EMISSOR").',
      'Confondre Pont Ràdio (enllaça DMO ↔ xarxa; NO pot participar activament, màx 1/canal i zona, incompatible amb repetidor) amb Mode Repetidor (amplia DMO ↔ DMO; SÍ pot parlar i escoltar, màx 1/canal directe i zona).',
      'Confondre ZULU 5 (ferit greu) amb ZULU 55 (bomber ferit greu), o ZULU DELTA (situació delictiva) amb ZULU ALFA (intent d’autòlisi).'
    ]
  },
  pages: [
    {
      pageNumber: 1,
      shortLabel: 'Pàg. 1 · Cap. 1-2 Fonaments i PTT',
      title: '1–2. Evolució Tecnològica (Apagada Abril 2025), Elements Bàsics, PTT i Jerarquia',
      subtitle: 'Evolució a TETRA RESCAT, SIG (ArcGIS), els 6 elements de la comunicació (§2.1), PTT i regla +1/-1.',
      blocks: [
        {
          type: 'text',
          heading: '1. Introducció: Evolució a TETRA RESCAT i el SIG (ArcGIS)',
          paragraphs: [
            "Les comunicacions operatives han evolucionat de models analògics amb cobertura limitada a sistemes digitals TETRA (xarxa RESCAT), integrant-se actualment amb eines de gestió geogràfica (SIG, com l'ArcGIS) per visualitzar recursos, perímetres i maniobres en temps real i alliberar el canal de ràdio.",
            "DADA CLAU DEL MANUAL (Capítol 1.2): Malgrat l'avenç digital, la ràdio continua sent l'eina fonamental per la seva robustesa i independència tecnològica quan altres sistemes fallen o es col·lapsen, com va quedar evidenciat durant l'apagada tecnològica l'abril de 2025."
          ]
        },
        {
          type: 'diagram',
          title: 'Codi Fonètic Internacional (ICAO / OTAN) i Regles de Transmissió Ràdio',
          diagramType: 'radio_phonetic_icao',
          caption:
            'Alfabet fonètic A–Z utilitzat a la xarxa RESCAT i normes bàsiques de transmissió PTT.'
        },
        {
          type: 'table',
          title: '2. Fonaments de Ràdio, Ús del PTT i Disciplina Jeràrquica (+1 / -1)',
          subtitle: 'Paràmetres tècnics i operatius del Capítol 2 de MAN.COMU.000',
          headers: ['Concepte (Secció)', 'Paràmetre Oficial del Manual', 'Explicació i Aplicació Operativa'],
          rows: [
            ['2.1. Elements bàsics de la comunicació', 'Emissor · Receptor · Canal · Codi · Missatge · Situació o context', 'Si qualsevol d’aquests elements falla (ex: missatge massa llarg, canal saturat, receptor desconcentrat), es produeix un error de comunicació que pot tenir conseqüències greus.'],
            ['2.5. Ús correcte del PTT (Push-To-Talk)', 'Distància: 2 a 3 cm de la boca | Pausa prèvia: un parell de segons (§2.5) / 1 segon (§5.5)', 'Si es parla massa ràpid o abans de temps, el missatge queda escapçat (ex: "tiu" en lloc d’"afirmatiu" o "negatiu").'],
            ['2.6.1. Regla de Jerarquia (+1 / -1)', 'Comunicació només amb 1 nivell superior (+1) o 1 nivell inferior (-1)', 'Només es poden saltar nivells si hi ha un aspecte crític a nivell operatiu o de seguretat.'],
            ['2.6.2. Prioritat dels missatges', '1r Seguretat de les persones (víctimes, bombers, civils) → 2n Aspectes operatius (maniobres, estratègia, recursos) → 3r Informacions o gestions no operatives', 'Asegura que els temes crítics es tractin amb la màxima rapidesa i el canal no se saturi.']
          ],
          footnote: 'Memoritza les xifres del PTT: micròfon a 2–3 cm de la boca i esperar 1–2 segons abans de parlar.'
        },
        {
          type: 'text',
          heading: '2.1. Els 6 Elements Bàsics de la Comunicació (MAN.COMU.000 p. 6)',
          paragraphs: [
            "• Emissor (qui emet el missatge) · Receptor (qui el rep) · Canal (mitjà físic pel qual es transmet).",
            "• Codi (conjunt de signes i regles) · Missatge (contingut que es vol transmetre) · Situació o context (situació en què es desenvolupa l'acte comunicatiu)."
          ]
        }
      ]
    },
    {
      pageNumber: 2,
      shortLabel: 'Pàg. 2 · Cap. 3-4 Missatges i Canals',
      title: '3–4. Estructura de les Comunicacions, Alfabet ICAO, Escala 1-5 i Canals',
      subtitle: 'Fórmula "RECEPTOR de EMISSOR", espera de 30 s, prova de ràdio 1-5 i arquitectura de 4 canals.',
      blocks: [
        {
          type: 'mnemonic',
          variant: 'mnemonic',
          title: '3.2. Regla d’Or d’Inici de Comunicació i Regla dels 30 Segons (3.5.3)',
          acronym: '1r RECEPTOR (a qui crides) + "DE" + 2n EMISSOR (qui ets tu)',
          trick:
            "• ORDRE D'INICI: Sempre es nomena primer el destinatari perquè pari atenció i després qui truca. Exemple: «Control, per 10.40...» o «Control, 10.40 demanant...».\n• REGLA DELS 30 SEGONS (§3.5.3): Quan un emissor intenta establir contacte i NO rep resposta immediata, ha d'esperar 30 SEGONS abans de tornar a repetir el missatge (ex. «Control, aquí Echo 0.» → esperar 30 s → si no hi ha resposta, repetir).",
          example: 'Correcte: "Cap d’Intervenció de Sector Nord, endavant". Incorrecte: "Sóc Sector Nord per a Cap d’Intervenció".'
        },
        {
          type: 'table',
          title: '3.5.2. Alfabet Fonètic Internacional (ICAO) i 3.5.5. Escala de Qualitat del Senyal (1 a 5)',
          subtitle: 'Taules oficials de deletreig i control de recepció de ràdio',
          headers: ['Paràmetre', 'Valors Oficials del Manual MAN.COMU.000', 'Ús Operatiu'],
          rows: [
            ['Escala 1 a 5 de Qualitat de Ràdio (3.5.5)', '1 = Inintel·ligible (incomprensible)\n2 = Intel·ligible de manera intermitent\n3 = Intel·ligible amb dificultat\n4 = Intel·ligible (claredat)\n5 = Perfectament intel·ligible (fort i clar)', 'Quan es fa una comprovació d’emissora, es respon amb aquesta escala numèrica d’1 a 5 (ex: "es rep cinc sobre cinc").'],
            ['Alfabet Fonètic ICAO (Lletres) (3.5.2)', 'A Alfa, B Bravo, C Charlie, D Delta, E Echo, F Foxtrot, G Golf, H Hotel, I India, J Juliett, K Kilo, L Lima, M Mike, N November, O Oscar, P Papa, Q Quebec, R Romeo, S Sierra, T Tango, U Uniform, V Victor, W Whiskey, X X-ray, Y Yankee, Z Zulu', 'S’utilitza per lletrejar matrícules, codis ADR/ONU o noms propis amb soroll de fons.'],
            ['Números per Ràdio', '0 Zero, 1 Un, 2 Dos, 3 Tres, 4 Quatre, 5 Cinc, 6 Sis, 7 Set, 8 Vuit, 9 Nou', 'Les xifres crítiques es llegeixen dígit a dígit (ex: 3-2-0-1-1).']
          ],
          footnote: 'En una prova de ràdio, "5" significa perfectament intel·ligible (fort i clar) i "1" significa inintel·ligible.'
        },
        {
          type: 'table',
          title: '4.2 i 4.3. Canals en Intervencions Habituals (§4.2) i en Gran Emergència (§4.3)',
          subtitle: 'Organització de grups de conversa per evitar el col·lapse de les comunicacions',
          headers: ['Tipus de Canal', 'Àmbit / Mode', 'Participants i Funció Específica'],
          rows: [
            ['1. Canal de treball d’agrupació (§4.2.1)', 'Intervencions habituals (Mode xarxa)', 'Canal principal assignat a l’agrupació de parcs on té lloc l’incident (desplaçaments, SCT, informes, logística).'],
            ['2. Canal en mode directe (§4.2.2) i Grups especials (§4.2.3)', 'Intervencions habituals (Directe / Especial)', 'Coordinació interna entre equips/comandaments sense passar per repetidors. Grups especials: aeronaus o Salvament Marítim.'],
            ['3. Canal de trànsit (§4.3.1)', 'Gran emergència (Mode xarxa)', 'Vehicles i dotacions en camí (sortida, arribada, ruta, punt de trànsit, moviments logístics). Descongestiona el canal de servei.'],
            ['4. Canal del servei (§4.3.2)', 'Gran emergència (Mode xarxa)', 'Canal general o de comandament ("columna vertebral"): cap d’intervenció, comandaments superiors i CCA.'],
            ['5. Canal del sector (§4.3.3)', 'Gran emergència (Dedicat)', 'Coordinació interna dins d’un sector operatiu (ex: flanc dret/esquerre) entre responsable de sector i unitats.'],
            ['6. Canal directe (§4.3.4)', 'Gran emergència (Directe / proximitat)', 'Comunicació directa per proximitat entre equips propers o en interiors/zones sense cobertura (abast molt limitat).']
          ],
          footnote: 'No confondre! Intervencions habituals (§4.2) = Canal de treball d’agrupació (NO "Canal de Trànsit", que és de Gran emergència §4.3.1!).'
        }
      ]
    },
    {
      pageNumber: 3,
      shortLabel: 'Pàg. 3 · Cap. 5 Xarxa RESCAT',
      title: '5. Xarxa RESCAT (TETRA): Xifres, TMO vs. DMO, Gateway i Mode Repetidor',
      subtitle: 'Tecnologia TETRA, Mode Xarxa vs. Mode Directe (500 m–1 km), tecla 0 (2 s), SDS (120 car.), Pont Ràdio i Mode Repetidor.',
      blocks: [
        {
          type: 'table',
          title: '5.1–5.3. Funcions Clau dels Terminals TETRA a la Xarxa RESCAT',
          subtitle: 'Dades literals del Capítol 5 de MAN.COMU.000',
          headers: ['Paràmetre / Funció', 'Dada Exacta del Manual', 'Detall Tècnic i Operatiu'],
          rows: [
            ['Xarxa RESCAT (§5.1)', 'Infraestructura exclusiva d’emergències i seguretat (tecnologia TETRA)', 'Compartida per Bombers, Mossos, SEM, Agents Rurals, policies locals, ACA i serveis tècnics. Alimentació alternativa i sense saturació de telefonia mòbil.'],
            ['Missatge d’estat — Tecla "0" (§5.3.5)', 'Pulsació llarga de 2 segons', 'Envia el missatge d’estat "POSICIO" (última posició GPS pròpia). La consulta de coordenades i brúixola dinàmica es fa via "GPS Info" (§5.3.9).'],
            ['Missatges de Text SDS (§5.3.6)', 'Fins a 120 caràcters alfanumèrics (mode xarxa)', 'Short Data Service: similar a un SMS entre terminals. No disponible en Mode Directe!'],
            ['Trucada Individual / Telefònica (§5.3.3–5.3.4)', 'Només mode xarxa (privades)', 'ATENCIÓ: mentre dura una trucada individual o telefònica, el terminal NO rep les comunicacions del canal operatiu! Evitar durant maniobres o emergències en curs (§5.5).'],
            ['Trucada d’Emergència (§5.3.2 vs. §5.3.8)', 'Màxima prioritat (pot interrompre comunicacions)', 'En Mode Xarxa arriba a la Sala de Control. En Mode Directe (§5.3.8): NO arriba a la Sala de Control ni activa serveis centralitzats!']
          ],
          footnote: 'En Mode Directe (§5.2.2): abast habitual 500 m – 1 km, NO envia GPS ni missatges SDS, i l’emergència NO arriba a la Sala de Control.'
        },
        {
          type: 'table',
          title: '5.2 i 5.4. Mode Xarxa, Mode Directe, Pont Ràdio i Mode Repetidor',
          subtitle: 'Diferències operatives i limitacions estrictes del manual MAN.COMU.000',
          headers: ['Mode TETRA', 'Com Funciona?', 'Limitacions / Regles Clau (§5.2 i §5.4)'],
          rows: [
            ['1. Mode Xarxa (§5.2.1)', 'Connectat a la xarxa RESCAT mitjançant una antena repetidora (TBS).', 'Permet trucades individuals/telefòniques, SDS, missatges d’estat i GPS. Requereix cobertura de xarxa.'],
            ['2. Mode Directe (§5.2.2)', 'Directament entre terminals sense passar per xarxa ni repetidors.', 'Abast normal: 500 m a 1 km. NO permet enviar posició GPS ni missatges SDS; trucada d’emergència NO arriba a sala!'],
            ['3. Pont Ràdio (§5.4.1)', 'Enllaça bidireccionalment un canal en mode directe amb un canal en mode xarxa.', 'El terminal pont NO pot participar activament en la conversa (només retransmet)! Màx. 1 sol pont per canal i zona. NO compatible amb Mode Repetidor!'],
            ['4. Mode Repetidor (§5.4.2)', 'Amplia l’abast en mode directe entre terminals fora de cobertura mútua (DMO → DMO).', 'A diferència del Pont Ràdio, SÍ pot parlar i escoltar! Màx. 1 repetidor per canal directe i zona. NO compatible amb Pont Ràdio!']
          ],
          footnote: 'Parany d’examen: Pont Ràdio = NO pot participar activament (només retransmet) | Mode Repetidor = SÍ pot parlar i escoltar. Mai compatibles al mateix canal!'
        },
        {
          type: 'text',
          heading: 'No confondre! Pont Ràdio vs. Mode Repetidor (§5.4)',
          paragraphs: [
            "• Pont Ràdio (§5.4.1): connecta mode directe ↔ mode xarxa (permetre parlar des d'un interior sense cobertura amb la sala o altres unitats allunyades). Limitacions: NO pot participar activament en la conversa, màx. 1 per canal i zona, i incompatible amb repetidor.",
            "• Mode Repetidor (§5.4.2): connecta mode directe ↔ mode directe (no enllaça amb la xarxa ni amb la sala). Diferència clau: SÍ pot parlar i escoltar! Màx. 1 per canal directe i zona, i incompatible amb Pont Ràdio."
          ]
        },
        {
          type: 'visualGuide',
          code: 'MAN.COMU.000 · §5.2',
          title: 'Arquitectura Xarxa RESCAT (Mode Xarxa TMO)',
          imageSrc: '/manual-figures/t17_xarxa_rescat.jpg',
          imageAlt: 'Esquema de comunicació en mode xarxa TMO amb repetidors TBS i sales Bombers, SEM i Mossos',
          sourceLabel: 'Imatge oficial: MAN.COMU.000 v.1 (pàg. 20) — Comunicacions',
          metrics: [
            { value: 'TMO (Xarxa)', label: 'Via repetidors TBS' },
            { value: 'DMO (Directe)', label: '~500 m – 1 km sense xarxa' },
            { value: 'Multiagència', label: 'SCB · SEM · Mossos · 112' }
          ],
          example: 'Quan un terminal treballa en TMO, passa sempre per les estacions base (TBS) i connecta sales de Bombers, SEM i Mossos amb suport GPS.',
          keyPoint: 'En Mode Xarxa (TMO) totes les comunicacions passen pels repetidors (TBS) i permeten GPS, trucades individuals i emergència!'
        }
      ]
    },
    {
      pageNumber: 4,
      shortLabel: 'Pàg. 4 · Annexos 1 i 2 (Codis ZULU)',
      title: 'Annexos 1 i 2: Codis ZULU Oficials i Marcadors Estàndard de Comunicació',
      subtitle: 'Codificació oficial de missatges sensibles i actuants (MAN.COMU.000 Annex 2) i marcadors de ràdio (Annex 1).',
      blocks: [
        {
          type: 'table',
          title: 'Annex 2. Codis ZULU Oficials de Bombers (MAN.COMU.000 p. 28/28)',
          subtitle: 'Codis per abreujar i protegir informació sensible per ràdio',
          headers: ['Codi ZULU', 'Descripció Oficial (MAN.COMU.000)', 'Exemple del Manual'],
          rows: [
            ['ZULU PAPA', 'Identifica serveis policials', '«Control per 10.40, ZULÚ PAPA a lloc.»'],
            ['ZULU MIKE', 'Identifica serveis sanitaris', '«Control per 10.40, demanem presència ZULÚ MIKE.»'],
            ['ZULU 5', 'Identifica ferit greu', '«Control per 10.40, confirmo que la primera víctima és ZULÚ 5.»'],
            ['ZULU 55', 'Identifica bomber ferit greu', '«Silenci ràdio, silenci ràdio, Control aquí Echo 0, tenim un ZULÚ 55.»'],
            ['ZULU 6', 'Identifica persona èxitus', '«Control per 10.40, informo que la persona precipitada és ZULÚ 6.»'],
            ['ZULU DELTA', 'Identifica que hi ha situació delictiva', '«Control per 10.40, tenim un ZULÚ DELTA. Demano presència ZULÚ PAPA.»'],
            ['ZULU ALFA', 'Identifica intent d’autòlisi', '«Echo 0 per 10.40, hem trobat a la persona, sembla un ZULÚ ALFA.»']
          ],
          footnote: 'Truc: P = Policia (Papa) · M = Metge/Sanitari (Mike) · D = Delictiva (Delta) · A = Autòlisi (Alfa) · 5 = Ferit greu · 55 = Bomber ferit greu · 6 = Èxitus.'
        },
        {
          type: 'table',
          title: 'Annex 1 (Selecció Clau) — Marcadors Estàndard de Comunicació',
          subtitle: 'Expressions oficials de l’Annex 1 del manual MAN.COMU.000 (p. 26–27)',
          headers: ['Concepte / Codi', 'Significat i Ús'],
          rows: [
            ['Marcadors d’obertura i tancament', 'PER/DE/AQUÍ · DEMANANT · ENDAVANT · REBUT · CANVI · CANVI I TALLO · ESPERI · REPETEIXI'],
            ['Marcadors d’alerta i seguretat', 'PRIORITARI · SILENCI RÀDIO · CODI VERMELL (aspecte crític de seguretat) · A TOTA LA MALLA'],
            ['Marcadors operatius', 'SORTIDA · EN TRAJECTE · ARRIBADA A LLOC · CONFIRMADA · INFORME DE PROGRÉS / SITUACIÓ · FINALITZAT · RECTIFICO · LLETREJO'],
            ['Resposta i comprovació', 'AFIRMATIU/AFIRMA · NEGATIU · COMPROVACIÓ · CINC SOBRE CINC · RECEPCIÓ NEGATIVA · INTERROGO · TRANSMET · AVALUANT · SENSE NOVETAT · INCIDÈNCIA · VISUAL · NOVA ACTUACIÓ · CANVI D’ACTUACIÓ · ATENT']
          ]
        }
      ]
    },
    {
      pageNumber: 5,
      isSummary: true,
      shortLabel: 'Pàg. 5 · 📌 Resum 1/2 (Xifres)',
      title: 'Resum Final (1/2): Taula Mestra de Xifres, Codis i Escales (MAN.COMU.000)',
      subtitle: 'Totes les dades numèriques de la xarxa RESCAT, PTT, escala 1-5 i Codis ZULU en una sola vista.',
      blocks: [
        {
          type: 'table',
          title: 'Síntesi Numèrica Imprescindible d’Examen — Tema 17 (Comunicacions per Ràdio)',
          subtitle: 'Les 14 dades exactes que has de clavar al test oficial',
          headers: ['Concepte', 'Xifra / Dada Exacta (MAN.COMU.000)', 'Recordatori Clau'],
          rows: [
            ['1. Apagada tecnològica de referència (§1.2)', 'Abril de 2025', 'Evidencia la robustesa i independència tecnològica de la ràdio'],
            ['2. Distància del micròfon (PTT) a la boca', '2 a 3 cm', 'Evita missatges escapçats o distorsionats'],
            ['3. Pausa després de prémer el PTT', '1 segon (§5.5) / un parell de segons (§2.5)', 'Respectar temps de connexió i desconnexió'],
            ['4. Regla de jerarquia en comunicacions', '+1 / -1 nivell jeràrquic', 'Només amb comandament directe (+1) o subordinats directes (-1)'],
            ['5. Regla dels 30 segons (§3.5.3)', '30 segons', 'Si l’emissor no rep resposta immediata, esperar 30 s abans de repetir'],
            ['6. Escala de qualitat de recepció (§3.5.5)', '1 a 5 (Inintel·ligible → Perfectament intel·ligible)', '1=Inintel·ligible | 2=Intermitent | 3=Amb dificultat | 4=Intel·ligible | 5=Perfectament intel·ligible'],
            ['7. Abast habitual del Mode Directe (§5.2.2)', '500 m a 1 km', 'Sense GPS ni SDS; trucada d’emergència NO arriba a sala'],
            ['8. Tecla "0" — Missatge d’estat POSICIO (§5.3.5)', 'Pulsació de 2 segons', 'Envia l’última posició GPS pròpia (coordenades/brúixola via GPS Info §5.3.9)'],
            ['9. Longitud màxima d’un missatge SDS (§5.3.6)', '120 caràcters', 'Només en mode xarxa (no disponible en mode directe)'],
            ['10. Intervencions habituals (§4.2)', 'Canal de treball d’agrupació · Mode directe · Grups especials', 'Diferenciat dels canals de gran emergència (§4.3)'],
            ['11. Gran Emergència (§4.3)', '1. Trànsit | 2. Servei | 3. Sector | 4. Directe', 'Trànsit descongestiona Servei; Servei = columna vertebral'],
            ['12. Codis ZULU Annex 2', 'PAPA / MIKE / 5 / 55 / 6 / DELTA / ALFA', '5=Ferit greu | 55=Bomber ferit greu | 6=Èxitus']
          ],
          footnote: 'Pàgina 1 de 2 del Resum Executiu del Tema 17 (MAN.COMU.000).'
        }
      ]
    },
    {
      pageNumber: 6,
      isSummary: true,
      shortLabel: 'Pàg. 6 · 📌 Resum 2/2 (Punts Clau)',
      title: 'Resum Final (2/2): Protocol de Ràdio, Modes TETRA i Paranys d’Examen',
      subtitle: 'Les regles operatives que el tribunal utilitza per plantejar casos pràctics de comunicacions.',
      blocks: [
        {
          type: 'mnemonic',
          variant: 'mnemonic',
          title: 'Les 4 Regles d’Or de Comunicacions per a l’Examen',
          acronym: 'RECEPTOR DE EMISSOR | MODE XARXA vs DIRECTE | PONT RÀDIO vs REPETIDOR | ANNEX 2 ZULU',
          trick:
            "• FÓRMULA D'INICI: Sempre «[RECEPTOR] de/per [EMISSOR]» (ex: «Control, per 10.40»).\n• MODE XARXA vs. DIRECTE: Mode directe = 500 m–1 km, sense GPS/SDS, emergència NO arriba a sala.\n• PONT RÀDIO vs. REPETIDOR: Pont Ràdio (directe ↔ xarxa) NO pot participar activament | Mode Repetidor (directe ↔ directe) SÍ pot parlar i escoltar. Màx 1/canal i incompatibles entre sí!\n• CODIS ZULU ANNEX 2: ZULU PAPA (Policia) · ZULU MIKE (Sanitaris) · ZULU 5 (Ferit greu) · ZULU 55 (Bomber ferit greu) · ZULU 6 (Èxitus) · ZULU DELTA (Delictiva) · ZULU ALFA (Autòlisi).",
          example: 'Si una emissora manté una trucada individual o telefònica activa, NO rep les comunicacions del canal operatiu!'
        },
        {
          type: 'table',
          title: 'Casos Pràctics i Supòsits Reals en Servei',
          subtitle: 'Aplicació operativa del manual MAN.COMU.000 en intervencions reals',
          headers: ['Supòsit Real en Servei', 'Protocol / Eina Aplicada', 'Resolució Operativa i Punt Clau'],
          rows: [
            ['1. Pèrdua de cobertura de xarxa dins d’un túnel o soterrani', 'Pas a Mode Directe + activació de Pont Ràdio a un terminal amb cobertura', 'Els equips interiors parlen en directe (500 m–1 km) i el terminal Pont Ràdio enllaça amb la xarxa (NO pot participar activament; màx 1/canal; incompatible amb Repetidor).'],
            ['2. Transmissió d’informació sensible per ràdio en accident de trànsit', 'Ús de Codis ZULU (Annex 2) i fórmula «RECEPTOR per EMISSOR»', 'Exemple: «Control per 10.40, demanem presència ZULÚ PAPA (Policia) i ZULÚ MIKE (Sanitaris); la víctima és ZULÚ 5 (ferit greu).»'],
            ['3. L’emissor no rep resposta immediata', 'Regla dels 30 segons (§3.5.3) + escala d’intel·ligibilitat 1–5', 'Si no hi ha resposta immediata, esperar 30 s abans de repetir el missatge.']
          ],
          footnote: 'Recorda: «RECEPTOR de/per EMISSOR», pausa d’1–2 s després de prémer el PTT i micròfon a 2–3 cm.'
        }
      ]
    }
  ],
  quiz: [
    {
      id: 'q17-1',
      difficulty: 'Fàcil',
      question: "Segons el manual MAN.COMU.000, quina és l'estructura correcta per iniciar una trucada per ràdio quan el vehicle BUP Manresa vol comunicar-se amb la Sala de Control Central?",
      options: [
        '«Aquí BUP Manresa cridant a Control Central, em rebeu?»',
        '«Control Central de BUP Manresa» (primer Receptor i després Emissor)',
        '«BUP Manresa per a Control Central» (primer Emissor i després Receptor)',
        '«Z-3 BUP Manresa endavant»'
      ],
      correctIndex: 1,
      explanation: "A Bombers de la Generalitat l'estructura obligatòria d'inici és sempre «RECEPTOR de EMISSOR»."
    },
    {
      id: 'q17-2',
      difficulty: 'Mitjà',
      question: "Segons l'apartat 5.3.5 de MAN.COMU.000, quant temps s'ha de mantenir premuda la tecla '0' per enviar el missatge d'estat 'POSICIO' (última posició GPS), i quina és la longitud màxima d'un missatge SDS (§5.3.6)?",
      options: [
        'Tecla "0" durant 5 segons | 160 caràcters',
        'Tecla "0" durant 2 segons | 120 caràcters',
        'Tecla "5" durant 2 segons | 250 caràcters',
        'Tecla "*" durant 5 segons | 80 caràcters'
      ],
      correctIndex: 1,
      explanation: 'Segons §5.3.5 del manual, els missatges d’estat s’envien normalment prement la tecla durant 2 segons (la tecla "0" envia el missatge "POSICIO" / última posició GPS pròpia; la pantalla de coordenades/brúixola es consulta via "GPS Info" §5.3.9). Els missatges SDS (§5.3.6) admeten fins a 120 caràcters.'
    },
    {
      id: 'q17-3',
      difficulty: 'Mitjà',
      question: "Quina diferència operativa estableix l'apartat 5.4 de MAN.COMU.000 entre el 'Pont Ràdio' i el 'Mode Repetidor'?",
      options: [
        'Són dues denominacions equivalents i es poden activar simultàniament al mateix canal.',
        'El Pont Ràdio connecta mode directe amb mode xarxa i NO pot participar activament en la conversa (només retransmet); el Mode Repetidor amplia el mode directe i SÍ pot parlar i escoltar. Només pot haver-hi un per canal i són incompatibles entre sí.',
        'El Pont Ràdio només opera entre dos terminals en mode directe sense xarxa, mentre que el Mode Repetidor enllaça amb la Sala de Control.',
        'El Mode Repetidor NO permet parlar ni escoltar al terminal que el fa funcionar, mentre que el Pont Ràdio sí que permet participar activament.'
      ],
      correctIndex: 1,
      explanation: 'Segons §5.4.1–5.4.2: el Pont Ràdio (directe ↔ xarxa) NO pot participar activament (màx. 1/canal i zona, incompatible amb repetidor); el Mode Repetidor (directe ↔ directe) SÍ pot parlar i escoltar (màx. 1/canal directe i zona, incompatible amb Pont Ràdio).'
    },
    {
      id: 'q17-4',
      difficulty: 'Fàcil',
      question: "Segons l'Annex 2 de MAN.COMU.000, què identifiquen respectivament els codis oficials 'ZULU PAPA' i 'ZULU MIKE'?",
      options: [
        'ZULU PAPA = persona èxitus | ZULU MIKE = situació delictiva.',
        'ZULU PAPA = serveis policials | ZULU MIKE = serveis sanitaris.',
        'ZULU PAPA = ferit greu | ZULU MIKE = bomber ferit greu.',
        'ZULU PAPA = intent d’autòlisi | ZULU MIKE = serveis policials.'
      ],
      correctIndex: 1,
      explanation: 'Segons l’Annex 2 (p. 28/28): ZULU PAPA identifica serveis policials i ZULU MIKE identifica serveis sanitaris.'
    },
    {
      id: 'q17-5',
      difficulty: 'Mitjà',
      question: "Quin és l'abast habitual del Mode Directe (§5.2.2) i quines limitacions té respecte al Mode Xarxa (§5.2.2 i §5.3.8)?",
      options: [
        'Abast il·limitat a tot Catalunya; permet enviar posició GPS i missatges SDS sense repetidors.',
        'Abast normal entre 500 m i 1 km; NO permet enviar posició GPS ni missatges SDS, i una trucada d’emergència NO arriba a la Sala de Control ni activa serveis centralitzats.',
        'Abast de 10 a 20 km; només bloqueja les trucades individuals però envia la posició GPS automàticament a la sala.',
        'Abast màxim de 50 m; només funciona en espais exteriors oberts amb visió directa d’una antena TBS.'
      ],
      correctIndex: 1,
      explanation: "Segons §5.2.2 i §5.3.8, el Mode Directe té un abast habitual de 500 m a 1 km, no permet enviar posició GPS ni missatges SDS, i la trucada d'emergència no arriba a la Sala de Control."
    },
    {
      id: 'q17-6',
      difficulty: 'Mitjà',
      question: "A quina distància de la boca s'ha de col·locar el micròfon i quant temps cal esperar després de prémer el PTT abans de començar a parlar a la xarxa digital RESCAT?",
      options: [
        'Enganxat directament als llavis (0 cm) i començar a parlar de manera immediata.',
        'A 2–3 cm de la boca i esperar 1–2 segons abans de parlar perquè el sistema assigni el canal.',
        'A 15–20 cm de la boca i esperar 5 segons abans de parlar perquè s’activi el repetidor.',
        'A 5–10 cm de la boca i esperar 0,2 segons (només fins que s’apagui el to d’ocupat).'
      ],
      correctIndex: 1,
      explanation: 'Segons la secció 2.5, el micròfon se situa a 2–3 cm de la boca i cal fer una pausa d’1–2 segons després de prémer el PTT per no tallar la primera paraula mentre TETRA assigna el canal.'
    },
    {
      id: 'q17-7',
      difficulty: 'Mitjà',
      question: 'Què estableix la regla de jerarquia en les comunicacions operatives del capítol 2 de MAN.COMU.000?',
      options: [
        "Qualsevol bomber s'ha de comunicar directament amb la Sala de Control Central en tot moment.",
        'Cada efectiu es comunica només amb els seus companys de binomi, mai amb comandaments.',
        'Cada efectiu es comunica únicament amb un nivell jeràrquic superior (+1) o un nivell inferior (-1).',
        'Només es permet la comunicació ascendent (+1 i +2), mai la descendent.'
      ],
      correctIndex: 2,
      explanation: 'La regla +1 / -1 indica que cada efectiu es comunica només amb el seu comandament immediat (+1) o els seus subordinats directes (-1) per mantenir la cadena de comandament i evitar saturacions.'
    },
    {
      id: 'q17-8',
      difficulty: 'Fàcil',
      question: "En una comprovació d'emissora (§3.5.5), què significa el valor '5' en l'escala d'1 a 5, i quant temps ha d'esperar l'emissor abans de repetir si NO rep resposta immediata (§3.5.3)?",
      options: [
        '5 = Inintel·ligible | 10 segons',
        '5 = Intel·ligible amb dificultat | 60 segons',
        '5 = Intel·ligible de manera intermitent | 15 segons',
        '5 = Perfectament intel·ligible (fort i clar) | 30 segons'
      ],
      correctIndex: 3,
      explanation: "A l'escala d'1 a 5 (§3.5.5), 5 significa 'Perfectament intel·ligible (fort i clar)'; i segons §3.5.3, quan un emissor no rep resposta immediata ha d'esperar 30 segons abans de repetir el missatge."
    },
    {
      id: 'q17-9',
      difficulty: 'Mitjà',
      question: "En l'arquitectura de 4 canals d'una gran emergència, quin canal enllaça el Cap d'Intervenció/CCA amb els Caps de Sector i la Sala de Control, i en quin mode treballa el Canal Directe d'interior?",
      options: [
        'Canal de Servei (en TMO) | El Canal Directe treballa en DMO (punt a punt sense xarxa).',
        'Canal de Trànsit (en DMO) | El Canal Directe treballa en TMO.',
        'Canal de Sector (en VHF analògic) | El Canal Directe treballa en Gateway.',
        'Canal de Trànsit (en TMO) | El Canal Directe treballa en TMO prioritari.'
      ],
      correctIndex: 0,
      explanation: 'El Canal de Servei (TMO) enllaça el Cap d’Intervenció/CCA amb els Caps de Sector i la Sala de Control, mentre que el Canal Directe entre binomis d’interior funciona sempre en mode DMO.'
    },
    {
      id: 'q17-10',
      difficulty: 'Difícil',
      question: "Quin fet de l'abril de 2025 destaca el capítol 1.2 del manual MAN.COMU.000 com a prova de la robustesa i independència tecnològica de la ràdio?",
      options: [
        'L’apagada definitiva de l’antiga xarxa analògica VHF de Bombers.',
        'L’apagada tecnològica de l’abril de 2025, quan altres sistemes van fallar o es van col·lapsar.',
        'La substitució obligatòria de tots els terminals TETRA per telefonia mòbil convencional 5G.',
        'L’entrada en vigor d’un nou codi alfabètic que va substituir l’alfabet ICAO.'
      ],
      correctIndex: 1,
      explanation: "El capítol 1.2 (p. 5/28) assenyala que la robustesa i independència tecnològica de la ràdio la fan imprescindible quan altres sistemes fallen o es col·lapsen, com va quedar evidenciat durant l'apagada tecnològica l'abril de 2025."
    },
    {
      id: 'q17-11',
      difficulty: 'Fàcil',
      question: "Segons l'Annex 2 de MAN.COMU.000, què signifiquen respectivament els codis 'ZULU 5' i 'ZULU 55'?",
      options: [
        'ZULU 5 = persona èxitus | ZULU 55 = serveis sanitaris.',
        'ZULU 5 = situació delictiva | ZULU 55 = intent d’autòlisi.',
        'ZULU 5 = ferit greu | ZULU 55 = bomber ferit greu.',
        'ZULU 5 = serveis policials | ZULU 55 = ferit lleu.'
      ],
      correctIndex: 2,
      explanation: 'Segons l’Annex 2 (p. 28/28): ZULU 5 identifica ferit greu i ZULU 55 identifica bomber ferit greu.'
    },
    {
      id: 'q17-12',
      difficulty: 'Mitjà',
      question: "Com es lletreja la combinació 'Q-W-X' segons l'alfabet fonètic internacional (§3.5.2), i què identifica el codi 'ZULU 6' (Annex 2)?",
      options: [
        'Quebec - Victor - X-ray | Situació delictiva.',
        'Queen - Whiskey - Xenon | Intent d’autòlisi.',
        'Quebec - Walter - X-ray | Bomber ferit greu.',
        'Quebec - Whiskey - X-ray | Persona èxitus.'
      ],
      correctIndex: 3,
      explanation: "A l'alfabet radiofònic internacional, Q és Quebec, W és Whiskey i X és X-ray; i segons l'Annex 2, ZULU 6 identifica persona èxitus."
    },
    {
      id: 'q17-13',
      difficulty: 'Fàcil',
      question: "Segons l'apartat 2.1 del manual MAN.COMU.000, quins són els 6 elements bàsics de la comunicació?",
      options: [
        'Simplex, Semidúplex, Dúplex, TMO, DMO i Gateway.',
        'Emissor, Receptor, Canal, Codi, Missatge i Situació o context.',
        'Antena, Repetidor, Bateria, PTT, Altaveu i Micròfon.',
        'Canal de trànsit, Canal de servei, Canal de sector, Canal directe, Agenda i GPS.'
      ],
      correctIndex: 1,
      explanation: 'Apartat 2.1 (p. 6/28): els 6 elements bàsics de la comunicació són Emissor, Receptor, Canal, Codi, Missatge i Situació o context.'
    },
    {
      id: 'q17-14',
      difficulty: 'Mitjà',
      question: "Un equip treballa en un túnel sense cobertura de xarxa RESCAT (en mode directe), però necessita enllaçar amb la sala o altres unitats allunyades que sí tenen cobertura de xarxa. Quina funció ha d'activar el terminal situat a fora (§5.4.1)?",
      options: [
        'El Mode Repetidor (amplia només directe ↔ directe).',
        'El mode Pont Ràdio (sense participar activament en la conversa).',
        'Una trucada telefònica privada.',
        'El codi ZULU 5.'
      ],
      correctIndex: 1,
      explanation: 'Segons §5.4.1, el Pont Ràdio enllaça un canal en mode directe amb un canal en mode xarxa (però el terminal pont no pot participar activament en la conversa, màx. 1/canal i incompatible amb repetidor).'
    },
    {
      id: 'q17-15',
      difficulty: 'Difícil',
      question: "En relació amb l'organització dels canals en una gran emergència (Capítol 4 de MAN.COMU.000), quina afirmació és INCORRECTA?",
      options: [
        'El Canal de Trànsit (en TMO) enllaça la Sala de Control Territorial amb els vehicles durant els desplaçaments.',
        'El Canal de Servei (en TMO) enllaça el Cap d’Intervenció/CCA amb els Caps de Sector i la Sala de Control.',
        'El Canal Directe funciona sempre en mode TMO d’alta potència per garantir l’enllaç directe amb la Sala Central des de soterranis.',
        'El Canal de Sector (tàctic) serveix per a la comunicació interna dins d’un sector operatiu entre el Cap de Sector i les seves dotacions.'
      ],
      correctIndex: 2,
      explanation: 'Afirmació incorrecta: el Canal Directe treballa sempre en mode DMO (punt a punt sense xarxa), precisament per garantir la comunicació entre binomis dins d’edificis, túnels o soterranis on NO arriba la cobertura TMO.'
    },
    {
      id: 'q17-16',
      difficulty: 'Fàcil',
      question: "Segons l'Annex 2 de MAN.COMU.000, què identifiquen respectivament els codis 'ZULU DELTA' i 'ZULU ALFA'?",
      options: [
        'ZULU DELTA = serveis sanitaris | ZULU ALFA = persona èxitus.',
        'ZULU DELTA = situació delictiva | ZULU ALFA = intent d’autòlisi.',
        'ZULU DELTA = bomber ferit greu | ZULU ALFA = serveis policials.',
        'ZULU DELTA = ferit greu | ZULU ALFA = situació delictiva.'
      ],
      correctIndex: 1,
      explanation: 'Segons l’Annex 2 (p. 28/28): ZULU DELTA identifica situació delictiva i ZULU ALFA identifica intent d’autòlisi.'
    },
    {
      id: 'q17-17',
      difficulty: 'Mitjà',
      question: "Segons la regla dels 30 segons de l'apartat 3.5.3 de MAN.COMU.000, què ha de fer un emissor quan intenta establir contacte per ràdio i NO rep resposta immediata?",
      options: [
        'Repetir el missatge immediatament cada 2 segons fins que contestin.',
        'Canviar de canal immediatament sense avisar.',
        'Esperar 30 segons abans de tornar a repetir el missatge.',
        'Esperar un mínim de 5 minuts en silenci absolut abans de tornar a prémer el PTT.'
      ],
      correctIndex: 2,
      explanation: 'Segons §3.5.3 del manual, quan un emissor intenta establir contacte i no rep resposta immediata, ha d’esperar 30 segons abans de tornar a repetir el missatge.'
    },
    {
      id: 'q17-18',
      difficulty: 'Mitjà',
      question: "Quina és la prioritat màxima en les comunicacions per ràdio (§2.6.2), i què significa el grau '2' en l'escala de qualitat del senyal d'1 a 5 (§3.5.5)?",
      options: [
        'Prioritat màxima: gestions no operatives | Grau 2 = Intel·ligible.',
        'Prioritat màxima: seguretat de les persones (víctimes, bombers, civils) | Grau 2 = Intel·ligible de manera intermitent.',
        'Prioritat màxima: aspectes operatius | Grau 2 = Perfectament intel·ligible (fort i clar).',
        'Prioritat màxima: proves de ràdio diàries | Grau 2 = Inintel·ligible.'
      ],
      correctIndex: 1,
      explanation: 'Segons §2.6.2, la prioritat és: 1r Seguretat de les persones, 2n Aspectes operatius, 3r Gestions no operatives. A l’escala 1–5 (§3.5.5): 1 = Inintel·ligible, 2 = Intel·ligible de manera intermitent, 3 = Intel·ligible amb dificultat, 4 = Intel·ligible, 5 = Perfectament intel·ligible (fort i clar).'
    }
  ]
};
