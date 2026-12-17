// Gerado por tools/build-readings.mjs a partir de tools/readings/internet-protocols.mjs. Não edite aqui: edite a fonte.
addLesson({
  id:"internet-protocols-c1",
  title:"\"LO\": How the Internet Began",
  kind:"reading",
  set:"internet-protocols",
  setTitle:"\"LO\": How the Internet Began",
  setSub:{pt:"Da ARPANET (1969) ao TCP/IP (1983) e à Web (1989)", en:"From ARPANET (1969) to TCP/IP (1983) and the Web (1989)"},
  setSum:{
    pt:"Em 29 de outubro de 1969, um computador da UCLA tentou enviar a palavra LOGIN a outro, em Stanford, e travou depois de duas letras. Assim começou a ARPANET. O texto conta como a comutação de pacotes, o TCP/IP e a World Wide Web transformaram uma rede de pesquisa na internet, e desfaz um mito comum sobre a sua origem.",
    en:"On 29 October 1969, a computer at UCLA tried to send the word LOGIN to another one at Stanford and crashed after two letters. That was the start of ARPANET. The text tells how packet switching, TCP/IP and the World Wide Web turned a research network into the internet, and corrects a common myth about its origins."
  },
  year:1969,
  area:"ti",
  icon:"🌐",
  color:"#e3edf9",
  level:"C1",
  part:1,
  order:184,
  tags:[
    "IT",
    "TI",
    "internet",
    "ARPANET",
    "TCP/IP",
    "packet switching",
    "comutação de pacotes",
    "networks",
    "redes",
    "protocol",
    "protocolo",
    "World Wide Web",
    "history of computing"
  ],
  explanation:`
    <h2>Dumb networks, smart edges: the design choices behind the internet</h2>
    <p>Popular histories of the internet tend to open with a myth and a mishap. The mishap is genuine: on 29 October 1969, when a UCLA student attempted a remote login to the Stanford Research Institute, the receiving machine crashed after two characters, making "LO" the inaugural message of ARPANET. The myth is that ARPANET was designed to survive a nuclear war. Its own architects have repeatedly rejected this account. The network's purpose was resource sharing among ARPA-funded researchers; the association with nuclear survivability derives from earlier, separate work by Paul Baran at RAND on resilient communications, which happened to share ARPANET's core technique.</p>
    <p>That technique, packet switching, embodied a choice that would prove decisive. Telephone networks allocated an end-to-end circuit for the duration of a call, an approach that wastes capacity on bursty computer traffic. Packet switching instead fragments data into independently routed units, multiplexing many conversations over the same links and degrading gracefully when components fail. Donald Davies at Britain's National Physical Laboratory arrived at the same idea independently and supplied its name.</p>
    <p>The more consequential decision came with internetworking. By the early 1970s, heterogeneous packet networks — terrestrial, radio, satellite — each followed their own conventions. Vint Cerf and Bob Kahn's 1974 design, later refined into TCP/IP, did not attempt to make them uniform. Instead, it asked very little of any network: merely that it make a best effort to deliver datagrams. Reliability, ordering and flow control were pushed to the hosts at the edges. This minimalism, later articulated as the end-to-end principle, meant that new networks could join with little effort and new applications could be deployed without anyone's permission — an openness that underlies email, the Web and much of what followed. The flag-day migration of ARPANET from NCP to TCP/IP on 1 January 1983 remains the most defensible candidate for the internet's birth date.</p>
    <p>The same openness explains the Web's rapid spread. Tim Berners-Lee's 1989 proposal at CERN layered hypertext, URLs and HTTP over the existing internet, and CERN's release of the software into the public domain in 1993 removed any licensing barrier. Yet the design choices that enabled such growth also have costs that the original engineers, working within a small community of trusted researchers, had little reason to anticipate. A network that delivers packets without inspecting them does not, by itself, authenticate senders, resist spam or prevent attacks, problems that have since been addressed by layers of additional technology rather than by any change to the core principle.</p>`,
  credit:{
    pt:"Texto escrito pelo Claude (IA) para o Four Words, a partir das fontes abaixo.",
    en:"Text written by Claude (AI) for Four Words, based on the sources below."
  },
  sources:[
    {
      title:"Internet Society — A Brief History of the Internet (Leiner, Cerf, Clark, Kahn, Kleinrock et al.)",
      url:"https://www.internetsociety.org/internet/history-internet/brief-history-internet/"
    },
    {
      title:"Internet Society — A Brief History of the Internet & Related Networks (Vint Cerf)",
      url:"https://www.internetsociety.org/internet/history-internet/brief-history-internet-related-networks"
    },
    {title:"CERN — A short history of the Web", url:"https://home.cern/science/computing/birth-web/short-history-web"},
    {title:"UCLA Samueli — Kleinrock Internet History Center", url:"https://samueli.ucla.edu/internet50/"}
  ],
  vocab:`
    <h3>Glossary</h3>
    <table>
      <tr><th>English</th><th>Português</th></tr>
      <tr><td>mishap</td><td>contratempo, incidente</td></tr>
      <tr><td>inaugural</td><td>inaugural</td></tr>
      <tr><td>architect</td><td>arquiteto (projetista)</td></tr>
      <tr><td>survivability</td><td>capacidade de sobreviver</td></tr>
      <tr><td>resilient</td><td>resiliente</td></tr>
      <tr><td>to embody</td><td>incorporar, encarnar</td></tr>
      <tr><td>bursty traffic</td><td>tráfego em rajadas</td></tr>
      <tr><td>to multiplex</td><td>multiplexar</td></tr>
      <tr><td>to degrade gracefully</td><td>degradar-se de forma suave</td></tr>
      <tr><td>internetworking</td><td>interconexão de redes</td></tr>
      <tr><td>heterogeneous</td><td>heterogêneo</td></tr>
      <tr><td>best effort</td><td>melhor esforço</td></tr>
      <tr><td>datagram</td><td>datagrama</td></tr>
      <tr><td>flow control</td><td>controle de fluxo</td></tr>
      <tr><td>end-to-end principle</td><td>princípio fim a fim</td></tr>
      <tr><td>flag day</td><td>data de virada</td></tr>
      <tr><td>licensing barrier</td><td>barreira de licenciamento</td></tr>
      <tr><td>to authenticate</td><td>autenticar</td></tr>
    </table>`,
  writing:{
    task:{
      pt:`<h3>Sua vez</h3><p>Escreva um ensaio curto, de 250 a 300 palavras, em inglês. Pergunta: o princípio fim a fim ainda é a escolha certa para a internet, diante de problemas como spam, ataques e desinformação?</p><p>Explique o princípio, apresente as vantagens e os custos, considere ao menos um contra-argumento e conclua com uma posição clara. Use registro formal.</p>`,
      en:`<h3>Your turn</h3><p>Write a short essay of 250 to 300 words in English. Question: is the end-to-end principle still the right choice for the internet, given problems such as spam, attacks and disinformation?</p><p>Explain the principle, present its advantages and costs, address at least one counterargument and end with a clear position. Use a formal register.</p>`
    },
    prompt:`I am a Brazilian IT professional learning English, at level C1 (CEFR). Below is a short essay I wrote in English on whether the end-to-end principle is still the right choice for the internet.

Please:
1. Correct my mistakes, but do not rewrite my text. For each mistake, show what I wrote and the correct version.
2. Explain each mistake briefly, in English.
3. Comment on register and style: point out phrases that sound unnatural, too informal or translated from Portuguese, and suggest how a technical article would phrase them.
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
          q:"According to the text, the nuclear-war story ___.",
          o:["confuses ARPANET with separate research by Baran","is confirmed by the people who designed ARPANET","was invented by journalists in October 1969"],
          a:0,
          why:{pt:"Vem do trabalho de Baran na RAND, separado da ARPANET.", en:"It comes from Baran's separate work at RAND."}
        },
        {
          q:"Packet switching suits computer traffic because such traffic is ___.",
          o:["bursty","constant","always urgent"],
          a:0,
          why:{pt:"Tráfego em rajadas desperdiça circuitos dedicados.", en:"Bursty traffic wastes dedicated circuits."}
        },
        {
          q:"Cerf and Kahn's design asked networks only to ___.",
          o:["make a best effort to deliver packets","guarantee that no packet is ever lost","use the same hardware everywhere"],
          a:0,
          why:{pt:"Apenas o melhor esforço de entrega.", en:"Only a best effort to deliver."}
        },
        {
          q:"One advantage of the end-to-end principle is that ___.",
          o:["new applications need no one's permission","the network stops most spam automatically","every network becomes exactly the same"],
          a:0,
          why:{pt:"Novas aplicações sem pedir permissão.", en:"New applications without anyone's permission."}
        },
        {
          q:"The author suggests that the original engineers ___.",
          o:["did not foresee security problems because they trusted each other","were warned about security problems but chose to ignore them","designed the network from the start to check who users were"],
          a:0,
          why:{pt:"Comunidade pequena de pesquisadores confiáveis.", en:"A small community of trusted researchers."}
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
        "Popular histories tend to open [[1]] a myth and a mishap.",
        "The association with survivability derives [[2]] earlier work by Paul Baran.",
        "Baran's work happened to share ARPANET's core technique, [[3]] the networks had different goals.",
        "Packet switching degrades gracefully [[4]] components fail.",
        "The design did not attempt to make the networks uniform. [[5]], it asked very little of any network.",
        "Reliability and flow control were pushed [[6]] the hosts at the edges.",
        "The flag day remains the most defensible candidate [[7]] the internet's birth date.",
        "Such problems have been addressed by additional technology rather than by any change [[8]] the core principle."
      ],
      answers:{
        "1":["with"],
        "2":["from"],
        "3":["although","though","even though"],
        "4":["when"],
        "5":["Instead"],
        "6":["to"],
        "7":["for"],
        "8":["to"]
      },
      why:{
        "1":{pt:"Open with — começar com.", en:"Open with — begin with."},
        "2":{pt:"Derive from — derivar de.", en:"Derive from."},
        "3":{pt:"Concessão — although, though.", en:"Concession — although, though."},
        "4":{pt:"When — quando.", en:"When."},
        "5":{pt:"Instead — em vez disso.", en:"Instead — as an alternative."},
        "6":{pt:"Push something to — transferir para.", en:"Push something to — move it to."},
        "7":{pt:"Candidate for — candidato a.", en:"Candidate for."},
        "8":{pt:"A change to — uma mudança em.", en:"A change to."}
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
        "ARPANET's architects have [[1]] rejected the nuclear-war story.",
        "Baran worked on [[2]] communications.",
        "Dedicated circuits are [[3]] for computer traffic.",
        "Early packet networks were highly [[4]].",
        "The [[5]] of TCP/IP made it easy for new networks to join.",
        "Spam and attacks were hard to [[6]] in the 1970s."
      ],
      hint:{"1":"REPEAT", "2":"RESILIENCE", "3":"WASTE", "4":"HETEROGENEITY", "5":"MINIMAL", "6":"ANTICIPATION"},
      answers:{
        "1":["repeatedly"],
        "2":["resilient"],
        "3":["wasteful"],
        "4":["heterogeneous"],
        "5":["minimalism"],
        "6":["anticipate"]
      },
      why:{
        "1":{pt:"Advérbio de repeat — repeatedly.", en:"Adverb from repeat — repeatedly."},
        "2":{pt:"Adjetivo de resilience — resilient.", en:"Adjective from resilience — resilient."},
        "3":{pt:"Adjetivo de waste: -FUL — wasteful.", en:"Adjective from waste: -FUL — wasteful."},
        "4":{pt:"Adjetivo de heterogeneity — heterogeneous.", en:"Adjective from heterogeneity — heterogeneous."},
        "5":{pt:"Substantivo de minimal: -ISM — minimalism.", en:"Noun from minimal: -ISM — minimalism."},
        "6":{pt:"Verbo de anticipation — anticipate.", en:"Verb from anticipation — anticipate."}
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
        {
          src:"ARPANET's own designers have often denied the nuclear-war story.",
          key:"REJECTED",
          text:"The nuclear-war story [[1]] by ARPANET's own designers."
        },
        {
          src:"Baran's work and ARPANET used the same core technique by coincidence.",
          key:"HAPPENED",
          text:"Baran's work [[2]] ARPANET's core technique."
        },
        {src:"Cerf and Kahn did not try to make the networks uniform.", key:"ATTEMPT", text:"Cerf and Kahn made [[3]] the networks uniform."},
        {src:"Nobody needed permission to deploy new applications.", key:"WITHOUT", text:"New applications could be deployed [[4]]."},
        {
          src:"The engineers had little reason to expect these problems.",
          key:"ANTICIPATE",
          text:"The engineers had little reason [[5]] problems."
        }
      ],
      answers:{
        "1":[
          "has repeatedly been rejected",
          "has been repeatedly rejected",
          "has often been rejected",
          "has been rejected repeatedly"
        ],
        "2":["happened to share"],
        "3":["no attempt to make"],
        "4":[
          "without anyone's permission",
          "without anybody's permission",
          "without asking for permission",
          "without asking anyone's permission"
        ],
        "5":["to anticipate these","to anticipate such","to anticipate the"]
      },
      why:{
        "1":{pt:"Passiva no present perfect com advérbio.", en:"Present perfect passive with an adverb."},
        "2":{pt:"Happen to + verbo — por acaso.", en:"Happen to + verb — by chance."},
        "3":{pt:"Make no attempt to — não tentar.", en:"Make no attempt to — not try to."},
        "4":{pt:"Without anyone's permission — sem permissão de ninguém.", en:"Without anyone's permission."},
        "5":{pt:"Have reason to + verbo — ter motivo para.", en:"Have reason to + verb."}
      }
    }
  ]
});
