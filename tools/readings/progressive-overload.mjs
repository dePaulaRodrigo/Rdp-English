export default {
  set: "progressive-overload", area: "saude", icon: "🏋️", order: 431, year: 1945,
  title: "From a Calf to a Bull",
  sub: { pt: "Thomas DeLorme (1945) e o princípio da sobrecarga progressiva", en: "Thomas DeLorme (1945) and the principle of progressive overload" },
  sum: { pt: "Uma lenda grega conta que Milo de Crotona carregava um bezerro todos os dias até o animal virar um touro. Em 1945, o médico do exército americano Thomas DeLorme transformou essa intuição em método: séries de exercícios com pesos que aumentam conforme o corpo se adapta. A ideia mudou a fisioterapia, a musculação e o trabalho dos personal trainers.", en: "A Greek legend says that Milo of Croton carried a calf every day until the animal became a bull. In 1945, the US Army doctor Thomas DeLorme turned that intuition into a method: sets of exercises with weights that increase as the body adapts. The idea changed physical therapy, weight training and the work of personal trainers." },
  tags: ["health", "saúde", "fitness", "personal trainer", "strength training", "musculação", "treino de força", "progressive overload", "sobrecarga progressiva", "DeLorme", "sets and reps", "séries e repetições", "rehabilitation", "reabilitação"],
  pro: "personal trainer",
  about: "about progressive overload and strength training",
  vocabCheck: "Check my fitness vocabulary: tell me if any term would sound wrong or unusual to an English-speaking personal trainer, and suggest the standard term.",
  styleCheck: "Comment on register and style: point out phrases that sound unnatural, too informal or translated from Portuguese, and suggest how a fitness publication would phrase them.",
  sources: [
    ["Todd, J. S., Shurley, J. P. & Todd, T. C. — Thomas L. DeLorme and the Science of Progressive Resistance Exercise (Journal of Strength and Conditioning Research, 2012)", "https://pubmed.ncbi.nlm.nih.gov/22592167/"],
    ["DeLorme, T. L. — Restoration of muscle power by heavy-resistance exercises (1945), summary (Coaching Science Abstracts, San Diego State University)", "https://coachsci.sdsu.edu/csa/vol141/delorme.htm"],
    ["Science from Strength: Thomas L. DeLorme and the Medical Acceptance of Progressive Resistance Exercise (Iron Game History, University of Texas at Austin)", "https://www.scribd.com/document/531420137/IGH1204-1301p68"],
  ],
  levels: {
    A2: {
      text: `
<h2>A little heavier every time</h2>
<p>There is an old story from ancient Greece. A young man called Milo wanted to be very strong. Every day, he picked up a baby cow, a calf, and carried it on his shoulders. The calf grew a little every day, and Milo got a little stronger every day. After four years, the calf was a big bull — and Milo could still carry it! It is only a legend, but it shows an important idea.</p>
<p>In 1944, an American army doctor, Thomas DeLorme, worked in a hospital in Chicago. There were many soldiers with injured legs and knees. At that time, most doctors used light exercises for a long time. Recovery was very slow.</p>
<p>DeLorme had a different idea. As a child, he was sick, and lifting weights helped him get strong again. So he asked the soldiers to lift heavy weights, but only a few times — about ten repetitions — and to add more weight when the exercise became easy. The soldiers got stronger much faster.</p>
<p>DeLorme called his method "progressive resistance exercise". Today we call the idea "progressive overload": to get stronger, your muscles need a little more work over time. Personal trainers use this idea every day. They also know that the body needs rest to recover.</p>`,
      vocab: [["ancient", "antigo"], ["strong", "forte"], ["to pick up", "levantar, pegar"], ["calf", "bezerro"], ["shoulders", "ombros"], ["bull", "touro"], ["legend", "lenda"], ["army", "exército"], ["injured", "machucado, lesionado"], ["knee", "joelho"], ["recovery", "recuperação"], ["to lift weights", "levantar pesos"], ["repetition", "repetição"], ["muscle", "músculo"], ["rest", "descanso"]],
      task: {
        pt: `<p>Escreva de 3 a 5 frases em inglês sobre o texto. Responda: o que a lenda de Milo mostra? O que DeLorme mudou nos exercícios dos soldados? Você pratica algum exercício? Ele fica mais difícil com o tempo?</p><p>Use o passado simples para a história e o presente simples para você.</p>`,
        en: `<p>Write 3 to 5 sentences in English about the text. Answer: what does Milo's legend show? What did DeLorme change in the soldiers' exercises? Do you do any exercise? Does it get harder over time?</p><p>Use the past simple for the story and the present simple for yourself.</p>` },
      ex: [
        [
          ["Every day, Milo carried ___.", ["a calf", "a horse", "a stone"], "Um bezerro.", "A calf."],
          ["DeLorme worked in a hospital in ___.", ["Chicago", "Athens", "London"], "Chicago.", "Chicago."],
          ["Before DeLorme, recovery was slow because doctors used ___.", ["light exercises for a long time", "heavy weights", "no exercise"], "Exercícios leves por muito tempo.", "Light exercises for a long time."],
          ["DeLorme asked soldiers to add more weight when ___.", ["the exercise became easy", "they felt tired", "it was Monday"], "O exercício ficava fácil.", "The exercise became easy."],
          ["According to the text, the body also needs ___.", ["rest to recover", "more weight every day", "only light exercise"], "Descanso para se recuperar.", "Rest to recover."]
        ],
        [
          ["A baby cow is a ___.", ["calf", "bull", "legend"], "Calf — bezerro.", "Calf."],
          ["The part of the leg in the middle is the ___.", ["knee", "shoulder", "muscle"], "Knee — joelho.", "Knee."],
          ["An old story that may not be true is a ___.", ["legend", "recovery", "repetition"], "Legend — lenda.", "Legend."],
          ["Hurt in an accident or in sport means ___.", ["injured", "strong", "ancient"], "Injured — lesionado.", "Injured."],
          ["Doing an exercise one time is one ___.", ["repetition", "rest", "army"], "Repetition — repetição.", "Repetition."]
        ],
        { lines: [
            "Milo carried a calf every day, and he got [[1]] as it grew.",
            "DeLorme asked injured soldiers to lift [[2]] weights about ten times.",
            "When the exercise became easy, they added more [[3]].",
            "Today we call this progressive [[4]]. Muscles need more [[5]] over time, but the body also needs [[6]]."
          ],
          bank: ["stronger", "heavy", "weight", "overload", "work", "rest", "weaker", "light", "sugar"],
          answers: { 1: "stronger", 2: "heavy", 3: "weight", 4: "overload", 5: "work", 6: "rest" },
          why: {
            1: ["Get stronger — ficar mais forte.", "Get stronger."],
            2: ["Heavy weights — pesos pesados.", "Heavy weights."],
            3: ["Add more weight.", "Add more weight."],
            4: ["Progressive overload.", "Progressive overload."],
            5: ["More work — mais trabalho.", "More work."],
            6: ["Rest — descanso.", "Rest."]
          } },
        { id: "get-comparative", title: "Getting Stronger: get + Comparative",
          ipt: "Escolha a forma correta. Para falar de mudança, use get + comparativo: get stronger (ficar mais forte), get easier (ficar mais fácil).",
          ien: "Choose the correct form. To talk about change, use get + comparative: get stronger, get easier.",
          lines: [
            "Every day, Milo got a little [[1]].",
            "After some weeks, the exercise got [[2]].",
            "The calf got [[3]] every day.",
            "With heavy weights, the soldiers got better [[4]].",
            "If you don't rest, training gets [[5]], not better."
          ],
          opts: { 1: ["stronger", "more strong", "strongest"], 2: ["easier", "more easy", "easyer"], 3: ["heavier", "more heavy", "heavyer"], 4: ["faster", "more fast", "fastly"], 5: ["worse", "badder", "more bad"] },
          answers: { 1: "stronger", 2: "easier", 3: "heavier", 4: "faster", 5: "worse" },
          why: {
            1: ["Strong → stronger.", "Strong → stronger."],
            2: ["Easy → easier (y vira i).", "Easy → easier (y → i)."],
            3: ["Heavy → heavier.", "Heavy → heavier."],
            4: ["Fast → faster.", "Fast → faster."],
            5: ["Bad → worse (irregular).", "Bad → worse (irregular)."]
          } }
      ]
    },
    B1: {
      text: `
<h2>Thomas DeLorme and the birth of "sets and reps"</h2>
<p>The idea that muscles grow stronger when they are gradually given more work is very old. Ancient writers told the story of Milo of Croton, a famous wrestler of the sixth century BC, who supposedly carried a calf every day until it became a fully grown bull. But for most of the twentieth century, doctors were suspicious of heavy lifting. Many believed it was bad for the heart and that it made people slow and "muscle-bound".</p>
<p>Thomas DeLorme disagreed. As a boy he had suffered from rheumatic fever, and he had used weight training to rebuild his strength. In 1944 he joined the US Army as a doctor and was sent to a military hospital in Chicago full of soldiers with knee and leg injuries. The standard treatment used light exercises with many repetitions, and recovery could take months.</p>
<p>DeLorme tried the opposite approach. His patients lifted heavy loads for a small number of repetitions, and the weight was increased as they became stronger. The results were so good that the method was quickly adopted by military and civilian hospitals. In 1945 he published his findings, and over the next few years he simplified the program: three sets of ten repetitions, with the weight increasing from the first set to the third, based on the heaviest load the patient could lift ten times — the "ten-repetition maximum".</p>
<p>DeLorme called his approach "progressive resistance exercise". Its key insight — that strength develops mainly by increasing the load, not just the number of repetitions — is now known as progressive overload. Modern personal trainers apply it in many ways: adding weight, repetitions or sets, slowing the movement, or reducing rest time. They also plan easier weeks, because adaptation happens during recovery, not during the workout itself.</p>`,
      vocab: [["gradually", "gradualmente"], ["wrestler", "lutador (de luta livre)"], ["supposedly", "supostamente"], ["fully grown", "adulto, totalmente crescido"], ["suspicious of", "desconfiado de"], ["muscle-bound", "travado pelos músculos"], ["rheumatic fever", "febre reumática"], ["to rebuild", "reconstruir"], ["standard treatment", "tratamento padrão"], ["load", "carga"], ["to adopt", "adotar"], ["civilian", "civil"], ["set", "série"], ["repetition maximum", "repetição máxima"], ["insight", "percepção, ideia-chave"], ["adaptation", "adaptação"], ["workout", "treino"]],
      task: {
        pt: `<p>Escreva um parágrafo de 80 a 120 palavras em inglês. Explique, com as suas palavras, o que é a sobrecarga progressiva e como DeLorme a usou. Depois descreva três formas diferentes de aplicar esse princípio num treino (com pesos, corrida, ioga ou outro esporte).</p><p>Dica: use <i>by + -ing</i> (\"by adding weight\", \"by running longer\").</p>`,
        en: `<p>Write a paragraph of 80 to 120 words in English. Explain, in your own words, what progressive overload is and how DeLorme used it. Then describe three different ways to apply this principle in training (weights, running, yoga or another sport).</p><p>Tip: use <i>by + -ing</i> ("by adding weight", "by running longer").</p>` },
      ex: [
        [
          ["Milo of Croton was a famous ___.", ["wrestler", "doctor", "farmer"], "Lutador.", "Wrestler."],
          ["Many doctors in the 20th century believed heavy lifting ___.", ["was bad for the heart", "was the best therapy", "was only for women"], "Fazia mal ao coração.", "Was bad for the heart."],
          ["DeLorme trusted weight training because ___.", ["it had helped him recover as a boy", "the army ordered it", "he was a wrestler"], "Ajudou-o a se recuperar quando menino.", "It helped him recover as a boy."],
          ["The \"ten-repetition maximum\" is ___.", ["the heaviest load you can lift ten times", "ten sets of one repetition", "the lightest weight"], "A maior carga levantada dez vezes.", "The heaviest load lifted ten times."],
          ["According to the text, adaptation happens ___.", ["during recovery", "during the workout", "only at night"], "Durante a recuperação.", "During recovery."]
        ],
        { title: "Fitness Vocabulary in Context",
          lines: [
            "Heavy lifting was said to make people \"muscle-[[1]]\".",
            "The standard [[2]] used light exercises.",
            "DeLorme's patients lifted heavy [[3]].",
            "His simplified program had three [[4]] of ten repetitions.",
            "Strength develops mainly by increasing the load: this is progressive [[5]].",
            "Trainers also plan easier weeks for [[6]]."
          ],
          bank: ["bound", "treatment", "loads", "sets", "overload", "recovery", "free", "breakfast", "games"],
          answers: { 1: "bound", 2: "treatment", 3: "loads", 4: "sets", 5: "overload", 6: "recovery" },
          why: {
            1: ["Muscle-bound — travado pelos músculos.", "Muscle-bound."],
            2: ["Standard treatment.", "Standard treatment."],
            3: ["Loads — cargas.", "Loads."],
            4: ["Sets — séries.", "Sets."],
            5: ["Progressive overload.", "Progressive overload."],
            6: ["Recovery — recuperação.", "Recovery."]
          } },
        { lines: [
            "Muscles grow when they get more work [[1]].",
            "Milo [[2]] carried a calf every day.",
            "Doctors were [[3]] of heavy lifting.",
            "His results led to a fast [[4]] of the method.",
            "The method was used in [[5]] hospitals too.",
            "The body's [[6]] happens during rest."
          ],
          hint: { 1: "GRADUAL", 2: "SUPPOSE", 3: "SUSPICION", 4: "ADOPT", 5: "CIVIL", 6: "ADAPT" },
          answers: { 1: "gradually", 2: "supposedly", 3: "suspicious", 4: "adoption", 5: "civilian", 6: "adaptation" },
          why: {
            1: ["Advérbio de gradual — gradually.", "Adverb from gradual — gradually."],
            2: ["Advérbio — supposedly (supostamente).", "Adverb — supposedly."],
            3: ["Adjetivo de suspicion — suspicious.", "Adjective from suspicion — suspicious."],
            4: ["Substantivo de adopt — adoption.", "Noun from adopt — adoption."],
            5: ["Adjetivo — civilian (civil, não militar).", "Adjective — civilian."],
            6: ["Substantivo de adapt — adaptation.", "Noun from adapt — adaptation."]
          } },
        [
          ["The Milo story is a good example of progressive overload because ___.", ["the load grew slowly as he got stronger", "he trained only once", "he rested for four years"], "A carga crescia aos poucos.", "The load grew slowly."],
          ["The war probably helped DeLorme's method spread because ___.", ["hospitals needed faster recovery for many patients", "soldiers liked sports", "weights were cheap"], "Hospitais precisavam de recuperação mais rápida.", "Hospitals needed faster recovery."],
          ["Light exercises with many repetitions mainly develop ___ rather than maximum strength.", ["endurance", "flexibility", "speed"], "Resistência muscular.", "Endurance."],
          ["Trainers plan easier weeks because ___.", ["the body adapts while it recovers", "clients get bored", "gyms close"], "O corpo se adapta durante a recuperação.", "The body adapts while recovering."]
        ]
      ]
    },
    B2: {
      text: `
<h2>Progressive resistance: how a wartime doctor rewrote the rules of training</h2>
<p>Strength coaches like to trace their craft back to Milo of Croton, the Olympic wrestler of the sixth century BC who, according to legend, shouldered a newborn calf every day until he was carrying a full-grown bull. The parable captures a principle every lifter knows intuitively: the body adapts to the demands placed on it, and continued progress requires those demands to rise. Yet for much of the modern era, medicine regarded heavy resistance training with suspicion, associating it with strain on the heart, loss of flexibility and the dreaded condition of being "muscle-bound".</p>
<p>The turning point came in a crowded military hospital. In 1944, Thomas DeLorme, a young army physician who had overcome a childhood bout of rheumatic fever partly through weightlifting, was assigned to the orthopaedic section of Gardiner General Hospital in Chicago. Wards were overflowing with servicemen recovering from knee injuries, and conventional rehabilitation — light, high-repetition exercise — was painfully slow. DeLorme reversed the logic. He had patients lift the heaviest load they could manage for about ten repetitions and increased the resistance as they grew stronger. Recovery times fell markedly, and the approach was soon adopted throughout military and civilian physical therapy.</p>
<p>In his 1945 paper, DeLorme argued that strength is built by increasing load rather than repetitions, and that endurance and power should be trained as distinct qualities. His original protocol involved a large number of sets, but by 1948 he and his colleague Arthur Watkins had condensed it into the formula that gym-goers still recognize: three sets of ten, performed at progressively heavier percentages of the ten-repetition maximum, which was reassessed regularly so that the load kept pace with the patient's progress.</p>
<p>Today "progressive overload" is a foundational concept for personal trainers, though its application has become far more nuanced. Load is only one variable; volume, frequency, tempo, range of motion and rest intervals can all be manipulated. Good programming also recognizes that adaptation occurs during recovery, so periods of reduced intensity are built in to avoid stagnation and injury. And because clients differ in age, training history and goals, the rate of progression must be individualized — a far cry from the one-size-fits-all regimens DeLorme set out to replace.</p>`,
      vocab: [["to trace back to", "remontar a"], ["craft", "ofício"], ["to shoulder", "carregar nos ombros"], ["parable", "parábola"], ["intuitively", "intuitivamente"], ["strain", "esforço, tensão"], ["dreaded", "temido"], ["bout", "crise, episódio"], ["orthopaedic", "ortopédico"], ["ward", "enfermaria"], ["overflowing", "superlotado"], ["markedly", "acentuadamente"], ["protocol", "protocolo"], ["to condense", "condensar"], ["to reassess", "reavaliar"], ["to keep pace with", "acompanhar o ritmo de"], ["nuanced", "matizado, sutil"], ["tempo", "cadência"], ["range of motion", "amplitude de movimento"], ["stagnation", "estagnação"], ["a far cry from", "muito diferente de"], ["one-size-fits-all", "padronizado, igual para todos"]],
      task: {
        pt: `<p>Escreva de 150 a 200 palavras em inglês, em dois parágrafos.</p><ol><li>Explique o que DeLorme mudou na reabilitação e por que isso funcionou.</li><li>Como personal trainer (real ou imaginário), descreva como você aplicaria a sobrecarga progressiva para dois clientes muito diferentes — por exemplo, um iniciante de 60 anos e um atleta de 25.</li></ol>`,
        en: `<p>Write 150 to 200 words in English, in two paragraphs.</p><ol><li>Explain what DeLorme changed in rehabilitation and why it worked.</li><li>As a personal trainer (real or imaginary), describe how you would apply progressive overload for two very different clients — for example, a 60-year-old beginner and a 25-year-old athlete.</li></ol>` },
      ex: [
        [
          ["Medicine viewed heavy resistance training with suspicion because it was associated with ___.", ["strain on the heart and loss of flexibility", "weight loss", "better sleep"], "Esforço cardíaco e perda de flexibilidade.", "Heart strain and loss of flexibility."],
          ["The turning point happened in ___.", ["a crowded military hospital", "an Olympic stadium", "a university lab"], "Num hospital militar lotado.", "A crowded military hospital."],
          ["DeLorme \"reversed the logic\" by using ___.", ["heavy loads with few repetitions", "light loads with many repetitions", "no weights"], "Cargas pesadas, poucas repetições.", "Heavy loads, few reps."],
          ["The ten-repetition maximum was reassessed regularly so that ___.", ["the load kept pace with progress", "patients could rest", "doctors could publish"], "A carga acompanhasse o progresso.", "The load kept pace with progress."],
          ["Modern programming includes periods of reduced intensity to ___.", ["avoid stagnation and injury", "save money", "make training boring"], "Evitar estagnação e lesões.", "Avoid stagnation and injury."]
        ],
        { lines: [
            "Coaches like to trace their craft back [[1]] Milo of Croton.",
            "The body adapts to the demands placed [[2]] it.",
            "Medicine associated heavy training [[3]] strain on the heart.",
            "Wards were overflowing [[4]] servicemen.",
            "He had patients lift the heaviest load they [[5]] manage.",
            "Strength is built by increasing load rather [[6]] repetitions.",
            "The load kept pace [[7]] the patient's progress.",
            "This is a far cry [[8]] one-size-fits-all regimens."
          ],
          answers: { 1: "to", 2: "on", 3: "with", 4: "with", 5: "could", 6: "than", 7: "with", 8: "from" },
          why: {
            1: ["Trace back to.", "Trace back to."],
            2: ["Demands placed on.", "Demands placed on."],
            3: ["Associate X with Y.", "Associate X with Y."],
            4: ["Overflowing with.", "Overflowing with."],
            5: ["Could manage — conseguiam.", "Could manage."],
            6: ["Rather than.", "Rather than."],
            7: ["Keep pace with.", "Keep pace with."],
            8: ["A far cry from.", "A far cry from."]
          } },
        { lines: [
            "Every lifter understands the principle [[1]].",
            "Being muscle-bound was a [[2]] condition.",
            "Recovery times fell [[3]].",
            "Endurance and power are [[4]] qualities.",
            "Programming has become more [[5]].",
            "Reduced intensity helps avoid [[6]]."
          ],
          hint: { 1: "INTUITION", 2: "DREAD", 3: "MARK", 4: "DISTINCTION", 5: "NUANCE", 6: "STAGNATE" },
          answers: { 1: "intuitively", 2: "dreaded", 3: "markedly", 4: "distinct", 5: "nuanced", 6: "stagnation" },
          why: {
            1: ["Advérbio de intuitive — intuitively.", "Adverb — intuitively."],
            2: ["Particípio como adjetivo — dreaded.", "Participle as adjective — dreaded."],
            3: ["Advérbio de marked — markedly.", "Adverb — markedly."],
            4: ["Adjetivo de distinction — distinct.", "Adjective — distinct."],
            5: ["Adjetivo -ed — nuanced.", "-ed adjective — nuanced."],
            6: ["Substantivo de stagnate — stagnation.", "Noun from stagnate — stagnation."]
          } },
        { lines: [
            ["Strength coaches say their craft began with Milo of Croton.", "TRACE", "Strength coaches [[1]] to Milo of Croton."],
            ["Medicine linked heavy lifting to strain on the heart.", "ASSOCIATED", "Medicine [[2]] strain on the heart."],
            ["The load increased at the same rate as the patient's progress.", "PACE", "The load [[3]] the patient's progress."],
            ["They made the original protocol much shorter.", "CONDENSED", "They [[4]] protocol."],
            ["Modern training is very different from one-size-fits-all regimens.", "CRY", "Modern training is [[5]] one-size-fits-all regimens."]
          ],
          answers: {
            1: ["trace their craft back"],
            2: ["associated heavy lifting with"],
            3: ["kept pace with"],
            4: ["condensed the original"],
            5: ["a far cry from"]
          },
          why: {
            1: ["Trace something back to.", "Trace something back to."],
            2: ["Associate X with Y.", "Associate X with Y."],
            3: ["Keep pace with.", "Keep pace with."],
            4: ["Condense the original.", "Condense the original."],
            5: ["A far cry from.", "A far cry from."]
          } }
      ]
    },
    C1: {
      text: `
<h2>Overload, adaptation and the medicalization of strength</h2>
<p>The principle of progressive overload is so embedded in contemporary training culture that it is easy to forget how recently it acquired scientific respectability. The intuition is ancient — the legend of Milo of Croton, the sixth-century-BC wrestler who carried a calf daily until it had grown into a bull, encapsulates it neatly — but for the first half of the twentieth century the medical establishment regarded heavy resistance exercise with considerable wariness. Physicians warned of cardiac strain, hernias and a loss of speed and suppleness; weightlifting was the province of circus strongmen and a small subculture of enthusiasts rather than of clinicians.</p>
<p>That changed largely through the work of Thomas L. DeLorme. Having rebuilt his own constitution after childhood rheumatic fever with the help of barbells, DeLorme arrived at Gardiner General Hospital in Chicago in 1944 to find its orthopaedic wards overwhelmed by servicemen with knee and leg injuries and its rehabilitation protocols, based on light, high-repetition work, conspicuously ineffective. His alternative — multiple sets of the heaviest load a patient could lift ten times, with the resistance raised as capacity increased — produced faster functional recovery and, crucially, demonstrable gains in muscle size and strength. Published in 1945, his results were rapidly incorporated into military and then civilian physical therapy. By 1948, with Arthur Watkins, he had streamlined the protocol into three sets of ten at ascending fractions of the ten-repetition maximum, coining the term "progressive resistance exercise".</p>
<p>Beyond the specific formula, DeLorme's lasting contribution was conceptual. He distinguished strength from endurance as adaptations elicited by different stimuli — heavy loads for the former, high repetitions for the latter — and he embedded measurement in the training process itself, recalibrating loads against a regularly reassessed maximum. In doing so he helped transform strength training from folk practice into a quantifiable, prescribable intervention, laying the groundwork for later exercise physiology and, eventually, for the professionalization of strength coaching and personal training.</p>
<p>Contemporary practice has refined rather than overturned his insight. Overload is now understood as a manipulation of multiple variables — load, volume, frequency, tempo, exercise selection and rest — orchestrated through periodized programs that alternate phases of accumulation and recovery. The emphasis on recovery reflects a fuller understanding of adaptation as a process that unfolds after, not during, the training stimulus, and of the risks of chronic under-recovery. Perhaps most significantly, the evidence that resistance training benefits older adults, people with chronic conditions and those recovering from injury has inverted the caution of DeLorme's era: what was once considered dangerous is now widely recommended, provided that progression is gradual, supervised where necessary and tailored to the individual.</p>`,
      vocab: [["embedded", "enraizado, incorporado"], ["respectability", "respeitabilidade"], ["to encapsulate", "sintetizar"], ["wariness", "cautela, desconfiança"], ["hernia", "hérnia"], ["suppleness", "flexibilidade"], ["the province of", "o domínio de"], ["constitution", "constituição física"], ["barbell", "barra (de musculação)"], ["conspicuously", "visivelmente"], ["demonstrable", "demonstrável"], ["to streamline", "simplificar, otimizar"], ["ascending", "crescente"], ["to elicit", "provocar, suscitar"], ["to recalibrate", "recalibrar"], ["folk practice", "prática popular"], ["prescribable", "prescritível"], ["to orchestrate", "orquestrar"], ["periodized", "periodizado"], ["under-recovery", "recuperação insuficiente"], ["to invert", "inverter"], ["tailored", "sob medida"]],
      task: {
        pt: `<p>Escreva um ensaio curto, de 250 a 300 palavras, em inglês. Pergunta: o treino de força passou de \"perigoso\" a \"recomendado\" em menos de um século. O que essa mudança ensina sobre a relação entre prática popular, ciência e recomendações profissionais?</p><p>Use o caso DeLorme, discuta ao menos um contra-argumento e conclua com uma posição clara. Use registro formal.</p>`,
        en: `<p>Write a short essay of 250 to 300 words in English. Question: strength training went from "dangerous" to "recommended" in less than a century. What does this shift teach us about the relationship between folk practice, science and professional recommendations?</p><p>Use the DeLorme case, address at least one counterargument and end with a clear position. Use a formal register.</p>` },
      about: "on what the shift in attitudes toward strength training teaches about folk practice, science and professional advice",
      ex: [
        [
          ["The author says progressive overload acquired scientific respectability ___.", ["relatively recently", "in ancient Greece", "only in the 21st century"], "Relativamente há pouco tempo.", "Relatively recently."],
          ["Before DeLorme, weightlifting was mainly associated with ___.", ["circus strongmen and enthusiasts", "doctors", "Olympic champions"], "Fortões de circo e entusiastas.", "Circus strongmen and enthusiasts."],
          ["DeLorme's results were important because they showed ___.", ["faster recovery and measurable gains in strength", "that heavy lifting was dangerous", "that rest was unnecessary"], "Recuperação mais rápida e ganhos mensuráveis.", "Faster recovery and measurable gains."],
          ["DeLorme's conceptual contribution included ___.", ["distinguishing strength from endurance", "inventing the barbell", "eliminating measurement"], "Distinguir força de resistência.", "Distinguishing strength from endurance."],
          ["Modern practice has ___ DeLorme's insight.", ["refined rather than overturned", "completely rejected", "ignored"], "Refinado, não derrubado.", "Refined, not overturned."],
          ["The author's final point is that resistance training is now ___.", ["widely recommended, with gradual and tailored progression", "only for young athletes", "considered dangerous again"], "Amplamente recomendado, com progressão gradual.", "Widely recommended, gradually."]
        ],
        { lines: [
            "The principle is so embedded in training culture [[1]] it is easy to forget its history.",
            "The legend of Milo encapsulates [[2]] intuition neatly.",
            "Weightlifting was the province [[3]] circus strongmen.",
            "[[4]] rebuilt his own constitution, DeLorme arrived in Chicago.",
            "The resistance was raised [[5]] capacity increased.",
            "He helped transform strength training [[6]] folk practice into a prescribable intervention.",
            "Adaptation unfolds after, not [[7]], the training stimulus.",
            "It is widely recommended, [[8]] that progression is gradual."
          ],
          answers: { 1: "that", 2: ["the", "this", "that"], 3: "of", 4: "Having", 5: "as", 6: "from", 7: "during", 8: ["provided", "providing"] },
          why: {
            1: ["So + adjetivo + that.", "So + adjective + that."],
            2: ["Artigo/determinante: the (ou this) intuition.", "Determiner: the (or this) intuition."],
            3: ["The province of.", "The province of."],
            4: ["Having + particípio — tendo feito.", "Having + participle."],
            5: ["As — à medida que.", "As."],
            6: ["Transform from X into Y.", "Transform from X into Y."],
            7: ["After, not during.", "After, not during."],
            8: ["Provided that — desde que.", "Provided that."]
          } },
        { lines: [
            "The medical establishment viewed heavy lifting with [[1]].",
            "Physicians warned of a loss of [[2]].",
            "The old protocols were [[3]] ineffective.",
            "His results showed [[4]] gains in strength.",
            "Heavy loads [[5]] different adaptations from high repetitions.",
            "Training became a [[6]] intervention."
          ],
          hint: { 1: "WARY", 2: "SUPPLE", 3: "CONSPICUOUS", 4: "DEMONSTRATE", 5: "ELICITATION", 6: "QUANTIFY" },
          answers: { 1: "wariness", 2: "suppleness", 3: "conspicuously", 4: "demonstrable", 5: "elicit", 6: "quantifiable" },
          why: {
            1: ["Substantivo de wary — wariness.", "Noun from wary — wariness."],
            2: ["Substantivo de supple — suppleness.", "Noun from supple — suppleness."],
            3: ["Advérbio — conspicuously.", "Adverb — conspicuously."],
            4: ["Adjetivo de demonstrate — demonstrable.", "Adjective from demonstrate — demonstrable."],
            5: ["Verbo de elicitation — elicit.", "Verb from elicitation — elicit."],
            6: ["Quantify + -able — quantifiable.", "Quantify + -able — quantifiable."]
          } },
        { lines: [
            ["Heavy lifting was mostly practised by circus strongmen, not clinicians.", "PROVINCE", "Heavy lifting was [[1]] circus strongmen, not clinicians."],
            ["After he had rebuilt his own health, DeLorme went to Chicago.", "HAVING", "[[2]] own health, DeLorme went to Chicago."],
            ["Modern practice has improved his insight rather than rejecting it.", "REFINED", "Modern practice [[3]] than overturned his insight."],
            ["Resistance training is recommended as long as progression is gradual.", "PROVIDED", "Resistance training is recommended, [[4]] is gradual."],
            ["The evidence has reversed the caution of DeLorme's era.", "INVERTED", "The evidence [[5]] of DeLorme's era."]
          ],
          answers: {
            1: ["the province of"],
            2: ["Having rebuilt his"],
            3: ["has refined rather"],
            4: ["provided that progression", "provided progression"],
            5: ["has inverted the caution"]
          },
          why: {
            1: ["The province of.", "The province of."],
            2: ["Having + particípio.", "Having + participle."],
            3: ["Refined rather than overturned.", "Refined rather than overturned."],
            4: ["Provided that.", "Provided that."],
            5: ["Has inverted the caution.", "Has inverted the caution."]
          } }
      ]
    }
  }
};
