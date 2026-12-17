// Gerado por tools/build-readings.mjs a partir de tools/readings/internet-protocols.mjs. Não edite aqui: edite a fonte.
addLesson({
  id:"internet-protocols-b2",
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
  level:"B2",
  part:1,
  order:183,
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
    <h2>A network of networks</h2>
    <p>The internet has no single birthday, but it has a memorable first word. On 29 October 1969, a student programmer in Leonard Kleinrock's laboratory at UCLA attempted to log in remotely to a computer at the Stanford Research Institute. The receiving system crashed after two characters had been transmitted, so the first message ever sent over ARPANET was "LO". The full login succeeded about an hour later, and by the end of the year four sites were connected.</p>
    <p>ARPANET was funded by the U.S. Defense Department's Advanced Research Projects Agency, but its purpose was more prosaic than is often claimed: to allow researchers at different universities to share scarce and expensive computing resources. Its key technical choice was packet switching, an idea developed independently in the early 1960s by Paul Baran in the United States and Donald Davies in Britain, who coined the term "packet". Rather than reserving a dedicated circuit for the length of a call, as the telephone network did, data was broken into small, individually addressed units that could be routed independently and reassembled at the destination. The approach used network capacity far more efficiently, and it tolerated failures, since packets could simply be sent around a broken link.</p>
    <p>By the early 1970s, ARPANET was no longer the only packet network; there were experimental radio and satellite networks too, each with its own conventions. The challenge was to make them interoperate. In 1974, Vint Cerf and Bob Kahn published a design for doing exactly that, which evolved into the TCP/IP protocol suite. Its guiding principle was that the network itself should be simple, merely moving packets from one address to another, while the computers at the edges would handle reliability, error correction and applications. On 1 January 1983, ARPANET's hosts switched from the older Network Control Protocol to TCP/IP — the closest thing the internet has to a birth date.</p>
    <p>What turned this research infrastructure into a mass medium was the World Wide Web. Proposed by Tim Berners-Lee at CERN in 1989, it combined hypertext, a simple addressing scheme (the URL) and a protocol for retrieving documents (HTTP). Crucially, in 1993 CERN placed the Web software in the public domain, ensuring that anyone could build on it without paying royalties.</p>`,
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
      <tr><td>to log in remotely</td><td>fazer login remoto</td></tr>
      <tr><td>character</td><td>caractere</td></tr>
      <tr><td>to transmit</td><td>transmitir</td></tr>
      <tr><td>prosaic</td><td>prosaico, comum</td></tr>
      <tr><td>scarce</td><td>escasso</td></tr>
      <tr><td>computing resources</td><td>recursos computacionais</td></tr>
      <tr><td>to coin a term</td><td>cunhar um termo</td></tr>
      <tr><td>circuit</td><td>circuito</td></tr>
      <tr><td>individually addressed</td><td>endereçado individualmente</td></tr>
      <tr><td>to route</td><td>rotear</td></tr>
      <tr><td>to reassemble</td><td>remontar</td></tr>
      <tr><td>link</td><td>enlace, conexão</td></tr>
      <tr><td>to interoperate</td><td>interoperar</td></tr>
      <tr><td>protocol suite</td><td>conjunto de protocolos</td></tr>
      <tr><td>guiding principle</td><td>princípio norteador</td></tr>
      <tr><td>host</td><td>host, computador conectado</td></tr>
      <tr><td>mass medium</td><td>meio de comunicação de massa</td></tr>
      <tr><td>hypertext</td><td>hipertexto</td></tr>
      <tr><td>royalties</td><td>royalties, direitos</td></tr>
    </table>`,
  writing:{
    task:{
      pt:`<h3>Sua vez</h3><p>Escreva de 150 a 200 palavras em inglês, em dois parágrafos.</p><ol><li>Explique, com as suas palavras, o princípio de projeto do TCP/IP (rede simples, inteligência nas pontas) e por que ele ajudou a internet a crescer.</li><li>Dê a sua opinião: a decisão do CERN de liberar a Web foi tão importante quanto a tecnologia em si? Que tecnologia atual deveria ser aberta da mesma forma?</li></ol>`,
      en:`<h3>Your turn</h3><p>Write 150 to 200 words in English, in two paragraphs.</p><ol><li>Explain, in your own words, the design principle of TCP/IP (a simple network, intelligence at the edges) and why it helped the internet grow.</li><li>Give your opinion: was CERN's decision to release the Web as important as the technology itself? Which current technology should be opened up in the same way?</li></ol>`
    },
    prompt:`I am a Brazilian IT professional learning English, at level B2 (CEFR). Below is a short text I wrote in English about the origins of the internet.

Please:
1. Correct my mistakes, but do not rewrite my text. For each mistake, show what I wrote and the correct version.
2. Explain each mistake briefly, in English.
3. Check my networking vocabulary: tell me if any term would sound wrong or unusual to an English-speaking network engineer, and suggest the standard term.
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
          q:"The first message was \"LO\" because ___.",
          o:["the receiving system crashed","the student made a typing error","the network only accepted two letters"],
          a:0,
          why:{pt:"O sistema receptor travou depois de dois caracteres.", en:"The receiving system crashed after two characters."}
        },
        {
          q:"According to the text, ARPANET's real purpose was to ___.",
          o:["share scarce computing resources","survive a nuclear war between the superpowers","replace telephones"],
          a:0,
          why:{pt:"Compartilhar recursos escassos e caros.", en:"Share scarce and expensive computing resources."}
        },
        {
          q:"Donald Davies is credited with ___.",
          o:["inventing the term \"packet\"","sending the first message between UCLA and Stanford","creating the Web"],
          a:0,
          why:{pt:"Ele cunhou o termo packet.", en:"He coined the term packet."}
        },
        {
          q:"In the TCP/IP design, reliability is handled by ___.",
          o:["the computers at the edges","the network itself, at every point along the way","CERN"],
          a:0,
          why:{pt:"A rede é simples; as pontas cuidam da confiabilidade.", en:"The network is simple; the edges handle reliability."}
        },
        {
          q:"Placing the Web in the public domain mattered because ___.",
          o:["anyone could build on it without paying","it made the Web faster","it ended ARPANET"],
          a:0,
          why:{pt:"Qualquer um podia usar sem pagar royalties.", en:"Anyone could build on it without paying royalties."}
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
        "The receiving system crashed after two characters [[1]] been transmitted.",
        "Its purpose was more prosaic [[2]] is often claimed.",
        "[[3]] than reserving a dedicated circuit, data was broken into small units.",
        "Packets could [[4]] be sent around a broken link.",
        "By the early 1970s, ARPANET was no [[5]] the only packet network.",
        "Cerf and Kahn published a design for doing exactly [[6]].",
        "The network should merely move packets from one address to another, [[7]] the computers at the edges handle reliability.",
        "CERN placed the Web software in the public domain, ensuring that anyone could build [[8]] it."
      ],
      answers:{
        "1":["had"],
        "2":["than"],
        "3":["Rather"],
        "4":["simply"],
        "5":["longer"],
        "6":["that"],
        "7":["while","whereas"],
        "8":["on"]
      },
      why:{
        "1":{pt:"Past perfect: had been transmitted.", en:"Past perfect: had been transmitted."},
        "2":{pt:"Comparativo + than.", en:"Comparative + than."},
        "3":{pt:"Rather than — em vez de.", en:"Rather than — instead of."},
        "4":{pt:"Simply — simplesmente.", en:"Simply — just."},
        "5":{pt:"No longer — não mais.", en:"No longer — not anymore."},
        "6":{pt:"Do exactly that — fazer exatamente isso.", en:"Do exactly that."},
        "7":{pt:"Contraste — while, whereas.", en:"Contrast — while, whereas."},
        "8":{pt:"Build on — desenvolver a partir de.", en:"Build on — use as a foundation."}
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
        "Computing resources were [[1]] and expensive.",
        "Packet switching was developed [[2]] in two countries.",
        "Each packet was [[3]] addressed.",
        "Packet switching made far more [[4]] use of capacity.",
        "Different networks needed to [[5]].",
        "Engineers worked hard to [[6]] the protocols."
      ],
      hint:{"1":"SCARCITY", "2":"DEPEND", "3":"INDIVIDUAL", "4":"EFFICIENCY", "5":"OPERATE", "6":"STANDARD"},
      answers:{
        "1":["scarce"],
        "2":["independently"],
        "3":["individually"],
        "4":["efficient"],
        "5":["interoperate"],
        "6":["standardize","standardise"]
      },
      why:{
        "1":{pt:"Adjetivo de scarcity — scarce.", en:"Adjective from scarcity — scarce."},
        "2":{pt:"In- + depend + -ent + -ly — independently.", en:"In- + depend + -ent + -ly — independently."},
        "3":{pt:"Advérbio de individual — individually.", en:"Adverb from individual — individually."},
        "4":{pt:"Adjetivo de efficiency — efficient.", en:"Adjective from efficiency — efficient."},
        "5":{pt:"Prefixo inter- (entre) — interoperate.", en:"The prefix inter- (between) — interoperate."},
        "6":{pt:"Verbo de standard: -IZE — standardize.", en:"Verb from standard: -IZE — standardize."}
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
Não altere a palavra dada. Digite de duas a cinco palavras, contando a palavra dada. Formas contraídas contam como duas palavras (don't = do not).

Exemplo: The court did not accept the appeal. (REJECTED)
The appeal ___ the court.
Resposta: was rejected by`,
        en:`Complete the second sentence so that it has a similar meaning to the first sentence, using the word given in capitals.
Do not change the word given. Type between two and five words, including the word given. Contractions count as two words (don't = do not).

Example: The court did not accept the appeal. (REJECTED)
The appeal ___ the court.
Answer: was rejected by`
      },
      lines:[
        {src:"Two characters were transmitted, and then the system crashed.", key:"AFTER", text:"The system crashed [[1]] transmitted."},
        {src:"Its purpose was less dramatic than people often say.", key:"CLAIMED", text:"Its purpose was more prosaic [[2]]."},
        {src:"ARPANET was now one of several packet networks.", key:"LONGER", text:"ARPANET was [[3]] packet network."},
        {src:"The network did nothing except move packets.", key:"MERELY", text:"The network [[4]] packets."},
        {
          src:"Thanks to CERN's decision, anyone could build on the Web without paying.",
          key:"MADE",
          text:"CERN's decision [[5]] anyone to build on the Web without paying."
        }
      ],
      answers:{
        "1":["after two characters were","after two characters had been"],
        "2":["than is often claimed","than often claimed"],
        "3":["no longer the only"],
        "4":["merely moved","merely moves"],
        "5":["made it possible for"]
      },
      why:{
        "1":{pt:"After + oração — depois que.", en:"After + clause."},
        "2":{pt:"Than is often claimed — do que se costuma afirmar.", en:"Than is often claimed."},
        "3":{pt:"No longer — não mais.", en:"No longer — not anymore."},
        "4":{pt:"Merely — apenas, meramente.", en:"Merely — only."},
        "5":{pt:"Make it possible for someone to — possibilitar que.", en:"Make it possible for someone to."}
      }
    }
  ]
});
