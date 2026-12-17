// Gerado por tools/build-readings.mjs a partir de tools/readings/chatgpt-launch.mjs. Não edite aqui: edite a fonte.
addLesson({
  id:"chatgpt-launch-b2",
  title:"One Hundred Million in Two Months",
  kind:"reading",
  set:"chatgpt-launch",
  setTitle:"One Hundred Million in Two Months",
  setSub:{pt:"O lançamento do ChatGPT (30 de novembro de 2022)", en:"The launch of ChatGPT (30 November 2022)"},
  setSum:{
    pt:"Em 30 de novembro de 2022, a OpenAI publicou o ChatGPT como uma \"prévia de pesquisa\" gratuita. Em cinco dias, ele tinha um milhão de usuários; em cerca de dois meses, cem milhões. O texto explica a tecnologia por trás do chatbot, por que o lançamento surpreendeu até a própria empresa e como ele mudou a corrida da inteligência artificial nas grandes empresas de tecnologia.",
    en:"On 30 November 2022, OpenAI released ChatGPT as a free \"research preview.\" In five days it had one million users; in about two months, one hundred million. The text explains the technology behind the chatbot, why the launch surprised even the company itself and how it changed the artificial intelligence race among big tech companies."
  },
  year:2022,
  area:"ti",
  icon:"💬",
  color:"#e3edf9",
  level:"B2",
  part:1,
  order:703,
  tags:[
    "IT",
    "TI",
    "ChatGPT",
    "OpenAI",
    "artificial intelligence",
    "inteligência artificial",
    "large language model",
    "LLM",
    "chatbot",
    "RLHF",
    "generative AI",
    "IA generativa",
    "product launch"
  ],
  explanation:`
    <h2>The interface was the innovation</h2>
    <p>Technological breakthroughs are often less sudden than they appear. By late 2022, large language models had been improving for several years: the transformer architecture dated from 2017, and OpenAI's GPT-3, released to developers in 2020, could already produce fluent prose. Yet it was ChatGPT, launched on 30 November 2022 as a free "research preview," that turned the technology into a mass phenomenon. It passed one million users within five days and, according to an analysis by UBS reported in early 2023, reached an estimated 100 million monthly users in January — a pace unmatched by any consumer application before it.</p>
    <p>The underlying model, from the GPT-3.5 series, was not dramatically more capable than its predecessors. What changed was how it had been shaped and how it was presented. Building on research published earlier that year, OpenAI fine-tuned the model with reinforcement learning from human feedback: human labelers wrote demonstration answers and ranked alternative outputs, and those rankings were used to train a reward model that steered the system towards responses people found helpful. The result was a model that followed instructions, maintained context across a conversation and declined some harmful requests. Wrapped in a minimal chat interface, it required no programming skills and no setup.</p>
    <p>The competitive response was swift. Google, whose researchers had written the transformer paper, reportedly treated ChatGPT as an existential threat to its search business. Microsoft deepened a multibillion-dollar partnership with OpenAI and integrated a chatbot into Bing in February 2023; GPT-4 followed in March. Within a year, virtually every major technology company had announced a generative AI product.</p>
    <p>The model's shortcomings were equally conspicuous. It produced plausible but false statements, invented citations and could be coaxed into inappropriate outputs. Its launch, in other words, set two agendas at once: one commercial, centered on speed and scale, and one regulatory and ethical, concerned with reliability, accountability and the data on which such systems are trained.</p>`,
  credit:{
    pt:"Texto escrito pelo Claude (IA) para o Four Words, a partir das fontes abaixo.",
    en:"Text written by Claude (AI) for Four Words, based on the sources below."
  },
  sources:[
    {title:"OpenAI — Introducing ChatGPT (2022)", url:"https://openai.com/index/chatgpt/"},
    {
      title:"Reuters — ChatGPT sets record for fastest-growing user base, analyst note (2023)",
      url:"https://www.reuters.com/technology/chatgpt-sets-record-fastest-growing-user-base-analyst-note-2023-02-01/"
    },
    {
      title:"Ouyang et al. — Training language models to follow instructions with human feedback (2022)",
      url:"https://arxiv.org/abs/2203.02155"
    },
    {title:"OpenAI — GPT-4 (2023)", url:"https://openai.com/index/gpt-4-research/"}
  ],
  vocab:`
    <h3>Glossary</h3>
    <table>
      <tr><th>English</th><th>Português</th></tr>
      <tr><td>breakthrough</td><td>avanço, inovação decisiva</td></tr>
      <tr><td>fluent prose</td><td>texto fluente</td></tr>
      <tr><td>mass phenomenon</td><td>fenômeno de massa</td></tr>
      <tr><td>unmatched</td><td>sem igual</td></tr>
      <tr><td>predecessor</td><td>antecessor</td></tr>
      <tr><td>to fine-tune</td><td>ajustar (um modelo)</td></tr>
      <tr><td>labeler</td><td>rotulador(a)</td></tr>
      <tr><td>demonstration answer</td><td>resposta de demonstração</td></tr>
      <tr><td>reward model</td><td>modelo de recompensa</td></tr>
      <tr><td>to steer</td><td>direcionar, conduzir</td></tr>
      <tr><td>to decline</td><td>recusar</td></tr>
      <tr><td>setup</td><td>configuração</td></tr>
      <tr><td>swift</td><td>rápido</td></tr>
      <tr><td>existential threat</td><td>ameaça existencial</td></tr>
      <tr><td>partnership</td><td>parceria</td></tr>
      <tr><td>shortcoming</td><td>deficiência, falha</td></tr>
      <tr><td>conspicuous</td><td>evidente</td></tr>
      <tr><td>plausible</td><td>plausível</td></tr>
      <tr><td>to coax into</td><td>induzir a</td></tr>
      <tr><td>agenda</td><td>pauta</td></tr>
    </table>`,
  writing:{
    task:{
      pt:`<h3>Sua vez</h3><p>Escreva de 150 a 200 palavras em inglês, em dois parágrafos.</p><ol><li>Explique, como numa análise para colegas de TI, por que o sucesso do ChatGPT se deveu mais ao ajuste com feedback humano e à interface do que a um modelo radicalmente novo.</li><li>Dê a sua opinião: na sua área, quais são os maiores riscos de usar ferramentas como essa no trabalho, e como reduzi-los?</li></ol>`,
      en:`<h3>Your turn</h3><p>Write 150 to 200 words in English, in two paragraphs.</p><ol><li>Explain, as in an analysis for IT colleagues, why ChatGPT's success owed more to human-feedback tuning and the interface than to a radically new model.</li><li>Give your opinion: in your field, what are the biggest risks of using tools like this at work, and how can they be reduced?</li></ol>`
    },
    prompt:`I am a Brazilian IT professional learning English, at level B2 (CEFR). Below is a short text I wrote in English about the launch of ChatGPT.

Please:
1. Correct my mistakes, but do not rewrite my text. For each mistake, show what I wrote and the correct version.
2. Explain each mistake briefly, in English.
3. Check my IT vocabulary: tell me if any term would sound wrong or unusual to an English-speaking software professional, and suggest the standard term.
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
          q:"The first sentence suggests that breakthroughs ___.",
          o:["usually build on earlier work","usually happen overnight, without warning","are rarely important"],
          a:0,
          why:{pt:"Costumam ser menos repentinos do que parecem.", en:"They are often less sudden than they appear."}
        },
        {
          q:"According to the text, the GPT-3.5 model was ___.",
          o:["not dramatically better than earlier models","completely new","much smaller and cheaper to run than GPT-3"],
          a:0,
          why:{pt:"Não era muito mais capaz que os anteriores.", en:"Not dramatically more capable."}
        },
        {
          q:"The reward model was trained using ___.",
          o:["human rankings of outputs","results from a large search engine","users' passwords"],
          a:0,
          why:{pt:"Classificações humanas das respostas.", en:"Human rankings of outputs."}
        },
        {
          q:"Google saw ChatGPT as a threat mainly to its ___.",
          o:["search business","sales of phones and other hardware","email service"],
          a:0,
          why:{pt:"Ao negócio de busca.", en:"To its search business."}
        },
        {
          q:"The final paragraph says that the launch created ___.",
          o:["both commercial and ethical agendas","only commercial interest","a single regulation"],
          a:0,
          why:{pt:"Duas pautas ao mesmo tempo.", en:"Two agendas at once."}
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
        "Breakthroughs are often less sudden [[1]] they appear.",
        "The transformer architecture dated [[2]] 2017.",
        "It passed one million users [[3]] five days.",
        "The pace was unmatched [[4]] any consumer application before it.",
        "[[5]] on earlier research, OpenAI fine-tuned the model.",
        "The rankings steered the system [[6]] helpful responses.",
        "[[7]] a year, virtually every major company had a generative AI product.",
        "The model could be coaxed [[8]] inappropriate outputs."
      ],
      answers:{
        "1":["than"],
        "2":["from"],
        "3":["within"],
        "4":["by"],
        "5":["Building"],
        "6":["towards"],
        "7":["Within"],
        "8":["into"]
      },
      why:{
        "1":{pt:"Comparativo + than.", en:"Comparative + than."},
        "2":{pt:"Date from — datar de.", en:"Date from."},
        "3":{pt:"Within + período — em menos de.", en:"Within + period."},
        "4":{pt:"Unmatched by — sem igual em.", en:"Unmatched by."},
        "5":{pt:"Build on — partir de.", en:"Build on."},
        "6":{pt:"Steer towards — direcionar para.", en:"Steer towards."},
        "7":{pt:"Within a year — em menos de um ano.", en:"Within a year."},
        "8":{pt:"Coax into — induzir a.", en:"Coax into."}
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
        "The pace of adoption was [[1]].",
        "The new model was not much more [[2]] than its predecessors.",
        "The chatbot [[3]] some harmful requests.",
        "Google treated it as an [[4]] threat.",
        "The model's [[5]] were obvious from the start.",
        "Regulators worried about the [[6]] of the answers."
      ],
      hint:{"1":"MATCH", "2":"CAPABILITY", "3":"DECLINE", "4":"EXIST", "5":"SHORT", "6":"RELY"},
      answers:{
        "1":["unmatched"],
        "2":["capable"],
        "3":["declined"],
        "4":["existential"],
        "5":["shortcomings"],
        "6":["reliability"]
      },
      why:{
        "1":{pt:"Un- + matched — unmatched.", en:"Un- + matched — unmatched."},
        "2":{pt:"Adjetivo de capability — capable.", en:"Adjective from capability — capable."},
        "3":{pt:"Passado de decline — declined.", en:"Past of decline — declined."},
        "4":{pt:"Adjetivo de existence — existential.", en:"Adjective from existence — existential."},
        "5":{pt:"Substantivo composto, plural — shortcomings.", en:"Compound noun, plural — shortcomings."},
        "6":{pt:"Rely → reliable → reliability.", en:"Rely → reliable → reliability."}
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
        {
          src:"No consumer application had grown at this pace before.",
          key:"UNMATCHED",
          text:"The pace was [[1]] consumer application before it."
        },
        {src:"OpenAI used earlier research to fine-tune the model.", key:"BUILDING", text:"[[2]] research, OpenAI fine-tuned the model."},
        {src:"You did not need programming skills to use it.", key:"REQUIRED", text:"It [[3]] skills."},
        {src:"Google considered ChatGPT an existential threat.", key:"TREATED", text:"Google reportedly [[4]] existential threat."},
        {src:"The model was easily persuaded to produce bad outputs.", key:"COAXED", text:"The model could [[5]] bad outputs."}
      ],
      answers:{
        "1":["unmatched by any"],
        "2":["Building on earlier"],
        "3":["required no programming"],
        "4":["treated ChatGPT as an","treated it as an"],
        "5":["be coaxed into producing","easily be coaxed into","be easily coaxed into"]
      },
      why:{
        "1":{pt:"Unmatched by — sem igual em.", en:"Unmatched by."},
        "2":{pt:"Build on — partir de.", en:"Build on."},
        "3":{pt:"Require no — não exigir.", en:"Require no."},
        "4":{pt:"Treat X as Y — tratar X como Y.", en:"Treat X as Y."},
        "5":{pt:"Be coaxed into + -ing.", en:"Be coaxed into + -ing."}
      }
    }
  ]
});
