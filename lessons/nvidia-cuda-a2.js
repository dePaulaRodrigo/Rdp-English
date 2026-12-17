// Gerado por tools/build-readings.mjs a partir de tools/readings/nvidia-cuda.mjs. Não edite aqui: edite a fonte.
addLesson({
  id:"nvidia-cuda-a2",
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
  level:"A2",
  part:1,
  order:791,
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
    <h2>From video games to artificial intelligence</h2>
    <p>Nvidia is an American company. For many years, it was famous for one product: graphics cards, the chips that make video games look beautiful. These chips, called GPUs, are very good at doing many small calculations at the same time.</p>
    <p>In 2006, Nvidia had an idea. Scientists and programmers could use GPUs for other jobs too, not only for games. So the company created CUDA, a free tool that helps programmers use GPUs for any kind of calculation. It cost Nvidia a lot of money, and for years, it did not make much profit. Some investors thought it was a mistake.</p>
    <p>Then artificial intelligence changed everything. In 2012, researchers used two Nvidia GPUs to train a program that recognized images much better than any program before. After that, AI researchers everywhere started to use Nvidia chips and CUDA. When ChatGPT arrived in 2022, companies needed thousands of GPUs to train and run AI.</p>
    <p>Nvidia's value grew fast. In 2023, the company was worth more than one trillion dollars. In July 2025, it became the first company in history worth four trillion dollars. Its old idea was finally paying off.</p>`,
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
      <tr><td>graphics card</td><td>placa de vídeo</td></tr>
      <tr><td>chip</td><td>chip</td></tr>
      <tr><td>calculation</td><td>cálculo</td></tr>
      <tr><td>at the same time</td><td>ao mesmo tempo</td></tr>
      <tr><td>idea</td><td>ideia</td></tr>
      <tr><td>tool</td><td>ferramenta</td></tr>
      <tr><td>profit</td><td>lucro</td></tr>
      <tr><td>investor</td><td>investidor</td></tr>
      <tr><td>mistake</td><td>erro</td></tr>
      <tr><td>researcher</td><td>pesquisador</td></tr>
      <tr><td>to train (AI)</td><td>treinar (IA)</td></tr>
      <tr><td>to recognize</td><td>reconhecer</td></tr>
      <tr><td>value</td><td>valor</td></tr>
      <tr><td>to be worth</td><td>valer</td></tr>
      <tr><td>to pay off</td><td>valer a pena, dar retorno</td></tr>
    </table>`,
  writing:{
    task:{
      pt:`<h3>Sua vez</h3><p>Escreva de 3 a 5 frases em inglês sobre o texto. Responda: o que é o CUDA? Por que alguns investidores acharam que era um erro? Como a inteligência artificial mudou a história da Nvidia?</p><p>Use o passado: <i>created, thought, used, became</i>.</p>`,
      en:`<h3>Your turn</h3><p>Write 3 to 5 sentences in English about the text. Answer: what is CUDA? Why did some investors think it was a mistake? How did artificial intelligence change Nvidia's story?</p><p>Use the past: <i>created, thought, used, became</i>.</p>`
    },
    prompt:`I am a Brazilian learner of English at level A2 (CEFR). Below is a short text I wrote in English about Nvidia's strategy with CUDA.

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
      id:"comprehension", rev:1,
      title:"Understanding the Text",
      type:"mc",
      instructions:{pt:"Escolha a opção certa de acordo com o texto.", en:"Choose the correct option according to the text."},
      items:[
        {
          q:"For many years, Nvidia was famous for ___.",
          o:["graphics cards","smartphones and tablets","social media"],
          a:0,
          why:{pt:"Placas de vídeo.", en:"Graphics cards."}
        },
        {
          q:"GPUs are very good at ___.",
          o:["doing many small calculations at the same time","storing millions of photos and videos for a long time","phone calls"],
          a:0,
          why:{pt:"Muitos cálculos ao mesmo tempo.", en:"Many calculations at the same time."}
        },
        {
          q:"CUDA helps programmers ___.",
          o:["use GPUs for any kind of calculation","design video games for children and teenagers only","sell chips"],
          a:0,
          why:{pt:"Usar GPUs para qualquer cálculo.", en:"Use GPUs for any calculation."}
        },
        {
          q:"In 2012, researchers used Nvidia GPUs to ___.",
          o:["recognize images","play new games at much higher speeds than before","send emails"],
          a:0,
          why:{pt:"Reconhecer imagens.", en:"Recognize images."}
        },
        {
          q:"In July 2025, Nvidia became the first company worth ___.",
          o:["four trillion dollars","one billion dollars","four million dollars"],
          a:0,
          why:{pt:"Quatro trilhões de dólares.", en:"Four trillion dollars."}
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
          q:"Money that a company earns after paying its costs is ___.",
          o:["profit","value","tool"],
          a:0,
          why:{pt:"Profit — lucro.", en:"Profit."}
        },
        {
          q:"A person who puts money into a company is an ___.",
          o:["investor","researcher","programmer"],
          a:0,
          why:{pt:"Investor — investidor.", en:"Investor."}
        },
        {
          q:"Something you use to do a job is a ___.",
          o:["tool","chip","mistake"],
          a:0,
          why:{pt:"Tool — ferramenta.", en:"Tool."}
        },
        {
          q:"When an effort finally gives good results, it pays ___.",
          o:["off","on","in"],
          a:0,
          why:{pt:"Pay off — dar retorno.", en:"Pay off."}
        },
        {
          q:"Something you do wrong is a ___.",
          o:["mistake","value","card"],
          a:0,
          why:{pt:"Mistake — erro.", en:"Mistake."}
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
        "Nvidia was famous for graphics [[1]] for video games.",
        "In 2006, it created CUDA, a free [[2]] for programmers.",
        "For years, CUDA did not make much [[3]].",
        "AI [[4]] started to use Nvidia chips after 2012.",
        "In 2025, the company was [[5]] four trillion dollars: the old idea finally paid [[6]]."
      ],
      bank:["cards","tool","profit","researchers","worth","off","phones","doctors","up"],
      answers:{
        "1":["cards"],
        "2":["tool"],
        "3":["profit"],
        "4":["researchers"],
        "5":["worth"],
        "6":["off"]
      },
      why:{
        "1":{pt:"Graphics cards — placas de vídeo.", en:"Graphics cards."},
        "2":{pt:"Tool — ferramenta.", en:"Tool."},
        "3":{pt:"Profit — lucro.", en:"Profit."},
        "4":{pt:"Researchers — pesquisadores.", en:"Researchers."},
        "5":{pt:"Be worth — valer.", en:"Be worth."},
        "6":{pt:"Pay off — dar retorno.", en:"Pay off."}
      }
    },
    {
      id:"past-continuous",
      title:"What Was Happening?",
      type:"gap",
      layout:"text",
      instructions:{
        pt:"Escolha a forma certa: passado contínuo (was/were + -ing) para a ação em andamento, passado simples para a ação que acontece no meio dela.",
        en:"Choose the correct form: past continuous (was/were + -ing) for the action in progress, past simple for the action that happens in the middle of it."
      },
      lines:[
        "Nvidia [[1]] chips for games when it had the idea for CUDA.",
        "Investors were complaining about costs when AI [[2]] to grow.",
        "Researchers [[3]] with GPUs when they made a big discovery in 2012.",
        "Companies were looking for more chips when ChatGPT [[4]].",
        "Nvidia's value [[5]] fast when it reached four trillion dollars."
      ],
      opts:{
        "1":["was making","were making","made"],
        "2":["started","was starting to","starts"],
        "3":["were working","was working","work"],
        "4":["arrived","was arriving","arrives"],
        "5":["was growing","were growing","grows"]
      },
      answers:{
        "1":["was making"],
        "2":["started"],
        "3":["were working"],
        "4":["arrived"],
        "5":["was growing"]
      },
      why:{
        "1":{pt:"Ação em andamento, sujeito singular — was making.", en:"Action in progress, singular — was making."},
        "2":{pt:"Ação que acontece no meio — started.", en:"The interrupting action — started."},
        "3":{pt:"Sujeito plural — were working.", en:"Plural subject — were working."},
        "4":{pt:"Ação pontual — arrived.", en:"Single event — arrived."},
        "5":{pt:"Ação em andamento, singular — was growing.", en:"In progress, singular — was growing."}
      }
    }
  ]
});
