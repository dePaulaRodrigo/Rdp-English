export default {
  set: "eu-ai-act", area: "advocacia", icon: "🤖", order: 661, year: 2024,
  title: "Rules for Machines",
  sub: { pt: "A Lei de IA da União Europeia (2024) e a regulação por nível de risco", en: "The EU Artificial Intelligence Act (2024) and risk-based regulation" },
  sum: { pt: "Em agosto de 2024 entrou em vigor a primeira lei ampla sobre inteligência artificial do mundo: o AI Act da União Europeia. Em vez de tratar toda IA do mesmo jeito, a lei classifica os sistemas por nível de risco, proíbe alguns usos e impõe obrigações pesadas a outros. O texto explica essa lógica, o cronograma de aplicação, já adiado em parte, e o debate entre proteger direitos e não frear a inovação.", en: "In August 2024, the world's first broad law on artificial intelligence came into force: the European Union's AI Act. Instead of treating all AI the same way, the law classifies systems by level of risk, bans some uses and imposes heavy obligations on others. The text explains this logic, the timetable for applying the law, already partly postponed, and the debate between protecting rights and not slowing down innovation." },
  tags: ["law", "direito", "AI Act", "artificial intelligence", "inteligência artificial", "regulation", "regulação", "European Union", "União Europeia", "risk", "risco", "compliance", "chatbot", "deepfake"],
  pro: "lawyer",
  about: "about the European Union's AI Act",
  vocabCheck: "Check my legal vocabulary: tell me if any term would sound wrong or unusual to an English-speaking lawyer who works with technology regulation, and suggest the standard term.",
  styleCheck: "Comment on register and style: point out phrases that sound unnatural, too informal or translated from Portuguese, and suggest how a client briefing from a law firm would phrase them.",
  sources: [
    ["EUR-Lex — Regulation (EU) 2024/1689 (Artificial Intelligence Act)", "https://eur-lex.europa.eu/eli/reg/2024/1689/oj"],
    ["European Commission — AI Act: regulatory framework for AI", "https://digital-strategy.ec.europa.eu/en/policies/regulatory-framework-ai"],
    ["European Parliament — Legislative Train: Digital Omnibus on AI", "https://www.europarl.europa.eu/legislative-train/package-digital-package/file-digital-omnibus-on-ai"],
    ["Gibson Dunn — EU AI Act Omnibus Agreement: Postponed High-Risk Deadlines and Other Key Changes (2026)", "https://www.gibsondunn.com/eu-ai-act-omnibus-agreement"],
  ],
  levels: {
    A2: {
      text: `
<h2>A law for artificial intelligence</h2>
<p>Artificial intelligence, or AI, is everywhere. It writes texts, recognizes faces, recommends videos and helps banks decide who can get a loan. But who makes the rules for AI?</p>
<p>In 2024, the European Union made the first big law about AI in the world. It is called the AI Act. It started on 1 August 2024.</p>
<p>The law does not treat all AI in the same way. It puts AI systems in groups, from very dangerous to not dangerous. Some uses are now forbidden. For example, a government cannot give people "points" for their behavior and use them to punish people. Other uses are allowed, but with many rules. AI that helps choose workers or decide who gets a loan is "high risk." Companies must test it carefully and explain how it works.</p>
<p>The law also says that people must know when they are talking to a chatbot, not a person. Fake videos made with AI must have a label.</p>
<p>Companies that break the law can pay a fine of up to 35 million euros. Some parts of the law start later, in 2027 and 2028, because companies need more time to prepare.</p>`,
      vocab: [["artificial intelligence (AI)", "inteligência artificial (IA)"], ["to recognize", "reconhecer"], ["to recommend", "recomendar"], ["loan", "empréstimo"], ["rule", "regra"], ["to treat", "tratar"], ["dangerous", "perigoso"], ["forbidden", "proibido"], ["behavior", "comportamento"], ["to punish", "punir"], ["allowed", "permitido"], ["high risk", "alto risco"], ["to test", "testar"], ["chatbot", "chatbot, robô de conversa"], ["fake", "falso"], ["label", "etiqueta, aviso"]],
      task: {
        pt: `<p>Escreva de 3 a 5 frases em inglês sobre o texto. Responda: o que é o AI Act? Dê um exemplo de uso proibido e um de alto risco. Você acha importante saber quando está falando com um chatbot?</p><p>Use <i>must</i>, <i>can</i> e <i>can't</i>.</p>`,
        en: `<p>Write 3 to 5 sentences in English about the text. Answer: what is the AI Act? Give one example of a forbidden use and one high-risk use. Do you think it is important to know when you are talking to a chatbot?</p><p>Use <i>must</i>, <i>can</i> and <i>can't</i>.</p>` },
      ex: [
        [
          ["The AI Act was made by ___.", ["the European Union", "the United States", "Brazil"], "É uma lei da União Europeia.", "It is a European Union law."],
          ["The AI Act puts AI systems in groups by ___.", ["how dangerous they are", "their price", "their country"], "Por nível de risco.", "By level of risk."],
          ["Giving people \"points\" for their behavior to punish them is ___.", ["forbidden", "high risk", "allowed without rules"], "É um uso proibido.", "It is a forbidden use."],
          ["AI that helps decide who gets a loan is ___.", ["high risk", "forbidden", "not dangerous"], "É de alto risco.", "It is high risk."],
          ["Fake videos made with AI must have ___.", ["a label", "a price", "a chatbot"], "Precisam de um aviso.", "They must have a label."]
        ],
        [
          ["Money that a bank gives you and you pay back later is a ___.", ["loan", "fine", "rule"], "Loan — empréstimo.", "Loan."],
          ["Something that you cannot do because a rule says no is ___.", ["forbidden", "allowed", "fake"], "Forbidden — proibido.", "Forbidden."],
          ["Something that is not real is ___.", ["fake", "dangerous", "high"], "Fake — falso.", "Fake — not real."],
          ["A program that talks with you by text is a ___.", ["chatbot", "label", "loan"], "Chatbot.", "Chatbot."],
          ["Something that can hurt people is ___.", ["dangerous", "allowed", "careful"], "Dangerous — perigoso.", "Dangerous."]
        ],
        { lines: [
            "In 2024, the European Union made the first big [[1]] about AI.",
            "It puts AI systems in groups, from very [[2]] to not dangerous.",
            "Some uses are [[3]], and others are allowed with many [[4]].",
            "People must know when they are talking to a [[5]].",
            "Companies that break the law can pay a big [[6]]."
          ],
          bank: ["law", "dangerous", "forbidden", "rules", "chatbot", "fine", "cheap", "doctor", "movie"],
          answers: { 1: "law", 2: "dangerous", 3: "forbidden", 4: "rules", 5: "chatbot", 6: "fine" },
          why: {
            1: ["O AI Act é uma lei (law).", "The AI Act is a law."],
            2: ["Dangerous — perigoso.", "Dangerous."],
            3: ["Forbidden — proibido.", "Forbidden."],
            4: ["Rules — regras.", "Rules."],
            5: ["Chatbot.", "Chatbot."],
            6: ["Fine — multa.", "Fine."]
          } },
        { id: "passive", title: "Allowed or Forbidden?",
          ipt: "Escolha a forma certa da voz passiva no presente (is/are + particípio).",
          ien: "Choose the correct form of the present passive (is/are + past participle).",
          lines: [
            "Some uses of AI [[1]] forbidden.",
            "AI for choosing workers [[2]] called \"high risk.\"",
            "High-risk systems [[3]] tested carefully.",
            "A label [[4]] needed on fake videos.",
            "The law [[5]] applied in all EU countries."
          ],
          opts: { 1: ["are", "is", "be"], 2: ["is", "are", "be"], 3: ["are", "is", "be"], 4: ["is", "are", "be"], 5: ["is", "are", "be"] },
          answers: { 1: "are", 2: "is", 3: "are", 4: "is", 5: "is" },
          why: {
            1: ["Sujeito plural (uses) — are.", "Plural subject (uses) — are."],
            2: ["Sujeito singular (AI) — is.", "Singular subject (AI) — is."],
            3: ["Sujeito plural (systems) — are.", "Plural subject (systems) — are."],
            4: ["Sujeito singular (a label) — is.", "Singular subject (a label) — is."],
            5: ["Sujeito singular (the law) — is.", "Singular subject (the law) — is."]
          } }
      ]
    },
    B1: {
      text: `
<h2>Four levels of risk</h2>
<p>On 1 August 2024, the European Union's Artificial Intelligence Act came into force. It was the first broad law in the world to regulate AI, and, like the GDPR before it, it applies not only to European companies but to any company whose AI systems are used in the EU.</p>
<p>The law's central idea is that rules should depend on risk. It divides AI uses into four levels. At the top are practices with "unacceptable risk," which have been banned since February 2025. They include social scoring, AI that manipulates people by exploiting their weaknesses, and systems that recognize people's emotions at work or at school.</p>
<p>The second level is "high risk." It covers AI used in areas where mistakes can seriously affect people's lives, such as hiring, education, credit, medical devices and access to public services. These systems are allowed, but their providers must manage risks, use good-quality data, keep records, explain how the system works and make sure a human can supervise it.</p>
<p>The third level involves transparency: people must be told when they are talking to a chatbot, and deepfakes must be labeled. Most other AI, such as spam filters or AI in video games, is "minimal risk" and has no special obligations.</p>
<p>Fines can reach 35 million euros or 7% of global turnover. The rules for general-purpose AI models, like the ones behind popular chatbots, apply since August 2025. However, in 2026 the EU decided to delay most high-risk obligations to December 2027 and August 2028, because technical standards were not ready.</p>`,
      vocab: [["to regulate", "regular, regulamentar"], ["unacceptable", "inaceitável"], ["to ban", "proibir"], ["social scoring", "pontuação social"], ["to manipulate", "manipular"], ["to exploit", "explorar, tirar proveito de"], ["weakness", "fraqueza, vulnerabilidade"], ["hiring", "contratação"], ["credit", "crédito"], ["medical device", "dispositivo médico"], ["provider", "fornecedor"], ["to keep records", "manter registros"], ["to supervise", "supervisionar"], ["transparency", "transparência"], ["deepfake", "deepfake (vídeo falso feito por IA)"], ["general-purpose", "de uso geral"], ["to delay", "adiar"], ["technical standard", "norma técnica"]],
      task: {
        pt: `<p>Escreva um parágrafo de 80 a 120 palavras em inglês. Explique, com as suas palavras, a ideia de regular a IA por nível de risco, com um exemplo de cada nível. Termine com a sua opinião: o Brasil deveria seguir um modelo parecido?</p><p>Dica: use conectores como <i>for example, such as, on the other hand, in my opinion</i>.</p>`,
        en: `<p>Write a paragraph of 80 to 120 words in English. Explain, in your own words, the idea of regulating AI by level of risk, with one example of each level. End with your opinion: should Brazil follow a similar model?</p><p>Tip: use linking words such as <i>for example, such as, on the other hand, in my opinion</i>.</p>` },
      ex: [
        [
          ["The AI Act applies to ___.", ["any company whose AI is used in the EU", "European companies only", "governments only"], "Vale para qualquer empresa cuja IA seja usada na UE.", "It applies to any company whose AI is used in the EU."],
          ["Unacceptable-risk practices have been banned since ___.", ["February 2025", "August 2024", "December 2027"], "Desde fevereiro de 2025.", "Since February 2025."],
          ["AI used for hiring is classified as ___.", ["high risk", "minimal risk", "unacceptable risk"], "Contratação é área de alto risco.", "Hiring is a high-risk area."],
          ["Spam filters are an example of ___.", ["minimal risk", "high risk", "transparency risk"], "Risco mínimo, sem obrigações especiais.", "Minimal risk, no special obligations."],
          ["Most high-risk obligations were delayed because ___.", ["technical standards were not ready", "companies refused them", "the law was cancelled"], "As normas técnicas não estavam prontas.", "Technical standards were not ready."]
        ],
        { title: "Regulation Vocabulary in Context",
          lines: [
            "Social scoring is one of the practices the law [[1]].",
            "High-risk systems must allow a human to [[2]] them.",
            "Providers must keep [[3]] of how their systems work.",
            "People must be told when they talk to a chatbot: this is a rule about [[4]].",
            "Videos made with AI that look real are called [[5]].",
            "In 2026, the EU decided to [[6]] most high-risk obligations."
          ],
          bank: ["bans", "supervise", "records", "transparency", "deepfakes", "delay", "sells", "secrets", "cartoons"],
          answers: { 1: "bans", 2: "supervise", 3: "records", 4: "transparency", 5: "deepfakes", 6: "delay" },
          why: {
            1: ["Ban — proibir.", "Ban — forbid."],
            2: ["Supervise — supervisionar.", "Supervise."],
            3: ["Keep records — manter registros.", "Keep records."],
            4: ["Transparency — transparência.", "Transparency."],
            5: ["Deepfakes.", "Deepfakes."],
            6: ["Delay — adiar.", "Delay — postpone."]
          } },
        { lines: [
            "Some AI practices are considered completely [[1]].",
            "Some systems try to [[2]] people's emotions.",
            "Bad data can lead to unfair [[3]] about people.",
            "Providers must explain how the system works to [[4]].",
            "The law requires human [[5]] of high-risk AI.",
            "Fines can be very [[6]] for large companies."
          ],
          hint: { 1: "ACCEPT", 2: "RECOGNITION", 3: "DECIDE", 4: "USE", 5: "SUPERVISE", 6: "COST" },
          answers: { 1: "unacceptable", 2: "recognize", 3: "decisions", 4: "users", 5: "supervision", 6: "costly" },
          why: {
            1: ["Un- + accept + -able — unacceptable.", "Un- + accept + -able — unacceptable."],
            2: ["Verbo de recognition — recognize.", "Verb from recognition — recognize."],
            3: ["Substantivo plural de decide — decisions.", "Plural noun from decide — decisions."],
            4: ["Substantivo de pessoa: use + -r, no plural — users.", "Person noun: use + -r, plural — users."],
            5: ["Substantivo de supervise: -ION — supervision.", "Noun from supervise: -ION — supervision."],
            6: ["Adjetivo de cost: -LY — costly (caro).", "Adjective from cost: -LY — costly."]
          } },
        [
          ["The comparison with the GDPR suggests that the AI Act ___.", ["could also influence companies outside Europe", "replaced the GDPR", "only applies to data"], "Como o GDPR, alcança empresas de fora.", "Like the GDPR, it reaches foreign companies."],
          ["Emotion recognition at work is banned probably because ___.", ["it can easily be used against employees", "it is too expensive", "it never works"], "Pode ser usado contra os empregados.", "It can be used against employees."],
          ["The areas listed as high risk have in common that ___.", ["errors can seriously affect people's lives", "they all use chatbots", "they are all public services"], "Erros afetam seriamente a vida das pessoas.", "Errors can seriously affect people's lives."],
          ["The delay of 2026 suggests that ___.", ["applying the law was harder than expected", "the EU no longer supports the law", "high-risk AI is now banned"], "Aplicar a lei foi mais difícil do que o previsto.", "Applying the law proved harder than expected."]
        ]
      ]
    },
    B2: {
      text: `
<h2>Regulating by risk, not by technology</h2>
<p>When the European Union's Artificial Intelligence Act entered into force on 1 August 2024, it became the first comprehensive legal framework for AI anywhere in the world. Its drafters faced a dilemma familiar to anyone who regulates fast-moving technology: rules specific enough to be enforceable may quickly become obsolete, while rules general enough to last may be too vague to guide anyone. Their answer was to regulate uses rather than techniques, calibrating obligations to the risk a given application poses to health, safety and fundamental rights.</p>
<p>The resulting structure resembles a pyramid. At its apex sit prohibited practices, banned since 2 February 2025: social scoring, manipulative techniques that exploit vulnerabilities, untargeted scraping of facial images to build recognition databases, and emotion recognition in workplaces and schools, among others. Below them lies the category that generates most of the compliance work — high-risk systems, listed in annexes covering fields such as employment, education, credit scoring, critical infrastructure, law enforcement and migration. Providers of such systems must operate risk management and quality management systems, ensure data governance, draw up technical documentation, enable human oversight and register their systems before placing them on the market. Lower still are transparency duties for chatbots and synthetic content, and at the base, the vast majority of applications, which face no new obligations at all.</p>
<p>The rise of ChatGPT during the negotiations forced a late addition: a separate regime for general-purpose AI models, applicable since August 2025, with heavier duties for models deemed to pose "systemic risk."</p>
<p>Implementation has proved harder than adoption. With harmonized standards and guidance running behind schedule, the Commission proposed in November 2025 a "Digital Omnibus" to postpone high-risk obligations, and EU institutions agreed in 2026 to move them to December 2027 for stand-alone systems and August 2028 for AI embedded in regulated products. Supporters of the delay argue that businesses cannot comply with requirements whose technical details do not yet exist; critics fear that each postponement erodes the law's credibility.</p>`,
      vocab: [["comprehensive", "abrangente"], ["legal framework", "marco legal"], ["drafter", "redator (de uma lei)"], ["enforceable", "exigível, aplicável"], ["obsolete", "obsoleto"], ["to calibrate", "calibrar, ajustar"], ["fundamental rights", "direitos fundamentais"], ["apex", "topo, ápice"], ["untargeted scraping", "raspagem indiscriminada (de dados)"], ["annex", "anexo"], ["law enforcement", "aplicação da lei, forças policiais"], ["data governance", "governança de dados"], ["technical documentation", "documentação técnica"], ["human oversight", "supervisão humana"], ["to place on the market", "colocar no mercado"], ["synthetic content", "conteúdo sintético (gerado por IA)"], ["systemic risk", "risco sistêmico"], ["harmonized standard", "norma harmonizada"], ["behind schedule", "atrasado"], ["to erode", "corroer, minar"]],
      task: {
        pt: `<p>Escreva de 150 a 200 palavras em inglês, em dois parágrafos.</p><ol><li>Como num resumo para um cliente, explique a lógica da regulação por risco e diga em que categoria cairia um sistema de IA que analisa currículos para uma empresa.</li><li>Dê a sua opinião: o adiamento das obrigações de alto risco foi uma decisão sensata ou um sinal de fraqueza da lei?</li></ol>`,
        en: `<p>Write 150 to 200 words in English, in two paragraphs.</p><ol><li>As in a summary for a client, explain the logic of risk-based regulation and say which category an AI system that screens CVs for a company would fall into.</li><li>Give your opinion: was postponing the high-risk obligations a sensible decision or a sign of the law's weakness?</li></ol>` },
      ex: [
        [
          ["The drafters' dilemma was that rules could be either ___.", ["too specific to last or too vague to guide", "too cheap or too expensive", "too European or too American"], "Específicas demais envelhecem; gerais demais não orientam.", "Specific rules go obsolete; general rules are too vague."],
          ["The AI Act regulates ___.", ["uses rather than techniques", "techniques rather than uses", "only chatbots"], "Usos, não técnicas.", "Uses rather than techniques."],
          ["According to the text, most of the compliance work comes from ___.", ["high-risk systems", "prohibited practices", "minimal-risk applications"], "A categoria de alto risco gera a maior parte do trabalho.", "The high-risk category generates most of the work."],
          ["The regime for general-purpose models was added because ___.", ["ChatGPT appeared during the negotiations", "the GDPR required it", "the original text was rejected"], "O ChatGPT surgiu durante as negociações.", "ChatGPT emerged during the negotiations."],
          ["Critics of the delay are concerned that ___.", ["the law will lose credibility", "companies will leave Europe", "standards will be too strict"], "Cada adiamento corrói a credibilidade da lei.", "Each postponement erodes the law's credibility."]
        ],
        { lines: [
            "Rules specific enough to be enforceable may quickly become obsolete, [[1]] general rules may be too vague.",
            "The drafters chose to regulate uses [[2]] than techniques.",
            "[[3]] its apex sit prohibited practices.",
            "Below them lies the category that generates most [[4]] the compliance work.",
            "Providers must register their systems before placing them [[5]] the market.",
            "Most applications face no new obligations [[6]] all.",
            "Implementation has proved harder [[7]] adoption.",
            "Standards were running [[8]] schedule."
          ],
          answers: { 1: ["while", "whereas"], 2: "rather", 3: "At", 4: "of", 5: "on", 6: "at", 7: "than", 8: "behind" },
          why: {
            1: ["Contraste — while, whereas.", "Contrast — while, whereas."],
            2: ["Rather than — em vez de.", "Rather than."],
            3: ["At its apex — no topo.", "At its apex."],
            4: ["Most of + substantivo.", "Most of + noun."],
            5: ["Place on the market — colocar no mercado.", "Place on the market."],
            6: ["No… at all — nenhum.", "No… at all."],
            7: ["Comparativo + than.", "Comparative + than."],
            8: ["Behind schedule — atrasado.", "Behind schedule."]
          } },
        { lines: [
            "The AI Act is the first [[1]] legal framework for AI.",
            "Very specific rules risk becoming [[2]] quickly.",
            "The law bans [[3]] techniques that exploit vulnerabilities.",
            "Providers must draw up technical [[4]].",
            "The Commission proposed the [[5]] of high-risk obligations.",
            "Critics say delays damage the law's [[6]]."
          ],
          hint: { 1: "COMPREHEND", 2: "OBSOLESCENCE", 3: "MANIPULATE", 4: "DOCUMENT", 5: "POSTPONE", 6: "CREDIBLE" },
          answers: { 1: "comprehensive", 2: "obsolete", 3: "manipulative", 4: "documentation", 5: "postponement", 6: "credibility" },
          why: {
            1: ["Adjetivo de comprehend: -SIVE — comprehensive.", "Adjective from comprehend: -SIVE — comprehensive."],
            2: ["Adjetivo de obsolescence — obsolete.", "Adjective from obsolescence — obsolete."],
            3: ["Adjetivo de manipulate: -IVE — manipulative.", "Adjective from manipulate: -IVE — manipulative."],
            4: ["Substantivo de document: -ATION — documentation.", "Noun from document: -ATION — documentation."],
            5: ["Substantivo de postpone: -MENT — postponement.", "Noun from postpone: -MENT — postponement."],
            6: ["Substantivo de credible: -IBILITY — credibility.", "Noun from credible: -IBILITY — credibility."]
          } },
        { lines: [
            ["The drafters regulated uses, not techniques.", "RATHER", "The drafters regulated uses [[1]] techniques."],
            ["Social scoring has been prohibited since February 2025.", "BANNED", "Social scoring [[2]] February 2025."],
            ["Most applications do not face any new obligations.", "AT", "Most applications face no new obligations [[3]]."],
            ["Adopting the law was easier than implementing it.", "PROVED", "Implementing the law [[4]] than adopting it."],
            ["The standards were not ready on time.", "SCHEDULE", "The standards were running [[5]]."]
          ],
          answers: {
            1: ["rather than"],
            2: ["has been banned since"],
            3: ["at all"],
            4: ["has proved harder", "proved harder", "has proved more difficult", "proved more difficult", "has proved to be harder", "proved to be harder"],
            5: ["behind schedule"]
          },
          why: {
            1: ["Rather than — em vez de.", "Rather than."],
            2: ["Present perfect passivo + since.", "Present perfect passive + since."],
            3: ["No… at all — nenhum.", "No… at all."],
            4: ["Prove + adjetivo comparativo — revelar-se.", "Prove + comparative adjective — turn out to be."],
            5: ["Behind schedule — atrasado.", "Behind schedule."]
          } }
      ]
    },
    C1: {
      text: `
<h2>The AI Act and the limits of anticipatory regulation</h2>
<p>Regulators confronting a general-purpose technology rarely get to legislate before its effects are understood. The European Union's Artificial Intelligence Act — Regulation (EU) 2024/1689, in force since 1 August 2024 — is an unusually ambitious attempt to do precisely that. Rather than prescribing how AI should be built, it attaches obligations to the contexts in which systems are deployed, on the premise that the same model may be innocuous in a recommendation engine and hazardous in a recruitment tool. The approach borrows heavily from EU product safety law, with its conformity assessments, CE marking and market surveillance, grafted onto a fundamental-rights rationale more familiar from data protection.</p>
<p>The architecture is tiered. A short list of practices deemed incompatible with Union values — including social scoring, the exploitation of vulnerabilities, untargeted scraping of facial images and, subject to narrow exceptions, real-time remote biometric identification in public spaces for law enforcement — has been prohibited since February 2025. High-risk systems, identified either because they serve as safety components of regulated products or because they fall within the use cases enumerated in Annex III, attract the bulk of the obligations: risk management throughout the life cycle, data governance aimed at mitigating bias, logging, transparency towards deployers, human oversight and standards of accuracy and robustness. Transparency duties attach to chatbots and synthetic media, while the residual category of minimal-risk systems is left essentially untouched. Penalties for prohibited practices reach €35 million or 7% of worldwide turnover.</p>
<p>The emergence of large generative models in late 2022, midway through the legislative process, exposed the limits of a use-based logic: a foundation model has no single intended purpose. Legislators responded with a bespoke regime for general-purpose AI models, applicable since August 2025, combining documentation and copyright-related duties for all providers with evaluation, incident-reporting and cybersecurity requirements for models presenting "systemic risk," presumed above a threshold of training compute.</p>
<p>That the high-risk provisions were deferred before taking effect — under the 2026 Digital Omnibus, to December 2027 for Annex III systems and August 2028 for embedded systems — has fueled two competing narratives. One holds that the delay is the sensible correction of an overambitious timetable, given that the harmonized standards on which compliance depends were not ready. The other sees it as evidence that the EU is retreating under competitive pressure, weakening the very "Brussels effect" the Act was expected to produce. Brazil, where the Senate approved its own risk-based AI bill in December 2024, illustrates both the model's appeal and the open question of whether it can be implemented as written.</p>`,
      vocab: [["anticipatory regulation", "regulação antecipatória"], ["to prescribe", "prescrever, determinar"], ["to deploy", "implantar, colocar em uso"], ["innocuous", "inofensivo"], ["hazardous", "perigoso"], ["conformity assessment", "avaliação de conformidade"], ["market surveillance", "fiscalização do mercado"], ["to graft onto", "enxertar em"], ["rationale", "fundamento, lógica"], ["tiered", "em camadas"], ["to enumerate", "enumerar"], ["the bulk of", "a maior parte de"], ["to mitigate bias", "mitigar vieses"], ["logging", "registro de eventos (logs)"], ["deployer", "responsável pela implantação (usuário profissional)"], ["robustness", "robustez"], ["residual", "residual"], ["bespoke", "sob medida"], ["training compute", "capacidade de computação usada no treinamento"], ["to defer", "adiar"], ["to retreat", "recuar"]],
      task: {
        pt: `<p>Escreva um ensaio curto, de 250 a 300 palavras, em inglês. Pergunta: é possível regular uma tecnologia que muda tão rápido quanto a IA, ou leis como o AI Act estarão sempre atrasadas?</p><p>Apresente os dois lados, use exemplos do texto, considere ao menos um contra-argumento e conclua com uma posição clara. Use registro formal.</p>`,
        en: `<p>Write a short essay of 250 to 300 words in English. Question: is it possible to regulate a technology that changes as fast as AI, or will laws like the AI Act always be behind?</p><p>Present both sides, use examples from the text, address at least one counterargument and end with a clear position. Use a formal register.</p>` },
      about: "on whether a technology that changes as fast as AI can be effectively regulated",
      ex: [
        [
          ["The first paragraph presents the AI Act as unusual because it ___.", ["tries to regulate before the effects are understood", "was written by companies", "only applies to governments"], "Tenta legislar antes de os efeitos serem compreendidos.", "It tries to legislate before effects are understood."],
          ["The example of the recommendation engine and the recruitment tool shows that ___.", ["the same model can carry different risks in different contexts", "recruitment tools are always banned", "recommendation engines are high risk"], "O mesmo modelo pode ser inofensivo ou perigoso, conforme o uso.", "The same model can be harmless or hazardous depending on use."],
          ["The Act combines product safety law with ___.", ["a fundamental-rights rationale", "criminal law", "tax law"], "Enxerta uma lógica de direitos fundamentais.", "It grafts on a fundamental-rights rationale."],
          ["Generative models challenged the Act's logic because ___.", ["they have no single intended purpose", "they are always prohibited", "they are too small"], "Um modelo de base não tem uma finalidade única.", "A foundation model has no single intended purpose."],
          ["\"Systemic risk\" is presumed when a model ___.", ["exceeds a threshold of training compute", "is used by governments", "produces deepfakes"], "Acima de um limite de computação de treinamento.", "Above a threshold of training compute."],
          ["The final paragraph presents the 2026 delay as ___.", ["open to two opposing interpretations", "clearly a mistake", "clearly a success"], "Duas narrativas concorrentes.", "Two competing narratives."]
        ],
        { lines: [
            "Regulators rarely get to legislate before a technology's effects [[1]] understood.",
            "The Act attaches obligations to the contexts [[2]] which systems are deployed.",
            "The approach borrows heavily [[3]] EU product safety law.",
            "Real-time biometric identification is prohibited, subject [[4]] narrow exceptions.",
            "High-risk systems attract the bulk [[5]] the obligations.",
            "Large generative models emerged midway [[6]] the legislative process.",
            "[[7]] the high-risk provisions were deferred has fueled two narratives.",
            "Critics see the delay as evidence that the EU is retreating [[8]] competitive pressure."
          ],
          answers: { 1: "are", 2: "in", 3: "from", 4: "to", 5: "of", 6: "through", 7: "That", 8: "under" },
          why: {
            1: ["Voz passiva no presente — are understood.", "Present passive — are understood."],
            2: ["The contexts in which — os contextos em que.", "The contexts in which."],
            3: ["Borrow from — tomar emprestado de.", "Borrow from."],
            4: ["Subject to — sujeito a.", "Subject to."],
            5: ["The bulk of — a maior parte de.", "The bulk of."],
            6: ["Midway through — no meio de.", "Midway through."],
            7: ["Oração com that como sujeito — o fato de que.", "A that-clause as subject — the fact that."],
            8: ["Under pressure — sob pressão.", "Under pressure."]
          } },
        { lines: [
            "The same model may be [[1]] in one context and dangerous in another.",
            "Certain practices are deemed [[2]] with Union values.",
            "Data governance should help reduce [[3]] in outcomes.",
            "Providers must guarantee the accuracy and [[4]] of their systems.",
            "The timetable was arguably [[5]].",
            "The delay could mean the EU is losing its [[6]] edge."
          ],
          hint: { 1: "HARM", 2: "COMPATIBLE", 3: "BIAS", 4: "ROBUST", 5: "AMBITION", 6: "COMPETE" },
          answers: { 1: "harmless", 2: "incompatible", 3: ["biases", "bias"], 4: "robustness", 5: "overambitious", 6: "competitive" },
          why: {
            1: ["Harm + -less — harmless.", "Harm + -less — harmless."],
            2: ["Prefixo in- — incompatible.", "Prefix in- — incompatible."],
            3: ["Substantivo, no plural — biases.", "Noun, plural — biases."],
            4: ["Substantivo de robust: -NESS — robustness.", "Noun from robust: -NESS — robustness."],
            5: ["Over- + ambitious — overambitious.", "Over- + ambitious — overambitious."],
            6: ["Adjetivo de compete: -ITIVE — competitive.", "Adjective from compete: -ITIVE — competitive."]
          } },
        { lines: [
            ["The Act does not say how AI should be built.", "PRESCRIBING", "The Act refrains [[1]] AI should be built."],
            ["Most of the obligations fall on high-risk systems.", "BULK", "High-risk systems [[2]] the obligations."],
            ["A foundation model does not have one single intended purpose.", "NO", "A foundation model [[3]] intended purpose."],
            ["Legislators created a regime designed specifically for general-purpose models.", "BESPOKE", "Legislators created [[4]] for general-purpose models."],
            ["The high-risk rules were postponed before they took effect.", "DEFERRED", "The high-risk rules [[5]] taking effect."]
          ],
          answers: {
            1: ["from prescribing how"],
            2: ["attract the bulk of", "bear the bulk of", "carry the bulk of"],
            3: ["has no single"],
            4: ["a bespoke regime", "a bespoke legal regime"],
            5: ["were deferred before"]
          },
          why: {
            1: ["Refrain from + -ing — abster-se de.", "Refrain from + -ing."],
            2: ["The bulk of — a maior parte de.", "The bulk of."],
            3: ["Have no + substantivo.", "Have no + noun."],
            4: ["Bespoke — sob medida.", "Bespoke — tailor-made."],
            5: ["Defer before + -ing.", "Defer before + -ing."]
          } }
      ]
    }
  }
};
