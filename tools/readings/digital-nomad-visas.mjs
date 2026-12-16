export default {
  set: "digital-nomad-visas", area: "viagem", icon: "💻", order: 1131, year: 2020,
  title: "Working from Anywhere",
  sub: { pt: "A onda dos vistos para nômades digitais (2020–2025)", en: "The wave of digital nomad visas (2020–2025)" },
  sum: { pt: "Em 2020, com o trabalho remoto em alta, a Estônia lançou um dos primeiros vistos para nômades digitais: uma permissão para morar no país enquanto se trabalha para empresas ou clientes do exterior. Barbados fez algo parecido na mesma época. Em poucos anos, dezenas de países criaram vistos semelhantes, inclusive o Brasil, em 2022. O texto explica como esses vistos funcionam, por que os países os oferecem e que desafios eles trazem.", en: "In 2020, with remote work booming, Estonia launched one of the first digital nomad visas: permission to live in the country while working for employers or clients abroad. Barbados did something similar at the same time. Within a few years, dozens of countries created similar visas, including Brazil in 2022. The text explains how these visas work, why countries offer them and what challenges they bring." },
  tags: ["travel", "viagem", "digital nomads", "nômades digitais", "visa", "visto", "remote work", "trabalho remoto", "Estonia", "Estônia", "Brazil", "Brasil", "immigration", "imigração", "relocation", "mudança de país"],
  pro: "travel or HR professional",
  about: "about digital nomad visas",
  vocabCheck: "Check my travel, immigration and remote-work vocabulary: tell me if any term would sound wrong or unusual to an English-speaking professional, and suggest the standard term.",
  styleCheck: "Comment on register and style: point out phrases that sound unnatural, too informal or translated from Portuguese, and suggest how a travel or business publication would phrase them.",
  sources: [
    ["EY — Global Immigration Index: Remote work and digital nomads (2025)", "https://www.ey.com/content/dam/ey-unified-site/ey-com/en-gl/insights/workforce/documents/ey-gl-global-immigration-index-remote-work-and-digital-nomads-11-25.pdf"],
    ["Fragomen — Digital nomads and remote workers (2025)", "https://www.fragomen.com/a/web/bnBrBtxyDHaEyjji3m1uJx/digital-nomads-and-remote-workers.pdf"],
    ["Expat Arrivals — Digital nomad visas: requirements, costs and applications", "https://expatarrivals.com/node/26155"],
    ["International Living — The top places overseas for remote workers", "https://internationalliving.com/the-top-10-places-overseas-for-remote-workers-now/"],
  ],
  levels: {
    A2: {
      text: `
<h2>A visa for remote workers</h2>
<p>A digital nomad is a person who works online and travels or lives in different countries. They can work from a laptop in a café in Lisbon, a beach in Bali or an apartment in Florianópolis. Their employer or their clients are in another country.</p>
<p>In the past, this was complicated. Many digital nomads entered countries with a tourist visa, but tourists are not allowed to work, and they can only stay for a short time.</p>
<p>In 2020, many people started working from home because of the pandemic. That year, Estonia, a small country in northern Europe, created a special visa for remote workers. Barbados, an island in the Caribbean, did the same. With these visas, people can live in the country for up to a year and work for companies abroad. They usually need to show that they earn a minimum amount of money every month.</p>
<p>Other countries copied the idea. Brazil created its digital nomad visa in 2022. By 2025, dozens of countries had a similar visa. For these countries, nomads are visitors who stay longer and spend money in local shops, restaurants and apartments.</p>`,
      vocab: [["digital nomad", "nômade digital"], ["to travel", "viajar"], ["laptop", "notebook"], ["employer", "empregador"], ["client", "cliente"], ["complicated", "complicado"], ["tourist visa", "visto de turista"], ["to be allowed to", "ter permissão para"], ["pandemic", "pandemia"], ["remote worker", "trabalhador remoto"], ["island", "ilha"], ["up to", "até"], ["abroad", "no exterior"], ["to earn", "ganhar (dinheiro)"], ["minimum", "mínimo"], ["to copy", "copiar"]],
      task: {
        pt: `<p>Escreva de 3 a 5 frases em inglês sobre o texto. Explique o que é um nômade digital e o que o visto permite. Diga para qual país você iria trabalhar remotamente e por quê.</p><p>Use: <i>I would like to work from... because...</i></p>`,
        en: `<p>Write 3 to 5 sentences in English about the text. Explain what a digital nomad is and what the visa allows. Say which country you would go to and work remotely, and why.</p><p>Use: <i>I would like to work from... because...</i></p>` },
      ex: [
        [
          ["A digital nomad's employer or clients are usually ___.", ["in another country", "in the same building", "on holiday"], "Em outro país.", "In another country."],
          ["The problem with a tourist visa is that tourists ___.", ["are not allowed to work", "cannot use laptops", "must stay for years"], "Turistas não podem trabalhar.", "Tourists are not allowed to work."],
          ["Estonia created its visa in ___.", ["2020", "2010", "2025"], "2020.", "2020."],
          ["To get the visa, people usually need to show ___.", ["a minimum monthly income", "a university degree", "a local job"], "Uma renda mínima mensal.", "A minimum monthly income."],
          ["Brazil created its digital nomad visa in ___.", ["2022", "2020", "2025"], "2022.", "2022."]
        ],
        [
          ["A person or company that pays you to work is your ___.", ["employer", "client", "nomad"], "Employer — empregador.", "Employer."],
          ["In another country is ___.", ["abroad", "at home", "inside"], "Abroad — no exterior.", "Abroad."],
          ["To receive money for work is to ___.", ["earn", "spend", "copy"], "Earn — ganhar.", "Earn."],
          ["A piece of land with water all around it is an ___.", ["island", "employer", "visa"], "Island — ilha.", "Island."],
          ["A small computer you can carry is a ___.", ["laptop", "desktop", "server"], "Laptop — notebook.", "Laptop."]
        ],
        { lines: [
            "A digital nomad works [[1]] and travels.",
            "Tourists are not [[2]] to work.",
            "In 2020, many people worked from home because of the [[3]].",
            "With the visa, people can live in the country for [[4]] to a year.",
            "They work for companies [[5]].",
            "Nomads spend money in local shops and [[6]]."
          ],
          bank: ["online", "allowed", "pandemic", "up", "abroad", "restaurants", "offline", "down", "hospitals"],
          answers: { 1: "online", 2: "allowed", 3: "pandemic", 4: "up", 5: "abroad", 6: "restaurants" },
          why: {
            1: ["Online — pela internet.", "Online."],
            2: ["Be allowed to — ter permissão.", "Be allowed to."],
            3: ["Pandemic — pandemia.", "Pandemic."],
            4: ["Up to — até.", "Up to."],
            5: ["Abroad — no exterior.", "Abroad."],
            6: ["Restaurants — restaurantes.", "Restaurants."]
          } },
        { id: "can-allowed", title: "Can, Can't and Be Allowed To",
          ipt: "Escolha a forma certa para falar de permissão: can / can't / is allowed to / are allowed to / aren't allowed to.",
          ien: "Choose the correct form to talk about permission: can / can't / is allowed to / are allowed to / aren't allowed to.",
          lines: [
            "Tourists [[1]] allowed to work in most countries.",
            "A digital nomad [[2]] work from a café or a beach.",
            "With the visa, remote workers [[3]] allowed to stay for up to a year.",
            "Without enough income, you [[4]] get the visa.",
            "In Brazil, a nomad [[5]] allowed to live in the country for one year."
          ],
          opts: { 1: ["aren't", "isn't", "don't"], 2: ["can", "cans", "is can"], 3: ["are", "is", "do"], 4: ["can't", "don't can", "aren't can"], 5: ["is", "are", "can"] },
          answers: { 1: "aren't", 2: "can", 3: "are", 4: "can't", 5: "is" },
          why: {
            1: ["Tourists (plural) + aren't allowed.", "Plural + aren't allowed."],
            2: ["Can + verbo.", "Can + verb."],
            3: ["Plural + are allowed.", "Plural + are allowed."],
            4: ["Can't + verbo.", "Can't + verb."],
            5: ["Singular + is allowed.", "Singular + is allowed."]
          } }
      ]
    },
    B1: {
      text: `
<h2>Countries compete for remote workers</h2>
<p>For years, people who worked online while travelling lived in a legal grey area. Many entered countries on tourist visas, which normally do not allow any kind of work and limit stays to a few months. Officially, they were tourists; in practice, they were working from cafés, co-working spaces and rented apartments.</p>
<p>The pandemic changed the picture. In 2020, as offices closed and millions of employees began working from home, some governments saw an opportunity. Barbados launched a "Welcome Stamp" that allowed remote workers to live on the island for a year, and Estonia, already known for its digital public services, introduced a digital nomad visa. Applicants had to prove that they worked for an employer or clients outside the country and that they earned more than a minimum monthly income.</p>
<p>The idea spread quickly. Within a few years, dozens of countries, from Portugal and Spain to Indonesia, Colombia and Argentina, had created similar schemes. Brazil introduced its own visa in 2022, asking applicants to show an income of at least 1,500 US dollars a month or savings of 18,000 dollars. A 2025 review by the consultancy EY counted more than 40 jurisdictions offering remote work visas or permits.</p>
<p>For host countries, the attraction is clear: nomads stay longer than ordinary tourists, rent apartments, eat in restaurants and bring money from abroad without taking local jobs. However, the visas also raise questions. Tax rules can be confusing, since people who stay long enough may become tax residents. In some popular cities, residents worry that well-paid newcomers push up rents. Governments are still adjusting the rules to balance these benefits and concerns.</p>`,
      vocab: [["legal grey area", "zona cinzenta (jurídica)"], ["to limit", "limitar"], ["in practice", "na prática"], ["co-working space", "espaço de coworking"], ["opportunity", "oportunidade"], ["to launch", "lançar"], ["public services", "serviços públicos"], ["applicant", "candidato, requerente"], ["to prove", "comprovar"], ["to spread", "espalhar-se"], ["scheme", "programa"], ["savings", "economias, poupança"], ["consultancy", "consultoria"], ["jurisdiction", "jurisdição"], ["permit", "autorização"], ["host country", "país anfitrião"], ["to raise questions", "levantar questões"], ["tax resident", "residente fiscal"], ["newcomer", "recém-chegado"], ["to push up", "fazer subir"]],
      task: {
        pt: `<p>Escreva um parágrafo de 80 a 120 palavras em inglês. Explique por que os países criaram vistos para nômades digitais e quais são as vantagens e os problemas. Termine com a sua opinião: o Brasil ganha ou perde com esse visto?</p><p>Dica: use <i>on the one hand, on the other hand, however, overall</i>.</p>`,
        en: `<p>Write a paragraph of 80 to 120 words in English. Explain why countries created digital nomad visas and what the advantages and problems are. End with your opinion: does Brazil win or lose with this visa?</p><p>Tip: use <i>on the one hand, on the other hand, however, overall</i>.</p>` },
      ex: [
        [
          ["Before 2020, many nomads worked on ___.", ["tourist visas", "work visas", "student visas"], "Vistos de turista.", "Tourist visas."],
          ["Estonia was already known for ___.", ["its digital public services", "its beaches", "its low taxes"], "Serviços públicos digitais.", "Its digital public services."],
          ["Applicants had to prove that they ___.", ["worked for employers or clients abroad", "spoke the local language", "owned a house"], "Trabalhavam para o exterior.", "Worked for employers or clients abroad."],
          ["Brazil's visa asks for ___.", ["1,500 dollars a month or 18,000 in savings", "a local employer", "a university degree"], "1.500 dólares/mês ou 18 mil em economias.", "1,500 a month or 18,000 saved."],
          ["Some residents worry that newcomers ___.", ["push up rents", "take all the jobs", "do not spend money"], "Fazem os aluguéis subirem.", "Push up rents."]
        ],
        { title: "Visa Vocabulary in Context",
          lines: [
            "Nomads lived in a legal grey [[1]].",
            "Barbados [[2]] a Welcome Stamp.",
            "Each [[3]] had to show a minimum income.",
            "The idea [[4]] quickly to other countries.",
            "Brazil also accepts proof of [[5]].",
            "People who stay long may become tax [[6]]."
          ],
          bank: ["area", "launched", "applicant", "spread", "savings", "residents", "zone", "closed", "tourists"],
          answers: { 1: "area", 2: "launched", 3: "applicant", 4: "spread", 5: "savings", 6: "residents" },
          why: {
            1: ["Grey area — zona cinzenta.", "Grey area."],
            2: ["Launched — lançou.", "Launched."],
            3: ["Applicant — candidato.", "Applicant."],
            4: ["Spread — espalhou-se.", "Spread."],
            5: ["Savings — economias.", "Savings."],
            6: ["Tax residents — residentes fiscais.", "Tax residents."]
          } },
        { lines: [
            "Tourist visas do not allow [[1]].",
            "Remote work became very [[2]] in 2020.",
            "Each country has its own [[3]].",
            "Nomads bring money from [[4]].",
            "Tax rules can be [[5]].",
            "Governments must [[6]] benefits and concerns."
          ],
          hint: { 1: "EMPLOY", 2: "POPULARITY", 3: "REQUIRE", 4: "BROAD", 5: "CONFUSE", 6: "BALANCED" },
          answers: { 1: "employment", 2: "popular", 3: "requirements", 4: "abroad", 5: "confusing", 6: "balance" },
          why: {
            1: ["Substantivo — employment.", "Noun — employment."],
            2: ["Adjetivo — popular.", "Adjective — popular."],
            3: ["Substantivo plural — requirements.", "Plural noun — requirements."],
            4: ["A- + broad — abroad.", "Abroad."],
            5: ["Adjetivo -ing — confusing.", "-ing adjective — confusing."],
            6: ["Verbo — balance.", "Verb — balance."]
          } },
        [
          ["Calling the pre-2020 situation a 'grey area' suggests that nomads ___.", ["were not clearly legal or illegal", "were always breaking the law", "had special visas"], "Não estavam clara e legalmente definidos.", "Were not clearly legal or illegal."],
          ["Governments saw the pandemic as an opportunity because ___.", ["many people could suddenly work from anywhere", "tourism was growing", "offices were opening"], "Muita gente passou a poder trabalhar de qualquer lugar.", "Many could work from anywhere."],
          ["The phrase 'without taking local jobs' explains why countries ___.", ["see nomads as an economic benefit", "fear nomads", "limit tourism"], "Veem nômades como benefício econômico.", "See nomads as an economic benefit."],
          ["The last sentence suggests that the rules ___.", ["are still changing", "are perfect", "will be cancelled"], "Ainda estão mudando.", "Are still changing."]
        ]
      ]
    },
    B2: {
      text: `
<h2>The rise of the digital nomad visa</h2>
<p>Long before the term became fashionable, freelancers and remote employees were working from beach towns and foreign capitals, typically on tourist visas that forbade employment and capped their stays. The arrangement was tolerated more than sanctioned: officially they were holidaymakers, while in reality they were answering emails and attending video calls from rented flats and co-working spaces.</p>
<p>The pandemic accelerated a shift that technology had already made possible. In mid-2020, with offices shuttered and travel collapsing, Barbados unveiled a one-year "Welcome Stamp" for remote workers, and Estonia, a pioneer of digital government, launched a dedicated digital nomad visa. The basic formula, which most later schemes would follow, was simple: applicants had to demonstrate that their employer or clients were based abroad and that their income exceeded a set monthly threshold.</p>
<p>What began as a handful of experiments soon became a global trend. Countries as different as Portugal, Croatia, Indonesia, Colombia and Argentina introduced their own versions, and Brazil followed in 2022 with a one-year, renewable visa requiring proof of at least US$1,500 a month or US$18,000 in savings. By late 2025, a review by the consultancy EY counted more than 40 jurisdictions offering remote work visas or permits, with several moving from short-term, tourism-oriented schemes towards longer and more predictable residence options.</p>
<p>The appeal for host countries lies in attracting relatively affluent residents who spend locally without competing for local jobs. Yet the policies raise thorny issues. Tax residency rules, which often apply after 183 days in a country, can leave nomads and their employers uncertain about where tax is owed. In sought-after cities, residents have voiced concern that newcomers paid in stronger currencies can drive up rents. The challenge for governments is to capture the benefits of mobile talent while ensuring that the people who live there permanently are not left worse off.</p>`,
      vocab: [["fashionable", "na moda"], ["to forbid", "proibir"], ["to cap", "limitar (um teto)"], ["to tolerate", "tolerar"], ["to sanction", "autorizar oficialmente"], ["holidaymaker", "turista, veranista"], ["to accelerate", "acelerar"], ["shuttered", "fechado"], ["to unveil", "apresentar, lançar"], ["pioneer", "pioneiro"], ["dedicated", "específico, dedicado"], ["threshold", "limite mínimo"], ["a handful of", "um punhado de"], ["renewable", "renovável"], ["predictable", "previsível"], ["affluent", "abastado"], ["thorny", "espinhoso"], ["sought-after", "muito procurado"], ["to voice concern", "manifestar preocupação"], ["mobile talent", "talentos móveis"], ["worse off", "em pior situação"]],
      task: {
        pt: `<p>Escreva de 150 a 200 palavras em inglês, em dois parágrafos.</p><ol><li>Explique, como num artigo para uma revista de negócios, por que tantos países criaram vistos para nômades digitais.</li><li>Sugira duas regras que uma cidade brasileira poderia adotar para aproveitar os benefícios sem prejudicar os moradores.</li></ol>`,
        en: `<p>Write 150 to 200 words in English, in two paragraphs.</p><ol><li>Explain, as in an article for a business magazine, why so many countries created digital nomad visas.</li><li>Suggest two rules a Brazilian city could adopt to capture the benefits without harming residents.</li></ol>` },
      ex: [
        [
          ["Before 2020, nomads' situation was ___.", ["tolerated rather than officially approved", "fully legal", "strictly punished"], "Tolerada, não aprovada.", "Tolerated rather than approved."],
          ["The pandemic ___ the shift to digital nomad visas.", ["accelerated", "prevented", "reversed"], "Acelerou.", "Accelerated."],
          ["Most schemes require proof that ___.", ["employers or clients are abroad and income is above a threshold", "applicants speak the language", "applicants own property"], "Empregadores no exterior e renda acima do limite.", "Employers abroad and income above a threshold."],
          ["By 2025, several schemes were moving towards ___.", ["longer, more predictable residence options", "shorter stays", "closing down"], "Opções de residência mais longas.", "Longer residence options."],
          ["Tax residency rules often apply after ___.", ["183 days", "30 days", "five years"], "183 dias.", "183 days."]
        ],
        { lines: [
            "Tourist visas forbade employment and capped [[1]] stays.",
            "The arrangement was tolerated more [[2]] sanctioned.",
            "Most later schemes [[3]] follow the basic formula.",
            "Their income had to exceed a set monthly [[4]].",
            "Brazil followed in 2022 [[5]] a renewable visa.",
            "The appeal lies [[6]] attracting affluent residents.",
            "Nomads are uncertain about where tax is [[7]].",
            "Residents must not be left worse [[8]]."
          ],
          answers: { 1: "their", 2: "than", 3: "would", 4: "threshold", 5: "with", 6: "in", 7: "owed", 8: "off" },
          why: {
            1: ["Possessivo — their.", "Possessive — their."],
            2: ["More... than.", "More... than."],
            3: ["Futuro no passado — would.", "Future in the past — would."],
            4: ["Threshold — limite.", "Threshold."],
            5: ["Followed with.", "Followed with."],
            6: ["Lie in.", "Lie in."],
            7: ["Tax is owed.", "Tax is owed."],
            8: ["Worse off.", "Worse off."]
          } },
        { lines: [
            "Tourist visas made [[1]] illegal.",
            "Estonia was a digital [[2]].",
            "Brazil's visa is [[3]] for another year.",
            "Many schemes offer more [[4]] options.",
            "Nomads are relatively [[5]].",
            "Tax rules create [[6]] for employers."
          ],
          hint: { 1: "EMPLOY", 2: "PIONEERING", 3: "NEW", 4: "PREDICT", 5: "AFFLUENCE", 6: "CERTAIN" },
          answers: { 1: "employment", 2: "pioneer", 3: "renewable", 4: "predictable", 5: "affluent", 6: "uncertainty" },
          why: {
            1: ["Substantivo — employment.", "Noun — employment."],
            2: ["Substantivo — pioneer.", "Noun — pioneer."],
            3: ["Re- + new + -able — renewable.", "Renewable."],
            4: ["Adjetivo -able — predictable.", "Predictable."],
            5: ["Adjetivo — affluent.", "Adjective — affluent."],
            6: ["Un- + certain + -ty — uncertainty.", "Uncertainty."]
          } },
        { lines: [
            ["The authorities accepted the situation but did not officially approve it.", "TOLERATED", "The situation was [[1]] sanctioned."],
            ["Tourist visas did not allow people to work.", "FORBADE", "Tourist visas [[2]]."],
            ["Applicants' income had to be higher than a monthly threshold.", "EXCEED", "Applicants' income had [[3]] monthly threshold."],
            ["The main attraction is bringing in relatively rich residents.", "LIES", "The main attraction [[4]] relatively rich residents."],
            ["Residents' situation must not become worse.", "OFF", "Residents must not be [[5]]."]
          ],
          answers: {
            1: ["tolerated more than", "tolerated rather than"],
            2: ["forbade employment", "forbade people to work", "forbade working"],
            3: ["to exceed a"],
            4: ["lies in bringing in", "lies in attracting"],
            5: ["left worse off", "made worse off"]
          },
          why: {
            1: ["Tolerated more than.", "Tolerated more than."],
            2: ["Forbid + objeto.", "Forbid + object."],
            3: ["Had to exceed.", "Had to exceed."],
            4: ["Lie in + -ing.", "Lie in + -ing."],
            5: ["Worse off.", "Worse off."]
          } }
      ]
    },
    C1: {
      text: `
<h2>Citizens of nowhere, residents of somewhere</h2>
<p>The digital nomad predates the visa that now bears the name. For more than a decade, a growing cohort of freelancers and remote employees had been working from coastal towns and foreign capitals, usually on tourist visas that prohibited employment and limited the length of stay. States largely turned a blind eye: such workers occupied a legal limbo in which they were tourists on paper and employees in practice.</p>
<p>The pandemic transformed a tolerated anomaly into an object of policy. In mid-2020, as offices emptied and international tourism collapsed, Barbados introduced a twelve-month "Welcome Stamp" for remote workers, and Estonia — already renowned for its e-government infrastructure — launched a visa expressly designed for them. The template these early schemes established has proved remarkably durable: applicants must show that their employer or clients are located abroad and that their earnings surpass a prescribed monthly threshold, the underlying bargain being that they bring foreign income without entering the domestic labour market.</p>
<p>Within a few years, the template had been replicated across continents. Portugal, Croatia, Indonesia, Colombia and Argentina, among many others, devised their own variants; Brazil introduced a one-year renewable visa in 2022, conditional on a monthly income of at least US$1,500 or savings of US$18,000. A 2025 survey by the consultancy EY identified more than 40 jurisdictions offering remote work visas or permits and noted a discernible shift away from short-term, tourism-led arrangements towards longer and more predictable residence pathways.</p>
<p>Yet the policy's apparent simplicity conceals genuine complexity. Tax systems built around a clear distinction between residents and visitors struggle to accommodate people who are neither; the widespread 183-day rule for tax residency can expose nomads, and the companies that employ them, to obligations they had not anticipated. In highly desirable cities, the arrival of residents paid in stronger currencies has sharpened existing anxieties about housing costs. The digital nomad visa thus encapsulates a broader dilemma of the remote-work era: how states can court mobile, high-earning individuals while preserving the interests of those whose lives are rooted in one place.</p>`,
      vocab: [["to predate", "ser anterior a"], ["to bear a name", "levar um nome"], ["cohort", "grupo, coorte"], ["to turn a blind eye", "fazer vista grossa"], ["legal limbo", "limbo jurídico"], ["anomaly", "anomalia"], ["renowned", "renomado"], ["expressly", "expressamente"], ["template", "modelo"], ["durable", "duradouro"], ["to surpass", "superar"], ["prescribed", "estipulado"], ["bargain", "acordo, barganha"], ["to replicate", "replicar"], ["variant", "variante"], ["discernible", "perceptível"], ["pathway", "caminho, via"], ["to conceal", "ocultar"], ["to accommodate", "acomodar"], ["to sharpen", "aguçar, intensificar"], ["to encapsulate", "sintetizar"], ["to court", "cortejar, atrair"], ["rooted", "enraizado"]],
      task: {
        pt: `<p>Escreva um ensaio curto, de 250 a 300 palavras, em inglês. Pergunta: os vistos para nômades digitais beneficiam mais os países anfitriões ou os próprios nômades?</p><p>Use exemplos do texto, considere ao menos um contra-argumento (por exemplo, impostos ou moradia) e conclua com uma posição clara. Use registro formal.</p>`,
        en: `<p>Write a short essay of 250 to 300 words in English. Question: do digital nomad visas benefit host countries or the nomads themselves more?</p><p>Use examples from the text, address at least one counterargument (for example, taxes or housing) and end with a clear position. Use a formal register.</p>` },
      about: "on whether digital nomad visas benefit host countries or nomads more",
      ex: [
        [
          ["The phrase 'the digital nomad predates the visa' means that ___.", ["nomads existed before the visas", "the visas created nomads", "nomads are older people"], "Os nômades existiam antes dos vistos.", "Nomads existed before the visas."],
          ["Before 2020, states generally ___.", ["turned a blind eye", "arrested nomads", "issued special visas"], "Faziam vista grossa.", "Turned a blind eye."],
          ["The 'underlying bargain' is that nomads ___.", ["bring foreign income without entering the local labour market", "pay no taxes", "become citizens"], "Trazem renda estrangeira sem entrar no mercado de trabalho local.", "Bring foreign income without entering the labour market."],
          ["The EY survey noted a shift towards ___.", ["longer, more predictable residence pathways", "fewer visas", "tourism-only schemes"], "Vias de residência mais longas e previsíveis.", "Longer, more predictable pathways."],
          ["Tax systems struggle because nomads are ___.", ["neither clearly residents nor visitors", "always residents", "always tourists"], "Nem claramente residentes nem visitantes.", "Neither residents nor visitors."],
          ["The final sentence frames the visa as ___.", ["an example of a broader remote-work dilemma", "a complete failure", "a purely tourist policy"], "Exemplo de um dilema mais amplo.", "An example of a broader dilemma."]
        ],
        { lines: [
            "The nomad predates the visa that now bears [[1]] name.",
            "States largely turned a blind [[2]].",
            "They were tourists [[3]] paper and employees in practice.",
            "The template has proved remarkably [[4]].",
            "The visa is conditional [[5]] a minimum monthly income.",
            "There is a shift away [[6]] tourism-led arrangements.",
            "The policy's simplicity conceals genuine [[7]].",
            "States court mobile individuals [[8]] preserving local interests."
          ],
          answers: { 1: "the", 2: "eye", 3: "on", 4: "durable", 5: "on", 6: "from", 7: "complexity", 8: "while" },
          why: {
            1: ["Bears the name.", "Bears the name."],
            2: ["Turn a blind eye.", "Turn a blind eye."],
            3: ["On paper.", "On paper."],
            4: ["Proved + adjetivo.", "Proved + adjective."],
            5: ["Conditional on.", "Conditional on."],
            6: ["Shift away from.", "Shift away from."],
            7: ["Complexity.", "Complexity."],
            8: ["While + -ing.", "While + -ing."]
          } },
        { lines: [
            "Nomads lived in a legal [[1]].",
            "Estonia is [[2]] for its e-government.",
            "Income must [[3]] a threshold.",
            "The shift was clearly [[4]].",
            "The policy's simplicity is [[5]].",
            "Many nomads face unexpected tax [[6]]."
          ],
          hint: { 1: "LIMBO", 2: "RENOWN", 3: "SURPASSING", 4: "DISCERN", 5: "APPEAR", 6: "OBLIGE" },
          answers: { 1: "limbo", 2: "renowned", 3: "surpass", 4: "discernible", 5: "apparent", 6: "obligations" },
          why: {
            1: ["Substantivo — limbo.", "Noun — limbo."],
            2: ["Adjetivo — renowned.", "Adjective — renowned."],
            3: ["Verbo — surpass.", "Verb — surpass."],
            4: ["Adjetivo -ible — discernible.", "Discernible."],
            5: ["Adjetivo — apparent.", "Adjective — apparent."],
            6: ["Substantivo plural — obligations.", "Plural noun — obligations."]
          } },
        { lines: [
            ["Nomads existed before the visa that is now named after them.", "PREDATES", "The digital nomad [[1]] now bears the name."],
            ["Governments largely pretended not to notice.", "BLIND", "Governments largely [[2]]."],
            ["The visa depends on a minimum monthly income.", "CONDITIONAL", "The visa [[3]] minimum monthly income."],
            ["The policy seems simple, but it is actually complex.", "CONCEALS", "The policy's apparent simplicity [[4]]."],
            ["States try to attract mobile workers and protect residents at the same time.", "WHILE", "States court mobile workers [[5]] residents."]
          ],
          answers: {
            1: ["predates the visa that"],
            2: ["turned a blind eye"],
            3: ["is conditional on a"],
            4: ["conceals genuine complexity", "conceals real complexity", "conceals its complexity"],
            5: ["while protecting the interests of", "while also protecting"]
          },
          why: {
            1: ["Predate + objeto.", "Predate + object."],
            2: ["Turn a blind eye.", "Turn a blind eye."],
            3: ["Be conditional on.", "Be conditional on."],
            4: ["Conceal + objeto.", "Conceal + object."],
            5: ["While + -ing.", "While + -ing."]
          } }
      ]
    }
  }
};
