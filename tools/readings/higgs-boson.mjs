export default {
  set: "higgs-boson", area: "ciencia", icon: "⚛️", order: 1001, year: 2012,
  title: "The Missing Piece",
  sub: { pt: "A descoberta do bóson de Higgs no CERN (2012)", en: "The discovery of the Higgs boson at CERN (2012)" },
  sum: { pt: "Em 4 de julho de 2012, cientistas do CERN, perto de Genebra, anunciaram a descoberta de uma partícula procurada havia quase 50 anos: o bóson de Higgs. Prevista em 1964, ela ajuda a explicar por que as partículas fundamentais têm massa. A descoberta exigiu o maior acelerador de partículas do mundo e milhares de pesquisadores, e rendeu o Prêmio Nobel de Física de 2013. O texto explica o que foi encontrado e por que isso importa.", en: "On 4 July 2012, scientists at CERN, near Geneva, announced the discovery of a particle that had been sought for almost 50 years: the Higgs boson. Predicted in 1964, it helps explain why fundamental particles have mass. The discovery required the world's largest particle accelerator and thousands of researchers, and it led to the 2013 Nobel Prize in Physics. The text explains what was found and why it matters." },
  tags: ["science", "ciência", "physics", "física", "Higgs boson", "bóson de Higgs", "CERN", "LHC", "particle physics", "física de partículas", "Standard Model", "Modelo Padrão", "Nobel Prize", "experiment", "experimento"],
  pro: "scientist",
  about: "about the discovery of the Higgs boson",
  vocabCheck: "Check my science vocabulary: tell me if any term would sound wrong or unusual to an English-speaking physicist, and suggest the standard term.",
  styleCheck: "Comment on register and style: point out phrases that sound unnatural, too informal or translated from Portuguese, and suggest how a science magazine would phrase them.",
  sources: [
    ["CERN — CERN70: Announcing the Higgs boson discovery", "https://home.cern/news/series/cern70/cern70-announcing-higgs-boson-discovery"],
    ["CERN Bulletin — Press release: CERN experiments observe particle consistent with long-sought Higgs boson (2012)", "https://cds.cern.ch/journal/CERNBulletin/2012/28/News%20Articles/1459454"],
    ["US Department of Energy, Office of Science — New particle discovered may be the long-sought Higgs (2012)", "https://science.osti.gov/hep/Highlights/2012/HEP-2012-10-b"],
    ["Physics Today — The Higgs particle, or something much like it, has been spotted (2012)", "https://physicstoday.aip.org/news/the-higgs-particle-or-something-much-like-it-has-been-spotted"],
  ],
  levels: {
    A2: {
      text: `
<h2>A very small, very important discovery</h2>
<p>Everything around us — tables, trees, people, stars — is made of very small particles. Scientists have a theory, called the Standard Model, that explains these particles. But for many years, one piece was missing. In 1964, Peter Higgs and other scientists said that a special particle must exist. It became known as the Higgs boson.</p>
<p>Finding it was very difficult. Scientists needed a giant machine: the Large Hadron Collider (LHC) at CERN, near Geneva, on the border between Switzerland and France. It is a ring 27 kilometres long, under the ground. Inside it, very small particles travel almost at the speed of light and crash into each other.</p>
<p>On 4 July 2012, after years of work, two teams of scientists announced the news: they had found a new particle that looked exactly like the Higgs boson. People in the room cheered, and Peter Higgs, then 83 years old, had tears in his eyes.</p>
<p>In 2013, Peter Higgs and François Englert won the Nobel Prize in Physics. Today, scientists continue to study the Higgs boson to understand our universe better.</p>`,
      vocab: [["particle", "partícula"], ["theory", "teoria"], ["piece", "peça"], ["missing", "faltando"], ["to exist", "existir"], ["giant", "gigante"], ["machine", "máquina"], ["border", "fronteira"], ["ring", "anel"], ["under the ground", "debaixo da terra"], ["speed of light", "velocidade da luz"], ["to crash into", "colidir com"], ["to announce", "anunciar"], ["to cheer", "comemorar, aplaudir"], ["tears", "lágrimas"], ["universe", "universo"]],
      task: {
        pt: `<p>Escreva de 3 a 5 frases em inglês sobre o texto. Explique o que os cientistas procuravam, onde procuraram e o que aconteceu em 2012.</p><p>Use o passado: <i>said, needed, found, won</i>.</p>`,
        en: `<p>Write 3 to 5 sentences in English about the text. Explain what scientists were looking for, where they looked and what happened in 2012.</p><p>Use the past: <i>said, needed, found, won</i>.</p>` },
      ex: [
        [
          ["The Standard Model is a theory that explains ___.", ["very small particles", "the weather", "the economy"], "Partículas muito pequenas.", "Very small particles."],
          ["The Higgs boson was predicted in ___.", ["1964", "2012", "1864"], "1964.", "1964."],
          ["The LHC is ___.", ["a 27-kilometre ring under the ground", "a telescope in space", "a small laboratory"], "Um anel de 27 km debaixo da terra.", "A 27-km ring underground."],
          ["Inside the LHC, particles ___.", ["crash into each other", "stop moving", "become bigger"], "Colidem entre si.", "They crash into each other."],
          ["In 2013, Higgs and Englert ___.", ["won the Nobel Prize in Physics", "built the LHC", "retired"], "Ganharam o Nobel de Física.", "Won the Nobel Prize in Physics."]
        ],
        [
          ["A very small part of matter is a ___.", ["particle", "ring", "border"], "Particle — partícula.", "Particle."],
          ["The line between two countries is a ___.", ["border", "theory", "machine"], "Border — fronteira.", "Border."],
          ["Very, very big is ___.", ["giant", "missing", "small"], "Giant — gigante.", "Giant."],
          ["Not there when it should be is ___.", ["missing", "giant", "special"], "Missing — faltando.", "Missing."],
          ["To shout with happiness is to ___.", ["cheer", "crash", "exist"], "Cheer — comemorar.", "Cheer."]
        ],
        { lines: [
            "Everything is made of very small [[1]].",
            "For many years, one piece was [[2]].",
            "Scientists needed a [[3]] machine.",
            "The LHC is on the [[4]] between Switzerland and France.",
            "Particles travel almost at the speed of [[5]].",
            "In 2012, the scientists [[6]] their discovery."
          ],
          bank: ["particles", "missing", "giant", "border", "light", "announced", "rocks", "found", "sound"],
          answers: { 1: "particles", 2: "missing", 3: "giant", 4: "border", 5: "light", 6: "announced" },
          why: {
            1: ["Particles — partículas.", "Particles."],
            2: ["Missing — faltando.", "Missing."],
            3: ["Giant — gigante.", "Giant."],
            4: ["Border — fronteira.", "Border."],
            5: ["Speed of light.", "Speed of light."],
            6: ["Announced — anunciaram.", "Announced."]
          } },
        { id: "past-perfect-simple", title: "Past Simple and Past Perfect",
          ipt: "Escolha a forma certa: passado simples (found) ou past perfect (had found) para a ação que aconteceu antes.",
          ien: "Choose the correct form: past simple (found) or past perfect (had found) for the earlier action.",
          lines: [
            "In 2012, the scientists said they [[1]] a new particle.",
            "Higgs [[2]] the particle almost 50 years before.",
            "The audience [[3]] when they heard the news.",
            "Many scientists [[4]] on the project for years before 2012.",
            "In 2013, Higgs [[5]] the Nobel Prize."
          ],
          opts: { 1: ["had found", "find", "have found"], 2: ["had predicted", "has predicted", "predicts"], 3: ["cheered", "had cheer", "cheers"], 4: ["had worked", "have worked", "work"], 5: ["won", "had win", "wins"] },
          answers: { 1: "had found", 2: "had predicted", 3: "cheered", 4: "had worked", 5: "won" },
          why: {
            1: ["Ação anterior ao anúncio — had found.", "Earlier action — had found."],
            2: ["Ação anterior — had predicted.", "Earlier action — had predicted."],
            3: ["Ação no momento — cheered.", "Action at that moment — cheered."],
            4: ["Antes de 2012 — had worked.", "Before 2012 — had worked."],
            5: ["Fato em 2013 — won.", "Event in 2013 — won."]
          } }
      ]
    },
    B1: {
      text: `
<h2>Finding the Higgs boson</h2>
<p>For decades, physicists have used a theory called the Standard Model to describe the basic particles that make up matter and the forces between them. It is one of the most successful theories in science, but in the 1960s it had a serious problem: its equations suggested that many particles should have no mass at all, which was clearly not true. In 1964, several physicists, including Peter Higgs in Edinburgh and François Englert and Robert Brout in Brussels, proposed a solution. They suggested that the universe is filled with an invisible field, and that particles gain mass by interacting with it. If the field existed, it should be possible to detect a related particle: the Higgs boson.</p>
<p>Detecting it took almost fifty years. The particle is extremely unstable — it decays into other particles almost instantly — and it can only be produced in very high-energy collisions. For this purpose, CERN, the European Organization for Nuclear Research, built the Large Hadron Collider (LHC), a 27-kilometre ring about 100 metres underground near Geneva. There, beams of protons are accelerated to nearly the speed of light and made to collide millions of times per second. Giant detectors record the results, and thousands of scientists analyse the data.</p>
<p>On 4 July 2012, at a packed seminar at CERN, the leaders of the two main experiments, ATLAS and CMS, presented their results. Both had independently observed a new particle with a mass of about 125 gigaelectronvolts, with the properties expected of the Higgs boson. The level of statistical certainty was high enough to call it a discovery. Peter Higgs, sitting in the audience, was visibly moved.</p>
<p>The following year, Higgs and Englert received the Nobel Prize in Physics (Brout had died in 2011). The discovery completed the Standard Model, but it did not answer every question. The model does not explain gravity or dark matter, for example, and physicists continue to study the Higgs boson closely, hoping it may reveal clues to a deeper theory.</p>`,
      vocab: [["physicist", "físico"], ["matter", "matéria"], ["force", "força"], ["equation", "equação"], ["mass", "massa"], ["to propose", "propor"], ["invisible", "invisível"], ["field", "campo"], ["to interact", "interagir"], ["to detect", "detectar"], ["unstable", "instável"], ["to decay", "decair, desintegrar-se"], ["collision", "colisão"], ["beam", "feixe"], ["proton", "próton"], ["detector", "detector"], ["packed", "lotado"], ["certainty", "certeza"], ["moved", "comovido"], ["clue", "pista"]],
      task: {
        pt: `<p>Escreva um parágrafo de 80 a 120 palavras em inglês. Explique, com as suas palavras, por que os físicos procuravam o bóson de Higgs e como ele foi encontrado. Termine com a sua opinião: vale a pena investir bilhões em experimentos de ciência básica como o LHC? Por quê?</p><p>Dica: use conectores como <i>because, in order to, however, as a result</i>.</p>`,
        en: `<p>Write a paragraph of 80 to 120 words in English. Explain, in your own words, why physicists were looking for the Higgs boson and how it was found. End with your opinion: is it worth investing billions in basic science experiments like the LHC? Why?</p><p>Tip: use linking words such as <i>because, in order to, however, as a result</i>.</p>` },
      ex: [
        [
          ["In the 1960s, the Standard Model's equations suggested that ___.", ["many particles should have no mass", "particles were too heavy", "gravity did not exist"], "Muitas partículas não deveriam ter massa.", "Many particles should have no mass."],
          ["According to the 1964 idea, particles gain mass by ___.", ["interacting with an invisible field", "colliding with stars", "absorbing light"], "Interagindo com um campo invisível.", "Interacting with an invisible field."],
          ["The Higgs boson was hard to detect because it ___.", ["decays almost instantly", "is too large", "only exists in space"], "Decai quase instantaneamente.", "It decays almost instantly."],
          ["On 4 July 2012, ATLAS and CMS ___.", ["had both independently observed a new particle", "disagreed completely", "announced they had failed"], "Observaram, de forma independente, uma nova partícula.", "Both independently observed a new particle."],
          ["The Standard Model does not explain ___.", ["gravity or dark matter", "particles", "forces"], "A gravidade ou a matéria escura.", "Gravity or dark matter."]
        ],
        { title: "Science Vocabulary in Context",
          lines: [
            "The theory's [[1]] suggested particles had no mass.",
            "The universe may be filled with an invisible [[2]].",
            "The Higgs boson is very [[3]].",
            "Protons are accelerated in [[4]].",
            "Giant [[5]] record the collisions.",
            "Scientists hope the Higgs may offer [[6]] to a deeper theory."
          ],
          bank: ["equations", "field", "unstable", "beams", "detectors", "clues", "stable", "doors", "answers"],
          answers: { 1: "equations", 2: "field", 3: "unstable", 4: "beams", 5: "detectors", 6: "clues" },
          why: {
            1: ["Equations — equações.", "Equations."],
            2: ["Field — campo.", "Field."],
            3: ["Unstable — instável.", "Unstable."],
            4: ["Beams — feixes.", "Beams."],
            5: ["Detectors — detectores.", "Detectors."],
            6: ["Clues — pistas.", "Clues."]
          } },
        { lines: [
            "The Standard Model is a very [[1]] theory.",
            "The field is completely [[2]].",
            "Particles [[3]] with the field.",
            "The [[4]] of the Higgs boson took fifty years.",
            "The results reached a high level of statistical [[5]].",
            "Peter Higgs was [[6]] moved."
          ],
          hint: { 1: "SUCCEED", 2: "VISIBLE", 3: "INTERACTION", 4: "DISCOVER", 5: "CERTAIN", 6: "VISIBLE" },
          answers: { 1: "successful", 2: "invisible", 3: "interact", 4: "discovery", 5: "certainty", 6: "visibly" },
          why: {
            1: ["Adjetivo — successful.", "Adjective — successful."],
            2: ["In- + visible — invisible.", "In- + visible."],
            3: ["Verbo — interact.", "Verb — interact."],
            4: ["Substantivo — discovery.", "Noun — discovery."],
            5: ["Substantivo — certainty.", "Noun — certainty."],
            6: ["Advérbio — visibly.", "Adverb — visibly."]
          } },
        [
          ["The long search suggests that predicting a particle ___.", ["is much easier than finding it", "is impossible", "requires no maths"], "É bem mais fácil do que encontrá-la.", "Is much easier than finding it."],
          ["Two independent experiments were important because ___.", ["they confirmed each other's results", "one was a copy", "they competed for money"], "Confirmavam os resultados um do outro.", "They confirmed each other."],
          ["Brout did not receive the Nobel Prize because ___.", ["he had died before the award", "he refused it", "he did not contribute"], "Já tinha morrido.", "He had died."],
          ["The last paragraph suggests that the discovery ___.", ["opened new questions", "ended physics research", "was a mistake"], "Abriu novas perguntas.", "It opened new questions."]
        ]
      ]
    },
    B2: {
      text: `
<h2>The particle that completed a theory</h2>
<p>The Standard Model of particle physics, assembled during the second half of the twentieth century, accounts with remarkable precision for the fundamental particles and three of the four known forces of nature. For much of its history, however, it carried an awkward gap. The mathematical symmetries at its core implied that particles such as the W and Z bosons should be massless, contradicting experiment. In 1964, Peter Higgs, and independently François Englert and Robert Brout, among others, proposed a mechanism to reconcile the two: an all-pervading field with which particles interact, acquiring mass in proportion to the strength of that interaction. The theory predicted a tell-tale excitation of the field — a new particle, the Higgs boson.</p>
<p>Confirming its existence demanded an extraordinary investment. The boson is short-lived, decaying almost immediately into lighter particles, and it is produced only rarely, even in high-energy collisions. CERN's Large Hadron Collider, a 27-kilometre ring buried beneath the French–Swiss border, was designed in part to settle the question. Two general-purpose detectors, ATLAS and CMS, each operated by collaborations of several thousand physicists, sifted through the debris of billions of proton collisions in search of the decay patterns the theory predicted.</p>
<p>On 4 July 2012, the spokespersons of both experiments presented their latest results to a packed auditorium at CERN and an online audience of hundreds of thousands. Each had independently observed a new particle with a mass of around 125 gigaelectronvolts, at a level of statistical significance — five sigma — conventionally required to claim a discovery. CERN's director-general summed up the mood with a simple remark that the laboratory had found it. Further analysis over the following months confirmed that the particle behaved as the Higgs boson was expected to.</p>
<p>Recognition followed swiftly: Higgs and Englert shared the 2013 Nobel Prize in Physics, Brout having died in 2011. Yet the discovery was as much a beginning as an end. The Standard Model, now complete, still cannot account for gravity, dark matter or the imbalance between matter and antimatter in the universe. By measuring the Higgs boson's properties with ever greater precision, physicists hope to detect small deviations from prediction that might point towards the deeper theory many believe must exist.</p>`,
      vocab: [["to assemble", "montar, construir"], ["to account for", "explicar"], ["awkward gap", "lacuna incômoda"], ["symmetry", "simetria"], ["massless", "sem massa"], ["to reconcile", "conciliar"], ["all-pervading", "onipresente"], ["in proportion to", "em proporção a"], ["tell-tale", "revelador"], ["excitation", "excitação (física)"], ["short-lived", "de vida curta"], ["to settle a question", "resolver uma questão"], ["collaboration", "colaboração (grupo de pesquisa)"], ["to sift through", "vasculhar"], ["debris", "fragmentos, detritos"], ["spokesperson", "porta-voz"], ["statistical significance", "significância estatística"], ["swiftly", "rapidamente"], ["antimatter", "antimatéria"], ["deviation", "desvio"]],
      task: {
        pt: `<p>Escreva de 150 a 200 palavras em inglês, em dois parágrafos.</p><ol><li>Explique, como num artigo de divulgação científica, que problema o bóson de Higgs resolveu e como ele foi descoberto.</li><li>Discuta por que a descoberta foi "tanto um começo quanto um fim" para a física.</li></ol>`,
        en: `<p>Write 150 to 200 words in English, in two paragraphs.</p><ol><li>Explain, as in a popular science article, what problem the Higgs boson solved and how it was discovered.</li><li>Discuss why the discovery was "as much a beginning as an end" for physics.</li></ol>` },
      ex: [
        [
          ["The \"awkward gap\" in the Standard Model was that ___.", ["some particles were predicted to be massless", "it had too many forces", "it explained gravity"], "Algumas partículas seriam sem massa.", "Some particles were predicted to be massless."],
          ["In the Higgs mechanism, particles acquire mass ___.", ["in proportion to their interaction with the field", "from gravity", "by colliding"], "Em proporção à interação com o campo.", "In proportion to their interaction."],
          ["ATLAS and CMS are ___.", ["detectors operated by large collaborations", "particles", "universities"], "Detectores operados por grandes colaborações.", "Detectors run by large collaborations."],
          ["\"Five sigma\" refers to ___.", ["the statistical level needed to claim a discovery", "the mass of the particle", "the number of detectors"], "O nível estatístico exigido para uma descoberta.", "The statistical level for a discovery."],
          ["Physicists now hope to find ___.", ["small deviations from prediction", "a second LHC", "proof that the Higgs does not exist"], "Pequenos desvios em relação à previsão.", "Small deviations from prediction."]
        ],
        { lines: [
            "The Standard Model accounts [[1]] three of the four forces.",
            "Particles acquire mass in proportion [[2]] their interaction.",
            "The collider was designed in part [[3]] settle the question.",
            "Physicists sifted [[4]] the debris of billions of collisions.",
            "Each team had observed the particle independently [[5]] the other.",
            "The particle behaved as the Higgs boson was expected [[6]].",
            "Higgs and Englert shared the prize, Brout [[7]] died in 2011.",
            "The discovery was as much a beginning [[8]] an end."
          ],
          answers: { 1: "for", 2: "to", 3: "to", 4: "through", 5: "of", 6: "to", 7: "having", 8: "as" },
          why: {
            1: ["Account for.", "Account for."],
            2: ["In proportion to.", "In proportion to."],
            3: ["To + verbo (finalidade).", "To + verb (purpose)."],
            4: ["Sift through.", "Sift through."],
            5: ["Independently of.", "Independently of."],
            6: ["Expected to.", "Expected to."],
            7: ["Particípio perfeito — having died.", "Perfect participle — having died."],
            8: ["As much X as Y.", "As much X as Y."]
          } },
        { lines: [
            "Particles such as W and Z were predicted to be [[1]].",
            "The theory needed to [[2]] symmetry and experiment.",
            "The Higgs field is [[3]].",
            "The boson is very [[4]].",
            "The [[5]] of the discovery was five sigma.",
            "Physicists look for small [[6]] from the theory."
          ],
          hint: { 1: "MASS", 2: "RECONCILIATION", 3: "PERVADE", 4: "LIFE", 5: "SIGNIFY", 6: "DEVIATE" },
          answers: { 1: "massless", 2: "reconcile", 3: "all-pervading", 4: "short-lived", 5: "significance", 6: "deviations" },
          why: {
            1: ["Mass + -less — massless.", "Mass + -less."],
            2: ["Verbo — reconcile.", "Verb — reconcile."],
            3: ["Adjetivo composto — all-pervading.", "Compound adjective — all-pervading."],
            4: ["Adjetivo composto — short-lived.", "Compound adjective — short-lived."],
            5: ["Substantivo — significance.", "Noun — significance."],
            6: ["Substantivo plural — deviations.", "Plural noun — deviations."]
          } },
        { lines: [
            ["The Standard Model explains three of the four forces.", "ACCOUNTS", "The Standard Model [[1]] three of the four forces."],
            ["The mechanism made the theory and the experiments agree.", "RECONCILE", "The mechanism helped [[2]] theory and experiment."],
            ["The collider was partly built to answer the question.", "SETTLE", "The collider was designed in part to [[3]]."],
            ["Physicists searched carefully through the debris.", "SIFTED", "Physicists [[4]] the debris."],
            ["The discovery started something new as well as ending a search.", "MUCH", "The discovery was [[5]] beginning as an end."]
          ],
          answers: {
            1: ["accounts for"],
            2: ["to reconcile"],
            3: ["settle the question"],
            4: ["sifted through"],
            5: ["as much a"]
          },
          why: {
            1: ["Account for.", "Account for."],
            2: ["Help (to) + verbo.", "Help (to) + verb."],
            3: ["Settle the question.", "Settle the question."],
            4: ["Sift through.", "Sift through."],
            5: ["As much X as Y.", "As much X as Y."]
          } }
      ]
    },
    C1: {
      text: `
<h2>The Higgs boson and the logic of discovery</h2>
<p>Few scientific discoveries have been anticipated as long or as confidently as that of the Higgs boson. When the ATLAS and CMS collaborations announced on 4 July 2012 that they had each observed a new particle consistent with it, the result vindicated a theoretical proposal nearly half a century old and supplied the final missing component of the Standard Model of particle physics. It also illustrated, with unusual clarity, how modern physics proceeds: from mathematical consistency to prediction, and from prediction to experiments of almost unimaginable scale.</p>
<p>The theoretical problem was subtle. The gauge symmetries underlying the Standard Model's description of the weak force appeared to require that the force-carrying W and Z bosons be massless — yet the short range of the weak interaction implied that they were, in fact, heavy. In 1964, Peter Higgs, and independently François Englert and Robert Brout, among others, showed how this tension could be resolved through spontaneous symmetry breaking: a field permeating all of space could endow particles with mass while preserving the symmetry of the underlying equations. A distinctive consequence was the existence of a massive scalar particle, the quantum of that field.</p>
<p>Testing the prediction proved formidably difficult. The boson's mass was not specified by the theory, it is produced only rarely, and it decays almost instantaneously into lighter particles that must be reconstructed from the debris of collisions. The Large Hadron Collider, a 27-kilometre ring beneath the French–Swiss border, was conceived partly to close the remaining window in which the particle could lie. Its detectors, each run by thousands of physicists, recorded billions of proton collisions, and the signal emerged only through painstaking statistical analysis. By mid-2012 both experiments independently reported an excess at roughly 125 gigaelectronvolts that reached the five-sigma threshold conventionally required for a discovery.</p>
<p>The Nobel Prize in Physics awarded to Higgs and Englert in 2013 — Brout having died two years earlier — recognized the triumph of the prediction. Yet the discovery paradoxically sharpened the field's unresolved questions. The Standard Model offers no account of gravity or dark matter, and the measured Higgs mass raises puzzles about why it is not vastly larger, a so-called problem of naturalness. That the particle has so far behaved exactly as predicted is both a vindication and a frustration: physicists had hoped that it would also reveal the first cracks in a theory widely regarded as incomplete.</p>`,
      vocab: [["to anticipate", "prever, antecipar"], ["to vindicate", "dar razão a, confirmar"], ["component", "componente"], ["consistency", "consistência"], ["gauge symmetry", "simetria de calibre"], ["weak force", "força fraca"], ["force-carrying", "portador de força"], ["short range", "curto alcance"], ["spontaneous symmetry breaking", "quebra espontânea de simetria"], ["to permeate", "permear"], ["to endow with", "dotar de"], ["scalar particle", "partícula escalar"], ["quantum", "quantum"], ["formidably", "extraordinariamente"], ["to reconstruct", "reconstruir"], ["to conceive", "conceber"], ["painstaking", "meticuloso"], ["excess", "excesso (de eventos)"], ["threshold", "limiar"], ["naturalness", "naturalidade (problema da)"], ["crack", "rachadura, falha"]],
      task: {
        pt: `<p>Escreva um ensaio curto, de 250 a 300 palavras, em inglês. Pergunta: a descoberta do bóson de Higgs foi mais importante por confirmar uma teoria ou por mostrar os limites dela? O que isso diz sobre como a ciência avança?</p><p>Apresente os dois lados, use exemplos do texto, considere ao menos um contra-argumento e conclua com uma posição clara. Use registro formal.</p>`,
        en: `<p>Write a short essay of 250 to 300 words in English. Question: was the discovery of the Higgs boson more important for confirming a theory or for revealing its limits? What does this say about how science advances?</p><p>Present both sides, use examples from the text, address at least one counterargument and end with a clear position. Use a formal register.</p>` },
      about: "on whether the Higgs discovery mattered more for confirming or revealing the limits of a theory",
      ex: [
        [
          ["The author says the discovery illustrated how physics moves ___.", ["from mathematical consistency to prediction to experiment", "from experiment to accident", "from philosophy to engineering"], "Da consistência matemática à previsão e ao experimento.", "From consistency to prediction to experiment."],
          ["The theoretical tension was that W and Z bosons seemed ___.", ["required to be massless but were actually heavy", "too light to detect", "identical to photons"], "Teriam de ser sem massa, mas eram pesados.", "Required to be massless but heavy."],
          ["Spontaneous symmetry breaking allowed particles to gain mass while ___.", ["preserving the symmetry of the equations", "breaking all equations", "removing the weak force"], "Preservando a simetria das equações.", "Preserving the symmetry of the equations."],
          ["The LHC was conceived partly to ___.", ["close the remaining window for the particle's mass", "study gravity", "create dark matter"], "Fechar a faixa restante para a massa da partícula.", "Close the remaining mass window."],
          ["The \"problem of naturalness\" concerns why ___.", ["the Higgs mass is not vastly larger", "the Higgs exists", "gravity is weak"], "A massa do Higgs não é muito maior.", "The Higgs mass is not vastly larger."],
          ["The particle behaving exactly as predicted is described as ___.", ["both a vindication and a frustration", "purely a success", "a failure"], "Tanto uma confirmação quanto uma frustração.", "Both a vindication and a frustration."]
        ],
        { lines: [
            "Few discoveries have been anticipated as long [[1]] that of the Higgs boson.",
            "The symmetries appeared to require that the bosons [[2]] massless.",
            "The tension could be resolved [[3]] spontaneous symmetry breaking.",
            "A field could endow particles [[4]] mass.",
            "Its mass was not specified [[5]] the theory.",
            "The signal emerged only [[6]] painstaking analysis.",
            "Both experiments reported an excess at roughly 125 GeV, [[7]] reached the five-sigma threshold.",
            "Physicists had hoped it would reveal the first cracks [[8]] the theory."
          ],
          answers: { 1: "as", 2: "be", 3: "through", 4: "with", 5: "by", 6: "through", 7: "which", 8: "in" },
          why: {
            1: ["As long as.", "As long as."],
            2: ["Subjuntivo — require that they be.", "Subjunctive — require that they be."],
            3: ["Through — por meio de.", "Through."],
            4: ["Endow with.", "Endow with."],
            5: ["Passiva — by.", "Passive — by."],
            6: ["Through analysis.", "Through analysis."],
            7: ["Relativo — which.", "Relative — which."],
            8: ["Cracks in.", "Cracks in."]
          } },
        { lines: [
            "The discovery [[1]] a proposal almost fifty years old.",
            "Modern physics relies on mathematical [[2]].",
            "A field [[3]] all of space.",
            "Testing the prediction was [[4]] difficult.",
            "The analysis was slow and [[5]].",
            "The theory is widely regarded as [[6]]."
          ],
          hint: { 1: "VINDICATION", 2: "CONSISTENT", 3: "PERMEATION", 4: "FORMIDABLE", 5: "PAINS", 6: "COMPLETE" },
          answers: { 1: "vindicated", 2: "consistency", 3: "permeates", 4: "formidably", 5: "painstaking", 6: "incomplete" },
          why: {
            1: ["Verbo no passado — vindicated.", "Past verb — vindicated."],
            2: ["Substantivo — consistency.", "Noun — consistency."],
            3: ["Verbo, 3ª pessoa — permeates.", "Verb, third person — permeates."],
            4: ["Advérbio — formidably.", "Adverb — formidably."],
            5: ["Adjetivo — painstaking.", "Adjective — painstaking."],
            6: ["In- + complete — incomplete.", "In- + complete."]
          } },
        { lines: [
            ["Scientists had expected the discovery for a very long time.", "ANTICIPATED", "Few discoveries [[1]] as long as this one."],
            ["The result proved that a nearly fifty-year-old proposal was right.", "VINDICATED", "The result [[2]] nearly fifty years old."],
            ["A field could give particles mass.", "ENDOW", "A field could [[3]] mass."],
            ["The theory did not determine the boson's mass.", "SPECIFIED", "The boson's mass [[4]] the theory."],
            ["Physicists had hoped to see the first weaknesses in the theory.", "CRACKS", "Physicists had hoped to see [[5]] the theory."]
          ],
          answers: {
            1: ["have been anticipated", "had been anticipated"],
            2: ["vindicated a proposal", "vindicated a theoretical proposal"],
            3: ["endow particles with"],
            4: ["was not specified by"],
            5: ["the first cracks in"]
          },
          why: {
            1: ["Present perfect passivo.", "Present perfect passive."],
            2: ["Vindicate + objeto.", "Vindicate + object."],
            3: ["Endow X with Y.", "Endow X with Y."],
            4: ["Passiva — be specified by.", "Passive — be specified by."],
            5: ["Cracks in.", "Cracks in."]
          } }
      ]
    }
  }
};
