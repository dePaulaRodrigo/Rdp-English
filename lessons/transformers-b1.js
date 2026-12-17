// Gerado por tools/build-readings.mjs a partir de tools/readings/transformers.mjs. Não edite aqui: edite a fonte.
addLesson({
  id:"transformers-b1",
  title:"Attention Is All You Need",
  kind:"reading",
  set:"transformers",
  setTitle:"Attention Is All You Need",
  setSub:{pt:"O artigo de 2017 que deu origem aos grandes modelos de linguagem", en:"The 2017 paper behind today's large language models"},
  setSum:{
    pt:"Em 2017, oito pesquisadores do Google publicaram um artigo que propunha uma nova arquitetura de rede neural, o Transformer, baseada num mecanismo chamado atenção. Ele era mais rápido de treinar e melhor em tradução automática. Em poucos anos, tornou-se a base de modelos como o GPT e o BERT e de assistentes como o ChatGPT. O texto explica a ideia central, por que ela funcionou e quais são os seus limites.",
    en:"In 2017, eight Google researchers published a paper proposing a new neural network architecture, the Transformer, based on a mechanism called attention. It was faster to train and better at machine translation. Within a few years it became the basis of models such as GPT and BERT and of assistants such as ChatGPT. The text explains the central idea, why it worked and what its limits are."
  },
  year:2017,
  area:"ti",
  icon:"🧠",
  color:"#e3edf9",
  level:"B1",
  part:1,
  order:172,
  tags:[
    "IT",
    "TI",
    "artificial intelligence",
    "inteligência artificial",
    "AI",
    "IA",
    "machine learning",
    "transformer",
    "attention",
    "large language model",
    "LLM",
    "neural network",
    "rede neural"
  ],
  explanation:`
    <h2>The paper that changed artificial intelligence</h2>
    <p>In June 2017, eight researchers working at Google published a paper with an unusual title: "Attention Is All You Need". It was only fifteen pages long, but it has become one of the most cited papers in the history of computer science.</p>
    <p>At the time, the best language models were recurrent neural networks. They processed text in order, one word after another, and carried a kind of memory from each word to the next. This worked, but it had two problems. First, because each step depended on the previous one, the calculations could not easily be done in parallel, so training was slow. Second, the models often "forgot" information from the beginning of long sentences.</p>
    <p>The authors proposed a new architecture, the Transformer, which removed recurrence completely. Instead, it relies on a mechanism called self-attention. For every word, the model calculates how relevant each of the other words in the text is, and it uses that information to build a richer representation of the word in context. Because all these calculations can be done at the same time, the Transformer can take full advantage of modern graphics processors (GPUs).</p>
    <p>The results were impressive. In machine translation from English to German and French, the Transformer beat the best existing systems, and it needed a fraction of the training time. Within about a year, other researchers adopted the architecture: OpenAI released the first GPT model, and Google released BERT. When ChatGPT was launched in November 2022, it was built on the same basic idea.</p>
    <p>Transformers also have limits. The cost of attention grows quickly with the length of the text, and the models can produce fluent answers that are false, a problem usually called "hallucination".</p>`,
  credit:{
    pt:"Texto escrito pelo Claude (IA) para o Four Words, a partir das fontes abaixo.",
    en:"Text written by Claude (AI) for Four Words, based on the sources below."
  },
  sources:[
    {title:"Vaswani, A. et al. — Attention Is All You Need (arXiv, 2017)", url:"https://arxiv.org/abs/1706.03762"},
    {
      title:"Google Research — Transformer: A Novel Neural Network Architecture for Language Understanding (2017)",
      url:"https://research.google/blog/transformer-a-novel-neural-network-architecture-for-language-understanding/"
    },
    {
      title:"Devlin, J. et al. — BERT: Pre-training of Deep Bidirectional Transformers (arXiv, 2018)",
      url:"https://arxiv.org/abs/1810.04805"
    },
    {title:"OpenAI — Introducing ChatGPT (2022)", url:"https://openai.com/index/chatgpt/"}
  ],
  vocab:`
    <h3>Glossary</h3>
    <table>
      <tr><th>English</th><th>Português</th></tr>
      <tr><td>to cite</td><td>citar</td></tr>
      <tr><td>computer science</td><td>ciência da computação</td></tr>
      <tr><td>recurrent neural network</td><td>rede neural recorrente</td></tr>
      <tr><td>to process</td><td>processar</td></tr>
      <tr><td>in parallel</td><td>em paralelo</td></tr>
      <tr><td>architecture</td><td>arquitetura</td></tr>
      <tr><td>recurrence</td><td>recorrência</td></tr>
      <tr><td>to rely on</td><td>depender de, basear-se em</td></tr>
      <tr><td>self-attention</td><td>autoatenção</td></tr>
      <tr><td>relevant</td><td>relevante</td></tr>
      <tr><td>representation</td><td>representação</td></tr>
      <tr><td>graphics processor (GPU)</td><td>processador gráfico (GPU)</td></tr>
      <tr><td>machine translation</td><td>tradução automática</td></tr>
      <tr><td>to launch</td><td>lançar</td></tr>
      <tr><td>fluent</td><td>fluente</td></tr>
      <tr><td>hallucination</td><td>alucinação</td></tr>
    </table>`,
  writing:{
    task:{
      pt:`<h3>Sua vez</h3><p>Escreva um parágrafo de 80 a 120 palavras em inglês. Explique, com as suas palavras, quais eram os problemas dos modelos antigos e como o Transformer os resolveu. Termine com a sua opinião: você confia nas respostas de ferramentas de IA no seu trabalho? Por quê?</p><p>Dica: use conectores como <i>because, so, however, as a result</i>.</p>`,
      en:`<h3>Your turn</h3><p>Write a paragraph of 80 to 120 words in English. Explain, in your own words, what problems the older models had and how the Transformer solved them. End with your opinion: do you trust the answers of AI tools at work? Why?</p><p>Tip: use linking words such as <i>because, so, however, as a result</i>.</p>`
    },
    prompt:`I am a Brazilian learner of English at level B1 (CEFR). Below is a paragraph I wrote in English about the Transformer architecture and large language models.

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
          q:"The paper was ___.",
          o:["short but very influential","long and almost unknown outside Google","by one person"],
          a:0,
          why:{pt:"Só quinze páginas, mas um dos mais citados.", en:"Only fifteen pages, but one of the most cited."}
        },
        {
          q:"Recurrent networks were slow to train because ___.",
          o:["each step depended on the previous one","they needed far too many GPUs to run at all","no memory"],
          a:0,
          why:{
            pt:"Cada passo dependia do anterior; não dava para paralelizar.",
            en:"Each step depended on the previous one, so it could not be parallelized."
          }
        },
        {
          q:"The Transformer replaced recurrence with ___.",
          o:["self-attention","translation","a larger memory"],
          a:0,
          why:{pt:"A arquitetura se baseia em autoatenção.", en:"The architecture relies on self-attention."}
        },
        {
          q:"In translation tests, the Transformer ___.",
          o:["beat the best systems and trained faster","was slower to train but much more accurate","German only"],
          a:0,
          why:{pt:"Superou os melhores sistemas com uma fração do tempo.", en:"It beat the best systems with a fraction of the training time."}
        },
        {
          q:"\"Hallucination\" means that a model ___.",
          o:["produces fluent answers that are false","stops working","forgets long sentences"],
          a:0,
          why:{pt:"Respostas fluentes, mas falsas.", en:"Fluent but false answers."}
        }
      ]
    },
    {
      id:"vocabulary",
      title:"AI Vocabulary in Context",
      type:"gap",
      layout:"text",
      instructions:{
        pt:"Complete o texto com as palavras do banco. Algumas palavras não se usam.",
        en:"Complete the text with the words in the bank. Some words are not used."
      },
      lines:[
        "Recurrent networks [[1]] text one word after another.",
        "Their calculations could not easily be done in [[2]].",
        "The Transformer has a new [[3]] based on self-attention.",
        "For every word, the model calculates how [[4]] the other words are.",
        "Transformers take full advantage of [[5]].",
        "A false answer that sounds correct is called a [[6]]."
      ],
      bank:["process","parallel","architecture","relevant","GPUs","hallucination","printers","series","bug"],
      answers:{
        "1":["process"],
        "2":["parallel"],
        "3":["architecture"],
        "4":["relevant"],
        "5":["GPUs"],
        "6":["hallucination"]
      },
      why:{
        "1":{pt:"Process text — processar texto.", en:"Process text."},
        "2":{pt:"In parallel — em paralelo.", en:"In parallel — at the same time."},
        "3":{pt:"Architecture — arquitetura (de um modelo).", en:"Architecture — the design of a model."},
        "4":{pt:"Relevant — relevante.", en:"Relevant — important for the context."},
        "5":{pt:"GPUs — processadores gráficos.", en:"GPUs — graphics processors."},
        "6":{pt:"Hallucination — alucinação.", en:"Hallucination."}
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
        "The paper has been [[1]] by thousands of researchers.",
        "Older models were often [[2]] with long sentences.",
        "The authors made a bold [[3]].",
        "The model builds a [[4]] of each word in context.",
        "The results were very [[5]].",
        "The models sometimes give answers that are [[6]]."
      ],
      hint:{"1":"CITATION", "2":"SUCCESSFUL", "3":"PROPOSE", "4":"REPRESENT", "5":"IMPRESS", "6":"ACCURATE"},
      answers:{
        "1":["cited"],
        "2":["unsuccessful"],
        "3":["proposal"],
        "4":["representation"],
        "5":["impressive"],
        "6":["inaccurate"]
      },
      why:{
        "1":{pt:"Particípio de cite (passiva) — cited.", en:"Past participle of cite (passive) — cited."},
        "2":{pt:"Prefixo un- — unsuccessful.", en:"The prefix un- — unsuccessful."},
        "3":{pt:"Substantivo de propose: -AL — proposal.", en:"Noun from propose: -AL — proposal."},
        "4":{pt:"Substantivo de represent: -ATION — representation.", en:"Noun from represent: -ATION — representation."},
        "5":{pt:"Adjetivo de impress: -IVE — impressive.", en:"Adjective from impress: -IVE — impressive."},
        "6":{pt:"Prefixo in- — inaccurate.", en:"The prefix in- — inaccurate."}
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
          q:"The title \"Attention Is All You Need\" suggests that the authors ___.",
          o:["believed attention alone was enough","wanted readers to pay close attention to every detail of the paper","used no attention"],
          a:0,
          why:{pt:"Atenção sozinha bastava, sem recorrência.", en:"Attention alone was enough, without recurrence."}
        },
        {
          q:"The connection between the Transformer and GPUs is that ___.",
          o:["GPUs are good at doing many calculations at once","GPUs were invented specially for running Transformers","no computers"],
          a:0,
          why:{pt:"GPUs fazem muitos cálculos ao mesmo tempo.", en:"GPUs do many calculations at the same time."}
        },
        {
          q:"The speed of adoption suggests that ___.",
          o:["researchers quickly saw the advantages","Google forced other companies to use it","the paper was secret"],
          a:0,
          why:{pt:"Em cerca de um ano, outros adotaram a ideia.", en:"Within about a year, others adopted the idea."}
        },
        {
          q:"The last paragraph warns that ___.",
          o:["AI answers still need to be checked","Transformers will disappear soon","long texts are always correct"],
          a:0,
          why:{pt:"Respostas fluentes podem ser falsas.", en:"Fluent answers can be false."}
        }
      ]
    }
  ]
});
