// Gerado por tools/build-readings.mjs a partir de tools/readings/transformers.mjs. Não edite aqui: edite a fonte.
addLesson({
  id:"transformers-c1",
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
  level:"C1",
  part:1,
  order:174,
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
    <h2>The Transformer at nearly ten: an engineering triumph and its open questions</h2>
    <p>It is unusual for a single conference paper to define the technical trajectory of an industry, yet "Attention Is All You Need" (Vaswani et al., 2017) comes close. Its eight authors, then at Google Brain and Google Research, proposed dispensing altogether with the recurrent and convolutional components that dominated neural sequence modelling, retaining only attention. The resulting architecture, the Transformer, is now the substrate of virtually all frontier language models, and increasingly of models for images, audio, protein structure and code.</p>
    <p>The paper's contribution is best understood as an engineering argument as much as a conceptual one. Recurrent networks process tokens sequentially, threading a hidden state from one step to the next; this makes long-range dependencies hard to learn and, crucially, frustrates parallelization on hardware designed to perform enormous numbers of operations simultaneously. Self-attention sidesteps both problems. Each token is projected into query, key and value vectors; the similarity between a token's query and every other token's key determines how heavily their values are weighted in its updated representation. Multiple heads perform this operation in parallel, each free to specialize, and positional encodings restore the word-order information that the mechanism would otherwise ignore. Every token can attend to every other in a single step, and the whole computation reduces to large matrix multiplications — precisely the workload at which GPUs excel.</p>
    <p>The empirical case was persuasive: new state-of-the-art results on the WMT 2014 English–German and English–French translation benchmarks at a small fraction of the training cost of competing systems. What the authors could not have foreseen was how well the architecture would scale. The decoder-only GPT line and the encoder-only BERT, both from 2018, demonstrated that pre-training on vast unlabelled corpora produced representations transferable across tasks; subsequent work found that performance improved predictably with more parameters, data and compute, a finding that has driven an extraordinary escalation in model size and investment.</p>
    <p>The architecture's very strengths define its limitations. Standard self-attention scales quadratically with sequence length in both time and memory, spurring a vast literature on sparse, linear and hardware-aware alternatives. More fundamentally, a model trained to predict plausible continuations of text has no built-in mechanism for distinguishing true statements from merely probable ones, which is why "hallucination" remains a central concern for anyone deploying these systems. Whether the Transformer is a durable foundation or a stepping stone to something better is an open question; what is not in doubt is that a fifteen-page paper changed what the field considers possible.</p>`,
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
      <tr><td>trajectory</td><td>trajetória</td></tr>
      <tr><td>to dispense with</td><td>dispensar, abrir mão de</td></tr>
      <tr><td>convolutional</td><td>convolucional</td></tr>
      <tr><td>substrate</td><td>substrato, base</td></tr>
      <tr><td>frontier model</td><td>modelo de fronteira</td></tr>
      <tr><td>long-range dependency</td><td>dependência de longo alcance</td></tr>
      <tr><td>to frustrate</td><td>frustrar, impedir</td></tr>
      <tr><td>to sidestep</td><td>contornar</td></tr>
      <tr><td>query, key and value vectors</td><td>vetores de consulta, chave e valor</td></tr>
      <tr><td>positional encoding</td><td>codificação posicional</td></tr>
      <tr><td>matrix multiplication</td><td>multiplicação de matrizes</td></tr>
      <tr><td>to excel at</td><td>destacar-se em</td></tr>
      <tr><td>to foresee</td><td>prever</td></tr>
      <tr><td>unlabelled corpus</td><td>corpus não rotulado</td></tr>
      <tr><td>parameter</td><td>parâmetro</td></tr>
      <tr><td>compute</td><td>capacidade computacional</td></tr>
      <tr><td>to spur</td><td>estimular</td></tr>
      <tr><td>stepping stone</td><td>trampolim, etapa intermediária</td></tr>
    </table>`,
  writing:{
    task:{
      pt:`<h3>Sua vez</h3><p>Escreva um ensaio curto, de 250 a 300 palavras, em inglês. Pergunta: o sucesso dos Transformers é mais mérito de uma ideia científica ou da disponibilidade de hardware e dados?</p><p>Use argumentos do texto, considere ao menos um contra-argumento e conclua com uma posição clara. Use registro formal.</p>`,
      en:`<h3>Your turn</h3><p>Write a short essay of 250 to 300 words in English. Question: is the success of Transformers due more to a scientific idea or to the availability of hardware and data?</p><p>Use arguments from the text, address at least one counterargument and end with a clear position. Use a formal register.</p>`
    },
    prompt:`I am a Brazilian IT professional learning English, at level C1 (CEFR). Below is a short essay I wrote in English on whether the success of Transformers is due more to a scientific idea or to the availability of hardware and data.

Please:
1. Correct my mistakes, but do not rewrite my text. For each mistake, show what I wrote and the correct version.
2. Explain each mistake briefly, in English.
3. Comment on register and style: point out phrases that sound unnatural, too informal or translated from Portuguese, and suggest how a technical article would phrase them.
4. Tell me my three most frequent types of mistakes.
5. Estimate my CEFR level based on this text.

Do not change my ideas or my opinion, and do not add arguments of your own. My text:

`
  },
  exercises:[
    {
      id:"comprehension", rev:2,
      title:"Close Reading",
      type:"mc",
      reveal:"end",
      instructions:{
        pt:"Escolha a opção certa de acordo com o texto. A correção aparece no final.",
        en:"Choose the correct option according to the text. You will see the answers at the end."
      },
      items:[
        {
          q:"According to the text, the Transformer is now used ___.",
          o:["for many kinds of data, not only text","only for translating texts between European languages","Google only"],
          a:0,
          why:{pt:"Imagens, áudio, proteínas e código.", en:"Images, audio, protein structure and code."}
        },
        {
          q:"The author describes the paper's contribution as partly an \"engineering argument\" because ___.",
          o:["it fitted the way modern hardware works","the authors were engineers, not scientists","it ignored theory"],
          a:0,
          why:{pt:"Encaixava-se no hardware paralelo das GPUs.", en:"It matched the parallel hardware of GPUs."}
        },
        {
          q:"Positional encodings are needed because ___.",
          o:["attention on its own ignores word order","GPUs cannot store words directly, only numbers and images","heads need it"],
          a:0,
          why:{pt:"Sem elas, o mecanismo ignoraria a ordem.", en:"Without them, the mechanism would ignore word order."}
        },
        {
          q:"What the authors could not have foreseen was ___.",
          o:["how well the architecture would scale","its success in machine translation","the use of GPUs to train it"],
          a:0,
          why:{pt:"O quanto ela escalaria.", en:"How well it would scale."}
        },
        {
          q:"The text links hallucination to the fact that models ___.",
          o:["predict probable text rather than verify truth","are trained on too little data overall","learn only from carefully labelled texts"],
          a:0,
          why:{pt:"Preveem continuações plausíveis, não verdadeiras.", en:"They predict plausible continuations, not true ones."}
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
        "It is unusual for a single paper to define the trajectory of an industry, [[1]] this one comes close.",
        "The authors proposed dispensing [[2]] with recurrent components.",
        "The contribution is best understood as an engineering argument as [[3]] as a conceptual one.",
        "This frustrates parallelization on hardware designed to perform enormous numbers of operations [[4]].",
        "Positional encodings restore the word-order information that the mechanism would [[5]] ignore.",
        "The computation reduces [[6]] large matrix multiplications.",
        "Performance improved predictably with more parameters, data and compute, a finding that has [[7]] an escalation in model size.",
        "[[8]] the Transformer is a durable foundation is an open question."
      ],
      answers:{
        "1":["yet"],
        "2":["altogether"],
        "3":["much"],
        "4":["simultaneously"],
        "5":["otherwise"],
        "6":["to"],
        "7":["driven","fuelled","fueled","caused","prompted"],
        "8":["Whether"]
      },
      why:{
        "1":{pt:"Yet — no entanto (contraste).", en:"Yet — however."},
        "2":{pt:"Dispense altogether with — abrir mão totalmente de.", en:"Dispense altogether with — get rid of completely."},
        "3":{pt:"As much as — tanto quanto.", en:"As much as."},
        "4":{pt:"Simultaneously — ao mesmo tempo.", en:"Simultaneously — at the same time."},
        "5":{pt:"Otherwise — de outro modo, caso contrário.", en:"Otherwise — if not."},
        "6":{pt:"Reduce to — reduzir-se a.", en:"Reduce to."},
        "7":{pt:"Drive an escalation — impulsionar.", en:"Drive an escalation — push forward."},
        "8":{pt:"Whether como sujeito — se (é ou não).", en:"Whether as a subject — if (or not)."}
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
        "The paper had an [[1]] influence on the industry.",
        "Recurrence makes [[2]] difficult on modern hardware.",
        "Each head is free to [[3]].",
        "The results on the benchmarks were [[4]].",
        "Representations proved [[5]] across tasks.",
        "Investment in AI has grown [[6]]."
      ],
      hint:{"1":"PRECEDENT", "2":"PARALLEL", "3":"SPECIAL", "4":"PERSUADE", "5":"TRANSFER", "6":"DRAMA"},
      answers:{
        "1":["unprecedented"],
        "2":["parallelization"],
        "3":["specialize"],
        "4":["persuasive"],
        "5":["transferable"],
        "6":["dramatically"]
      },
      why:{
        "1":{pt:"Un- + precedent + -ed — unprecedented.", en:"Un- + precedent + -ed — unprecedented."},
        "2":{pt:"Substantivo de parallel: -IZATION — parallelization.", en:"Noun from parallel: -IZATION — parallelization."},
        "3":{pt:"Verbo de special: -IZE — specialize.", en:"Verb from special: -IZE — specialize."},
        "4":{pt:"Adjetivo de persuade: -SIVE — persuasive.", en:"Adjective from persuade: -SIVE — persuasive."},
        "5":{pt:"Adjetivo de transfer: -ABLE — transferable.", en:"Adjective from transfer: -ABLE — transferable."},
        "6":{pt:"Advérbio de drama: -ATICALLY — dramatically.", en:"Adverb from drama: -ATICALLY — dramatically."}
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
        {src:"The authors got rid of recurrence completely.", key:"DISPENSED", text:"The authors [[1]] recurrence."},
        {src:"GPUs are very good at large matrix multiplications.", key:"EXCEL", text:"Large matrix multiplications are the workload [[2]]."},
        {
          src:"The authors could not have predicted how well the architecture would scale.",
          key:"FORESEEN",
          text:"How well the architecture would scale [[3]] by the authors."
        },
        {
          src:"Quadratic scaling has led to a vast literature on alternatives.",
          key:"SPURRED",
          text:"A vast literature on alternatives [[4]] quadratic scaling."
        },
        {src:"Nobody doubts that the paper changed the field.", key:"DOUBT", text:"There is [[5]] the paper changed the field."}
      ],
      answers:{
        "1":[
          "dispensed altogether with",
          "dispensed completely with",
          "completely dispensed with",
          "dispensed entirely with"
        ],
        "2":["at which GPUs excel","GPUs excel at"],
        "3":["could not have been foreseen","couldn't have been foreseen"],
        "4":["has been spurred by","was spurred by"],
        "5":["no doubt that"]
      },
      why:{
        "1":{
          pt:"Dispense with — abrir mão de; altogether/completely reforça.",
          en:"Dispense with — do without; altogether/completely adds emphasis."
        },
        "2":{
          pt:"Excel at — destacar-se em (preposição antes do relativo, no registro formal).",
          en:"Excel at — the preposition can go before the relative in formal style."
        },
        "3":{pt:"Modal perfeito na passiva — could not have been foreseen.", en:"Perfect modal passive — could not have been foreseen."},
        "4":{pt:"Passiva de spur — has been spurred by.", en:"Passive of spur — has been spurred by."},
        "5":{pt:"There is no doubt that — não há dúvida de que.", en:"There is no doubt that."}
      }
    }
  ]
});
