export default {
  set: "internet-protocols", area: "ti", icon: "🌐", order: 181, year: 1969,
  title: "\"LO\": How the Internet Began",
  sub: { pt: "Da ARPANET (1969) ao TCP/IP (1983) e à Web (1989)", en: "From ARPANET (1969) to TCP/IP (1983) and the Web (1989)" },
  sum: { pt: "Em 29 de outubro de 1969, um computador da UCLA tentou enviar a palavra LOGIN a outro, em Stanford, e travou depois de duas letras. Assim começou a ARPANET. O texto conta como a comutação de pacotes, o TCP/IP e a World Wide Web transformaram uma rede de pesquisa na internet, e desfaz um mito comum sobre a sua origem.", en: "On 29 October 1969, a computer at UCLA tried to send the word LOGIN to another one at Stanford and crashed after two letters. That was the start of ARPANET. The text tells how packet switching, TCP/IP and the World Wide Web turned a research network into the internet, and corrects a common myth about its origins." },
  tags: ["IT", "TI", "internet", "ARPANET", "TCP/IP", "packet switching", "comutação de pacotes", "networks", "redes", "protocol", "protocolo", "World Wide Web", "history of computing"],
  pro: "IT professional",
  about: "about the origins of the internet",
  vocabCheck: "Check my networking vocabulary: tell me if any term would sound wrong or unusual to an English-speaking network engineer, and suggest the standard term.",
  styleCheck: "Comment on register and style: point out phrases that sound unnatural, too informal or translated from Portuguese, and suggest how a technical article would phrase them.",
  sources: [
    ["Internet Society — A Brief History of the Internet (Leiner, Cerf, Clark, Kahn, Kleinrock et al.)", "https://www.internetsociety.org/internet/history-internet/brief-history-internet/"],
    ["Internet Society — A Brief History of the Internet & Related Networks (Vint Cerf)", "https://www.internetsociety.org/internet/history-internet/brief-history-internet-related-networks"],
    ["CERN — A short history of the Web", "https://home.cern/science/computing/birth-web/short-history-web"],
    ["UCLA Samueli — Kleinrock Internet History Center", "https://samueli.ucla.edu/internet50/"],
  ],
  levels: {
    A2: {
      text: `
<h2>The first message</h2>
<p>On 29 October 1969, a student at the University of California, Los Angeles (UCLA) sat in front of a big computer. He wanted to send a message to another computer about 500 kilometers away, at a research institute near Stanford. The message was very short: the word LOGIN.</p>
<p>He typed L. It arrived. He typed O. It arrived. Then he typed G, and the computer crashed. So the first message on the network was "LO". About an hour later, the full word arrived.</p>
<p>This network was called ARPANET. At the end of 1969, it connected only four computers. In the following years, more universities joined it, and engineers created other networks too. But there was a problem: different networks could not talk to each other.</p>
<p>The solution was a common set of rules, or protocols, called TCP/IP. On 1 January 1983, ARPANET started to use TCP/IP, and many people see this day as the birthday of the internet. A few years later, in 1989, Tim Berners-Lee, a British scientist working in Switzerland, invented the World Wide Web. The Web made the internet easy to use, and soon millions of people were online.</p>`,
      vocab: [["to send a message", "enviar uma mensagem"], ["research institute", "instituto de pesquisa"], ["to type", "digitar"], ["to arrive", "chegar"], ["to crash", "travar"], ["network", "rede"], ["to connect", "conectar"], ["to join", "entrar em, juntar-se a"], ["engineer", "engenheiro"], ["set of rules", "conjunto de regras"], ["protocol", "protocolo"], ["birthday", "aniversário, data de nascimento"], ["to invent", "inventar"], ["online", "conectado à internet"]],
      task: {
        pt: `<p>Escreva de 3 a 5 frases em inglês sobre o texto. Responda: qual foi a primeira mensagem da ARPANET? Por que o TCP/IP foi importante? Quem inventou a Web?</p><p>Use o passado: <i>typed, crashed, connected, invented</i>.</p>`,
        en: `<p>Write 3 to 5 sentences in English about the text. Answer: what was the first message on ARPANET? Why was TCP/IP important? Who invented the Web?</p><p>Use the past: <i>typed, crashed, connected, invented</i>.</p>` },
      ex: [
        [
          ["The student wanted to send the word ___.", ["LOGIN", "HELLO", "LO"], "Ele queria enviar LOGIN, mas só LO chegou primeiro.", "He wanted to send LOGIN, but only LO arrived first."],
          ["The computer crashed when he typed the letter ___.", ["G", "L", "O"], "Travou na letra G.", "It crashed at the letter G."],
          ["At the end of 1969, ARPANET connected ___ computers.", ["four", "forty", "four hundred"], "Apenas quatro computadores.", "Only four computers."],
          ["TCP/IP is a set of ___.", ["protocols", "computers", "universities"], "Protocolos são regras comuns.", "Protocols are common rules."],
          ["Tim Berners-Lee invented the World Wide Web in ___.", ["1989", "1969", "1983"], "A Web é de 1989.", "The Web is from 1989."]
        ],
        [
          ["A group of connected computers is a ___.", ["network", "protocol", "message"], "Network — rede.", "Network — connected computers."],
          ["To write on a keyboard is to ___.", ["type", "join", "crash"], "Type — digitar.", "Type — write with a keyboard."],
          ["Rules that computers use to communicate are ___.", ["protocols", "engineers", "letters"], "Protocols — protocolos.", "Protocols — rules for communication."],
          ["When you become part of a group, you ___ it.", ["join", "invent", "send"], "Join — entrar em, juntar-se a.", "Join — become a member."],
          ["When you are connected to the internet, you are ___.", ["online", "offline", "crashed"], "Online — conectado.", "Online — connected."]
        ],
        { lines: [
            "In 1969, a student at UCLA tried to send the word LOGIN, but the computer [[1]] after two letters.",
            "This [[2]], ARPANET, connected only four computers at first. Later, different networks needed common [[3]] to talk to each other.",
            "On 1 January 1983, ARPANET started to use [[4]]. In 1989, Tim Berners-Lee [[5]] the World Wide Web, and millions of people went [[6]]."
          ],
          bank: ["crashed", "network", "rules", "TCP/IP", "invented", "online", "phone", "colors", "sold"],
          answers: { 1: "crashed", 2: "network", 3: "rules", 4: "TCP/IP", 5: "invented", 6: "online" },
          why: {
            1: ["Crash — travar.", "Crash — stop working."],
            2: ["ARPANET era uma rede (network).", "ARPANET was a network."],
            3: ["Regras comuns — protocolos.", "Common rules — protocols."],
            4: ["O conjunto de protocolos se chama TCP/IP.", "The set of protocols is called TCP/IP."],
            5: ["Invent — inventar.", "Invent."],
            6: ["Go online — entrar na internet.", "Go online — start using the internet."]
          } },
        { id: "prepositions-time", title: "When? in, on, at",
          ipt: "Escolha a preposição certa: in para anos e meses, on para dias e datas, at para horas.",
          ien: "Choose the correct preposition: in for years and months, on for days and dates, at for times.",
          lines: [
            "The first message was sent [[1]] 1969.",
            "It was sent [[2]] 29 October.",
            "The student typed the first letters [[3]] about 10:30 p.m.",
            "ARPANET started to use TCP/IP [[4]] 1 January 1983.",
            "Tim Berners-Lee wrote his proposal [[5]] March 1989."
          ],
          opts: { 1: ["in", "on", "at"], 2: ["on", "in", "at"], 3: ["at", "in", "on"], 4: ["on", "in", "at"], 5: ["in", "on", "at"] },
          answers: { 1: "in", 2: "on", 3: "at", 4: "on", 5: "in" },
          why: {
            1: ["Anos — in.", "Years — in."],
            2: ["Datas — on.", "Dates — on."],
            3: ["Horas — at.", "Times — at."],
            4: ["Data completa — on.", "A full date — on."],
            5: ["Mês — in.", "Months — in."]
          } }
      ]
    },
    B1: {
      text: `
<h2>From ARPANET to the internet</h2>
<p>In the late 1960s, the U.S. Advanced Research Projects Agency (ARPA) wanted its researchers to share expensive computers that were far apart. The solution was a new kind of network, ARPANET. On the evening of 29 October 1969, a student programmer at UCLA, working in Leonard Kleinrock's laboratory, tried to log in to a computer at the Stanford Research Institute. The system crashed after the letters "L" and "O", but the connection worked about an hour later. By December, four computers were connected.</p>
<p>ARPANET used a technique called packet switching. Instead of opening a dedicated line between two computers, as telephone networks did, it divided each message into small blocks called packets. Each packet traveled separately and could take a different route, and the packets were put back together at the destination. If one line failed, the packets could go another way.</p>
<p>In the 1970s, other packet networks appeared, using radio and satellites, but they could not communicate with each other. In 1974, Vint Cerf and Bob Kahn published a design for connecting different networks into one "network of networks". Their ideas became two protocols: the Transmission Control Protocol (TCP), which makes sure all the data arrives correctly and in order, and the Internet Protocol (IP), which gives every computer an address and moves packets between networks. On 1 January 1983, ARPANET officially switched to TCP/IP.</p>
<p>The internet was still difficult to use for most people. That changed after 1989, when Tim Berners-Lee, at CERN in Switzerland, proposed the World Wide Web, a system of linked pages that anyone could read with a browser. In 1993, CERN made the Web software freely available, and the number of users exploded.</p>`,
      vocab: [["agency", "agência"], ["to share", "compartilhar"], ["far apart", "distantes entre si"], ["to log in", "entrar no sistema"], ["packet switching", "comutação de pacotes"], ["dedicated line", "linha dedicada"], ["packet", "pacote"], ["route", "rota"], ["destination", "destino"], ["satellite", "satélite"], ["network of networks", "rede de redes"], ["address", "endereço"], ["to switch to", "migrar para"], ["linked pages", "páginas interligadas"], ["browser", "navegador"], ["freely available", "disponível gratuitamente"]],
      task: {
        pt: `<p>Escreva um parágrafo de 80 a 120 palavras em inglês. Explique, com as suas palavras, o que é comutação de pacotes e qual é a função do TCP e do IP. Termine com a sua opinião: qual foi o passo mais importante para a internet chegar a todos — o TCP/IP ou a Web?</p><p>Dica: use conectores como <i>because, so, however, as a result</i>.</p>`,
        en: `<p>Write a paragraph of 80 to 120 words in English. Explain, in your own words, what packet switching is and what TCP and IP do. End with your opinion: which was the most important step in bringing the internet to everyone — TCP/IP or the Web?</p><p>Tip: use linking words such as <i>because, so, however, as a result</i>.</p>` },
      ex: [
        [
          ["ARPA created ARPANET so that researchers could ___.", ["share expensive computers", "play games", "make phone calls"], "Compartilhar computadores caros e distantes.", "Share expensive computers that were far apart."],
          ["Unlike telephone networks, ARPANET ___.", ["divided messages into packets", "used a dedicated line", "only worked at night"], "Dividia as mensagens em pacotes.", "It divided messages into packets."],
          ["In 1974, Cerf and Kahn proposed a way to ___.", ["connect different networks", "build faster computers", "invent the Web"], "Uma rede de redes.", "A network of networks."],
          ["TCP is responsible for ___.", ["making sure data arrives correctly and in order", "giving every computer an address", "creating web pages"], "O TCP garante a entrega correta e em ordem.", "TCP makes sure data arrives correctly and in order."],
          ["The number of Web users exploded after ___.", ["CERN made the software freely available", "ARPANET closed", "Kleinrock retired"], "Em 1993, o CERN liberou o software.", "In 1993, CERN made the software freely available."]
        ],
        { title: "Networking Vocabulary in Context",
          lines: [
            "ARPANET divided each message into small [[1]].",
            "Each packet could take a different [[2]] through the network.",
            "The packets were put back together at the [[3]].",
            "The Internet Protocol gives every computer an [[4]].",
            "On 1 January 1983, ARPANET [[5]] to TCP/IP.",
            "To read web pages, you need a [[6]]."
          ],
          bank: ["packets", "route", "destination", "address", "switched", "browser", "password", "cable", "printer"],
          answers: { 1: "packets", 2: "route", 3: "destination", 4: "address", 5: "switched", 6: "browser" },
          why: {
            1: ["Packets — pacotes.", "Packets — small blocks of data."],
            2: ["Route — rota, caminho.", "Route — path."],
            3: ["Destination — destino.", "Destination."],
            4: ["IP address — endereço IP.", "IP address."],
            5: ["Switch to — migrar para.", "Switch to — change to."],
            6: ["Browser — navegador.", "Browser."]
          } },
        { lines: [
            "ARPA wanted to make computing [[1]] for more researchers.",
            "The first [[2]] between the two computers failed.",
            "Packets travel [[3]] through the network.",
            "TCP checks that data arrives [[4]].",
            "The Web made the internet much easier to [[5]] for ordinary people.",
            "There was an [[6]] in the number of users."
          ],
          hint: { 1: "ACCESS", 2: "CONNECT", 3: "SEPARATE", 4: "CORRECT", 5: "NAVIGATION", 6: "EXPLODE" },
          answers: { 1: "accessible", 2: "connection", 3: "separately", 4: "correctly", 5: "navigate", 6: "explosion" },
          why: {
            1: ["Adjetivo de access: -IBLE — accessible.", "Adjective from access: -IBLE — accessible."],
            2: ["Substantivo de connect: -ION — connection.", "Noun from connect: -ION — connection."],
            3: ["Advérbio de separate: -LY — separately.", "Adverb from separate: -LY — separately."],
            4: ["Advérbio de correct: -LY — correctly.", "Adverb from correct: -LY — correctly."],
            5: ["Verbo de navigation — navigate.", "Verb from navigation — navigate."],
            6: ["Substantivo de explode — explosion.", "Noun from explode — explosion."]
          } },
        [
          ["The fact that ARPANET's first message crashed the system suggests that ___.", ["early networking technology was experimental", "the student made a mistake", "Stanford's computer was broken"], "Era uma tecnologia experimental.", "It was experimental technology."],
          ["Packet switching made the network more reliable because ___.", ["packets could avoid a broken line", "packets were bigger", "it used telephone lines"], "Se uma linha falhasse, os pacotes iam por outro caminho.", "If one line failed, packets could go another way."],
          ["Cerf and Kahn's work was necessary because ___.", ["different kinds of networks could not communicate", "ARPANET was too slow", "nobody used ARPANET"], "Redes de rádio, satélite e ARPANET não se falavam.", "Radio, satellite and ARPANET networks could not talk."],
          ["The last paragraph suggests that the Web was important mainly because it ___.", ["made the internet usable for ordinary people", "replaced TCP/IP", "was invented in the United States"], "Tornou a internet fácil de usar.", "It made the internet easy to use."]
        ]
      ]
    },
    B2: {
      text: `
<h2>A network of networks</h2>
<p>The internet has no single birthday, but it has a memorable first word. On 29 October 1969, a student programmer in Leonard Kleinrock's laboratory at UCLA attempted to log in remotely to a computer at the Stanford Research Institute. The receiving system crashed after two characters had been transmitted, so the first message ever sent over ARPANET was "LO". The full login succeeded about an hour later, and by the end of the year four sites were connected.</p>
<p>ARPANET was funded by the U.S. Defense Department's Advanced Research Projects Agency, but its purpose was more prosaic than is often claimed: to allow researchers at different universities to share scarce and expensive computing resources. Its key technical choice was packet switching, an idea developed independently in the early 1960s by Paul Baran in the United States and Donald Davies in Britain, who coined the term "packet". Rather than reserving a dedicated circuit for the length of a call, as the telephone network did, data was broken into small, individually addressed units that could be routed independently and reassembled at the destination. The approach used network capacity far more efficiently, and it tolerated failures, since packets could simply be sent around a broken link.</p>
<p>By the early 1970s, ARPANET was no longer the only packet network; there were experimental radio and satellite networks too, each with its own conventions. The challenge was to make them interoperate. In 1974, Vint Cerf and Bob Kahn published a design for doing exactly that, which evolved into the TCP/IP protocol suite. Its guiding principle was that the network itself should be simple, merely moving packets from one address to another, while the computers at the edges would handle reliability, error correction and applications. On 1 January 1983, ARPANET's hosts switched from the older Network Control Protocol to TCP/IP — the closest thing the internet has to a birth date.</p>
<p>What turned this research infrastructure into a mass medium was the World Wide Web. Proposed by Tim Berners-Lee at CERN in 1989, it combined hypertext, a simple addressing scheme (the URL) and a protocol for retrieving documents (HTTP). Crucially, in 1993 CERN placed the Web software in the public domain, ensuring that anyone could build on it without paying royalties.</p>`,
      vocab: [["to log in remotely", "fazer login remoto"], ["character", "caractere"], ["to transmit", "transmitir"], ["prosaic", "prosaico, comum"], ["scarce", "escasso"], ["computing resources", "recursos computacionais"], ["to coin a term", "cunhar um termo"], ["circuit", "circuito"], ["individually addressed", "endereçado individualmente"], ["to route", "rotear"], ["to reassemble", "remontar"], ["link", "enlace, conexão"], ["to interoperate", "interoperar"], ["protocol suite", "conjunto de protocolos"], ["guiding principle", "princípio norteador"], ["host", "host, computador conectado"], ["mass medium", "meio de comunicação de massa"], ["hypertext", "hipertexto"], ["royalties", "royalties, direitos"]],
      task: {
        pt: `<p>Escreva de 150 a 200 palavras em inglês, em dois parágrafos.</p><ol><li>Explique, com as suas palavras, o princípio de projeto do TCP/IP (rede simples, inteligência nas pontas) e por que ele ajudou a internet a crescer.</li><li>Dê a sua opinião: a decisão do CERN de liberar a Web foi tão importante quanto a tecnologia em si? Que tecnologia atual deveria ser aberta da mesma forma?</li></ol>`,
        en: `<p>Write 150 to 200 words in English, in two paragraphs.</p><ol><li>Explain, in your own words, the design principle of TCP/IP (a simple network, intelligence at the edges) and why it helped the internet grow.</li><li>Give your opinion: was CERN's decision to release the Web as important as the technology itself? Which current technology should be opened up in the same way?</li></ol>` },
      ex: [
        [
          ["The first message was \"LO\" because ___.", ["the receiving system crashed", "the student made a typing error", "the network only accepted two letters"], "O sistema receptor travou depois de dois caracteres.", "The receiving system crashed after two characters."],
          ["According to the text, ARPANET's real purpose was to ___.", ["share scarce computing resources", "survive a nuclear war", "replace the telephone network"], "Compartilhar recursos escassos e caros.", "Share scarce and expensive computing resources."],
          ["Donald Davies is credited with ___.", ["inventing the term \"packet\"", "sending the first message", "creating the Web"], "Ele cunhou o termo packet.", "He coined the term packet."],
          ["In the TCP/IP design, reliability is handled by ___.", ["the computers at the edges", "the network itself", "CERN"], "A rede é simples; as pontas cuidam da confiabilidade.", "The network is simple; the edges handle reliability."],
          ["Placing the Web in the public domain mattered because ___.", ["anyone could build on it without paying", "it made the Web faster", "it ended ARPANET"], "Qualquer um podia usar sem pagar royalties.", "Anyone could build on it without paying royalties."]
        ],
        { lines: [
            "The receiving system crashed after two characters [[1]] been transmitted.",
            "Its purpose was more prosaic [[2]] is often claimed.",
            "[[3]] than reserving a dedicated circuit, data was broken into small units.",
            "Packets could [[4]] be sent around a broken link.",
            "By the early 1970s, ARPANET was no [[5]] the only packet network.",
            "Cerf and Kahn published a design for doing exactly [[6]].",
            "The network should merely move packets from one address to another, [[7]] the computers at the edges handle reliability.",
            "CERN placed the Web software in the public domain, ensuring that anyone could build [[8]] it."
          ],
          answers: { 1: "had", 2: "than", 3: "Rather", 4: "simply", 5: "longer", 6: "that", 7: ["while", "whereas"], 8: "on" },
          why: {
            1: ["Past perfect: had been transmitted.", "Past perfect: had been transmitted."],
            2: ["Comparativo + than.", "Comparative + than."],
            3: ["Rather than — em vez de.", "Rather than — instead of."],
            4: ["Simply — simplesmente.", "Simply — just."],
            5: ["No longer — não mais.", "No longer — not anymore."],
            6: ["Do exactly that — fazer exatamente isso.", "Do exactly that."],
            7: ["Contraste — while, whereas.", "Contrast — while, whereas."],
            8: ["Build on — desenvolver a partir de.", "Build on — use as a foundation."]
          } },
        { lines: [
            "Computing resources were [[1]] and expensive.",
            "Packet switching was developed [[2]] in two countries.",
            "Each packet was [[3]] addressed.",
            "Packet switching made far more [[4]] use of capacity.",
            "Different networks needed to [[5]].",
            "Engineers worked hard to [[6]] the protocols."
          ],
          hint: { 1: "SCARCITY", 2: "DEPEND", 3: "INDIVIDUAL", 4: "EFFICIENCY", 5: "OPERATE", 6: "STANDARD" },
          answers: { 1: "scarce", 2: "independently", 3: "individually", 4: "efficient", 5: "interoperate", 6: ["standardize", "standardise"] },
          why: {
            1: ["Adjetivo de scarcity — scarce.", "Adjective from scarcity — scarce."],
            2: ["In- + depend + -ent + -ly — independently.", "In- + depend + -ent + -ly — independently."],
            3: ["Advérbio de individual — individually.", "Adverb from individual — individually."],
            4: ["Adjetivo de efficiency — efficient.", "Adjective from efficiency — efficient."],
            5: ["Prefixo inter- (entre) — interoperate.", "The prefix inter- (between) — interoperate."],
            6: ["Verbo de standard: -IZE — standardize.", "Verb from standard: -IZE — standardize."]
          } },
        { lines: [
            ["Two characters were transmitted, and then the system crashed.", "AFTER", "The system crashed [[1]] transmitted."],
            ["Its purpose was less dramatic than people often say.", "CLAIMED", "Its purpose was more prosaic [[2]]."],
            ["ARPANET was now one of several packet networks.", "LONGER", "ARPANET was [[3]] packet network."],
            ["The network did nothing except move packets.", "MERELY", "The network [[4]] packets."],
            ["Thanks to CERN's decision, anyone could build on the Web without paying.", "MADE", "CERN's decision [[5]] anyone to build on the Web without paying."]
          ],
          answers: {
            1: ["after two characters were", "after two characters had been"],
            2: ["than is often claimed", "than often claimed"],
            3: ["no longer the only"],
            4: ["merely moved", "merely moves"],
            5: ["made it possible for"]
          },
          why: {
            1: ["After + oração — depois que.", "After + clause."],
            2: ["Than is often claimed — do que se costuma afirmar.", "Than is often claimed."],
            3: ["No longer — não mais.", "No longer — not anymore."],
            4: ["Merely — apenas, meramente.", "Merely — only."],
            5: ["Make it possible for someone to — possibilitar que.", "Make it possible for someone to."]
          } }
      ]
    },
    C1: {
      text: `
<h2>Dumb networks, smart edges: the design choices behind the internet</h2>
<p>Popular histories of the internet tend to open with a myth and a mishap. The mishap is genuine: on 29 October 1969, when a UCLA student attempted a remote login to the Stanford Research Institute, the receiving machine crashed after two characters, making "LO" the inaugural message of ARPANET. The myth is that ARPANET was designed to survive a nuclear war. Its own architects have repeatedly rejected this account. The network's purpose was resource sharing among ARPA-funded researchers; the association with nuclear survivability derives from earlier, separate work by Paul Baran at RAND on resilient communications, which happened to share ARPANET's core technique.</p>
<p>That technique, packet switching, embodied a choice that would prove decisive. Telephone networks allocated an end-to-end circuit for the duration of a call, an approach that wastes capacity on bursty computer traffic. Packet switching instead fragments data into independently routed units, multiplexing many conversations over the same links and degrading gracefully when components fail. Donald Davies at Britain's National Physical Laboratory arrived at the same idea independently and supplied its name.</p>
<p>The more consequential decision came with internetworking. By the early 1970s, heterogeneous packet networks — terrestrial, radio, satellite — each followed their own conventions. Vint Cerf and Bob Kahn's 1974 design, later refined into TCP/IP, did not attempt to make them uniform. Instead, it asked very little of any network: merely that it make a best effort to deliver datagrams. Reliability, ordering and flow control were pushed to the hosts at the edges. This minimalism, later articulated as the end-to-end principle, meant that new networks could join with little effort and new applications could be deployed without anyone's permission — an openness that underlies email, the Web and much of what followed. The flag-day migration of ARPANET from NCP to TCP/IP on 1 January 1983 remains the most defensible candidate for the internet's birth date.</p>
<p>The same openness explains the Web's rapid spread. Tim Berners-Lee's 1989 proposal at CERN layered hypertext, URLs and HTTP over the existing internet, and CERN's release of the software into the public domain in 1993 removed any licensing barrier. Yet the design choices that enabled such growth also have costs that the original engineers, working within a small community of trusted researchers, had little reason to anticipate. A network that delivers packets without inspecting them does not, by itself, authenticate senders, resist spam or prevent attacks, problems that have since been addressed by layers of additional technology rather than by any change to the core principle.</p>`,
      vocab: [["mishap", "contratempo, incidente"], ["inaugural", "inaugural"], ["architect", "arquiteto (projetista)"], ["survivability", "capacidade de sobreviver"], ["resilient", "resiliente"], ["to embody", "incorporar, encarnar"], ["bursty traffic", "tráfego em rajadas"], ["to multiplex", "multiplexar"], ["to degrade gracefully", "degradar-se de forma suave"], ["internetworking", "interconexão de redes"], ["heterogeneous", "heterogêneo"], ["best effort", "melhor esforço"], ["datagram", "datagrama"], ["flow control", "controle de fluxo"], ["end-to-end principle", "princípio fim a fim"], ["flag day", "data de virada"], ["licensing barrier", "barreira de licenciamento"], ["to authenticate", "autenticar"]],
      task: {
        pt: `<p>Escreva um ensaio curto, de 250 a 300 palavras, em inglês. Pergunta: o princípio fim a fim ainda é a escolha certa para a internet, diante de problemas como spam, ataques e desinformação?</p><p>Explique o princípio, apresente as vantagens e os custos, considere ao menos um contra-argumento e conclua com uma posição clara. Use registro formal.</p>`,
        en: `<p>Write a short essay of 250 to 300 words in English. Question: is the end-to-end principle still the right choice for the internet, given problems such as spam, attacks and disinformation?</p><p>Explain the principle, present its advantages and costs, address at least one counterargument and end with a clear position. Use a formal register.</p>` },
      about: "on whether the end-to-end principle is still the right choice for the internet",
      ex: [
        [
          ["According to the text, the nuclear-war story ___.", ["confuses ARPANET with separate research by Baran", "is confirmed by ARPANET's architects", "was invented by journalists in 1969"], "Vem do trabalho de Baran na RAND, separado da ARPANET.", "It comes from Baran's separate work at RAND."],
          ["Packet switching suits computer traffic because such traffic is ___.", ["bursty", "constant", "always urgent"], "Tráfego em rajadas desperdiça circuitos dedicados.", "Bursty traffic wastes dedicated circuits."],
          ["Cerf and Kahn's design asked networks only to ___.", ["make a best effort to deliver packets", "guarantee perfect reliability", "use the same hardware"], "Apenas o melhor esforço de entrega.", "Only a best effort to deliver."],
          ["One advantage of the end-to-end principle is that ___.", ["new applications need no one's permission", "it prevents spam", "it makes networks uniform"], "Novas aplicações sem pedir permissão.", "New applications without anyone's permission."],
          ["The author suggests that the original engineers ___.", ["did not foresee security problems because they trusted each other", "ignored all warnings", "designed the network to authenticate users"], "Comunidade pequena de pesquisadores confiáveis.", "A small community of trusted researchers."]
        ],
        { lines: [
            "Popular histories tend to open [[1]] a myth and a mishap.",
            "The association with survivability derives [[2]] earlier work by Paul Baran.",
            "Baran's work happened to share ARPANET's core technique, [[3]] the networks had different goals.",
            "Packet switching degrades gracefully [[4]] components fail.",
            "The design did not attempt to make the networks uniform. [[5]], it asked very little of any network.",
            "Reliability and flow control were pushed [[6]] the hosts at the edges.",
            "The flag day remains the most defensible candidate [[7]] the internet's birth date.",
            "Such problems have been addressed by additional technology rather than by any change [[8]] the core principle."
          ],
          answers: { 1: "with", 2: "from", 3: ["although", "though", "even though"], 4: "when", 5: "Instead", 6: "to", 7: "for", 8: "to" },
          why: {
            1: ["Open with — começar com.", "Open with — begin with."],
            2: ["Derive from — derivar de.", "Derive from."],
            3: ["Concessão — although, though.", "Concession — although, though."],
            4: ["When — quando.", "When."],
            5: ["Instead — em vez disso.", "Instead — as an alternative."],
            6: ["Push something to — transferir para.", "Push something to — move it to."],
            7: ["Candidate for — candidato a.", "Candidate for."],
            8: ["A change to — uma mudança em.", "A change to."]
          } },
        { lines: [
            "ARPANET's architects have [[1]] rejected the nuclear-war story.",
            "Baran worked on [[2]] communications.",
            "Dedicated circuits are [[3]] for computer traffic.",
            "Early packet networks were highly [[4]].",
            "The [[5]] of TCP/IP made it easy for new networks to join.",
            "Spam and attacks were hard to [[6]] in the 1970s."
          ],
          hint: { 1: "REPEAT", 2: "RESILIENCE", 3: "WASTE", 4: "HETEROGENEITY", 5: "MINIMAL", 6: "ANTICIPATION" },
          answers: { 1: "repeatedly", 2: "resilient", 3: "wasteful", 4: "heterogeneous", 5: "minimalism", 6: "anticipate" },
          why: {
            1: ["Advérbio de repeat — repeatedly.", "Adverb from repeat — repeatedly."],
            2: ["Adjetivo de resilience — resilient.", "Adjective from resilience — resilient."],
            3: ["Adjetivo de waste: -FUL — wasteful.", "Adjective from waste: -FUL — wasteful."],
            4: ["Adjetivo de heterogeneity — heterogeneous.", "Adjective from heterogeneity — heterogeneous."],
            5: ["Substantivo de minimal: -ISM — minimalism.", "Noun from minimal: -ISM — minimalism."],
            6: ["Verbo de anticipation — anticipate.", "Verb from anticipation — anticipate."]
          } },
        { lines: [
            ["ARPANET's own designers have often denied the nuclear-war story.", "REJECTED", "The nuclear-war story [[1]] by ARPANET's own designers."],
            ["Baran's work and ARPANET used the same core technique by coincidence.", "HAPPENED", "Baran's work [[2]] ARPANET's core technique."],
            ["Cerf and Kahn did not try to make the networks uniform.", "ATTEMPT", "Cerf and Kahn made [[3]] the networks uniform."],
            ["Nobody needed permission to deploy new applications.", "WITHOUT", "New applications could be deployed [[4]]."],
            ["The engineers had little reason to expect these problems.", "ANTICIPATE", "The engineers had little reason [[5]] problems."]
          ],
          answers: {
            1: ["has repeatedly been rejected", "has been repeatedly rejected", "has often been rejected", "has been rejected repeatedly"],
            2: ["happened to share"],
            3: ["no attempt to make"],
            4: ["without anyone's permission", "without anybody's permission", "without asking for permission", "without asking anyone's permission"],
            5: ["to anticipate these", "to anticipate such", "to anticipate the"]
          },
          why: {
            1: ["Passiva no present perfect com advérbio.", "Present perfect passive with an adverb."],
            2: ["Happen to + verbo — por acaso.", "Happen to + verb — by chance."],
            3: ["Make no attempt to — não tentar.", "Make no attempt to — not try to."],
            4: ["Without anyone's permission — sem permissão de ninguém.", "Without anyone's permission."],
            5: ["Have reason to + verbo — ter motivo para.", "Have reason to + verb."]
          } }
      ]
    }
  }
};
