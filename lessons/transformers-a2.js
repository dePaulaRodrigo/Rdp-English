// Gerado por tools/build-readings.mjs a partir de tools/readings/transformers.mjs. Não edite aqui: edite a fonte.
addLesson({
  id:"transformers-a2",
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
  level:"A2",
  part:1,
  order:171,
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
    <h2>The idea behind AI chatbots</h2>
    <p>Today, millions of people talk to AI chatbots every day. They ask questions, translate texts and write emails. But where did this technology come from?</p>
    <p>An important part of the story is a scientific paper from 2017. Eight researchers at Google wrote it, and its title was "Attention Is All You Need". In the paper, they presented a new kind of computer model for language. They called it the Transformer.</p>
    <p>Older models read a sentence one word at a time, from left to right, like a person reading slowly. The Transformer looks at all the words in a sentence at the same time. For each word, it decides which other words are important to understand it. For example, in the sentence "The cat didn't eat the fish because it was tired", the model learns that "it" probably means the cat, not the fish. This is called attention.</p>
    <p>Because the Transformer can work on all the words at once, computers can train it much faster. Soon, other companies used the same idea. The "T" in GPT, the model behind ChatGPT, means "Transformer". But these models are not perfect: sometimes they give answers that sound correct but are wrong.</p>`,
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
      <tr><td>chatbot</td><td>chatbot, robô de conversa</td></tr>
      <tr><td>to translate</td><td>traduzir</td></tr>
      <tr><td>scientific paper</td><td>artigo científico</td></tr>
      <tr><td>researcher</td><td>pesquisador</td></tr>
      <tr><td>model</td><td>modelo</td></tr>
      <tr><td>at the same time</td><td>ao mesmo tempo</td></tr>
      <tr><td>to decide</td><td>decidir</td></tr>
      <tr><td>important</td><td>importante</td></tr>
      <tr><td>attention</td><td>atenção</td></tr>
      <tr><td>to train</td><td>treinar</td></tr>
      <tr><td>at once</td><td>de uma vez</td></tr>
      <tr><td>to sound correct</td><td>parecer correto</td></tr>
    </table>`,
  writing:{
    task:{
      pt:`<h3>Sua vez</h3><p>Escreva de 3 a 5 frases em inglês sobre o texto. Responda: o que é o Transformer? Qual é a diferença entre ele e os modelos antigos? Você usa chatbots? Para quê?</p><p>Use o presente simples: <i>reads, looks, decides, use</i>.</p>`,
      en:`<h3>Your turn</h3><p>Write 3 to 5 sentences in English about the text. Answer: what is the Transformer? How is it different from older models? Do you use chatbots? What for?</p><p>Use the present simple: <i>reads, looks, decides, use</i>.</p>`
    },
    prompt:`I am a Brazilian learner of English at level A2 (CEFR). Below is a short text I wrote in English about the Transformer architecture and large language models.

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
          q:"The paper was written by researchers at ___.",
          o:["Google","OpenAI","a university in Brazil"],
          a:0,
          why:{pt:"Oito pesquisadores do Google.", en:"Eight researchers at Google."}
        },
        {
          q:"Older models read a sentence ___.",
          o:["one word at a time","all at once","from right to left"],
          a:0,
          why:{pt:"Uma palavra de cada vez, da esquerda para a direita.", en:"One word at a time, from left to right."}
        },
        {
          q:"In the example, \"it\" probably means ___.",
          o:["the cat","the fish","the sentence"],
          a:0,
          why:{pt:"O gato estava cansado.", en:"The cat was tired."}
        },
        {
          q:"Computers can train the Transformer ___.",
          o:["much faster","only at night","more slowly"],
          a:0,
          why:{pt:"Por processar tudo de uma vez, treina mais rápido.", en:"Because it works on everything at once, it trains faster."}
        },
        {
          q:"The \"T\" in GPT means ___.",
          o:["Transformer","Text","Translation"],
          a:0,
          why:{pt:"GPT termina com Transformer.", en:"GPT ends with Transformer."}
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
          q:"A program that answers you in a conversation is a ___.",
          o:["chatbot","paper","researcher"],
          a:0,
          why:{pt:"Chatbot — programa de conversa.", en:"Chatbot — a program you talk to."}
        },
        {
          q:"A person who studies something scientifically is a ___.",
          o:["researcher","reader","model"],
          a:0,
          why:{pt:"Researcher — pesquisador.", en:"Researcher — a scientist who studies a subject."}
        },
        {
          q:"To change a text from one language to another is to ___ it.",
          o:["translate","train","decide"],
          a:0,
          why:{pt:"Translate — traduzir.", en:"Translate — put into another language."}
        },
        {
          q:"To teach a computer model with a lot of data is to ___ it.",
          o:["train","sound","read"],
          a:0,
          why:{pt:"Train a model — treinar um modelo.", en:"Train a model — teach it with data."}
        },
        {
          q:"All together, not one by one, is ___.",
          o:["at once","slowly","from left to right"],
          a:0,
          why:{pt:"At once — de uma vez, ao mesmo tempo.", en:"At once — at the same time."}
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
        "In 2017, eight [[1]] at Google wrote a paper about a new model called the [[2]].",
        "Older models read one [[3]] at a time. The Transformer looks at all the words at the same time and uses [[4]] to find the important ones.",
        "It is faster to [[5]], and it is the base of many [[6]] today."
      ],
      bank:["researchers","Transformer","word","attention","train","chatbots","teachers","letter","print"],
      answers:{
        "1":["researchers"],
        "2":["Transformer"],
        "3":["word"],
        "4":["attention"],
        "5":["train"],
        "6":["chatbots"]
      },
      why:{
        "1":{pt:"Researchers — pesquisadores.", en:"Researchers."},
        "2":{pt:"O nome do modelo é Transformer.", en:"The model is called the Transformer."},
        "3":{pt:"One word at a time — uma palavra de cada vez.", en:"One word at a time."},
        "4":{pt:"O mecanismo se chama atenção.", en:"The mechanism is called attention."},
        "5":{pt:"Faster to train — mais rápido de treinar.", en:"Faster to train."},
        "6":{pt:"É a base de muitos chatbots.", en:"It is the base of many chatbots."}
      }
    },
    {
      id:"present-simple",
      title:"How It Works: Present Simple",
      type:"gap",
      layout:"text",
      instructions:{
        pt:"Escolha a forma certa do verbo no presente simples. Atenção ao -s com he, she, it.",
        en:"Choose the correct form of the verb in the present simple. Pay attention to -s with he, she, it."
      },
      lines:[
        "The Transformer [[1]] at all the words at the same time.",
        "Older models [[2]] one word at a time.",
        "For each word, the model [[3]] which other words are important.",
        "Many people [[4]] chatbots at work.",
        "A chatbot [[5]] always give correct answers."
      ],
      opts:{
        "1":["looks","look","looking"],
        "2":["read","reads","reading"],
        "3":["decides","decide","decided to"],
        "4":["use","uses","using"],
        "5":["doesn't","don't","isn't"]
      },
      answers:{
        "1":["looks"],
        "2":["read"],
        "3":["decides"],
        "4":["use"],
        "5":["doesn't"]
      },
      why:{
        "1":{pt:"Sujeito singular (it): -S — looks.", en:"Singular subject (it): -S — looks."},
        "2":{pt:"Sujeito plural: sem -S — read.", en:"Plural subject: no -S — read."},
        "3":{pt:"The model = it: -S — decides.", en:"The model = it: -S — decides."},
        "4":{pt:"People é plural — use.", en:"People is plural — use."},
        "5":{pt:"Negativa com he/she/it — doesn't + verbo.", en:"Negative with he/she/it — doesn't + verb."}
      }
    }
  ]
});
