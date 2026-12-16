export default {
  set: "transformers", area: "ti", icon: "🧠", order: 171, year: 2017,
  title: "Attention Is All You Need",
  sub: { pt: "O artigo de 2017 que deu origem aos grandes modelos de linguagem", en: "The 2017 paper behind today's large language models" },
  sum: { pt: "Em 2017, oito pesquisadores do Google publicaram um artigo que propunha uma nova arquitetura de rede neural, o Transformer, baseada num mecanismo chamado atenção. Ele era mais rápido de treinar e melhor em tradução automática. Em poucos anos, tornou-se a base de modelos como o GPT e o BERT e de assistentes como o ChatGPT. O texto explica a ideia central, por que ela funcionou e quais são os seus limites.", en: "In 2017, eight Google researchers published a paper proposing a new neural network architecture, the Transformer, based on a mechanism called attention. It was faster to train and better at machine translation. Within a few years it became the basis of models such as GPT and BERT and of assistants such as ChatGPT. The text explains the central idea, why it worked and what its limits are." },
  tags: ["IT", "TI", "artificial intelligence", "inteligência artificial", "AI", "IA", "machine learning", "transformer", "attention", "large language model", "LLM", "neural network", "rede neural"],
  pro: "IT professional",
  about: "about the Transformer architecture and large language models",
  vocabCheck: "Check my technical vocabulary: tell me if any term would sound wrong or unusual to an English-speaking software engineer or data scientist, and suggest the standard term.",
  styleCheck: "Comment on register and style: point out phrases that sound unnatural, too informal or translated from Portuguese, and suggest how a technical article would phrase them.",
  sources: [
    ["Vaswani, A. et al. — Attention Is All You Need (arXiv, 2017)", "https://arxiv.org/abs/1706.03762"],
    ["Google Research — Transformer: A Novel Neural Network Architecture for Language Understanding (2017)", "https://research.google/blog/transformer-a-novel-neural-network-architecture-for-language-understanding/"],
    ["Devlin, J. et al. — BERT: Pre-training of Deep Bidirectional Transformers (arXiv, 2018)", "https://arxiv.org/abs/1810.04805"],
    ["OpenAI — Introducing ChatGPT (2022)", "https://openai.com/index/chatgpt/"],
  ],
  levels: {
    A2: {
      text: `
<h2>The idea behind AI chatbots</h2>
<p>Today, millions of people talk to AI chatbots every day. They ask questions, translate texts and write emails. But where did this technology come from?</p>
<p>An important part of the story is a scientific paper from 2017. Eight researchers at Google wrote it, and its title was "Attention Is All You Need". In the paper, they presented a new kind of computer model for language. They called it the Transformer.</p>
<p>Older models read a sentence one word at a time, from left to right, like a person reading slowly. The Transformer looks at all the words in a sentence at the same time. For each word, it decides which other words are important to understand it. For example, in the sentence "The cat didn't eat the fish because it was tired", the model learns that "it" probably means the cat, not the fish. This is called attention.</p>
<p>Because the Transformer can work on all the words at once, computers can train it much faster. Soon, other companies used the same idea. The "T" in GPT, the model behind ChatGPT, means "Transformer". But these models are not perfect: sometimes they give answers that sound correct but are wrong.</p>`,
      vocab: [["chatbot", "chatbot, robô de conversa"], ["to translate", "traduzir"], ["scientific paper", "artigo científico"], ["researcher", "pesquisador"], ["model", "modelo"], ["at the same time", "ao mesmo tempo"], ["to decide", "decidir"], ["important", "importante"], ["attention", "atenção"], ["to train", "treinar"], ["at once", "de uma vez"], ["to sound correct", "parecer correto"]],
      task: {
        pt: `<p>Escreva de 3 a 5 frases em inglês sobre o texto. Responda: o que é o Transformer? Qual é a diferença entre ele e os modelos antigos? Você usa chatbots? Para quê?</p><p>Use o presente simples: <i>reads, looks, decides, use</i>.</p>`,
        en: `<p>Write 3 to 5 sentences in English about the text. Answer: what is the Transformer? How is it different from older models? Do you use chatbots? What for?</p><p>Use the present simple: <i>reads, looks, decides, use</i>.</p>` },
      ex: [
        [
          ["The paper was written by researchers at ___.", ["Google", "OpenAI", "a university in Brazil"], "Oito pesquisadores do Google.", "Eight researchers at Google."],
          ["Older models read a sentence ___.", ["one word at a time", "all at once", "from right to left"], "Uma palavra de cada vez, da esquerda para a direita.", "One word at a time, from left to right."],
          ["In the example, \"it\" probably means ___.", ["the cat", "the fish", "the sentence"], "O gato estava cansado.", "The cat was tired."],
          ["Computers can train the Transformer ___.", ["much faster", "only at night", "more slowly"], "Por processar tudo de uma vez, treina mais rápido.", "Because it works on everything at once, it trains faster."],
          ["The \"T\" in GPT means ___.", ["Transformer", "Text", "Translation"], "GPT termina com Transformer.", "GPT ends with Transformer."]
        ],
        [
          ["A program that answers you in a conversation is a ___.", ["chatbot", "paper", "researcher"], "Chatbot — programa de conversa.", "Chatbot — a program you talk to."],
          ["A person who studies something scientifically is a ___.", ["researcher", "reader", "model"], "Researcher — pesquisador.", "Researcher — a scientist who studies a subject."],
          ["To change a text from one language to another is to ___ it.", ["translate", "train", "decide"], "Translate — traduzir.", "Translate — put into another language."],
          ["To teach a computer model with a lot of data is to ___ it.", ["train", "sound", "read"], "Train a model — treinar um modelo.", "Train a model — teach it with data."],
          ["All together, not one by one, is ___.", ["at once", "slowly", "from left to right"], "At once — de uma vez, ao mesmo tempo.", "At once — at the same time."]
        ],
        { lines: [
            "In 2017, eight [[1]] at Google wrote a paper about a new model called the [[2]].",
            "Older models read one [[3]] at a time. The Transformer looks at all the words at the same time and uses [[4]] to find the important ones.",
            "It is faster to [[5]], and it is the base of many [[6]] today."
          ],
          bank: ["researchers", "Transformer", "word", "attention", "train", "chatbots", "teachers", "letter", "print"],
          answers: { 1: "researchers", 2: "Transformer", 3: "word", 4: "attention", 5: "train", 6: "chatbots" },
          why: {
            1: ["Researchers — pesquisadores.", "Researchers."],
            2: ["O nome do modelo é Transformer.", "The model is called the Transformer."],
            3: ["One word at a time — uma palavra de cada vez.", "One word at a time."],
            4: ["O mecanismo se chama atenção.", "The mechanism is called attention."],
            5: ["Faster to train — mais rápido de treinar.", "Faster to train."],
            6: ["É a base de muitos chatbots.", "It is the base of many chatbots."]
          } },
        { id: "present-simple", title: "How It Works: Present Simple",
          ipt: "Escolha a forma certa do verbo no presente simples. Atenção ao -s com he, she, it.",
          ien: "Choose the correct form of the verb in the present simple. Pay attention to -s with he, she, it.",
          lines: [
            "The Transformer [[1]] at all the words at the same time.",
            "Older models [[2]] one word at a time.",
            "For each word, the model [[3]] which other words are important.",
            "Many people [[4]] chatbots at work.",
            "A chatbot [[5]] always give correct answers."
          ],
          opts: { 1: ["looks", "look", "looking"], 2: ["read", "reads", "reading"], 3: ["decides", "decide", "decided to"], 4: ["use", "uses", "using"], 5: ["doesn't", "don't", "isn't"] },
          answers: { 1: "looks", 2: "read", 3: "decides", 4: "use", 5: "doesn't" },
          why: {
            1: ["Sujeito singular (it): -S — looks.", "Singular subject (it): -S — looks."],
            2: ["Sujeito plural: sem -S — read.", "Plural subject: no -S — read."],
            3: ["The model = it: -S — decides.", "The model = it: -S — decides."],
            4: ["People é plural — use.", "People is plural — use."],
            5: ["Negativa com he/she/it — doesn't + verbo.", "Negative with he/she/it — doesn't + verb."]
          } }
      ]
    },
    B1: {
      text: `
<h2>The paper that changed artificial intelligence</h2>
<p>In June 2017, eight researchers working at Google published a paper with an unusual title: "Attention Is All You Need". It was only fifteen pages long, but it has become one of the most cited papers in the history of computer science.</p>
<p>At the time, the best language models were recurrent neural networks. They processed text in order, one word after another, and carried a kind of memory from each word to the next. This worked, but it had two problems. First, because each step depended on the previous one, the calculations could not easily be done in parallel, so training was slow. Second, the models often "forgot" information from the beginning of long sentences.</p>
<p>The authors proposed a new architecture, the Transformer, which removed recurrence completely. Instead, it relies on a mechanism called self-attention. For every word, the model calculates how relevant each of the other words in the text is, and it uses that information to build a richer representation of the word in context. Because all these calculations can be done at the same time, the Transformer can take full advantage of modern graphics processors (GPUs).</p>
<p>The results were impressive. In machine translation from English to German and French, the Transformer beat the best existing systems, and it needed a fraction of the training time. Within about a year, other researchers adopted the architecture: OpenAI released the first GPT model, and Google released BERT. When ChatGPT was launched in November 2022, it was built on the same basic idea.</p>
<p>Transformers also have limits. The cost of attention grows quickly with the length of the text, and the models can produce fluent answers that are false, a problem usually called "hallucination".</p>`,
      vocab: [["to cite", "citar"], ["computer science", "ciência da computação"], ["recurrent neural network", "rede neural recorrente"], ["to process", "processar"], ["in parallel", "em paralelo"], ["architecture", "arquitetura"], ["recurrence", "recorrência"], ["to rely on", "depender de, basear-se em"], ["self-attention", "autoatenção"], ["relevant", "relevante"], ["representation", "representação"], ["graphics processor (GPU)", "processador gráfico (GPU)"], ["machine translation", "tradução automática"], ["to launch", "lançar"], ["fluent", "fluente"], ["hallucination", "alucinação"]],
      task: {
        pt: `<p>Escreva um parágrafo de 80 a 120 palavras em inglês. Explique, com as suas palavras, quais eram os problemas dos modelos antigos e como o Transformer os resolveu. Termine com a sua opinião: você confia nas respostas de ferramentas de IA no seu trabalho? Por quê?</p><p>Dica: use conectores como <i>because, so, however, as a result</i>.</p>`,
        en: `<p>Write a paragraph of 80 to 120 words in English. Explain, in your own words, what problems the older models had and how the Transformer solved them. End with your opinion: do you trust the answers of AI tools at work? Why?</p><p>Tip: use linking words such as <i>because, so, however, as a result</i>.</p>` },
      ex: [
        [
          ["The paper was ___.", ["short but very influential", "long and unknown", "written by one person"], "Só quinze páginas, mas um dos mais citados.", "Only fifteen pages, but one of the most cited."],
          ["Recurrent networks were slow to train because ___.", ["each step depended on the previous one", "they used too many GPUs", "they had no memory"], "Cada passo dependia do anterior; não dava para paralelizar.", "Each step depended on the previous one, so it could not be parallelized."],
          ["The Transformer replaced recurrence with ___.", ["self-attention", "translation", "a larger memory"], "A arquitetura se baseia em autoatenção.", "The architecture relies on self-attention."],
          ["In translation tests, the Transformer ___.", ["beat the best systems and trained faster", "was slower but more accurate", "only worked in German"], "Superou os melhores sistemas com uma fração do tempo.", "It beat the best systems with a fraction of the training time."],
          ["\"Hallucination\" means that a model ___.", ["produces fluent answers that are false", "stops working", "forgets long sentences"], "Respostas fluentes, mas falsas.", "Fluent but false answers."]
        ],
        { title: "AI Vocabulary in Context",
          lines: [
            "Recurrent networks [[1]] text one word after another.",
            "Their calculations could not easily be done in [[2]].",
            "The Transformer has a new [[3]] based on self-attention.",
            "For every word, the model calculates how [[4]] the other words are.",
            "Transformers take full advantage of [[5]].",
            "A false answer that sounds correct is called a [[6]]."
          ],
          bank: ["process", "parallel", "architecture", "relevant", "GPUs", "hallucination", "printers", "series", "bug"],
          answers: { 1: "process", 2: "parallel", 3: "architecture", 4: "relevant", 5: "GPUs", 6: "hallucination" },
          why: {
            1: ["Process text — processar texto.", "Process text."],
            2: ["In parallel — em paralelo.", "In parallel — at the same time."],
            3: ["Architecture — arquitetura (de um modelo).", "Architecture — the design of a model."],
            4: ["Relevant — relevante.", "Relevant — important for the context."],
            5: ["GPUs — processadores gráficos.", "GPUs — graphics processors."],
            6: ["Hallucination — alucinação.", "Hallucination."]
          } },
        { lines: [
            "The paper has been [[1]] by thousands of researchers.",
            "Older models were often [[2]] with long sentences.",
            "The authors made a bold [[3]].",
            "The model builds a [[4]] of each word in context.",
            "The results were very [[5]].",
            "The models sometimes give answers that are [[6]]."
          ],
          hint: { 1: "CITATION", 2: "SUCCESSFUL", 3: "PROPOSE", 4: "REPRESENT", 5: "IMPRESS", 6: "ACCURATE" },
          answers: { 1: "cited", 2: "unsuccessful", 3: "proposal", 4: "representation", 5: "impressive", 6: "inaccurate" },
          why: {
            1: ["Particípio de cite (passiva) — cited.", "Past participle of cite (passive) — cited."],
            2: ["Prefixo un- — unsuccessful.", "The prefix un- — unsuccessful."],
            3: ["Substantivo de propose: -AL — proposal.", "Noun from propose: -AL — proposal."],
            4: ["Substantivo de represent: -ATION — representation.", "Noun from represent: -ATION — representation."],
            5: ["Adjetivo de impress: -IVE — impressive.", "Adjective from impress: -IVE — impressive."],
            6: ["Prefixo in- — inaccurate.", "The prefix in- — inaccurate."]
          } },
        [
          ["The title \"Attention Is All You Need\" suggests that the authors ___.", ["believed attention alone was enough", "wanted readers to pay attention", "did not use any attention"], "Atenção sozinha bastava, sem recorrência.", "Attention alone was enough, without recurrence."],
          ["The connection between the Transformer and GPUs is that ___.", ["GPUs are good at doing many calculations at once", "GPUs were invented for Transformers", "Transformers do not need computers"], "GPUs fazem muitos cálculos ao mesmo tempo.", "GPUs do many calculations at the same time."],
          ["The speed of adoption suggests that ___.", ["researchers quickly saw the advantages", "Google forced other companies to use it", "the paper was secret"], "Em cerca de um ano, outros adotaram a ideia.", "Within about a year, others adopted the idea."],
          ["The last paragraph warns that ___.", ["AI answers still need to be checked", "Transformers will disappear soon", "long texts are always correct"], "Respostas fluentes podem ser falsas.", "Fluent answers can be false."]
        ]
      ]
    },
    B2: {
      text: `
<h2>Attention Is All You Need: an architecture that took over</h2>
<p>Few research papers can claim to have reshaped an entire industry. "Attention Is All You Need", posted in June 2017 by eight researchers then at Google and presented at that year's NeurIPS conference, is one of them. Its central proposal — a neural network architecture called the Transformer — now underlies virtually every large language model in use.</p>
<p>The paper set out to improve sequence transduction, the task of converting one sequence into another, as in machine translation. The dominant approaches at the time relied on recurrent neural networks, often combined with an "attention" mechanism that helped the model focus on relevant parts of the input. Recurrence, however, imposed a fundamental constraint: because each hidden state depended on the previous one, computation was inherently sequential, which limited how efficiently models could be trained on parallel hardware.</p>
<p>The authors' insight was that attention, previously an add-on, could do all the work. In self-attention, every token in a sequence is compared with every other token; the model computes weights expressing how much each one should contribute to the representation of the others. Stacking many such layers, with several attention "heads" running in parallel, allows the network to capture grammatical, semantic and long-distance relationships. Since no step waits for the previous one, training could be spread across GPUs far more effectively.</p>
<p>The empirical results justified the boldness of the title. On standard English-to-German and English-to-French translation benchmarks, the Transformer surpassed the previous state of the art at a fraction of the training cost. Adoption followed rapidly. In 2018, OpenAI's first GPT model used the decoder half of the architecture for text generation, while Google's BERT used the encoder half for understanding tasks. Scaling these models up with more data and computing power produced the systems behind ChatGPT, launched in November 2022.</p>
<p>The architecture is not without drawbacks. Because every token attends to every other, the cost of standard attention grows quadratically with the length of the input, a challenge that has generated a large body of research on more efficient variants. And fluency is not the same as reliability: Transformer-based models can generate plausible but false statements, which is why their output still requires human verification.</p>`,
      vocab: [["to reshape", "remodelar"], ["to underlie", "estar na base de"], ["sequence transduction", "transdução de sequências"], ["hidden state", "estado oculto"], ["inherently sequential", "intrinsecamente sequencial"], ["parallel hardware", "hardware paralelo"], ["add-on", "complemento"], ["token", "token (unidade de texto)"], ["weight", "peso"], ["layer", "camada"], ["attention head", "cabeça de atenção"], ["long-distance relationship", "relação de longa distância"], ["benchmark", "benchmark, teste de referência"], ["state of the art", "estado da arte"], ["decoder / encoder", "decodificador / codificador"], ["drawback", "desvantagem"], ["to grow quadratically", "crescer quadraticamente"], ["reliability", "confiabilidade"]],
      task: {
        pt: `<p>Escreva de 150 a 200 palavras em inglês, em dois parágrafos.</p><ol><li>Explique a um colega que não é da área de IA o que é autoatenção e por que ela tornou o treinamento mais eficiente.</li><li>Dê a sua opinião: na sua área, quais tarefas os modelos baseados em Transformers fazem bem, e em quais ainda não se pode confiar neles?</li></ol>`,
        en: `<p>Write 150 to 200 words in English, in two paragraphs.</p><ol><li>Explain to a colleague who does not work in AI what self-attention is and why it made training more efficient.</li><li>Give your opinion: in your field, which tasks do Transformer-based models do well, and in which can they not yet be trusted?</li></ol>` },
      ex: [
        [
          ["The main problem with recurrence was that ___.", ["computation had to happen step by step", "it used too little memory", "it could not translate"], "Cada estado dependia do anterior: computação sequencial.", "Each state depended on the previous one: sequential computation."],
          ["Before the Transformer, attention was ___.", ["an add-on to recurrent models", "unknown to researchers", "used only for images"], "Era um complemento das redes recorrentes.", "It was an add-on to recurrent networks."],
          ["Several attention heads running in parallel allow the model to ___.", ["capture different kinds of relationships", "use less data", "avoid using GPUs"], "Capturam relações gramaticais, semânticas e de longa distância.", "They capture grammatical, semantic and long-distance relationships."],
          ["GPT and BERT differ in that ___.", ["they use different halves of the architecture", "only GPT is a Transformer", "BERT was released in 2022"], "GPT usa o decodificador; BERT, o codificador.", "GPT uses the decoder; BERT uses the encoder."],
          ["The quadratic cost of attention is a problem for ___.", ["long inputs", "short sentences", "translation into French"], "O custo cresce com o comprimento da entrada.", "The cost grows with the length of the input."]
        ],
        { lines: [
            "Few papers can claim [[1]] have reshaped an entire industry.",
            "The Transformer now underlies virtually every large language model [[2]] use.",
            "The paper set out [[3]] improve sequence transduction.",
            "Each hidden state depended [[4]] the previous one.",
            "Every token is compared [[5]] every other token.",
            "[[6]] no step waits for the previous one, training can be spread across GPUs.",
            "The Transformer surpassed the state of the art at a fraction [[7]] the cost.",
            "The architecture is not [[8]] drawbacks."
          ],
          answers: { 1: "to", 2: "in", 3: "to", 4: "on", 5: "with", 6: ["Since", "As", "Because"], 7: "of", 8: "without" },
          why: {
            1: ["Claim to + infinitivo perfeito — afirmar ter.", "Claim to + perfect infinitive."],
            2: ["In use — em uso.", "In use."],
            3: ["Set out to — propor-se a.", "Set out to — aim to."],
            4: ["Depend on — depender de.", "Depend on."],
            5: ["Compare with — comparar com.", "Compare with."],
            6: ["Causa — since, as, because.", "Reason — since, as, because."],
            7: ["A fraction of — uma fração de.", "A fraction of."],
            8: ["Not without — não sem (tem algumas).", "Not without — it has some."]
          } },
        { lines: [
            "Computation in recurrent networks was [[1]] sequential.",
            "Self-attention lets the model capture [[2]] relationships.",
            "The results justified the [[3]] of the title.",
            "The Transformer [[4]] the previous state of the art.",
            "Researchers have looked for more [[5]] variants of attention.",
            "Fluency is not the same as [[6]]."
          ],
          hint: { 1: "INHERENT", 2: "SEMANTICS", 3: "BOLD", 4: "SURPASSING", 5: "EFFICIENCY", 6: "RELY" },
          answers: { 1: "inherently", 2: "semantic", 3: "boldness", 4: "surpassed", 5: "efficient", 6: "reliability" },
          why: {
            1: ["Advérbio de inherent: -LY — inherently.", "Adverb from inherent: -LY — inherently."],
            2: ["Adjetivo de semantics — semantic.", "Adjective from semantics — semantic."],
            3: ["Substantivo de bold: -NESS — boldness.", "Noun from bold: -NESS — boldness."],
            4: ["Passado de surpass — surpassed.", "Past of surpass — surpassed."],
            5: ["Adjetivo de efficiency — efficient.", "Adjective from efficiency — efficient."],
            6: ["Substantivo de rely: -IABILITY — reliability.", "Noun from rely: -IABILITY — reliability."]
          } },
        { lines: [
            ["Almost every large language model today is based on the Transformer.", "UNDERLIES", "The Transformer [[1]] every large language model today."],
            ["The authors wanted to improve sequence transduction.", "OUT", "The authors [[2]] improve sequence transduction."],
            ["The Transformer was better than previous systems and cost much less to train.", "FRACTION", "The Transformer beat previous systems [[3]] the training cost."],
            ["Transformer-based models can generate false statements, so their output must be checked.", "WHICH", "Transformer-based models can generate false statements, [[4]] their output must be checked."],
            ["Fluency and reliability are different things.", "SAME", "Fluency is [[5]] reliability."]
          ],
          answers: {
            1: ["underlies almost", "underlies virtually", "underlies nearly"],
            2: ["set out to"],
            3: ["at a fraction of", "for a fraction of"],
            4: ["which is why"],
            5: ["not the same as", "not the same thing as"]
          },
          why: {
            1: ["Underlie — estar na base de; almost/virtually every.", "Underlie — be the basis of; almost/virtually every."],
            2: ["Set out to — propor-se a.", "Set out to — aim to."],
            3: ["At a fraction of — por uma fração de.", "At a fraction of."],
            4: ["Which is why — e é por isso que.", "Which is why — and that is the reason."],
            5: ["Not the same as — não é o mesmo que.", "Not the same as."]
          } }
      ]
    },
    C1: {
      text: `
<h2>The Transformer at nearly ten: an engineering triumph and its open questions</h2>
<p>It is unusual for a single conference paper to define the technical trajectory of an industry, yet "Attention Is All You Need" (Vaswani et al., 2017) comes close. Its eight authors, then at Google Brain and Google Research, proposed dispensing altogether with the recurrent and convolutional components that dominated neural sequence modelling, retaining only attention. The resulting architecture, the Transformer, is now the substrate of virtually all frontier language models, and increasingly of models for images, audio, protein structure and code.</p>
<p>The paper's contribution is best understood as an engineering argument as much as a conceptual one. Recurrent networks process tokens sequentially, threading a hidden state from one step to the next; this makes long-range dependencies hard to learn and, crucially, frustrates parallelization on hardware designed to perform enormous numbers of operations simultaneously. Self-attention sidesteps both problems. Each token is projected into query, key and value vectors; the similarity between a token's query and every other token's key determines how heavily their values are weighted in its updated representation. Multiple heads perform this operation in parallel, each free to specialize, and positional encodings restore the word-order information that the mechanism would otherwise ignore. Every token can attend to every other in a single step, and the whole computation reduces to large matrix multiplications — precisely the workload at which GPUs excel.</p>
<p>The empirical case was persuasive: new state-of-the-art results on the WMT 2014 English–German and English–French translation benchmarks at a small fraction of the training cost of competing systems. What the authors could not have foreseen was how well the architecture would scale. The decoder-only GPT line and the encoder-only BERT, both from 2018, demonstrated that pre-training on vast unlabelled corpora produced representations transferable across tasks; subsequent work found that performance improved predictably with more parameters, data and compute, a finding that has driven an extraordinary escalation in model size and investment.</p>
<p>The architecture's very strengths define its limitations. Standard self-attention scales quadratically with sequence length in both time and memory, spurring a vast literature on sparse, linear and hardware-aware alternatives. More fundamentally, a model trained to predict plausible continuations of text has no built-in mechanism for distinguishing true statements from merely probable ones, which is why "hallucination" remains a central concern for anyone deploying these systems. Whether the Transformer is a durable foundation or a stepping stone to something better is an open question; what is not in doubt is that a fifteen-page paper changed what the field considers possible.</p>`,
      vocab: [["trajectory", "trajetória"], ["to dispense with", "dispensar, abrir mão de"], ["convolutional", "convolucional"], ["substrate", "substrato, base"], ["frontier model", "modelo de fronteira"], ["long-range dependency", "dependência de longo alcance"], ["to frustrate", "frustrar, impedir"], ["to sidestep", "contornar"], ["query, key and value vectors", "vetores de consulta, chave e valor"], ["positional encoding", "codificação posicional"], ["matrix multiplication", "multiplicação de matrizes"], ["to excel at", "destacar-se em"], ["to foresee", "prever"], ["unlabelled corpus", "corpus não rotulado"], ["parameter", "parâmetro"], ["compute", "capacidade computacional"], ["to spur", "estimular"], ["stepping stone", "trampolim, etapa intermediária"]],
      task: {
        pt: `<p>Escreva um ensaio curto, de 250 a 300 palavras, em inglês. Pergunta: o sucesso dos Transformers é mais mérito de uma ideia científica ou da disponibilidade de hardware e dados?</p><p>Use argumentos do texto, considere ao menos um contra-argumento e conclua com uma posição clara. Use registro formal.</p>`,
        en: `<p>Write a short essay of 250 to 300 words in English. Question: is the success of Transformers due more to a scientific idea or to the availability of hardware and data?</p><p>Use arguments from the text, address at least one counterargument and end with a clear position. Use a formal register.</p>` },
      about: "on whether the success of Transformers is due more to a scientific idea or to the availability of hardware and data",
      ex: [
        [
          ["According to the text, the Transformer is now used ___.", ["for many kinds of data, not only text", "only for translation", "mainly in Google products"], "Imagens, áudio, proteínas e código.", "Images, audio, protein structure and code."],
          ["The author describes the paper's contribution as partly an \"engineering argument\" because ___.", ["it fitted the way modern hardware works", "the authors were engineers, not scientists", "it ignored theory"], "Encaixava-se no hardware paralelo das GPUs.", "It matched the parallel hardware of GPUs."],
          ["Positional encodings are needed because ___.", ["attention on its own ignores word order", "GPUs cannot store words", "every head specializes"], "Sem elas, o mecanismo ignoraria a ordem.", "Without them, the mechanism would ignore word order."],
          ["What the authors could not have foreseen was ___.", ["how well the architecture would scale", "its success in translation", "the use of GPUs"], "O quanto ela escalaria.", "How well it would scale."],
          ["The text links hallucination to the fact that models ___.", ["predict probable text rather than verify truth", "use too little data", "are trained on labelled corpora"], "Preveem continuações plausíveis, não verdadeiras.", "They predict plausible continuations, not true ones."]
        ],
        { lines: [
            "It is unusual for a single paper to define the trajectory of an industry, [[1]] this one comes close.",
            "The authors proposed dispensing [[2]] with recurrent components.",
            "The contribution is best understood as an engineering argument as [[3]] as a conceptual one.",
            "This frustrates parallelization on hardware designed to perform enormous numbers of operations [[4]].",
            "Positional encodings restore the word-order information that the mechanism would [[5]] ignore.",
            "The computation reduces [[6]] large matrix multiplications.",
            "Performance improved predictably with more parameters, data and compute, a finding that has [[7]] an escalation in model size.",
            "[[8]] the Transformer is a durable foundation is an open question."
          ],
          answers: { 1: "yet", 2: "altogether", 3: "much", 4: "simultaneously", 5: "otherwise", 6: "to", 7: ["driven", "fuelled", "fueled", "caused", "prompted"], 8: "Whether" },
          why: {
            1: ["Yet — no entanto (contraste).", "Yet — however."],
            2: ["Dispense altogether with — abrir mão totalmente de.", "Dispense altogether with — get rid of completely."],
            3: ["As much as — tanto quanto.", "As much as."],
            4: ["Simultaneously — ao mesmo tempo.", "Simultaneously — at the same time."],
            5: ["Otherwise — de outro modo, caso contrário.", "Otherwise — if not."],
            6: ["Reduce to — reduzir-se a.", "Reduce to."],
            7: ["Drive an escalation — impulsionar.", "Drive an escalation — push forward."],
            8: ["Whether como sujeito — se (é ou não).", "Whether as a subject — if (or not)."]
          } },
        { lines: [
            "The paper had an [[1]] influence on the industry.",
            "Recurrence makes [[2]] difficult on modern hardware.",
            "Each head is free to [[3]].",
            "The results on the benchmarks were [[4]].",
            "Representations proved [[5]] across tasks.",
            "Investment in AI has grown [[6]]."
          ],
          hint: { 1: "PRECEDENT", 2: "PARALLEL", 3: "SPECIAL", 4: "PERSUADE", 5: "TRANSFER", 6: "DRAMA" },
          answers: { 1: "unprecedented", 2: "parallelization", 3: "specialize", 4: "persuasive", 5: "transferable", 6: "dramatically" },
          why: {
            1: ["Un- + precedent + -ed — unprecedented.", "Un- + precedent + -ed — unprecedented."],
            2: ["Substantivo de parallel: -IZATION — parallelization.", "Noun from parallel: -IZATION — parallelization."],
            3: ["Verbo de special: -IZE — specialize.", "Verb from special: -IZE — specialize."],
            4: ["Adjetivo de persuade: -SIVE — persuasive.", "Adjective from persuade: -SIVE — persuasive."],
            5: ["Adjetivo de transfer: -ABLE — transferable.", "Adjective from transfer: -ABLE — transferable."],
            6: ["Advérbio de drama: -ATICALLY — dramatically.", "Adverb from drama: -ATICALLY — dramatically."]
          } },
        { lines: [
            ["The authors got rid of recurrence completely.", "DISPENSED", "The authors [[1]] recurrence."],
            ["GPUs are very good at large matrix multiplications.", "EXCEL", "Large matrix multiplications are the workload [[2]]."],
            ["The authors could not have predicted how well the architecture would scale.", "FORESEEN", "How well the architecture would scale [[3]] by the authors."],
            ["Quadratic scaling has led to a vast literature on alternatives.", "SPURRED", "A vast literature on alternatives [[4]] quadratic scaling."],
            ["Nobody doubts that the paper changed the field.", "DOUBT", "There is [[5]] the paper changed the field."]
          ],
          answers: {
            1: ["dispensed altogether with", "dispensed completely with", "completely dispensed with", "dispensed entirely with"],
            2: ["at which GPUs excel", "GPUs excel at"],
            3: ["could not have been foreseen", "couldn't have been foreseen"],
            4: ["has been spurred by", "was spurred by"],
            5: ["no doubt that"]
          },
          why: {
            1: ["Dispense with — abrir mão de; altogether/completely reforça.", "Dispense with — do without; altogether/completely adds emphasis."],
            2: ["Excel at — destacar-se em (preposição antes do relativo, no registro formal).", "Excel at — the preposition can go before the relative in formal style."],
            3: ["Modal perfeito na passiva — could not have been foreseen.", "Perfect modal passive — could not have been foreseen."],
            4: ["Passiva de spur — has been spurred by.", "Passive of spur — has been spurred by."],
            5: ["There is no doubt that — não há dúvida de que.", "There is no doubt that."]
          } }
      ]
    }
  }
};
