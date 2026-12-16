// Gerado por tools/build-readings.mjs a partir de tools/readings/internet-protocols.mjs. Não edite aqui: edite a fonte.
addLesson({
  id:"internet-protocols-a2",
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
  level:"A2",
  part:1,
  order:181,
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
    <h2>The first message</h2>
    <p>On 29 October 1969, a student at the University of California, Los Angeles (UCLA) sat in front of a big computer. He wanted to send a message to another computer about 500 kilometers away, at a research institute near Stanford. The message was very short: the word LOGIN.</p>
    <p>He typed L. It arrived. He typed O. It arrived. Then he typed G, and the computer crashed. So the first message on the network was "LO". About an hour later, the full word arrived.</p>
    <p>This network was called ARPANET. At the end of 1969, it connected only four computers. In the following years, more universities joined it, and engineers created other networks too. But there was a problem: different networks could not talk to each other.</p>
    <p>The solution was a common set of rules, or protocols, called TCP/IP. On 1 January 1983, ARPANET started to use TCP/IP, and many people see this day as the birthday of the internet. A few years later, in 1989, Tim Berners-Lee, a British scientist working in Switzerland, invented the World Wide Web. The Web made the internet easy to use, and soon millions of people were online.</p>`,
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
      <tr><td>to send a message</td><td>enviar uma mensagem</td></tr>
      <tr><td>research institute</td><td>instituto de pesquisa</td></tr>
      <tr><td>to type</td><td>digitar</td></tr>
      <tr><td>to arrive</td><td>chegar</td></tr>
      <tr><td>to crash</td><td>travar</td></tr>
      <tr><td>network</td><td>rede</td></tr>
      <tr><td>to connect</td><td>conectar</td></tr>
      <tr><td>to join</td><td>entrar em, juntar-se a</td></tr>
      <tr><td>engineer</td><td>engenheiro</td></tr>
      <tr><td>set of rules</td><td>conjunto de regras</td></tr>
      <tr><td>protocol</td><td>protocolo</td></tr>
      <tr><td>birthday</td><td>aniversário, data de nascimento</td></tr>
      <tr><td>to invent</td><td>inventar</td></tr>
      <tr><td>online</td><td>conectado à internet</td></tr>
    </table>`,
  writing:{
    task:{
      pt:`<h3>Sua vez</h3><p>Escreva de 3 a 5 frases em inglês sobre o texto. Responda: qual foi a primeira mensagem da ARPANET? Por que o TCP/IP foi importante? Quem inventou a Web?</p><p>Use o passado: <i>typed, crashed, connected, invented</i>.</p>`,
      en:`<h3>Your turn</h3><p>Write 3 to 5 sentences in English about the text. Answer: what was the first message on ARPANET? Why was TCP/IP important? Who invented the Web?</p><p>Use the past: <i>typed, crashed, connected, invented</i>.</p>`
    },
    prompt:`I am a Brazilian learner of English at level A2 (CEFR). Below is a short text I wrote in English about the origins of the internet.

Please:
1. Correct my mistakes, but do not rewrite my text. For each mistake, show what I wrote and the correct version.
2. Explain each mistake in one short sentence, in Brazilian Portuguese.
3. Tell me my three most frequent types of mistakes.
4. Estimate my CEFR level based on this text.
5. Suggest one more sentence I could add, in simple English.

Do not change my ideas. My text:

`
  },
  exercises:[
    {
      id:"comprehension",
      title:"Understanding the Text",
      type:"mc",
      instructions:{pt:"Escolha a opção certa de acordo com o texto.", en:"Choose the correct option according to the text."},
      items:[
        {
          q:"The student wanted to send the word ___.",
          o:["LOGIN","HELLO","LO"],
          a:0,
          why:{pt:"Ele queria enviar LOGIN, mas só LO chegou primeiro.", en:"He wanted to send LOGIN, but only LO arrived first."}
        },
        {
          q:"The computer crashed when he typed the letter ___.",
          o:["G","L","O"],
          a:0,
          why:{pt:"Travou na letra G.", en:"It crashed at the letter G."}
        },
        {
          q:"At the end of 1969, ARPANET connected ___ computers.",
          o:["four","forty","four hundred"],
          a:0,
          why:{pt:"Apenas quatro computadores.", en:"Only four computers."}
        },
        {
          q:"TCP/IP is a set of ___.",
          o:["protocols","computers","universities"],
          a:0,
          why:{pt:"Protocolos são regras comuns.", en:"Protocols are common rules."}
        },
        {
          q:"Tim Berners-Lee invented the World Wide Web in ___.",
          o:["1989","1969","1983"],
          a:0,
          why:{pt:"A Web é de 1989.", en:"The Web is from 1989."}
        }
      ]
    },
    {
      id:"vocabulary",
      title:"Words from the Text",
      type:"mc",
      reveal:"end",
      instructions:{
        pt:"Escolha a palavra que completa a frase. A correção aparece no final.",
        en:"Choose the word that completes the sentence. You will see the answers at the end."
      },
      items:[
        {
          q:"A group of connected computers is a ___.",
          o:["network","protocol","message"],
          a:0,
          why:{pt:"Network — rede.", en:"Network — connected computers."}
        },
        {
          q:"To write on a keyboard is to ___.",
          o:["type","join","crash"],
          a:0,
          why:{pt:"Type — digitar.", en:"Type — write with a keyboard."}
        },
        {
          q:"Rules that computers use to communicate are ___.",
          o:["protocols","engineers","letters"],
          a:0,
          why:{pt:"Protocols — protocolos.", en:"Protocols — rules for communication."}
        },
        {
          q:"When you become part of a group, you ___ it.",
          o:["join","invent","send"],
          a:0,
          why:{pt:"Join — entrar em, juntar-se a.", en:"Join — become a member."}
        },
        {
          q:"When you are connected to the internet, you are ___.",
          o:["online","offline","crashed"],
          a:0,
          why:{pt:"Online — conectado.", en:"Online — connected."}
        }
      ]
    },
    {
      id:"summary",
      title:"Summary",
      type:"gap",
      layout:"text",
      instructions:{
        pt:"Complete o resumo com as palavras do banco. Algumas palavras não se usam.",
        en:"Complete the summary with the words in the bank. Some words are not used."
      },
      lines:[
        "In 1969, a student at UCLA tried to send the word LOGIN, but the computer [[1]] after two letters.",
        "This [[2]], ARPANET, connected only four computers at first. Later, different networks needed common [[3]] to talk to each other.",
        "On 1 January 1983, ARPANET started to use [[4]]. In 1989, Tim Berners-Lee [[5]] the World Wide Web, and millions of people went [[6]]."
      ],
      bank:["crashed","network","rules","TCP/IP","invented","online","phone","colors","sold"],
      answers:{
        "1":["crashed"],
        "2":["network"],
        "3":["rules"],
        "4":["TCP/IP"],
        "5":["invented"],
        "6":["online"]
      },
      why:{
        "1":{pt:"Crash — travar.", en:"Crash — stop working."},
        "2":{pt:"ARPANET era uma rede (network).", en:"ARPANET was a network."},
        "3":{pt:"Regras comuns — protocolos.", en:"Common rules — protocols."},
        "4":{pt:"O conjunto de protocolos se chama TCP/IP.", en:"The set of protocols is called TCP/IP."},
        "5":{pt:"Invent — inventar.", en:"Invent."},
        "6":{pt:"Go online — entrar na internet.", en:"Go online — start using the internet."}
      }
    },
    {
      id:"prepositions-time",
      title:"When? in, on, at",
      type:"gap",
      layout:"text",
      instructions:{
        pt:"Escolha a preposição certa: in para anos e meses, on para dias e datas, at para horas.",
        en:"Choose the correct preposition: in for years and months, on for days and dates, at for times."
      },
      lines:[
        "The first message was sent [[1]] 1969.",
        "It was sent [[2]] 29 October.",
        "The student typed the first letters [[3]] about 10:30 p.m.",
        "ARPANET started to use TCP/IP [[4]] 1 January 1983.",
        "Tim Berners-Lee wrote his proposal [[5]] March 1989."
      ],
      opts:{
        "1":["in","on","at"],
        "2":["on","in","at"],
        "3":["at","in","on"],
        "4":["on","in","at"],
        "5":["in","on","at"]
      },
      answers:{
        "1":["in"],
        "2":["on"],
        "3":["at"],
        "4":["on"],
        "5":["in"]
      },
      why:{
        "1":{pt:"Anos — in.", en:"Years — in."},
        "2":{pt:"Datas — on.", en:"Dates — on."},
        "3":{pt:"Horas — at.", en:"Times — at."},
        "4":{pt:"Data completa — on.", en:"A full date — on."},
        "5":{pt:"Mês — in.", en:"Months — in."}
      }
    }
  ]
});
