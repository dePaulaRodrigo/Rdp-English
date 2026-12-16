export default {
  set: "telehealth-brazil", area: "medicina", icon: "📱", order: 691, year: 2022,
  title: "The Doctor Will See You Online",
  sub: { pt: "A lei brasileira da telessaúde (Lei 14.510/2022)", en: "Brazil's telehealth law (Law 14,510/2022)" },
  sum: { pt: "A pandemia de covid-19 obrigou o Brasil a liberar a telemedicina às pressas, por uma lei de emergência de 2020. Em dezembro de 2022, a Lei 14.510 tornou a telessaúde permanente, para todas as profissões da saúde, no SUS e na rede privada. O texto explica o que a lei permite, os princípios que ela fixa, como ficam receitas e atestados, e os desafios de uma consulta feita pela tela.", en: "The COVID-19 pandemic forced Brazil to allow telemedicine in a hurry, through an emergency law in 2020. In December 2022, Law 14,510 made telehealth permanent for all health professions, in the public health system (SUS) and in private care. The text explains what the law allows, the principles it sets, what happens to prescriptions and medical certificates, and the challenges of a consultation through a screen." },
  tags: ["medicine", "medicina", "telehealth", "telessaúde", "telemedicine", "telemedicina", "Brazil", "Brasil", "SUS", "law", "lei", "prescription", "receita", "CFM"],
  pro: "doctor",
  about: "about Brazil's telehealth law",
  vocabCheck: "Check my medical and legal vocabulary: tell me if any term would sound wrong or unusual to an English-speaking doctor or health administrator, and suggest the standard term.",
  styleCheck: "Comment on register and style: point out phrases that sound unnatural, too informal or translated from Portuguese, and suggest how a health policy brief would phrase them.",
  sources: [
    ["Planalto — Lei nº 14.510, de 27 de dezembro de 2022 (telessaúde)", "https://www.planalto.gov.br/ccivil_03/_ato2019-2022/2022/lei/L14510.htm"],
    ["Agência Senado — Lei autoriza telessaúde com autonomia para profissionais e consentimento de pacientes (2022)", "https://www12.senado.leg.br/noticias/materias/2022/12/28/lei-autoriza-telessaude-com-autonomia-para-profissionais-e-consentimento-de-pacientes"],
    ["Conselho Federal de Medicina — Lei nº 14.510/22 regulamenta a prática da telessaúde", "https://portal.cfm.org.br/noticias/lei-no-14-510-22-regulamenta-pratica"],
    ["Planalto — Lei nº 13.989, de 15 de abril de 2020 (telemedicina durante a pandemia)", "https://www.planalto.gov.br/ccivil_03/_ato2019-2022/2020/lei/l13989.htm"],
  ],
  levels: {
    A2: {
      text: `
<h2>A doctor on your phone</h2>
<p>Before 2020, in Brazil, most people saw a doctor only in person. They went to a clinic or a hospital and waited in line. Then the COVID-19 pandemic arrived, and people needed to stay at home. In April 2020, a special law allowed doctors to see patients online, by video call. It was only for the pandemic.</p>
<p>Many people liked it. A patient in a small town could talk to a specialist in a big city. People with a busy job did not need to take a whole day off. So, in December 2022, Brazil approved a new law: Law 14,510. It made telehealth permanent.</p>
<p>The law is not only for doctors. Nurses, psychologists, nutritionists and other health professionals can also work online. It is valid in public hospitals (the SUS) and in private clinics.</p>
<p>There are some rules. The patient must agree to an online consultation and can always ask to see the professional in person. The professional decides if an online visit is safe or if the patient needs to come to the clinic. Prescriptions and medical certificates with an electronic signature are valid in the whole country.</p>`,
      vocab: [["in person", "pessoalmente, presencialmente"], ["clinic", "clínica"], ["to wait in line", "esperar na fila"], ["pandemic", "pandemia"], ["video call", "videochamada"], ["specialist", "especialista"], ["busy", "ocupado"], ["to take a day off", "tirar um dia de folga"], ["permanent", "permanente"], ["nurse", "enfermeiro(a)"], ["valid", "válido"], ["to agree", "concordar"], ["consultation", "consulta"], ["prescription", "receita"], ["medical certificate", "atestado médico"], ["electronic signature", "assinatura eletrônica"]],
      task: {
        pt: `<p>Escreva de 3 a 5 frases em inglês sobre o texto. Responda: o que mudou em 2020 e em 2022? Quais são duas regras da lei? Você já teve uma consulta online? Gostou?</p><p>Use o passado e o presente: <i>allowed, approved; can, must</i>.</p>`,
        en: `<p>Write 3 to 5 sentences in English about the text. Answer: what changed in 2020 and in 2022? What are two rules of the law? Have you ever had an online consultation? Did you like it?</p><p>Use the past and the present: <i>allowed, approved; can, must</i>.</p>` },
      ex: [
        [
          ["The first law about online consultations, in 2020, was ___.", ["only for the pandemic", "permanent", "only for nurses"], "Era só para a pandemia.", "It was only for the pandemic."],
          ["Law 14,510 was approved in ___.", ["December 2022", "April 2020", "January 2020"], "Dezembro de 2022.", "December 2022."],
          ["The new law is for ___.", ["many health professionals", "doctors only", "hospitals only"], "Vale para várias profissões da saúde.", "It covers many health professions."],
          ["The patient can always ___.", ["ask for an in-person visit", "choose the price", "refuse to pay"], "Pode pedir atendimento presencial.", "They can ask for an in-person visit."],
          ["Electronic prescriptions are valid ___.", ["in the whole country", "only in São Paulo", "only in hospitals"], "Em todo o país.", "In the whole country."]
        ],
        [
          ["A paper from a doctor that says which medicine you need is a ___.", ["prescription", "signature", "pandemic"], "Prescription — receita.", "Prescription."],
          ["A doctor who knows a lot about one area is a ___.", ["specialist", "nurse", "patient"], "Specialist — especialista.", "Specialist."],
          ["When you meet someone face to face, you see them ___.", ["in person", "online", "by phone"], "In person — pessoalmente.", "In person."],
          ["Something that does not end is ___.", ["permanent", "busy", "valid"], "Permanent — permanente.", "Permanent."],
          ["A meeting with a doctor is a ___.", ["consultation", "certificate", "line"], "Consultation — consulta.", "Consultation."]
        ],
        { lines: [
            "During the [[1]], a special law allowed online consultations.",
            "A patient in a small town could talk to a [[2]] in a big city.",
            "In 2022, Law 14,510 made telehealth [[3]].",
            "The patient must [[4]] to an online visit and can ask to see the professional in [[5]].",
            "Electronic [[6]] are valid in the whole country."
          ],
          bank: ["pandemic", "specialist", "permanent", "agree", "person", "prescriptions", "holiday", "forget", "tickets"],
          answers: { 1: "pandemic", 2: "specialist", 3: "permanent", 4: "agree", 5: "person", 6: "prescriptions" },
          why: {
            1: ["Pandemic — pandemia.", "Pandemic."],
            2: ["Specialist — especialista.", "Specialist."],
            3: ["Permanent — permanente.", "Permanent."],
            4: ["Agree to — concordar com.", "Agree to."],
            5: ["In person — pessoalmente.", "In person."],
            6: ["Prescriptions — receitas.", "Prescriptions."]
          } },
        { id: "prepositions", title: "In, At, On or By?",
          ipt: "Escolha a preposição certa em cada lacuna.",
          ien: "Choose the correct preposition in each blank.",
          lines: [
            "The emergency law started [[1]] April 2020.",
            "The new law was signed [[2]] 27 December 2022.",
            "Patients can talk to a doctor [[3]] video call.",
            "Many people work [[4]] home now.",
            "You can always see the doctor [[5]] person."
          ],
          opts: { 1: ["in", "on", "at"], 2: ["on", "in", "at"], 3: ["by", "on", "in"], 4: ["at", "in", "on"], 5: ["in", "on", "by"] },
          answers: { 1: "in", 2: "on", 3: "by", 4: "at", 5: "in" },
          why: {
            1: ["Meses e anos — in.", "Months and years — in."],
            2: ["Datas completas — on.", "Full dates — on."],
            3: ["Meio de comunicação — by video call.", "Means of communication — by video call."],
            4: ["Expressão fixa — at home.", "Fixed expression — at home."],
            5: ["Expressão fixa — in person.", "Fixed expression — in person."]
          } }
      ]
    },
    B1: {
      text: `
<h2>From emergency to everyday care</h2>
<p>Telemedicine was not new in Brazil in 2020. Hospitals already used it to send exams to distant specialists, and some universities ran programs that connected rural health posts to experts. But a consultation between a doctor and a patient through a screen was, for most people, unusual. The COVID-19 pandemic changed that almost overnight. In April 2020, Law 13,989 authorized telemedicine "while the crisis lasts."</p>
<p>When the emergency ended, millions of patients and professionals had become used to remote care, and nobody wanted to go back to the old situation. In May 2022, the Federal Council of Medicine (CFM) published new ethical rules for telemedicine. Then, on 27 December 2022, Law 14,510 made the practice permanent. It changed the law that created the SUS, Brazil's public health system, and replaced the emergency law of 2020.</p>
<p>The new law uses the broader term "telehealth," which covers all regulated health professions, from medicine and nursing to psychology and physiotherapy. It sets several principles: the professional's autonomy, the patient's free and informed consent, the patient's right to refuse remote care and receive in-person care instead, confidentiality of data and "digital responsibility." Documents such as prescriptions, exam requests and medical certificates are valid nationwide when they have a qualified electronic signature.</p>
<p>The law also says that companies that hire doctors for telemedicine must register with the regional medical council in their state. For patients, especially those far from big cities, the benefits are clear. The challenges are also real: not everyone has a good internet connection, and some conditions still require a physical examination.</p>`,
      vocab: [["distant", "distante"], ["health post", "posto de saúde"], ["almost overnight", "quase da noite para o dia"], ["to authorize", "autorizar"], ["to last", "durar"], ["to become used to", "acostumar-se a"], ["remote care", "atendimento a distância"], ["ethical rules", "normas éticas"], ["broader", "mais amplo"], ["regulated profession", "profissão regulamentada"], ["physiotherapy", "fisioterapia"], ["informed consent", "consentimento informado"], ["to refuse", "recusar"], ["confidentiality", "sigilo, confidencialidade"], ["nationwide", "em todo o país"], ["exam request", "pedido de exame"], ["to register", "registrar-se"], ["physical examination", "exame físico"]],
      task: {
        pt: `<p>Escreva um parágrafo de 80 a 120 palavras em inglês. Explique, com as suas palavras, como a telessaúde passou de medida de emergência a prática permanente no Brasil, e cite dois princípios da lei. Termine com a sua opinião: para que tipo de consulta a telessaúde funciona bem, e para qual não funciona?</p><p>Dica: use conectores como <i>at first, later, however, for example</i>.</p>`,
        en: `<p>Write a paragraph of 80 to 120 words in English. Explain, in your own words, how telehealth went from an emergency measure to a permanent practice in Brazil, and mention two principles of the law. End with your opinion: for what kind of consultation does telehealth work well, and for what kind does it not?</p><p>Tip: use linking words such as <i>at first, later, however, for example</i>.</p>` },
      ex: [
        [
          ["Before 2020, telemedicine in Brazil was mainly used ___.", ["between professionals, such as sending exams to specialists", "for all consultations", "only by private clinics"], "Entre profissionais, como enviar exames.", "Between professionals, such as sending exams."],
          ["Law 13,989 of 2020 authorized telemedicine ___.", ["only while the crisis lasted", "forever", "only for psychologists"], "Enquanto durasse a crise.", "While the crisis lasted."],
          ["Law 14,510 changed ___.", ["the law that created the SUS", "the Constitution", "the CFM's rules"], "Alterou a lei do SUS.", "It amended the SUS law."],
          ["The term \"telehealth\" is used because the law ___.", ["covers all regulated health professions", "is only for doctors", "is only for hospitals"], "Abrange todas as profissões de saúde.", "It covers all health professions."],
          ["Companies that hire doctors for telemedicine must ___.", ["register with the regional medical council", "pay a special tax", "work only in the SUS"], "Registrar-se no CRM do estado.", "Register with the state medical council."]
        ],
        { title: "Health Vocabulary in Context",
          lines: [
            "During the pandemic, telemedicine changed almost [[1]].",
            "Patients and doctors became used to [[2]] care.",
            "The patient must give free and informed [[3]].",
            "The patient has the right to [[4]] remote care.",
            "Health data must be kept under strict [[5]].",
            "Some conditions still require a physical [[6]]."
          ],
          bank: ["overnight", "remote", "consent", "refuse", "confidentiality", "examination", "tomorrow", "payment", "accept"],
          answers: { 1: "overnight", 2: "remote", 3: "consent", 4: "refuse", 5: "confidentiality", 6: "examination" },
          why: {
            1: ["Almost overnight — quase da noite para o dia.", "Almost overnight."],
            2: ["Remote care — atendimento a distância.", "Remote care."],
            3: ["Informed consent — consentimento informado.", "Informed consent."],
            4: ["Refuse — recusar.", "Refuse."],
            5: ["Confidentiality — sigilo.", "Confidentiality."],
            6: ["Physical examination — exame físico.", "Physical examination."]
          } },
        { lines: [
            "Telemedicine was [[1]] for most patients before 2020.",
            "The CFM published new [[2]] rules in 2022.",
            "The law protects the professional's [[3]].",
            "Prescriptions are valid with a qualified [[4]] signature.",
            "Some patients have an [[5]] internet connection.",
            "The [[6]] for patients in rural areas are clear."
          ],
          hint: { 1: "USUAL", 2: "ETHICS", 3: "AUTONOMOUS", 4: "ELECTRONICS", 5: "RELIABLE", 6: "BENEFICIAL" },
          answers: { 1: "unusual", 2: "ethical", 3: "autonomy", 4: "electronic", 5: "unreliable", 6: "benefits" },
          why: {
            1: ["Un- + usual — unusual.", "Un- + usual — unusual."],
            2: ["Adjetivo de ethics — ethical.", "Adjective from ethics — ethical."],
            3: ["Substantivo de autonomous — autonomy.", "Noun from autonomous — autonomy."],
            4: ["Adjetivo — electronic.", "Adjective — electronic."],
            5: ["Un- + reliable — unreliable.", "Un- + reliable — unreliable."],
            6: ["Substantivo plural — benefits.", "Plural noun — benefits."]
          } },
        [
          ["The text suggests that the 2022 law was approved because ___.", ["people did not want to lose remote care", "the pandemic was starting", "the CFM asked to ban telemedicine"], "Ninguém queria voltar atrás.", "Nobody wanted to go back."],
          ["The right to refuse remote care protects patients who ___.", ["prefer or need face-to-face care", "want cheaper care", "live in big cities"], "Quem prefere ou precisa do presencial.", "Those who prefer or need in-person care."],
          ["Requiring companies to register suggests concern about ___.", ["quality and supervision", "taxes", "advertising"], "Fiscalização e qualidade.", "Supervision and quality."],
          ["The last paragraph implies that telehealth ___.", ["cannot replace every in-person visit", "is dangerous", "is only for rich people"], "Não substitui todo atendimento presencial.", "It cannot replace every in-person visit."]
        ]
      ]
    },
    B2: {
      text: `
<h2>Making the exception the rule</h2>
<p>Emergency measures have a way of outliving the emergencies that justify them. Brazil's experience with telemedicine is a case in point, although here the persistence was by design rather than by inertia. Before 2020, the Federal Council of Medicine had allowed remote practice only within narrow limits, chiefly for exchanges between professionals such as teleradiology and second opinions. Direct doctor-to-patient video consultations occupied a regulatory grey area.</p>
<p>The COVID-19 pandemic swept that ambiguity aside. Law 13,989, enacted in April 2020, authorized telemedicine for the duration of the public health emergency. Within two years, remote consultations had become a routine feature of both private and public care, and the Council, in Resolution 2,314 of May 2022, issued a comprehensive ethical framework for the practice. The legislative response came on 27 December 2022, when Law 14,510 inserted a new chapter on telehealth into Law 8,080 of 1990, the statute that organizes the SUS, and repealed the emergency law.</p>
<p>The statute's choice of the word "telehealth" over "telemedicine" was deliberate: it extends to every regulated health profession, leaving the detailed ethical rules to each professional council. It enshrines a set of principles, including professional autonomy, the patient's free and informed consent, the right to decline remote care in favor of in-person attendance, confidentiality and digital responsibility. Professionals retain discretion to decide whether a remote consultation is appropriate, and acts performed remotely, such as prescriptions and certificates bearing qualified electronic signatures, are valid throughout the country. Companies that contract physicians for telemedicine must register, together with a medical technical director, with the regional council of the state where they are based.</p>
<p>Supporters see the law as a tool for reducing geographical inequality in a country where specialists are heavily concentrated in large cities. Skeptics worry about fragmented care, the commercialization of quick online consultations and the digital divide, which risks excluding precisely the patients who stand to gain most.</p>`,
      vocab: [["to outlive", "sobreviver a, durar mais que"], ["a case in point", "um bom exemplo"], ["by design", "intencionalmente"], ["inertia", "inércia"], ["teleradiology", "telerradiologia"], ["second opinion", "segunda opinião"], ["grey area", "zona cinzenta"], ["to sweep aside", "varrer, eliminar"], ["to enact", "promulgar"], ["ethical framework", "marco ético"], ["statute", "lei, estatuto"], ["to repeal", "revogar"], ["to enshrine", "consagrar"], ["to decline", "recusar"], ["discretion", "discricionariedade, critério"], ["qualified electronic signature", "assinatura eletrônica qualificada"], ["technical director", "diretor técnico"], ["geographical inequality", "desigualdade geográfica"], ["fragmented care", "cuidado fragmentado"], ["digital divide", "exclusão digital"]],
      task: {
        pt: `<p>Escreva de 150 a 200 palavras em inglês, em dois parágrafos.</p><ol><li>Explique, como num informe para gestores de saúde, o caminho da telemedicina no Brasil de 2020 a 2022 e os principais pontos da Lei 14.510.</li><li>Dê a sua opinião: a lei reduz ou aumenta as desigualdades no acesso à saúde? Que medida complementar você recomendaria?</li></ol>`,
        en: `<p>Write 150 to 200 words in English, in two paragraphs.</p><ol><li>Explain, as in a briefing for health managers, the path of telemedicine in Brazil from 2020 to 2022 and the main points of Law 14,510.</li><li>Give your opinion: does the law reduce or increase inequalities in access to health care? What complementary measure would you recommend?</li></ol>` },
      ex: [
        [
          ["The first sentence suggests that emergency measures often ___.", ["continue after the emergency is over", "fail quickly", "are never used"], "Costumam sobreviver às emergências.", "They tend to outlive emergencies."],
          ["In Brazil, the persistence of telemedicine was ___.", ["intentional", "accidental", "temporary"], "Por intenção, não por inércia.", "By design, not by inertia."],
          ["Before 2020, direct video consultations were ___.", ["in a regulatory grey area", "explicitly allowed", "a crime"], "Zona cinzenta regulatória.", "A regulatory grey area."],
          ["Law 14,510 left the detailed ethical rules to ___.", ["each professional council", "the Ministry of Health", "private companies"], "Cada conselho profissional.", "Each professional council."],
          ["Skeptics fear that the digital divide may exclude ___.", ["those who would benefit most", "doctors in big cities", "private hospitals"], "Justamente quem mais ganharia.", "Precisely those who stand to gain most."]
        ],
        { lines: [
            "Emergency measures have a way [[1]] outliving the emergencies that justify them.",
            "The persistence was by design rather [[2]] by inertia.",
            "The law authorized telemedicine [[3]] the duration of the emergency.",
            "[[4]] two years, remote consultations had become routine.",
            "The statute chose the word \"telehealth\" [[5]] \"telemedicine.\"",
            "Patients can decline remote care in favor [[6]] in-person attendance.",
            "Companies must register with the council of the state [[7]] they are based.",
            "The digital divide risks excluding the patients who stand [[8]] gain most."
          ],
          answers: { 1: "of", 2: "than", 3: "for", 4: "Within", 5: "over", 6: "of", 7: "where", 8: "to" },
          why: {
            1: ["Have a way of + -ing — costumar.", "Have a way of + -ing."],
            2: ["Rather than.", "Rather than."],
            3: ["For the duration of — durante.", "For the duration of."],
            4: ["Within + período — em menos de.", "Within + period."],
            5: ["Choose X over Y — preferir X a Y.", "Choose X over Y."],
            6: ["In favor of — em favor de.", "In favor of."],
            7: ["Where — onde.", "Where."],
            8: ["Stand to gain — ter a ganhar.", "Stand to gain."]
          } },
        { lines: [
            "The Council issued a [[1]] ethical framework.",
            "Law 14,510 [[2]] the emergency law of 2020.",
            "The law protects the patient's [[3]] consent.",
            "Professionals have [[4]] to decide whether remote care is appropriate.",
            "Specialists are heavily [[5]] in large cities.",
            "Critics fear the [[6]] of quick online consultations."
          ],
          hint: { 1: "COMPREHEND", 2: "REPEAL", 3: "INFORM", 4: "DISCREET", 5: "CONCENTRATION", 6: "COMMERCE" },
          answers: { 1: "comprehensive", 2: "repealed", 3: "informed", 4: "discretion", 5: "concentrated", 6: "commercialization" },
          why: {
            1: ["Adjetivo — comprehensive.", "Adjective — comprehensive."],
            2: ["Passado — repealed.", "Past — repealed."],
            3: ["Particípio adjetivo — informed.", "Participial adjective — informed."],
            4: ["Substantivo — discretion (critério).", "Noun — discretion."],
            5: ["Particípio — concentrated.", "Participle — concentrated."],
            6: ["Commerce → commercialize → commercialization.", "Commerce → commercialize → commercialization."]
          } },
        { lines: [
            ["Emergency measures often last longer than the emergencies.", "OUTLIVE", "Emergency measures often [[1]] emergencies."],
            ["The law permitted telemedicine while the emergency lasted.", "DURATION", "The law permitted telemedicine [[2]] the emergency."],
            ["Patients may refuse remote care and choose in-person attendance.", "FAVOR", "Patients may decline remote care [[3]] in-person attendance."],
            ["Professionals can decide whether a remote consultation is appropriate.", "DISCRETION", "Professionals [[4]] decide whether a remote consultation is appropriate."],
            ["The patients who could benefit most may be excluded.", "STAND", "The patients who [[5]] most may be excluded."]
          ],
          answers: {
            1: ["outlive the"],
            2: ["for the duration of"],
            3: ["in favor of"],
            4: ["have discretion to", "retain discretion to", "have the discretion to"],
            5: ["stand to gain", "stand to benefit"]
          },
          why: {
            1: ["Outlive + objeto.", "Outlive + object."],
            2: ["For the duration of.", "For the duration of."],
            3: ["In favor of.", "In favor of."],
            4: ["Have discretion to + verbo.", "Have discretion to + verb."],
            5: ["Stand to gain — ter a ganhar.", "Stand to gain."]
          } }
      ]
    },
    C1: {
      text: `
<h2>Regulating care at a distance: Brazil's telehealth statute</h2>
<p>Regulation of remote clinical practice tends to oscillate between two failure modes: excessive caution, which preserves a model of care that many patients can scarcely reach, and excessive permissiveness, which risks reducing medicine to transactional encounters mediated by apps. Brazil's trajectory between 2020 and 2022 offers an instructive example of a system moving, under pressure, from the first towards a deliberate middle ground.</p>
<p>Until the pandemic, the Federal Council of Medicine's position confined telemedicine largely to professional-to-professional interactions — teleradiology, teleconsultation between colleagues, remote monitoring under supervision. Direct remote consultations lacked clear authorization. Law 13,989/2020 resolved the matter provisionally, and its explicitly temporary character created a policy cliff: once the emergency was declared over, a practice that had become embedded in both the SUS and private networks would lose its legal footing. The Council's Resolution 2,314/2022 provided a detailed deontological framework, but a resolution of a professional body could not, by itself, settle questions spanning several professions and the organization of the public system.</p>
<p>Law 14,510, of 27 December 2022, addressed this by amending Law 8,080/1990 rather than enacting a freestanding statute — a choice that situates telehealth within the principles of the SUS, including universality and integrality, rather than treating it as a market niche. Its definitional breadth ("telehealth" encompassing all regulated health professions) is matched by regulatory deference: the statute establishes principles — professional autonomy, free and informed consent, the patient's right to refuse remote care and to receive in-person attendance, confidentiality, digital responsibility — and leaves technical and ethical detail to the respective federal councils. It grants national validity to remotely issued acts bearing qualified electronic signatures, and it subjects intermediary companies contracting physicians to registration, with a medical technical director, at the regional council.</p>
<p>The statute's strengths are also the sources of its open questions. Professional discretion is the appropriate safeguard against inappropriate remote care, but it places considerable weight on individual judgment in commercial environments that reward volume. The right to in-person attendance is meaningful only where such attendance is available. And the promise of reducing geographic inequity depends on connectivity and digital literacy that are themselves unevenly distributed. The law, in short, creates the conditions for equitable telehealth; whether it delivers it will depend on implementation, financing and oversight.</p>`,
      vocab: [["to oscillate", "oscilar"], ["failure mode", "modo de falha"], ["permissiveness", "permissividade"], ["transactional encounter", "encontro transacional"], ["middle ground", "meio-termo"], ["to confine", "restringir"], ["remote monitoring", "monitoramento remoto"], ["provisionally", "provisoriamente"], ["policy cliff", "precipício regulatório (fim abrupto de uma norma)"], ["embedded", "enraizado, incorporado"], ["legal footing", "base legal"], ["deontological", "deontológico"], ["freestanding", "autônomo, independente"], ["universality and integrality", "universalidade e integralidade"], ["definitional breadth", "amplitude da definição"], ["regulatory deference", "deferência regulatória"], ["intermediary company", "empresa intermediadora"], ["to reward volume", "premiar o volume"], ["geographic inequity", "iniquidade geográfica"], ["digital literacy", "letramento digital"], ["oversight", "fiscalização"]],
      task: {
        pt: `<p>Escreva um ensaio curto, de 250 a 300 palavras, em inglês. Pergunta: a telessaúde deveria ser usada principalmente para levar especialistas a regiões remotas, ou também como opção de conveniência para quem já tem acesso a médicos?</p><p>Apresente os dois lados, use exemplos do texto, considere ao menos um contra-argumento e conclua com uma posição clara. Use registro formal.</p>`,
        en: `<p>Write a short essay of 250 to 300 words in English. Question: should telehealth be used mainly to bring specialists to remote regions, or also as a convenience option for people who already have access to doctors?</p><p>Present both sides, use examples from the text, address at least one counterargument and end with a clear position. Use a formal register.</p>` },
      about: "on how telehealth should be used in Brazil",
      ex: [
        [
          ["The first paragraph describes two risks: excessive caution and ___.", ["excessive permissiveness", "excessive cost", "excessive technology"], "Cautela e permissividade excessivas.", "Excessive caution and excessive permissiveness."],
          ["The emergency law created a \"policy cliff\" because ___.", ["remote care would lose its legal basis when the emergency ended", "it was too expensive", "doctors refused to use it"], "Perderia a base legal com o fim da emergência.", "It would lose its legal footing when the emergency ended."],
          ["The CFM resolution was insufficient on its own because ___.", ["it could not cover all professions and the public system", "it was illegal", "it banned telemedicine"], "Uma resolução não resolve questões de várias profissões e do SUS.", "It could not settle multi-profession and SUS questions."],
          ["Amending Law 8,080 rather than creating a new law ___.", ["places telehealth within the SUS principles", "made the law temporary", "excluded private clinics"], "Insere a telessaúde nos princípios do SUS.", "It situates telehealth within SUS principles."],
          ["\"Regulatory deference\" means that the statute ___.", ["leaves details to the professional councils", "copies foreign laws", "ignores ethics"], "Deixa os detalhes aos conselhos.", "It leaves details to the councils."],
          ["The final paragraph argues that the law's success depends on ___.", ["implementation, financing and oversight", "doctors' salaries", "new technology only"], "Implementação, financiamento e fiscalização.", "Implementation, financing and oversight."]
        ],
        { lines: [
            "Regulation tends to oscillate [[1]] two failure modes.",
            "Brazil moved, [[2]] pressure, towards a middle ground.",
            "The Council confined telemedicine largely [[3]] interactions between professionals.",
            "[[4]] the emergency was declared over, the practice would lose its legal footing.",
            "A resolution could not, [[5]] itself, settle these questions.",
            "The law amended Law 8,080 rather [[6]] enacting a freestanding statute.",
            "Its definitional breadth is matched [[7]] regulatory deference.",
            "The right to in-person attendance is meaningful only [[8]] such attendance is available."
          ],
          answers: { 1: "between", 2: "under", 3: "to", 4: ["Once", "When"], 5: "by", 6: "than", 7: "by", 8: "where" },
          why: {
            1: ["Oscillate between — oscilar entre.", "Oscillate between."],
            2: ["Under pressure — sob pressão.", "Under pressure."],
            3: ["Confine to — restringir a.", "Confine to."],
            4: ["Once — assim que.", "Once — as soon as."],
            5: ["By itself — por si só.", "By itself."],
            6: ["Rather than + -ing.", "Rather than + -ing."],
            7: ["Be matched by — ser acompanhado de.", "Be matched by."],
            8: ["Where — onde, nos casos em que.", "Where — in cases in which."]
          } },
        { lines: [
            "Excessive [[1]] can reduce medicine to quick transactions.",
            "The emergency law resolved the matter [[2]].",
            "The Council provided a detailed [[3]] framework.",
            "Remote care had become deeply [[4]] in the SUS.",
            "The law reflects regulatory [[5]] to the professional councils.",
            "Connectivity is [[6]] distributed across Brazil."
          ],
          hint: { 1: "PERMISSIVE", 2: "PROVISION", 3: "DEONTOLOGY", 4: "BED", 5: "DEFER", 6: "EVEN" },
          answers: { 1: "permissiveness", 2: "provisionally", 3: "deontological", 4: "embedded", 5: "deference", 6: "unevenly" },
          why: {
            1: ["Substantivo de permissive: -NESS — permissiveness.", "Noun from permissive: -NESS — permissiveness."],
            2: ["Provision → provisional → provisionally.", "Provision → provisional → provisionally."],
            3: ["Adjetivo de deontology — deontological.", "Adjective from deontology — deontological."],
            4: ["Em- + bed, no particípio — embedded.", "Em- + bed, participle — embedded."],
            5: ["Substantivo de defer — deference.", "Noun from defer — deference."],
            6: ["Un- + even + -ly — unevenly.", "Un- + even + -ly — unevenly."]
          } },
        { lines: [
            ["Regulation tends to swing from one failure mode to the other.", "OSCILLATE", "Regulation tends [[1]] two failure modes."],
            ["The practice would no longer have a legal basis.", "FOOTING", "The practice would [[2]]."],
            ["A resolution alone could not settle the questions.", "ITSELF", "A resolution [[3]] the questions."],
            ["The law did not create a freestanding statute; it amended Law 8,080.", "RATHER", "The law amended Law 8,080 [[4]] a freestanding statute."],
            ["Whether the law achieves equitable telehealth depends on implementation.", "DELIVERS", "Whether [[5]] equitable telehealth depends on implementation."]
          ],
          answers: {
            1: ["to oscillate between"],
            2: ["lose its legal footing"],
            3: ["could not by itself settle", "couldn't by itself settle"],
            4: ["rather than enacting", "rather than creating"],
            5: ["the law delivers"]
          },
          why: {
            1: ["Tend to + oscillate between.", "Tend to + oscillate between."],
            2: ["Lose its legal footing — perder a base legal.", "Lose its legal footing."],
            3: ["By itself — por si só.", "By itself."],
            4: ["Rather than + -ing.", "Rather than + -ing."],
            5: ["Whether + sujeito + verbo.", "Whether + subject + verb."]
          } }
      ]
    }
  }
};
