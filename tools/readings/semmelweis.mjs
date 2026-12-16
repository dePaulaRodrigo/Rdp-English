export default {
  set: "semmelweis", area: "medicina", icon: "🧼", order: 131, year: 1847,
  title: "The Doctor Who Asked Doctors to Wash Their Hands",
  sub: { pt: "Ignaz Semmelweis e a febre puerperal em Viena (1847)", en: "Ignaz Semmelweis and childbed fever in Vienna (1847)" },
  sum: { pt: "No Hospital Geral de Viena, as mães morriam muito mais na clínica dos médicos do que na das parteiras. Em 1847, Ignaz Semmelweis exigiu que os médicos lavassem as mãos com solução de cloro, e as mortes despencaram. Mesmo assim, as ideias dele foram rejeitadas por anos. O texto conta o caso e o que ele ainda ensina sobre evidência e resistência a mudanças.", en: "At the Vienna General Hospital, mothers died far more often in the doctors' clinic than in the midwives' clinic. In 1847, Ignaz Semmelweis made doctors wash their hands in a chlorine solution, and deaths fell sharply. Even so, his ideas were rejected for years. The text tells the story and what it still teaches about evidence and resistance to change." },
  tags: ["medicine", "medicina", "hand hygiene", "higiene das mãos", "Semmelweis", "puerperal fever", "febre puerperal", "infection control", "obstetrics", "obstetrícia", "history of medicine"],
  pro: "doctor",
  about: "about Ignaz Semmelweis and hand hygiene",
  vocabCheck: "Check my medical vocabulary: tell me if any term would sound wrong or unusual to an English-speaking doctor, and suggest the standard term.",
  styleCheck: "Comment on register and style: point out phrases that sound unnatural, too informal or translated from Portuguese, and suggest how a medical journal would phrase them.",
  sources: [
    ["PubMed Central — Semmelweis and the aetiology of puerperal sepsis (historical review)", "https://pmc.ncbi.nlm.nih.gov/articles/PMC2870773/"],
    ["PubMed Central — Semmelweis's studies of death in childbirth", "https://pmc.ncbi.nlm.nih.gov/articles/PMC3807776/"],
    ["PubMed Central — Semmelweis and puerperal mortality in Vienna", "https://pmc.ncbi.nlm.nih.gov/articles/PMC9203449/"],
    ["European Journal of Epidemiology — re-analysis of Semmelweis's data (2022)", "https://link.springer.com/article/10.1007/s10654-022-00871-8"],
    ["World Health Organization — Hand hygiene", "https://www.who.int/campaigns/world-hand-hygiene-day"],
  ],
  levels: {
    A2: {
      text: `
<h2>Clean hands save lives</h2>
<p>Today, every doctor washes their hands before they examine a patient. But 180 years ago, this was not normal.</p>
<p>In 1846, a young Hungarian doctor called Ignaz Semmelweis started to work at the big hospital in Vienna, Austria. The hospital had two maternity clinics, where women had their babies. In the first clinic, doctors and medical students helped the mothers. In the second clinic, midwives helped them. Many mothers in the first clinic got a terrible infection after the birth and died. In the second clinic, far fewer mothers died.</p>
<p>Semmelweis wanted to know why. He noticed that the doctors and students often came to the mothers straight from the autopsy room, where they examined dead bodies. They did not wash their hands. In 1847, Semmelweis told them to wash their hands in a chlorine solution before they touched a patient. Very quickly, the number of deaths in the first clinic fell.</p>
<p>But many doctors did not believe him. They did not want to hear that their own hands carried the disease. Semmelweis died in 1865. Only later did scientists discover germs and understand that he was right.</p>`,
      vocab: [["to examine a patient", "examinar um paciente"], ["maternity clinic", "maternidade, clínica obstétrica"], ["to have a baby", "dar à luz"], ["midwife (plural: midwives)", "parteira"], ["medical student", "estudante de medicina"], ["infection", "infecção"], ["birth", "parto, nascimento"], ["autopsy room", "sala de necropsia"], ["dead body", "cadáver"], ["chlorine solution", "solução de cloro"], ["germ", "germe, micróbio"]],
      task: {
        pt: `<p>Escreva de 3 a 5 frases em inglês sobre o texto. Responda: onde Semmelweis trabalhava? Qual era o problema na primeira clínica? O que ele pediu aos médicos?</p><p>Use o passado: <i>worked, noticed, told, fell</i>.</p>`,
        en: `<p>Write 3 to 5 sentences in English about the text. Answer: where did Semmelweis work? What was the problem in the first clinic? What did he ask the doctors to do?</p><p>Use the past: <i>worked, noticed, told, fell</i>.</p>` },
      ex: [
        [
          ["Semmelweis worked at a big hospital in ___.", ["Vienna", "Budapest", "Paris"], "Ele era húngaro, mas trabalhava em Viena.", "He was Hungarian, but he worked in Vienna."],
          ["In the second clinic, ___ helped the mothers.", ["midwives", "medical students", "nurses from another hospital"], "Na segunda clínica trabalhavam as parteiras.", "Midwives worked in the second clinic."],
          ["More mothers died in the ___ clinic.", ["first", "second", "new"], "A primeira clínica, dos médicos, tinha muito mais mortes.", "The first clinic, the doctors' clinic, had many more deaths."],
          ["The doctors often came from the ___ room.", ["autopsy", "waiting", "operating"], "Eles vinham direto da sala de necropsia.", "They came straight from the autopsy room."],
          ["After 1847, the number of deaths in the first clinic ___.", ["fell", "rose", "did not change"], "Com a lavagem das mãos, as mortes caíram.", "With handwashing, deaths fell."]
        ],
        [
          ["A woman who helps mothers when they have a baby is a ___.", ["midwife", "surgeon", "student"], "Midwife — parteira.", "Midwife — a person trained to help women give birth."],
          ["When germs enter the body and make it sick, we have an ___.", ["infection", "examination", "autopsy"], "Infection — infecção.", "Infection — a disease caused by germs."],
          ["The examination of a dead body is an ___.", ["autopsy", "infection", "operation"], "Autopsy — necropsia, autópsia.", "Autopsy — examining a dead body."],
          ["Very small living things that cause disease are ___.", ["germs", "midwives", "solutions"], "Germs — germes, micróbios.", "Germs — tiny organisms that cause disease."],
          ["Before a doctor touches a patient, he or she must ___ their hands.", ["wash", "break", "lose"], "Wash your hands — lavar as mãos.", "Wash your hands — clean them with water."]
        ],
        { lines: [
            "In 1846, Semmelweis started to work in a [[1]] clinic in Vienna. Many mothers died of an [[2]] after the birth.",
            "In the clinic of the [[3]], far fewer mothers died. Semmelweis noticed that the doctors came from the [[4]] room and did not wash their hands.",
            "He told them to wash their hands in a [[5]] solution, and the deaths [[6]]."
          ],
          bank: ["maternity", "infection", "midwives", "autopsy", "chlorine", "fell", "rose", "surgery", "sugar"],
          answers: { 1: "maternity", 2: "infection", 3: "midwives", 4: "autopsy", 5: "chlorine", 6: "fell" },
          why: {
            1: ["Maternity clinic — maternidade.", "Maternity clinic — where women have babies."],
            2: ["Die of an infection — morrer de uma infecção.", "Die of an infection."],
            3: ["Na clínica das parteiras morriam menos mães.", "Fewer mothers died in the midwives' clinic."],
            4: ["Eles vinham da sala de necropsia.", "They came from the autopsy room."],
            5: ["Chlorine solution — solução de cloro.", "Chlorine solution."],
            6: ["Fall, fell — cair (as mortes diminuíram).", "Fall, fell — go down."]
          } },
        { id: "past-simple", title: "The Story in the Past",
          ipt: "Escolha a forma certa do verbo em cada lacuna. A história está no passado.",
          ien: "Choose the correct form of the verb in each blank. The story is in the past.",
          lines: [
            "In 1846, Semmelweis [[1]] to work at the hospital in Vienna.",
            "Many mothers in the first clinic [[2]] after the birth.",
            "Semmelweis [[3]] that the doctors came from the autopsy room.",
            "He [[4]] them to wash their hands.",
            "Many doctors [[5]] believe him."
          ],
          opts: { 1: ["started", "starts", "starting"], 2: ["died", "dies", "dyed"], 3: ["noticed", "noticeed", "notice"], 4: ["told", "telled", "tells"], 5: ["did not", "do not", "not"] },
          answers: { 1: "started", 2: "died", 3: "noticed", 4: "told", 5: "did not" },
          why: {
            1: ["Verbo regular: -ED — started.", "Regular verb: -ED — started."],
            2: ["Die, died (morrer). Dyed é de dye (tingir).", "Die, died. Dyed comes from dye (change the color)."],
            3: ["Verbo terminado em E: só D — noticed.", "Verb ending in E: just add D — noticed."],
            4: ["Tell é irregular — tell, told, told.", "Tell is irregular — tell, told, told."],
            5: ["Negativa no passado: did not + verbo.", "Past negative: did not + verb."]
          } }
      ]
    },
    B1: {
      text: `
<h2>Ignaz Semmelweis: the numbers that nobody wanted to see</h2>
<p>In the 1840s, the Vienna General Hospital was one of the most important hospitals in Europe. It had two maternity clinics. In the First Clinic, mothers were cared for by doctors and medical students; in the Second Clinic, by midwives. The difference between them was shocking. From 1840 to 1846, around 10% of the mothers in the First Clinic died of puerperal fever, an infection after childbirth. In the Second Clinic, the rate was below 4%. Some women begged not to be sent to the First Clinic.</p>
<p>Ignaz Semmelweis, a young Hungarian doctor, became an assistant in the First Clinic in 1846. He tested several explanations and rejected them one by one. The answer came in 1847, after a colleague, Jakob Kolletschka, cut his finger during an autopsy and died with symptoms very similar to those of the mothers. Semmelweis concluded that "cadaveric particles" on the hands of doctors and students were carrying the disease from the autopsy room to the women.</p>
<p>In May 1847, he made everyone wash their hands in a solution of chlorinated lime before examining patients. The results were dramatic: by 1848, mortality in the First Clinic was about the same as in the Second Clinic.</p>
<p>However, many senior doctors refused to accept his conclusions. His explanation suggested that doctors themselves were causing the deaths, and there was not yet a theory of germs to support it. Semmelweis left Vienna in 1850 and continued his work in Budapest. He published his book in 1861, but he died in 1865 without seeing his ideas accepted. A few years later, the work of Louis Pasteur and Joseph Lister proved that he had been right.</p>`,
      vocab: [["to be cared for", "ser atendido"], ["shocking", "chocante"], ["puerperal fever", "febre puerperal"], ["childbirth", "parto"], ["to beg", "implorar"], ["assistant", "assistente (médico)"], ["explanation", "explicação"], ["colleague", "colega"], ["symptom", "sintoma"], ["cadaveric particles", "partículas cadavéricas"], ["chlorinated lime", "cal clorada (hipoclorito de cálcio)"], ["mortality", "mortalidade"], ["senior doctor", "médico sênior, chefe"], ["germ theory", "teoria dos germes"]],
      task: {
        pt: `<p>Escreva um parágrafo de 80 a 120 palavras em inglês. Explique, com as suas palavras, como Semmelweis descobriu a causa das mortes e por que tantos médicos não aceitaram as ideias dele. Termine com a sua opinião: isso ainda acontece na medicina hoje?</p><p>Dica: use conectores como <i>because, so, however, as a result</i>.</p>`,
        en: `<p>Write a paragraph of 80 to 120 words in English. Explain, in your own words, how Semmelweis found the cause of the deaths and why so many doctors did not accept his ideas. End with your opinion: does this still happen in medicine today?</p><p>Tip: use linking words such as <i>because, so, however, as a result</i>.</p>` },
      ex: [
        [
          ["From 1840 to 1846, about ___ of the mothers in the First Clinic died.", ["10%", "4%", "50%"], "Cerca de 10% na Primeira Clínica; menos de 4% na Segunda.", "About 10% in the First Clinic; below 4% in the Second."],
          ["Some women begged ___.", ["not to go to the First Clinic", "to see a doctor", "to stay at home"], "Elas imploravam para não ir para a Primeira Clínica.", "They begged not to be sent to the First Clinic."],
          ["Kolletschka died after he ___.", ["cut his finger during an autopsy", "examined a mother", "drank contaminated water"], "Ele se cortou numa necropsia e teve sintomas parecidos com os das mães.", "He cut himself during an autopsy and had symptoms like the mothers'."],
          ["By 1848, mortality in the First Clinic was ___.", ["about the same as in the Second Clinic", "higher than before", "zero"], "As taxas das duas clínicas ficaram parecidas.", "The two clinics had similar rates."],
          ["Semmelweis's ideas were confirmed by ___.", ["Pasteur and Lister", "Kolletschka", "the midwives"], "Pasteur e Lister provaram que ele tinha razão.", "Pasteur and Lister proved he was right."]
        ],
        { title: "Medical Vocabulary in Context",
          lines: [
            "Puerperal fever is an [[1]] that some women got after [[2]].",
            "Semmelweis studied the [[3]] rates of the two clinics and tested several [[4]].",
            "When his colleague died with similar [[5]], he understood the problem.",
            "He asked everyone to wash their hands before they [[6]] a patient."
          ],
          bank: ["infection", "childbirth", "mortality", "explanations", "symptoms", "examined", "surgery", "vaccine", "prescribed"],
          answers: { 1: "infection", 2: "childbirth", 3: "mortality", 4: "explanations", 5: "symptoms", 6: "examined" },
          why: {
            1: ["Infection — infecção.", "Infection — a disease caused by germs."],
            2: ["Childbirth — parto.", "Childbirth — the act of giving birth."],
            3: ["Mortality rate — taxa de mortalidade.", "Mortality rate — how many people die."],
            4: ["Explanations — explicações (hipóteses).", "Explanations — possible reasons."],
            5: ["Symptoms — sintomas.", "Symptoms — signs of a disease."],
            6: ["Examine a patient — examinar um paciente.", "Examine a patient."]
          } },
        { lines: [
            "The difference between the two clinics was very [[1]].",
            "Semmelweis made a careful [[2]] of the hospital's records.",
            "The results of handwashing were [[3]].",
            "Many doctors were [[4]] to change their habits.",
            "Semmelweis's book was [[5]] in 1861.",
            "Today, hand hygiene is one of the most [[6]] ways to prevent infections."
          ],
          hint: { 1: "SHOCK", 2: "ANALYZE", 3: "DRAMA", 4: "WILLING", 5: "PUBLICATION", 6: "EFFECT" },
          answers: { 1: "shocking", 2: "analysis", 3: "dramatic", 4: "unwilling", 5: "published", 6: "effective" },
          why: {
            1: ["Adjetivo de shock: -ING — shocking.", "Adjective from shock: -ING — shocking."],
            2: ["Substantivo de analyze — analysis.", "Noun from analyze — analysis."],
            3: ["Adjetivo de drama — dramatic.", "Adjective from drama — dramatic."],
            4: ["Prefixo un- para o contrário — unwilling.", "The prefix un- gives the opposite — unwilling."],
            5: ["Particípio de publish (voz passiva) — published.", "Past participle of publish (passive) — published."],
            6: ["Adjetivo de effect: -IVE — effective.", "Adjective from effect: -IVE — effective."]
          } },
        [
          ["The fact that some women begged not to go to the First Clinic suggests that ___.", ["people outside the hospital knew it was dangerous", "the First Clinic was more expensive", "the midwives were famous"], "A má fama da Primeira Clínica era conhecida.", "The First Clinic's bad reputation was well known."],
          ["Kolletschka's death was important because it ___.", ["gave Semmelweis the key to the problem", "closed the First Clinic", "proved germ theory"], "A morte do colega levou Semmelweis à explicação.", "His colleague's death led Semmelweis to the explanation."],
          ["Senior doctors probably found his idea hard to accept because ___.", ["it made them responsible for the deaths", "it was too expensive", "the midwives did not agree"], "A explicação dizia que os próprios médicos causavam as mortes.", "The explanation said the doctors themselves caused the deaths."],
          ["The last sentence suggests that Semmelweis ___.", ["was recognized only after his death", "worked with Pasteur", "changed his mind in Budapest"], "Pasteur e Lister o confirmaram anos depois da sua morte.", "Pasteur and Lister confirmed his ideas years after his death."]
        ]
      ]
    },
    B2: {
      text: `
<h2>Semmelweis: evidence against authority</h2>
<p>In the mid-nineteenth century, puerperal fever was one of the great killers of young women in European hospitals. At the Vienna General Hospital, the problem had a curious geography. Of its two maternity clinics, the First, where medical students and doctors were trained, had a maternal mortality rate of around 10% between 1840 and 1846; the Second, staffed by midwives, stayed below 4%. Women knew the difference, and some pleaded to be admitted to the Second Clinic instead.</p>
<p>Ignaz Semmelweis, appointed assistant in the First Clinic in 1846, approached the problem almost like an epidemiologist. He ruled out the usual suspects: overcrowding, the "atmospheric" influences then blamed for epidemics, even the position women gave birth in. The breakthrough came in 1847 when Jakob Kolletschka, a professor of forensic medicine, was accidentally cut with a student's scalpel during an autopsy and died of an illness strikingly similar to puerperal fever. Semmelweis reasoned that doctors and students, who went straight from dissecting corpses to examining women in labor, were carrying "cadaveric particles" on their hands.</p>
<p>From May 1847, everyone entering the ward had to scrub their hands in a solution of chlorinated lime. Mortality in the First Clinic dropped almost immediately, and in 1848 it was roughly the same as in the midwives' clinic.</p>
<p>Had the medical establishment embraced these findings, thousands of lives might have been saved. Instead, many of Semmelweis's superiors rejected them. His theory implied that physicians were responsible for their patients' deaths, it contradicted prevailing ideas about disease, and Semmelweis himself was slow to publish and quick to attack his critics. When he left Vienna in 1850, handwashing was relaxed and mortality rose again. His major work appeared only in 1861, four years before his death.</p>
<p>Vindication came with germ theory. Louis Pasteur showed that microorganisms cause infection, and from 1867 Joseph Lister introduced antiseptic surgery. Today the World Health Organization regards hand hygiene as one of the most effective measures against healthcare-associated infections — and the "Semmelweis reflex" has become a name for the instinct to reject evidence that contradicts established beliefs.</p>`,
      vocab: [["great killer", "grande causa de morte"], ["maternal mortality rate", "taxa de mortalidade materna"], ["staffed by", "com equipe de"], ["to plead", "suplicar"], ["to rule out", "descartar"], ["overcrowding", "superlotação"], ["breakthrough", "descoberta decisiva"], ["forensic medicine", "medicina legal"], ["scalpel", "bisturi"], ["to dissect a corpse", "dissecar um cadáver"], ["in labor", "em trabalho de parto"], ["ward", "enfermaria"], ["to scrub one's hands", "escovar as mãos"], ["medical establishment", "classe médica dominante"], ["prevailing ideas", "ideias predominantes"], ["vindication", "reconhecimento, reabilitação"], ["healthcare-associated infection", "infecção relacionada à assistência à saúde (IRAS)"]],
      task: {
        pt: `<p>Escreva de 150 a 200 palavras em inglês, em dois parágrafos.</p><ol><li>Resuma o caso: o problema, o raciocínio de Semmelweis e a reação dos colegas.</li><li>Dê a sua opinião: por que boas evidências às vezes demoram a mudar a prática clínica? Dê um exemplo, se conhecer um.</li></ol>`,
        en: `<p>Write 150 to 200 words in English, in two paragraphs.</p><ol><li>Summarize the case: the problem, Semmelweis's reasoning and his colleagues' reaction.</li><li>Give your opinion: why does good evidence sometimes take a long time to change clinical practice? Give an example if you know one.</li></ol>` },
      ex: [
        [
          ["The author says the problem had a \"curious geography\" because ___.", ["mortality depended on which clinic a woman entered", "most patients came from other countries", "the clinics were in different cities"], "A diferença entre as duas clínicas do mesmo hospital é o ponto.", "The difference between two clinics in the same hospital is the point."],
          ["Semmelweis approached the problem \"almost like an epidemiologist\" because he ___.", ["compared data and eliminated hypotheses", "studied germs under a microscope", "interviewed the midwives"], "Ele comparou taxas e descartou explicações uma a uma.", "He compared rates and ruled out explanations one by one."],
          ["Kolletschka's death mattered because ___.", ["his illness resembled puerperal fever", "he was Semmelweis's superior", "it happened in the Second Clinic"], "A doença do colega era muito parecida com a das mães.", "His illness was strikingly similar to the mothers'."],
          ["According to the text, one reason for the rejection of his ideas was ___.", ["Semmelweis's own behavior", "the high cost of chlorine", "a law against handwashing"], "Ele demorou a publicar e atacava os críticos.", "He was slow to publish and quick to attack critics."],
          ["After Semmelweis left Vienna, ___.", ["mortality went up again", "handwashing became law", "Lister replaced him"], "A lavagem foi relaxada e a mortalidade voltou a subir.", "Handwashing was relaxed and mortality rose again."]
        ],
        { lines: [
            "The First Clinic had a mortality rate of around 10%, [[1]] the Second stayed below 4%.",
            "Some women pleaded to be admitted to the Second Clinic [[2]].",
            "Semmelweis ruled [[3]] overcrowding and atmospheric influences.",
            "Kolletschka died of an illness strikingly similar [[4]] puerperal fever.",
            "Doctors went straight from dissecting corpses to examining women [[5]] labor.",
            "[[6]] the establishment embraced his findings, many lives might have been saved.",
            "His theory implied that physicians were responsible [[7]] their patients' deaths.",
            "Today, hand hygiene is regarded [[8]] one of the most effective measures against infection."
          ],
          answers: { 1: ["while", "whereas"], 2: "instead", 3: "out", 4: "to", 5: "in", 6: "Had", 7: "for", 8: "as" },
          why: {
            1: ["Conjunção de contraste — while, whereas.", "A conjunction of contrast — while, whereas."],
            2: ["Instead — em vez disso (no fim da frase).", "Instead — as an alternative."],
            3: ["Rule out — descartar.", "Rule out — exclude."],
            4: ["Similar to — parecido com.", "Similar to."],
            5: ["In labor — em trabalho de parto.", "In labor — giving birth."],
            6: ["Inversão condicional: Had + sujeito + particípio = If... had.", "Conditional inversion: Had + subject + participle = If... had."],
            7: ["Responsible for — responsável por.", "Responsible for."],
            8: ["Be regarded as — ser considerado.", "Be regarded as — be considered."]
          } },
        { lines: [
            "Puerperal fever was a major cause of death among young women in [[1]] hospitals.",
            "Semmelweis was [[2]] as an assistant in 1846.",
            "Kolletschka was [[3]] cut with a scalpel.",
            "The drop in mortality was almost [[4]].",
            "His conclusions [[5]] the prevailing ideas about disease.",
            "Germ theory brought him [[6]] years after his death."
          ],
          hint: { 1: "EUROPE", 2: "APPOINTMENT", 3: "ACCIDENT", 4: "IMMEDIATELY", 5: "CONTRADICTION", 6: "VINDICATE" },
          answers: { 1: "European", 2: "appointed", 3: "accidentally", 4: "immediate", 5: "contradicted", 6: "vindication" },
          why: {
            1: ["Adjetivo de Europe — European (com maiúscula).", "Adjective from Europe — European (capital letter)."],
            2: ["Particípio de appoint (passiva) — appointed.", "Past participle of appoint (passive) — appointed."],
            3: ["Advérbio de accident: -ALLY — accidentally.", "Adverb from accident: -ALLY — accidentally."],
            4: ["Adjetivo de immediately — immediate.", "Adjective from immediately — immediate."],
            5: ["Verbo de contradiction, no passado — contradicted.", "Verb from contradiction, in the past — contradicted."],
            6: ["Substantivo de vindicate: -ION — vindication.", "Noun from vindicate: -ION — vindication."]
          } },
        { lines: [
            ["The First Clinic had a much higher mortality rate than the Second.", "AS", "The Second Clinic's mortality rate was not nearly [[1]] the First's."],
            ["Semmelweis did not accept the idea that overcrowding was the cause.", "OUT", "Semmelweis [[2]] the cause."],
            ["Everyone had to wash their hands before entering the ward.", "REQUIRED", "Everyone [[3]] their hands before entering the ward."],
            ["Many doctors rejected his ideas because they contradicted prevailing beliefs.", "CONFLICT", "Many doctors rejected his ideas because they [[4]] prevailing beliefs."],
            ["His book was not published until 1861.", "ONLY", "His book [[5]] 1861."]
          ],
          answers: {
            1: ["as high as"],
            2: ["ruled out overcrowding as"],
            3: ["was required to wash"],
            4: ["were in conflict with", "came into conflict with"],
            5: ["was only published in", "only appeared in", "was published only in"]
          },
          why: {
            1: ["Comparação de igualdade negativa: not as... as.", "Negative comparison: not as... as."],
            2: ["Rule out something as — descartar algo como.", "Rule out something as."],
            3: ["Be required to + verbo — ser obrigado a.", "Be required to + verb."],
            4: ["Be in conflict with — estar em conflito com.", "Be in conflict with — contradict."],
            5: ["Only + data — só em (not... until).", "Only + date replaces not... until."]
          } }
      ]
    },
    C1: {
      text: `
<h2>The Semmelweis reflex: why sound evidence is not enough</h2>
<p>The story of Ignaz Semmelweis is usually told as a parable of genius ignored. The historical record supports a more instructive and less flattering reading, one that concerns not only the stubbornness of the medical establishment but also the conditions under which evidence persuades.</p>
<p>The data themselves were stark. Between 1840 and 1846, maternal mortality from puerperal fever in the First Obstetric Clinic of the Vienna General Hospital, where medical students trained, averaged roughly 10%, against under 4% in the Second Clinic, run by midwives. Appointed assistant in 1846, Semmelweis systematically excluded the explanations then in circulation — miasma, overcrowding, the fear supposedly induced by the priest's bell — and found his answer in the death of the forensic pathologist Jakob Kolletschka, whose fatal wound from an autopsy scalpel produced a picture indistinguishable from childbed fever. The inference was that "cadaveric particles" travelled on the hands of those who moved from the dissecting room to the labor ward. Chlorinated-lime handwashing, introduced in May 1847, brought mortality in the First Clinic into line with that of the Second within a year; when the practice lapsed after his departure in 1850, deaths rose once more.</p>
<p>Why, then, did the profession resist? Three factors stand out. First, the theory lacked a mechanism: without germ theory, "cadaveric particles" were an unverifiable abstraction, and his insistence that they were the sole cause of puerperal fever overreached the data. Second, the implication was intolerable to many — that physicians, not fate or foul air, were killing their patients. Third, Semmelweis communicated poorly. He delayed publishing for over a decade, left the dissemination of his findings largely to others, and responded to critics with open letters denouncing them as murderers. His treatise appeared only in 1861; he died in 1865, his work unrecognized.</p>
<p>It took Pasteur's microbiology and Lister's antiseptic surgery, from 1867 onwards, to supply the explanatory framework his statistics lacked. The lesson for contemporary medicine is not merely that experts can be wrong, but that the adoption of new practice depends on a plausible mechanism, on how the message is framed and on whether clinicians can accept its implications for their own conduct. That hand hygiene compliance in modern hospitals remains well below what guidelines require suggests the problem Semmelweis faced has not been entirely solved.</p>`,
      vocab: [["parable", "parábola"], ["flattering", "lisonjeiro"], ["stubbornness", "teimosia"], ["stark", "nítido, gritante"], ["to average", "ter média de"], ["miasma", "miasma"], ["forensic pathologist", "médico-legista"], ["indistinguishable", "indistinguível"], ["inference", "inferência"], ["labor ward", "sala de parto"], ["to bring into line with", "igualar a"], ["to lapse", "cair em desuso"], ["to overreach", "ir além (do que se sustenta)"], ["dissemination", "difusão"], ["treatise", "tratado"], ["explanatory framework", "arcabouço explicativo"], ["compliance", "adesão (a protocolos)"]],
      task: {
        pt: `<p>Escreva um ensaio curto, de 250 a 300 palavras, em inglês. Pergunta: o fracasso de Semmelweis foi mais culpa da classe médica ou dele mesmo?</p><p>Apresente os dois lados, use dados do texto, considere ao menos um contra-argumento e conclua com uma posição clara. Se quiser, relacione o caso a um exemplo atual de resistência a evidências na medicina. Use registro formal.</p>`,
        en: `<p>Write a short essay of 250 to 300 words in English. Question: was Semmelweis's failure more the fault of the medical establishment or of Semmelweis himself?</p><p>Present both sides, use data from the text, address at least one counterargument and end with a clear position. If you like, connect the case to a current example of resistance to evidence in medicine. Use a formal register.</p>` },
      about: "on whether Semmelweis's failure was the fault of the medical establishment or of Semmelweis himself",
      ex: [
        [
          ["The author's main purpose in the first paragraph is to ___.", ["challenge the usual heroic version of the story", "praise Semmelweis as a genius", "criticize Viennese midwives"], "O autor propõe uma leitura menos lisonjeira do que a parábola do gênio ignorado.", "The author proposes a less flattering reading than the parable of ignored genius."],
          ["The \"priest's bell\" is mentioned as ___.", ["one of the explanations Semmelweis excluded", "the cause of puerperal fever", "a symbol of the hospital"], "Era uma das explicações em circulação que ele descartou.", "It was one of the explanations in circulation that he excluded."],
          ["According to the text, Semmelweis's claim about the sole cause of the disease ___.", ["went further than his data allowed", "was fully proved by his statistics", "was accepted in Budapest"], "Overreached the data — foi além do que os dados sustentavam.", "Overreached the data — went beyond what the data supported."],
          ["The author describes Semmelweis's communication as ___.", ["counterproductive", "persuasive", "irrelevant"], "Demorou a publicar e chamou críticos de assassinos.", "He delayed publishing and called his critics murderers."],
          ["The final sentence implies that ___.", ["clinicians still do not wash their hands as often as they should", "hand hygiene is no longer necessary", "guidelines are too strict"], "A adesão à higiene das mãos continua abaixo do recomendado.", "Hand hygiene compliance is still below what guidelines require."]
        ],
        { lines: [
            "The historical record supports a reading [[1]] concerns not only the establishment but also the conditions of persuasion.",
            "Mortality in the First Clinic averaged roughly 10%, [[2]] under 4% in the Second.",
            "Kolletschka's wound produced a picture indistinguishable [[3]] childbed fever.",
            "Handwashing brought mortality in the First Clinic into line [[4]] that of the Second.",
            "When the practice lapsed after his departure, deaths rose [[5]] more.",
            "His insistence that the particles were the [[6]] cause of puerperal fever overreached the data.",
            "He left the dissemination of his findings largely [[7]] others.",
            "[[8]] hand hygiene compliance remains low suggests the problem has not been solved."
          ],
          answers: { 1: ["that", "which"], 2: "against", 3: "from", 4: "with", 5: "once", 6: ["sole", "only", "single"], 7: "to", 8: "That" },
          why: {
            1: ["Pronome relativo — that, which.", "Relative pronoun — that, which."],
            2: ["Against — em comparação com (contra).", "Against — compared with."],
            3: ["Indistinguishable from — indistinguível de.", "Indistinguishable from."],
            4: ["Bring into line with — igualar a.", "Bring into line with — make equal to."],
            5: ["Once more — mais uma vez.", "Once more — again."],
            6: ["Sole cause — causa única.", "Sole cause — the only cause."],
            7: ["Leave something to someone — deixar a cargo de.", "Leave something to someone."],
            8: ["That + oração como sujeito — o fato de que.", "That + clause as subject — the fact that."]
          } },
        { lines: [
            "The usual version of the story is less [[1]] than it appears.",
            "Semmelweis [[2]] excluded the explanations then in circulation.",
            "The data from the two clinics were [[3]] clear.",
            "The idea that doctors were killing their patients was [[4]] to many.",
            "His [[5]] to publish weakened his position.",
            "Lister's work supplied the [[6]] framework that Semmelweis's statistics lacked."
          ],
          hint: { 1: "INSTRUCT", 2: "SYSTEM", 3: "STRIKE", 4: "TOLERATE", 5: "RELUCTANT", 6: "EXPLAIN" },
          answers: { 1: "instructive", 2: "systematically", 3: "strikingly", 4: "intolerable", 5: "reluctance", 6: "explanatory" },
          why: {
            1: ["Adjetivo de instruct: -IVE — instructive.", "Adjective from instruct: -IVE — instructive."],
            2: ["Advérbio de system: -ATICALLY — systematically.", "Adverb from system: -ATICALLY — systematically."],
            3: ["Advérbio de strike: -INGLY — strikingly.", "Adverb from strike: -INGLY — strikingly."],
            4: ["Prefixo in- e sufixo -able — intolerable.", "Prefix in- and suffix -able — intolerable."],
            5: ["Substantivo de reluctant: -ANCE — reluctance.", "Noun from reluctant: -ANCE — reluctance."],
            6: ["Adjetivo de explain: -ATORY — explanatory.", "Adjective from explain: -ATORY — explanatory."]
          } },
        { lines: [
            ["The story is usually told as a parable of genius ignored.", "TENDS", "The story [[1]] as a parable of genius ignored."],
            ["Mortality in the First Clinic fell to the same level as in the Second within a year.", "LINE", "Within a year, mortality in the First Clinic was [[2]] the Second."],
            ["Semmelweis waited more than ten years before he published.", "OFF", "Semmelweis [[3]] more than ten years."],
            ["Without a mechanism, his theory was hard to accept.", "ABSENCE", "In [[4]] mechanism, his theory was hard to accept."],
            ["Physicians found it intolerable that they might be killing their patients.", "IDEA", "Physicians could not [[5]] they might be killing their patients."]
          ],
          answers: {
            1: ["tends to be told"],
            2: ["in line with that of", "in line with"],
            3: ["put off publishing for", "put off publication for"],
            4: ["the absence of a", "the absence of any"],
            5: ["tolerate the idea that", "bear the idea that", "accept the idea that", "stand the idea that"]
          },
          why: {
            1: ["Tend to be + particípio — costuma ser.", "Tend to be + participle — is usually."],
            2: ["In line with — no mesmo nível de.", "In line with — at the same level as."],
            3: ["Put off + -ing — adiar.", "Put off + -ing — postpone."],
            4: ["In the absence of — na ausência de.", "In the absence of — without."],
            5: ["Tolerate/bear the idea that — suportar a ideia de que.", "Tolerate/bear the idea that."]
          } }
      ]
    }
  }
};
