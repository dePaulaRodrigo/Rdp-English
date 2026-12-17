// Gerado por tools/build-readings.mjs a partir de tools/readings/nvidia-cuda.mjs. Não edite aqui: edite a fonte.
addLesson({
  id:"nvidia-cuda-b2",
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
  level:"B2",
  part:1,
  order:793,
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
    <h2>Building a moat before the castle</h2>
    <p>Corporate strategy textbooks distinguish between advantages that competitors can copy and those that compound over time. Nvidia's rise to the top of the global market-value rankings is a striking illustration of the second kind. The company's processors are formidable, but its most durable asset is a software platform launched almost two decades before the generative AI boom made it indispensable.</p>
    <p>In 2006, when Nvidia unveiled CUDA, graphics processors were specialized devices for rendering images. Their massively parallel architecture made them potentially useful for scientific computing, yet exploiting that potential required obscure graphics-programming techniques. CUDA allowed developers to write general-purpose code for GPUs in a dialect of C, and Nvidia took a series of decisions that sacrificed short-term margins for long-term reach: it built CUDA compatibility into its entire product line, including consumer gaming cards, distributed the toolkit free of charge and invested heavily in libraries, documentation and university partnerships. For years, the payoff was elusive. Revenue from scientific and data-center applications remained small, and some shareholders saw the spending as a distraction from the core business.</p>
    <p>The inflection point came in 2012, when AlexNet, a deep neural network trained on two consumer Nvidia GPUs, outperformed rival approaches in the ImageNet image-recognition challenge by a wide margin. Deep learning research subsequently standardized on Nvidia hardware and, crucially, on CUDA-based software, including libraries such as cuDNN that later underpinned major machine-learning frameworks. Nvidia doubled down, designing data-center accelerators and complete systems optimized for AI.</p>
    <p>When demand for AI computing surged after the launch of ChatGPT in late 2022, Nvidia was positioned to capture an outsized share of it. Its market capitalization passed $1 trillion in 2023 and, on 9 July 2025, it became the first public company to exceed $4 trillion. Rivals have developed competitive chips, and large customers are designing their own. Yet the switching costs created by millions of developers, years of optimized code and a mature toolchain remain substantial — a moat dug long before anyone knew how valuable the castle would become.</p>`,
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
      <tr><td>moat</td><td>fosso (vantagem competitiva duradoura)</td></tr>
      <tr><td>to compound</td><td>acumular-se, crescer sobre si mesmo</td></tr>
      <tr><td>striking</td><td>marcante</td></tr>
      <tr><td>durable asset</td><td>ativo duradouro</td></tr>
      <tr><td>indispensable</td><td>indispensável</td></tr>
      <tr><td>to unveil</td><td>revelar, lançar</td></tr>
      <tr><td>to render</td><td>renderizar</td></tr>
      <tr><td>massively parallel</td><td>massivamente paralelo</td></tr>
      <tr><td>obscure</td><td>obscuro, pouco conhecido</td></tr>
      <tr><td>dialect</td><td>dialeto</td></tr>
      <tr><td>margin</td><td>margem (de lucro)</td></tr>
      <tr><td>reach</td><td>alcance</td></tr>
      <tr><td>toolkit</td><td>conjunto de ferramentas</td></tr>
      <tr><td>elusive</td><td>difícil de alcançar</td></tr>
      <tr><td>shareholder</td><td>acionista</td></tr>
      <tr><td>inflection point</td><td>ponto de inflexão</td></tr>
      <tr><td>to outperform</td><td>superar o desempenho de</td></tr>
      <tr><td>to underpin</td><td>sustentar</td></tr>
      <tr><td>to double down</td><td>redobrar a aposta</td></tr>
      <tr><td>accelerator</td><td>acelerador (chip)</td></tr>
      <tr><td>outsized</td><td>desproporcionalmente grande</td></tr>
      <tr><td>switching costs</td><td>custos de troca</td></tr>
      <tr><td>toolchain</td><td>cadeia de ferramentas</td></tr>
    </table>`,
  writing:{
    task:{
      pt:`<h3>Sua vez</h3><p>Escreva de 150 a 200 palavras em inglês, em dois parágrafos.</p><ol><li>Explique, como num estudo de caso curto, a estratégia da Nvidia com o CUDA e por que ela criou custos de troca altos para os clientes.</li><li>Discuta os riscos: o que poderia ameaçar essa vantagem nos próximos anos?</li></ol>`,
      en:`<h3>Your turn</h3><p>Write 150 to 200 words in English, in two paragraphs.</p><ol><li>Explain, as in a short case study, Nvidia's strategy with CUDA and why it created high switching costs for customers.</li><li>Discuss the risks: what could threaten this advantage in the coming years?</li></ol>`
    },
    prompt:`I am a Brazilian business professional learning English, at level B2 (CEFR). Below is a short text I wrote in English about Nvidia's strategy with CUDA.

Please:
1. Correct my mistakes, but do not rewrite my text. For each mistake, show what I wrote and the correct version.
2. Explain each mistake briefly, in English.
3. Check my business vocabulary: tell me if any term would sound wrong or unusual to an English-speaking business analyst, and suggest the standard term.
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
          q:"The first paragraph presents Nvidia as an example of ___.",
          o:["an advantage that compounds over time","an advantage that is easy to copy","a company with weak products"],
          a:0,
          why:{pt:"Uma vantagem que se acumula.", en:"An advantage that compounds."}
        },
        {
          q:"Nvidia \"sacrificed short-term margins for long-term reach\" by ___.",
          o:["making CUDA free and widely available","raising the price of its high-end chips","stopping production of gaming products"],
          a:0,
          why:{pt:"Tornando o CUDA gratuito e amplamente disponível.", en:"Making CUDA free and widely available."}
        },
        {
          q:"Some shareholders saw the CUDA spending as ___.",
          o:["a distraction from the core business","the company's main source of revenue","a project that broke competition law"],
          a:0,
          why:{pt:"Distração do negócio principal.", en:"A distraction from the core business."}
        },
        {
          q:"After AlexNet, deep learning research ___.",
          o:["standardized on Nvidia hardware and software","moved away from GPUs to other chips","shifted mainly to smartphones"],
          a:0,
          why:{pt:"Padronizou-se em Nvidia.", en:"It standardized on Nvidia."}
        },
        {
          q:"The image of the moat and the castle suggests that Nvidia ___.",
          o:["built its defense before the market's value was clear","protected its offices with unusual physical security","copied the strategy its main rivals were using"],
          a:0,
          why:{pt:"Construiu a defesa antes de o valor ficar claro.", en:"It built its defense before the value was clear."}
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
        "Strategy textbooks distinguish [[1]] advantages competitors can copy and those that compound.",
        "Its most durable asset is a software platform launched almost two decades [[2]] the AI boom.",
        "Exploiting that potential required obscure graphics-programming techniques, [[3]] CUDA changed.",
        "Nvidia sacrificed short-term margins [[4]] long-term reach.",
        "It distributed the toolkit free [[5]] charge.",
        "AlexNet outperformed rival approaches [[6]] a wide margin.",
        "Nvidia was positioned to capture an outsized share [[7]] it.",
        "Switching costs remain substantial, [[8]] rivals have developed competitive chips."
      ],
      answers:{
        "1":["between"],
        "2":["before"],
        "3":["which","something"],
        "4":["for"],
        "5":["of"],
        "6":["by"],
        "7":["of"],
        "8":["although","though","even though"]
      },
      why:{
        "1":{pt:"Distinguish between — distinguir entre.", en:"Distinguish between."},
        "2":{pt:"X years before — X anos antes de.", en:"X years before."},
        "3":{pt:"Which — o que (refere-se à ideia anterior).", en:"Which — refers to the previous idea."},
        "4":{pt:"Sacrifice X for Y.", en:"Sacrifice X for Y."},
        "5":{pt:"Free of charge — gratuitamente.", en:"Free of charge."},
        "6":{pt:"By a wide margin — por larga margem.", en:"By a wide margin."},
        "7":{pt:"A share of — uma parcela de.", en:"A share of."},
        "8":{pt:"Concessão — although.", en:"Concession — although."}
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
        "CUDA became [[1]] for AI researchers.",
        "For years, the payoff remained [[2]].",
        "Nvidia showed long-term [[3]] in its strategy.",
        "AlexNet [[4]] all rival approaches.",
        "Nvidia's [[5]] passed $1 trillion in 2023.",
        "The software toolchain is now very [[6]]."
      ],
      hint:{"1":"DISPENSE", "2":"ELUDE", "3":"COMMIT", "4":"PERFORM", "5":"CAPITAL", "6":"MATURITY"},
      answers:{
        "1":["indispensable"],
        "2":["elusive"],
        "3":["commitment"],
        "4":["outperformed"],
        "5":["capitalization"],
        "6":["mature"]
      },
      why:{
        "1":{pt:"In- + dispense + -able — indispensable.", en:"In- + dispense + -able — indispensable."},
        "2":{pt:"Adjetivo de elude — elusive.", en:"Adjective from elude — elusive."},
        "3":{pt:"Substantivo de commit — commitment.", en:"Noun from commit — commitment."},
        "4":{pt:"Out- + perform, no passado — outperformed.", en:"Out- + perform, past — outperformed."},
        "5":{pt:"Capital → capitalize → capitalization.", en:"Capital → capitalize → capitalization."},
        "6":{pt:"Adjetivo de maturity — mature.", en:"Adjective from maturity — mature."}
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
        {src:"Nvidia gave up short-term margins to gain long-term reach.", key:"SACRIFICED", text:"Nvidia [[1]] margins for long-term reach."},
        {src:"For years, it was hard to see any payoff.", key:"ELUSIVE", text:"For years, the payoff [[2]]."},
        {src:"AlexNet beat rival approaches by a wide margin.", key:"OUTPERFORMED", text:"AlexNet [[3]] by a wide margin."},
        {src:"Nvidia increased its commitment to AI.", key:"DOUBLED", text:"Nvidia [[4]] AI."},
        {
          src:"Nvidia was in a position to capture a huge share of the demand.",
          key:"POSITIONED",
          text:"Nvidia [[5]] capture a huge share of the demand."
        }
      ],
      answers:{
        "1":["sacrificed short-term"],
        "2":["remained elusive","was elusive","proved elusive"],
        "3":["outperformed rival approaches"],
        "4":["doubled down on"],
        "5":["was positioned to","was well positioned to"]
      },
      why:{
        "1":{pt:"Sacrifice X for Y.", en:"Sacrifice X for Y."},
        "2":{pt:"Remain elusive — continuar difícil de alcançar.", en:"Remain elusive."},
        "3":{pt:"Outperform + objeto.", en:"Outperform + object."},
        "4":{pt:"Double down on — redobrar a aposta em.", en:"Double down on."},
        "5":{pt:"Be positioned to.", en:"Be positioned to."}
      }
    }
  ]
});
