export default {
  set: "montessori", area: "educacao", icon: "🧸", order: 411, year: 1907,
  title: "A House for Children",
  sub: { pt: "A primeira Casa dei Bambini de Maria Montessori (Roma, 1907)", en: "Maria Montessori's first Casa dei Bambini (Rome, 1907)" },
  sum: { pt: "Em 6 de janeiro de 1907, a médica Maria Montessori abriu, num bairro pobre de Roma, uma sala para cerca de cinquenta crianças pequenas cujos pais trabalhavam o dia todo. Com móveis do tamanho delas, materiais que corrigem o próprio erro e muita observação, ela criou um método hoje usado em milhares de escolas pelo mundo. O texto mostra as ideias centrais e o que a pesquisa diz sobre elas.", en: "On January 6, 1907, the physician Maria Montessori opened, in a poor district of Rome, a room for about fifty young children whose parents worked all day. With child-sized furniture, self-correcting materials and careful observation, she created a method now used in thousands of schools around the world. The text presents its central ideas and what research says about them." },
  tags: ["education", "educação", "teaching", "ensino", "Montessori", "early childhood", "educação infantil", "Casa dei Bambini", "pedagogy", "pedagogia", "prepared environment", "ambiente preparado", "Rome", "Roma"],
  pro: "teacher",
  about: "about Maria Montessori and the Montessori method",
  vocabCheck: "Check my education vocabulary: tell me if any term would sound wrong or unusual to an English-speaking teacher, and suggest the standard term.",
  styleCheck: "Comment on register and style: point out phrases that sound unnatural, too informal or translated from Portuguese, and suggest how an education journal would phrase them.",
  sources: [
    ["Biography of Maria Montessori (Association Montessori Internationale)", "https://montessori-ami.org/node/1820"],
    ["Timeline of Maria Montessori's Life (Association Montessori Internationale)", "https://montessori-ami.org/node/1821"],
    ["How Trailblazing Teacher Maria Montessori Transformed the Realm of Children's Education (Smithsonian Magazine)", "https://www.smithsonianmag.com/smart-news/how-trailblazing-teacher-maria-montessori-transformed-the-realm-of-childrens-education-180985723/"],
    ["Lillard, A. & Else-Quest, N. — Evaluating Montessori Education (Science, 2006)", "https://pubmed.ncbi.nlm.nih.gov/17008512/"],
  ],
  levels: {
    A2: {
      text: `
<h2>Small chairs, big ideas</h2>
<p>Maria Montessori was born in Italy in 1870. She studied medicine and became one of the first women doctors in her country. As a doctor, she worked with children with learning difficulties, and she started to think about new ways to teach.</p>
<p>In 1907, she got an unusual job. In San Lorenzo, a poor part of Rome, there was a new apartment building. The parents worked all day, and their small children stayed alone. The owners wanted someone to take care of them. On January 6, 1907, Montessori opened a room for about fifty children between two and six years old. She called it "Casa dei Bambini" — the Children's House.</p>
<p>The room was different from normal schools. The tables and chairs were small, the right size for children. There were special materials: wooden blocks, letters made of sandpaper, cylinders of different sizes. The children chose their activities and worked at their own speed. The teacher watched carefully and helped only when necessary.</p>
<p>The results surprised many people. Some five-year-olds started to read and write. Visitors came from many countries to see the Children's House. Today, there are thousands of Montessori schools all over the world.</p>`,
      vocab: [["medicine", "medicina"], ["doctor", "médico"], ["learning difficulties", "dificuldades de aprendizagem"], ["unusual", "incomum"], ["poor", "pobre"], ["apartment building", "prédio de apartamentos"], ["to take care of", "cuidar de"], ["size", "tamanho"], ["wooden", "de madeira"], ["sandpaper", "lixa"], ["to choose", "escolher"], ["activity", "atividade"], ["speed", "velocidade, ritmo"], ["to watch", "observar"], ["visitor", "visitante"]],
      task: {
        pt: `<p>Escreva de 3 a 5 frases em inglês sobre o texto. Responda: quem foi Maria Montessori? O que era diferente na Casa dei Bambini? Como era a sua escola quando você era criança? Parecida ou diferente?</p><p>Use o passado simples e <i>there was / there were</i>.</p>`,
        en: `<p>Write 3 to 5 sentences in English about the text. Answer: who was Maria Montessori? What was different about the Casa dei Bambini? What was your school like when you were a child? Similar or different?</p><p>Use the past simple and <i>there was / there were</i>.</p>` },
      ex: [
        [
          ["Maria Montessori was one of the first women ___ in Italy.", ["doctors", "teachers", "engineers"], "Médicas.", "Doctors."],
          ["The children in San Lorenzo stayed alone because ___.", ["their parents worked all day", "there were no schools", "they were sick"], "Os pais trabalhavam o dia todo.", "Their parents worked all day."],
          ["The first Children's House had about ___ children.", ["fifty", "five", "five hundred"], "Cerca de cinquenta.", "About fifty."],
          ["In the Children's House, the furniture was ___.", ["small, the right size for children", "very big", "made of metal"], "Pequena, do tamanho das crianças.", "Small, child-sized."],
          ["The teacher ___.", ["watched and helped only when necessary", "talked all the time", "gave many tests"], "Observava e ajudava só quando necessário.", "Watched and helped only when needed."]
        ],
        [
          ["The opposite of rich is ___.", ["poor", "unusual", "wooden"], "Poor — pobre.", "Poor."],
          ["To look at something carefully is to ___ it.", ["watch", "choose", "take"], "Watch — observar.", "Watch."],
          ["Made of wood means ___.", ["wooden", "sandpaper", "poor"], "Wooden — de madeira.", "Wooden."],
          ["How fast you do something is your ___.", ["speed", "size", "activity"], "Speed — ritmo.", "Speed."],
          ["To decide which one you want is to ___.", ["choose", "visit", "watch"], "Choose — escolher.", "Choose."]
        ],
        { lines: [
            "In 1907, Maria Montessori opened a room for [[1]] children in a poor part of Rome.",
            "The tables and chairs were the right [[2]] for children.",
            "The children [[3]] their activities and worked at their own [[4]].",
            "The teacher [[5]] carefully. Today, there are [[6]] of Montessori schools."
          ],
          bank: ["young", "size", "chose", "speed", "watched", "thousands", "old", "color", "shouted"],
          answers: { 1: "young", 2: "size", 3: "chose", 4: "speed", 5: "watched", 6: "thousands" },
          why: {
            1: ["Young children — crianças pequenas.", "Young children."],
            2: ["The right size — o tamanho certo.", "The right size."],
            3: ["Choose → chose (passado irregular).", "Choose → chose."],
            4: ["At their own speed — no próprio ritmo.", "At their own speed."],
            5: ["Watched — observava.", "Watched."],
            6: ["Thousands of — milhares de.", "Thousands of."]
          } },
        { id: "there-was-were", title: "There Was / There Were",
          ipt: "Escolha a forma correta. There was + singular (ou incontável); there were + plural. Na negativa: there wasn't / there weren't.",
          ien: "Choose the correct form. There was + singular (or uncountable); there were + plural. Negative: there wasn't / there weren't.",
          lines: [
            "In San Lorenzo, [[1]] a new apartment building.",
            "[[2]] about fifty children in the room.",
            "[[3]] special materials on the shelves.",
            "[[4]] a lot of noise — the children were calm.",
            "[[5]] any big desks for adults in the room."
          ],
          opts: { 1: ["there was", "there were", "it was"], 2: ["There were", "There was", "It were"], 3: ["There were", "There was", "They were"], 4: ["There wasn't", "There weren't", "It wasn't"], 5: ["There weren't", "There wasn't", "They weren't"] },
          answers: { 1: "there was", 2: "There were", 3: "There were", 4: "There wasn't", 5: "There weren't" },
          why: {
            1: ["Singular: there was a building.", "Singular: there was."],
            2: ["Plural: there were fifty children.", "Plural: there were."],
            3: ["Plural: materials.", "Plural: materials."],
            4: ["Incontável negativo: there wasn't noise.", "Uncountable negative: there wasn't."],
            5: ["Plural negativo: there weren't desks.", "Plural negative: there weren't."]
          } }
      ]
    },
    B1: {
      text: `
<h2>Maria Montessori and the Children's House</h2>
<p>Maria Montessori was an unlikely revolutionary in education. Born in 1870, she trained as a physician at a time when very few Italian women were allowed to study medicine. Her early work in Rome brought her into contact with children who had intellectual disabilities, and she was struck by how much they could learn when given suitable materials. She studied the work of earlier French doctors who had developed hands-on methods, and she began to wonder whether similar ideas could help all children.</p>
<p>Her chance came in 1906, when a housing company that was renovating apartment buildings in San Lorenzo, one of Rome's poorest districts, asked her to organize a space for the young children of working families. On January 6, 1907, the first Casa dei Bambini opened with around fifty children aged roughly two to six. Few people expected much from it.</p>
<p>Montessori approached the room as a scientist approaches a laboratory. She replaced heavy school desks with light, child-sized furniture that children could move themselves. She designed materials that isolated one quality at a time — size, weight, color, texture — and that showed children their own mistakes without an adult having to correct them. Children were free to choose their work and to continue as long as they wished, while the teacher, whom she called a "directress", observed and intervened only when needed. Montessori later described this as "auto-education".</p>
<p>The results attracted international attention. Some children began writing and reading at four or five, and many showed remarkable concentration. Montessori's book about the method, first published in 1909, was quickly translated into many languages, and schools inspired by her ideas opened across Europe and the Americas. Research on Montessori education today is encouraging but mixed, partly because schools that use the name vary widely in how closely they follow her principles.</p>`,
      vocab: [["unlikely", "improvável"], ["physician", "médico"], ["intellectual disability", "deficiência intelectual"], ["to be struck by", "ficar impressionado com"], ["suitable", "adequado"], ["hands-on", "prático, mão na massa"], ["housing company", "empresa imobiliária"], ["to renovate", "reformar"], ["district", "bairro"], ["laboratory", "laboratório"], ["to isolate", "isolar"], ["texture", "textura"], ["to intervene", "intervir"], ["concentration", "concentração"], ["encouraging", "animador"], ["mixed", "misto, variado"], ["to vary", "variar"]],
      task: {
        pt: `<p>Escreva um parágrafo de 80 a 120 palavras em inglês. Explique, com as suas palavras, duas ideias centrais do método Montessori. Depois diga: alguma dessas ideias poderia ser usada numa aula para adultos (por exemplo, uma aula de inglês)? Como?</p><p>Dica: use <i>could</i> e <i>might</i> para dar sugestões.</p>`,
        en: `<p>Write a paragraph of 80 to 120 words in English. Explain, in your own words, two central ideas of the Montessori method. Then say: could any of these ideas be used in a class for adults (for example, an English class)? How?</p><p>Tip: use <i>could</i> and <i>might</i> to make suggestions.</p>` },
      ex: [
        [
          ["Montessori was struck by how much children with disabilities could learn when ___.", ["given suitable materials", "punished", "left alone"], "Recebiam materiais adequados.", "Given suitable materials."],
          ["The housing company asked her to ___.", ["organize a space for young children", "design apartments", "run a hospital"], "Organizar um espaço para crianças.", "Organize a space for children."],
          ["Montessori approached the room like ___.", ["a scientist in a laboratory", "a manager in an office", "an artist in a studio"], "Um cientista num laboratório.", "A scientist in a lab."],
          ["Her materials ___.", ["showed children their own mistakes", "needed an adult to correct them", "were only for decoration"], "Mostravam os próprios erros.", "Showed children their mistakes."],
          ["Research on Montessori education today is ___.", ["encouraging but mixed", "completely negative", "not available"], "Animadora, mas variada.", "Encouraging but mixed."]
        ],
        { title: "Education Vocabulary in Context",
          lines: [
            "She studied doctors who had developed [[1]] methods.",
            "The company was [[2]] apartment buildings.",
            "San Lorenzo was one of Rome's poorest [[3]].",
            "Each material isolated one quality, such as weight or [[4]].",
            "The teacher [[5]] only when needed.",
            "Many children showed remarkable [[6]]."
          ],
          bank: ["hands-on", "renovating", "districts", "texture", "intervened", "concentration", "boring", "destroying", "salary"],
          answers: { 1: "hands-on", 2: "renovating", 3: "districts", 4: "texture", 5: "intervened", 6: "concentration" },
          why: {
            1: ["Hands-on — prático.", "Hands-on."],
            2: ["Renovating — reformando.", "Renovating."],
            3: ["Districts — bairros.", "Districts."],
            4: ["Texture — textura.", "Texture."],
            5: ["Intervened — interveio.", "Intervened."],
            6: ["Concentration — concentração.", "Concentration."]
          } },
        { lines: [
            "She was an [[1]] revolutionary.",
            "She looked for [[2]] materials.",
            "The children were [[3]] by the materials.",
            "Her method attracted [[4]] attention.",
            "Research results are [[5]].",
            "Schools vary [[6]] in how they apply her ideas."
          ],
          hint: { 1: "LIKELY", 2: "SUIT", 3: "FASCINATE", 4: "NATION", 5: "ENCOURAGE", 6: "WIDE" },
          answers: { 1: "unlikely", 2: "suitable", 3: "fascinated", 4: "international", 5: "encouraging", 6: "widely" },
          why: {
            1: ["Un- + likely — unlikely.", "Un- + likely — unlikely."],
            2: ["Suit + -able — suitable.", "Suit + -able — suitable."],
            3: ["Adjetivo -ed (sentimento): fascinated.", "-ed adjective (feeling): fascinated."],
            4: ["Inter- + nation + -al — international.", "Inter- + nation + -al — international."],
            5: ["Adjetivo -ing (característica): encouraging.", "-ing adjective: encouraging."],
            6: ["Advérbio de wide — widely.", "Adverb from wide — widely."]
          } },
        [
          ["Light, child-sized furniture probably helped children ___.", ["act independently", "sit still for hours", "listen to long lectures"], "Agir com independência.", "Act independently."],
          ["Materials that show children their own mistakes reduce the need for ___.", ["constant adult correction", "materials", "children"], "Correção constante de adultos.", "Constant adult correction."],
          ["\"Few people expected much from it\" suggests that the success was ___.", ["a surprise", "planned by the government", "impossible"], "Uma surpresa.", "A surprise."],
          ["Research is mixed partly because ___.", ["schools using the name follow her principles differently", "nobody has studied it", "Montessori forbade research"], "As escolas seguem os princípios de modo diferente.", "Schools apply her principles differently."]
        ]
      ]
    },
    B2: {
      text: `
<h2>The Children's House: Montessori's experiment in San Lorenzo</h2>
<p>The first Casa dei Bambini was not conceived as an educational revolution. When the Roman Association of Good Building began renovating tenement blocks in San Lorenzo, a district notorious for overcrowding and poverty, its managers faced a practical problem: young children left unsupervised while their parents worked were damaging the newly refurbished buildings. They turned to Maria Montessori, a physician who had made a name for herself through her work with children with intellectual disabilities, and offered her a room. On January 6, 1907, the feast of the Epiphany, she opened it to around fifty children between the ages of two and six.</p>
<p>Montessori treated the room as an opportunity to test ideas she had been developing for years, drawing on the work of the French physicians Jean Itard and Édouard Séguin. Her starting point was observation rather than theory. She noticed that children, given the chance, would repeat an absorbing task dozens of times with intense concentration, and that they preferred purposeful work to the toys provided for them. From this she derived the principle of the "prepared environment": a space in which furniture was scaled to the child, materials were arranged on open shelves, and each object was designed to teach a single concept and to make errors self-evident. A set of cylinders that only fits into its block in one order, for instance, corrects the child without a word from the teacher.</p>
<p>The adult's role was redefined accordingly. Montessori's teacher was to observe more than instruct, introducing materials through brief demonstrations and then stepping back. Freedom of choice operated within clear limits, and mixed-age groups allowed older children to consolidate their knowledge by helping younger ones. Within months, visitors were reporting that some four- and five-year-olds had begun to write spontaneously — an outcome that made the Children's House famous.</p>
<p>A century later, the method's legacy is both vast and uneven. Thousands of schools around the world use the Montessori name, but practice varies considerably. Rigorous evaluations are relatively scarce; a widely cited 2006 study in <i>Science</i>, which compared children who had won and lost a lottery for places at a public Montessori school in Milwaukee, found advantages for the Montessori group in several academic and social measures, though its authors stressed the need for larger studies. The broader influence, however, is beyond dispute: child-sized classrooms, hands-on materials and the idea of the teacher as guide are now commonplace far outside Montessori schools.</p>`,
      vocab: [["to conceive", "conceber"], ["tenement block", "cortiço, conjunto habitacional"], ["notorious", "notório (negativamente)"], ["overcrowding", "superlotação"], ["unsupervised", "sem supervisão"], ["refurbished", "reformado"], ["to make a name for oneself", "fazer nome"], ["to draw on", "basear-se em"], ["absorbing", "envolvente"], ["purposeful", "com propósito"], ["to derive", "derivar"], ["to scale", "dimensionar"], ["self-evident", "evidente por si só"], ["accordingly", "consequentemente, de acordo"], ["to step back", "afastar-se, recuar"], ["to consolidate", "consolidar"], ["spontaneously", "espontaneamente"], ["legacy", "legado"], ["uneven", "desigual"], ["commonplace", "comum, corriqueiro"]],
      task: {
        pt: `<p>Escreva de 150 a 200 palavras em inglês, em dois parágrafos.</p><ol><li>Explique o conceito de \"ambiente preparado\" e o novo papel do professor no método Montessori.</li><li>O texto diz que a prática varia muito entre escolas que usam o nome Montessori. Por que isso é um problema para pais e pesquisadores? O que poderia ser feito?</li></ol>`,
        en: `<p>Write 150 to 200 words in English, in two paragraphs.</p><ol><li>Explain the concept of the "prepared environment" and the new role of the teacher in the Montessori method.</li><li>The text says practice varies widely among schools using the Montessori name. Why is this a problem for parents and researchers? What could be done?</li></ol>` },
      ex: [
        [
          ["The housing managers' original problem was that children ___.", ["were damaging the refurbished buildings", "could not read", "were too many for local schools"], "Estragavam os prédios reformados.", "They were damaging the buildings."],
          ["Montessori's starting point was ___.", ["observation rather than theory", "government guidelines", "traditional textbooks"], "Observação, não teoria.", "Observation, not theory."],
          ["The cylinder block is an example of material that ___.", ["corrects the child without the teacher", "requires constant explanation", "is used only by adults"], "Corrige sem o professor.", "It corrects without the teacher."],
          ["Mixed-age groups allowed older children to ___.", ["consolidate knowledge by helping younger ones", "skip lessons", "teach adults"], "Consolidar conhecimento ajudando os menores.", "Consolidate by helping younger ones."],
          ["The authors of the 2006 study ___.", ["stressed the need for larger studies", "claimed final proof", "rejected Montessori"], "Ressaltaram a necessidade de estudos maiores.", "Stressed the need for larger studies."]
        ],
        { lines: [
            "The first Casa dei Bambini was not conceived [[1]] an educational revolution.",
            "Children were left unsupervised [[2]] their parents worked.",
            "She had made a name [[3]] herself through her work.",
            "She was drawing [[4]] the work of French physicians.",
            "From this she derived the principle [[5]] the prepared environment.",
            "The teacher introduced materials and then stepped [[6]].",
            "Freedom of choice operated [[7]] clear limits.",
            "Its broader influence is [[8]] dispute."
          ],
          answers: { 1: "as", 2: "while", 3: "for", 4: "on", 5: "of", 6: "back", 7: "within", 8: "beyond" },
          why: {
            1: ["Conceived as — concebido como.", "Conceived as."],
            2: ["While — enquanto.", "While."],
            3: ["Make a name for oneself.", "Make a name for oneself."],
            4: ["Draw on — basear-se em.", "Draw on."],
            5: ["The principle of.", "The principle of."],
            6: ["Step back — recuar.", "Step back."],
            7: ["Within limits.", "Within limits."],
            8: ["Beyond dispute — indiscutível.", "Beyond dispute."]
          } },
        { lines: [
            "San Lorenzo was known for [[1]] and poverty.",
            "Children were left [[2]].",
            "Children preferred [[3]] work to toys.",
            "Each material made errors [[4]].",
            "Some children began to write [[5]].",
            "The method's legacy is [[6]]."
          ],
          hint: { 1: "CROWD", 2: "SUPERVISE", 3: "PURPOSE", 4: "EVIDENT", 5: "SPONTANEOUS", 6: "EVEN" },
          answers: { 1: "overcrowding", 2: "unsupervised", 3: "purposeful", 4: "self-evident", 5: "spontaneously", 6: "uneven" },
          why: {
            1: ["Over- + crowd + -ing — overcrowding.", "Over- + crowd + -ing — overcrowding."],
            2: ["Un- + supervise + -d — unsupervised.", "Un- + supervise + -d — unsupervised."],
            3: ["Purpose + -ful — purposeful.", "Purpose + -ful — purposeful."],
            4: ["Self- + evident — self-evident.", "Self- + evident — self-evident."],
            5: ["Advérbio de spontaneous — spontaneously.", "Adverb — spontaneously."],
            6: ["Un- + even — uneven.", "Un- + even — uneven."]
          } },
        { lines: [
            ["She had become well known through her work with children.", "NAME", "She had [[1]] herself through her work."],
            ["Montessori based her work on that of two French physicians.", "DREW", "Montessori [[2]] two French physicians."],
            ["After a short demonstration, the teacher stopped intervening.", "STEPPED", "After a short demonstration, the teacher [[3]]."],
            ["Children could choose freely, but there were clear limits.", "WITHIN", "Freedom of choice operated [[4]]."],
            ["Nobody can deny its broader influence.", "BEYOND", "Its broader influence [[5]]."]
          ],
          answers: {
            1: ["made a name for"],
            2: ["drew on the work of"],
            3: ["stepped back"],
            4: ["within clear limits"],
            5: ["is beyond dispute"]
          },
          why: {
            1: ["Make a name for oneself.", "Make a name for oneself."],
            2: ["Draw on the work of.", "Draw on the work of."],
            3: ["Step back.", "Step back."],
            4: ["Within clear limits.", "Within clear limits."],
            5: ["Be beyond dispute.", "Be beyond dispute."]
          } }
      ]
    },
    C1: {
      text: `
<h2>Science, freedom and the child: reassessing Montessori</h2>
<p>Maria Montessori's reputation has oscillated between canonization and dismissal, and both extremes obscure what was genuinely novel in her work. She came to education from medicine, having graduated in Rome in 1896 among the first generation of Italian women physicians, and from psychiatry, where her work with children then labelled "deficient" convinced her that their apparent incapacity owed much to deprivation of suitable stimuli. Building on the sensory-training methods of Jean Itard and Édouard Séguin, she began to suspect that techniques capable of producing striking progress in such children might, applied to typically developing ones, reveal capacities that conventional schooling suppressed.</p>
<p>The opportunity to test this hypothesis arose almost by accident. A property company renovating tenements in the impoverished San Lorenzo quarter wanted the residents' young children kept occupied, and on January 6, 1907, Montessori opened the first Casa dei Bambini for some fifty of them. What distinguished her approach was less any single technique than a methodological stance: the classroom was to be a site of systematic observation, and pedagogy was to be derived from what children actually did rather than from what adults assumed they needed. Her observations — of children's capacity for prolonged, self-chosen concentration, of their preference for real tasks over toys, of the "sensitive periods" during which particular skills seemed to be acquired with unusual ease — informed the design of a "prepared environment" and of didactic materials engineered to isolate a single property and to embed a control of error.</p>
<p>The corollary was a radical redefinition of authority. Montessori's teacher was to intervene sparingly, guiding through brief presentations and then withdrawing, while children exercised "freedom within limits". Critics at the time, including the American educator William Heard Kilpatrick, judged the method too narrow and its materials too prescriptive, leaving insufficient room for imaginative play and social learning; the movement that had flourished in the United States in the 1910s soon faded there, only to be revived in the 1960s. Similar tensions persist: admirers emphasize autonomy and intrinsic motivation, while sceptics question whether rigidly sequenced materials are compatible with the creativity the method claims to foster.</p>
<p>Empirical evaluation has been hampered by self-selection — families who choose Montessori schools differ from those who do not — and by the absence of any legal protection for the name in many countries, which allows widely divergent practices to shelter under a single label. Lottery-based designs, such as Lillard and Else-Quest's 2006 study of a public Montessori school in Milwaukee, offer a partial remedy and have reported advantages in both academic and social outcomes, albeit on small samples. Perhaps the most defensible conclusion is that Montessori's enduring contribution lies not in a fixed set of apparatus but in an epistemic commitment: that teaching should be grounded in careful observation of how children learn, and that the environment, rather than the lecture, can do much of the instructing.</p>`,
      vocab: [["to oscillate", "oscilar"], ["canonization", "canonização"], ["dismissal", "descrédito, rejeição"], ["to obscure", "obscurecer"], ["deprivation", "privação"], ["stimulus (pl. stimuli)", "estímulo"], ["typically developing", "com desenvolvimento típico"], ["impoverished", "empobrecido"], ["methodological stance", "postura metodológica"], ["sensitive period", "período sensível"], ["didactic", "didático"], ["to embed", "embutir, incorporar"], ["corollary", "corolário"], ["sparingly", "com moderação"], ["prescriptive", "prescritivo"], ["intrinsic motivation", "motivação intrínseca"], ["to hamper", "dificultar"], ["self-selection", "autosseleção"], ["divergent", "divergente"], ["albeit", "embora, ainda que"], ["apparatus", "aparato, material"], ["epistemic", "epistêmico"]],
      task: {
        pt: `<p>Escreva um ensaio curto, de 250 a 300 palavras, em inglês. Pergunta: o legado mais importante de Montessori é um conjunto de materiais ou uma atitude — basear o ensino na observação de como as pessoas aprendem? Como essa atitude poderia ser aplicada ao ensino de adultos ou à sua área?</p><p>Considere as críticas mencionadas no texto, discuta ao menos um contra-argumento e conclua com uma posição clara. Use registro formal.</p>`,
        en: `<p>Write a short essay of 250 to 300 words in English. Question: is Montessori's most important legacy a set of materials or an attitude — grounding teaching in the observation of how people learn? How could that attitude be applied to adult education or to your field?</p><p>Consider the criticisms mentioned in the text, address at least one counterargument and end with a clear position. Use a formal register.</p>` },
      about: "on whether Montessori's main legacy is a set of materials or an attitude of observation",
      ex: [
        [
          ["According to the author, both canonization and dismissal of Montessori ___.", ["hide what was truly new in her work", "are justified", "come from her critics"], "Escondem o que era realmente novo.", "They hide what was truly new."],
          ["Her psychiatric work convinced her that the children's incapacity was largely due to ___.", ["a lack of suitable stimuli", "genetics", "bad teachers"], "Falta de estímulos adequados.", "A lack of suitable stimuli."],
          ["What distinguished her approach was mainly ___.", ["a methodological stance based on observation", "one famous material", "strict discipline"], "Uma postura metodológica de observação.", "An observation-based stance."],
          ["Kilpatrick criticized the method for ___.", ["leaving too little room for imaginative play", "being too expensive", "using too much technology"], "Pouco espaço para o brincar imaginativo.", "Too little room for imaginative play."],
          ["Evaluation is difficult partly because ___.", ["the name is not legally protected in many countries", "there are no Montessori schools", "children refuse tests"], "O nome não é protegido em muitos países.", "The name is not protected in many countries."],
          ["The author's final conclusion stresses ___.", ["an epistemic commitment to observation", "the superiority of her materials", "the end of the method"], "Um compromisso epistêmico com a observação.", "An epistemic commitment to observation."]
        ],
        { lines: [
            "She came to education from medicine, [[1]] graduated in Rome in 1896.",
            "Their apparent incapacity owed much [[2]] deprivation of suitable stimuli.",
            "The opportunity arose almost [[3]] accident.",
            "Pedagogy was to be derived from what children did rather [[4]] from what adults assumed.",
            "Skills seemed to be acquired [[5]] unusual ease.",
            "The movement soon faded there, only [[6]] be revived in the 1960s.",
            "Divergent practices shelter [[7]] a single label.",
            "Advantages were reported, [[8]] on small samples."
          ],
          answers: { 1: "having", 2: "to", 3: "by", 4: "than", 5: "with", 6: "to", 7: "under", 8: "albeit" },
          why: {
            1: ["Having + particípio (ação anterior).", "Having + participle (prior action)."],
            2: ["Owe much to — dever muito a.", "Owe much to."],
            3: ["By accident — por acaso.", "By accident."],
            4: ["Rather than.", "Rather than."],
            5: ["With ease — com facilidade.", "With ease."],
            6: ["Only to + verbo — apenas para (resultado inesperado).", "Only to + verb (unexpected outcome)."],
            7: ["Shelter under a label.", "Shelter under a label."],
            8: ["Albeit — ainda que.", "Albeit."]
          } },
        { lines: [
            "Her reputation has oscillated between canonization and [[1]].",
            "The children suffered from a [[2]] of stimuli.",
            "The quarter was [[3]].",
            "The teacher was to intervene [[4]].",
            "Critics found the materials too [[5]].",
            "The method claims to foster [[6]] motivation."
          ],
          hint: { 1: "DISMISS", 2: "DEPRIVE", 3: "POVERTY", 4: "SPARE", 5: "PRESCRIBE", 6: "INTRINSICALLY" },
          answers: { 1: "dismissal", 2: "deprivation", 3: "impoverished", 4: "sparingly", 5: "prescriptive", 6: "intrinsic" },
          why: {
            1: ["Substantivo de dismiss — dismissal.", "Noun from dismiss — dismissal."],
            2: ["Substantivo de deprive — deprivation.", "Noun from deprive — deprivation."],
            3: ["Adjetivo relacionado a poverty — impoverished.", "Adjective related to poverty — impoverished."],
            4: ["Advérbio — sparingly.", "Adverb — sparingly."],
            5: ["Adjetivo de prescribe — prescriptive.", "Adjective from prescribe — prescriptive."],
            6: ["Adjetivo de intrinsically — intrinsic.", "Adjective — intrinsic."]
          } },
        { lines: [
            ["Their apparent incapacity was largely caused by a lack of stimuli.", "OWED", "Their apparent incapacity [[1]] a lack of stimuli."],
            ["The opportunity appeared almost by chance.", "ACCIDENT", "The opportunity arose [[2]]."],
            ["The movement faded, but it was unexpectedly revived in the 1960s.", "ONLY", "The movement faded, [[3]] revived in the 1960s."],
            ["Advantages were reported, although the samples were small.", "ALBEIT", "Advantages were reported, [[4]] samples."],
            ["Self-selection has made empirical evaluation difficult.", "HAMPERED", "Empirical evaluation [[5]] self-selection."]
          ],
          answers: {
            1: ["owed much to"],
            2: ["almost by accident"],
            3: ["only to be"],
            4: ["albeit on small"],
            5: ["has been hampered by"]
          },
          why: {
            1: ["Owe much to.", "Owe much to."],
            2: ["Almost by accident.", "Almost by accident."],
            3: ["Only to be + particípio.", "Only to be + participle."],
            4: ["Albeit on small samples.", "Albeit on small samples."],
            5: ["Passiva: has been hampered by.", "Passive: has been hampered by."]
          } }
      ]
    }
  }
};
