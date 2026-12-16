export default {
  set: "norway-ev", area: "tecnologia", icon: "🔌", order: 741, year: 2025,
  title: "The Country That Went Electric",
  sub: { pt: "A Noruega e os carros elétricos: 95,9% das vendas de carros novos em 2025", en: "Norway and electric cars: 95.9% of new car sales in 2025" },
  sum: { pt: "Em 2017, a Noruega definiu a meta de que todos os carros novos vendidos no país fossem de emissão zero a partir de 2025. Em 2025, 95,9% dos carros novos registrados eram totalmente elétricos, e os elétricos passaram os carros a diesel na frota. O texto explica como o país chegou lá, com décadas de incentivos, energia hidrelétrica e muitos carregadores, e o que outros países podem ou não copiar.", en: "In 2017, Norway set the goal that all new cars sold in the country should be zero-emission from 2025. In 2025, 95.9% of new cars registered were fully electric, and electric cars overtook diesel cars in the national fleet. The text explains how the country got there, with decades of incentives, hydroelectric power and plenty of chargers, and what other countries can and cannot copy." },
  tags: ["technology", "tecnologia", "electric cars", "carros elétricos", "EV", "Norway", "Noruega", "batteries", "baterias", "charging", "recarga", "incentives", "incentivos", "energy transition", "transição energética"],
  pro: "technology or energy professional",
  about: "about Norway's transition to electric cars",
  vocabCheck: "Check my technical vocabulary: tell me if any term would sound wrong or unusual to an English-speaking energy or automotive professional, and suggest the standard term.",
  styleCheck: "Comment on register and style: point out phrases that sound unnatural, too informal or translated from Portuguese, and suggest how a policy analysis or industry report would phrase them.",
  sources: [
    ["Electrek — Norway reaches 97% EV sales as EVs now outnumber diesels on its roads (2026)", "https://electrek.co/2026/01/02/norway-reaches-97-ev-sales-as-evs-now-outnumber-diesels-on-its-roads/"],
    ["European Alternative Fuels Observatory — Norway hits 98% EV share as Europe enters 2026 policy era", "https://alternative-fuels-observatory.ec.europa.eu/general-information/news/norway-hits-98-ev-share-europe-enters-2026-policy-era"],
    ["Electrive — Battery-electric cars dominate Norway – and its fleets (2026)", "https://www.electrive.com/2026/01/03/battery-electric-cars-dominate-norway-and-its-fleets"],
    ["Norsk elbilforening (Norwegian EV Association) — Norwegian EV policy", "https://elbil.no/english/norwegian-ev-policy/"],
  ],
  levels: {
    A2: {
      text: `
<h2>Almost every new car is electric</h2>
<p>Norway is a small, cold country in the north of Europe. It has long winters, mountains and a lot of oil. But today, if you walk in the streets of Oslo, many cars are quiet. They are electric.</p>
<p>In 2025, 95.9% of the new cars that people bought in Norway were fully electric. In December 2025, the number was even higher: 97.6%. In the same year, for the first time, there were more electric cars than diesel cars on Norway's roads.</p>
<p>How did this happen? For more than 30 years, the government made electric cars cheaper. People who bought an electric car did not pay some big taxes. For many years, they also paid less at toll roads and could park for free in some cities. In 2017, the parliament set a goal: from 2025, all new cars should be zero-emission.</p>
<p>Norway also has a lot of clean electricity, because most of it comes from water, in hydroelectric power stations. And there are chargers almost everywhere, even in small towns. Not everything is easy, though: batteries work less well in very cold weather, and some people still need long-distance cars for the mountains.</p>`,
      vocab: [["cold", "frio"], ["oil", "petróleo"], ["quiet", "silencioso"], ["electric", "elétrico"], ["fully", "totalmente"], ["road", "estrada"], ["government", "governo"], ["cheap", "barato"], ["tax", "imposto"], ["toll road", "estrada com pedágio"], ["to park", "estacionar"], ["goal", "meta, objetivo"], ["zero-emission", "de emissão zero"], ["clean electricity", "eletricidade limpa"], ["power station", "usina"], ["charger", "carregador"]],
      task: {
        pt: `<p>Escreva de 3 a 5 frases em inglês sobre o texto. Responda: o que aconteceu na Noruega em 2025? Como o governo ajudou? Você compraria um carro elétrico? Por quê?</p><p>Use <i>because</i> e <i>but</i>.</p>`,
        en: `<p>Write 3 to 5 sentences in English about the text. Answer: what happened in Norway in 2025? How did the government help? Would you buy an electric car? Why?</p><p>Use <i>because</i> and <i>but</i>.</p>` },
      ex: [
        [
          ["In 2025, ___ of new cars sold in Norway were fully electric.", ["95.9%", "59.9%", "9.5%"], "95,9%.", "95.9%."],
          ["In 2025, Norway had more electric cars than ___ cars on its roads.", ["diesel", "gasoline", "hybrid"], "Mais elétricos do que a diesel.", "More electric than diesel cars."],
          ["For many years, people who bought electric cars ___.", ["did not pay some big taxes", "paid more taxes", "could not park"], "Não pagavam alguns impostos.", "They did not pay some big taxes."],
          ["Most of Norway's electricity comes from ___.", ["water", "oil", "coal"], "Da água, em hidrelétricas.", "From water, in hydro plants."],
          ["One problem mentioned is that batteries ___.", ["work less well in very cold weather", "are too quiet", "need oil"], "Funcionam pior no frio intenso.", "They work less well in extreme cold."]
        ],
        [
          ["Money you pay to the government is a ___.", ["tax", "goal", "road"], "Tax — imposto.", "Tax."],
          ["A machine that puts electricity into a car's battery is a ___.", ["charger", "power station", "toll"], "Charger — carregador.", "Charger."],
          ["Something that makes very little noise is ___.", ["quiet", "cold", "cheap"], "Quiet — silencioso.", "Quiet."],
          ["Something that costs little is ___.", ["cheap", "fully", "electric"], "Cheap — barato.", "Cheap."],
          ["Something you want to achieve in the future is a ___.", ["goal", "tax", "car"], "Goal — meta.", "Goal."]
        ],
        { lines: [
            "In 2025, almost all new cars in Norway were [[1]].",
            "The government made electric cars [[2]] for more than 30 years.",
            "Buyers did not pay some big [[3]] and could park for free in some cities.",
            "Most of Norway's [[4]] comes from water.",
            "There are [[5]] almost everywhere, but batteries work less well in [[6]] weather."
          ],
          bank: ["electric", "cheaper", "taxes", "electricity", "chargers", "cold", "slower", "gifts", "hot"],
          answers: { 1: "electric", 2: "cheaper", 3: "taxes", 4: "electricity", 5: "chargers", 6: "cold" },
          why: {
            1: ["Electric — elétrico.", "Electric."],
            2: ["Make cheaper — baratear.", "Make cheaper."],
            3: ["Taxes — impostos.", "Taxes."],
            4: ["Electricity — eletricidade.", "Electricity."],
            5: ["Chargers — carregadores.", "Chargers."],
            6: ["Cold weather — tempo frio.", "Cold weather."]
          } },
        { id: "there-be", title: "There Is, There Are",
          ipt: "Escolha a forma certa de there + be. Atenção ao tempo verbal e ao singular ou plural.",
          ien: "Choose the correct form of there + be. Pay attention to the tense and to singular or plural.",
          lines: [
            "Today [[1]] chargers almost everywhere in Norway.",
            "In 2025, [[2]] more electric cars than diesel cars on the roads.",
            "[[3]] a big goal in 2017: only zero-emission new cars from 2025.",
            "In some towns, [[4]] only one fast charger.",
            "[[5]] still some problems, like batteries in very cold weather."
          ],
          opts: { 1: ["there are", "there is", "it has"], 2: ["there were", "there was", "it had"], 3: ["There was", "There were", "It was"], 4: ["there is", "there are", "it is"], 5: ["There are", "There is", "It have"] },
          answers: { 1: "there are", 2: "there were", 3: "There was", 4: "there is", 5: "There are" },
          why: {
            1: ["Presente, plural — there are.", "Present, plural — there are."],
            2: ["Passado, plural — there were.", "Past, plural — there were."],
            3: ["Passado, singular — there was.", "Past, singular — there was."],
            4: ["Presente, singular — there is.", "Present, singular — there is."],
            5: ["Presente, plural — there are.", "Present, plural — there are."]
          } }
      ]
    },
    B1: {
      text: `
<h2>How Norway made electric cars normal</h2>
<p>In 2017, the Norwegian parliament set a target that sounded almost impossible: from 2025, all new passenger cars sold in the country should be zero-emission. At the time, electric cars were still expensive in most of the world, and their range was limited. In 2025, Norway came very close. According to the Norwegian Road Federation (OFV), 95.9% of the 179,549 new cars registered that year were battery electric, up from 88.9% in 2024. In December, the share reached 97.6%.</p>
<p>The transition did not happen suddenly. Norway began supporting electric cars in the 1990s, long before they were popular. Buyers were exempted from the heavy purchase tax on cars and, from 2001, from the 25% value-added tax (VAT). Over the years, drivers also enjoyed reduced tolls and ferry fares, access to bus lanes and free municipal parking. Meanwhile, gasoline and diesel cars became more expensive through taxes based on CO2 emissions. As a result, an electric car was often cheaper than a similar conventional car.</p>
<p>Other conditions helped. Almost all of Norway's electricity comes from hydropower, so charging is cheap and very low in carbon. The country also built a dense network of fast chargers, and most people live in houses where they can charge at home overnight.</p>
<p>As electric cars became the majority, the government started to reduce some benefits, for example by introducing VAT on the part of an expensive EV's price above a certain limit. Critics also point out that the policy cost a lot of tax revenue and mostly helped wealthier families at first. Still, by 2025 there were more electric cars than diesel cars in Norway's whole fleet — in a country that became rich by exporting oil.</p>`,
      vocab: [["passenger car", "carro de passeio"], ["range", "autonomia"], ["to register", "registrar, emplacar"], ["share", "participação, fatia"], ["to exempt from", "isentar de"], ["purchase tax", "imposto sobre a compra"], ["value-added tax (VAT)", "imposto sobre valor agregado"], ["ferry fare", "tarifa de balsa"], ["bus lane", "faixa de ônibus"], ["municipal", "municipal"], ["conventional car", "carro convencional (a combustão)"], ["hydropower", "energia hidrelétrica"], ["dense network", "rede densa"], ["overnight", "durante a noite"], ["benefit", "benefício"], ["tax revenue", "arrecadação de impostos"], ["wealthy", "rico"], ["fleet", "frota"]],
      task: {
        pt: `<p>Escreva um parágrafo de 80 a 120 palavras em inglês. Explique, com as suas palavras, os principais fatores que levaram a Noruega a quase 96% de carros elétricos nas vendas. Termine com a sua opinião: o Brasil poderia seguir um caminho parecido? O que seria diferente aqui?</p><p>Dica: use conectores como <i>first, also, as a result, however</i>.</p>`,
        en: `<p>Write a paragraph of 80 to 120 words in English. Explain, in your own words, the main factors that took Norway to almost 96% electric cars in sales. End with your opinion: could Brazil follow a similar path? What would be different here?</p><p>Tip: use linking words such as <i>first, also, as a result, however</i>.</p>` },
      ex: [
        [
          ["In 2017, the Norwegian parliament set a target for ___.", ["2025", "2030", "2017"], "Para 2025.", "For 2025."],
          ["Norway started supporting electric cars in the ___.", ["1990s", "2010s", "2020s"], "Nos anos 1990.", "In the 1990s."],
          ["Gasoline and diesel cars became more expensive because of ___.", ["taxes based on CO2 emissions", "a lack of oil", "new road rules"], "Impostos ligados às emissões de CO2.", "CO2-based taxes."],
          ["Charging in Norway is cheap and low in carbon because ___.", ["electricity comes mostly from hydropower", "cars use solar panels", "chargers are free"], "A eletricidade é quase toda hidrelétrica.", "Electricity is mostly hydropower."],
          ["Critics say the policy at first mostly helped ___.", ["wealthier families", "bus drivers", "oil companies"], "Famílias mais ricas.", "Wealthier families."]
        ],
        { title: "Vocabulary in Context",
          lines: [
            "Early electric cars had a limited [[1]], so they could not travel far.",
            "In 2025, electric cars had a 95.9% [[2]] of new car sales.",
            "Buyers were [[3]] from the heavy purchase tax.",
            "Drivers could use bus [[4]] in some cities.",
            "Most people can charge at home [[5]].",
            "By 2025, electric cars outnumbered diesel cars in the whole [[6]]."
          ],
          bank: ["range", "share", "exempted", "lanes", "overnight", "fleet", "speed", "charged", "garage"],
          answers: { 1: "range", 2: "share", 3: "exempted", 4: "lanes", 5: "overnight", 6: "fleet" },
          why: {
            1: ["Range — autonomia.", "Range."],
            2: ["Share — participação.", "Share."],
            3: ["Be exempted from — ser isento de.", "Be exempted from."],
            4: ["Bus lanes — faixas de ônibus.", "Bus lanes."],
            5: ["Overnight — durante a noite.", "Overnight."],
            6: ["Fleet — frota.", "Fleet."]
          } },
        { lines: [
            "The target sounded almost [[1]] in 2017.",
            "Electric cars are often [[2]] than similar gasoline cars in Norway.",
            "The [[3]] to electric cars took decades.",
            "Charging produces very low carbon [[4]].",
            "The government started a gradual [[5]] of benefits.",
            "Norway became [[6]] by exporting oil."
          ],
          hint: { 1: "POSSIBLE", 2: "CHEAP", 3: "TRANSIT", 4: "EMIT", 5: "REDUCE", 6: "WEALTH" },
          answers: { 1: "impossible", 2: "cheaper", 3: "transition", 4: "emissions", 5: "reduction", 6: "wealthy" },
          why: {
            1: ["Im- + possible — impossible.", "Im- + possible — impossible."],
            2: ["Comparativo — cheaper.", "Comparative — cheaper."],
            3: ["Substantivo — transition.", "Noun — transition."],
            4: ["Substantivo plural de emit — emissions.", "Plural noun from emit — emissions."],
            5: ["Substantivo de reduce — reduction.", "Noun from reduce — reduction."],
            6: ["Adjetivo de wealth — wealthy.", "Adjective from wealth — wealthy."]
          } },
        [
          ["The fact that the target \"sounded almost impossible\" suggests that Norway's result was ___.", ["surprising", "expected", "a failure"], "Foi surpreendente.", "It was surprising."],
          ["The text suggests the most important factor was ___.", ["making EVs cheaper than conventional cars", "banning gasoline cars", "building electric buses"], "Tornar o elétrico mais barato.", "Making EVs cheaper."],
          ["Reducing benefits once EVs were the majority suggests that ___.", ["the incentives were meant to be temporary", "the government opposed EVs", "EVs became unpopular"], "Os incentivos eram para ser temporários.", "The incentives were meant to be temporary."],
          ["The final sentence highlights ___.", ["an irony", "a mistake", "a new law"], "Uma ironia: país rico em petróleo.", "An irony: an oil-rich country."]
        ]
      ]
    },
    B2: {
      text: `
<h2>Anatomy of an energy transition</h2>
<p>When Norway's parliament declared in 2017 that all new passenger cars should be zero-emission from 2025, the goal was widely regarded as aspirational. It turned out to be almost exactly achievable. Figures from the Norwegian Road Federation (OFV) show that battery electric vehicles accounted for 95.9% of new car registrations in 2025 — a record year of nearly 180,000 cars — and 97.6% in December. Over the course of the year, electric cars also overtook diesel as the largest category in the national fleet.</p>
<p>The result was the product of policy consistency more than any single measure. Norway exempted electric vehicles from its steep registration tax in the 1990s and from value-added tax in 2001, while progressively tying the registration tax on combustion cars to CO2 and nitrogen oxide emissions. Local privileges — discounted tolls and ferries, free or cheap parking, access to bus lanes — added everyday convenience. Because the fiscal advantages were large and stable, they closed the price gap that elsewhere kept EVs a niche product, and as model choice improved in the late 2010s, buyers responded en masse.</p>
<p>Structural conditions amplified the policy. Around 90% of Norway's electricity is hydroelectric, so electrification delivers deep emission cuts and cheap running costs. A high share of detached houses makes home charging easy, and the country invested early in public fast-charging corridors along its long highways.</p>
<p>The transition has not been costless. Exemptions cost the treasury billions of kroner a year, and their early beneficiaries were disproportionately affluent households. As EVs became the norm, the government began phasing some incentives out, introducing VAT on the share of a car's price above a threshold and allowing municipalities to charge EVs for tolls and parking. Analysts caution that Norway's model is not easily transferable: few countries combine its oil wealth, clean grid and political willingness to tax conventional cars heavily. What it does demonstrate is that, given sustained price signals and infrastructure, consumer adoption can move far faster than most forecasts assume.</p>`,
      vocab: [["aspirational", "ambicioso, idealista"], ["achievable", "alcançável"], ["registration", "registro, emplacamento"], ["to overtake", "ultrapassar"], ["policy consistency", "coerência das políticas"], ["steep", "alto, elevado"], ["nitrogen oxide", "óxido de nitrogênio"], ["privilege", "privilégio"], ["fiscal advantage", "vantagem fiscal"], ["price gap", "diferença de preço"], ["niche product", "produto de nicho"], ["en masse", "em massa"], ["to amplify", "ampliar"], ["running costs", "custos de uso"], ["detached house", "casa independente"], ["corridor", "corredor"], ["treasury", "tesouro público"], ["affluent", "abastado"], ["to phase out", "eliminar gradualmente"], ["threshold", "limite"], ["grid", "rede elétrica"], ["price signal", "sinal de preço"], ["forecast", "previsão"]],
      task: {
        pt: `<p>Escreva de 150 a 200 palavras em inglês, em dois parágrafos.</p><ol><li>Explique, como num relatório para uma empresa do setor automotivo, os fatores políticos e estruturais por trás da transição norueguesa.</li><li>Avalie se esse modelo poderia funcionar no Brasil, levando em conta a matriz elétrica, o preço dos carros e o etanol.</li></ol>`,
        en: `<p>Write 150 to 200 words in English, in two paragraphs.</p><ol><li>Explain, as in a report for a company in the automotive sector, the policy and structural factors behind Norway's transition.</li><li>Assess whether this model could work in Brazil, considering the electricity mix, car prices and ethanol.</li></ol>` },
      ex: [
        [
          ["In 2017, the 2025 goal was widely seen as ___.", ["aspirational", "too modest", "already achieved"], "Visto como ambicioso, idealista.", "Seen as aspirational."],
          ["According to the text, the result came mainly from ___.", ["consistent policies over time", "a single law in 2025", "a ban on diesel"], "Coerência das políticas ao longo do tempo.", "Policy consistency over time."],
          ["The fiscal advantages were important because they ___.", ["closed the price gap with combustion cars", "paid for chargers", "lowered electricity prices"], "Fecharam a diferença de preço.", "They closed the price gap."],
          ["Home charging is easy in Norway because many people ___.", ["live in detached houses", "own two cars", "work at home"], "Moram em casas independentes.", "Many live in detached houses."],
          ["Analysts warn that Norway's model ___.", ["cannot easily be copied elsewhere", "has failed", "is too cheap"], "Não é facilmente transferível.", "It is not easily transferable."]
        ],
        { lines: [
            "The goal turned [[1]] to be almost exactly achievable.",
            "EVs accounted [[2]] 95.9% of new car registrations.",
            "[[3]] the course of the year, electric cars overtook diesel.",
            "The result was the product of policy consistency more [[4]] any single measure.",
            "The tax on combustion cars was progressively tied [[5]] emissions.",
            "As model choice improved, buyers responded [[6]] masse.",
            "The government began phasing some incentives [[7]].",
            "Adoption can move far faster [[8]] most forecasts assume."
          ],
          answers: { 1: "out", 2: "for", 3: "Over", 4: "than", 5: "to", 6: "en", 7: "out", 8: "than" },
          why: {
            1: ["Turn out to be — revelar-se.", "Turn out to be."],
            2: ["Account for — representar.", "Account for."],
            3: ["Over the course of — ao longo de.", "Over the course of."],
            4: ["More X than Y.", "More X than Y."],
            5: ["Tie to — vincular a.", "Tie to."],
            6: ["En masse — em massa.", "En masse."],
            7: ["Phase out — eliminar gradualmente.", "Phase out."],
            8: ["Comparativo + than.", "Comparative + than."]
          } },
        { lines: [
            "The goal was regarded as [[1]].",
            "It proved to be [[2]] after all.",
            "Local privileges added everyday [[3]].",
            "Electrification delivers deep [[4]] cuts.",
            "Early beneficiaries were [[5]] affluent.",
            "Norway's model is not easily [[6]]."
          ],
          hint: { 1: "ASPIRATION", 2: "ACHIEVE", 3: "CONVENIENT", 4: "EMIT", 5: "PROPORTION", 6: "TRANSFER" },
          answers: { 1: "aspirational", 2: "achievable", 3: "convenience", 4: "emission", 5: "disproportionately", 6: "transferable" },
          why: {
            1: ["Adjetivo de aspiration — aspirational.", "Adjective from aspiration — aspirational."],
            2: ["Achieve + -able — achievable.", "Achieve + -able — achievable."],
            3: ["Substantivo de convenient — convenience.", "Noun from convenient — convenience."],
            4: ["Substantivo usado como adjetivo — emission (cuts).", "Noun as modifier — emission (cuts)."],
            5: ["Dis- + proportionate + -ly — disproportionately.", "Dis- + proportionate + -ly — disproportionately."],
            6: ["Transfer + -able — transferable.", "Transfer + -able — transferable."]
          } },
        { lines: [
            ["The goal proved to be almost exactly achievable.", "TURNED", "The goal [[1]] almost exactly achievable."],
            ["Battery electric vehicles represented 95.9% of registrations.", "ACCOUNTED", "Battery electric vehicles [[2]] of registrations."],
            ["Consistent policy, not one single measure, produced the result.", "MORE", "The result was the product of policy consistency [[3]] single measure."],
            ["The government began to remove some incentives gradually.", "PHASING", "The government began [[4]] out."],
            ["Few countries have its oil wealth and clean grid at the same time.", "COMBINE", "Few countries [[5]] and clean grid."]
          ],
          answers: {
            1: ["turned out to be"],
            2: ["accounted for 95.9%"],
            3: ["more than any"],
            4: ["phasing some incentives", "phasing incentives"],
            5: ["combine its oil wealth", "combine oil wealth"]
          },
          why: {
            1: ["Turn out to be.", "Turn out to be."],
            2: ["Account for — representar.", "Account for."],
            3: ["More than any — mais do que qualquer.", "More than any."],
            4: ["Phase something out.", "Phase something out."],
            5: ["Combine X and Y.", "Combine X and Y."]
          } }
      ]
    },
    C1: {
      text: `
<h2>The Norwegian exception, and what it proves</h2>
<p>Norway's electric vehicle market is frequently cited as proof that the transition away from internal combustion can be rapid. It is that, but it is also a case study in how unusual the conditions for such speed may be. In 2025 — the year by which parliament had resolved, in 2017, that new passenger cars should be zero-emission — battery electric models took 95.9% of new registrations, according to the Norwegian Road Federation, and by year's end electric cars had overtaken diesel as the largest segment of the entire national fleet.</p>
<p>The instrument that did most of the work was fiscal. Norway's registration tax on combustion vehicles is among the steepest in Europe and has been progressively indexed to CO2 and NOx emissions; battery electric cars were exempted from it from the 1990s and from the 25% value-added tax from 2001. The effect was to invert the usual price relationship: in many segments, an electric model became cheaper to buy than its combustion equivalent, not merely cheaper to run. Local measures — reduced tolls, ferry discounts, bus-lane access and free parking — mattered less for their monetary value than for their signaling of permanence. Because the package survived successive governments, manufacturers prioritized the Norwegian market and consumers treated electrification as a safe rather than speculative choice.</p>
<p>Several structural features made this fiscally and environmentally coherent. An electricity system dominated by hydropower meant that each electric car delivered close to its theoretical emissions benefit; abundant, relatively inexpensive power kept running costs low; and a housing stock rich in detached homes with private parking eased the most stubborn barrier elsewhere, home charging. Not least, sovereign oil wealth allowed the state to forgo substantial tax revenue — a subsidy that, critics note, accrued disproportionately to affluent households in the early years.</p>
<p>The policy's late phase is as instructive as its early one. As electric cars became dominant, the rationale for blanket exemptions weakened, and the state began reintroducing VAT above a price threshold and permitting local charges. The challenge has shifted from stimulating demand to managing a fleet transition without eroding the tax base. For other countries, the lesson is double-edged. Norway shows that consumers will switch quickly when price signals are strong and credible; it also shows that the levers which produced that switch — high combustion taxes, sustained forgone revenue and a clean grid — are precisely the ones that most governments find hardest to pull.</p>`,
      vocab: [["internal combustion", "combustão interna"], ["case study", "estudo de caso"], ["to resolve", "decidir, deliberar"], ["segment", "segmento"], ["fiscal instrument", "instrumento fiscal"], ["to index to", "indexar a"], ["to invert", "inverter"], ["signaling", "sinalização"], ["permanence", "permanência"], ["successive", "sucessivo"], ["speculative", "especulativo"], ["coherent", "coerente"], ["housing stock", "estoque habitacional"], ["sovereign wealth", "riqueza soberana"], ["to forgo", "abrir mão de"], ["to accrue to", "beneficiar, reverter a"], ["blanket exemption", "isenção generalizada"], ["tax base", "base tributária"], ["double-edged", "de dois gumes"], ["lever", "alavanca"]],
      task: {
        pt: `<p>Escreva um ensaio curto, de 250 a 300 palavras, em inglês. Pergunta: governos deveriam usar impostos altos sobre carros a combustão para acelerar a adoção de elétricos, mesmo que isso pese mais no bolso de quem tem menos dinheiro?</p><p>Apresente os dois lados, use a Noruega como exemplo, considere ao menos um contra-argumento e conclua com uma posição clara. Use registro formal.</p>`,
        en: `<p>Write a short essay of 250 to 300 words in English. Question: should governments use high taxes on combustion cars to speed up EV adoption, even if this weighs more heavily on people with less money?</p><p>Present both sides, use Norway as an example, address at least one counterargument and end with a clear position. Use a formal register.</p>` },
      about: "on whether governments should tax combustion cars heavily to speed up EV adoption",
      ex: [
        [
          ["The first paragraph presents Norway as both proof of a rapid transition and ___.", ["an example of unusual conditions", "a failed experiment", "a typical European country"], "Também um caso de condições incomuns.", "Also a case of unusual conditions."],
          ["The tax exemptions \"inverted the usual price relationship\" because EVs became ___.", ["cheaper to buy than combustion cars", "more expensive to run", "free"], "Mais baratos para comprar.", "Cheaper to buy."],
          ["According to the author, local measures mattered mainly because they ___.", ["signaled that the policy would last", "saved a lot of money", "replaced taxes"], "Sinalizavam permanência.", "They signaled permanence."],
          ["Hydropower made the policy environmentally coherent because ___.", ["each EV delivered close to its full emissions benefit", "it was expensive", "it reduced car sales"], "Cada elétrico entregava quase todo o benefício de emissões.", "Each EV delivered nearly its full benefit."],
          ["The challenge in the late phase is to ___.", ["manage the transition without eroding the tax base", "stimulate demand", "build more roads"], "Sem corroer a base tributária.", "Without eroding the tax base."],
          ["The lesson is \"double-edged\" because ___.", ["the tools that worked are hard for most governments to use", "EVs are dangerous", "Norway regrets the policy"], "As alavancas que funcionaram são difíceis de puxar.", "The levers that worked are hard to pull."]
        ],
        { lines: [
            "Norway's market is frequently cited [[1]] proof of a rapid transition.",
            "Parliament had resolved that new cars should be zero-emission [[2]] 2025.",
            "The registration tax is [[3]] the steepest in Europe.",
            "An electric model became cheaper to buy, not [[4]] cheaper to run.",
            "Local measures mattered less for their monetary value [[5]] for their signaling.",
            "The package survived successive governments, so consumers treated electrification as a safe [[6]] than speculative choice.",
            "The subsidy accrued disproportionately [[7]] affluent households.",
            "These are precisely the levers [[8]] most governments find hardest to pull."
          ],
          answers: { 1: "as", 2: "by", 3: "among", 4: "merely", 5: "than", 6: "rather", 7: "to", 8: ["that", "which"] },
          why: {
            1: ["Cite as — citar como.", "Cite as."],
            2: ["By + data — até.", "By + date."],
            3: ["Among the — entre os.", "Among the."],
            4: ["Not merely — não apenas.", "Not merely."],
            5: ["Less X than Y.", "Less X than Y."],
            6: ["Rather than.", "Rather than."],
            7: ["Accrue to — reverter a.", "Accrue to."],
            8: ["Pronome relativo — that, which.", "Relative pronoun — that, which."]
          } },
        { lines: [
            "The tax was [[1]] indexed to emissions.",
            "Local measures signaled the policy's [[2]].",
            "Consumers saw electrification as a safe, not [[3]], choice.",
            "The policy was fiscally and environmentally [[4]].",
            "Blanket [[5]] became harder to justify.",
            "Price signals must be strong and [[6]]."
          ],
          hint: { 1: "PROGRESS", 2: "PERMANENT", 3: "SPECULATE", 4: "COHERENCE", 5: "EXEMPT", 6: "CREDIBILITY" },
          answers: { 1: "progressively", 2: "permanence", 3: "speculative", 4: "coherent", 5: "exemptions", 6: "credible" },
          why: {
            1: ["Progress → progressive → progressively.", "Progress → progressive → progressively."],
            2: ["Substantivo de permanent — permanence.", "Noun from permanent — permanence."],
            3: ["Adjetivo de speculate — speculative.", "Adjective from speculate — speculative."],
            4: ["Adjetivo de coherence — coherent.", "Adjective from coherence — coherent."],
            5: ["Substantivo plural de exempt — exemptions.", "Plural noun from exempt — exemptions."],
            6: ["Adjetivo de credibility — credible.", "Adjective from credibility — credible."]
          } },
        { lines: [
            ["People often mention Norway's market as evidence of a fast transition.", "CITED", "Norway's market [[1]] evidence of a fast transition."],
            ["EVs became cheaper to buy as well as cheaper to run.", "MERELY", "EVs became cheaper to buy, [[2]] to run."],
            ["Their signaling of permanence mattered more than their monetary value.", "LESS", "Local measures mattered [[3]] monetary value than for their signaling."],
            ["Oil wealth allowed the state to give up substantial tax revenue.", "FORGO", "Oil wealth allowed the state [[4]] tax revenue."],
            ["Most governments find these levers the hardest to pull.", "PRECISELY", "These are [[5]] most governments find hardest to pull."]
          ],
          answers: {
            1: ["is frequently cited as", "is often cited as", "is cited as"],
            2: ["not merely cheaper"],
            3: ["less for their"],
            4: ["to forgo substantial"],
            5: ["precisely the levers that", "precisely the levers which", "precisely the ones that"]
          },
          why: {
            1: ["Passiva com cite as.", "Passive with cite as."],
            2: ["Not merely — não apenas.", "Not merely."],
            3: ["Less for X than for Y.", "Less for X than for Y."],
            4: ["Allow to + forgo.", "Allow to + forgo."],
            5: ["Precisely the + substantivo + that.", "Precisely the + noun + that."]
          } }
      ]
    }
  }
};
