export default {
  set: "gdpr-lgpd", area: "advocacia", icon: "🔒", order: 641, year: 2018,
  title: "Your Data, Your Rules",
  sub: { pt: "O GDPR europeu (2018) e a LGPD brasileira (2020)", en: "Europe's GDPR (2018) and Brazil's LGPD (2020)" },
  sum: { pt: "Em maio de 2018, o Regulamento Geral sobre a Proteção de Dados (GDPR) passou a valer na União Europeia e mudou a forma como empresas do mundo todo tratam dados pessoais. O Brasil seguiu o modelo com a LGPD, em vigor desde 2020. O texto explica os princípios das duas leis, os direitos dos titulares, as multas e o que mudou na prática para empresas e advogados.", en: "In May 2018, the General Data Protection Regulation (GDPR) came into force in the European Union and changed the way companies all over the world handle personal data. Brazil followed the model with the LGPD, in force since 2020. The text explains the principles of both laws, the rights of data subjects, the fines and what changed in practice for companies and lawyers." },
  tags: ["law", "direito", "GDPR", "LGPD", "data protection", "proteção de dados", "privacy", "privacidade", "personal data", "dados pessoais", "ANPD", "consent", "consentimento", "compliance"],
  pro: "lawyer",
  about: "about the GDPR and Brazil's LGPD",
  vocabCheck: "Check my legal vocabulary: tell me if any term would sound wrong or unusual to an English-speaking lawyer who works with data protection, and suggest the standard term.",
  styleCheck: "Comment on register and style: point out phrases that sound unnatural, too informal or translated from Portuguese, and suggest how a legal memo or law journal article would phrase them.",
  sources: [
    ["EUR-Lex — Regulation (EU) 2016/679 (General Data Protection Regulation)", "https://eur-lex.europa.eu/eli/reg/2016/679/oj"],
    ["Planalto — Lei nº 13.709, de 14 de agosto de 2018 (LGPD)", "https://www.planalto.gov.br/ccivil_03/_ato2015-2018/2018/lei/l13709.htm"],
    ["Autoridade Nacional de Proteção de Dados (ANPD)", "https://www.gov.br/anpd/pt-br"],
    ["EDPB — 1.2 billion euro fine for Facebook as a result of EDPB binding decision (2023)", "https://www.edpb.europa.eu/news/news/2023/12-billion-euro-fine-facebook-result-edpb-binding-decision_en"],
  ],
  levels: {
    A2: {
      text: `
<h2>Who has your data?</h2>
<p>Every day, you give your data to companies. When you buy something online, use an app or enter a building, someone writes down your name, your email, your phone number or your location. This information is called <b>personal data</b>.</p>
<p>In the past, many companies collected data and used it as they wanted. On 25 May 2018, a new law started in the European Union: the General Data Protection Regulation, or GDPR. It says that companies must have a good reason to use your data. They must tell you what they do with it, and they must protect it.</p>
<p>The GDPR also gives people rights. You can ask a company to show you your data. You can ask it to correct wrong information. In some cases, you can ask it to delete your data.</p>
<p>The law is strict. A company that breaks it can pay a very big fine. In 2023, Meta, the company that owns Facebook, received a fine of 1.2 billion euros.</p>
<p>Brazil has a similar law, the LGPD (Lei Geral de Proteção de Dados). It started in September 2020. Because of these laws, today you see more messages that ask "Do you accept cookies?" when you visit a website.</p>`,
      vocab: [["personal data", "dados pessoais"], ["to collect", "coletar"], ["law", "lei"], ["reason", "motivo"], ["to protect", "proteger"], ["right", "direito"], ["to correct", "corrigir"], ["to delete", "apagar, excluir"], ["strict", "rígido, rigoroso"], ["to break a law", "violar uma lei"], ["fine", "multa"], ["similar", "parecido"], ["website", "site"]],
      task: {
        pt: `<p>Escreva de 3 a 5 frases em inglês sobre o texto. Responda: o que é o GDPR? Que direitos ele dá às pessoas? Você costuma aceitar os cookies dos sites?</p><p>Use <i>must</i> e <i>can</i>: <i>Companies must…, People can…</i></p>`,
        en: `<p>Write 3 to 5 sentences in English about the text. Answer: what is the GDPR? What rights does it give people? Do you usually accept cookies on websites?</p><p>Use <i>must</i> and <i>can</i>: <i>Companies must…, People can…</i></p>` },
      ex: [
        [
          ["Your name, email and location are examples of ___.", ["personal data", "fines", "cookies"], "São dados pessoais.", "They are personal data."],
          ["The GDPR started in the European Union in ___.", ["2018", "2020", "2023"], "Em 25 de maio de 2018.", "On 25 May 2018."],
          ["Under the GDPR, companies must ___.", ["protect your data", "sell your data", "delete all data every year"], "As empresas precisam proteger os dados.", "Companies must protect the data."],
          ["In 2023, Meta received a fine of ___.", ["1.2 billion euros", "1.2 million euros", "12 euros"], "Uma multa de 1,2 bilhão de euros.", "A fine of 1.2 billion euros."],
          ["The Brazilian law is called the ___.", ["LGPD", "GDPR", "ANPD"], "A lei brasileira é a LGPD.", "The Brazilian law is the LGPD."]
        ],
        [
          ["Money that you pay because you broke a rule is a ___.", ["fine", "right", "reason"], "Fine — multa.", "Fine — money you pay as a punishment."],
          ["To remove information completely is to ___ it.", ["delete", "collect", "protect"], "Delete — apagar.", "Delete — remove completely."],
          ["A law that is very hard and serious is ___.", ["strict", "similar", "online"], "Strict — rigoroso.", "Strict — very firm."],
          ["To change wrong information into right information is to ___ it.", ["correct", "break", "accept"], "Correct — corrigir.", "Correct — make right."],
          ["Two things that are almost the same are ___.", ["similar", "strict", "personal"], "Similar — parecido.", "Similar — almost the same."]
        ],
        { lines: [
            "Companies [[1]] a lot of personal data every day.",
            "In 2018, the European Union started a new [[2]] called the GDPR.",
            "It says companies must [[3]] people's data and explain how they use it.",
            "People have the [[4]] to see, correct and sometimes [[5]] their data.",
            "Companies that break the law can pay a big [[6]]. Brazil has a similar law, the LGPD."
          ],
          bank: ["collect", "law", "protect", "right", "delete", "fine", "sell", "movie", "price"],
          answers: { 1: "collect", 2: "law", 3: "protect", 4: "right", 5: "delete", 6: "fine" },
          why: {
            1: ["Collect data — coletar dados.", "Collect data."],
            2: ["O GDPR é uma lei (law).", "The GDPR is a law."],
            3: ["Protect — proteger.", "Protect."],
            4: ["Have the right to — ter o direito de.", "Have the right to."],
            5: ["Delete — apagar.", "Delete."],
            6: ["Pay a fine — pagar uma multa.", "Pay a fine."]
          } },
        { id: "must-can", title: "Must, Mustn't or Can?",
          ipt: "Escolha a forma certa: must (obrigação), mustn't (proibição) ou can (permissão ou possibilidade).",
          ien: "Choose the correct form: must (obligation), mustn't (prohibition) or can (permission or possibility).",
          lines: [
            "Under the GDPR, companies [[1]] explain what they do with your data.",
            "A company [[2]] use your data without a good reason.",
            "You [[3]] ask a company to show you your data.",
            "Companies [[4]] keep your data safe.",
            "In some cases, you [[5]] ask a company to delete your data."
          ],
          opts: { 1: ["must", "mustn't", "can't"], 2: ["mustn't", "must", "can"], 3: ["can", "mustn't", "must not"], 4: ["must", "mustn't", "can't"], 5: ["can", "mustn't", "doesn't"] },
          answers: { 1: "must", 2: "mustn't", 3: "can", 4: "must", 5: "can" },
          why: {
            1: ["Obrigação — must.", "Obligation — must."],
            2: ["Proibição — mustn't.", "Prohibition — mustn't."],
            3: ["Direito, permissão — can.", "A right, permission — can."],
            4: ["Obrigação — must.", "Obligation — must."],
            5: ["Possibilidade — can.", "Possibility — can."]
          } }
      ]
    },
    B1: {
      text: `
<h2>Why so many cookie banners?</h2>
<p>Since 2018, almost every website has asked visitors to accept or refuse cookies. These banners are one visible result of the General Data Protection Regulation (GDPR), the European Union law that came into force on 25 May 2018 and changed how organizations around the world deal with personal data.</p>
<p>The GDPR is based on a simple idea: personal data belongs, in a sense, to the person it describes. Companies may only process it if they have a legal basis, such as the person's consent, a contract or a legal obligation. They must collect only the data they need, use it only for the purpose they announced and keep it secure. If there is a data breach, they usually have to inform the authorities within 72 hours.</p>
<p>People, called "data subjects," also received rights. They can access their data, correct it, take it to another service and, in some situations, ask for it to be erased — the so-called "right to be forgotten."</p>
<p>One reason the GDPR became famous outside Europe is that it applies to any company that offers services to people in the EU, wherever the company is located. The fines are also high: up to 20 million euros or 4% of a company's global annual turnover, whichever is greater. In 2023, Meta was fined a record 1.2 billion euros for transferring European users' data to the United States.</p>
<p>Brazil adopted a law with a very similar structure, the LGPD, which came into force in September 2020. It created a national authority, the ANPD, to supervise companies and apply sanctions.</p>`,
      vocab: [["to come into force", "entrar em vigor"], ["to process data", "tratar dados"], ["legal basis", "base legal"], ["consent", "consentimento"], ["purpose", "finalidade"], ["secure", "seguro, protegido"], ["data breach", "vazamento de dados"], ["data subject", "titular dos dados"], ["to access", "acessar"], ["to erase", "apagar"], ["right to be forgotten", "direito ao esquecimento"], ["to apply to", "aplicar-se a"], ["annual turnover", "faturamento anual"], ["whichever is greater", "o que for maior"], ["to supervise", "fiscalizar"], ["sanction", "sanção"]],
      task: {
        pt: `<p>Escreva um parágrafo de 80 a 120 palavras em inglês. Explique, com as suas palavras, dois princípios do GDPR ou da LGPD e um direito dos titulares. Depois, dê a sua opinião: os avisos de cookies protegem de verdade as pessoas, ou a maioria só clica em "aceitar"?</p><p>Dica: use conectores como <i>because, however, for example, in my opinion</i>.</p>`,
        en: `<p>Write a paragraph of 80 to 120 words in English. Explain, in your own words, two principles of the GDPR or the LGPD and one right of data subjects. Then give your opinion: do cookie banners really protect people, or do most people just click "accept"?</p><p>Tip: use linking words such as <i>because, however, for example, in my opinion</i>.</p>` },
      ex: [
        [
          ["Cookie banners are mentioned as ___ of the GDPR.", ["a visible result", "the main purpose", "a criticism"], "Um resultado visível da lei.", "A visible result of the law."],
          ["Companies may process personal data only if they have ___.", ["a legal basis", "a website", "an office in Europe"], "Precisam de uma base legal.", "They need a legal basis."],
          ["After a data breach, companies usually have to inform the authorities within ___.", ["72 hours", "7 days", "one month"], "Em até 72 horas.", "Within 72 hours."],
          ["The GDPR applies to a Brazilian company if it ___.", ["offers services to people in the EU", "has more than 100 employees", "uses cookies"], "Vale para quem oferece serviços a pessoas na UE.", "It applies to anyone offering services to people in the EU."],
          ["The ANPD was created to ___.", ["supervise companies and apply sanctions", "write the GDPR", "sell data"], "A ANPD fiscaliza e aplica sanções.", "The ANPD supervises and applies sanctions."]
        ],
        { title: "Legal Vocabulary in Context",
          lines: [
            "The GDPR came into [[1]] on 25 May 2018.",
            "A company needs a legal [[2]], such as consent or a contract, to process data.",
            "Data must be used only for the [[3]] the company announced.",
            "If hackers steal customer data, there is a data [[4]].",
            "In some situations, people can ask for their data to be [[5]].",
            "The fine can reach 4% of a company's global annual [[6]]."
          ],
          bank: ["force", "basis", "purpose", "breach", "erased", "turnover", "power", "profit", "price"],
          answers: { 1: "force", 2: "basis", 3: "purpose", 4: "breach", 5: "erased", 6: "turnover" },
          why: {
            1: ["Come into force — entrar em vigor.", "Come into force — start to apply."],
            2: ["Legal basis — base legal.", "Legal basis."],
            3: ["Purpose — finalidade.", "Purpose — the reason for using data."],
            4: ["Data breach — vazamento de dados.", "Data breach."],
            5: ["Be erased — ser apagado.", "Be erased — be deleted."],
            6: ["Annual turnover — faturamento anual.", "Annual turnover — total sales in a year."]
          } },
        { lines: [
            "The GDPR changed how organizations deal with [[1]] data.",
            "Companies need the person's [[2]] in some cases.",
            "They must keep the data [[3]].",
            "The law gives important rights to [[4]].",
            "The fines can be very [[5]] for big companies.",
            "The ANPD is responsible for the [[6]] of companies in Brazil."
          ],
          hint: { 1: "PERSON", 2: "CONSENTING", 3: "SECURITY", 4: "CONSUME", 5: "EXPENSE", 6: "SUPERVISE" },
          answers: { 1: "personal", 2: "consent", 3: "secure", 4: ["consumers", "consumer"], 5: "expensive", 6: "supervision" },
          why: {
            1: ["Adjetivo de person — personal.", "Adjective from person — personal."],
            2: ["Substantivo — consent.", "Noun — consent."],
            3: ["Adjetivo de security — secure.", "Adjective from security — secure."],
            4: ["Substantivo de pessoa, no plural — consumers.", "Noun for people, plural — consumers."],
            5: ["Adjetivo de expense — expensive.", "Adjective from expense — expensive."],
            6: ["Substantivo de supervise: -ION — supervision.", "Noun from supervise: -ION — supervision."]
          } },
        [
          ["The idea that personal data \"belongs\" to the person suggests that ___.", ["people should have control over it", "companies own it after they collect it", "data cannot be used at all"], "A pessoa deve ter controle sobre os seus dados.", "People should have control over their data."],
          ["The rule \"whichever is greater\" means that, for a giant company, the fine ___.", ["can be much more than 20 million euros", "is always 20 million euros", "is always small"], "4% do faturamento pode superar 20 milhões.", "4% of turnover can exceed 20 million."],
          ["The GDPR became famous outside Europe mainly because ___.", ["foreign companies also have to follow it", "it is very short", "it bans cookies"], "Empresas de fora também precisam cumprir.", "Foreign companies must also comply."],
          ["The text suggests that the LGPD was ___.", ["inspired by the GDPR", "older than the GDPR", "rejected by Brazil"], "Estrutura muito parecida com a do GDPR.", "A very similar structure to the GDPR."]
        ]
      ]
    },
    B2: {
      text: `
<h2>The law that went global</h2>
<p>Few pieces of legislation have shaped corporate behavior worldwide as quickly as the European Union's General Data Protection Regulation. Adopted in 2016 and applicable since 25 May 2018, the GDPR replaced a patchwork of national rules with a single regulation and, crucially, extended its reach far beyond Europe's borders: it applies to any organization that offers goods or services to people in the EU or monitors their behavior, regardless of where that organization is established.</p>
<p>At the heart of the regulation lie a few principles. Personal data must be processed lawfully, fairly and transparently; collected for specified purposes; limited to what is necessary; kept accurate and stored no longer than needed; and protected against unauthorized access. Every processing operation requires one of six legal bases — consent being only one of them, alongside contract, legal obligation, vital interests, public interest and the controller's "legitimate interests." Organizations must also be able to demonstrate compliance, a principle known as accountability.</p>
<p>Data subjects gained enforceable rights: access, rectification, erasure, portability and objection, among others. Enforcement, meanwhile, was given teeth. Fines can reach €20 million or 4% of worldwide annual turnover, whichever is higher. The largest so far, €1.2 billion, was imposed on Meta in 2023 over transfers of Facebook users' data to the United States.</p>
<p>The GDPR's influence is perhaps clearest in the laws it inspired. Brazil's Lei Geral de Proteção de Dados (Law 13,709/2018), in force since September 2020, mirrors its structure closely: ten legal bases instead of six, a data protection officer (the <i>encarregado</i>), breach notification duties and a national authority, the ANPD, empowered since 2021 to impose sanctions of up to 2% of a company's revenue in Brazil, capped at R$50 million per violation. For lawyers on both sides of the Atlantic, data protection has turned from a niche specialty into a routine part of advising almost any client.</p>`,
      vocab: [["legislation", "legislação"], ["applicable", "aplicável"], ["patchwork", "colcha de retalhos, conjunto desconexo"], ["reach", "alcance"], ["regardless of", "independentemente de"], ["lawfully", "licitamente"], ["accurate", "exato, correto"], ["unauthorized access", "acesso não autorizado"], ["controller", "controlador (de dados)"], ["legitimate interest", "legítimo interesse"], ["compliance", "conformidade"], ["accountability", "responsabilização e prestação de contas"], ["enforceable", "exigível"], ["rectification", "retificação"], ["portability", "portabilidade"], ["to give teeth to", "dar força a"], ["to mirror", "espelhar"], ["data protection officer", "encarregado de dados (DPO)"], ["capped at", "limitado a"], ["niche specialty", "especialidade de nicho"]],
      task: {
        pt: `<p>Escreva de 150 a 200 palavras em inglês, em dois parágrafos.</p><ol><li>Como num parecer curto, explique a um cliente brasileiro, que vende pela internet para clientes na Europa, por que o GDPR pode se aplicar a ele.</li><li>Recomende duas medidas práticas para ele começar a se adequar, justificando cada uma.</li></ol>`,
        en: `<p>Write 150 to 200 words in English, in two paragraphs.</p><ol><li>As in a short legal opinion, explain to a Brazilian client who sells online to customers in Europe why the GDPR may apply to them.</li><li>Recommend two practical steps they should take to start complying, and justify each one.</li></ol>` },
      ex: [
        [
          ["According to the first paragraph, the GDPR's reach is unusual because ___.", ["it applies to organizations outside the EU", "it only applies to EU governments", "it replaced the LGPD"], "Vale para organizações estabelecidas em qualquer lugar.", "It applies wherever an organization is established."],
          ["The text presents consent as ___.", ["one of six legal bases", "the only legal basis", "unnecessary under the GDPR"], "O consentimento é apenas uma das seis bases.", "Consent is only one of six bases."],
          ["\"Accountability\" means that organizations must ___.", ["be able to prove they comply", "pay a fixed annual fee", "ask for consent every year"], "Precisam conseguir demonstrar a conformidade.", "They must be able to demonstrate compliance."],
          ["The expression \"given teeth\" suggests that enforcement became ___.", ["powerful", "symbolic", "slower"], "Dar dentes à fiscalização é dar-lhe força.", "Giving teeth means giving real power."],
          ["Compared with the GDPR, the LGPD has ___.", ["more legal bases", "no national authority", "no fines"], "Dez bases legais, contra seis.", "Ten legal bases instead of six."]
        ],
        { lines: [
            "The GDPR has been applicable [[1]] 25 May 2018.",
            "It applies to organizations [[2]] of where they are established.",
            "[[3]] the heart of the regulation lie a few principles.",
            "Data should be stored no longer [[4]] needed.",
            "Consent is one legal basis, alongside contract, legal obligation and [[5]] others.",
            "The largest fine so [[6]] was imposed on Meta.",
            "Brazil's law mirrors the GDPR's structure very [[7]].",
            "Data protection has turned [[8]] a niche specialty into a routine part of legal practice."
          ],
          answers: { 1: "since", 2: "regardless", 3: "At", 4: "than", 5: ["several", "three", "some"], 6: "far", 7: "closely", 8: "from" },
          why: {
            1: ["Present perfect + since + data.", "Present perfect + since + date."],
            2: ["Regardless of — independentemente de.", "Regardless of."],
            3: ["At the heart of — no centro de.", "At the heart of."],
            4: ["No longer than — não mais do que.", "No longer than."],
            5: ["Quantificador — several (vários).", "Quantifier — several."],
            6: ["So far — até agora.", "So far — until now."],
            7: ["Mirror closely — espelhar de perto.", "Mirror closely."],
            8: ["Turn from X into Y — passar de X a Y.", "Turn from X into Y."]
          } },
        { lines: [
            "The GDPR replaced a patchwork of national rules with a single [[1]].",
            "Data must be processed [[2]], fairly and transparently.",
            "Organizations must protect data against [[3]] access.",
            "People can ask for the [[4]] of incorrect data.",
            "Fines made [[5]] of the law much more effective.",
            "The ANPD is [[6]] to impose sanctions."
          ],
          hint: { 1: "REGULATE", 2: "LAW", 3: "AUTHORIZE", 4: "RECTIFY", 5: "ENFORCE", 6: "POWER" },
          answers: { 1: "regulation", 2: "lawfully", 3: "unauthorized", 4: "rectification", 5: "enforcement", 6: "empowered" },
          why: {
            1: ["Substantivo de regulate: -ION — regulation.", "Noun from regulate: -ION — regulation."],
            2: ["Law + -ful + -ly — lawfully.", "Law + -ful + -ly — lawfully."],
            3: ["Prefixo un- + particípio — unauthorized.", "Prefix un- + participle — unauthorized."],
            4: ["Substantivo de rectify: -ICATION — rectification.", "Noun from rectify: -ICATION — rectification."],
            5: ["Substantivo de enforce: -MENT — enforcement.", "Noun from enforce: -MENT — enforcement."],
            6: ["Prefixo em- + power, no particípio — empowered.", "Prefix em- + power, as a participle — empowered."]
          } },
        { lines: [
            ["The GDPR applies to an organization wherever it is established.", "REGARDLESS", "The GDPR applies to an organization [[1]] it is established."],
            ["Consent is not the only legal basis.", "ONE", "Consent is only [[2]] legal bases."],
            ["Organizations must be able to prove that they comply.", "DEMONSTRATE", "Organizations must be able [[3]] compliance."],
            ["Brazil's law closely follows the structure of the GDPR.", "MIRRORS", "Brazil's law [[4]] of the GDPR closely."],
            ["Data protection used to be a niche specialty.", "TURNED", "Data protection [[5]] niche specialty into a routine part of legal work."]
          ],
          answers: {
            1: ["regardless of where"],
            2: ["one of six", "one of the six", "one of several"],
            3: ["to demonstrate"],
            4: ["mirrors the structure"],
            5: ["has turned from a", "turned from a"]
          },
          why: {
            1: ["Regardless of where — independentemente de onde.", "Regardless of where."],
            2: ["One of + plural — um dos.", "One of + plural."],
            3: ["Be able to + verbo — ser capaz de.", "Be able to + verb."],
            4: ["Mirror the structure — espelhar a estrutura.", "Mirror the structure."],
            5: ["Turn from X into Y.", "Turn from X into Y."]
          } }
      ]
    },
    C1: {
      text: `
<h2>Exporting a regulatory model: the GDPR, the LGPD and the "Brussels effect"</h2>
<p>When the General Data Protection Regulation became applicable on 25 May 2018, its most striking feature was not its substantive principles — most of which had existed in the 1995 Data Protection Directive — but its ambition. By extending its territorial scope to any controller or processor that targets or monitors individuals in the Union, wherever established, and by backing its rules with fines of up to 4% of global annual turnover, the EU turned data protection from a compliance afterthought into a board-level risk. Scholars have described the phenomenon as the "Brussels effect": the capacity of EU regulation to become a de facto global standard because multinational firms find it cheaper to apply one regime everywhere than to fragment their operations.</p>
<p>The regulation's architecture rests on a handful of interlocking ideas. Processing is lawful only if it rests on one of six legal bases; consent, often mistakenly assumed to be the default, must be freely given, specific, informed and unambiguous, and is frequently the least robust option where there is an imbalance of power, as between employer and employee. The principles of purpose limitation and data minimization constrain what may be collected, while accountability shifts the burden of proof onto organizations, which must document their compliance rather than merely assert it. Enforcement is decentralized through national supervisory authorities, coordinated — sometimes contentiously — by the European Data Protection Board, as illustrated by the 2023 decision in which the Board overrode the Irish authority's reluctance and required a record €1.2 billion fine against Meta over transatlantic data transfers.</p>
<p>Brazil's Lei Geral de Proteção de Dados is among the clearest examples of the model's diffusion. Enacted in 2018 and in force since September 2020, with administrative sanctions applicable from August 2021, it reproduces the GDPR's skeleton — principles, legal bases, data subject rights, impact assessments and a data protection officer — while departing from it in revealing ways. It lists ten legal bases, including one for credit protection, reflecting the weight of credit scoring in the Brazilian economy; its fines are capped at 2% of revenue in Brazil and R$50 million per infringement; and its authority, the ANPD, began as a body attached to the Presidency before being converted into an independent agency in 2022.</p>
<p>Whether convergence of this kind amounts to genuine protection or largely to formal compliance remains debated. Critics point to consent fatigue, to cookie banners that few read and to enforcement that is slow relative to the pace of data-driven business models. Defenders reply that the GDPR's chief achievement is cultural: it has made data practices something companies must be able to explain and justify. For practitioners, the practical consequence is unambiguous. Data protection is no longer a specialism confined to technology clients; it permeates employment, health, consumer and corporate transactions alike.</p>`,
      vocab: [["striking", "marcante"], ["substantive principles", "princípios materiais"], ["territorial scope", "âmbito territorial"], ["processor", "operador (de dados)"], ["afterthought", "algo secundário, pensado depois"], ["board-level risk", "risco tratado pela alta administração"], ["de facto", "de fato, na prática"], ["interlocking", "interligado"], ["unambiguous", "inequívoco"], ["imbalance of power", "desequilíbrio de poder"], ["purpose limitation", "limitação da finalidade"], ["data minimization", "minimização de dados"], ["burden of proof", "ônus da prova"], ["supervisory authority", "autoridade de controle"], ["contentiously", "de forma controversa"], ["to override", "prevalecer sobre, anular"], ["diffusion", "difusão"], ["skeleton", "estrutura básica"], ["impact assessment", "relatório de impacto"], ["consent fatigue", "fadiga do consentimento"], ["to permeate", "permear"]],
      task: {
        pt: `<p>Escreva um ensaio curto, de 250 a 300 palavras, em inglês. Pergunta: leis como o GDPR e a LGPD protegem de fato a privacidade, ou produzem sobretudo burocracia e conformidade formal?</p><p>Apresente os dois lados, use exemplos do texto, considere ao menos um contra-argumento e conclua com uma posição clara. Use registro formal.</p>`,
        en: `<p>Write a short essay of 250 to 300 words in English. Question: do laws like the GDPR and the LGPD actually protect privacy, or do they mainly produce bureaucracy and formal compliance?</p><p>Present both sides, use examples from the text, address at least one counterargument and end with a clear position. Use a formal register.</p>` },
      about: "on whether laws like the GDPR and the LGPD actually protect privacy",
      ex: [
        [
          ["According to the author, the GDPR's most striking feature was ___.", ["its ambition and reach", "its entirely new principles", "its short length"], "Os princípios já existiam; a novidade era a ambição.", "The principles already existed; the novelty was the ambition."],
          ["The \"Brussels effect\" occurs because multinational firms ___.", ["prefer to apply one regime everywhere", "are forced by treaties", "move their offices to Brussels"], "É mais barato aplicar um só regime.", "It is cheaper to apply a single regime."],
          ["The text suggests that consent is weak between employer and employee because ___.", ["the employee may not be free to refuse", "employees cannot read contracts", "consent is illegal at work"], "Há desequilíbrio de poder.", "There is an imbalance of power."],
          ["The reference to the Meta case illustrates ___.", ["tensions between authorities in enforcement", "the weakness of the EDPB", "a fine imposed by Brazil"], "O Comitê prevaleceu sobre a autoridade irlandesa.", "The Board overrode the Irish authority."],
          ["The legal basis for credit protection in the LGPD is described as ___.", ["a sign of local economic realities", "a copy of the GDPR", "a mistake"], "Reflete o peso do crédito na economia brasileira.", "It reflects the weight of credit in Brazil's economy."],
          ["In the final paragraph, defenders of the GDPR argue that its main success is ___.", ["changing corporate culture", "eliminating cookie banners", "speeding up enforcement"], "A conquista principal é cultural.", "The chief achievement is cultural."]
        ],
        { lines: [
            "Most of its principles had existed in the 1995 Directive, [[1]] its ambition was new.",
            "Firms find it cheaper to apply one regime everywhere [[2]] to fragment their operations.",
            "Consent is often mistakenly assumed to [[3]] the default.",
            "Consent is frequently the least robust option [[4]] there is an imbalance of power.",
            "Organizations must document their compliance rather [[5]] merely assert it.",
            "The Board overrode the Irish authority's reluctance, [[6]] illustrated by the Meta case.",
            "The LGPD reproduces the GDPR's skeleton while departing [[7]] it in revealing ways.",
            "Data protection permeates employment, health and consumer transactions [[8]]."
          ],
          answers: { 1: ["but", "yet", "whereas", "while"], 2: "than", 3: "be", 4: ["where", "when"], 5: "than", 6: "as", 7: "from", 8: "alike" },
          why: {
            1: ["Contraste — but, yet, whereas.", "Contrast — but, yet, whereas."],
            2: ["Cheaper to X than to Y.", "Cheaper to X than to Y."],
            3: ["Be assumed to be — ser tido como.", "Be assumed to be."],
            4: ["Where — nos casos em que.", "Where — in cases in which."],
            5: ["Rather than — em vez de.", "Rather than."],
            6: ["As illustrated by — como mostra.", "As illustrated by."],
            7: ["Depart from — afastar-se de.", "Depart from."],
            8: ["Alike — igualmente (no fim da frase).", "Alike — equally (at the end of a list)."]
          } },
        { lines: [
            "The 1995 text was a [[1]], not a regulation.",
            "Consent must be [[2]] and specific.",
            "Purpose limitation and data [[3]] constrain what may be collected.",
            "Enforcement is [[4]] through national authorities.",
            "The model's [[5]] can be seen in Brazil's law.",
            "Critics say that [[6]] is slow compared with the pace of business."
          ],
          hint: { 1: "DIRECT", 2: "AMBIGUOUS", 3: "MINIMUM", 4: "CENTRAL", 5: "DIFFUSE", 6: "ENFORCE" },
          answers: { 1: "directive", 2: "unambiguous", 3: "minimization", 4: "decentralized", 5: "diffusion", 6: "enforcement" },
          why: {
            1: ["Substantivo de direct: -IVE — directive (diretiva).", "Noun from direct: -IVE — directive."],
            2: ["Prefixo un- — unambiguous.", "Prefix un- — unambiguous."],
            3: ["Substantivo de minimize — minimization.", "Noun from minimize — minimization."],
            4: ["De- + central + -ize, no particípio — decentralized.", "De- + central + -ize, as a participle — decentralized."],
            5: ["Substantivo de diffuse: -ION — diffusion.", "Noun from diffuse: -ION — diffusion."],
            6: ["Substantivo de enforce: -MENT — enforcement.", "Noun from enforce: -MENT — enforcement."]
          } },
        { lines: [
            ["Most of its principles had already existed in the 1995 Directive.", "ALREADY", "Most of its principles [[1]] in the 1995 Directive."],
            ["Companies treated data protection as something secondary before the GDPR.", "AFTERTHOUGHT", "Before the GDPR, data protection [[2]] for companies."],
            ["Organizations, not regulators, must now prove compliance.", "BURDEN", "The [[3]] now lies with organizations."],
            ["The Board did not accept the Irish authority's position.", "OVERRODE", "The Board [[4]] position."],
            ["Data protection is no longer limited to technology clients.", "CONFINED", "Data protection [[5]] technology clients."]
          ],
          answers: {
            1: ["had already existed"],
            2: ["was an afterthought", "had been an afterthought", "was a compliance afterthought", "was merely an afterthought"],
            3: ["burden of proof", "burden of proving compliance"],
            4: ["overrode the Irish authority's"],
            5: ["is no longer confined to", "is not confined to"]
          },
          why: {
            1: ["Past perfect com already.", "Past perfect with already."],
            2: ["Be an afterthought — ser algo secundário.", "Be an afterthought."],
            3: ["The burden of proof — o ônus da prova.", "The burden of proof."],
            4: ["Override + objeto.", "Override + object."],
            5: ["Be confined to — restringir-se a.", "Be confined to."]
          } }
      ]
    }
  }
};
