// Gerado por tools/build-readings.mjs a partir de tools/readings/transformers.mjs. Não edite aqui: edite a fonte.
addLesson({
  id:"transformers-b2",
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
  level:"B2",
  part:1,
  order:173,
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
    <h2>Attention Is All You Need: an architecture that took over</h2>
    <p>Few research papers can claim to have reshaped an entire industry. "Attention Is All You Need", posted in June 2017 by eight researchers then at Google and presented at that year's NeurIPS conference, is one of them. Its central proposal — a neural network architecture called the Transformer — now underlies virtually every large language model in use.</p>
    <p>The paper set out to improve sequence transduction, the task of converting one sequence into another, as in machine translation. The dominant approaches at the time relied on recurrent neural networks, often combined with an "attention" mechanism that helped the model focus on relevant parts of the input. Recurrence, however, imposed a fundamental constraint: because each hidden state depended on the previous one, computation was inherently sequential, which limited how efficiently models could be trained on parallel hardware.</p>
    <p>The authors' insight was that attention, previously an add-on, could do all the work. In self-attention, every token in a sequence is compared with every other token; the model computes weights expressing how much each one should contribute to the representation of the others. Stacking many such layers, with several attention "heads" running in parallel, allows the network to capture grammatical, semantic and long-distance relationships. Since no step waits for the previous one, training could be spread across GPUs far more effectively.</p>
    <p>The empirical results justified the boldness of the title. On standard English-to-German and English-to-French translation benchmarks, the Transformer surpassed the previous state of the art at a fraction of the training cost. Adoption followed rapidly. In 2018, OpenAI's first GPT model used the decoder half of the architecture for text generation, while Google's BERT used the encoder half for understanding tasks. Scaling these models up with more data and computing power produced the systems behind ChatGPT, launched in November 2022.</p>
    <p>The architecture is not without drawbacks. Because every token attends to every other, the cost of standard attention grows quadratically with the length of the input, a challenge that has generated a large body of research on more efficient variants. And fluency is not the same as reliability: Transformer-based models can generate plausible but false statements, which is why their output still requires human verification.</p>`,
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
      <tr><td>to reshape</td><td>remodelar</td></tr>
      <tr><td>to underlie</td><td>estar na base de</td></tr>
      <tr><td>sequence transduction</td><td>transdução de sequências</td></tr>
      <tr><td>hidden state</td><td>estado oculto</td></tr>
      <tr><td>inherently sequential</td><td>intrinsecamente sequencial</td></tr>
      <tr><td>parallel hardware</td><td>hardware paralelo</td></tr>
      <tr><td>add-on</td><td>complemento</td></tr>
      <tr><td>token</td><td>token (unidade de texto)</td></tr>
      <tr><td>weight</td><td>peso</td></tr>
      <tr><td>layer</td><td>camada</td></tr>
      <tr><td>attention head</td><td>cabeça de atenção</td></tr>
      <tr><td>long-distance relationship</td><td>relação de longa distância</td></tr>
      <tr><td>benchmark</td><td>benchmark, teste de referência</td></tr>
      <tr><td>state of the art</td><td>estado da arte</td></tr>
      <tr><td>decoder / encoder</td><td>decodificador / codificador</td></tr>
      <tr><td>drawback</td><td>desvantagem</td></tr>
      <tr><td>to grow quadratically</td><td>crescer quadraticamente</td></tr>
      <tr><td>reliability</td><td>confiabilidade</td></tr>
    </table>`,
  writing:{
    task:{
      pt:`<h3>Sua vez</h3><p>Escreva de 150 a 200 palavras em inglês, em dois parágrafos.</p><ol><li>Explique a um colega que não é da área de IA o que é autoatenção e por que ela tornou o treinamento mais eficiente.</li><li>Dê a sua opinião: na sua área, quais tarefas os modelos baseados em Transformers fazem bem, e em quais ainda não se pode confiar neles?</li></ol>`,
      en:`<h3>Your turn</h3><p>Write 150 to 200 words in English, in two paragraphs.</p><ol><li>Explain to a colleague who does not work in AI what self-attention is and why it made training more efficient.</li><li>Give your opinion: in your field, which tasks do Transformer-based models do well, and in which can they not yet be trusted?</li></ol>`
    },
    prompt:`I am a Brazilian IT professional learning English, at level B2 (CEFR). Below is a short text I wrote in English about the Transformer architecture and large language models.

Please:
1. Correct my mistakes, but do not rewrite my text. For each mistake, show what I wrote and the correct version.
2. Explain each mistake briefly, in English.
3. Check my technical vocabulary: tell me if any term would sound wrong or unusual to an English-speaking software engineer or data scientist, and suggest the standard term.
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
          q:"The main problem with recurrence was that ___.",
          o:["computation had to happen step by step","the models needed far too little memory","the models could not be used to translate"],
          a:0,
          why:{pt:"Cada estado dependia do anterior: computação sequencial.", en:"Each state depended on the previous one: sequential computation."}
        },
        {
          q:"Before the Transformer, attention was ___.",
          o:["an add-on to recurrent models","unknown to most researchers","used only for image tasks"],
          a:0,
          why:{pt:"Era um complemento das redes recorrentes.", en:"It was an add-on to recurrent networks."}
        },
        {
          q:"Several attention heads running in parallel allow the model to ___.",
          o:["capture different kinds of relationships","learn from much less data","work without using GPUs"],
          a:0,
          why:{
            pt:"Capturam relações gramaticais, semânticas e de longa distância.",
            en:"They capture grammatical, semantic and long-distance relationships."
          }
        },
        {
          q:"GPT and BERT differ in that ___.",
          o:["they use different halves of the architecture","only GPT is based on the Transformer","BERT was not released until 2022"],
          a:0,
          why:{pt:"GPT usa o decodificador; BERT, o codificador.", en:"GPT uses the decoder; BERT uses the encoder."}
        },
        {
          q:"The quadratic cost of attention is a problem for ___.",
          o:["long inputs","short sentences","translation into French"],
          a:0,
          why:{pt:"O custo cresce com o comprimento da entrada.", en:"The cost grows with the length of the input."}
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
        "Few papers can claim [[1]] have reshaped an entire industry.",
        "The Transformer now underlies virtually every large language model [[2]] use.",
        "The paper set out [[3]] improve sequence transduction.",
        "Each hidden state depended [[4]] the previous one.",
        "Every token is compared [[5]] every other token.",
        "[[6]] no step waits for the previous one, training can be spread across GPUs.",
        "The Transformer surpassed the state of the art at a fraction [[7]] the cost.",
        "The architecture is not [[8]] drawbacks."
      ],
      answers:{
        "1":["to"],
        "2":["in"],
        "3":["to"],
        "4":["on"],
        "5":["with"],
        "6":["Since","As","Because"],
        "7":["of"],
        "8":["without"]
      },
      why:{
        "1":{pt:"Claim to + infinitivo perfeito — afirmar ter.", en:"Claim to + perfect infinitive."},
        "2":{pt:"In use — em uso.", en:"In use."},
        "3":{pt:"Set out to — propor-se a.", en:"Set out to — aim to."},
        "4":{pt:"Depend on — depender de.", en:"Depend on."},
        "5":{pt:"Compare with — comparar com.", en:"Compare with."},
        "6":{pt:"Causa — since, as, because.", en:"Reason — since, as, because."},
        "7":{pt:"A fraction of — uma fração de.", en:"A fraction of."},
        "8":{pt:"Not without — não sem (tem algumas).", en:"Not without — it has some."}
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
        "Computation in recurrent networks was [[1]] sequential.",
        "Self-attention lets the model capture [[2]] relationships.",
        "The results justified the [[3]] of the title.",
        "The Transformer [[4]] the previous state of the art.",
        "Researchers have looked for more [[5]] variants of attention.",
        "Fluency is not the same as [[6]]."
      ],
      hint:{"1":"INHERENT", "2":"SEMANTICS", "3":"BOLD", "4":"SURPASSING", "5":"EFFICIENCY", "6":"RELY"},
      answers:{
        "1":["inherently"],
        "2":["semantic"],
        "3":["boldness"],
        "4":["surpassed"],
        "5":["efficient"],
        "6":["reliability"]
      },
      why:{
        "1":{pt:"Advérbio de inherent: -LY — inherently.", en:"Adverb from inherent: -LY — inherently."},
        "2":{pt:"Adjetivo de semantics — semantic.", en:"Adjective from semantics — semantic."},
        "3":{pt:"Substantivo de bold: -NESS — boldness.", en:"Noun from bold: -NESS — boldness."},
        "4":{pt:"Passado de surpass — surpassed.", en:"Past of surpass — surpassed."},
        "5":{pt:"Adjetivo de efficiency — efficient.", en:"Adjective from efficiency — efficient."},
        "6":{pt:"Substantivo de rely: -IABILITY — reliability.", en:"Noun from rely: -IABILITY — reliability."}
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
          src:"Almost every large language model today is based on the Transformer.",
          key:"UNDERLIES",
          text:"The Transformer [[1]] every large language model today."
        },
        {src:"The authors wanted to improve sequence transduction.", key:"OUT", text:"The authors [[2]] improve sequence transduction."},
        {
          src:"The Transformer was better than previous systems and cost much less to train.",
          key:"FRACTION",
          text:"The Transformer beat previous systems [[3]] the training cost."
        },
        {
          src:"Transformer-based models can generate false statements, so their output must be checked.",
          key:"WHICH",
          text:"Transformer-based models can generate false statements, [[4]] their output must be checked."
        },
        {src:"Fluency and reliability are different things.", key:"SAME", text:"Fluency is [[5]] reliability."}
      ],
      answers:{
        "1":["underlies almost","underlies virtually","underlies nearly"],
        "2":["set out to"],
        "3":["at a fraction of","for a fraction of"],
        "4":["which is why"],
        "5":["not the same as","not the same thing as"]
      },
      why:{
        "1":{pt:"Underlie — estar na base de; almost/virtually every.", en:"Underlie — be the basis of; almost/virtually every."},
        "2":{pt:"Set out to — propor-se a.", en:"Set out to — aim to."},
        "3":{pt:"At a fraction of — por uma fração de.", en:"At a fraction of."},
        "4":{pt:"Which is why — e é por isso que.", en:"Which is why — and that is the reason."},
        "5":{pt:"Not the same as — não é o mesmo que.", en:"Not the same as."}
      }
    }
  ]
});
