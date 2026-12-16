export default {
  set: "chatgpt-launch", area: "ti", icon: "💬", order: 701, year: 2022,
  title: "One Hundred Million in Two Months",
  sub: { pt: "O lançamento do ChatGPT (30 de novembro de 2022)", en: "The launch of ChatGPT (30 November 2022)" },
  sum: { pt: "Em 30 de novembro de 2022, a OpenAI publicou o ChatGPT como uma \"prévia de pesquisa\" gratuita. Em cinco dias, ele tinha um milhão de usuários; em cerca de dois meses, cem milhões. O texto explica a tecnologia por trás do chatbot, por que o lançamento surpreendeu até a própria empresa e como ele mudou a corrida da inteligência artificial nas grandes empresas de tecnologia.", en: "On 30 November 2022, OpenAI released ChatGPT as a free \"research preview.\" In five days it had one million users; in about two months, one hundred million. The text explains the technology behind the chatbot, why the launch surprised even the company itself and how it changed the artificial intelligence race among big tech companies." },
  tags: ["IT", "TI", "ChatGPT", "OpenAI", "artificial intelligence", "inteligência artificial", "large language model", "LLM", "chatbot", "RLHF", "generative AI", "IA generativa", "product launch"],
  pro: "IT professional",
  about: "about the launch of ChatGPT",
  vocabCheck: "Check my IT vocabulary: tell me if any term would sound wrong or unusual to an English-speaking software professional, and suggest the standard term.",
  styleCheck: "Comment on register and style: point out phrases that sound unnatural, too informal or translated from Portuguese, and suggest how a technology analysis piece would phrase them.",
  sources: [
    ["OpenAI — Introducing ChatGPT (2022)", "https://openai.com/index/chatgpt/"],
    ["Reuters — ChatGPT sets record for fastest-growing user base, analyst note (2023)", "https://www.reuters.com/technology/chatgpt-sets-record-fastest-growing-user-base-analyst-note-2023-02-01/"],
    ["Ouyang et al. — Training language models to follow instructions with human feedback (2022)", "https://arxiv.org/abs/2203.02155"],
    ["OpenAI — GPT-4 (2023)", "https://openai.com/index/gpt-4-research/"],
  ],
  levels: {
    A2: {
      text: `
<h2>The chatbot that everybody tried</h2>
<p>On 30 November 2022, a small American company called OpenAI put a new program on the internet. Its name was ChatGPT. It was free, and anyone could use it. You typed a question, and ChatGPT answered like a person, in full sentences.</p>
<p>People were amazed. ChatGPT could write emails, explain difficult ideas, tell jokes and even write computer code. In only five days, one million people used it. In about two months, it had around 100 million users. At that time, no app in history had grown so fast.</p>
<p>How does it work? ChatGPT is a "large language model." It learned from an enormous amount of text from books and the internet. It learned to guess the next word in a sentence, again and again. Then people helped to train it: they wrote good answers and chose the best ones, so the program learned to be more useful.</p>
<p>ChatGPT is not perfect. Sometimes it gives wrong information, but it sounds very sure. Teachers worried about students who used it for homework. Big companies like Google and Microsoft quickly started to build their own chatbots. A new race had started.</p>`,
      vocab: [["program", "programa"], ["free", "gratuito"], ["to type", "digitar"], ["full sentence", "frase completa"], ["amazed", "impressionado"], ["joke", "piada"], ["computer code", "código de computador"], ["user", "usuário"], ["to grow", "crescer"], ["enormous", "enorme"], ["to guess", "adivinhar, prever"], ["to train", "treinar"], ["useful", "útil"], ["wrong", "errado"], ["to worry", "preocupar-se"], ["race", "corrida"]],
      task: {
        pt: `<p>Escreva de 3 a 5 frases em inglês sobre o texto. Responda: o que é o ChatGPT? Por que ele ficou famoso tão rápido? Você usa chatbots? Para quê?</p><p>Use o passado: <i>put, used, learned, started</i>.</p>`,
        en: `<p>Write 3 to 5 sentences in English about the text. Answer: what is ChatGPT? Why did it become famous so fast? Do you use chatbots? What for?</p><p>Use the past: <i>put, used, learned, started</i>.</p>` },
      ex: [
        [
          ["ChatGPT was put on the internet by ___.", ["OpenAI", "Google", "Microsoft"], "Pela OpenAI.", "By OpenAI."],
          ["At the start, ChatGPT was ___.", ["free", "very expensive", "only for companies"], "Era gratuito.", "It was free."],
          ["One million people used it in ___.", ["five days", "five months", "five years"], "Em cinco dias.", "In five days."],
          ["ChatGPT learned to guess ___.", ["the next word", "people's names", "the weather"], "A próxima palavra.", "The next word."],
          ["A problem with ChatGPT is that it sometimes ___.", ["gives wrong information", "is very slow", "only speaks Japanese"], "Às vezes erra, com muita segurança.", "It sometimes gives wrong information confidently."]
        ],
        [
          ["Something that costs no money is ___.", ["free", "useful", "wrong"], "Free — gratuito.", "Free."],
          ["A person who uses an app is a ___.", ["user", "joke", "race"], "User — usuário.", "User."],
          ["Very, very big is ___.", ["enormous", "amazed", "free"], "Enormous — enorme.", "Enormous."],
          ["To write with a keyboard is to ___.", ["type", "guess", "grow"], "Type — digitar.", "Type."],
          ["A competition to see who is the fastest is a ___.", ["race", "code", "sentence"], "Race — corrida.", "Race."]
        ],
        { lines: [
            "In November 2022, OpenAI put ChatGPT on the internet for [[1]].",
            "It answered questions in full [[2]] and could even write [[3]].",
            "It got about 100 million [[4]] in two months.",
            "It learned from an [[5]] amount of text.",
            "Sometimes it gives [[6]] information."
          ],
          bank: ["free", "sentences", "code", "users", "enormous", "wrong", "money", "songs", "tiny"],
          answers: { 1: "free", 2: "sentences", 3: "code", 4: "users", 5: "enormous", 6: "wrong" },
          why: {
            1: ["For free — de graça.", "For free."],
            2: ["Full sentences — frases completas.", "Full sentences."],
            3: ["Write code — escrever código.", "Write code."],
            4: ["Users — usuários.", "Users."],
            5: ["Enormous amount — quantidade enorme.", "Enormous amount."],
            6: ["Wrong information — informação errada.", "Wrong information."]
          } },
        { id: "superlatives", title: "The Fastest App",
          ipt: "Escolha a forma certa: comparativo (-er / more) ou superlativo (the -est / the most).",
          ien: "Choose the correct form: comparative (-er / more) or superlative (the -est / the most).",
          lines: [
            "ChatGPT was [[1]] app in history at that time.",
            "It grew [[2]] than any other app before it.",
            "For many people, it was [[3]] program they had ever used.",
            "Later versions were [[4]] than the first one.",
            "The new chatbots made the race [[5]] than ever."
          ],
          opts: { 1: ["the fastest-growing", "faster-growing", "the most fast"], 2: ["faster", "fastest", "more fast"], 3: ["the most impressive", "more impressive", "the impressivest"], 4: ["better", "the best", "gooder"], 5: ["more intense", "most intense", "intenser"] },
          answers: { 1: "the fastest-growing", 2: "faster", 3: "the most impressive", 4: "better", 5: "more intense" },
          why: {
            1: ["Superlativo — the fastest-growing.", "Superlative — the fastest-growing."],
            2: ["Comparativo com than — faster.", "Comparative with than — faster."],
            3: ["Adjetivo longo no superlativo — the most impressive.", "Long adjective, superlative — the most impressive."],
            4: ["Comparativo irregular de good — better.", "Irregular comparative of good — better."],
            5: ["Adjetivo longo no comparativo — more intense.", "Long adjective, comparative — more intense."]
          } }
      ]
    },
    B1: {
      text: `
<h2>A "research preview" that changed an industry</h2>
<p>When OpenAI released ChatGPT on 30 November 2022, the company described it as a "research preview." It was not its most powerful technology, and many employees reportedly expected a modest reaction. Instead, one million people signed up in five days. By January 2023, analysts estimated that it had reached 100 million monthly users, which made it the fastest-growing consumer application ever recorded at that time.</p>
<p>The model behind ChatGPT was not completely new. It belonged to the GPT-3.5 family of large language models, which are trained on huge amounts of text to predict the next word. What made the difference was a second stage of training. Human trainers wrote examples of good answers and ranked different responses from best to worst. This technique, called reinforcement learning from human feedback (RLHF), taught the model to follow instructions, admit some mistakes and refuse certain inappropriate requests. Just as important, the simple chat interface meant that anyone could use it without technical knowledge.</p>
<p>The effects were immediate. Schools debated whether to ban it. Programmers discovered that it could write and explain code. Google, which had developed much of the underlying research, reportedly declared an internal "code red." In February 2023, Microsoft, an investor in OpenAI, added a chatbot to its Bing search engine, and in March OpenAI launched GPT-4.</p>
<p>The limitations were also clear from the start. ChatGPT sometimes "hallucinated" — it invented facts, quotes or references and presented them with confidence. Questions about copyright, privacy and jobs began to appear in newspapers and parliaments. Even so, the launch marked the moment when generative AI moved from research labs into everyday life.</p>`,
      vocab: [["to release", "lançar"], ["research preview", "prévia de pesquisa"], ["modest", "modesto"], ["to sign up", "cadastrar-se"], ["monthly users", "usuários mensais"], ["consumer application", "aplicativo para o consumidor"], ["to predict", "prever"], ["stage", "etapa"], ["trainer", "treinador(a)"], ["to rank", "classificar, ordenar"], ["feedback", "retorno, avaliação"], ["to admit", "admitir"], ["inappropriate request", "pedido inadequado"], ["interface", "interface"], ["underlying research", "pesquisa de base"], ["search engine", "mecanismo de busca"], ["to hallucinate", "alucinar (inventar informações)"], ["reference", "referência"], ["generative AI", "IA generativa"]],
      task: {
        pt: `<p>Escreva um parágrafo de 80 a 120 palavras em inglês. Explique, com as suas palavras, por que o ChatGPT fez tanto sucesso, se a tecnologia de base não era totalmente nova. Termine com a sua opinião: as "alucinações" são um problema grave para o uso profissional?</p><p>Dica: use conectores como <i>although, because, as a result, however</i>.</p>`,
        en: `<p>Write a paragraph of 80 to 120 words in English. Explain, in your own words, why ChatGPT was so successful if the underlying technology was not completely new. End with your opinion: are "hallucinations" a serious problem for professional use?</p><p>Tip: use linking words such as <i>although, because, as a result, however</i>.</p>` },
      ex: [
        [
          ["OpenAI first described ChatGPT as ___.", ["a research preview", "its final product", "a search engine"], "Uma prévia de pesquisa.", "A research preview."],
          ["Many OpenAI employees reportedly expected ___.", ["a modest reaction", "100 million users", "a ban"], "Uma reação modesta.", "A modest reaction."],
          ["RLHF uses humans to ___.", ["write and rank answers", "build computers", "translate books"], "Escrevem e classificam respostas.", "They write and rank answers."],
          ["According to the text, Google reportedly reacted with ___.", ["an internal \"code red\"", "a lawsuit", "no interest"], "Declarou um \"código vermelho\" interno.", "It declared an internal \"code red.\""],
          ["When ChatGPT \"hallucinates,\" it ___.", ["invents facts with confidence", "stops working", "refuses to answer"], "Inventa fatos com segurança.", "It invents facts confidently."]
        ],
        { title: "IT Vocabulary in Context",
          lines: [
            "OpenAI [[1]] ChatGPT on 30 November 2022.",
            "One million people [[2]] up in five days.",
            "Large language models are trained to [[3]] the next word.",
            "Human trainers [[4]] responses from best to worst.",
            "Microsoft added a chatbot to its search [[5]].",
            "ChatGPT sometimes invents [[6]] that do not exist."
          ],
          bank: ["released", "signed", "predict", "ranked", "engine", "references", "broke", "forget", "motor"],
          answers: { 1: "released", 2: "signed", 3: "predict", 4: "ranked", 5: "engine", 6: "references" },
          why: {
            1: ["Release — lançar.", "Release."],
            2: ["Sign up — cadastrar-se.", "Sign up."],
            3: ["Predict — prever.", "Predict."],
            4: ["Rank — classificar.", "Rank."],
            5: ["Search engine — mecanismo de busca.", "Search engine."],
            6: ["References — referências.", "References."]
          } },
        { lines: [
            "It was not the company's most [[1]] technology.",
            "ChatGPT became the fastest-growing consumer [[2]].",
            "The model learned to follow [[3]].",
            "The chat interface made it easy to use without [[4]] knowledge.",
            "The effects of the launch were [[5]].",
            "Generative AI moved into [[6]] life."
          ],
          hint: { 1: "POWER", 2: "APPLY", 3: "INSTRUCT", 4: "TECHNOLOGY", 5: "IMMEDIATELY", 6: "EVERY DAY" },
          answers: { 1: "powerful", 2: "application", 3: "instructions", 4: "technical", 5: "immediate", 6: "everyday" },
          why: {
            1: ["Power + -ful — powerful.", "Power + -ful — powerful."],
            2: ["Substantivo de apply — application.", "Noun from apply — application."],
            3: ["Substantivo plural de instruct — instructions.", "Plural noun from instruct — instructions."],
            4: ["Adjetivo — technical.", "Adjective — technical."],
            5: ["Adjetivo de immediately — immediate.", "Adjective from immediately — immediate."],
            6: ["Adjetivo numa palavra — everyday (cotidiano).", "One-word adjective — everyday."]
          } },
        [
          ["The success of ChatGPT surprised even OpenAI, which suggests that ___.", ["the public's interest was underestimated", "the technology was secret", "the company did not want users"], "O interesse do público foi subestimado.", "Public interest was underestimated."],
          ["The text suggests that ChatGPT's interface was important because ___.", ["it made the technology accessible to everyone", "it was very beautiful", "it was expensive"], "Tornou a tecnologia acessível a todos.", "It made the technology accessible."],
          ["Google's reaction shows that ___.", ["big companies felt threatened", "Google owned ChatGPT", "the launch failed"], "As grandes empresas se sentiram ameaçadas.", "Big companies felt threatened."],
          ["The last paragraph presents the launch as ___.", ["a turning point despite clear problems", "a complete failure", "a purely technical event"], "Um marco, apesar dos problemas.", "A turning point despite problems."]
        ]
      ]
    },
    B2: {
      text: `
<h2>The interface was the innovation</h2>
<p>Technological breakthroughs are often less sudden than they appear. By late 2022, large language models had been improving for several years: the transformer architecture dated from 2017, and OpenAI's GPT-3, released to developers in 2020, could already produce fluent prose. Yet it was ChatGPT, launched on 30 November 2022 as a free "research preview," that turned the technology into a mass phenomenon. It passed one million users within five days and, according to an analysis by UBS reported in early 2023, reached an estimated 100 million monthly users in January — a pace unmatched by any consumer application before it.</p>
<p>The underlying model, from the GPT-3.5 series, was not dramatically more capable than its predecessors. What changed was how it had been shaped and how it was presented. Building on research published earlier that year, OpenAI fine-tuned the model with reinforcement learning from human feedback: human labelers wrote demonstration answers and ranked alternative outputs, and those rankings were used to train a reward model that steered the system towards responses people found helpful. The result was a model that followed instructions, maintained context across a conversation and declined some harmful requests. Wrapped in a minimal chat interface, it required no programming skills and no setup.</p>
<p>The competitive response was swift. Google, whose researchers had written the transformer paper, reportedly treated ChatGPT as an existential threat to its search business. Microsoft deepened a multibillion-dollar partnership with OpenAI and integrated a chatbot into Bing in February 2023; GPT-4 followed in March. Within a year, virtually every major technology company had announced a generative AI product.</p>
<p>The model's shortcomings were equally conspicuous. It produced plausible but false statements, invented citations and could be coaxed into inappropriate outputs. Its launch, in other words, set two agendas at once: one commercial, centered on speed and scale, and one regulatory and ethical, concerned with reliability, accountability and the data on which such systems are trained.</p>`,
      vocab: [["breakthrough", "avanço, inovação decisiva"], ["fluent prose", "texto fluente"], ["mass phenomenon", "fenômeno de massa"], ["unmatched", "sem igual"], ["predecessor", "antecessor"], ["to fine-tune", "ajustar (um modelo)"], ["labeler", "rotulador(a)"], ["demonstration answer", "resposta de demonstração"], ["reward model", "modelo de recompensa"], ["to steer", "direcionar, conduzir"], ["to decline", "recusar"], ["setup", "configuração"], ["swift", "rápido"], ["existential threat", "ameaça existencial"], ["partnership", "parceria"], ["shortcoming", "deficiência, falha"], ["conspicuous", "evidente"], ["plausible", "plausível"], ["to coax into", "induzir a"], ["agenda", "pauta"]],
      task: {
        pt: `<p>Escreva de 150 a 200 palavras em inglês, em dois parágrafos.</p><ol><li>Explique, como numa análise para colegas de TI, por que o sucesso do ChatGPT se deveu mais ao ajuste com feedback humano e à interface do que a um modelo radicalmente novo.</li><li>Dê a sua opinião: na sua área, quais são os maiores riscos de usar ferramentas como essa no trabalho, e como reduzi-los?</li></ol>`,
        en: `<p>Write 150 to 200 words in English, in two paragraphs.</p><ol><li>Explain, as in an analysis for IT colleagues, why ChatGPT's success owed more to human-feedback tuning and the interface than to a radically new model.</li><li>Give your opinion: in your field, what are the biggest risks of using tools like this at work, and how can they be reduced?</li></ol>` },
      ex: [
        [
          ["The first sentence suggests that breakthroughs ___.", ["usually build on earlier work", "always happen overnight", "are rarely important"], "Costumam ser menos repentinos do que parecem.", "They are often less sudden than they appear."],
          ["According to the text, the GPT-3.5 model was ___.", ["not dramatically better than earlier models", "completely new", "much smaller than GPT-3"], "Não era muito mais capaz que os anteriores.", "Not dramatically more capable."],
          ["The reward model was trained using ___.", ["human rankings of outputs", "search engine results", "users' passwords"], "Classificações humanas das respostas.", "Human rankings of outputs."],
          ["Google saw ChatGPT as a threat mainly to its ___.", ["search business", "hardware sales", "email service"], "Ao negócio de busca.", "To its search business."],
          ["The final paragraph says that the launch created ___.", ["both commercial and ethical agendas", "only commercial interest", "a single regulation"], "Duas pautas ao mesmo tempo.", "Two agendas at once."]
        ],
        { lines: [
            "Breakthroughs are often less sudden [[1]] they appear.",
            "The transformer architecture dated [[2]] 2017.",
            "It passed one million users [[3]] five days.",
            "The pace was unmatched [[4]] any consumer application before it.",
            "[[5]] on earlier research, OpenAI fine-tuned the model.",
            "The rankings steered the system [[6]] helpful responses.",
            "[[7]] a year, virtually every major company had a generative AI product.",
            "The model could be coaxed [[8]] inappropriate outputs."
          ],
          answers: { 1: "than", 2: "from", 3: "within", 4: "by", 5: "Building", 6: "towards", 7: "Within", 8: "into" },
          why: {
            1: ["Comparativo + than.", "Comparative + than."],
            2: ["Date from — datar de.", "Date from."],
            3: ["Within + período — em menos de.", "Within + period."],
            4: ["Unmatched by — sem igual em.", "Unmatched by."],
            5: ["Build on — partir de.", "Build on."],
            6: ["Steer towards — direcionar para.", "Steer towards."],
            7: ["Within a year — em menos de um ano.", "Within a year."],
            8: ["Coax into — induzir a.", "Coax into."]
          } },
        { lines: [
            "The pace of adoption was [[1]].",
            "The new model was not much more [[2]] than its predecessors.",
            "The chatbot [[3]] some harmful requests.",
            "Google treated it as an [[4]] threat.",
            "The model's [[5]] were obvious from the start.",
            "Regulators worried about the [[6]] of the answers."
          ],
          hint: { 1: "MATCH", 2: "CAPABILITY", 3: "DECLINE", 4: "EXIST", 5: "SHORT", 6: "RELY" },
          answers: { 1: "unmatched", 2: "capable", 3: "declined", 4: "existential", 5: "shortcomings", 6: "reliability" },
          why: {
            1: ["Un- + matched — unmatched.", "Un- + matched — unmatched."],
            2: ["Adjetivo de capability — capable.", "Adjective from capability — capable."],
            3: ["Passado de decline — declined.", "Past of decline — declined."],
            4: ["Adjetivo de existence — existential.", "Adjective from existence — existential."],
            5: ["Substantivo composto, plural — shortcomings.", "Compound noun, plural — shortcomings."],
            6: ["Rely → reliable → reliability.", "Rely → reliable → reliability."]
          } },
        { lines: [
            ["No consumer application had grown at this pace before.", "UNMATCHED", "The pace was [[1]] consumer application before it."],
            ["OpenAI used earlier research to fine-tune the model.", "BUILDING", "[[2]] research, OpenAI fine-tuned the model."],
            ["You did not need programming skills to use it.", "REQUIRED", "It [[3]] skills."],
            ["Google considered ChatGPT an existential threat.", "TREATED", "Google reportedly [[4]] existential threat."],
            ["The model was easily persuaded to produce bad outputs.", "COAXED", "The model could [[5]] bad outputs."]
          ],
          answers: {
            1: ["unmatched by any"],
            2: ["Building on earlier"],
            3: ["required no programming"],
            4: ["treated ChatGPT as an", "treated it as an"],
            5: ["be coaxed into producing", "easily be coaxed into", "be easily coaxed into"]
          },
          why: {
            1: ["Unmatched by — sem igual em.", "Unmatched by."],
            2: ["Build on — partir de.", "Build on."],
            3: ["Require no — não exigir.", "Require no."],
            4: ["Treat X as Y — tratar X como Y.", "Treat X as Y."],
            5: ["Be coaxed into + -ing.", "Be coaxed into + -ing."]
          } }
      ]
    },
    C1: {
      text: `
<h2>Distribution, not invention: reading the ChatGPT moment</h2>
<p>Histories of technology are prone to compress gradual developments into decisive moments, and the launch of ChatGPT on 30 November 2022 has already acquired that status. The compression is, in this case, partly justified. Little in the system was scientifically novel: the transformer architecture was five years old, scaling laws for language models had been documented, and the technique used to align the model with user intentions — reinforcement learning from human feedback — had been described in OpenAI's own InstructGPT paper earlier that year. What was new was the decision to expose a capable, instruction-following model to the general public, free of charge, through an interface whose only requirement was the ability to type.</p>
<p>The response exceeded expectations, reportedly including OpenAI's. One million users registered within five days; by January 2023, third-party estimates placed monthly users at around 100 million, a trajectory without precedent among consumer applications. The episode illustrates a recurring pattern in computing: the decisive innovation is frequently not the underlying capability but the packaging that makes it legible to non-specialists. The graphical user interface did for personal computers what the chat window did for large language models.</p>
<p>The strategic consequences unfolded rapidly. For Google, which had pioneered much of the relevant research but had been cautious about deploying conversational systems, ChatGPT represented a challenge to the economics of search, built on users clicking links rather than receiving synthesized answers. Microsoft, already OpenAI's principal investor and cloud provider, moved within weeks to embed the technology in Bing and, subsequently, across its productivity software. The release of GPT-4 in March 2023 confirmed that the frontier was moving quickly, and by the end of the year a crowded field of competitors, including open-weight models, had emerged.</p>
<p>The same accessibility that propelled adoption also exposed the technology's limitations to unprecedented scrutiny. Fluent fabrication — confident statements unsupported by any source — became a matter of public concern, as did questions about training data, intellectual property and the displacement of certain kinds of work. In retrospect, November 2022 marks less the invention of generative AI than its arrival as a social fact: a technology that institutions could no longer treat as a laboratory curiosity and were obliged to govern.</p>`,
      vocab: [["to be prone to", "ter tendência a"], ["to compress", "comprimir"], ["scaling laws", "leis de escala"], ["to align", "alinhar"], ["to expose", "expor"], ["free of charge", "gratuitamente"], ["third-party estimate", "estimativa de terceiros"], ["without precedent", "sem precedentes"], ["packaging", "embalagem, forma de apresentação"], ["legible", "legível, compreensível"], ["to pioneer", "ser pioneiro em"], ["to deploy", "implantar, disponibilizar"], ["synthesized answer", "resposta sintetizada"], ["principal investor", "principal investidor"], ["to embed", "incorporar"], ["frontier", "fronteira"], ["open-weight model", "modelo de pesos abertos"], ["to propel", "impulsionar"], ["scrutiny", "escrutínio"], ["fabrication", "fabricação, invenção"], ["displacement", "deslocamento, substituição"], ["social fact", "fato social"]],
      task: {
        pt: `<p>Escreva um ensaio curto, de 250 a 300 palavras, em inglês. Pergunta: na tecnologia, a inovação mais importante é a invenção em si ou a forma de levá-la ao público? Use o caso do ChatGPT como exemplo principal.</p><p>Apresente os dois lados, considere ao menos um contra-argumento e conclua com uma posição clara. Use registro formal.</p>`,
        en: `<p>Write a short essay of 250 to 300 words in English. Question: in technology, is the most important innovation the invention itself or the way it is brought to the public? Use the case of ChatGPT as your main example.</p><p>Present both sides, address at least one counterargument and end with a clear position. Use a formal register.</p>` },
      about: "on whether invention or distribution matters more in technology, using ChatGPT as an example",
      ex: [
        [
          ["The author thinks that presenting ChatGPT's launch as a decisive moment is ___.", ["partly justified", "completely wrong", "entirely accurate"], "A compressão é em parte justificada.", "The compression is partly justified."],
          ["According to the first paragraph, what was new about ChatGPT was ___.", ["making a capable model freely available to the public", "the transformer architecture", "the invention of RLHF"], "Expor o modelo ao público, de graça.", "Exposing the model to the public for free."],
          ["The comparison with the graphical user interface suggests that ___.", ["packaging can be the decisive innovation", "computers are more important than AI", "chat windows are old-fashioned"], "A embalagem pode ser a inovação decisiva.", "Packaging can be the decisive innovation."],
          ["ChatGPT challenged the economics of search because search relies on ___.", ["users clicking links", "subscription fees", "hardware sales"], "Usuários clicando em links.", "Users clicking links."],
          ["\"Fluent fabrication\" refers to ___.", ["confident statements without any source", "fast software development", "manufacturing chips"], "Afirmações confiantes sem fonte.", "Confident statements without a source."],
          ["The final sentence argues that in 2022 generative AI ___.", ["became something institutions had to govern", "was invented", "lost public interest"], "Virou um fato social a ser governado.", "It became a social fact to be governed."]
        ],
        { lines: [
            "Histories of technology are prone [[1]] compress gradual developments.",
            "Little in the system was scientifically novel; [[2]] was new was the decision to release it.",
            "It was available to the public free [[3]] charge.",
            "The response exceeded expectations, reportedly [[4]] OpenAI's.",
            "The innovation is frequently not the capability [[5]] the packaging.",
            "Search was built on users clicking links rather [[6]] receiving synthesized answers.",
            "Microsoft moved [[7]] weeks to embed the technology in Bing.",
            "November 2022 marks [[8]] the invention of generative AI than its arrival as a social fact."
          ],
          answers: { 1: "to", 2: "what", 3: "of", 4: "including", 5: "but", 6: "than", 7: "within", 8: "less" },
          why: {
            1: ["Be prone to + verbo.", "Be prone to + verb."],
            2: ["What — o que (oração sujeito).", "What — the thing that."],
            3: ["Free of charge — gratuitamente.", "Free of charge."],
            4: ["Including — inclusive.", "Including."],
            5: ["Not X but Y.", "Not X but Y."],
            6: ["Rather than.", "Rather than."],
            7: ["Within weeks — em poucas semanas.", "Within weeks."],
            8: ["Less X than Y — menos X do que Y.", "Less X than Y."]
          } },
        { lines: [
            "Little in the system was scientifically [[1]].",
            "The trajectory was without [[2]].",
            "The chat window made the technology [[3]] to non-specialists.",
            "Accessibility also exposed the model to [[4]] scrutiny.",
            "Confident [[5]] became a public concern.",
            "Some fear the [[6]] of certain kinds of work."
          ],
          hint: { 1: "NOVELTY", 2: "PRECEDE", 3: "LEGIBILITY", 4: "PRECEDENTED", 5: "FABRICATE", 6: "DISPLACE" },
          answers: { 1: "novel", 2: "precedent", 3: "legible", 4: "unprecedented", 5: "fabrication", 6: "displacement" },
          why: {
            1: ["Adjetivo de novelty — novel (novo, inédito).", "Adjective from novelty — novel."],
            2: ["Substantivo — precedent.", "Noun — precedent."],
            3: ["Adjetivo de legibility — legible.", "Adjective from legibility — legible."],
            4: ["Un- + precedented — unprecedented.", "Un- + precedented — unprecedented."],
            5: ["Substantivo de fabricate: -ION — fabrication.", "Noun from fabricate: -ION — fabrication."],
            6: ["Substantivo de displace: -MENT — displacement.", "Noun from displace: -MENT — displacement."]
          } },
        { lines: [
            ["Histories of technology tend to compress gradual developments.", "PRONE", "Histories of technology [[1]] compress gradual developments."],
            ["Nobody expected the response to be so big, not even OpenAI.", "EXCEEDED", "The response [[2]], reportedly including OpenAI's."],
            ["No consumer application had ever followed such a trajectory.", "PRECEDENT", "The trajectory was [[3]] consumer applications."],
            ["Microsoft quickly integrated the technology into Bing, in a matter of weeks.", "WITHIN", "Microsoft moved [[4]] the technology into Bing."],
            ["November 2022 marks the arrival of generative AI as a social fact more than its invention.", "LESS", "November 2022 marks [[5]] generative AI than its arrival as a social fact."]
          ],
          answers: {
            1: ["are prone to"],
            2: ["exceeded all expectations", "exceeded everyone's expectations"],
            3: ["without precedent among"],
            4: ["within weeks to embed", "within weeks to integrate"],
            5: ["less the invention of"]
          },
          why: {
            1: ["Be prone to — ter tendência a.", "Be prone to."],
            2: ["Exceed expectations — superar as expectativas.", "Exceed expectations."],
            3: ["Without precedent among — sem precedentes entre.", "Without precedent among."],
            4: ["Move within weeks to + verbo.", "Move within weeks to + verb."],
            5: ["Less X than Y.", "Less X than Y."]
          } }
      ]
    }
  }
};
