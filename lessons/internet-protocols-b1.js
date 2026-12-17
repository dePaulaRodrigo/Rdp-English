// Gerado por tools/build-readings.mjs a partir de tools/readings/internet-protocols.mjs. Não edite aqui: edite a fonte.
addLesson({
  id:"internet-protocols-b1",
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
  level:"B1",
  part:1,
  order:182,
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
    <h2>From ARPANET to the internet</h2>
    <p>In the late 1960s, the U.S. Advanced Research Projects Agency (ARPA) wanted its researchers to share expensive computers that were far apart. The solution was a new kind of network, ARPANET. On the evening of 29 October 1969, a student programmer at UCLA, working in Leonard Kleinrock's laboratory, tried to log in to a computer at the Stanford Research Institute. The system crashed after the letters "L" and "O", but the connection worked about an hour later. By December, four computers were connected.</p>
    <p>ARPANET used a technique called packet switching. Instead of opening a dedicated line between two computers, as telephone networks did, it divided each message into small blocks called packets. Each packet traveled separately and could take a different route, and the packets were put back together at the destination. If one line failed, the packets could go another way.</p>
    <p>In the 1970s, other packet networks appeared, using radio and satellites, but they could not communicate with each other. In 1974, Vint Cerf and Bob Kahn published a design for connecting different networks into one "network of networks". Their ideas became two protocols: the Transmission Control Protocol (TCP), which makes sure all the data arrives correctly and in order, and the Internet Protocol (IP), which gives every computer an address and moves packets between networks. On 1 January 1983, ARPANET officially switched to TCP/IP.</p>
    <p>The internet was still difficult to use for most people. That changed after 1989, when Tim Berners-Lee, at CERN in Switzerland, proposed the World Wide Web, a system of linked pages that anyone could read with a browser. In 1993, CERN made the Web software freely available, and the number of users exploded.</p>`,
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
      <tr><td>agency</td><td>agência</td></tr>
      <tr><td>to share</td><td>compartilhar</td></tr>
      <tr><td>far apart</td><td>distantes entre si</td></tr>
      <tr><td>to log in</td><td>entrar no sistema</td></tr>
      <tr><td>packet switching</td><td>comutação de pacotes</td></tr>
      <tr><td>dedicated line</td><td>linha dedicada</td></tr>
      <tr><td>packet</td><td>pacote</td></tr>
      <tr><td>route</td><td>rota</td></tr>
      <tr><td>destination</td><td>destino</td></tr>
      <tr><td>satellite</td><td>satélite</td></tr>
      <tr><td>network of networks</td><td>rede de redes</td></tr>
      <tr><td>address</td><td>endereço</td></tr>
      <tr><td>to switch to</td><td>migrar para</td></tr>
      <tr><td>linked pages</td><td>páginas interligadas</td></tr>
      <tr><td>browser</td><td>navegador</td></tr>
      <tr><td>freely available</td><td>disponível gratuitamente</td></tr>
    </table>`,
  writing:{
    task:{
      pt:`<h3>Sua vez</h3><p>Escreva um parágrafo de 80 a 120 palavras em inglês. Explique, com as suas palavras, o que é comutação de pacotes e qual é a função do TCP e do IP. Termine com a sua opinião: qual foi o passo mais importante para a internet chegar a todos — o TCP/IP ou a Web?</p><p>Dica: use conectores como <i>because, so, however, as a result</i>.</p>`,
      en:`<h3>Your turn</h3><p>Write a paragraph of 80 to 120 words in English. Explain, in your own words, what packet switching is and what TCP and IP do. End with your opinion: which was the most important step in bringing the internet to everyone — TCP/IP or the Web?</p><p>Tip: use linking words such as <i>because, so, however, as a result</i>.</p>`
    },
    prompt:`I am a Brazilian learner of English at level B1 (CEFR). Below is a paragraph I wrote in English about the origins of the internet.

Please:
1. Correct my mistakes, but do not rewrite my text. For each mistake, show what I wrote and the correct version.
2. Explain each mistake in one short sentence, in Brazilian Portuguese.
3. Point out one or two places where a more natural word or linking word would help, and explain why.
4. Tell me my three most frequent types of mistakes.
5. Estimate my CEFR level based on this text.

Do not change my ideas or my opinion, and do not add arguments of your own. My text:

`
  },
  exercises:[
    {
      id:"comprehension", rev:1,
      title:"Understanding the Text",
      type:"mc",
      instructions:{pt:"Escolha a opção certa de acordo com o texto.", en:"Choose the correct option according to the text."},
      items:[
        {
          q:"ARPA created ARPANET so that researchers could ___.",
          o:["share expensive computers","play games with each other","make cheaper phone calls"],
          a:0,
          why:{pt:"Compartilhar computadores caros e distantes.", en:"Share expensive computers that were far apart."}
        },
        {
          q:"Unlike telephone networks, ARPANET ___.",
          o:["divided messages into packets","opened a dedicated line for each message","worked only at night, when lines were free"],
          a:0,
          why:{pt:"Dividia as mensagens em pacotes.", en:"It divided messages into packets."}
        },
        {
          q:"In 1974, Cerf and Kahn proposed a way to ___.",
          o:["connect different networks","build faster computers","invent the Web"],
          a:0,
          why:{pt:"Uma rede de redes.", en:"A network of networks."}
        },
        {
          q:"TCP is responsible for ___.",
          o:["making sure data arrives correctly and in order","giving every computer on the network an address","creating and displaying pages on the Web"],
          a:0,
          why:{pt:"O TCP garante a entrega correta e em ordem.", en:"TCP makes sure data arrives correctly and in order."}
        },
        {
          q:"The number of Web users exploded after ___.",
          o:["CERN made the software freely available","ARPANET was finally closed down in 1990","Kleinrock left his laboratory at UCLA"],
          a:0,
          why:{pt:"Em 1993, o CERN liberou o software.", en:"In 1993, CERN made the software freely available."}
        }
      ]
    },
    {
      id:"vocabulary",
      title:"Networking Vocabulary in Context",
      type:"gap",
      layout:"text",
      instructions:{
        pt:"Complete o texto com as palavras do banco. Algumas palavras não se usam.",
        en:"Complete the text with the words in the bank. Some words are not used."
      },
      lines:[
        "ARPANET divided each message into small [[1]].",
        "Each packet could take a different [[2]] through the network.",
        "The packets were put back together at the [[3]].",
        "The Internet Protocol gives every computer an [[4]].",
        "On 1 January 1983, ARPANET [[5]] to TCP/IP.",
        "To read web pages, you need a [[6]]."
      ],
      bank:["packets","route","destination","address","switched","browser","password","cable","printer"],
      answers:{
        "1":["packets"],
        "2":["route"],
        "3":["destination"],
        "4":["address"],
        "5":["switched"],
        "6":["browser"]
      },
      why:{
        "1":{pt:"Packets — pacotes.", en:"Packets — small blocks of data."},
        "2":{pt:"Route — rota, caminho.", en:"Route — path."},
        "3":{pt:"Destination — destino.", en:"Destination."},
        "4":{pt:"IP address — endereço IP.", en:"IP address."},
        "5":{pt:"Switch to — migrar para.", en:"Switch to — change to."},
        "6":{pt:"Browser — navegador.", en:"Browser."}
      }
    },
    {
      id:"word-forms",
      title:"Word Formation",
      type:"gap",
      layout:"list",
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
        "ARPA wanted to make computing [[1]] for more researchers.",
        "The first [[2]] between the two computers failed.",
        "Packets travel [[3]] through the network.",
        "TCP checks that data arrives [[4]].",
        "The Web made the internet much easier to [[5]] for ordinary people.",
        "There was an [[6]] in the number of users."
      ],
      hint:{"1":"ACCESS", "2":"CONNECT", "3":"SEPARATE", "4":"CORRECT", "5":"NAVIGATION", "6":"EXPLODE"},
      answers:{
        "1":["accessible"],
        "2":["connection"],
        "3":["separately"],
        "4":["correctly"],
        "5":["navigate"],
        "6":["explosion"]
      },
      why:{
        "1":{pt:"Adjetivo de access: -IBLE — accessible.", en:"Adjective from access: -IBLE — accessible."},
        "2":{pt:"Substantivo de connect: -ION — connection.", en:"Noun from connect: -ION — connection."},
        "3":{pt:"Advérbio de separate: -LY — separately.", en:"Adverb from separate: -LY — separately."},
        "4":{pt:"Advérbio de correct: -LY — correctly.", en:"Adverb from correct: -LY — correctly."},
        "5":{pt:"Verbo de navigation — navigate.", en:"Verb from navigation — navigate."},
        "6":{pt:"Substantivo de explode — explosion.", en:"Noun from explode — explosion."}
      }
    },
    {
      id:"inference", rev:1,
      title:"Reading Between the Lines",
      type:"mc",
      reveal:"end",
      instructions:{
        pt:"Estas perguntas pedem conclusões a partir do texto. A correção aparece no final.",
        en:"These questions ask you to draw conclusions from the text. You will see the answers at the end."
      },
      items:[
        {
          q:"The fact that ARPANET's first message crashed the system suggests that ___.",
          o:["early networking technology was experimental","the student had typed the wrong password","Stanford's computer had been broken for weeks"],
          a:0,
          why:{pt:"Era uma tecnologia experimental.", en:"It was experimental technology."}
        },
        {
          q:"Packet switching made the network more reliable because ___.",
          o:["packets could avoid a broken line","packets were larger than messages","it ran on ordinary telephone lines"],
          a:0,
          why:{pt:"Se uma linha falhasse, os pacotes iam por outro caminho.", en:"If one line failed, packets could go another way."}
        },
        {
          q:"Cerf and Kahn's work was necessary because ___.",
          o:["different kinds of networks could not communicate","ARPANET was too slow for most of its users","very few researchers were using ARPANET"],
          a:0,
          why:{pt:"Redes de rádio, satélite e ARPANET não se falavam.", en:"Radio, satellite and ARPANET networks could not talk."}
        },
        {
          q:"The last paragraph suggests that the Web was important mainly because it ___.",
          o:["made the internet usable for ordinary people","replaced TCP/IP with a faster system","was invented in the United States"],
          a:0,
          why:{pt:"Tornou a internet fácil de usar.", en:"It made the internet easy to use."}
        }
      ]
    }
  ]
});
