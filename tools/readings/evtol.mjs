export default {
  set: "evtol", area: "tecnologia", icon: "🚁", order: 191, year: 2024,
  title: "Flying Cars, at Last?",
  sub: { pt: "Os eVTOLs, o Eve da Embraer e o desafio da certificação", en: "eVTOLs, Embraer's Eve and the certification challenge" },
  sum: { pt: "Os chamados \"carros voadores\" de hoje são aeronaves elétricas de decolagem e pouso vertical, os eVTOLs. Em 2023, a China certificou o primeiro deles, o EH216-S, que voa sem piloto. No Brasil, o Eve, da Embraer, fez o primeiro voo do protótipo em tamanho real em dezembro de 2025 e mira 2027. O texto explica a tecnologia, as promessas e os obstáculos: baterias, ruído, infraestrutura e segurança.", en: "Today's so-called \"flying cars\" are electric vertical take-off and landing aircraft, or eVTOLs. In 2023, China certified the first of them, the pilotless EH216-S. In Brazil, Embraer's Eve flew its full-scale prototype for the first time in December 2025 and is aiming for 2027. The text explains the technology, the promises and the obstacles: batteries, noise, infrastructure and safety." },
  tags: ["technology", "tecnologia", "eVTOL", "flying car", "carro voador", "electric aircraft", "aeronave elétrica", "Embraer", "Eve", "EHang", "urban air mobility", "mobilidade aérea urbana", "battery", "ANAC"],
  about: "about eVTOLs and flying cars",
  vocabCheck: "Check my technical vocabulary: tell me if any term would sound wrong or unusual to an English-speaking engineer or aviation professional, and suggest the standard term.",
  sources: [
    ["Eve Air Mobility — Eve completes successful first flight of full-scale eVTOL prototype (PR Newswire, Dec. 2025)", "https://www.prnewswire.com/news-releases/eve-air-mobility-completes-successful-first-flight-of-full-scale-evtol-prototype-302646917.html"],
    ["Eve Air Mobility — flight test campaign update (Nasdaq, Mar. 2026)", "https://www.nasdaq.com/press-release/eve-air-mobility-flies-evtol-prototype-authorities-marking-progress-flight-test"],
    ["AIN — China issues world's first eVTOL type certificate to EHang's EH216-S (2023)", "https://www.ainonline.com/aviation-news/business-aviation/2023-10-13/china-approves-ehang-eh216-s-worlds-first-type-certified"],
    ["EHang — EH216-S airworthiness certification process", "https://www.ehang.com/ehang216s/airworthiness/"],
  ],
  levels: {
    A2: {
      text: `
<h2>Is it a car? Is it a helicopter?</h2>
<p>For a hundred years, people have dreamed of flying cars. Today, the dream is a little closer, but the new "flying cars" are not really cars. They are small electric aircraft called eVTOLs. The name means "electric vertical take-off and landing": they go up and come down vertically, like a helicopter, but they use electric motors and many small propellers.</p>
<p>Companies around the world are building them. In 2023, China approved the first one, the EH216-S. It carries two passengers and has no pilot: a computer flies it. In Brazil, Embraer's company Eve is building an eVTOL for a pilot and four passengers. Its first full-size prototype flew in December 2025, near São Paulo. Eve wants to start flying passengers in 2027.</p>
<p>Supporters say eVTOLs will be quieter and cleaner than helicopters, and that people will cross big, busy cities in minutes. But there are problems too. Batteries are heavy and cannot store much energy, so the flights are short. Cities need special places to land and charge the aircraft. And, most importantly, the aircraft must be very safe before people can use them every day.</p>`,
      vocab: [["to dream of", "sonhar com"], ["aircraft", "aeronave"], ["vertical take-off and landing", "decolagem e pouso vertical"], ["helicopter", "helicóptero"], ["electric motor", "motor elétrico"], ["propeller", "hélice"], ["to approve", "aprovar"], ["passenger", "passageiro"], ["pilot", "piloto"], ["prototype", "protótipo"], ["quiet", "silencioso"], ["battery", "bateria"], ["to store energy", "armazenar energia"], ["to charge", "carregar"]],
      task: {
        pt: `<p>Escreva de 3 a 5 frases em inglês sobre o texto. Responda: o que é um eVTOL? Quais são as vantagens e os problemas? Você voaria num eVTOL sem piloto? Por quê?</p><p>Use <i>will</i> para o futuro e <i>because</i> para dar razões.</p>`,
        en: `<p>Write 3 to 5 sentences in English about the text. Answer: what is an eVTOL? What are the advantages and the problems? Would you fly in an eVTOL with no pilot? Why?</p><p>Use <i>will</i> for the future and <i>because</i> to give reasons.</p>` },
      ex: [
        [
          ["eVTOLs go up and come down ___.", ["vertically", "on a runway", "very slowly"], "Decolagem e pouso vertical, como um helicóptero.", "Vertical take-off and landing, like a helicopter."],
          ["The EH216-S has no ___.", ["pilot", "passengers", "propellers"], "Um computador pilota a aeronave.", "A computer flies the aircraft."],
          ["Eve's eVTOL is for a pilot and ___ passengers.", ["four", "two", "ten"], "Um piloto e quatro passageiros.", "A pilot and four passengers."],
          ["Eve's prototype first flew in ___.", ["December 2025", "2023", "2027"], "O primeiro voo foi em dezembro de 2025.", "The first flight was in December 2025."],
          ["The flights are short because batteries ___.", ["are heavy and cannot store much energy", "are too cheap", "make a lot of noise"], "Baterias pesadas e com pouca energia.", "Batteries are heavy and store little energy."]
        ],
        [
          ["A machine that flies, like a plane or a helicopter, is an ___.", ["aircraft", "airport", "engine"], "Aircraft — aeronave.", "Aircraft — a flying machine."],
          ["The first version of a machine, made for tests, is a ___.", ["prototype", "passenger", "battery"], "Prototype — protótipo.", "Prototype — a first test model."],
          ["To put electricity into a battery is to ___ it.", ["charge", "approve", "land"], "Charge — carregar.", "Charge — fill with electricity."],
          ["A person who travels in a vehicle but does not drive it is a ___.", ["passenger", "pilot", "builder"], "Passenger — passageiro.", "Passenger."],
          ["Something that makes very little noise is ___.", ["quiet", "heavy", "busy"], "Quiet — silencioso.", "Quiet — with little noise."]
        ],
        { lines: [
            "eVTOLs are small electric [[1]] that take off and land vertically, like a [[2]].",
            "China approved the first one in 2023. In Brazil, Eve's [[3]] flew in December 2025.",
            "eVTOLs are [[4]] than helicopters, but [[5]] are heavy, and cities need places to land and [[6]] them."
          ],
          bank: ["aircraft", "helicopter", "prototype", "quieter", "batteries", "charge", "trains", "louder", "sell"],
          answers: { 1: "aircraft", 2: "helicopter", 3: "prototype", 4: "quieter", 5: "batteries", 6: "charge" },
          why: {
            1: ["Aircraft — aeronave (mesma forma no plural).", "Aircraft — the plural is also aircraft."],
            2: ["Como um helicóptero.", "Like a helicopter."],
            3: ["O protótipo voou em 2025.", "The prototype flew in 2025."],
            4: ["Quieter — mais silenciosos.", "Quieter — making less noise."],
            5: ["As baterias são pesadas.", "The batteries are heavy."],
            6: ["Charge — carregar.", "Charge — fill with electricity."]
          } },
        { id: "will-going-to", title: "The Future: will and be going to",
          ipt: "Escolha a forma certa em cada lacuna. Will = previsão ou opinião; be going to = plano já decidido.",
          ien: "Choose the correct form in each blank. Will = prediction or opinion; be going to = a plan already decided.",
          lines: [
            "Eve [[1]] start flying passengers in 2027. It is the company's plan.",
            "I think eVTOLs [[2]] be expensive at first.",
            "Maybe one day we [[3]] fly to work.",
            "The city [[4]] build a new landing place next year. The project is ready.",
            "Do you think people [[5]] trust aircraft with no pilot?"
          ],
          opts: { 1: ["is going to", "are going to", "going to"], 2: ["will", "are going", "wills"], 3: ["will", "are going", "going to"], 4: ["is going to", "will to", "going"], 5: ["will", "are will", "wills"] },
          answers: { 1: "is going to", 2: "will", 3: "will", 4: "is going to", 5: "will" },
          why: {
            1: ["Plano decidido, sujeito singular — is going to.", "A decided plan, singular subject — is going to."],
            2: ["Opinião (I think) — will.", "Opinion (I think) — will."],
            3: ["Previsão incerta (maybe) — will.", "Uncertain prediction (maybe) — will."],
            4: ["Plano pronto — is going to.", "A ready plan — is going to."],
            5: ["Previsão — will + verbo.", "Prediction — will + verb."]
          } }
      ]
    },
    B1: {
      text: `
<h2>The race to build air taxis</h2>
<p>When people imagine flying cars, they often think of a family car with wings. The machines that companies are actually building look more like a mix of a drone, a helicopter and a small plane. They are called eVTOLs (electric vertical take-off and landing aircraft), and dozens of companies are competing to put them into service as air taxis.</p>
<p>Instead of one large rotor, like a helicopter, most eVTOLs use several small electric rotors or propellers. Electric motors have fewer moving parts than combustion engines, so the aircraft should be cheaper to maintain. They are also expected to be much quieter and to produce no emissions during flight.</p>
<p>China has moved fastest. In October 2023, its aviation authority issued the world's first type certificate for an eVTOL, the EHang EH216-S, a two-seat aircraft that flies autonomously, without a pilot on board. In 2025, operators received permission to carry paying passengers on tourist flights.</p>
<p>Brazil has an important player too. Eve Air Mobility, a company created by Embraer, is developing an eVTOL for a pilot and four passengers, designed for trips of up to about 100 kilometers. Its full-size prototype made its first flight in December 2025 at Embraer's test center in Gavião Peixoto, São Paulo. The company expects certification by ANAC, Brazil's civil aviation authority, and first deliveries in 2027.</p>
<p>Many challenges remain. Today's batteries store far less energy per kilogram than aviation fuel, which limits range and the number of passengers. Cities will need "vertiports" with charging stations, and air traffic control must find ways to manage many low-flying aircraft. Finally, prices must fall a lot if air taxis are to become more than a luxury for the rich.</p>`,
      vocab: [["wing", "asa"], ["drone", "drone"], ["air taxi", "táxi aéreo"], ["rotor", "rotor"], ["moving parts", "peças móveis"], ["combustion engine", "motor a combustão"], ["to maintain", "fazer manutenção"], ["emissions", "emissões"], ["aviation authority", "autoridade de aviação"], ["type certificate", "certificado de tipo"], ["autonomously", "de forma autônoma"], ["on board", "a bordo"], ["delivery", "entrega"], ["range", "autonomia, alcance"], ["vertiport", "vertiporto"], ["air traffic control", "controle de tráfego aéreo"]],
      task: {
        pt: `<p>Escreva um parágrafo de 80 a 120 palavras em inglês. Explique, com as suas palavras, o que é um eVTOL e quais são os principais obstáculos para os táxis aéreos. Termine com a sua opinião: os eVTOLs vão resolver problemas de trânsito em cidades como São Paulo ou serão só para os ricos?</p><p>Dica: use conectores como <i>because, so, however, as a result</i>.</p>`,
        en: `<p>Write a paragraph of 80 to 120 words in English. Explain, in your own words, what an eVTOL is and what the main obstacles for air taxis are. End with your opinion: will eVTOLs solve traffic problems in cities like São Paulo, or will they only be for the rich?</p><p>Tip: use linking words such as <i>because, so, however, as a result</i>.</p>` },
      ex: [
        [
          ["Most eVTOLs use ___ instead of one large rotor.", ["several small electric rotors", "jet engines", "wings only"], "Vários rotores elétricos pequenos.", "Several small electric rotors."],
          ["eVTOLs should be cheaper to maintain because electric motors ___.", ["have fewer moving parts", "use aviation fuel", "are bigger"], "Menos peças móveis que os motores a combustão.", "Fewer moving parts than combustion engines."],
          ["The EH216-S flies ___.", ["without a pilot on board", "only at night", "with four passengers"], "Voa de forma autônoma.", "It flies autonomously."],
          ["Eve's eVTOL is designed for trips of up to about ___.", ["100 kilometers", "1,000 kilometers", "10 kilometers"], "Cerca de 100 km.", "About 100 km."],
          ["Range is limited because batteries ___.", ["store less energy per kilogram than fuel", "are too expensive to buy", "cannot be charged"], "Menos energia por quilo que o combustível.", "Less energy per kilogram than fuel."]
        ],
        { title: "Aviation Vocabulary in Context",
          lines: [
            "In 2023, China issued the first type [[1]] for an eVTOL.",
            "The EH216-S flies [[2]], with no pilot on board.",
            "Electric aircraft produce no [[3]] during flight.",
            "Batteries limit the [[4]] of the aircraft.",
            "Cities will need [[5]] where eVTOLs can land and charge.",
            "Air traffic [[6]] must manage many low-flying aircraft."
          ],
          bank: ["certificate", "autonomously", "emissions", "range", "vertiports", "control", "license", "manually", "airports"],
          answers: { 1: "certificate", 2: "autonomously", 3: "emissions", 4: "range", 5: "vertiports", 6: "control" },
          why: {
            1: ["Type certificate — certificado de tipo.", "Type certificate."],
            2: ["Autonomously — de forma autônoma.", "Autonomously — by itself."],
            3: ["Emissions — emissões.", "Emissions — gases released."],
            4: ["Range — autonomia, alcance.", "Range — the distance it can fly."],
            5: ["Vertiports — locais de pouso para eVTOLs.", "Vertiports — landing places for eVTOLs."],
            6: ["Air traffic control — controle de tráfego aéreo.", "Air traffic control."]
          } },
        { lines: [
            "Dozens of companies are in [[1]] to build air taxis.",
            "eVTOLs should be much [[2]] than helicopters.",
            "The EH216-S can fly without a pilot; it is fully [[3]].",
            "Eve's prototype completed a [[4]] first flight.",
            "Air taxis may be too [[5]] for most people at first.",
            "Battery [[6]] will be essential for longer flights."
          ],
          hint: { 1: "COMPETE", 2: "QUIET", 3: "AUTONOMOUSLY", 4: "SUCCESS", 5: "EXPENSE", 6: "IMPROVE" },
          answers: { 1: "competition", 2: "quieter", 3: "autonomous", 4: "successful", 5: "expensive", 6: ["improvements", "improvement"] },
          why: {
            1: ["Substantivo de compete — competition.", "Noun from compete — competition."],
            2: ["Comparativo de quiet — quieter.", "Comparative of quiet — quieter."],
            3: ["Adjetivo de autonomously — autonomous.", "Adjective from autonomously — autonomous."],
            4: ["Adjetivo de success: -FUL — successful.", "Adjective from success: -FUL — successful."],
            5: ["Adjetivo de expense — expensive.", "Adjective from expense — expensive."],
            6: ["Substantivo de improve: -MENT — improvement(s).", "Noun from improve: -MENT — improvement(s)."]
          } },
        [
          ["The first paragraph suggests that the name \"flying car\" is ___.", ["misleading", "accurate", "a brand name"], "As máquinas não são carros com asas.", "The machines are not cars with wings."],
          ["China's certification is important because it ___.", ["was the first in the world", "allowed eVTOLs in Brazil", "included a pilot"], "Foi o primeiro certificado de tipo do mundo.", "It was the world's first type certificate."],
          ["Embraer's experience is probably useful to Eve because ___.", ["Embraer knows how to build and certify aircraft", "Embraer makes batteries", "Embraer owns airports"], "A Embraer tem décadas de experiência em aeronaves.", "Embraer has decades of experience with aircraft."],
          ["The last sentence suggests that air taxis ___.", ["could stay a luxury product", "will be free", "are already cheap"], "Os preços precisam cair muito.", "Prices must fall a lot."]
        ]
      ]
    },
    B2: {
      text: `
<h2>eVTOLs: an industry between promise and certification</h2>
<p>For decades, the flying car was the clichéd symbol of a future that never arrived. The vehicles now approaching commercial service bear little resemblance to that image. They are electric vertical take-off and landing aircraft, or eVTOLs: compact machines that combine the hovering ability of a helicopter with distributed electric propulsion, using multiple small rotors driven by battery-powered motors.</p>
<p>The appeal is easy to understand. Electric motors are mechanically simpler than turbine engines, which should reduce maintenance costs; distributing thrust across several rotors provides redundancy if one fails; and smaller, slower-turning blades promise far less noise than a conventional helicopter. With no emissions at the point of use, eVTOLs have been marketed as a clean way to bypass congested roads in cities such as São Paulo, which already has one of the world's busiest helicopter fleets.</p>
<p>Certification, however, has proved slower and costlier than many start-ups initially claimed. China was the first to approve the concept: in October 2023, its civil aviation authority granted a type certificate to EHang's EH216-S, a two-seat autonomous aircraft, and in 2025 the first operators were authorized to fly paying passengers on sightseeing routes. Western regulators have taken a more cautious approach, adapting rules written for conventional aircraft to a technology with very different failure modes.</p>
<p>Brazil has a serious contender in Eve Air Mobility, a company spun off from Embraer. Its design, intended for a pilot and four passengers, uses eight rotors for vertical flight and a separate pusher propeller for cruising on a fixed wing, which is more efficient over distance. The full-scale prototype completed its first, uncrewed hover in December 2025 at Embraer's test facility in Gavião Peixoto, and the company is targeting certification by ANAC, Brazil's civil aviation agency, together with first deliveries, in 2027.</p>
<p>The obstacles extend beyond the aircraft. Lithium-ion batteries store only a small fraction of the energy carried by an equivalent weight of jet fuel, constraining range, payload and reserves. Cities must build vertiports with high-power charging, and air traffic management systems must be redesigned to handle dense, low-altitude traffic. Whether air taxis become a genuine form of public transport or remain a premium service will depend on how quickly these costs come down.</p>`,
      vocab: [["clichéd", "batido, clichê"], ["to bear little resemblance to", "ter pouca semelhança com"], ["to hover", "pairar no ar"], ["distributed electric propulsion", "propulsão elétrica distribuída"], ["turbine engine", "motor a turbina"], ["thrust", "empuxo, tração"], ["redundancy", "redundância"], ["blade", "pá (de hélice)"], ["point of use", "ponto de uso"], ["congested", "congestionado"], ["fleet", "frota"], ["failure mode", "modo de falha"], ["contender", "concorrente, candidato"], ["to spin off", "criar como empresa derivada"], ["pusher propeller", "hélice propulsora traseira"], ["to cruise", "voar em cruzeiro"], ["uncrewed", "não tripulado"], ["payload", "carga útil"], ["air traffic management", "gerenciamento de tráfego aéreo"]],
      task: {
        pt: `<p>Escreva de 150 a 200 palavras em inglês, em dois parágrafos.</p><ol><li>Apresente as vantagens técnicas dos eVTOLs e os principais obstáculos para que entrem em operação.</li><li>Dê a sua opinião: os reguladores deveriam acelerar a certificação, como fez a China, ou manter uma abordagem cautelosa? Justifique.</li></ol>`,
        en: `<p>Write 150 to 200 words in English, in two paragraphs.</p><ol><li>Present the technical advantages of eVTOLs and the main obstacles to putting them into service.</li><li>Give your opinion: should regulators speed up certification, as China did, or keep a cautious approach? Justify your view.</li></ol>` },
      ex: [
        [
          ["According to the text, modern eVTOLs ___.", ["look very different from the traditional image of a flying car", "are cars that can fly", "use jet engines"], "Pouca semelhança com a imagem clássica.", "Little resemblance to the classic image."],
          ["Distributing thrust across several rotors provides ___.", ["redundancy if one rotor fails", "higher speed", "lower prices"], "Se um rotor falhar, os outros continuam.", "If one rotor fails, the others continue."],
          ["São Paulo is mentioned because ___.", ["it already has a very large helicopter fleet", "Eve's factory is in the city center", "it banned helicopters"], "Uma das maiores frotas de helicópteros do mundo.", "One of the world's busiest helicopter fleets."],
          ["Western regulators have been cautious because ___.", ["eVTOLs fail in different ways from conventional aircraft", "they do not like Chinese companies", "eVTOLs are too noisy"], "Modos de falha muito diferentes.", "Very different failure modes."],
          ["Eve uses a separate pusher propeller because ___.", ["it is more efficient for cruising", "it helps vertical take-off", "it reduces the number of passengers"], "Mais eficiente em distância, com asa fixa.", "More efficient over distance, on a fixed wing."]
        ],
        { lines: [
            "The vehicles now approaching commercial service bear little resemblance [[1]] that image.",
            "Electric motors are mechanically simpler [[2]] turbine engines.",
            "eVTOLs promise far less noise [[3]] a conventional helicopter.",
            "Certification has proved slower and costlier than many start-ups [[4]] claimed.",
            "Regulators have adapted rules written [[5]] conventional aircraft.",
            "Eve is a company spun [[6]] from Embraer.",
            "Batteries store only a small fraction of the energy carried [[7]] an equivalent weight of jet fuel.",
            "[[8]] air taxis become public transport will depend on costs."
          ],
          answers: { 1: "to", 2: "than", 3: "than", 4: ["initially", "originally", "had"], 5: "for", 6: "off", 7: "by", 8: "Whether" },
          why: {
            1: ["Bear resemblance to — ter semelhança com.", "Bear resemblance to."],
            2: ["Comparativo + than.", "Comparative + than."],
            3: ["Less + substantivo + than.", "Less + noun + than."],
            4: ["Advérbio de tempo — initially, originally.", "Time adverb — initially, originally."],
            5: ["Written for — escrito para.", "Written for."],
            6: ["Spin off — criar como empresa derivada.", "Spin off — create as a separate company."],
            7: ["Passiva — carried by.", "Passive — carried by."],
            8: ["Whether como sujeito — se (ou não).", "Whether as a subject — if (or not)."]
          } },
        { lines: [
            "The flying car was a [[1]] symbol of the future.",
            "Electric motors are [[2]] simpler than turbines.",
            "Several rotors provide [[3]] in case of failure.",
            "Regulators in the West have been more [[4]].",
            "Batteries [[5]] the range of the aircraft.",
            "Air taxis may remain a [[6]] service."
          ],
          hint: { 1: "CLICHÉ", 2: "MECHANIC", 3: "REDUNDANT", 4: "CAUTION", 5: "CONSTRAINT", 6: "EXCLUSION" },
          answers: { 1: ["clichéd", "cliched"], 2: "mechanically", 3: "redundancy", 4: "cautious", 5: "constrain", 6: "exclusive" },
          why: {
            1: ["Adjetivo de cliché: -D — clichéd.", "Adjective from cliché: -D — clichéd."],
            2: ["Advérbio de mechanic(al) — mechanically.", "Adverb from mechanical — mechanically."],
            3: ["Substantivo de redundant — redundancy.", "Noun from redundant — redundancy."],
            4: ["Adjetivo de caution — cautious.", "Adjective from caution — cautious."],
            5: ["Verbo de constraint — constrain.", "Verb from constraint — constrain."],
            6: ["Adjetivo de exclusion — exclusive.", "Adjective from exclusion — exclusive."]
          } },
        { lines: [
            ["Modern eVTOLs are very different from the old image of a flying car.", "RESEMBLANCE", "Modern eVTOLs [[1]] the old image of a flying car."],
            ["Certification has been slower than start-ups said it would be.", "PROVED", "Certification [[2]] than start-ups said."],
            ["China was the first country to approve an eVTOL.", "NO", "Before China, [[3]] had approved an eVTOL."],
            ["Eve's prototype hovered for the first time without a crew.", "UNCREWED", "Eve's prototype made its first [[4]]."],
            ["The future of air taxis depends on how quickly costs fall.", "WILL", "How quickly costs fall [[5]] the future of air taxis."]
          ],
          answers: {
            1: ["bear little resemblance to", "bear no resemblance to"],
            2: ["has proved slower", "has proved to be slower", "proved slower"],
            3: ["no country", "no other country", "no regulator", "no authority"],
            4: ["uncrewed hover", "uncrewed hover flight"],
            5: ["will determine", "will decide", "will shape"]
          },
          why: {
            1: ["Bear little resemblance to — ter pouca semelhança com.", "Bear little resemblance to."],
            2: ["Prove + adjetivo — mostrar-se.", "Prove + adjective — turn out to be."],
            3: ["No + substantivo — nenhum.", "No + noun — not any."],
            4: ["Adjetivo antes do substantivo — uncrewed hover.", "Adjective before the noun — uncrewed hover."],
            5: ["Will + verbo — previsão.", "Will + verb — prediction."]
          } }
      ]
    },
    C1: {
      text: `
<h2>Air taxis and the economics of the sky</h2>
<p>Few technologies have been announced as imminent as often as the flying car. What distinguishes the current wave is not the dream but the enabling technology: lightweight composite structures, high-density lithium-ion cells, powerful compact electric motors and fly-by-wire flight controls have together made distributed electric propulsion feasible. The resulting eVTOL aircraft are less flying cars than quiet, battery-powered rotorcraft optimized for short urban and regional hops.</p>
<p>Their proponents make a compelling technical case. Electric drivetrains have a fraction of the moving parts of turbine engines; multiple independent rotors offer a degree of redundancy no single-rotor helicopter can match; and lower tip speeds reduce noise, arguably the decisive factor for public acceptance in dense cities. For a metropolis like São Paulo, whose wealthy residents already sustain one of the largest helicopter fleets on the planet, the prospect of quieter, emission-free air mobility has an obvious appeal.</p>
<p>The regulatory trajectory has been uneven. China moved first, certifying EHang's autonomous two-seat EH216-S in October 2023 and authorizing commercial sightseeing operations in 2025 — a pace that reflects both industrial policy and a willingness to treat pilotless passenger flight as a distinct category. Regulators in the United States and Europe have instead sought to fit eVTOLs into frameworks built for conventional aircraft, a slower process that several heavily funded start-ups did not survive. Embraer's Eve occupies an interesting position: its lift-plus-cruise design, with eight lift rotors and a pusher propeller for wingborne flight, flew as a full-scale uncrewed prototype in December 2025, and the company is pursuing certification with ANAC as its primary authority, aiming for entry into service in 2027 while drawing on its parent's decades of certification experience.</p>
<p>The harder questions are economic and systemic rather than aeronautical. Battery specific energy remains a small fraction of that of jet fuel, which constrains range, payload and the mandatory energy reserves that regulators require. Rapid charging between flights accelerates battery degradation, raising replacement costs. Vertiports require scarce urban land and grid connections capable of delivering megawatts in short bursts, and air traffic management must evolve to handle large numbers of low-altitude flights, eventually without a pilot on board. Until these costs fall, air taxis are likely to replicate the existing helicopter market — a premium service for a small clientele — rather than relieve congestion for the many. Whether they ever become mass transit may depend less on the aircraft than on the infrastructure built around them.</p>`,
      vocab: [["imminent", "iminente"], ["enabling technology", "tecnologia habilitadora"], ["composite structure", "estrutura de compósito"], ["fly-by-wire", "comandos de voo eletrônicos (fly-by-wire)"], ["feasible", "viável"], ["rotorcraft", "aeronave de asas rotativas"], ["hop", "trecho curto (de voo)"], ["proponent", "defensor"], ["drivetrain", "sistema de propulsão (trem de força)"], ["tip speed", "velocidade de ponta (das pás)"], ["to sustain", "sustentar, manter"], ["industrial policy", "política industrial"], ["lift-plus-cruise", "sustentação mais cruzeiro (configuração)"], ["wingborne flight", "voo sustentado pela asa"], ["specific energy", "energia específica"], ["mandatory reserves", "reservas obrigatórias"], ["battery degradation", "degradação da bateria"], ["grid connection", "conexão à rede elétrica"], ["clientele", "clientela"], ["to relieve congestion", "aliviar o congestionamento"]],
      task: {
        pt: `<p>Escreva um ensaio curto, de 250 a 300 palavras, em inglês. Pergunta: o poder público deveria investir em infraestrutura para táxis aéreos (vertiportos, energia, controle de tráfego) se o serviço, no início, só atenderá uma pequena elite?</p><p>Apresente os dois lados, use dados do texto, considere ao menos um contra-argumento e conclua com uma posição clara. Use registro formal.</p>`,
        en: `<p>Write a short essay of 250 to 300 words in English. Question: should governments invest in infrastructure for air taxis (vertiports, power, traffic management) if the service will initially serve only a small elite?</p><p>Present both sides, use data from the text, address at least one counterargument and end with a clear position. Use a formal register.</p>` },
      about: "on whether governments should invest in infrastructure for air taxis",
      ex: [
        [
          ["The author argues that the current wave is different because of ___.", ["new enabling technologies", "a new dream", "lower ticket prices"], "O que distingue esta onda é a tecnologia habilitadora.", "What distinguishes this wave is the enabling technology."],
          ["Noise is described as ___.", ["perhaps the key factor for public acceptance", "irrelevant in cities", "worse than in helicopters"], "Arguably the decisive factor.", "Arguably the decisive factor."],
          ["China's pace is explained partly by ___.", ["industrial policy", "better batteries", "the absence of regulators"], "Política industrial e disposição de criar categoria própria.", "Industrial policy and a willingness to create a new category."],
          ["Some start-ups failed because ___.", ["Western certification took a long time", "China banned them", "their aircraft were too quiet"], "O processo lento ocidental, que várias não sobreviveram.", "The slow Western process, which several did not survive."],
          ["Rapid charging is a problem because it ___.", ["shortens battery life", "is too slow", "requires jet fuel"], "Acelera a degradação da bateria.", "It accelerates battery degradation."],
          ["The author's conclusion is that air taxis will probably ___.", ["remain a premium service until costs fall", "solve congestion soon", "replace public transport"], "Devem reproduzir o mercado de helicópteros.", "They are likely to replicate the helicopter market."]
        ],
        { lines: [
            "Few technologies have been announced as imminent as often [[1]] the flying car.",
            "eVTOLs are less flying cars [[2]] quiet, battery-powered rotorcraft.",
            "Multiple rotors offer a degree of redundancy [[3]] single-rotor helicopter can match.",
            "China's pace reflects a willingness to treat pilotless flight [[4]] a distinct category.",
            "Western regulators sought to fit eVTOLs [[5]] frameworks built for conventional aircraft.",
            "Eve is drawing [[6]] its parent's decades of certification experience.",
            "Battery specific energy remains a small fraction of [[7]] of jet fuel.",
            "Whether they become mass transit may depend less on the aircraft [[8]] on the infrastructure."
          ],
          answers: { 1: "as", 2: "than", 3: "no", 4: "as", 5: "into", 6: "on", 7: "that", 8: "than" },
          why: {
            1: ["As often as — com a mesma frequência que.", "As often as."],
            2: ["Less X than Y — menos X do que Y.", "Less X than Y."],
            3: ["No + substantivo — nenhum.", "No + noun — not any."],
            4: ["Treat X as Y — tratar X como Y.", "Treat X as Y."],
            5: ["Fit into — encaixar em.", "Fit into."],
            6: ["Draw on — valer-se de.", "Draw on — make use of."],
            7: ["That of — o de (evita repetir o substantivo).", "That of — avoids repeating the noun."],
            8: ["Less on X than on Y.", "Less on X than on Y."]
          } },
        { lines: [
            "The flying car has often been described as [[1]].",
            "New technologies have made distributed propulsion [[2]].",
            "The technical case is [[3]].",
            "The regulatory path has been [[4]] across countries.",
            "Charging infrastructure needs large amounts of [[5]].",
            "Air taxis may not [[6]] congestion for most people."
          ],
          hint: { 1: "IMMINENCE", 2: "FEASIBILITY", 3: "COMPEL", 4: "EVEN", 5: "ELECTRIC", 6: "RELIEF" },
          answers: { 1: "imminent", 2: "feasible", 3: "compelling", 4: "uneven", 5: "electricity", 6: "relieve" },
          why: {
            1: ["Adjetivo de imminence — imminent.", "Adjective from imminence — imminent."],
            2: ["Adjetivo de feasibility — feasible.", "Adjective from feasibility — feasible."],
            3: ["Adjetivo de compel: -LING — compelling.", "Adjective from compel: -LING — compelling."],
            4: ["Prefixo un- — uneven.", "The prefix un- — uneven."],
            5: ["Substantivo de electric — electricity.", "Noun from electric — electricity."],
            6: ["Verbo de relief — relieve.", "Verb from relief — relieve."]
          } },
        { lines: [
            ["The flying car has been called imminent more often than almost any other technology.", "FEW", "[[1]] been called imminent as often as the flying car."],
            ["They are really quiet rotorcraft, not flying cars.", "LESS", "They are [[2]] quiet rotorcraft."],
            ["No single-rotor helicopter can offer the same redundancy.", "MATCH", "The redundancy offered is something [[3]]."],
            ["Several start-ups went out of business during the slow process.", "SURVIVE", "Several start-ups [[4]] the slow process."],
            ["Air taxis will probably copy the existing helicopter market.", "LIKELY", "Air taxis [[5]] the existing helicopter market."]
          ],
          answers: {
            1: ["Few technologies have", "Few other technologies have"],
            2: ["less flying cars than"],
            3: ["no single-rotor helicopter can match", "no single-rotor helicopter is able to match"],
            4: ["did not survive", "didn't survive", "failed to survive"],
            5: ["are likely to replicate", "are likely to copy", "are likely to reproduce"]
          },
          why: {
            1: ["Few + substantivo plural + have — poucas... têm.", "Few + plural noun + have."],
            2: ["Less X than Y — mais Y do que X.", "Less X than Y."],
            3: ["Match — igualar.", "Match — equal."],
            4: ["Not survive — não sobreviver.", "Not survive."],
            5: ["Be likely to + verbo — provavelmente.", "Be likely to + verb — probably."]
          } }
      ]
    }
  }
};
