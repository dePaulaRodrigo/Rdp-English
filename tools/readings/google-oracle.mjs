export default {
  set: "google-oracle", area: "advocacia", icon: "☕", order: 651, year: 2021,
  title: "Eleven Thousand Lines",
  sub: { pt: "Google v. Oracle (2021): código, direitos autorais e uso justo", en: "Google v. Oracle (2021): code, copyright and fair use" },
  sum: { pt: "Para criar o Android, o Google copiou cerca de 11.500 linhas de código da plataforma Java, então pertencente à Oracle. Depois de mais de dez anos de disputa e de um pedido de bilhões de dólares, a Suprema Corte dos EUA decidiu em 2021 que a cópia foi uso justo (fair use). O texto explica o que é uma API, como o caso foi julgado e por que a decisão importa para todo o setor de software.", en: "To build Android, Google copied about 11,500 lines of code from the Java platform, then owned by Oracle. After more than ten years of litigation and a claim worth billions of dollars, the US Supreme Court ruled in 2021 that the copying was fair use. The text explains what an API is, how the case was decided and why the decision matters to the whole software industry." },
  tags: ["law", "direito", "copyright", "direitos autorais", "fair use", "uso justo", "Supreme Court", "Suprema Corte", "Google", "Oracle", "Java", "Android", "API", "software"],
  pro: "lawyer",
  about: "about the case Google v. Oracle",
  vocabCheck: "Check my legal vocabulary: tell me if any term would sound wrong or unusual to an English-speaking intellectual property lawyer, and suggest the standard term.",
  styleCheck: "Comment on register and style: point out phrases that sound unnatural, too informal or translated from Portuguese, and suggest how a case note in a law journal would phrase them.",
  sources: [
    ["Supreme Court of the United States — Google LLC v. Oracle America, Inc., 593 U.S. 1 (2021), opinion", "https://www.supremecourt.gov/opinions/20pdf/18-956_d18f.pdf"],
    ["U.S. Copyright Office — Fair Use Index: Google LLC v. Oracle Am., Inc. (2021)", "https://www.copyright.gov/fair-use/summaries/google-llc-oracle-am-inc-2021.pdf"],
    ["NPR — Supreme Court Hands Google A Win Over Oracle In Multibillion-Dollar Case (2021)", "https://www.npr.org/2021/04/05/984442325/supreme-court-hands-google-a-win-over-oracle-in-multibillion-dollar-case"],
    ["Cleary Gottlieb — The Supreme Court's Decision in Google v. Oracle (2021)", "https://www.clearygottlieb.com/news-and-insights/publication-listing/the-supreme-courts-decision-in-google-v-oracle"],
  ],
  levels: {
    A2: {
      text: `
<h2>A fight about code</h2>
<p>Programmers write instructions for computers. These instructions are called <b>code</b>. Java is a very popular programming language. It was created by a company called Sun in the 1990s. In 2010, a bigger company, Oracle, bought Sun and Java.</p>
<p>A few years before, Google started to create Android, the system for smartphones. Google wanted programmers who already knew Java to write apps for Android easily. So Google used about 11,500 lines of Java code in Android. Google wrote most of Android itself, but it copied these lines and did not pay for them.</p>
<p>In 2010, Oracle went to court. It said that Google broke copyright law, the law that protects the work of authors. Oracle asked for billions of dollars.</p>
<p>The case was very long. Different courts gave different decisions. Finally, on 5 April 2021, the Supreme Court of the United States decided: Google won, six votes to two. The judges said that Google's copying was "fair use." This means it was a use of someone else's work that the law allows.</p>`,
      vocab: [["code", "código"], ["programming language", "linguagem de programação"], ["to create", "criar"], ["system", "sistema"], ["easily", "facilmente"], ["to copy", "copiar"], ["to go to court", "ir à Justiça, processar"], ["copyright law", "lei de direitos autorais"], ["to protect", "proteger"], ["author", "autor"], ["case", "processo, caso"], ["decision", "decisão"], ["vote", "voto"], ["fair use", "uso justo, uso permitido"]],
      task: {
        pt: `<p>Escreva de 3 a 5 frases em inglês sobre o texto. Responda: o que o Google copiou? Por que a Oracle foi à Justiça? Quem ganhou o caso?</p><p>Use o passado: <i>copied, went, asked, won, decided</i>.</p>`,
        en: `<p>Write 3 to 5 sentences in English about the text. Answer: what did Google copy? Why did Oracle go to court? Who won the case?</p><p>Use the past: <i>copied, went, asked, won, decided</i>.</p>` },
      ex: [
        [
          ["Java was created by ___.", ["Sun", "Google", "Oracle"], "A Sun criou o Java; a Oracle comprou depois.", "Sun created Java; Oracle bought it later."],
          ["Android is a system for ___.", ["smartphones", "cars", "televisions"], "O Android é o sistema dos smartphones.", "Android is the system for smartphones."],
          ["Google used Java code because it wanted ___.", ["programmers to write apps easily", "to sell Java", "to close Oracle"], "Para que programadores que já sabiam Java criassem apps.", "So that programmers who knew Java could write apps."],
          ["Oracle said that Google broke ___ law.", ["copyright", "traffic", "tax"], "Direitos autorais.", "Copyright law."],
          ["The Supreme Court decided in favor of ___.", ["Google", "Oracle", "Sun"], "O Google ganhou por seis votos a dois.", "Google won six votes to two."]
        ],
        [
          ["Instructions for a computer are called ___.", ["code", "law", "votes"], "Code — código.", "Code — instructions for a computer."],
          ["A person who writes a book or a program is its ___.", ["author", "judge", "court"], "Author — autor.", "Author."],
          ["When you take a company to a judge, you go to ___.", ["court", "school", "work"], "Go to court — ir à Justiça.", "Go to court."],
          ["To make an exact version of something is to ___ it.", ["copy", "protect", "decide"], "Copy — copiar.", "Copy."],
          ["Java, Python and C are programming ___.", ["languages", "systems", "phones"], "Programming languages — linguagens de programação.", "Programming languages."]
        ],
        { lines: [
            "Oracle [[1]] Java when it bought the company Sun in 2010.",
            "Google [[2]] about 11,500 lines of Java code in Android.",
            "Oracle went to [[3]] and asked for billions of dollars.",
            "It said Google broke [[4]] law.",
            "In 2021, the Supreme Court decided that the copying was [[5]] [[6]]."
          ],
          bank: ["got", "used", "court", "copyright", "fair", "use", "sold", "traffic", "price"],
          answers: { 1: "got", 2: "used", 3: "court", 4: "copyright", 5: "fair", 6: "use" },
          why: {
            1: ["Get, got — obter, passar a ter.", "Get, got — come to own."],
            2: ["Use, used — usar.", "Use, used."],
            3: ["Go to court — ir à Justiça.", "Go to court."],
            4: ["Copyright law — lei de direitos autorais.", "Copyright law."],
            5: ["Fair use — uso justo.", "Fair use."],
            6: ["Fair use — uso justo.", "Fair use."]
          } },
        { id: "past-simple", title: "What Happened?",
          ipt: "Escolha a forma certa do passado simples em cada lacuna. Atenção aos verbos irregulares.",
          ien: "Choose the correct past simple form in each blank. Watch out for irregular verbs.",
          lines: [
            "Sun [[1]] Java in the 1990s.",
            "Oracle [[2]] Sun in 2010.",
            "Google [[3]] most of Android itself.",
            "The case [[4]] more than ten years.",
            "In the end, Google [[5]] the case."
          ],
          opts: { 1: ["created", "create", "creat"], 2: ["bought", "buyed", "buys"], 3: ["wrote", "writed", "written"], 4: ["took", "taked", "takes"], 5: ["won", "winned", "wins"] },
          answers: { 1: "created", 2: "bought", 3: "wrote", 4: "took", 5: "won" },
          why: {
            1: ["Regular: create — created.", "Regular: create — created."],
            2: ["Irregular: buy — bought.", "Irregular: buy — bought."],
            3: ["Irregular: write — wrote (written é o particípio).", "Irregular: write — wrote (written is the participle)."],
            4: ["Irregular: take — took.", "Irregular: take — took."],
            5: ["Irregular: win — won.", "Irregular: win — won."]
          } }
      ]
    },
    B1: {
      text: `
<h2>The ten-year battle over Android</h2>
<p>When Google was building Android in the mid-2000s, it faced a practical problem: a new phone system is useless without apps, and apps need programmers. Millions of programmers already knew Java, a language created by Sun Microsystems. Google tried to negotiate a license with Sun, but the two companies did not reach an agreement. Google then wrote its own version of Java's libraries for Android, but it kept the same names and structure for thousands of commands, so that programmers could use the methods they already knew.</p>
<p>To do that, Google copied about 11,500 lines of what programmers call "declaring code" — the part of an API (application programming interface) that names a command and describes how to call it. The code that actually carries out each task was written by Google.</p>
<p>In 2010, Oracle bought Sun and, months later, sued Google. The case went back and forth for more than a decade. A trial judge decided that this kind of code could not be protected by copyright; an appeals court disagreed. A jury then found that Google's use was "fair use"; the appeals court reversed that decision too. Oracle was asking for more than 8 billion dollars.</p>
<p>On 5 April 2021, the Supreme Court ruled 6–2 for Google. Without deciding whether the code was protected, the majority concluded that copying it was fair use: Google took only what was necessary to let programmers bring their skills to a new platform, and it built something new around it. Two justices dissented, saying that Google had simply copied a competitor's work after failing to agree on a license.</p>`,
      vocab: [["to negotiate", "negociar"], ["license", "licença"], ["agreement", "acordo"], ["library (code)", "biblioteca (de código)"], ["command", "comando"], ["declaring code", "código declarante"], ["to carry out", "executar, realizar"], ["to sue", "processar"], ["back and forth", "de um lado para o outro, idas e vindas"], ["trial judge", "juiz de primeira instância"], ["appeals court", "tribunal de apelação"], ["jury", "júri"], ["to reverse a decision", "reformar uma decisão"], ["to rule", "decidir (um tribunal)"], ["majority", "maioria"], ["to dissent", "divergir, votar vencido"]],
      task: {
        pt: `<p>Escreva um parágrafo de 80 a 120 palavras em inglês. Resuma o caso com as suas palavras: o que o Google fez, o que a Oracle alegou e o que a Suprema Corte decidiu. Termine com a sua opinião: você concorda com a maioria ou com os juízes que divergiram? Por quê?</p><p>Dica: use conectores como <i>first, then, however, finally</i>.</p>`,
        en: `<p>Write a paragraph of 80 to 120 words in English. Summarize the case in your own words: what Google did, what Oracle claimed and what the Supreme Court decided. End with your opinion: do you agree with the majority or with the justices who dissented? Why?</p><p>Tip: use linking words such as <i>first, then, however, finally</i>.</p>` },
      ex: [
        [
          ["Google wanted to keep Java's names and structure because ___.", ["programmers already knew them", "it was cheaper than writing code", "Oracle asked it to"], "Para aproveitar o que os programadores já sabiam.", "To use what programmers already knew."],
          ["\"Declaring code\" is the part of an API that ___.", ["names a command and explains how to call it", "carries out each task", "protects the phone"], "Nomeia o comando e diz como chamá-lo.", "It names a command and says how to call it."],
          ["The code that carries out each task in Android was ___.", ["written by Google", "copied from Java", "bought from Oracle"], "Foi escrito pelo próprio Google.", "Google wrote it."],
          ["Before the Supreme Court, the appeals court had decided ___.", ["against Google", "in favor of Google", "not to look at the case"], "O tribunal de apelação reformou as decisões a favor do Google.", "The appeals court reversed the decisions in Google's favor."],
          ["The Supreme Court decided that Google's copying was ___.", ["fair use", "a crime", "a license"], "Foi uso justo.", "It was fair use."]
        ],
        { title: "Legal Vocabulary in Context",
          lines: [
            "Google tried to get a [[1]] from Sun, but the companies did not agree.",
            "In 2010, Oracle decided to [[2]] Google.",
            "A [[3]] found that Google's use was fair.",
            "The appeals court [[4]] that decision.",
            "The Supreme Court [[5]] 6–2 for Google.",
            "Two justices [[6]] from the majority."
          ],
          bank: ["license", "sue", "jury", "reversed", "ruled", "dissented", "fine", "voted", "arrested"],
          answers: { 1: "license", 2: "sue", 3: "jury", 4: "reversed", 5: "ruled", 6: "dissented" },
          why: {
            1: ["License — licença (autorização paga).", "License — paid permission."],
            2: ["Sue — processar.", "Sue — take legal action against."],
            3: ["Jury — júri.", "Jury."],
            4: ["Reverse a decision — reformar uma decisão.", "Reverse a decision."],
            5: ["Rule for — decidir a favor de.", "Rule for — decide in favor of."],
            6: ["Dissent from — divergir de.", "Dissent from."]
          } },
        { lines: [
            "A new phone system is [[1]] without apps.",
            "The two companies could not reach an [[2]].",
            "The [[3]] of the case took more than a decade.",
            "Oracle said Google's copying was not [[4]].",
            "The Supreme Court's [[5]] surprised many people.",
            "Google took only what was [[6]] for programmers."
          ],
          hint: { 1: "USE", 2: "AGREE", 3: "RESOLVE", 4: "LEGAL", 5: "DECIDE", 6: "NECESSITY" },
          answers: { 1: "useless", 2: "agreement", 3: "resolution", 4: "legal", 5: "decision", 6: "necessary" },
          why: {
            1: ["Use + -less — useless (inútil).", "Use + -less — useless."],
            2: ["Substantivo de agree: -MENT — agreement.", "Noun from agree: -MENT — agreement."],
            3: ["Substantivo de resolve: -UTION — resolution.", "Noun from resolve: -UTION — resolution."],
            4: ["A frase já tem not: o adjetivo fica legal.", "The sentence already has not: the adjective stays legal."],
            5: ["Substantivo de decide: -SION — decision.", "Noun from decide: -SION — decision."],
            6: ["Adjetivo de necessity — necessary.", "Adjective from necessity — necessary."]
          } },
        [
          ["The failed negotiation with Sun suggests that Google ___.", ["first tried to pay for permission", "never wanted a license", "did not know Java"], "Primeiro tentou uma licença.", "It first tried to get a license."],
          ["The fact that courts kept reversing each other shows that ___.", ["the legal question was difficult", "the judges were not serious", "Oracle had no case"], "A questão jurídica era difícil.", "The legal question was hard."],
          ["The Supreme Court did not decide whether the code was protected because ___.", ["fair use was enough to decide the case", "it had no time", "Oracle withdrew the case"], "O uso justo bastava para decidir.", "Fair use was enough to decide."],
          ["The dissenting justices thought that the copying was unfair mainly because ___.", ["Google copied after failing to get a license", "the code was too old", "Android was not successful"], "Copiou depois de não conseguir a licença.", "It copied after failing to agree on a license."]
        ]
      ]
    },
    B2: {
      text: `
<h2>Is an interface a work of authorship?</h2>
<p>Google LLC v. Oracle America, Inc. began as a commercial dispute and ended as one of the most important copyright decisions of the digital age. At its center was a question that had divided courts for a decade: can the "declaring code" of a software interface — the lines that name a function and specify how to invoke it — be owned in a way that stops competitors from reusing it?</p>
<p>The facts were largely undisputed. While developing Android, Google sought a license from Sun Microsystems to use the Java platform, but negotiations broke down, reportedly over Google's unwillingness to make Android fully compatible with Sun's terms. Google then reimplemented the Java SE libraries, writing its own "implementing code" for every task, but reproduced the declaring code of 37 packages — roughly 11,500 lines out of 2.86 million — so that developers fluent in Java could transfer their knowledge to the new platform. After acquiring Sun in 2010, Oracle sued, eventually claiming more than $8 billion in damages.</p>
<p>The litigation was famously circuitous. The district court held the declaring code uncopyrightable; the Federal Circuit reversed in 2014. A jury then found Google's use to be fair, only for the Federal Circuit to reverse again in 2018, holding that the use was unfair as a matter of law.</p>
<p>In April 2021, the Supreme Court sided with Google by six votes to two. Writing for the majority, Justice Breyer assumed, "for argument's sake," that the code was copyrightable and resolved the case on fair use alone. Each of the four statutory factors, he concluded, favored Google: the code was functional and valuable mainly because of programmers' investment in learning it; Google's use was transformative, creating a new platform for smartphones; the amount copied was small and tied to a legitimate purpose; and enforcing the copyright would risk harming the public by locking programmers into a single platform. Justice Thomas, joined by Justice Alito, dissented sharply, arguing that the majority had sidestepped the real question and that copying a rival's code to compete with it could hardly be fair.</p>`,
      vocab: [["dispute", "litígio, disputa"], ["to invoke", "chamar, invocar"], ["undisputed", "incontroverso"], ["to break down", "fracassar (negociações)"], ["unwillingness", "falta de disposição"], ["to reimplement", "reimplementar"], ["implementing code", "código de implementação"], ["fluent", "fluente"], ["damages", "indenização"], ["circuitous", "tortuoso, cheio de voltas"], ["district court", "tribunal federal de primeira instância"], ["uncopyrightable", "não protegível por direito autoral"], ["as a matter of law", "como questão de direito"], ["to side with", "ficar do lado de"], ["statutory factors", "fatores legais (previstos em lei)"], ["transformative", "transformador"], ["to lock into", "prender a"], ["to sidestep", "esquivar-se de"]],
      task: {
        pt: `<p>Escreva de 150 a 200 palavras em inglês, em dois parágrafos.</p><ol><li>Explique, como numa nota de caso, os fatos principais e a decisão da maioria.</li><li>Dê a sua opinião: a Corte deveria ter decidido se o código era protegível, em vez de decidir só pelo uso justo? Que consequências isso teria?</li></ol>`,
        en: `<p>Write 150 to 200 words in English, in two paragraphs.</p><ol><li>Explain, as in a case note, the main facts and the majority's decision.</li><li>Give your opinion: should the Court have decided whether the code was copyrightable, instead of deciding on fair use alone? What consequences would that have had?</li></ol>` },
      ex: [
        [
          ["The text describes the case as one that ___.", ["started as a business dispute and became a landmark", "was decided quickly", "was mainly about patents"], "Começou comercial e virou marco.", "It started as a commercial dispute and became a landmark."],
          ["Google reproduced the declaring code so that ___.", ["Java developers could reuse their knowledge", "Android would run faster", "Oracle would buy Android"], "Para que quem sabia Java aproveitasse o conhecimento.", "So that Java developers could transfer their knowledge."],
          ["The litigation is called \"circuitous\" because ___.", ["decisions were reversed several times", "it involved many countries", "the judges refused to decide"], "Decisões reformadas várias vezes.", "Decisions were reversed several times."],
          ["Justice Breyer decided the case ___.", ["on fair use alone", "by declaring the code uncopyrightable", "by sending it back to the jury"], "Assumiu a proteção e decidiu pelo uso justo.", "He assumed protection and decided on fair use."],
          ["The dissent criticized the majority for ___.", ["avoiding the central question", "favoring Oracle", "ignoring the jury"], "Por esquivar-se da questão real.", "For sidestepping the real question."]
        ],
        { lines: [
            "At the center of the case [[1]] a question that had divided courts.",
            "Negotiations broke down, reportedly [[2]] compatibility terms.",
            "Google reproduced roughly 11,500 lines [[3]] of 2.86 million.",
            "A jury found Google's use to be fair, only [[4]] the Federal Circuit to reverse again.",
            "The Court sided with Google [[5]] six votes to two.",
            "Justice Breyer resolved the case on fair use [[6]].",
            "Enforcing the copyright would risk harming the public [[7]] locking programmers into one platform.",
            "Copying a rival's code to compete with it could [[8]] be fair, said the dissent."
          ],
          answers: { 1: "was", 2: "over", 3: "out", 4: "for", 5: "by", 6: "alone", 7: "by", 8: "hardly" },
          why: {
            1: ["Inversão: at the center was + sujeito.", "Inversion: at the center was + subject."],
            2: ["Break down over — fracassar por causa de.", "Break down over."],
            3: ["X out of Y — X de um total de Y.", "X out of Y."],
            4: ["Only for + sujeito + to — só para que depois.", "Only for + subject + to — expresses a disappointing result."],
            5: ["By six votes to two — por seis votos a dois.", "By six votes to two."],
            6: ["On X alone — somente com base em X.", "On X alone."],
            7: ["By + -ing — ao.", "By + -ing."],
            8: ["Could hardly — dificilmente poderia.", "Could hardly."]
          } },
        { lines: [
            "The basic facts of the case were [[1]].",
            "Google's [[2]] to accept Sun's terms ended the talks.",
            "The district court held that the code was [[3]].",
            "Oracle asked for billions in [[4]].",
            "The majority considered Google's use [[5]].",
            "The dissent criticized the decision [[6]]."
          ],
          hint: { 1: "DISPUTE", 2: "WILLING", 3: "COPYRIGHT", 4: "DAMAGE", 5: "TRANSFORM", 6: "SHARP" },
          answers: { 1: "undisputed", 2: "unwillingness", 3: "uncopyrightable", 4: "damages", 5: "transformative", 6: "sharply" },
          why: {
            1: ["Prefixo un- + particípio — undisputed.", "Prefix un- + participle — undisputed."],
            2: ["Un- + willing + -ness — unwillingness.", "Un- + willing + -ness — unwillingness."],
            3: ["Un- + copyright + -able — uncopyrightable.", "Un- + copyright + -able — uncopyrightable."],
            4: ["Damages (plural) — indenização.", "Damages (plural) — money awarded in court."],
            5: ["Adjetivo de transform: -ATIVE — transformative.", "Adjective from transform: -ATIVE — transformative."],
            6: ["Advérbio de sharp: -LY — sharply.", "Adverb from sharp: -LY — sharply."]
          } },
        { lines: [
            ["Negotiations failed because Google did not want to accept Sun's terms.", "UNWILLINGNESS", "Negotiations failed because of [[1]] accept Sun's terms."],
            ["The Federal Circuit reversed the jury's decision again in 2018.", "REVERSED", "The jury's decision [[2]] Federal Circuit again in 2018."],
            ["The Court supported Google by six votes to two.", "SIDED", "The Court [[3]] by six votes to two."],
            ["The Court did not decide whether the code was copyrightable.", "LEAVING", "The Court decided the case on fair use, [[4]] whether the code was copyrightable."],
            ["The majority avoided the real question, according to the dissent.", "SIDESTEPPED", "According to the dissent, the majority [[5]] question."]
          ],
          answers: {
            1: ["Google's unwillingness to"],
            2: ["was reversed by the"],
            3: ["sided with Google"],
            4: ["leaving open the question of", "leaving aside the question of", "leaving undecided", "leaving open"],
            5: ["sidestepped the real"]
          },
          why: {
            1: ["Unwillingness to + verbo — falta de disposição para.", "Unwillingness to + verb."],
            2: ["Voz passiva com by.", "Passive voice with by."],
            3: ["Side with — ficar do lado de.", "Side with."],
            4: ["Leave open — deixar em aberto.", "Leave open — leave undecided."],
            5: ["Sidestep + objeto.", "Sidestep + object."]
          } }
      ]
    },
    C1: {
      text: `
<h2>Fair use as a policy instrument: reading Google v. Oracle</h2>
<p>For more than a decade, Oracle America's suit against Google posed a question the software industry had long preferred not to confront directly: whether the "declaring code" of an application programming interface — the method headers and organizational structure through which programmers invoke prewritten functions — is protected expression or an unprotectable method of operation. The Supreme Court's 2021 judgment, by a 6–2 majority with Justice Barrett not participating, is notable as much for what it declined to decide as for what it held.</p>
<p>The procedural history illustrates the difficulty. Judge Alsup's 2012 ruling that the declaring code fell within 17 U.S.C. § 102(b)'s exclusion of systems and methods of operation was reversed by the Federal Circuit in 2014. On remand, a jury accepted Google's fair use defense; in 2018 the Federal Circuit overturned that verdict as a matter of law, exposing Google to damages Oracle valued at upwards of $8 billion. The appellate court's approach — treating fair use as a question it could resolve de novo despite the jury's findings — was itself contested.</p>
<p>Justice Breyer's opinion sidestepped copyrightability entirely, assuming it "purely for argument's sake," and applied the four factors of § 107 with an evident sensitivity to the economics of software. The declaring code, he reasoned, derives much of its value not from Sun's creativity but from the investment programmers had made in learning it; it is bound up with uncopyrightable ideas in a way that implementing code is not. Google's reimplementation was transformative because it reused the interface "only insofar as needed" to let developers carry their skills into a distinct computing environment. The 11,500 lines amounted to 0.4% of the API's code and were copied for a legitimate, interoperability-related purpose. And on market effect, the Court gave weight to public benefits, warning that enforcement would turn the declaring code into "a lock limiting the future creativity of new programs."</p>
<p>Justice Thomas's dissent, joined by Justice Alito, accused the majority of evading the threshold question and of adopting a conception of fair use so elastic that commercial copying of a competitor's work to supplant it could qualify. Commentators have since divided along similar lines. For some, the decision confirmed that interoperability is a legitimate objective and preserved industry practices built on reimplemented APIs. For others, deciding on fair use rather than copyrightability leaves software developers with a fact-intensive, case-by-case defense rather than a clear rule — a victory for Google, perhaps, more than for legal certainty.</p>`,
      vocab: [["to confront", "enfrentar"], ["method header", "cabeçalho de método"], ["protected expression", "expressão protegida"], ["method of operation", "método de operação"], ["to decline to", "recusar-se a"], ["procedural history", "histórico processual"], ["on remand", "após a devolução dos autos"], ["defense", "tese de defesa"], ["to overturn a verdict", "anular um veredito"], ["upwards of", "mais de"], ["de novo", "de novo, por inteiro (sem deferência)"], ["copyrightability", "protegibilidade por direito autoral"], ["to be bound up with", "estar ligado a"], ["insofar as", "na medida em que"], ["interoperability", "interoperabilidade"], ["threshold question", "questão preliminar"], ["elastic", "elástico, flexível demais"], ["to supplant", "substituir, suplantar"], ["fact-intensive", "dependente de fatos"], ["legal certainty", "segurança jurídica"]],
      task: {
        pt: `<p>Escreva um ensaio curto, de 250 a 300 palavras, em inglês. Pergunta: em casos de software, é melhor ter regras claras sobre o que pode ser protegido, ou deixar a decisão para a análise de uso justo, caso a caso?</p><p>Apresente os dois lados, use o caso Google v. Oracle como exemplo, considere ao menos um contra-argumento e conclua com uma posição clara. Use registro formal.</p>`,
        en: `<p>Write a short essay of 250 to 300 words in English. Question: in software cases, is it better to have clear rules about what can be protected, or to leave the decision to a case-by-case fair use analysis?</p><p>Present both sides, use Google v. Oracle as an example, address at least one counterargument and end with a clear position. Use a formal register.</p>` },
      about: "on whether software copyright cases should rely on clear rules or on case-by-case fair use analysis",
      ex: [
        [
          ["The first paragraph suggests that the software industry had ___.", ["avoided the question for a long time", "already answered the question", "asked the Court to avoid it"], "Preferia não enfrentar a questão diretamente.", "It had preferred not to confront the question."],
          ["The author finds the judgment notable partly because of ___.", ["what it chose not to decide", "its unanimous vote", "its length"], "Tanto pelo que deixou de decidir quanto pelo que decidiu.", "As much for what it declined to decide as for what it held."],
          ["The Federal Circuit's 2018 approach was controversial because it ___.", ["resolved fair use itself despite the jury", "refused to hear the case", "agreed with the district court"], "Decidiu o uso justo por conta própria, apesar do júri.", "It resolved fair use itself despite the jury's findings."],
          ["According to Breyer, much of the declaring code's value comes from ___.", ["programmers' investment in learning it", "Sun's originality", "Oracle's marketing"], "Do investimento dos programadores em aprendê-lo.", "From programmers' investment in learning it."],
          ["The image of a \"lock\" expresses the risk that enforcement would ___.", ["restrict future innovation", "protect programmers", "increase competition"], "Limitaria a criatividade futura.", "It would limit future creativity."],
          ["The final paragraph implies that the decision ___.", ["helped Google more than it clarified the law", "created a clear rule for software", "ended all debate"], "Vitória do Google, talvez mais do que da segurança jurídica.", "A victory for Google, perhaps more than for legal certainty."]
        ],
        { lines: [
            "The suit posed a question the industry had long preferred not [[1]] confront directly.",
            "The judgment is notable as much for what it declined to decide [[2]] for what it held.",
            "The jury's verdict was overturned as a matter [[3]] law.",
            "Oracle valued its damages at upwards [[4]] $8 billion.",
            "Breyer assumed copyrightability purely for argument's [[5]].",
            "Google reused the interface only insofar [[6]] needed.",
            "The dissent accused the majority [[7]] evading the threshold question.",
            "Commentators have since divided [[8]] similar lines."
          ],
          answers: { 1: "to", 2: "as", 3: "of", 4: "of", 5: "sake", 6: "as", 7: "of", 8: "along" },
          why: {
            1: ["Prefer not to + verbo.", "Prefer not to + verb."],
            2: ["As much for X as for Y.", "As much for X as for Y."],
            3: ["As a matter of law — como questão de direito.", "As a matter of law."],
            4: ["Upwards of — mais de.", "Upwards of."],
            5: ["For argument's sake — só para argumentar.", "For argument's sake."],
            6: ["Insofar as — na medida em que.", "Insofar as."],
            7: ["Accuse someone of + -ing.", "Accuse someone of + -ing."],
            8: ["Divide along lines — dividir-se segundo linhas.", "Divide along lines."]
          } },
        { lines: [
            "The 2018 decision [[1]] the jury's verdict.",
            "Breyer's analysis showed an evident [[2]] to the economics of software.",
            "Implementing code is not bound up with [[3]] ideas in the same way.",
            "The copying served a purpose related to [[4]].",
            "The dissent called the majority's conception of fair use dangerously [[5]].",
            "Critics regret the lack of legal [[6]]."
          ],
          hint: { 1: "TURN", 2: "SENSE", 3: "COPYRIGHT", 4: "OPERATE", 5: "ELASTICITY", 6: "CERTAIN" },
          answers: { 1: "overturned", 2: "sensitivity", 3: "uncopyrightable", 4: "interoperability", 5: "elastic", 6: "certainty" },
          why: {
            1: ["Over- + turn, no passado — overturned.", "Over- + turn, in the past — overturned."],
            2: ["Substantivo de sensitive: -IVITY — sensitivity.", "Noun from sensitive: -IVITY — sensitivity."],
            3: ["Un- + copyright + -able — uncopyrightable.", "Un- + copyright + -able — uncopyrightable."],
            4: ["Inter- + operate + -ability — interoperability.", "Inter- + operate + -ability — interoperability."],
            5: ["Adjetivo de elasticity — elastic.", "Adjective from elasticity — elastic."],
            6: ["Substantivo de certain: -TY — certainty.", "Noun from certain: -TY — certainty."]
          } },
        { lines: [
            ["The industry had preferred not to face the question directly for a long time.", "LONG", "The industry [[1]] not to face the question directly."],
            ["The judgment is notable both for what it held and for what it declined to decide.", "MUCH", "The judgment is notable [[2]] what it declined to decide as for what it held."],
            ["Breyer did not address copyrightability at all.", "ENTIRELY", "Breyer [[3]]."],
            ["Google copied the interface only to the extent necessary.", "INSOFAR", "Google copied the interface only [[4]] necessary."],
            ["The dissent claimed the majority had avoided the threshold question.", "ACCUSED", "The dissent [[5]] evading the threshold question."]
          ],
          answers: {
            1: ["had long preferred"],
            2: ["as much for"],
            3: ["sidestepped copyrightability entirely", "entirely sidestepped copyrightability", "avoided copyrightability entirely", "entirely avoided copyrightability", "ignored copyrightability entirely", "entirely ignored copyrightability"],
            4: ["insofar as it was"],
            5: ["accused the majority of"]
          },
          why: {
            1: ["Had long + particípio — havia muito tempo.", "Had long + participle — for a long time."],
            2: ["As much for X as for Y.", "As much for X as for Y."],
            3: ["Entirely — inteiramente.", "Entirely — completely."],
            4: ["Insofar as — na medida em que.", "Insofar as."],
            5: ["Accuse someone of + -ing.", "Accuse someone of + -ing."]
          } }
      ]
    }
  }
};
