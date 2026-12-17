// Gerado por tools/build-readings.mjs a partir de tools/readings/nvidia-cuda.mjs. Não edite aqui: edite a fonte.
addLesson({
  id:"nvidia-cuda-c1",
  title:"The Long Bet",
  kind:"reading",
  set:"nvidia-cuda",
  setTitle:"The Long Bet",
  setSub:{
    pt:"Como a aposta da Nvidia no CUDA, em 2006, a transformou na empresa da era da IA",
    en:"How Nvidia's 2006 bet on CUDA turned it into the company of the AI era"
  },
  setSum:{
    pt:"Em 2006, a Nvidia, conhecida pelas placas de vídeo para games, lançou o CUDA, uma plataforma para usar seus chips em qualquer tipo de cálculo. Durante anos, investidores não viram retorno. Quando a inteligência artificial explodiu, a aposta se pagou: em 2023 a empresa passou de 1 trilhão de dólares em valor de mercado e, em julho de 2025, foi a primeira a chegar a 4 trilhões. O texto explica a estratégia e o que ela ensina sobre ecossistemas e paciência.",
    en:"In 2006, Nvidia, known for gaming graphics cards, launched CUDA, a platform for using its chips for any kind of calculation. For years, investors saw no return. When artificial intelligence exploded, the bet paid off: in 2023 the company passed one trillion dollars in market value and, in July 2025, became the first to reach four trillion. The text explains the strategy and what it teaches about ecosystems and patience."
  },
  year:2023,
  area:"negocios",
  icon:"🟩",
  color:"#e8ecf2",
  level:"C1",
  part:1,
  order:794,
  tags:[
    "business",
    "negócios",
    "Nvidia",
    "CUDA",
    "GPU",
    "chips",
    "semiconductors",
    "semicondutores",
    "artificial intelligence",
    "inteligência artificial",
    "strategy",
    "estratégia",
    "ecosystem",
    "ecossistema",
    "market value"
  ],
  explanation:`
    <h2>Platform strategy and the economics of patience: the Nvidia case</h2>
    <p>Few corporate turnarounds are as frequently retold, or as frequently misread, as Nvidia's ascent from graphics-card maker to the defining company of the AI era. The popular version credits luck: a gaming chip that happened to suit neural networks. The more instructive version concerns a platform decision taken in 2006 and sustained, at considerable cost and under investor skepticism, for the better part of a decade before its value became evident.</p>
    <p>CUDA's strategic logic was that of a two-sided ecosystem. By exposing the parallelism of GPUs to developers through an accessible programming model, and by guaranteeing that every Nvidia chip — down to inexpensive consumer cards — would run CUDA code, the company lowered the cost of experimentation for researchers and students while ensuring that whatever they built would run only on its hardware. The toolkit was free; the libraries, documentation, training programs and academic partnerships were subsidized. Each new developer made the platform more attractive to the next, and each new library raised the cost of leaving. Through the late 2000s, these investments weighed on margins, and returns from high-performance computing were too small to silence critics who regarded the effort as a costly diversion.</p>
    <p>The 2012 ImageNet result achieved by AlexNet, trained on two GeForce cards, converted a latent option into a dominant position. Because the deep learning community coalesced around CUDA-based tools, Nvidia captured not only chip sales but the role of de facto standard, which it reinforced through specialized libraries and, later, integrated systems combining accelerators, networking and software. The surge in demand following the release of ChatGPT in late 2022 translated that position into extraordinary financial results: a market capitalization above $1 trillion in 2023 and, in July 2025, the first to exceed $4 trillion.</p>
    <p>The case is sometimes cited as vindication of long-term thinking in general, but the lesson is narrower. Patience paid off because the investment created compounding switching costs, not merely because it was patient; many long bets simply fail. Nor is the moat permanent. Hyperscale customers are developing in-house accelerators, competitors are investing in alternative software stacks, and regulators in several jurisdictions have scrutinized the company's market power. Nvidia's experience suggests that platform advantages are built slowly and defended continuously — and that their eventual value depends on developments no strategist can fully foresee.</p>`,
  credit:{
    pt:"Texto escrito pelo Claude (IA) para o Four Words, a partir das fontes abaixo.",
    en:"Text written by Claude (AI) for Four Words, based on the sources below."
  },
  sources:[
    {
      title:"Yahoo Finance — Nvidia: how the chipmaker evolved from a gaming startup to an AI giant (2025)",
      url:"https://finance.yahoo.com/news/nvidia-how-the-chipmaker-evolved-from-a-gaming-startup-to-an-ai-giant-140140110.html"
    },
    {
      title:"NBC News — Nvidia becomes first company worth $4 trillion: what to know (2025)",
      url:"https://www.nbcnews.com/business/business-news/nvidia-becomes-first-company-worth-4-trillion-what-to-know-rcna217721"
    },
    {title:"NVIDIA Developer — CUDA Zone", url:"https://developer.nvidia.com/cuda-zone"},
    {
      title:"Krizhevsky, Sutskever and Hinton — ImageNet Classification with Deep Convolutional Neural Networks (2012)",
      url:"https://papers.nips.cc/paper/2012/hash/c399862d3b9d6b76c8436e924a68c45b-Abstract.html"
    }
  ],
  vocab:`
    <h3>Glossary</h3>
    <table>
      <tr><th>English</th><th>Português</th></tr>
      <tr><td>turnaround</td><td>virada, recuperação</td></tr>
      <tr><td>to misread</td><td>interpretar mal</td></tr>
      <tr><td>ascent</td><td>ascensão</td></tr>
      <tr><td>to credit</td><td>atribuir</td></tr>
      <tr><td>for the better part of</td><td>durante a maior parte de</td></tr>
      <tr><td>two-sided ecosystem</td><td>ecossistema de dois lados</td></tr>
      <tr><td>to expose</td><td>expor, disponibilizar</td></tr>
      <tr><td>programming model</td><td>modelo de programação</td></tr>
      <tr><td>to subsidize</td><td>subsidiar</td></tr>
      <tr><td>to weigh on</td><td>pesar sobre</td></tr>
      <tr><td>diversion</td><td>desvio, distração</td></tr>
      <tr><td>latent option</td><td>opção latente</td></tr>
      <tr><td>to coalesce around</td><td>unir-se em torno de</td></tr>
      <tr><td>de facto standard</td><td>padrão de fato</td></tr>
      <tr><td>to reinforce</td><td>reforçar</td></tr>
      <tr><td>vindication</td><td>justificação, prova de acerto</td></tr>
      <tr><td>hyperscale customer</td><td>cliente de hiperescala (grandes nuvens)</td></tr>
      <tr><td>in-house</td><td>interno, próprio</td></tr>
      <tr><td>software stack</td><td>pilha de software</td></tr>
      <tr><td>jurisdiction</td><td>jurisdição</td></tr>
      <tr><td>to scrutinize</td><td>examinar minuciosamente</td></tr>
      <tr><td>to foresee</td><td>prever</td></tr>
    </table>`,
  writing:{
    task:{
      pt:`<h3>Sua vez</h3><p>Escreva um ensaio curto, de 250 a 300 palavras, em inglês. Pergunta: o sucesso da Nvidia prova que empresas devem priorizar apostas de longo prazo sobre resultados trimestrais, ou é um caso excepcional que não deve servir de regra?</p><p>Apresente os dois lados, use exemplos do texto, considere ao menos um contra-argumento e conclua com uma posição clara. Use registro formal.</p>`,
      en:`<h3>Your turn</h3><p>Write a short essay of 250 to 300 words in English. Question: does Nvidia's success prove that companies should prioritize long-term bets over quarterly results, or is it an exceptional case that should not become a rule?</p><p>Present both sides, use examples from the text, address at least one counterargument and end with a clear position. Use a formal register.</p>`
    },
    prompt:`I am a Brazilian business professional learning English, at level C1 (CEFR). Below is a short essay I wrote in English on whether Nvidia's success proves that companies should prioritize long-term bets.

Please:
1. Correct my mistakes, but do not rewrite my text. For each mistake, show what I wrote and the correct version.
2. Explain each mistake briefly, in English.
3. Comment on register and style: point out phrases that sound unnatural, too informal or translated from Portuguese, and suggest how a business magazine or strategy case study would phrase them.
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
          q:"The author says the popular version of Nvidia's story ___.",
          o:["gives too much credit to luck","pays too little attention to gaming","is accurate in almost every detail"],
          a:0,
          why:{pt:"Atribui demais à sorte.", en:"It credits luck too much."}
        },
        {
          q:"Guaranteeing that every chip ran CUDA ensured that developers' work ___.",
          o:["would run only on Nvidia hardware","would remain free of charge forever","would work on any company's chips"],
          a:0,
          why:{pt:"Rodaria só em hardware Nvidia.", en:"It would run only on Nvidia hardware."}
        },
        {
          q:"\"Each new library raised the cost of leaving\" describes ___.",
          o:["growing switching costs","falling chip prices","open competition"],
          a:0,
          why:{pt:"Custos de troca crescentes.", en:"Growing switching costs."}
        },
        {
          q:"AlexNet \"converted a latent option into a dominant position\" means that ___.",
          o:["an investment with uncertain value suddenly became decisive","Nvidia bought the company that had developed AlexNet","the company decided to abandon the CUDA platform"],
          a:0,
          why:{pt:"Um investimento incerto virou decisivo.", en:"An uncertain investment became decisive."}
        },
        {
          q:"According to the author, patience paid off mainly because ___.",
          o:["the investment created compounding switching costs","patient companies are almost always rewarded","its competitors were weak and badly managed"],
          a:0,
          why:{pt:"O investimento criou custos de troca crescentes.", en:"It created compounding switching costs."}
        },
        {
          q:"The final paragraph warns that Nvidia's moat ___.",
          o:["is not permanent","cannot be attacked","has already disappeared"],
          a:0,
          why:{pt:"Não é permanente.", en:"It is not permanent."}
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
        "Few turnarounds are as frequently retold, or as frequently misread, [[1]] Nvidia's.",
        "The popular version credits luck: a gaming chip that happened [[2]] suit neural networks.",
        "The decision was sustained for the better part [[3]] a decade.",
        "The company lowered the cost of experimentation [[4]] ensuring the code ran only on its hardware.",
        "These investments weighed [[5]] margins.",
        "The community coalesced [[6]] CUDA-based tools.",
        "Patience paid off because the investment created switching costs, not merely [[7]] it was patient.",
        "Their eventual value depends on developments no strategist can fully [[8]]."
      ],
      answers:{
        "1":["as"],
        "2":["to"],
        "3":["of"],
        "4":["while","whilst"],
        "5":["on"],
        "6":["around"],
        "7":["because"],
        "8":["foresee","predict","anticipate"]
      },
      why:{
        "1":{pt:"As… as — tão… quanto.", en:"As… as."},
        "2":{pt:"Happen to + verbo — por acaso.", en:"Happen to + verb."},
        "3":{pt:"The better part of — a maior parte de.", en:"The better part of."},
        "4":{pt:"While + -ing — ao mesmo tempo que.", en:"While + -ing."},
        "5":{pt:"Weigh on — pesar sobre.", en:"Weigh on."},
        "6":{pt:"Coalesce around — unir-se em torno de.", en:"Coalesce around."},
        "7":{pt:"Not merely because — não apenas porque.", en:"Not merely because."},
        "8":{pt:"Foresee — prever.", en:"Foresee."}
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
        "Nvidia's [[1]] from graphics to AI is often retold.",
        "Investors expressed deep [[2]] about CUDA.",
        "The libraries and training programs were [[3]].",
        "Critics saw the effort as a costly [[4]].",
        "Nvidia [[5]] its position with specialized libraries.",
        "Regulators have [[6]] the company's market power."
      ],
      hint:{"1":"ASCEND", "2":"SKEPTIC", "3":"SUBSIDY", "4":"DIVERT", "5":"FORCE", "6":"SCRUTINY"},
      answers:{
        "1":["ascent"],
        "2":["skepticism"],
        "3":["subsidized"],
        "4":["diversion"],
        "5":["reinforced"],
        "6":["scrutinized"]
      },
      why:{
        "1":{pt:"Substantivo de ascend — ascent.", en:"Noun from ascend — ascent."},
        "2":{pt:"Substantivo de skeptic — skepticism.", en:"Noun from skeptic — skepticism."},
        "3":{pt:"Verbo de subsidy, na passiva — subsidized.", en:"Verb from subsidy, passive — subsidized."},
        "4":{pt:"Substantivo de divert — diversion.", en:"Noun from divert — diversion."},
        "5":{pt:"Re- + in- + force, no passado — reinforced.", en:"Re- + in- + force, past — reinforced."},
        "6":{pt:"Verbo de scrutiny, no particípio — scrutinized.", en:"Verb from scrutiny, participle — scrutinized."}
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
        {src:"The decision was maintained for most of a decade.", key:"BETTER", text:"The decision was sustained for [[1]] a decade."},
        {src:"Returns were too small to stop the critics from complaining.", key:"SILENCE", text:"Returns were too small [[2]]."},
        {src:"The research community united around CUDA-based tools.", key:"COALESCED", text:"The research community [[3]] tools."},
        {src:"Nvidia became the standard in practice, not by law.", key:"FACTO", text:"Nvidia became the [[4]]."},
        {src:"No strategist can completely predict these developments.", key:"FORESEE", text:"These are developments no strategist [[5]]."}
      ],
      answers:{
        "1":["the better part of"],
        "2":["to silence the critics","to silence critics","to silence its critics"],
        "3":["coalesced around CUDA-based"],
        "4":["de facto standard"],
        "5":["can fully foresee","can completely foresee","can entirely foresee"]
      },
      why:{
        "1":{pt:"The better part of.", en:"The better part of."},
        "2":{pt:"Too + adjetivo + to.", en:"Too + adjective + to."},
        "3":{pt:"Coalesce around.", en:"Coalesce around."},
        "4":{pt:"De facto standard — padrão de fato.", en:"De facto standard."},
        "5":{pt:"Can + advérbio + foresee.", en:"Can + adverb + foresee."}
      }
    }
  ]
});
