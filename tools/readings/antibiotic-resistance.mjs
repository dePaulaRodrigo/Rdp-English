export default {
  set: "antibiotic-resistance", area: "medicina", icon: "🦠", order: 151, year: 1928,
  title: "When Antibiotics Stop Working",
  sub: { pt: "Da penicilina de Fleming (1928) à resistência antimicrobiana hoje", en: "From Fleming's penicillin (1928) to antimicrobial resistance today" },
  sum: { pt: "Alexander Fleming descobriu a penicilina em 1928 e, ao receber o Nobel em 1945, avisou que o mau uso criaria bactérias resistentes. Hoje, a resistência antimicrobiana causa mais de um milhão de mortes por ano. O texto explica como a resistência surge, o que dizem os números da OMS e de estudos recentes e como o Brasil controla a venda de antibióticos.", en: "Alexander Fleming discovered penicillin in 1928 and, when he received the Nobel Prize in 1945, warned that misuse would create resistant bacteria. Today, antimicrobial resistance causes more than a million deaths a year. The text explains how resistance develops, what WHO figures and recent studies say, and how Brazil controls the sale of antibiotics." },
  tags: ["medicine", "medicina", "antibiotics", "antibióticos", "antimicrobial resistance", "resistência antimicrobiana", "penicillin", "penicilina", "Fleming", "WHO", "OMS", "Anvisa", "stewardship"],
  pro: "doctor",
  about: "about antibiotic resistance",
  vocabCheck: "Check my medical vocabulary: tell me if any term would sound wrong or unusual to an English-speaking doctor, and suggest the standard term.",
  styleCheck: "Comment on register and style: point out phrases that sound unnatural, too informal or translated from Portuguese, and suggest how a medical journal would phrase them.",
  sources: [
    ["Alexander Fleming — Nobel Lecture, 1945 (NobelPrize.org)", "https://www.nobelprize.org/prizes/medicine/1945/fleming/lecture/"],
    ["World Health Organization — Antimicrobial resistance (fact sheet)", "https://www.who.int/news-room/fact-sheets/detail/antimicrobial-resistance"],
    ["The Lancet (via EurekAlert) — 39 million deaths from antibiotic-resistant infections estimated by 2050", "https://www.eurekalert.org/news-releases/1057804"],
    ["University of Oxford — 1.27 million deaths in 2019 from antibiotic-resistant infections", "https://www.ox.ac.uk/news/2022-01-20-estimated-12-million-people-died-2019-antibiotic-resistant-bacterial-infections"],
    ["Anvisa — RDC nº 20/2011, controle de antimicrobianos (Diário Oficial, via CFF)", "https://www.cff.org.br/sistemas/geral/revista/pdf/131/004a005_antimicrobianos.pdf"],
  ],
  levels: {
    A2: {
      text: `
<h2>A lucky accident</h2>
<p>In 1928, a Scottish scientist called Alexander Fleming came back to his laboratory in London after a holiday. On one of his plates of bacteria, a mold was growing. Around the mold, there were no bacteria. The mold was killing them. Fleming called the substance from the mold penicillin.</p>
<p>About fifteen years later, other scientists found a way to make a lot of penicillin. It was one of the first antibiotics used on a large scale, and it saved millions of lives. In 1945, Fleming won the Nobel Prize. But in his Nobel speech, he gave a warning: if people use too little penicillin, or use it in the wrong way, the bacteria can learn to survive.</p>
<p>He was right. Today, many bacteria are resistant to antibiotics. This means the medicines do not kill them anymore. According to scientists, resistant infections kill more than a million people every year.</p>
<p>What can we do? Doctors must prescribe antibiotics only when they are necessary. Patients must take the full treatment and never buy antibiotics without a prescription. In Brazil, pharmacies keep a copy of the prescription when they sell antibiotics.</p>`,
      vocab: [["scientist", "cientista"], ["laboratory", "laboratório"], ["plate", "placa (de cultura)"], ["bacteria (singular: bacterium)", "bactérias"], ["mold", "mofo, bolor"], ["to kill", "matar"], ["antibiotic", "antibiótico"], ["on a large scale", "em grande escala"], ["warning", "aviso, alerta"], ["to survive", "sobreviver"], ["resistant", "resistente"], ["to prescribe", "receitar"], ["prescription", "receita (médica)"], ["pharmacy", "farmácia"]],
      task: {
        pt: `<p>Escreva de 3 a 5 frases em inglês sobre o texto. Responda: como Fleming descobriu a penicilina? Qual foi o aviso dele? O que médicos e pacientes devem fazer hoje?</p><p>Use o passado para a história e <i>must</i> ou <i>should</i> para os conselhos.</p>`,
        en: `<p>Write 3 to 5 sentences in English about the text. Answer: how did Fleming discover penicillin? What was his warning? What should doctors and patients do today?</p><p>Use the past for the story and <i>must</i> or <i>should</i> for the advice.</p>` },
      ex: [
        [
          ["Fleming found the mold after a ___.", ["holiday", "conference", "long illness"], "Ele voltou de férias e encontrou o mofo.", "He came back from a holiday and found the mold."],
          ["Around the mold, there were no ___.", ["bacteria", "cells", "plates"], "O mofo matava as bactérias ao redor.", "The mold killed the bacteria around it."],
          ["Penicillin was used on a large scale about ___ years after 1928.", ["fifteen", "fifty", "two"], "Cerca de quinze anos depois.", "About fifteen years later."],
          ["In his Nobel speech, Fleming gave a ___.", ["warning", "new medicine", "prize to another scientist"], "Ele alertou para o mau uso.", "He warned about misuse."],
          ["In Brazil, pharmacies keep a copy of the ___.", ["prescription", "medicine box", "patient's passport"], "A farmácia retém uma via da receita.", "The pharmacy keeps a copy of the prescription."]
        ],
        [
          ["A medicine that kills bacteria is an ___.", ["antibiotic", "vitamin", "vaccine"], "Antibiotic — antibiótico.", "Antibiotic — a medicine against bacteria."],
          ["A paper from the doctor that lets you buy a medicine is a ___.", ["prescription", "warning", "plate"], "Prescription — receita médica.", "Prescription — a doctor's written order."],
          ["When bacteria are not killed by a medicine, they are ___.", ["resistant", "lucky", "large"], "Resistant — resistente.", "Resistant — not affected."],
          ["To continue to live is to ___.", ["survive", "prescribe", "grow"], "Survive — sobreviver.", "Survive — stay alive."],
          ["When a doctor writes the name of a medicine for you, he or she ___ it.", ["prescribes", "survives", "discovers"], "Prescribe — receitar.", "Prescribe — order a medicine."]
        ],
        { lines: [
            "In 1928, Fleming saw that a [[1]] was killing bacteria. He called the substance [[2]].",
            "In 1945, he won the Nobel Prize and gave a [[3]] about the wrong use of antibiotics.",
            "Today, many bacteria are [[4]], so the medicines do not kill them. Doctors must [[5]] antibiotics only when necessary, and patients must take the full [[6]]."
          ],
          bank: ["mold", "penicillin", "warning", "resistant", "prescribe", "treatment", "vitamin", "weak", "sell"],
          answers: { 1: "mold", 2: "penicillin", 3: "warning", 4: "resistant", 5: "prescribe", 6: "treatment" },
          why: {
            1: ["Mold — mofo, bolor.", "Mold — a fungus that grows on things."],
            2: ["O nome da substância é penicilina.", "The substance was called penicillin."],
            3: ["Give a warning — fazer um alerta.", "Give a warning."],
            4: ["Resistant — resistente.", "Resistant — not killed by the medicine."],
            5: ["Prescribe — receitar.", "Prescribe — order a medicine."],
            6: ["The full treatment — o tratamento completo.", "The full treatment."]
          } },
        { id: "must-should", title: "Advice and Rules: must, mustn't, should",
          ipt: "Escolha a forma certa em cada lacuna. Must = obrigação; mustn't = proibição; should = conselho.",
          ien: "Choose the correct form in each blank. Must = obligation; mustn't = prohibition; should = advice.",
          lines: [
            "Patients [[1]] stop the treatment when they feel better; they must finish it.",
            "You [[2]] ask your doctor if you really need an antibiotic.",
            "Pharmacies [[3]] keep a copy of the prescription.",
            "People [[4]] give their antibiotics to friends.",
            "Everyone [[5]] wash their hands often to prevent infections."
          ],
          opts: { 1: ["mustn't", "must", "should"], 2: ["should", "mustn't", "shoulds"], 3: ["must", "mustn't", "musts"], 4: ["mustn't", "must", "don't must"], 5: ["should", "shoulds", "should to"] },
          answers: { 1: "mustn't", 2: "should", 3: "must", 4: "mustn't", 5: "should" },
          why: {
            1: ["Mustn't — é proibido parar antes do fim.", "Mustn't — stopping early is not allowed."],
            2: ["Should — conselho.", "Should — advice."],
            3: ["Must — obrigação da lei.", "Must — a legal obligation."],
            4: ["Mustn't — proibição. Nunca don't must.", "Mustn't — prohibition. Never don't must."],
            5: ["Should + verbo, sem to e sem -s.", "Should + verb, without to or -s."]
          } }
      ]
    },
    B1: {
      text: `
<h2>Fleming's warning</h2>
<p>In September 1928, Alexander Fleming returned to his laboratory at St Mary's Hospital in London after a summer holiday. He noticed that one of his culture plates of <i>Staphylococcus</i> bacteria had been contaminated by a mold, and that the bacteria around the mold had died. He named the active substance penicillin and published his findings in 1929. However, it was very difficult to produce in large quantities. Only in the 1940s did a team at Oxford, led by Howard Florey and Ernst Chain, turn penicillin into a practical medicine. Fleming, Florey and Chain shared the Nobel Prize in 1945.</p>
<p>In his Nobel lecture, Fleming warned that it was easy to make bacteria resistant in the laboratory by exposing them to doses too small to kill them, and that the same could happen in the body. A patient who took too little penicillin might not only fail to cure his infection but also create resistant microbes that could infect other people.</p>
<p>Eight decades later, his warning has become one of the biggest problems in global health. The World Health Organization (WHO) considers antimicrobial resistance one of the top threats to public health. A major study estimated that, in 2019, resistant bacterial infections directly caused 1.27 million deaths and contributed to almost 5 million. Researchers expect the problem to grow if nothing changes.</p>
<p>The main causes are well known: antibiotics prescribed for viral infections such as colds, patients who stop their treatment early, and the heavy use of antibiotics in farm animals. Brazil has tried to reduce misuse. Since 2010, pharmacies have had to keep a copy of the prescription when they sell an antibiotic, and the prescription is only valid for ten days.</p>`,
      vocab: [["culture plate", "placa de cultura"], ["contaminated", "contaminado"], ["active substance", "princípio ativo"], ["findings", "resultados, descobertas"], ["to expose to", "expor a"], ["dose", "dose"], ["to cure", "curar"], ["microbe", "micróbio"], ["global health", "saúde global"], ["antimicrobial resistance", "resistência antimicrobiana"], ["threat", "ameaça"], ["to contribute to", "contribuir para"], ["viral infection", "infecção viral"], ["cold", "resfriado"], ["farm animals", "animais de criação"], ["misuse", "mau uso"], ["valid", "válido"]],
      task: {
        pt: `<p>Escreva um parágrafo de 80 a 120 palavras em inglês. Explique, com as suas palavras, o aviso de Fleming e as principais causas da resistência hoje. Termine com a sua opinião: as regras brasileiras para a venda de antibióticos são suficientes?</p><p>Dica: use conectores como <i>because, so, however, as a result</i>.</p>`,
        en: `<p>Write a paragraph of 80 to 120 words in English. Explain, in your own words, Fleming's warning and the main causes of resistance today. End with your opinion: are Brazil's rules for selling antibiotics enough?</p><p>Tip: use linking words such as <i>because, so, however, as a result</i>.</p>` },
      ex: [
        [
          ["Fleming's culture plate had been contaminated by a ___.", ["mold", "virus", "chemical"], "Um mofo contaminou a placa.", "A mold contaminated the plate."],
          ["Penicillin became a practical medicine thanks to a team at ___.", ["Oxford", "St Mary's Hospital", "the WHO"], "Florey e Chain, em Oxford, nos anos 1940.", "Florey and Chain, at Oxford, in the 1940s."],
          ["Fleming warned that small doses could ___.", ["make bacteria resistant", "cure infections faster", "cause allergies"], "Doses pequenas demais criam resistência.", "Doses too small create resistance."],
          ["In 2019, resistant infections directly caused about ___ deaths.", ["1.27 million", "5 million", "39 million"], "1,27 milhão diretamente; quase 5 milhões associadas.", "1.27 million directly; almost 5 million associated."],
          ["In Brazil, an antibiotic prescription is valid for ___.", ["ten days", "one month", "one year"], "A receita vale dez dias.", "The prescription is valid for ten days."]
        ],
        { title: "Medical Vocabulary in Context",
          lines: [
            "Antibiotics do not work against [[1]] infections such as colds.",
            "When bacteria survive a medicine, they become [[2]].",
            "Taking a [[3]] that is too small can help bacteria survive.",
            "The WHO says resistance is one of the top [[4]] to public health.",
            "Doctors should only [[5]] antibiotics when they are really needed.",
            "Patients should never stop their treatment early, even if their [[6]] disappear."
          ],
          bank: ["viral", "resistant", "dose", "threats", "prescribe", "symptoms", "bacterial", "vaccines", "cure"],
          answers: { 1: "viral", 2: "resistant", 3: "dose", 4: "threats", 5: "prescribe", 6: "symptoms" },
          why: {
            1: ["Viral infection — infecção viral (antibiótico não age).", "Viral infection — antibiotics do not work."],
            2: ["Become resistant — tornar-se resistente.", "Become resistant."],
            3: ["Dose — dose.", "Dose — an amount of medicine."],
            4: ["Threat to — ameaça a.", "Threat to — danger to."],
            5: ["Prescribe — receitar.", "Prescribe — order a medicine."],
            6: ["Symptoms — sintomas.", "Symptoms — signs of illness."]
          } },
        { lines: [
            "Fleming noticed that the plate was [[1]].",
            "The [[2]] of penicillin was very difficult at first.",
            "Small doses can make bacteria [[3]] to antibiotics.",
            "Antimicrobial resistance is a serious [[4]] problem.",
            "Many antibiotics are used [[5]] in farm animals.",
            "The new rules aim to reduce the [[6]] of antibiotics."
          ],
          hint: { 1: "CONTAMINATION", 2: "PRODUCE", 3: "RESIST", 4: "GLOBE", 5: "NECESSARY", 6: "USE" },
          answers: { 1: "contaminated", 2: "production", 3: "resistant", 4: "global", 5: "unnecessarily", 6: "misuse" },
          why: {
            1: ["Particípio de contaminate — contaminated.", "Past participle of contaminate — contaminated."],
            2: ["Substantivo de produce: -TION — production.", "Noun from produce: -TION — production."],
            3: ["Adjetivo de resist: -ANT — resistant.", "Adjective from resist: -ANT — resistant."],
            4: ["Adjetivo de globe: -AL — global.", "Adjective from globe: -AL — global."],
            5: ["Prefixo un- e sufixo -ly — unnecessarily.", "Prefix un- and suffix -ly — unnecessarily."],
            6: ["Prefixo mis- (errado) — misuse.", "The prefix mis- (wrongly) — misuse."]
          } },
        [
          ["The text suggests that Fleming's discovery ___.", ["was partly a matter of chance", "was planned for many years", "was made at Oxford"], "O mofo contaminou a placa por acaso, durante as férias.", "The mold contaminated the plate by chance during his holiday."],
          ["Fleming's warning was based on ___.", ["what he had seen in the laboratory", "statistics from the WHO", "complaints from patients"], "Ele viu bactérias ficarem resistentes no laboratório.", "He had seen bacteria become resistant in the laboratory."],
          ["Prescribing antibiotics for colds is a problem because ___.", ["antibiotics do not act on viruses", "colds are always serious", "it is too expensive"], "Resfriados são virais; o antibiótico só cria resistência.", "Colds are viral; the antibiotic only creates resistance."],
          ["The Brazilian rule that a prescription is valid for only ten days probably aims to ___.", ["stop people from reusing old prescriptions", "make doctors work more", "help pharmacies sell more"], "Evita que a receita seja usada de novo depois.", "It stops the prescription from being used again later."]
        ]
      ]
    },
    B2: {
      text: `
<h2>The resistance Fleming predicted</h2>
<p>The discovery of penicillin is one of medicine's best-known stories. Returning from holiday in September 1928, Alexander Fleming found that a mold had contaminated a culture plate of <i>Staphylococcus</i> at St Mary's Hospital in London, and that the bacteria surrounding it had been destroyed. Fleming published his observation in 1929, but purifying the substance proved beyond him. It was Howard Florey, Ernst Chain and their colleagues at Oxford who, from 1939 onwards, turned penicillin into a drug that could be mass-produced. The three men shared the 1945 Nobel Prize in Physiology or Medicine.</p>
<p>Fleming used his Nobel lecture to issue a warning that now reads like a prophecy. He pointed out that bacteria could easily be made resistant in the laboratory by exposing them to concentrations too low to kill them, and he feared that the same would happen when the drug became widely available and people treated themselves carelessly, taking too little for too short a time.</p>
<p>The mechanism he described is natural selection in action. In any large bacterial population, a few organisms may carry mutations or acquire genes that allow them to survive a given antibiotic. Every exposure kills the susceptible bacteria and leaves the resistant ones to multiply — and, since bacteria can exchange genetic material, to pass that resistance on.</p>
<p>The scale of the problem is now considerable. The Global Research on Antimicrobial Resistance (GRAM) project estimated that bacterial resistance directly caused 1.27 million deaths in 2019 and was associated with 4.95 million. A follow-up study published in <i>The Lancet</i> in 2024 projected more than 39 million deaths directly attributable to resistance between 2025 and 2050 unless action is taken. The World Health Organization lists antimicrobial resistance among the top global threats to public health.</p>
<p>The drivers are well documented: unnecessary prescriptions, incomplete courses of treatment, over-the-counter sales and the routine use of antibiotics in livestock. Countries have responded with stewardship programs and tighter regulation. In Brazil, rules introduced by Anvisa in 2010 and updated in 2011 require pharmacies to retain a copy of every antibiotic prescription, which is valid for only ten days.</p>`,
      vocab: [["to purify", "purificar"], ["to prove beyond someone", "ficar além da capacidade de alguém"], ["to mass-produce", "produzir em massa"], ["to issue a warning", "fazer um alerta"], ["prophecy", "profecia"], ["natural selection", "seleção natural"], ["mutation", "mutação"], ["to acquire genes", "adquirir genes"], ["susceptible", "sensível, suscetível"], ["to multiply", "multiplicar-se"], ["genetic material", "material genético"], ["follow-up study", "estudo de acompanhamento"], ["attributable to", "atribuível a"], ["driver", "fator, causa"], ["course of treatment", "ciclo de tratamento"], ["over-the-counter", "sem receita (venda livre)"], ["livestock", "gado, animais de criação"], ["stewardship program", "programa de uso racional (stewardship)"], ["to retain", "reter"]],
      task: {
        pt: `<p>Escreva de 150 a 200 palavras em inglês, em dois parágrafos.</p><ol><li>Explique, com as suas palavras, como a resistência surge e por que ela é uma ameaça global.</li><li>Dê a sua opinião: quem tem mais responsabilidade pelo problema — médicos, pacientes, a indústria ou a agropecuária? O que deveria mudar?</li></ol>`,
        en: `<p>Write 150 to 200 words in English, in two paragraphs.</p><ol><li>Explain, in your own words, how resistance develops and why it is a global threat.</li><li>Give your opinion: who is most responsible for the problem — doctors, patients, industry or agriculture? What should change?</li></ol>` },
      ex: [
        [
          ["According to the text, Fleming's main limitation was that he ___.", ["could not purify penicillin", "did not publish his discovery", "worked alone at Oxford"], "Purificar a substância ficou além dele.", "Purifying the substance proved beyond him."],
          ["The author says Fleming's warning \"reads like a prophecy\" because ___.", ["what he predicted has happened", "it was written in religious language", "nobody understood it"], "O que ele previu se concretizou.", "What he predicted has come true."],
          ["Every exposure to an antibiotic ___.", ["favors the resistant bacteria", "kills all bacteria equally", "creates new antibiotics"], "Mata as sensíveis e deixa as resistentes se multiplicarem.", "It kills the susceptible ones and lets the resistant ones multiply."],
          ["The 39 million figure refers to ___.", ["projected deaths between 2025 and 2050", "deaths in 2019", "patients treated with penicillin"], "Projeção de mortes de 2025 a 2050.", "Projected deaths from 2025 to 2050."],
          ["The Brazilian rules described in the text target ___.", ["the sale of antibiotics in pharmacies", "the use of antibiotics in livestock", "hospital stewardship programs"], "Retenção da receita nas farmácias.", "Retaining prescriptions in pharmacies."]
        ],
        { lines: [
            "Fleming found that the bacteria surrounding the mold [[1]] been destroyed.",
            "It was Florey and Chain [[2]] turned penicillin into a drug that could be mass-produced.",
            "Bacteria could be made resistant [[3]] exposing them to low concentrations.",
            "He feared people would take too little [[4]] too short a time.",
            "A few organisms may carry mutations that allow them to survive a [[5]] antibiotic.",
            "Since bacteria can exchange genetic material, they can pass resistance [[6]].",
            "More than 39 million deaths are projected [[7]] action is taken.",
            "Pharmacies must retain a copy of every prescription, [[8]] is valid for only ten days."
          ],
          answers: { 1: "had", 2: ["who", "that"], 3: "by", 4: "for", 5: "given", 6: "on", 7: "unless", 8: "which" },
          why: {
            1: ["Past perfect: had been destroyed.", "Past perfect: had been destroyed."],
            2: ["Frase clivada: It was X who/that...", "Cleft sentence: It was X who/that..."],
            3: ["By + -ing — por meio de.", "By + -ing — by means of."],
            4: ["For too short a time — por tempo curto demais.", "For too short a time."],
            5: ["A given + substantivo — um determinado.", "A given + noun — a particular."],
            6: ["Pass on — transmitir.", "Pass on — transmit."],
            7: ["Unless — a menos que.", "Unless — except if."],
            8: ["Which, depois de vírgula, sobre a receita.", "Which, after a comma, referring to the prescription."]
          } },
        { lines: [
            "Purifying the substance proved [[1]] for Fleming.",
            "Fleming's warning was remarkably [[2]].",
            "Self-medication is often done [[3]].",
            "Each exposure eliminates the [[4]] bacteria.",
            "Resistance is a major cause of [[5]] worldwide.",
            "Stewardship programs promote the [[6]] use of antibiotics."
          ],
          hint: { 1: "POSSIBLE", 2: "PROPHECY", 3: "CARE", 4: "SUSCEPTIBILITY", 5: "MORTAL", 6: "RESPONSIBILITY" },
          answers: { 1: "impossible", 2: "prophetic", 3: "carelessly", 4: "susceptible", 5: "mortality", 6: "responsible" },
          why: {
            1: ["Prefixo im- — impossible.", "The prefix im- — impossible."],
            2: ["Adjetivo de prophecy — prophetic.", "Adjective from prophecy — prophetic."],
            3: ["Care + -less + -ly — carelessly.", "Care + -less + -ly — carelessly."],
            4: ["Adjetivo de susceptibility — susceptible.", "Adjective from susceptibility — susceptible."],
            5: ["Substantivo de mortal: -ITY — mortality.", "Noun from mortal: -ITY — mortality."],
            6: ["Adjetivo de responsibility — responsible.", "Adjective from responsibility — responsible."]
          } },
        { lines: [
            ["Fleming was unable to purify penicillin.", "BEYOND", "Purifying penicillin [[1]] Fleming."],
            ["The Oxford team, not Fleming, made penicillin a practical drug.", "WAS", "It [[2]] that made penicillin a practical drug."],
            ["Unless action is taken, deaths will rise.", "TAKEN", "Deaths will rise if [[3]]."],
            ["People treat themselves carelessly, so resistance spreads.", "RESULT", "Resistance spreads [[4]] careless self-treatment."],
            ["Pharmacies have to keep a copy of the prescription.", "REQUIRED", "Pharmacies [[5]] a copy of the prescription."]
          ],
          answers: {
            1: ["proved beyond", "was beyond", "proved to be beyond"],
            2: ["was the Oxford team"],
            3: ["no action is taken", "action is not taken"],
            4: ["as a result of"],
            5: ["are required to keep", "are required to retain"]
          },
          why: {
            1: ["Be/prove beyond someone — ficar além da capacidade de alguém.", "Be/prove beyond someone — be too difficult for them."],
            2: ["Frase clivada: It was X that...", "Cleft sentence: It was X that..."],
            3: ["If + negativa equivale a unless.", "If + negative is the same as unless."],
            4: ["As a result of — em consequência de.", "As a result of."],
            5: ["Be required to — ser obrigado a.", "Be required to."]
          } }
      ]
    },
    C1: {
      text: `
<h2>Fleming's prophecy and the slow pandemic</h2>
<p>When Alexander Fleming accepted his share of the 1945 Nobel Prize in Physiology or Medicine, the drug that bore his name was barely a decade into clinical use and already celebrated as a miracle. Fleming chose to temper the celebration. He had shown, he told his audience, that bacteria could readily be trained to resist penicillin in the laboratory by exposure to sublethal concentrations, and he foresaw the same happening in patients once the drug was sold freely and taken in inadequate doses. The careless self-medicator, he suggested, might bear moral responsibility not only for his own treatment failure but for the death of another person infected with the resistant strain.</p>
<p>Eight decades on, the prediction has been borne out on a scale Fleming could hardly have imagined. Antimicrobial resistance is sometimes called a "slow pandemic": less visible than an outbreak, but relentless. The first comprehensive estimate, from the GRAM project, attributed 1.27 million deaths in 2019 directly to bacterial resistance and associated it with 4.95 million. A 2024 analysis in <i>The Lancet</i> projected over 39 million directly attributable deaths between 2025 and 2050 in the absence of intervention, with the steepest increases among older adults. The World Health Organization counts resistance among the foremost threats to global health and development, and the World Bank has warned of trillions of dollars in economic losses.</p>
<p>The biology is unforgiving. Wherever antibiotics are used, susceptible organisms are eliminated and resistant variants — arising through mutation or acquired through horizontal gene transfer — are selected for. Every prescription therefore carries an externality: the benefit accrues to the individual patient, while part of the cost, in the form of diminished efficacy, is borne by society at large. This is precisely why market forces alone have failed to solve the problem. Overuse in human medicine and agriculture accelerates resistance, while the commercial incentives to develop new antibiotics are weak, since novel agents are typically held in reserve and sold in small volumes.</p>
<p>Policy responses accordingly operate on several fronts: surveillance, infection prevention, hospital stewardship programs, limits on agricultural use and new financing models for drug development. Brazil offers an example at the point of sale. Following Anvisa resolutions of 2010 and 2011, pharmacies must retain a copy of every antibiotic prescription, valid for ten days, a measure aimed at curbing self-medication. Such rules address one link in the chain; whether they can keep pace with bacterial evolution is another matter. Fleming's warning, in short, was not about a single drug but about the fragility of a resource that every user depletes.</p>`,
      vocab: [["to temper", "moderar"], ["sublethal concentration", "concentração subletal"], ["to foresee", "prever"], ["self-medicator", "quem se automedica"], ["strain", "cepa"], ["to be borne out", "confirmar-se"], ["relentless", "implacável, incessante"], ["comprehensive estimate", "estimativa abrangente"], ["unforgiving", "implacável"], ["horizontal gene transfer", "transferência horizontal de genes"], ["to be selected for", "ser favorecido pela seleção"], ["externality", "externalidade"], ["to accrue", "reverter (em benefício)"], ["diminished efficacy", "eficácia reduzida"], ["held in reserve", "mantido como reserva"], ["surveillance", "vigilância (epidemiológica)"], ["point of sale", "ponto de venda"], ["to curb", "conter, coibir"], ["to keep pace with", "acompanhar o ritmo de"], ["to deplete", "esgotar"]],
      task: {
        pt: `<p>Escreva um ensaio curto, de 250 a 300 palavras, em inglês. Pergunta: os antibióticos devem ser tratados como um recurso comum, com regras mais rígidas de uso, mesmo que isso limite a autonomia de médicos e pacientes?</p><p>Use a ideia de externalidade do texto, considere ao menos um contra-argumento (por exemplo, o acesso em regiões pobres) e conclua com uma posição clara. Use registro formal.</p>`,
        en: `<p>Write a short essay of 250 to 300 words in English. Question: should antibiotics be treated as a common resource, with stricter rules on their use, even if this limits the autonomy of doctors and patients?</p><p>Use the text's idea of an externality, address at least one counterargument (for example, access in poor regions) and end with a clear position. Use a formal register.</p>` },
      about: "on whether antibiotics should be treated as a common resource with stricter rules on their use",
      ex: [
        [
          ["Fleming used his Nobel lecture to ___.", ["warn against overconfidence in penicillin", "describe the Oxford team's work in detail", "ask for more research funding"], "Ele moderou a celebração com um alerta.", "He tempered the celebration with a warning."],
          ["Resistance is called a \"slow pandemic\" because it is ___.", ["less visible but constant", "caused by a virus", "limited to a few countries"], "Menos visível que um surto, mas incessante.", "Less visible than an outbreak, but relentless."],
          ["The idea of an \"externality\" means that ___.", ["society pays part of the cost of each prescription", "antibiotics are imported", "patients pay twice for medicines"], "O benefício é do paciente; parte do custo é da sociedade.", "The benefit goes to the patient; part of the cost falls on society."],
          ["According to the text, companies have little interest in new antibiotics because ___.", ["new drugs are kept in reserve and sold in small quantities", "governments forbid their sale", "they are too easy to develop"], "Novos antibióticos ficam de reserva e vendem pouco.", "Novel agents are held in reserve and sold in small volumes."],
          ["The author's view of the Brazilian rules is ___.", ["cautious: they help but are only part of the answer", "enthusiastic: they solve the problem", "hostile: they should be abolished"], "Atacam um elo da cadeia; se bastam é outra questão.", "They address one link in the chain; whether that is enough is another matter."]
        ],
        { lines: [
            "The drug that bore his name was [[1]] a decade into clinical use.",
            "Fleming chose to temper the celebration [[2]] than join it.",
            "He foresaw the same happening [[3]] the drug was sold freely.",
            "The prediction has been borne out on a scale Fleming could [[4]] have imagined.",
            "Over 39 million deaths are projected in the [[5]] of intervention.",
            "The benefit accrues to the patient, [[6]] part of the cost is borne by society.",
            "This is precisely [[7]] market forces alone have failed to solve the problem.",
            "Whether such rules can keep [[8]] with bacterial evolution is another matter."
          ],
          answers: { 1: "barely", 2: "rather", 3: ["once", "when"], 4: "hardly", 5: "absence", 6: ["while", "whereas"], 7: "why", 8: "pace" },
          why: {
            1: ["Barely — mal, apenas.", "Barely — only just."],
            2: ["Rather than — em vez de.", "Rather than — instead of."],
            3: ["Once — assim que, quando.", "Once — as soon as."],
            4: ["Could hardly — mal poderia.", "Could hardly — almost could not."],
            5: ["In the absence of — na ausência de.", "In the absence of — without."],
            6: ["Contraste — while, whereas.", "Contrast — while, whereas."],
            7: ["This is why — é por isso que.", "This is why."],
            8: ["Keep pace with — acompanhar o ritmo de.", "Keep pace with."]
          } },
        { lines: [
            "Fleming showed that bacteria could [[1]] be made resistant.",
            "He feared that patients would take the drug in [[2]] doses.",
            "Resistance has grown [[3]] since the 1940s.",
            "Resistant variants arise through [[4]] or gene transfer.",
            "Overuse leads to the [[5]] efficacy of existing drugs.",
            "The rules aim to curb [[6]] in Brazil."
          ],
          hint: { 1: "READY", 2: "ADEQUATE", 3: "RELENT", 4: "MUTATE", 5: "DIMINISH", 6: "MEDICATE" },
          answers: { 1: "readily", 2: "inadequate", 3: "relentlessly", 4: "mutation", 5: "diminished", 6: ["self-medication", "selfmedication", "self medication"] },
          why: {
            1: ["Advérbio de ready — readily (facilmente).", "Adverb from ready — readily."],
            2: ["Prefixo in- — inadequate.", "The prefix in- — inadequate."],
            3: ["Relent + -less + -ly — relentlessly.", "Relent + -less + -ly — relentlessly."],
            4: ["Substantivo de mutate: -ION — mutation.", "Noun from mutate: -ION — mutation."],
            5: ["Particípio usado como adjetivo — diminished.", "Past participle used as an adjective — diminished."],
            6: ["Self- + medicate + -ion — self-medication.", "Self- + medicate + -ion — self-medication."]
          } },
        { lines: [
            ["Penicillin had been in clinical use for only about ten years.", "BARELY", "Penicillin was [[1]] into clinical use."],
            ["Fleming's prediction has proved correct.", "BORNE", "Fleming's prediction [[2]]."],
            ["If nothing is done, over 39 million people may die.", "ABSENCE", "Over 39 million people may die [[3]] action."],
            ["Society bears part of the cost.", "BORNE", "Part of the cost [[4]] society."],
            ["It is not certain that such rules will keep up with bacterial evolution.", "MATTER", "Whether such rules will keep up with bacterial evolution [[5]]."]
          ],
          answers: {
            1: ["barely a decade", "barely ten years"],
            2: ["has been borne out"],
            3: ["in the absence of"],
            4: ["is borne by"],
            5: ["is another matter", "is a different matter", "is quite another matter"]
          },
          why: {
            1: ["Barely + período — mal (completava).", "Barely + period of time."],
            2: ["Be borne out — confirmar-se (present perfect passivo).", "Be borne out — prove true (present perfect passive)."],
            3: ["In the absence of — na ausência de.", "In the absence of."],
            4: ["Passiva de bear — is borne by.", "Passive of bear — is borne by."],
            5: ["Be another matter — ser outra história.", "Be another matter — be a separate question."]
          } }
      ]
    }
  }
};
