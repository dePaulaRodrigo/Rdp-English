// Gerado por tools/build-readings.mjs a partir de tools/readings/spine-bridge.mjs. Não edite aqui: edite a fonte.
addLesson({
  id:"spine-bridge-c1",
  title:"A Bridge Made of Thoughts",
  kind:"reading",
  set:"spine-bridge",
  setTitle:"A Bridge Made of Thoughts",
  setSub:{
    pt:"A ponte digital entre cérebro e medula que fez um homem paralisado voltar a andar (2023)",
    en:"The digital bridge between brain and spine that let a paralyzed man walk again (2023)"
  },
  setSum:{
    pt:"Em maio de 2023, uma equipe da Suíça e da França publicou na Nature o caso de Gert-Jan Oskam, paralisado desde um acidente de bicicleta em 2011. Dois implantes, um no crânio e outro sobre a medula espinhal, ligados por algoritmos de inteligência artificial, permitiram que ele voltasse a ficar de pé, andar e subir escadas apenas pensando no movimento. O texto explica a técnica, os resultados e os limites dessa \"ponte digital\".",
    en:"In May 2023, a team from Switzerland and France published in Nature the case of Gert-Jan Oskam, paralyzed since a cycling accident in 2011. Two implants, one in the skull and one over the spinal cord, connected by artificial intelligence algorithms, allowed him to stand, walk and climb stairs again just by thinking about the movement. The text explains the technique, the results and the limits of this \"digital bridge\"."
  },
  year:2023,
  area:"medicina",
  icon:"🚶",
  color:"#e4f1ee",
  level:"C1",
  part:1,
  order:674,
  tags:[
    "medicine",
    "medicina",
    "spinal cord injury",
    "lesão medular",
    "paralysis",
    "paralisia",
    "brain-computer interface",
    "interface cérebro-computador",
    "neurology",
    "neurologia",
    "rehabilitation",
    "reabilitação",
    "implant",
    "implante"
  ],
  explanation:`
    <h2>Bypassing the lesion: what a single patient can and cannot tell us</h2>
    <p>For decades, the dominant intuition about spinal cord injury was that recovery would depend on regenerating severed axons — a biological problem that has proved stubbornly resistant to solution. The brain–spine interface reported in Nature in May 2023 by Lorach, Courtine, Bloch and colleagues pursues a different logic: rather than repairing the lesion, it routes around it. In doing so, it reframes paralysis, at least in part, as an engineering problem of signal acquisition, decoding and delivery.</p>
    <p>The architecture is elegant in conception, if demanding in execution. Two fully implanted WIMAGINE devices, developed by the French research centre CEA, record electrocorticographic signals from the sensorimotor cortex over the leg representation. A portable unit runs adaptive decoders that infer movement intentions — hip flexion, knee extension, ankle dorsiflexion — and modulate, with latencies short enough to feel instantaneous, epidural stimulation delivered through a paddle lead targeting the dorsal root entry zones that innervate the relevant muscles. The participant, Gert-Jan Oskam, a man in his late thirties when he was implanted, had lived with incomplete cervical tetraplegia for over a decade. Previous targeted stimulation had allowed him to step, but only by synchronizing himself with preprogrammed patterns; the interface inverted that relationship, so that the stimulation followed him.</p>
    <p>Three findings stand out. First, the decoders could be calibrated in minutes and remained stable for over a year with home use, a nontrivial result for implanted neurotechnology. Second, control was fluid enough to permit stair climbing and walking on uneven terrain — tasks that expose the rigidity of preset stimulation. Third, and most intriguing, neurorehabilitation with the interface was associated with improvements that persisted with the device off, suggesting that coupling volitional cortical activity with spinal stimulation may promote plasticity in spared pathways.</p>
    <p>Caution is nonetheless warranted. A single participant, with an incomplete injury and prior exposure to stimulation therapy, cannot establish generalizable efficacy; nor can a proof of concept resolve questions of long-term safety, device durability, cost or the intensive multidisciplinary support the protocol required. The more defensible claim is narrower but still remarkable: that agency over one's own movement, once lost, can in principle be restored by technology — and that the boundary between assistive devices and therapies that promote recovery may be less sharp than assumed.</p>`,
  credit:{
    pt:"Texto escrito pelo Claude (IA) para o Four Words, a partir das fontes abaixo.",
    en:"Text written by Claude (AI) for Four Words, based on the sources below."
  },
  sources:[
    {
      title:"Lorach et al. — Walking naturally after spinal cord injury using a brain–spine interface, Nature (2023)",
      url:"https://doi.org/10.1038/s41586-023-06094-5"
    },
    {
      title:"EPFL — Thought-controlled walking again after spinal cord injury (2023)",
      url:"https://actu.epfl.ch/news/thought-controlled-walking-again-after-spinal-co-3/"
    },
    {
      title:"CEA — Brain Computer Interface (BCI) enables thought-controlled walking after spinal cord injury (2023)",
      url:"https://www.cea.fr/english/Pages/News/brain-computer-interface-enables-thought-controlled-walking-after-spinal-cord-injury.aspx"
    },
    {
      title:"IEEE Spectrum — This Brain-Spine Interface Sidesteps Spinal Cord Injuries (2023)",
      url:"https://spectrum.ieee.org/brain-spine-interface-2660724051"
    }
  ],
  vocab:`
    <h3>Glossary</h3>
    <table>
      <tr><th>English</th><th>Português</th></tr>
      <tr><td>to regenerate</td><td>regenerar</td></tr>
      <tr><td>severed axon</td><td>axônio rompido</td></tr>
      <tr><td>stubbornly</td><td>teimosamente, persistentemente</td></tr>
      <tr><td>to route around</td><td>contornar</td></tr>
      <tr><td>to reframe</td><td>reformular</td></tr>
      <tr><td>signal acquisition</td><td>aquisição de sinais</td></tr>
      <tr><td>electrocorticographic</td><td>eletrocorticográfico</td></tr>
      <tr><td>sensorimotor cortex</td><td>córtex sensório-motor</td></tr>
      <tr><td>decoder</td><td>decodificador</td></tr>
      <tr><td>dorsiflexion</td><td>dorsiflexão</td></tr>
      <tr><td>latency</td><td>latência</td></tr>
      <tr><td>paddle lead</td><td>eletrodo em placa</td></tr>
      <tr><td>to innervate</td><td>inervar</td></tr>
      <tr><td>incomplete injury</td><td>lesão incompleta</td></tr>
      <tr><td>to invert</td><td>inverter</td></tr>
      <tr><td>nontrivial</td><td>nada trivial</td></tr>
      <tr><td>volitional</td><td>voluntário</td></tr>
      <tr><td>plasticity</td><td>plasticidade</td></tr>
      <tr><td>warranted</td><td>justificado</td></tr>
      <tr><td>generalizable efficacy</td><td>eficácia generalizável</td></tr>
      <tr><td>assistive device</td><td>dispositivo assistivo</td></tr>
    </table>`,
  writing:{
    task:{
      pt:`<h3>Sua vez</h3><p>Escreva um ensaio curto, de 250 a 300 palavras, em inglês. Pergunta: casos únicos e impressionantes, como o de Gert-Jan Oskam, ajudam ou atrapalham a medicina baseada em evidências quando chegam à imprensa?</p><p>Apresente os dois lados, use exemplos do texto, considere ao menos um contra-argumento e conclua com uma posição clara. Use registro formal.</p>`,
      en:`<h3>Your turn</h3><p>Write a short essay of 250 to 300 words in English. Question: do single, spectacular cases like Gert-Jan Oskam's help or hinder evidence-based medicine when they reach the press?</p><p>Present both sides, use examples from the text, address at least one counterargument and end with a clear position. Use a formal register.</p>`
    },
    prompt:`I am a Brazilian doctor learning English, at level C1 (CEFR). Below is a short essay I wrote in English on whether single spectacular cases help or hinder evidence-based medicine.

Please:
1. Correct my mistakes, but do not rewrite my text. For each mistake, show what I wrote and the correct version.
2. Explain each mistake briefly, in English.
3. Comment on register and style: point out phrases that sound unnatural, too informal or translated from Portuguese, and suggest how a medical journal commentary would phrase them.
4. Tell me my three most frequent types of mistakes.
5. Estimate my CEFR level based on this text.

Do not change my ideas or my opinion, and do not add arguments of your own. My text:

`
  },
  exercises:[
    {
      id:"comprehension", rev:1,
      title:"Close Reading",
      type:"mc",
      reveal:"end",
      instructions:{
        pt:"Escolha a opção certa de acordo com o texto. A correção aparece no final.",
        en:"Choose the correct option according to the text. You will see the answers at the end."
      },
      items:[
        {
          q:"According to the first paragraph, the brain–spine interface differs from earlier approaches because it ___.",
          o:["goes around the lesion instead of repairing it","regenerates severed axons in the spinal cord","replaces part of the brain with a computer"],
          a:0,
          why:{pt:"Contorna a lesão em vez de repará-la.", en:"It routes around the lesion instead of repairing it."}
        },
        {
          q:"\"Elegant in conception, if demanding in execution\" means the system is ___.",
          o:["simple in idea but hard to implement","beautiful to look at but of little use","cheap to make and easy to install"],
          a:0,
          why:{pt:"Ideia simples, execução difícil.", en:"Simple in idea, hard in practice."}
        },
        {
          q:"The interface \"inverted that relationship\" because ___.",
          o:[
            "the stimulation now followed the patient",
            "the patient now followed the stimulation",
            "the brain stimulated the spine directly"
          ],
          a:0,
          why:{pt:"Agora a estimulação segue o paciente.", en:"Now the stimulation follows the patient."}
        },
        {
          q:"Stable decoding for over a year is described as ___.",
          o:["a significant achievement","a minor technical detail","a disappointing failure"],
          a:0,
          why:{pt:"Resultado nada trivial.", en:"A nontrivial result."}
        },
        {
          q:"The author says caution is needed mainly because ___.",
          o:["one participant cannot prove general efficacy","the patient showed almost no improvement","the device turned out to be unsafe"],
          a:0,
          why:{pt:"Um participante não estabelece eficácia generalizável.", en:"One participant cannot establish generalizable efficacy."}
        },
        {
          q:"The final sentence suggests that the line between assistance and therapy ___.",
          o:["may be blurrier than people thought","is perfectly clear in this case","has no practical importance"],
          a:0,
          why:{pt:"Pode ser menos nítida do que se supunha.", en:"It may be less sharp than assumed."}
        }
      ]
    },
    {
      id:"open-cloze",
      title:"Open Cloze",
      type:"gap",
      layout:"text",
      input:"type",
      instructions:{
        pt:`Leia o texto e pense na palavra que melhor completa cada lacuna. Digite uma só palavra em cada lacuna; não há opções para escolher.
As palavras que faltam costumam ser palavras gramaticais curtas (preposições, artigos, pronomes, verbos auxiliares, conectivos) ou parte de uma expressão fixa. Leia a frase inteira antes de responder: as palavras depois da lacuna muitas vezes decidem a resposta.

Exemplo: The court ruled ___ favor of the company.
Resposta: in`,
        en:`Read the text and think of the word that best fits each gap. Type one word only in each gap; there are no options to choose from.
The missing words are usually short grammar words (prepositions, articles, pronouns, auxiliary verbs, linking words) or part of a fixed expression. Read the whole sentence before you answer: the words after the gap often decide the answer.

Example: The court ruled ___ favor of the company.
Answer: in`
      },
      lines:[
        "Regenerating axons has proved stubbornly resistant [[1]] solution.",
        "[[2]] than repairing the lesion, the interface routes around it.",
        "[[3]] doing so, it reframes paralysis as an engineering problem.",
        "The architecture is elegant in conception, [[4]] demanding in execution.",
        "He had lived with tetraplegia [[5]] over a decade.",
        "Three findings stand [[6]].",
        "Caution is [[7]] warranted.",
        "A single participant cannot establish efficacy; [[8]] can a proof of concept resolve long-term safety."
      ],
      answers:{
        "1":["to"],
        "2":["Rather"],
        "3":["In"],
        "4":["if"],
        "5":["for"],
        "6":["out"],
        "7":["nonetheless","nevertheless","still"],
        "8":["nor"]
      },
      why:{
        "1":{pt:"Resistant to — resistente a.", en:"Resistant to."},
        "2":{pt:"Rather than — em vez de.", en:"Rather than."},
        "3":{pt:"In doing so — ao fazer isso.", en:"In doing so."},
        "4":{pt:"If — embora (concessivo).", en:"If — though (concessive)."},
        "5":{pt:"For + período.", en:"For + period."},
        "6":{pt:"Stand out — destacar-se.", en:"Stand out."},
        "7":{pt:"Nonetheless — ainda assim.", en:"Nonetheless."},
        "8":{pt:"Nor + inversão — tampouco.", en:"Nor + inversion."}
      }
    },
    {
      id:"word-formation",
      title:"Word Formation",
      type:"gap",
      layout:"text",
      input:"type",
      instructions:{
        pt:`Leia o texto. Ao lado de cada lacuna há uma palavra em maiúsculas. Transforme essa palavra para que ela caiba na lacuna e digite a forma nova.
Pode ser preciso mudar a classe da palavra (substantivo, verbo, adjetivo ou advérbio), acrescentar um prefixo (un-, in-, dis-, mis-), acrescentar um sufixo (-tion, -ment, -ful, -ly) ou passá-la para o plural. Confira se a frase pede um sentido positivo ou negativo. Digite uma só palavra.

Exemplo: Many lawyers thought the new rule was ___. (FAIR)
Resposta: unfair`,
        en:`Read the text. Next to each gap there is a word in capitals. Change that word so that it fits the gap, and type the new form.
You may need to change the word class (noun, verb, adjective or adverb), add a prefix (un-, in-, dis-, mis-), add a suffix (-tion, -ment, -ful, -ly) or make it plural. Check whether the sentence needs a positive or a negative meaning. Type one word only.

Example: Many lawyers thought the new rule was ___. (FAIR)
Answer: unfair`
      },
      lines:[
        "Recovery was thought to depend on the [[1]] of severed axons.",
        "The system's [[2]] are short enough to feel instantaneous.",
        "Calibration took minutes, a [[3]] result.",
        "The interface allowed [[4]] control of movement.",
        "Coupling cortical activity with stimulation may promote [[5]].",
        "Questions about device [[6]] remain open."
      ],
      hint:{"1":"GENERATE", "2":"LATENT", "3":"TRIVIAL", "4":"VOLITION", "5":"PLASTIC", "6":"DURABLE"},
      answers:{
        "1":["regeneration"],
        "2":["latencies"],
        "3":["nontrivial"],
        "4":["volitional"],
        "5":["plasticity"],
        "6":["durability"]
      },
      why:{
        "1":{pt:"Re- + generation — regeneration.", en:"Re- + generation — regeneration."},
        "2":{pt:"Substantivo plural de latent — latencies.", en:"Plural noun from latent — latencies."},
        "3":{pt:"Non- + trivial — nontrivial.", en:"Non- + trivial — nontrivial."},
        "4":{pt:"Adjetivo de volition: -AL — volitional.", en:"Adjective from volition: -AL — volitional."},
        "5":{pt:"Substantivo de plastic: -ITY — plasticity.", en:"Noun from plastic: -ITY — plasticity."},
        "6":{pt:"Substantivo de durable: -ABILITY — durability.", en:"Noun from durable: -ABILITY — durability."}
      }
    },
    {
      id:"transformation",
      title:"Key Word Transformation",
      type:"gap",
      layout:"transform",
      input:"type",
      instructions:{
        pt:`Complete a segunda frase para que ela tenha sentido semelhante ao da primeira, usando a palavra dada em maiúsculas.
Não altere a palavra dada. Digite de três a seis palavras, contando a palavra dada. Formas contraídas contam como duas palavras (don't = do not).

Exemplo: The court did not accept the appeal. (REJECTED)
The appeal ___ the court.
Resposta: was rejected by`,
        en:`Complete the second sentence so that it has a similar meaning to the first sentence, using the word given in capitals.
Do not change the word given. Type between three and six words, including the word given. Contractions count as two words (don't = do not).

Example: The court did not accept the appeal. (REJECTED)
The appeal ___ the court.
Answer: was rejected by`
      },
      lines:[
        {src:"Regenerating axons has turned out to be very difficult.", key:"PROVED", text:"Regenerating axons [[1]] difficult."},
        {src:"Instead of repairing the lesion, it goes around it.", key:"ROUTES", text:"Rather than repairing the lesion, [[2]] it."},
        {
          src:"The idea is elegant, although the execution is demanding.",
          key:"IF",
          text:"The system is elegant in conception, [[3]] execution."
        },
        {
          src:"The participant had been tetraplegic for more than ten years.",
          key:"LIVED",
          text:"The participant [[4]] for more than ten years."
        },
        {src:"We should be careful, however.", key:"WARRANTED", text:"[[5]], however."}
      ],
      answers:{
        "1":["has proved very","has proved extremely","has proved highly","has proved to be very"],
        "2":["it routes around","the interface routes around"],
        "3":["if demanding in"],
        "4":["had lived with tetraplegia"],
        "5":["Caution is warranted","Caution is nonetheless warranted"]
      },
      why:{
        "1":{pt:"Prove + adjetivo — revelar-se.", en:"Prove + adjective — turn out to be."},
        "2":{pt:"Route around — contornar.", en:"Route around."},
        "3":{pt:"If — embora (concessivo).", en:"If — though (concessive)."},
        "4":{pt:"Live with + condição.", en:"Live with + condition."},
        "5":{pt:"Be warranted — ser justificado.", en:"Be warranted."}
      }
    }
  ]
});
