export default {
  set: "miranda", area: "advocacia", icon: "🚔", order: 121, year: 1966,
  title: "The Right to Remain Silent",
  sub: { pt: "Miranda v. Arizona (1966) e o direito ao silêncio no Brasil", en: "Miranda v. Arizona (1966) and the right to silence in Brazil" },
  sum: { pt: "Em 1963, Ernesto Miranda confessou um crime grave à polícia de Phoenix sem saber que podia ficar calado e ter um advogado. Em 1966, a Suprema Corte dos EUA anulou a condenação e criou os avisos que todo preso americano ouve. O texto compara o caso com o direito ao silêncio da Constituição de 1988 e do Código de Processo Penal.", en: "In 1963, Ernesto Miranda confessed to a serious crime to the Phoenix police without knowing he could stay silent and have a lawyer. In 1966, the U.S. Supreme Court overturned his conviction and created the warnings every arrested American hears. The text compares the case with the right to silence in Brazil's 1988 Constitution and Code of Criminal Procedure." },
  tags: ["criminal law", "direito penal", "processo penal", "Miranda", "right to remain silent", "direito ao silêncio", "confession", "confissão", "Fifth Amendment", "Supreme Court"],
  pro: "lawyer",
  about: "about Miranda v. Arizona and the right to remain silent",
  vocabCheck: "Check my legal vocabulary: tell me if any term would sound wrong or unusual to an English-speaking lawyer, and suggest the standard term.",
  styleCheck: "Comment on register and legal style: point out phrases that sound unnatural, too informal or translated from Portuguese, and suggest how a common-law lawyer would phrase them.",
  credit: { pt: "Texto escrito pelo Claude (IA) para o Four Words, a partir das fontes abaixo. Decisões judiciais americanas e leis brasileiras são de domínio público.", en: "Text written by Claude (AI) for Four Words, based on the sources below. U.S. court decisions and Brazilian laws are in the public domain." },
  sources: [
    ["U.S. Courts — Facts and Case Summary: Miranda v. Arizona", "https://www.uscourts.gov/educational-resources/get-involved/constitution-activities/fifth-amendment/miranda-criminal-defense/facts-case-summary.aspx"],
    ["Miranda v. Arizona, 384 U.S. 436 (1966) — GovInfo", "https://www.govinfo.gov/app/details/USREPORTS-384/USREPORTS-384-436"],
    ["Dickerson v. United States, 530 U.S. 428 (2000) — Justia", "https://supreme.justia.com/cases/federal/us/530/428/"],
    ["Vega v. Tekoh (2022) — Supreme Court of the United States", "https://www.supremecourt.gov/opinions/21pdf/21-499_gfbh.pdf"],
    ["Constituição Federal de 1988 (art. 5º, LXIII) — Planalto", "https://www.planalto.gov.br/ccivil_03/constituicao/constituicao.htm"],
    ["Código de Processo Penal (art. 186) — Planalto", "https://www.planalto.gov.br/ccivil_03/decreto-lei/del3689.htm"],
    ["Lei nº 13.869/2019 (abuso de autoridade, art. 15) — Planalto", "https://www.planalto.gov.br/ccivil_03/_ato2019-2022/2019/lei/l13869.htm"],
  ],
  levels: {
    /* ------------------------------------------------------------ A2 */
    A2: {
      text: `
<h2>"You have the right to remain silent"</h2>
<p>In many American movies and TV shows, a police officer arrests someone and says: "You have the right to remain silent. Anything you say can be used against you in court." These words are called the Miranda warning. They come from a real case.</p>
<p>In 1963, the police in Phoenix, Arizona, arrested a man called Ernesto Miranda. They thought he was guilty of a serious crime. Two police officers questioned him for about two hours. At the end, Miranda signed a confession. But the police did not tell him that he could stay silent or that he could have a lawyer.</p>
<p>A court in Arizona used the confession, and Miranda went to prison. His lawyers took the case to the U.S. Supreme Court. In 1966, the Supreme Court decided that the confession was not valid. Now, before the police question a person under arrest, they must tell the person about his or her rights. Miranda had a new trial without the confession, but there was other evidence, and he went to prison again.</p>
<p>In Brazil, the Constitution of 1988 also gives arrested people the right to remain silent and the right to a lawyer.</p>`,
      vocab: [["to arrest", "prender"], ["guilty", "culpado"], ["serious crime", "crime grave"], ["to question", "interrogar"], ["confession", "confissão"], ["to sign", "assinar"], ["to remain silent", "permanecer calado"], ["lawyer", "advogado"], ["court", "tribunal, juízo"], ["valid", "válido"], ["under arrest", "preso"], ["rights", "direitos"], ["trial", "julgamento"], ["evidence", "provas"]],
      task: {
        pt: `<p>Escreva de 3 a 5 frases em inglês sobre o texto. Responda: quem foi Ernesto Miranda? O que a polícia não fez? O que a Suprema Corte decidiu?</p><p>Use o passado (<i>arrested, signed, decided</i>) e <i>must</i> ou <i>can</i> para falar das regras de hoje.</p>`,
        en: `<p>Write 3 to 5 sentences in English about the text. Answer: who was Ernesto Miranda? What did the police not do? What did the Supreme Court decide?</p><p>Use the past (<i>arrested, signed, decided</i>) and <i>must</i> or <i>can</i> to talk about today's rules.</p>` },
      ex: [
        [
          ["The Miranda warning comes from a real ___.", ["case", "movie", "song"], "As palavras vêm de um caso real, não só dos filmes.", "The words come from a real case, not only from movies."],
          ["The police arrested Ernesto Miranda in ___.", ["1963", "1966", "1988"], "A prisão foi em 1963; a decisão da Suprema Corte, em 1966.", "The arrest was in 1963; the Supreme Court decision was in 1966."],
          ["Two officers questioned Miranda for about two ___.", ["hours", "days", "weeks"], "O interrogatório durou cerca de duas horas.", "The questioning took about two hours."],
          ["The police did not tell Miranda that he could have a ___.", ["lawyer", "phone call", "doctor"], "A polícia não falou do direito ao silêncio nem do direito a um advogado.", "The police did not mention the right to silence or the right to a lawyer."],
          ["In 1966, the Supreme Court decided that the confession was not ___.", ["valid", "written", "signed"], "A confissão foi escrita e assinada, mas a Corte disse que não era válida.", "The confession was written and signed, but the Court said it was not valid."],
          ["At his new trial, Miranda ___.", ["went to prison again", "was free", "signed a new confession"], "Houve outras provas, e ele foi condenado de novo.", "There was other evidence, and he was convicted again."]
        ],
        [
          ["When the police take a person to the police station, they ___ the person.", ["arrest", "approve", "remove"], "Arrest — prender.", "Arrest — take a person away by law."],
          ["A statement where a person says \"I did it\" is a ___.", ["confession", "warning", "trial"], "Confession — confissão.", "Confession — saying that you did something wrong."],
          ["To say nothing is to remain ___.", ["silent", "guilty", "valid"], "Remain silent — permanecer calado.", "Remain silent — say nothing."],
          ["A person who did the crime is ___.", ["guilty", "silent", "innocent"], "Guilty — culpado. Innocent é o contrário.", "Guilty — responsible for a crime. Innocent is the opposite."],
          ["A professional who helps and defends you in court is a ___.", ["lawyer", "police officer", "judge"], "Lawyer — advogado.", "Lawyer — a professional who defends you."],
          ["When the police ask a person many questions, they ___ the person.", ["question", "sign", "remain"], "Question também é verbo — interrogar.", "Question is also a verb — ask someone questions."]
        ],
        { lines: [
            "Ernesto Miranda was [[1]] in 1963. The police questioned him, and he signed a [[2]].",
            "The police did not tell him about his [[3]]. In 1966, the Supreme [[4]] decided that the confession was not valid.",
            "Today, the police must tell a person under arrest that he or she can remain [[5]] and can have a [[6]]."
          ],
          bank: ["arrested", "confession", "rights", "Court", "silent", "lawyer", "movie", "guilty", "doctor"],
          answers: { 1: "arrested", 2: "confession", 3: "rights", 4: "Court", 5: "silent", 6: "lawyer" },
          why: {
            1: ["Was arrested — foi preso (voz passiva).", "Was arrested — passive voice."],
            2: ["Ele assinou uma confissão (confession).", "He signed a confession."],
            3: ["A polícia não explicou os direitos (rights) dele.", "The police did not explain his rights."],
            4: ["Supreme Court — Suprema Corte.", "Supreme Court — the highest court."],
            5: ["Remain silent — permanecer calado.", "Remain silent — say nothing."],
            6: ["O preso pode ter um advogado (lawyer).", "The person can have a lawyer."]
          } },
        { id: "modals", title: "Rights and Rules: must, can, can't",
          ipt: "Escolha a forma certa em cada lacuna. Must = obrigação; can = permissão ou direito; can't = proibição.",
          ien: "Choose the correct form in each blank. Must = obligation; can = permission or a right; can't = prohibition.",
          lines: [
            "Before questioning, the police [[1]] tell the person about his or her rights.",
            "A person under arrest [[2]] remain silent.",
            "The person [[3]] have a lawyer during the questioning.",
            "The police [[4]] force a person to answer their questions.",
            "A court [[5]] use a confession if the police did not give the warning."
          ],
          opts: { 1: ["must", "musts", "must to"], 2: ["can", "cans", "can to"], 3: ["can", "can to", "cans"], 4: ["can't", "don't can", "not can"], 5: ["can't", "doesn't can", "not can"] },
          answers: { 1: "must", 2: "can", 3: "can", 4: "can't", 5: "can't" },
          why: {
            1: ["Must + verbo, sem to e sem -s — obrigação.", "Must + verb, without to or -s — obligation."],
            2: ["Can + verbo, sem to — um direito.", "Can + verb, without to — a right."],
            3: ["Can não leva -s nem to.", "Can never takes -s or to."],
            4: ["Negativa de can — can't (cannot), nunca don't can.", "Negative of can — can't (cannot), never don't can."],
            5: ["Can't serve para todas as pessoas, inclusive he/she/it.", "Can't is the same for every subject, including he/she/it."]
          } }
      ]
    },
    /* ------------------------------------------------------------ B1 */
    B1: {
      text: `
<h2>Miranda v. Arizona: where the famous warning comes from</h2>
<p>"You have the right to remain silent. Anything you say can and will be used against you in a court of law." Anyone who watches American police dramas knows these words. They are known as the Miranda warning, and they come from a 1966 decision of the U.S. Supreme Court.</p>
<p>In March 1963, Ernesto Miranda was arrested in Phoenix, Arizona, after a woman identified him as the man who had kidnapped and attacked her. Two police officers questioned him for about two hours. Miranda did not have a lawyer, and nobody told him that he could refuse to answer. At the end of the interrogation, he signed a written confession. The paper even said that he understood his rights.</p>
<p>At the trial, Miranda's lawyer argued that the confession should not be used, because his client had not been informed of his rights. The judge disagreed, and Miranda was convicted. The Supreme Court of Arizona confirmed the conviction.</p>
<p>The U.S. Supreme Court saw the case differently. In a 5–4 decision written by Chief Justice Earl Warren, it said that the Fifth Amendment protects people from being forced to testify against themselves. According to the Court, questioning a person in police custody creates strong pressure. So, before the interrogation, the police must tell the suspect that he has the right to remain silent, that anything he says can be used against him, that he has the right to a lawyer, and that a lawyer will be provided if he cannot pay for one. A confession obtained without these warnings cannot be used in court.</p>
<p>The decision did not set Miranda free. In 1967, he was tried again without the confession, but other evidence was used, and he was convicted again.</p>
<p>Brazil has similar protections. The 1988 Constitution says that an arrested person must be informed of his rights, including the right to remain silent and to have a lawyer. Since 2003, the Code of Criminal Procedure has also said that a defendant's silence is not a confession and cannot be used against the defense.</p>`,
      vocab: [["police drama", "série policial"], ["to identify", "reconhecer, identificar"], ["to kidnap", "sequestrar"], ["to refuse", "recusar-se"], ["interrogation", "interrogatório"], ["written confession", "confissão por escrito"], ["to inform someone of their rights", "informar alguém de seus direitos"], ["to convict", "condenar"], ["conviction", "condenação"], ["to testify against oneself", "produzir prova contra si mesmo"], ["police custody", "custódia policial"], ["suspect", "suspeito"], ["to provide a lawyer", "nomear um advogado"], ["defendant", "réu, acusado"], ["Code of Criminal Procedure", "Código de Processo Penal"]],
      task: {
        pt: `<p>Escreva um parágrafo de 80 a 120 palavras em inglês. Explique, com as suas palavras, por que a Suprema Corte anulou a confissão de Miranda e quais são os quatro avisos. Termine com a sua opinião: a polícia brasileira deveria ler avisos parecidos no momento da prisão?</p><p>Dica: use conectores como <i>because, so, however, as a result</i>.</p>`,
        en: `<p>Write a paragraph of 80 to 120 words in English. Explain, in your own words, why the Supreme Court rejected Miranda's confession and what the four warnings are. End with your opinion: should the Brazilian police read similar warnings at the moment of arrest?</p><p>Tip: use linking words such as <i>because, so, however, as a result</i>.</p>` },
      ex: [
        [
          ["Miranda was arrested after a woman ___ him.", ["identified", "defended", "questioned"], "Uma mulher o reconheceu como o autor do crime.", "A woman identified him as the attacker."],
          ["During the interrogation, Miranda ___.", ["had no lawyer", "had two lawyers", "refused to speak"], "Ele não tinha advogado e ninguém lhe disse que podia ficar calado.", "He had no lawyer, and nobody told him he could stay silent."],
          ["The written confession said that Miranda ___.", ["understood his rights", "was innocent", "wanted a lawyer"], "O papel dizia que ele entendia os seus direitos.", "The paper said he understood his rights."],
          ["The Supreme Court of Arizona ___ the conviction.", ["confirmed", "overturned", "ignored"], "O tribunal do Arizona manteve a condenação; a Suprema Corte dos EUA a anulou.", "The Arizona court kept the conviction; the U.S. Supreme Court overturned it."],
          ["The decision was written by ___.", ["Chief Justice Earl Warren", "Miranda's lawyer", "the Arizona judge"], "Earl Warren, presidente da Corte, redigiu a decisão.", "Chief Justice Earl Warren wrote the decision."],
          ["In Brazil, since 2003, a defendant's silence ___.", ["cannot be used against the defense", "counts as a confession", "is a crime"], "O CPP diz que o silêncio não é confissão e não pode prejudicar a defesa.", "The Code says silence is not a confession and cannot harm the defense."]
        ],
        { title: "Legal Vocabulary in Context",
          lines: [
            "Miranda was [[1]] in Phoenix in 1963. During the [[2]], nobody told him he could stay silent.",
            "At the [[3]], his lawyer said the confession should not be used, but the judge disagreed and Miranda was [[4]].",
            "The Supreme Court said that a person in police [[5]] must be told his rights. If a [[6]] cannot pay for a lawyer, one will be provided."
          ],
          bank: ["arrested", "interrogation", "trial", "convicted", "custody", "suspect", "acquitted", "witness", "sentence"],
          answers: { 1: "arrested", 2: "interrogation", 3: "trial", 4: "convicted", 5: "custody", 6: "suspect" },
          why: {
            1: ["Was arrested — foi preso.", "Was arrested — was taken by the police."],
            2: ["Interrogation — interrogatório.", "Interrogation — formal questioning by the police."],
            3: ["Trial — julgamento.", "Trial — the process in court."],
            4: ["Convicted — condenado. Acquitted é o contrário (absolvido).", "Convicted — found guilty. Acquitted is the opposite."],
            5: ["In police custody — sob custódia da polícia.", "In police custody — held by the police."],
            6: ["Suspect — suspeito.", "Suspect — a person the police think committed a crime."]
          } },
        { lines: [
            "Miranda's written [[1]] was the main evidence at his first trial.",
            "The Fifth Amendment protects people against self-[[2]].",
            "The Court decided that Miranda did not speak [[3]].",
            "The decision was very [[4]] at the time; four justices disagreed.",
            "In Brazil, a defendant's [[5]] cannot be used against the defense.",
            "Five of the nine [[6]] voted in Miranda's favor."
          ],
          hint: { 1: "CONFESS", 2: "INCRIMINATE", 3: "FREE", 4: "CONTROVERSY", 5: "SILENT", 6: "JUSTICE" },
          answers: { 1: "confession", 2: "incrimination", 3: "freely", 4: "controversial", 5: "silence", 6: "justices" },
          why: {
            1: ["Substantivo de confess: -ION — confession.", "Noun from confess: -ION — confession."],
            2: ["Substantivo de incriminate: -ATION — self-incrimination.", "Noun from incriminate: -ATION — self-incrimination."],
            3: ["Advérbio de free: -LY — freely (modifica speak).", "Adverb from free: -LY — freely (it describes speak)."],
            4: ["Adjetivo de controversy — controversial.", "Adjective from controversy — controversial."],
            5: ["Substantivo de silent — silence.", "Noun from silent — silence."],
            6: ["Plural: os juízes da Suprema Corte são justices.", "Plural: Supreme Court judges are called justices."]
          } },
        [
          ["Nobody explained Miranda's rights, but the paper said he understood them, probably because ___.", ["it was a standard form prepared by the police", "Miranda had studied law", "the judge wrote it during the trial"], "O texto sugere uma frase pronta no formulário, já que ninguém explicou os direitos.", "The text suggests a ready-made sentence on the form, since nobody explained his rights."],
          ["The Court sees questioning in police custody as a problem because ___.", ["the pressure can make people speak against their will", "police officers are always dishonest", "suspects usually lie"], "A Corte fala da pressão forte criada pela custódia.", "The Court talks about the strong pressure created by custody."],
          ["The 5–4 vote suggests that ___.", ["the justices were deeply divided", "the decision was easy", "most justices agreed with Arizona"], "Uma diferença de um voto mostra divisão.", "A difference of one vote shows a divided court."],
          ["Miranda's second trial shows that ___.", ["excluding a confession does not always free the defendant", "the Supreme Court decision was ignored", "Miranda confessed again"], "Sem a confissão, outras provas bastaram para condená-lo.", "Without the confession, other evidence was enough to convict him."],
          ["According to the last paragraph, Brazil's protection is similar to the American one because ___.", ["both guarantee the right to remain silent and to have a lawyer", "both started in 1966", "both come from a court decision"], "Os dois sistemas garantem silêncio e advogado; no Brasil, isso vem da Constituição e da lei.", "Both systems guarantee silence and a lawyer; in Brazil, this comes from the Constitution and the law."]
        ]
      ]
    },
    /* ------------------------------------------------------------ B2 */
    B2: {
      text: `
<h2>Miranda v. Arizona: silence as a constitutional safeguard</h2>
<p>Few judicial decisions have entered popular culture as completely as <i>Miranda v. Arizona</i>. The warnings it created — the right to remain silent, the warning that anything said may be used in court, the right to counsel and the right to a court-appointed lawyer — are recited in countless films and series. Yet the case itself was a hard-fought constitutional battle, decided by a single vote.</p>
<p>In 1963, Ernesto Miranda was arrested in Phoenix and identified by the victim of a kidnapping and sexual assault. After about two hours of questioning, without a lawyer and without being told that he could stay silent, he signed a confession. The typed form included a statement that he had made it voluntarily and with full knowledge of his rights. The confession was admitted at trial, Miranda was convicted, and the Supreme Court of Arizona upheld the conviction.</p>
<p>The U.S. Supreme Court heard Miranda's appeal together with three similar cases. Writing for a 5–4 majority in June 1966, Chief Justice Earl Warren held that the Fifth Amendment privilege against self-incrimination applies to police interrogation, not only to testimony in court. Custodial interrogation, he wrote, carries "inherently compelling pressures" that can break a suspect's will. Unless the suspect is informed of his rights and knowingly, intelligently and voluntarily waives them, statements obtained during the interrogation are inadmissible.</p>
<p>The dissenters warned that the new rules would hamper law enforcement and let guilty people go free. Miranda's own story suggests a more nuanced picture: retried in 1967 without the confession, he was convicted again on the basis of other testimony.</p>
<p>The decision survived later challenges. In 1968, Congress passed a statute that made voluntariness the only test for admitting confessions in federal courts. In <i>Dickerson v. United States</i> (2000), the Supreme Court struck down that attempt, holding that <i>Miranda</i> was a constitutional decision that Congress could not overrule by legislation.</p>
<p>Brazil reached a similar result by a different route. The right to silence is written directly into the 1988 Constitution, which requires that an arrested person be informed of his rights, including the right to remain silent and to the assistance of family and counsel. In 2003, the Code of Criminal Procedure was amended to make clear that a defendant's silence does not amount to a confession and may not be interpreted to the detriment of the defense.</p>`,
      vocab: [["safeguard", "garantia, salvaguarda"], ["counsel", "advogado, defensor"], ["court-appointed lawyer", "defensor nomeado (dativo)"], ["hard-fought", "muito disputado"], ["to admit evidence", "admitir uma prova"], ["to uphold a conviction", "manter uma condenação"], ["appeal", "recurso"], ["privilege against self-incrimination", "direito de não produzir prova contra si"], ["custodial interrogation", "interrogatório sob custódia"], ["to waive a right", "renunciar a um direito"], ["inadmissible", "inadmissível"], ["dissenter", "voto vencido (o juiz)"], ["to hamper", "atrapalhar, prejudicar"], ["law enforcement", "polícia, aplicação da lei"], ["statute", "lei (aprovada pelo legislativo)"], ["to overrule by legislation", "derrubar por meio de lei"], ["to the detriment of", "em prejuízo de"]],
      task: {
        pt: `<p>Escreva de 150 a 200 palavras em inglês, em dois parágrafos.</p><ol><li>Compare como os EUA e o Brasil chegaram ao direito ao silêncio: por decisão judicial ou por texto constitucional e lei.</li><li>Dê a sua opinião: qual modelo protege melhor o suspeito na prática? Pense no momento da prisão e no interrogatório.</li></ol>`,
        en: `<p>Write 150 to 200 words in English, in two paragraphs.</p><ol><li>Compare how the United States and Brazil arrived at the right to silence: through a court decision or through the Constitution and legislation.</li><li>Give your opinion: which model better protects the suspect in practice? Think about the moment of arrest and the interrogation.</li></ol>` },
      ex: [
        [
          ["According to the first paragraph, the case is remarkable because ___.", ["it became part of popular culture although it was decided by one vote", "it was decided unanimously", "it created the right to a jury"], "O texto contrasta a fama dos avisos com a votação apertada.", "The text contrasts the fame of the warnings with the narrow vote."],
          ["The typed confession form ___.", ["claimed that Miranda knew his rights", "was signed by a lawyer", "was rejected by the Arizona trial court"], "O formulário dizia que a confissão foi voluntária e com pleno conhecimento dos direitos.", "The form said the confession was voluntary and made with full knowledge of his rights."],
          ["Warren's central point was that the privilege against self-incrimination ___.", ["also applies in the police station", "only applies in court", "can never be waived"], "O privilégio vale também no interrogatório policial, e pode ser renunciado.", "The privilege also applies to police interrogation, and it can be waived."],
          ["The author mentions Miranda's retrial in order to ___.", ["qualify the dissenters' fears", "prove that he was innocent", "criticize the Arizona police"], "A nova condenação mostra que o temor dos vencidos não se confirmou nesse caso.", "The new conviction shows the dissenters' fear did not come true in that case."],
          ["In Dickerson, the Supreme Court ___.", ["refused to let a statute replace Miranda", "approved the 1968 statute", "overruled Miranda"], "A Corte disse que o Congresso não podia derrubar Miranda por lei.", "The Court said Congress could not overrule Miranda by legislation."],
          ["Unlike in the United States, in Brazil the right to silence ___.", ["is stated in the Constitution itself", "was created by the Supreme Court", "only applies to witnesses"], "No Brasil, o direito está no texto constitucional (art. 5º, LXIII).", "In Brazil, the right is in the constitutional text itself (art. 5, LXIII)."]
        ],
        { lines: [
            "Miranda signed the confession without [[1]] told that he could stay silent.",
            "The case was heard together [[2]] three similar appeals.",
            "The Court held that the privilege applies to police interrogation, not [[3]] to testimony in court.",
            "[[4]] the suspect waives his rights, his statements are inadmissible.",
            "The dissenters feared that guilty people would go free as a result [[5]] the new rules.",
            "Miranda was convicted again on the [[6]] of other testimony.",
            "Congress could not overrule the decision [[7]] means of ordinary legislation.",
            "In Brazil, silence does not amount [[8]] a confession."
          ],
          answers: { 1: "being", 2: "with", 3: "only", 4: "Unless", 5: "of", 6: "basis", 7: "by", 8: "to" },
          why: {
            1: ["Without + -ing na passiva — without being told.", "Without + passive -ing — without being told."],
            2: ["Together with — junto com.", "Together with."],
            3: ["Not only... — não só...", "Not only... (but also)."],
            4: ["Unless — a menos que.", "Unless — except if."],
            5: ["As a result of — em consequência de.", "As a result of."],
            6: ["On the basis of — com base em.", "On the basis of — based on."],
            7: ["By means of — por meio de.", "By means of — using."],
            8: ["Amount to — equivaler a.", "Amount to — be the same as."]
          } },
        { lines: [
            "The warnings are now part of everyday police [[1]] in the United States.",
            "Miranda had no idea that he could [[2]] to answer.",
            "The confession was declared [[3]] by the Supreme Court.",
            "Custodial interrogation can be deeply [[4]] for a suspect.",
            "The dissenters argued that the rules would weaken the [[5]] of the police.",
            "Congress tried to make [[6]] the only test for confessions.",
            "The Brazilian Code makes clear that silence cannot be used to the [[7]] of the defense."
          ],
          hint: { 1: "PROCEED", 2: "REFUSAL", 3: "ADMISSIBLE", 4: "INTIMIDATE", 5: "EFFECTIVE", 6: "VOLUNTARY", 7: "DETRIMENTAL" },
          answers: { 1: "procedure", 2: "refuse", 3: "inadmissible", 4: ["intimidating", "intimidatory"], 5: ["effectiveness", "efficacy"], 6: "voluntariness", 7: "detriment" },
          why: {
            1: ["Substantivo de proceed — procedure (procedimento).", "Noun from proceed — procedure."],
            2: ["Verbo de refusal — refuse.", "Verb from refusal — refuse."],
            3: ["Prefixo in- para o contrário — inadmissible.", "The prefix in- gives the opposite — inadmissible."],
            4: ["Adjetivo de intimidate: -ING — intimidating.", "Adjective from intimidate: -ING — intimidating."],
            5: ["Substantivo de effective: -NESS — effectiveness.", "Noun from effective: -NESS — effectiveness."],
            6: ["Substantivo de voluntary: -NESS — voluntariness.", "Noun from voluntary: -NESS — voluntariness."],
            7: ["Substantivo de detrimental — detriment (to the detriment of).", "Noun from detrimental — detriment (to the detriment of)."]
          } },
        { lines: [
            ["Nobody told Miranda that he could remain silent.", "WAS", "Miranda [[1]] that he could remain silent."],
            ["The Supreme Court heard the case together with three others.", "ALONG", "The case was heard [[2]] three others."],
            ["The confession was used at trial, although Miranda's lawyer objected.", "SPITE", "The confession was used at trial [[3]] objections."],
            ["Statements are inadmissible if the suspect has not waived his rights.", "UNLESS", "Statements are inadmissible [[4]] his rights."],
            ["Congress could not overrule Miranda by passing a law.", "POWER", "Congress did not [[5]] Miranda by passing a law."]
          ],
          answers: {
            1: ["was not told", "wasn't told", "was never told"],
            2: ["along with"],
            3: ["in spite of his lawyer's", "in spite of Miranda's lawyer's", "in spite of the lawyer's"],
            4: ["unless the suspect has waived", "unless the suspect waives", "unless he has waived", "unless he waives"],
            5: ["have the power to overrule"]
          },
          why: {
            1: ["Passiva no passado — was not told.", "Past passive — was not told."],
            2: ["Along with — junto com.", "Along with — together with."],
            3: ["In spite of + substantivo — apesar de.", "In spite of + noun — although."],
            4: ["Unless — a menos que; troca if... not.", "Unless replaces if... not."],
            5: ["Have the power to + verbo — ter poder para.", "Have the power to + verb."]
          } }
      ]
    },
    /* ------------------------------------------------------------ C1 */
    C1: {
      text: `
<h2>Sixty years of Miranda: a constitutional rule without a remedy?</h2>
<p><i>Miranda v. Arizona</i> (1966) is among the most famous decisions in American law and, for much of its history, among the most contested. Its premise is simple. The Fifth Amendment provides that no person "shall be compelled in any criminal case to be a witness against himself." Chief Justice Earl Warren, writing for a 5–4 majority, reasoned that this privilege would be hollow if it applied only in the courtroom while the decisive pressure was exerted in the interrogation room. Custodial interrogation, he wrote, involves "inherently compelling pressures" that undermine the suspect's will to resist.</p>
<p>The facts illustrated the point. Ernesto Miranda, arrested in Phoenix in 1963 and identified by the victim of a kidnapping and sexual assault, confessed after two hours of questioning without counsel and without being told he could remain silent; the typed form he signed nonetheless recited that he had acted with full knowledge of his rights. The Court's answer was procedural rather than case-by-case: before custodial interrogation, the suspect must be warned of the right to remain silent, of the fact that his statements may be used against him, and of the right to counsel, retained or appointed. Statements obtained without the warnings, or without a knowing, intelligent and voluntary waiver, are inadmissible as evidence of guilt.</p>
<p>The dissent, led by Justice Harlan, predicted that confessions would dry up and that law enforcement would suffer. Neither prediction was fully borne out. Miranda himself, retried without his confession in 1967, was convicted again on the testimony of a former partner, and in practice many suspects waive their rights and talk.</p>
<p>The decision's constitutional status has been the subject of a long debate. In 1968, Congress sought to restore the older voluntariness test by statute. In <i>Dickerson v. United States</i> (2000), the Supreme Court, by a 7–2 majority, held that <i>Miranda</i> announced a constitutional rule which Congress could not supersede legislatively. Yet in <i>Vega v. Tekoh</i> (2022) a 6–3 majority described the warnings as "prophylactic" rules and held that a failure to give them does not, by itself, ground a civil claim for damages against the officer under 42 U.S.C. § 1983. The exclusion of the statement at trial thus remains essentially the only remedy — of little use to a suspect who is never prosecuted, or who, like the plaintiff in <i>Vega</i>, is acquitted.</p>
<p>Brazil approached the same problem from the opposite direction. The privilege is not judge-made but entrenched in the 1988 Constitution, whose article 5, LXIII, requires that the arrested person be informed of his rights, "among them that of remaining silent." The Code of Criminal Procedure, amended in 2003, adds that silence "shall not amount to a confession" and may not be interpreted to the detriment of the defense, and the 2019 Abuse of Authority Law made it an offense to continue questioning a person who has chosen to remain silent. Where American law has struggled to decide what kind of rule <i>Miranda</i> is, Brazilian law has spelled out both the right and, increasingly, the consequences of violating it.</p>`,
      vocab: [["contested", "controverso, contestado"], ["to be compelled", "ser obrigado, compelido"], ["hollow", "vazio, sem efeito"], ["to undermine", "minar, enfraquecer"], ["to recite", "declarar (num documento)"], ["retained or appointed counsel", "advogado constituído ou nomeado"], ["waiver", "renúncia (a um direito)"], ["to dry up", "secar, desaparecer"], ["to be borne out", "confirmar-se"], ["to supersede", "substituir, revogar"], ["prophylactic rule", "regra preventiva"], ["to ground a claim", "fundamentar uma ação"], ["civil claim for damages", "ação de indenização"], ["plaintiff", "autor (da ação)"], ["to be acquitted", "ser absolvido"], ["judge-made", "de criação jurisprudencial"], ["entrenched", "consagrado, protegido (na Constituição)"], ["offense", "infração penal, crime"]],
      task: {
        pt: `<p>Escreva um parecer curto, de 250 a 300 palavras, em inglês. Pergunta: um direito sem sanção eficaz para a sua violação é realmente um direito? Use <i>Vega v. Tekoh</i> e a Lei de Abuso de Autoridade como exemplos.</p><p>Apresente o problema, compare os dois sistemas, considere ao menos um contra-argumento e conclua com uma posição clara. Use registro formal.</p>`,
        en: `<p>Write a short legal opinion of 250 to 300 words in English. Question: is a right without an effective remedy for its violation truly a right? Use <i>Vega v. Tekoh</i> and Brazil's Abuse of Authority Law as examples.</p><p>Set out the problem, compare the two systems, address at least one counterargument and end with a clear position. Use a formal register.</p>` },
      writeKind: "a short legal opinion",
      about: "on whether a right without an effective remedy is truly a right, comparing Miranda v. Arizona, Vega v. Tekoh and Brazil's law on the right to silence",
      ex: [
        [
          ["Warren's argument rests on the idea that ___.", ["a privilege limited to the courtroom would protect little", "suspects should never be questioned", "confessions are always false"], "Para Warren, a pressão decisiva acontece no interrogatório, não no tribunal.", "For Warren, the decisive pressure happens in the interrogation room, not in court."],
          ["The Court's answer was \"procedural rather than case-by-case\", meaning that ___.", ["it created fixed steps for every interrogation", "each confession would be judged on its own facts", "it left the matter to the states"], "Em vez de examinar cada caso, a Corte impôs avisos obrigatórios.", "Instead of examining each case, the Court imposed mandatory warnings."],
          ["The author's view of Justice Harlan's predictions is that they ___.", ["were not fully confirmed", "were entirely correct", "were never tested"], "Neither prediction was fully borne out — nenhuma se confirmou por completo.", "Neither prediction was fully borne out."],
          ["Dickerson and Vega are presented as ___.", ["in tension with each other", "identical in reasoning", "unrelated to Miranda"], "Um chama Miranda de regra constitucional; o outro, de regra preventiva sem indenização.", "One calls Miranda a constitutional rule; the other calls it prophylactic and denies damages."],
          ["According to the text, the plaintiff in Vega ___.", ["had been acquitted", "had been convicted", "was never charged"], "O texto cita o autor da ação absolvido para mostrar o limite da exclusão da prova.", "The text mentions the acquitted plaintiff to show the limit of excluding the statement."],
          ["The final paragraph suggests that Brazilian law ___.", ["is clearer about both the right and the sanctions", "has no remedy for violations", "copied Miranda in 1966"], "O texto diz que o Brasil explicitou o direito e, cada vez mais, as consequências da violação.", "The text says Brazil spelled out the right and, increasingly, the consequences of violating it."]
        ],
        { lines: [
            "The privilege would be hollow if it applied only in the courtroom, [[1]] the decisive pressure was exerted elsewhere.",
            "Miranda confessed without having been told he could remain silent; the form he signed [[2]] recited that he knew his rights.",
            "Statements obtained without the warnings are inadmissible [[3]] evidence of guilt.",
            "[[4]] prediction of the dissent was fully borne out.",
            "In practice, many suspects waive their rights and talk [[5]] the warnings.",
            "Congress sought to restore the voluntariness test [[6]] statute.",
            "A failure to give the warnings does not, by [[7]], ground a claim for damages.",
            "Brazilian law has spelled out the right and, increasingly, the consequences of [[8]] it."
          ],
          answers: { 1: ["while", "whereas", "when"], 2: ["nonetheless", "nevertheless", "still"], 3: "as", 4: "Neither", 5: ["despite", "notwithstanding"], 6: "by", 7: "itself", 8: "violating" },
          why: {
            1: ["Conjunção de contraste — while, whereas.", "A conjunction of contrast — while, whereas."],
            2: ["Advérbio concessivo — nonetheless, nevertheless.", "A concessive adverb — nonetheless, nevertheless."],
            3: ["Inadmissible as evidence — inadmissível como prova.", "Inadmissible as evidence."],
            4: ["Neither + substantivo singular — nenhuma das duas.", "Neither + singular noun — not one of the two."],
            5: ["Despite + substantivo — apesar de.", "Despite + noun."],
            6: ["By statute — por lei.", "By statute — through legislation."],
            7: ["By itself — por si só.", "By itself — alone."],
            8: ["Preposição + -ing — of violating.", "Preposition + -ing — of violating."]
          } },
        { lines: [
            "Miranda remains one of the most [[1]] decisions in American law.",
            "Warren described the pressures of custodial interrogation as [[2]] compelling.",
            "The Court required a knowing, [[3]] and voluntary waiver.",
            "The dissent feared that confessions would become [[4]] rare.",
            "In Dickerson, Congress's attempt to replace Miranda was held [[5]].",
            "The Vega majority treated the warnings as a [[6]] measure rather than a right in themselves.",
            "Brazil's approach is more [[7]]: the right is written into the Constitution."
          ],
          hint: { 1: "CONTEST", 2: "INHERENT", 3: "INTELLIGENCE", 4: "INCREASE", 5: "CONSTITUTION", 6: "PREVENT", 7: "EXPLICITLY" },
          answers: { 1: "contested", 2: "inherently", 3: "intelligent", 4: "increasingly", 5: "unconstitutional", 6: ["preventive", "preventative"], 7: "explicit" },
          why: {
            1: ["Particípio usado como adjetivo — contested.", "Past participle used as an adjective — contested."],
            2: ["Advérbio de inherent: -LY — inherently.", "Adverb from inherent: -LY — inherently."],
            3: ["Adjetivo de intelligence — intelligent (waiver consciente).", "Adjective from intelligence — intelligent."],
            4: ["Advérbio de increase: -INGLY — increasingly.", "Adverb from increase: -INGLY — increasingly."],
            5: ["Prefixo un- e sufixo -al — unconstitutional.", "Prefix un- and suffix -al — unconstitutional."],
            6: ["Adjetivo de prevent: -IVE — preventive, preventative.", "Adjective from prevent: -IVE — preventive, preventative."],
            7: ["Adjetivo de explicitly — explicit.", "Adjective from explicitly — explicit."]
          } },
        { lines: [
            ["The privilege would mean little if it applied only in court.", "MEANINGLESS", "The privilege would [[1]] it applied only in court."],
            ["Nobody had told Miranda that he could remain silent.", "INFORMED", "Miranda had not [[2]] right to remain silent."],
            ["The dissenters' predictions did not come true.", "BORNE", "The dissenters' predictions were [[3]]."],
            ["Congress could not replace Miranda with a statute.", "BEYOND", "Replacing Miranda with a statute was [[4]] Congress."],
            ["The only remedy left is the exclusion of the statement at trial.", "APART", "There is no remedy [[5]] the statement at trial."]
          ],
          answers: {
            1: ["be meaningless if"],
            2: ["been informed of his", "been informed about his", "been informed of the", "been informed about the"],
            3: ["not borne out"],
            4: ["beyond the power of", "beyond the powers of", "beyond the authority of"],
            5: ["apart from excluding", "apart from the exclusion of"]
          },
          why: {
            1: ["Would be + adjetivo — would be meaningless.", "Would be + adjective — would be meaningless."],
            2: ["Passiva no past perfect: had (not) been informed of.", "Past perfect passive: had (not) been informed of."],
            3: ["Be borne out — confirmar-se; aqui, na negativa.", "Be borne out — prove true; here in the negative."],
            4: ["Beyond the power of — fora do alcance, além da competência de.", "Beyond the power of — outside the authority of."],
            5: ["Apart from + -ing ou substantivo — além de, exceto.", "Apart from + -ing or noun — except."]
          } }
      ]
    }
  }
};
