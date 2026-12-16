export default {
  set: "spine-bridge", area: "medicina", icon: "🚶", order: 671, year: 2023,
  title: "A Bridge Made of Thoughts",
  sub: { pt: "A ponte digital entre cérebro e medula que fez um homem paralisado voltar a andar (2023)", en: "The digital bridge between brain and spine that let a paralyzed man walk again (2023)" },
  sum: { pt: "Em maio de 2023, uma equipe da Suíça e da França publicou na Nature o caso de Gert-Jan Oskam, paralisado desde um acidente de bicicleta em 2011. Dois implantes, um no crânio e outro sobre a medula espinhal, ligados por algoritmos de inteligência artificial, permitiram que ele voltasse a ficar de pé, andar e subir escadas apenas pensando no movimento. O texto explica a técnica, os resultados e os limites dessa \"ponte digital\".", en: "In May 2023, a team from Switzerland and France published in Nature the case of Gert-Jan Oskam, paralyzed since a cycling accident in 2011. Two implants, one in the skull and one over the spinal cord, connected by artificial intelligence algorithms, allowed him to stand, walk and climb stairs again just by thinking about the movement. The text explains the technique, the results and the limits of this \"digital bridge\"." },
  tags: ["medicine", "medicina", "spinal cord injury", "lesão medular", "paralysis", "paralisia", "brain-computer interface", "interface cérebro-computador", "neurology", "neurologia", "rehabilitation", "reabilitação", "implant", "implante"],
  pro: "doctor",
  about: "about the brain–spine interface that helped a paralyzed man walk again",
  vocabCheck: "Check my medical vocabulary: tell me if any term would sound wrong or unusual to an English-speaking doctor or physiotherapist, and suggest the standard term.",
  styleCheck: "Comment on register and style: point out phrases that sound unnatural, too informal or translated from Portuguese, and suggest how a medical journal commentary would phrase them.",
  sources: [
    ["Lorach et al. — Walking naturally after spinal cord injury using a brain–spine interface, Nature (2023)", "https://doi.org/10.1038/s41586-023-06094-5"],
    ["EPFL — Thought-controlled walking again after spinal cord injury (2023)", "https://actu.epfl.ch/news/thought-controlled-walking-again-after-spinal-co-3/"],
    ["CEA — Brain Computer Interface (BCI) enables thought-controlled walking after spinal cord injury (2023)", "https://www.cea.fr/english/Pages/News/brain-computer-interface-enables-thought-controlled-walking-after-spinal-cord-injury.aspx"],
    ["IEEE Spectrum — This Brain-Spine Interface Sidesteps Spinal Cord Injuries (2023)", "https://spectrum.ieee.org/brain-spine-interface-2660724051"],
  ],
  levels: {
    A2: {
      text: `
<h2>Walking again</h2>
<p>In 2011, Gert-Jan Oskam, a man from the Netherlands, had a bicycle accident. He hurt his spinal cord, the long group of nerves inside the back. After the accident, he could not move his legs. Doctors said he would never walk again.</p>
<p>Normally, when you want to walk, your brain sends a message down the spinal cord to your legs. In Gert-Jan's body, the message stopped at the injury.</p>
<p>Scientists in Switzerland and France had an idea: build a "digital bridge" around the injury. Surgeons put two small devices on Gert-Jan's brain, under the skull, and another device on his spinal cord, below the injury. A computer reads the signals from his brain, understands what he wants to do and sends a message to the device on the spinal cord. The device then moves his legs.</p>
<p>In 2023, the scientists published the results in the journal Nature. With the bridge, Gert-Jan can stand, walk and even climb stairs. He walks with a walker, but he decides each step with his thoughts. After months of training, he could also walk a little with crutches when the system was off. "Now I can just stand at a bar and have a beer with friends," he said.</p>`,
      vocab: [["accident", "acidente"], ["to hurt", "machucar, lesionar"], ["spinal cord", "medula espinhal"], ["nerve", "nervo"], ["back", "costas"], ["message", "mensagem"], ["injury", "lesão"], ["surgeon", "cirurgião"], ["device", "dispositivo"], ["skull", "crânio"], ["signal", "sinal"], ["journal", "revista científica"], ["to climb stairs", "subir escadas"], ["walker", "andador"], ["crutches", "muletas"]],
      task: {
        pt: `<p>Escreva de 3 a 5 frases em inglês sobre o texto. Responda: o que aconteceu com Gert-Jan em 2011? O que é a "ponte digital"? O que ele consegue fazer agora?</p><p>Use <i>could / couldn't</i> para o passado e <i>can</i> para o presente.</p>`,
        en: `<p>Write 3 to 5 sentences in English about the text. Answer: what happened to Gert-Jan in 2011? What is the "digital bridge"? What can he do now?</p><p>Use <i>could / couldn't</i> for the past and <i>can</i> for the present.</p>` },
      ex: [
        [
          ["Gert-Jan hurt his spinal cord in a ___ accident.", ["bicycle", "car", "skiing"], "Acidente de bicicleta.", "A bicycle accident."],
          ["After the accident, he could not move his ___.", ["legs", "arms", "eyes"], "Não movia as pernas.", "He could not move his legs."],
          ["The computer reads signals from his ___.", ["brain", "heart", "legs"], "Lê sinais do cérebro.", "It reads signals from the brain."],
          ["The device on the spinal cord is ___ the injury.", ["below", "above", "inside"], "Fica abaixo da lesão.", "It is below the injury."],
          ["With the bridge, Gert-Jan can ___.", ["climb stairs", "run marathons", "drive a car"], "Consegue até subir escadas.", "He can even climb stairs."]
        ],
        [
          ["The bones that protect your brain are the ___.", ["skull", "spinal cord", "walker"], "Skull — crânio.", "Skull."],
          ["A doctor who does operations is a ___.", ["surgeon", "nurse", "patient"], "Surgeon — cirurgião.", "Surgeon."],
          ["A small machine with a special job is a ___.", ["device", "nerve", "journal"], "Device — dispositivo.", "Device."],
          ["Damage to the body after an accident is an ___.", ["injury", "idea", "illness"], "Injury — lesão.", "Injury."],
          ["Two sticks that help you walk are ___.", ["crutches", "stairs", "signals"], "Crutches — muletas.", "Crutches."]
        ],
        { lines: [
            "After a bicycle [[1]], Gert-Jan could not move his legs.",
            "The message from his brain stopped at the [[2]] in his spinal cord.",
            "Surgeons put small [[3]] on his brain and on his spinal cord.",
            "A computer reads the [[4]] from his brain and moves his legs.",
            "Now he can stand, walk and climb [[5]] with a [[6]]."
          ],
          bank: ["accident", "injury", "devices", "signals", "stairs", "walker", "party", "letters", "trees"],
          answers: { 1: "accident", 2: "injury", 3: "devices", 4: "signals", 5: "stairs", 6: "walker" },
          why: {
            1: ["Bicycle accident — acidente de bicicleta.", "Bicycle accident."],
            2: ["Injury — lesão.", "Injury."],
            3: ["Devices — dispositivos.", "Devices."],
            4: ["Signals — sinais.", "Signals."],
            5: ["Climb stairs — subir escadas.", "Climb stairs."],
            6: ["Walker — andador.", "Walker."]
          } },
        { id: "could-can", title: "Could, Couldn't or Can?",
          ipt: "Escolha a forma certa: could/couldn't para o passado, can para o presente.",
          ien: "Choose the correct form: could/couldn't for the past, can for the present.",
          lines: [
            "Before the accident, Gert-Jan [[1]] walk normally.",
            "After the accident, he [[2]] move his legs.",
            "Today, with the bridge, he [[3]] climb stairs.",
            "In 2011, doctors thought he [[4]] never walk again.",
            "Now he [[5]] have a beer with friends at a bar."
          ],
          opts: { 1: ["could", "can", "couldn't"], 2: ["couldn't", "can", "could"], 3: ["can", "could", "couldn't"], 4: ["could", "can", "cans"], 5: ["can", "could", "couldn't"] },
          answers: { 1: "could", 2: "couldn't", 3: "can", 4: "could", 5: "can" },
          why: {
            1: ["Habilidade no passado — could.", "Ability in the past — could."],
            2: ["Incapacidade no passado — couldn't.", "Inability in the past — couldn't."],
            3: ["Habilidade no presente — can.", "Ability now — can."],
            4: ["Discurso indireto no passado — could.", "Reported speech in the past — could."],
            5: ["Presente — can.", "Present — can."]
          } }
      ]
    },
    B1: {
      text: `
<h2>A wireless bridge for the nervous system</h2>
<p>When the spinal cord is damaged, the problem is often not the legs or the brain, but the connection between them. Gert-Jan Oskam, a Dutch man injured in a cycling accident in 2011, still had healthy muscles and a working brain, but the signals to walk could no longer pass the injury in his neck.</p>
<p>In 2018, he joined a trial in Lausanne, Switzerland, in which electrical stimulation of the lower spinal cord helped patients take steps. The stimulation followed pre-programmed patterns, however, so walking felt mechanical, and he had to adapt his movements to the machine.</p>
<p>The new system, described in Nature in May 2023 by teams from the Swiss institutes EPFL and CHUV and the French research centre CEA, works the other way round. Two disc-shaped implants, each with 64 electrodes, were placed in the skull above the part of the brain that controls the legs. They record brain activity and send it wirelessly to a portable computer. Artificial intelligence algorithms decode Gert-Jan's intentions — to lift his hip, move his knee or flex his ankle — and, within a fraction of a second, instruct the implant on his spinal cord to stimulate the right muscles.</p>
<p>The result is movement that he controls naturally. He can stand, walk on uneven ground and climb stairs. Calibrating the system took only a few minutes, and it remained stable for a year. Perhaps most surprisingly, after about 40 rehabilitation sessions he recovered some movement even with the system switched off. The researchers believe that using the bridge may help damaged nerve fibers to reconnect.</p>
<p>The results come from a single patient, and the technology is complex and expensive. Larger studies are needed before it can become a routine treatment.</p>`,
      vocab: [["nervous system", "sistema nervoso"], ["damaged", "lesionado, danificado"], ["muscle", "músculo"], ["neck", "pescoço"], ["trial", "estudo clínico"], ["electrical stimulation", "estimulação elétrica"], ["pre-programmed", "pré-programado"], ["electrode", "eletrodo"], ["to record", "registrar, gravar"], ["wirelessly", "sem fio"], ["to decode", "decodificar"], ["intention", "intenção"], ["hip", "quadril"], ["knee", "joelho"], ["ankle", "tornozelo"], ["uneven ground", "terreno irregular"], ["to calibrate", "calibrar"], ["rehabilitation session", "sessão de reabilitação"], ["nerve fiber", "fibra nervosa"]],
      task: {
        pt: `<p>Escreva um parágrafo de 80 a 120 palavras em inglês. Explique, com as suas palavras, a diferença entre o sistema de 2018 e o de 2023. Termine com a sua opinião: por que é importante que o paciente controle o movimento com o próprio pensamento?</p><p>Dica: use conectores como <i>while, however, as a result, in addition</i>.</p>`,
        en: `<p>Write a paragraph of 80 to 120 words in English. Explain, in your own words, the difference between the 2018 system and the 2023 system. End with your opinion: why is it important for the patient to control the movement with his own thoughts?</p><p>Tip: use linking words such as <i>while, however, as a result, in addition</i>.</p>` },
      ex: [
        [
          ["According to the text, Gert-Jan's main problem was ___.", ["the broken connection between brain and legs", "weak leg muscles", "damage to his brain"], "O problema era a conexão.", "The problem was the connection."],
          ["In the 2018 trial, walking felt mechanical because ___.", ["the stimulation followed fixed patterns", "he used a wheelchair", "the electrodes were in his legs"], "A estimulação seguia padrões pré-programados.", "Stimulation followed pre-programmed patterns."],
          ["The brain implants were placed above the area that controls ___.", ["the legs", "speech", "vision"], "Acima da área que controla as pernas.", "Above the area that controls the legs."],
          ["The AI algorithms are used to ___.", ["decode his intentions", "replace the spinal cord", "move the computer"], "Para decodificar as intenções.", "To decode his intentions."],
          ["After about 40 sessions, he could move a little even ___.", ["with the system off", "without crutches or a walker", "while sleeping"], "Mesmo com o sistema desligado.", "Even with the system switched off."]
        ],
        { title: "Medical Vocabulary in Context",
          lines: [
            "His leg [[1]] were still healthy after the accident.",
            "The injury was in his [[2]], so signals could not pass.",
            "Each brain implant has 64 [[3]].",
            "The implants send brain activity [[4]] to a portable computer.",
            "The algorithms tell him when to bend his [[5]] or flex his ankle.",
            "After many [[6]] sessions, he recovered some movement."
          ],
          bank: ["muscles", "neck", "electrodes", "wirelessly", "knee", "rehabilitation", "slowly", "teeth", "cooking"],
          answers: { 1: "muscles", 2: "neck", 3: "electrodes", 4: "wirelessly", 5: "knee", 6: "rehabilitation" },
          why: {
            1: ["Muscles — músculos.", "Muscles."],
            2: ["Neck — pescoço (lesão cervical).", "Neck — a cervical injury."],
            3: ["Electrodes — eletrodos.", "Electrodes."],
            4: ["Wirelessly — sem fio.", "Wirelessly."],
            5: ["Knee — joelho.", "Knee."],
            6: ["Rehabilitation — reabilitação.", "Rehabilitation."]
          } },
        { lines: [
            "The [[1]] of the spinal cord helped patients take steps.",
            "Walking with the old system felt [[2]].",
            "The computer can [[3]] brain signals in real time.",
            "Now his movements are [[4]] and fluid.",
            "The system stayed [[5]] for a year.",
            "Larger studies are [[6]] before it becomes routine."
          ],
          hint: { 1: "STIMULATE", 2: "MECHANIC", 3: "CODE", 4: "NATURE", 5: "STABILITY", 6: "NECESSITY" },
          answers: { 1: "stimulation", 2: "mechanical", 3: "decode", 4: "natural", 5: "stable", 6: "necessary" },
          why: {
            1: ["Substantivo de stimulate: -ION — stimulation.", "Noun from stimulate: -ION — stimulation."],
            2: ["Adjetivo — mechanical.", "Adjective — mechanical."],
            3: ["Prefixo de- + code — decode.", "Prefix de- + code — decode."],
            4: ["Adjetivo de nature — natural.", "Adjective from nature — natural."],
            5: ["Adjetivo de stability — stable.", "Adjective from stability — stable."],
            6: ["Adjetivo de necessity — necessary.", "Adjective from necessity — necessary."]
          } },
        [
          ["The phrase \"works the other way round\" means the new system ___.", ["follows the patient's intentions instead of fixed patterns", "stimulates the brain instead of the spine", "works only at night"], "Agora a máquina segue o paciente.", "Now the machine follows the patient."],
          ["The quick calibration and the year of stability suggest that ___.", ["the system could be practical in daily life", "the results were not reliable", "it needs a doctor all the time"], "Pode ser prático no dia a dia.", "It could be practical in daily life."],
          ["Recovery with the system switched off suggests that ___.", ["the bridge may help the nervous system to heal", "the implants were not necessary", "the injury was not serious"], "A ponte pode ajudar a regenerar nervos.", "The bridge may help nerves reconnect."],
          ["The last paragraph warns readers that ___.", ["one patient is not enough to prove a treatment", "the treatment is dangerous", "it is already available everywhere"], "Um só paciente não basta.", "One patient is not enough."]
        ]
      ]
    },
    B2: {
      text: `
<h2>Restoring the dialogue between brain and spinal cord</h2>
<p>A spinal cord injury rarely destroys the machinery of walking itself. The motor cortex still generates commands and the lumbar spinal cord still contains the circuits that coordinate the legs; what is lost is the communication between them. In May 2023, a team led by neuroscientist Grégoire Courtine and neurosurgeon Jocelyne Bloch, working across EPFL, the Lausanne University Hospital and the French research centre CEA, reported in Nature that they had re-established that communication with a wireless "digital bridge."</p>
<p>The participant, Gert-Jan Oskam, had sustained a cervical injury in a cycling accident in 2011 that left him with chronic tetraplegia. He had previously taken part in a trial of targeted epidural electrical stimulation, which enabled him to step with assistance but relied on preset stimulation sequences that he had to time his movements to. The brain–spine interface removed that constraint. Two WIMAGINE recording devices, each with an array of 64 electrodes, were implanted in the skull over the leg area of the motor cortex. Their signals are transmitted to a portable processing unit, where adaptive machine-learning algorithms translate cortical activity into predicted movement intentions and adjust, in real time, the stimulation delivered by an electrode paddle over the dorsal root entry zones of the lumbosacral cord.</p>
<p>The clinical effect was a qualitative leap. Oskam regained voluntary control over hip, knee and ankle movements, which allowed him to stand, walk over complex terrain and climb stairs. The interface could be calibrated within minutes and remained reliable for more than a year, including at home. Strikingly, neurorehabilitation with the system produced neurological recovery: he regained the ability to walk with crutches overground even when the interface was switched off, which the authors attribute to activity-dependent reorganization of spared neural pathways.</p>
<p>The study has the limitations of a single-participant proof of concept, and the hardware remains bulky and costly. Nonetheless, it demonstrates that bypassing an injury with neurotechnology can restore not only movement but agency — the sense that a step is one's own.</p>`,
      vocab: [["motor cortex", "córtex motor"], ["lumbar", "lombar"], ["circuit", "circuito"], ["to re-establish", "restabelecer"], ["to sustain an injury", "sofrer uma lesão"], ["cervical", "cervical"], ["chronic tetraplegia", "tetraplegia crônica"], ["epidural", "epidural"], ["preset", "predefinido"], ["constraint", "restrição"], ["array", "conjunto, matriz"], ["processing unit", "unidade de processamento"], ["adaptive", "adaptativo"], ["electrode paddle", "placa de eletrodos"], ["dorsal root entry zone", "zona de entrada da raiz dorsal"], ["voluntary control", "controle voluntário"], ["overground", "no chão (fora da esteira)"], ["spared neural pathways", "vias neurais preservadas"], ["proof of concept", "prova de conceito"], ["bulky", "volumoso"], ["agency", "agência, sensação de autoria da ação"]],
      task: {
        pt: `<p>Escreva de 150 a 200 palavras em inglês, em dois parágrafos.</p><ol><li>Explique, como para colegas de outra especialidade, como funciona a interface cérebro-medula e por que ela representa um avanço em relação à estimulação pré-programada.</li><li>Discuta os limites do estudo e o que seria preciso para que a técnica chegue à prática clínica.</li></ol>`,
        en: `<p>Write 150 to 200 words in English, in two paragraphs.</p><ol><li>Explain, as if to colleagues from another specialty, how the brain–spine interface works and why it is an advance over pre-programmed stimulation.</li><li>Discuss the study's limitations and what would be needed for the technique to reach clinical practice.</li></ol>` },
      ex: [
        [
          ["The first sentence argues that a spinal cord injury mainly destroys ___.", ["the communication between brain and spine", "the motor cortex", "the leg muscles"], "O que se perde é a comunicação.", "What is lost is the communication."],
          ["The earlier stimulation trial had the disadvantage that ___.", ["the patient had to adapt to fixed sequences", "it required brain surgery", "it caused pain"], "O paciente sincronizava o movimento com sequências prontas.", "He had to time his movements to preset sequences."],
          ["The machine-learning algorithms ___.", ["translate brain activity into movement intentions", "replace the motor cortex", "send signals to the brain"], "Traduzem atividade cortical em intenções.", "They translate cortical activity into intentions."],
          ["The recovery with the system off is explained by ___.", ["reorganization of spared neural pathways", "a new implant", "medication"], "Reorganização de vias preservadas.", "Reorganization of spared pathways."],
          ["The word \"agency\" in the last sentence refers to ___.", ["feeling that one's movements are one's own", "a government organization", "the cost of the device"], "A sensação de que o passo é seu.", "The sense that a step is one's own."]
        ],
        { lines: [
            "A spinal cord injury rarely destroys the machinery of walking [[1]].",
            "What is lost is the communication [[2]] them.",
            "He had sustained a cervical injury that left him [[3]] chronic tetraplegia.",
            "The earlier system relied on preset sequences that he had to time his movements [[4]].",
            "Signals are transmitted to a portable unit, [[5]] algorithms translate them into intentions.",
            "The interface could be calibrated [[6]] minutes.",
            "He could walk with crutches even when the interface was switched [[7]].",
            "[[8]], the study demonstrates that bypassing an injury can restore movement."
          ],
          answers: { 1: "itself", 2: "between", 3: "with", 4: "to", 5: "where", 6: "within", 7: "off", 8: ["Nonetheless", "Nevertheless", "However", "Still"] },
          why: {
            1: ["Pronome enfático — itself (em si).", "Emphatic pronoun — itself."],
            2: ["Between them — entre eles.", "Between them."],
            3: ["Leave someone with — deixar alguém com.", "Leave someone with."],
            4: ["Time something to — sincronizar com.", "Time something to."],
            5: ["Where — onde (relativo de lugar).", "Where (relative of place)."],
            6: ["Within minutes — em poucos minutos.", "Within minutes."],
            7: ["Switched off — desligado.", "Switched off."],
            8: ["Contraste — Nonetheless, Nevertheless.", "Contrast — Nonetheless, Nevertheless."]
          } },
        { lines: [
            "The bridge [[1]] communication between brain and spinal cord.",
            "His injury left him with chronic [[2]].",
            "The new interface removed a major [[3]].",
            "He regained [[4]] control over his legs.",
            "The system remained [[5]] for more than a year.",
            "The hardware is still [[6]] and costly."
          ],
          hint: { 1: "ESTABLISH", 2: "TETRAPLEGIC", 3: "CONSTRAIN", 4: "VOLUNTEER", 5: "RELY", 6: "BULK" },
          answers: { 1: "re-established", 2: "tetraplegia", 3: "constraint", 4: "voluntary", 5: "reliable", 6: "bulky" },
          why: {
            1: ["Re- + establish, no passado — re-established.", "Re- + establish, past — re-established."],
            2: ["Substantivo — tetraplegia.", "Noun — tetraplegia."],
            3: ["Substantivo de constrain — constraint.", "Noun from constrain — constraint."],
            4: ["Adjetivo — voluntary.", "Adjective — voluntary."],
            5: ["Rely + -able — reliable.", "Rely + -able — reliable."],
            6: ["Adjetivo de bulk: -Y — bulky.", "Adjective from bulk: -Y — bulky."]
          } },
        { lines: [
            ["The injury destroyed the communication, not the machinery of walking.", "RATHER", "The injury destroyed the communication [[1]] machinery of walking."],
            ["He had to adapt his movements to the preset sequences.", "TIME", "He had [[2]] movements to the preset sequences."],
            ["It took only minutes to calibrate the interface.", "WITHIN", "The interface could be [[3]] minutes."],
            ["Even with the interface off, he could walk with crutches.", "SWITCHED", "He could walk with crutches even when the interface [[4]]."],
            ["Although the study has limitations, it is an important demonstration.", "DESPITE", "The study is an important demonstration [[5]] limitations."]
          ],
          answers: {
            1: ["rather than the"],
            2: ["to time his"],
            3: ["calibrated within"],
            4: ["was switched off", "had been switched off"],
            5: ["despite its"]
          },
          why: {
            1: ["Rather than — em vez de.", "Rather than."],
            2: ["Have to + time.", "Have to + time."],
            3: ["Within + tempo.", "Within + time period."],
            4: ["Passiva: was switched off.", "Passive: was switched off."],
            5: ["Despite + substantivo.", "Despite + noun."]
          } }
      ]
    },
    C1: {
      text: `
<h2>Bypassing the lesion: what a single patient can and cannot tell us</h2>
<p>For decades, the dominant intuition about spinal cord injury was that recovery would depend on regenerating severed axons — a biological problem that has proved stubbornly resistant to solution. The brain–spine interface reported in Nature in May 2023 by Lorach, Courtine, Bloch and colleagues pursues a different logic: rather than repairing the lesion, it routes around it. In doing so, it reframes paralysis, at least in part, as an engineering problem of signal acquisition, decoding and delivery.</p>
<p>The architecture is elegant in conception, if demanding in execution. Two fully implanted WIMAGINE devices, developed by the French research centre CEA, record electrocorticographic signals from the sensorimotor cortex over the leg representation. A portable unit runs adaptive decoders that infer movement intentions — hip flexion, knee extension, ankle dorsiflexion — and modulate, with latencies short enough to feel instantaneous, epidural stimulation delivered through a paddle lead targeting the dorsal root entry zones that innervate the relevant muscles. The participant, Gert-Jan Oskam, a man in his late thirties when he was implanted, had lived with incomplete cervical tetraplegia for over a decade. Previous targeted stimulation had allowed him to step, but only by synchronizing himself with preprogrammed patterns; the interface inverted that relationship, so that the stimulation followed him.</p>
<p>Three findings stand out. First, the decoders could be calibrated in minutes and remained stable for over a year with home use, a nontrivial result for implanted neurotechnology. Second, control was fluid enough to permit stair climbing and walking on uneven terrain — tasks that expose the rigidity of preset stimulation. Third, and most intriguing, neurorehabilitation with the interface was associated with improvements that persisted with the device off, suggesting that coupling volitional cortical activity with spinal stimulation may promote plasticity in spared pathways.</p>
<p>Caution is nonetheless warranted. A single participant, with an incomplete injury and prior exposure to stimulation therapy, cannot establish generalizable efficacy; nor can a proof of concept resolve questions of long-term safety, device durability, cost or the intensive multidisciplinary support the protocol required. The more defensible claim is narrower but still remarkable: that agency over one's own movement, once lost, can in principle be restored by technology — and that the boundary between assistive devices and therapies that promote recovery may be less sharp than assumed.</p>`,
      vocab: [["to regenerate", "regenerar"], ["severed axon", "axônio rompido"], ["stubbornly", "teimosamente, persistentemente"], ["to route around", "contornar"], ["to reframe", "reformular"], ["signal acquisition", "aquisição de sinais"], ["electrocorticographic", "eletrocorticográfico"], ["sensorimotor cortex", "córtex sensório-motor"], ["decoder", "decodificador"], ["dorsiflexion", "dorsiflexão"], ["latency", "latência"], ["paddle lead", "eletrodo em placa"], ["to innervate", "inervar"], ["incomplete injury", "lesão incompleta"], ["to invert", "inverter"], ["nontrivial", "nada trivial"], ["volitional", "voluntário"], ["plasticity", "plasticidade"], ["warranted", "justificado"], ["generalizable efficacy", "eficácia generalizável"], ["assistive device", "dispositivo assistivo"]],
      task: {
        pt: `<p>Escreva um ensaio curto, de 250 a 300 palavras, em inglês. Pergunta: casos únicos e impressionantes, como o de Gert-Jan Oskam, ajudam ou atrapalham a medicina baseada em evidências quando chegam à imprensa?</p><p>Apresente os dois lados, use exemplos do texto, considere ao menos um contra-argumento e conclua com uma posição clara. Use registro formal.</p>`,
        en: `<p>Write a short essay of 250 to 300 words in English. Question: do single, spectacular cases like Gert-Jan Oskam's help or hinder evidence-based medicine when they reach the press?</p><p>Present both sides, use examples from the text, address at least one counterargument and end with a clear position. Use a formal register.</p>` },
      about: "on whether single spectacular cases help or hinder evidence-based medicine",
      ex: [
        [
          ["According to the first paragraph, the brain–spine interface differs from earlier approaches because it ___.", ["goes around the lesion instead of repairing it", "regenerates severed axons", "replaces the brain"], "Contorna a lesão em vez de repará-la.", "It routes around the lesion instead of repairing it."],
          ["\"Elegant in conception, if demanding in execution\" means the system is ___.", ["simple in idea but hard to implement", "beautiful but useless", "cheap and easy"], "Ideia simples, execução difícil.", "Simple in idea, hard in practice."],
          ["The interface \"inverted that relationship\" because ___.", ["the stimulation now followed the patient", "the patient now followed the stimulation", "the brain stimulated the spine directly"], "Agora a estimulação segue o paciente.", "Now the stimulation follows the patient."],
          ["Stable decoding for over a year is described as ___.", ["a significant achievement", "a minor detail", "a failure"], "Resultado nada trivial.", "A nontrivial result."],
          ["The author says caution is needed mainly because ___.", ["one participant cannot prove general efficacy", "the patient did not improve", "the device was unsafe"], "Um participante não estabelece eficácia generalizável.", "One participant cannot establish generalizable efficacy."],
          ["The final sentence suggests that the line between assistance and therapy ___.", ["may be blurrier than people thought", "is very clear", "does not matter"], "Pode ser menos nítida do que se supunha.", "It may be less sharp than assumed."]
        ],
        { lines: [
            "Regenerating axons has proved stubbornly resistant [[1]] solution.",
            "[[2]] than repairing the lesion, the interface routes around it.",
            "[[3]] doing so, it reframes paralysis as an engineering problem.",
            "The architecture is elegant in conception, [[4]] demanding in execution.",
            "He had lived with tetraplegia [[5]] over a decade.",
            "Three findings stand [[6]].",
            "Caution is [[7]] warranted.",
            "A single participant cannot establish efficacy; [[8]] can a proof of concept resolve long-term safety."
          ],
          answers: { 1: "to", 2: "Rather", 3: "In", 4: "if", 5: "for", 6: "out", 7: ["nonetheless", "nevertheless", "still"], 8: "nor" },
          why: {
            1: ["Resistant to — resistente a.", "Resistant to."],
            2: ["Rather than — em vez de.", "Rather than."],
            3: ["In doing so — ao fazer isso.", "In doing so."],
            4: ["If — embora (concessivo).", "If — though (concessive)."],
            5: ["For + período.", "For + period."],
            6: ["Stand out — destacar-se.", "Stand out."],
            7: ["Nonetheless — ainda assim.", "Nonetheless."],
            8: ["Nor + inversão — tampouco.", "Nor + inversion."]
          } },
        { lines: [
            "Recovery was thought to depend on the [[1]] of severed axons.",
            "The system's [[2]] are short enough to feel instantaneous.",
            "Calibration took minutes, a [[3]] result.",
            "The interface allowed [[4]] control of movement.",
            "Coupling cortical activity with stimulation may promote [[5]].",
            "Questions about device [[6]] remain open."
          ],
          hint: { 1: "GENERATE", 2: "LATENT", 3: "TRIVIAL", 4: "VOLITION", 5: "PLASTIC", 6: "DURABLE" },
          answers: { 1: "regeneration", 2: "latencies", 3: "nontrivial", 4: "volitional", 5: "plasticity", 6: "durability" },
          why: {
            1: ["Re- + generation — regeneration.", "Re- + generation — regeneration."],
            2: ["Substantivo plural de latent — latencies.", "Plural noun from latent — latencies."],
            3: ["Non- + trivial — nontrivial.", "Non- + trivial — nontrivial."],
            4: ["Adjetivo de volition: -AL — volitional.", "Adjective from volition: -AL — volitional."],
            5: ["Substantivo de plastic: -ITY — plasticity.", "Noun from plastic: -ITY — plasticity."],
            6: ["Substantivo de durable: -ABILITY — durability.", "Noun from durable: -ABILITY — durability."]
          } },
        { lines: [
            ["Regenerating axons has turned out to be very difficult.", "PROVED", "Regenerating axons [[1]] difficult."],
            ["Instead of repairing the lesion, it goes around it.", "ROUTES", "Rather than repairing the lesion, [[2]] it."],
            ["The idea is elegant, although the execution is demanding.", "IF", "The system is elegant in conception, [[3]] execution."],
            ["The participant had been tetraplegic for more than ten years.", "LIVED", "The participant [[4]] for more than ten years."],
            ["We should be careful, however.", "WARRANTED", "[[5]], however."]
          ],
          answers: {
            1: ["has proved very", "has proved extremely", "has proved highly", "has proved to be very"],
            2: ["it routes around", "the interface routes around"],
            3: ["if demanding in"],
            4: ["had lived with tetraplegia"],
            5: ["Caution is warranted", "Caution is nonetheless warranted"]
          },
          why: {
            1: ["Prove + adjetivo — revelar-se.", "Prove + adjective — turn out to be."],
            2: ["Route around — contornar.", "Route around."],
            3: ["If — embora (concessivo).", "If — though (concessive)."],
            4: ["Live with + condição.", "Live with + condition."],
            5: ["Be warranted — ser justificado.", "Be warranted."]
          } }
      ]
    }
  }
};
