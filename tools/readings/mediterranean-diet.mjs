export default {
  set: "mediterranean-diet", area: "saude", icon: "🫒", order: 451, year: 1958,
  title: "Olive Oil, Nuts and a Retraction",
  sub: { pt: "A dieta mediterrânea: de Ancel Keys ao estudo PREDIMED", en: "The Mediterranean diet: from Ancel Keys to the PREDIMED trial" },
  sum: { pt: "Nos anos 1950, o fisiologista americano Ancel Keys ficou intrigado com a saúde de pessoas no sul da Itália e em Creta e ajudou a popularizar a \"dieta mediterrânea\". Em 2013, um grande estudo espanhol, o PREDIMED, pareceu confirmar seus benefícios — até ser retirado da revista em 2018 por falhas no sorteio dos participantes e republicado com nova análise. O texto mostra o padrão alimentar e o que esse episódio ensina sobre ler pesquisas.", en: "In the 1950s, the American physiologist Ancel Keys became intrigued by the health of people in southern Italy and Crete and helped popularize the \"Mediterranean diet\". In 2013, a large Spanish trial, PREDIMED, seemed to confirm its benefits — until it was retracted in 2018 because of problems in how participants were randomized, and republished with a new analysis. The text describes the eating pattern and what the episode teaches about reading research." },
  tags: ["health", "saúde", "nutrition", "nutrição", "eating habits", "hábitos alimentares", "Mediterranean diet", "dieta mediterrânea", "olive oil", "azeite", "PREDIMED", "Ancel Keys", "research methods", "métodos de pesquisa", "retraction", "retratação"],
  pro: "nutritionist or personal trainer",
  about: "about the Mediterranean diet and the PREDIMED trial",
  vocabCheck: "Check my nutrition vocabulary: tell me if any term would sound wrong or unusual to an English-speaking nutritionist, and suggest the standard term.",
  styleCheck: "Comment on register and style: point out phrases that sound unnatural, too informal or translated from Portuguese, and suggest how a health publication would phrase them.",
  sources: [
    ["PREDIMED Study Retraction and Republication (The Nutrition Source, Harvard T.H. Chan School of Public Health, 2018)", "https://nutritionsource.hsph.harvard.edu/2018/06/22/predimed-retraction-republication"],
    ["Errors Trigger Retraction Of Study On Mediterranean Diet's Heart Benefits (NPR, 2018)", "https://www.npr.org/sections/health-shots/2018/06/13/619619302/errors-trigger-retraction-of-study-on-mediterranean-diets-heart-benefits"],
    ["Estruch, R. et al. — Primary Prevention of Cardiovascular Disease with a Mediterranean Diet Supplemented with Extra-Virgin Olive Oil or Nuts (NEJM, 2018), repository record", "https://diposit.ub.edu/dspace/handle/2445/157477"],
    ["What Does the PREDIMED Trial Retraction & Reboot Mean for the Mediterranean Diet? (Absolutely Maybe, PLOS Blogs)", "https://absolutelymaybe.plos.org/?p=1557"],
  ],
  levels: {
    A2: {
      text: `
<h2>Eating like a fisherman in Crete</h2>
<p>In the 1950s, an American scientist, Ancel Keys, traveled to southern Italy and to Crete, a Greek island. He noticed that many people there were healthy and lived long lives, even though they were not rich. He wanted to know why, and he started to study their food.</p>
<p>Their meals were simple. They ate a lot of vegetables, fruit, beans, bread and other grains. They used olive oil for cooking, and they ate nuts, fish and a little cheese. They didn't eat much red meat or many sweets. Meals were often long and shared with family and friends. Keys and his wife wrote books about this way of eating, and people started to call it the "Mediterranean diet".</p>
<p>In 2013, a big study in Spain tested the diet with about 7,400 people. Some ate a Mediterranean diet with extra olive oil, some with extra nuts, and others got advice to eat less fat. The Mediterranean groups had about 30% fewer heart problems. But in 2018, the journal took the article back: there were mistakes in how some people were put into the groups. The scientists checked the data again and published a new version. The results were similar, but the conclusions were more careful.</p>
<p>The lesson? The Mediterranean way of eating still has good evidence, and scientists can correct their mistakes.</p>`,
      vocab: [["scientist", "cientista"], ["island", "ilha"], ["to notice", "perceber"], ["healthy", "saudável"], ["meal", "refeição"], ["beans", "feijões"], ["grains", "grãos, cereais"], ["olive oil", "azeite"], ["nuts", "castanhas, nozes"], ["sweets", "doces"], ["to share", "compartilhar"], ["fat", "gordura"], ["heart", "coração"], ["journal", "revista científica"], ["careful", "cauteloso"]],
      task: {
        pt: `<p>Escreva de 3 a 5 frases em inglês sobre o texto. Responda: o que as pessoas de Creta comiam? O que aconteceu com o estudo espanhol em 2018? Como são as refeições na sua família? São parecidas com a dieta mediterrânea?</p><p>Use <i>a lot of, much, many, a little</i>.</p>`,
        en: `<p>Write 3 to 5 sentences in English about the text. Answer: what did people in Crete eat? What happened to the Spanish study in 2018? What are meals like in your family? Are they similar to the Mediterranean diet?</p><p>Use <i>a lot of, much, many, a little</i>.</p>` },
      ex: [
        [
          ["Ancel Keys noticed that people in Crete were ___.", ["healthy and lived long lives", "very rich", "always sick"], "Saudáveis e longevos.", "Healthy and long-lived."],
          ["People there used ___ for cooking.", ["olive oil", "butter", "coconut oil"], "Azeite.", "Olive oil."],
          ["They didn't eat much ___.", ["red meat", "vegetables", "bread"], "Carne vermelha.", "Red meat."],
          ["In the 2013 study, the Mediterranean groups had ___.", ["about 30% fewer heart problems", "more heart problems", "no difference"], "Cerca de 30% menos problemas.", "About 30% fewer heart problems."],
          ["In 2018, the journal took the article back because of ___.", ["mistakes in how people were put into groups", "a fire", "a new diet"], "Erros na divisão dos grupos.", "Mistakes in group assignment."]
        ],
        [
          ["Breakfast, lunch and dinner are ___.", ["meals", "journals", "grains"], "Meals — refeições.", "Meals."],
          ["Land with water all around it is an ___.", ["island", "heart", "olive"], "Island — ilha.", "Island."],
          ["Cakes and candies are ___.", ["sweets", "beans", "nuts"], "Sweets — doces.", "Sweets."],
          ["A magazine where scientists publish research is a ___.", ["journal", "meal", "diet"], "Journal — revista científica.", "Journal."],
          ["Not sick, in good health, means ___.", ["healthy", "careful", "rich"], "Healthy — saudável.", "Healthy."]
        ],
        { lines: [
            "People in Crete ate a lot of vegetables, fruit and [[1]].",
            "They cooked with olive [[2]] and ate little red meat.",
            "A 2013 [[3]] in Spain tested the diet.",
            "In 2018, the journal took the article back because of [[4]]. The scientists published a new [[5]], and the conclusions were more [[6]]."
          ],
          bank: ["beans", "oil", "study", "mistakes", "version", "careful", "pizza", "water", "angry"],
          answers: { 1: "beans", 2: "oil", 3: "study", 4: "mistakes", 5: "version", 6: "careful" },
          why: {
            1: ["Beans — feijões.", "Beans."],
            2: ["Olive oil — azeite.", "Olive oil."],
            3: ["Study — estudo.", "Study."],
            4: ["Mistakes — erros.", "Mistakes."],
            5: ["Version — versão.", "Version."],
            6: ["Careful — cautelosas.", "Careful."]
          } },
        { id: "quantifiers", title: "A Lot Of, Much, Many, A Little",
          ipt: "Escolha a forma correta. Much e a little com incontáveis (meat, cheese); many e a few com contáveis no plural (sweets, nuts). A lot of serve para os dois.",
          ien: "Choose the correct form. Much and a little with uncountables (meat, cheese); many and a few with countable plurals (sweets, nuts). A lot of works with both.",
          lines: [
            "They ate [[1]] vegetables.",
            "They didn't eat [[2]] red meat.",
            "They didn't eat [[3]] sweets.",
            "They ate [[4]] cheese, but not a lot.",
            "The study had [[5]] participants — about 7,400."
          ],
          opts: { 1: ["a lot of", "much", "a little"], 2: ["much", "many", "a few"], 3: ["many", "much", "a little"], 4: ["a little", "a few", "many"], 5: ["a lot of", "much", "a little"] },
          answers: { 1: "a lot of", 2: "much", 3: "many", 4: "a little", 5: "a lot of" },
          why: {
            1: ["A lot of + plural.", "A lot of + plural."],
            2: ["Meat é incontável: much.", "Meat is uncountable: much."],
            3: ["Sweets é contável: many.", "Sweets is countable: many."],
            4: ["Cheese é incontável: a little.", "Cheese is uncountable: a little."],
            5: ["A lot of + plural.", "A lot of + plural."]
          } }
      ]
    },
    B1: {
      text: `
<h2>The Mediterranean diet: a story of food and evidence</h2>
<p>The modern idea of a "Mediterranean diet" owes a lot to Ancel Keys, an American physiologist. In the 1950s, he was surprised to find that rates of heart disease seemed much lower in places such as southern Italy and Crete than in the United States. He went on to lead the Seven Countries Study, which followed thousands of middle-aged men in different countries for many years, and with his wife, Margaret, he wrote popular books about the way people ate around the Mediterranean.</p>
<p>The traditional pattern is based on plant foods: vegetables, fruit, legumes, whole grains and nuts, with olive oil as the main source of fat. Fish and dairy products are eaten in moderate amounts, red meat and sweets only occasionally. Just as important, perhaps, is the way food is eaten — slowly, at shared meals, as part of an active life. In 2010, UNESCO added the Mediterranean diet to its list of the Intangible Cultural Heritage of Humanity.</p>
<p>Observational studies like Keys's can show associations, but they cannot prove cause and effect: people who eat differently may also differ in many other ways. That is why the PREDIMED trial in Spain attracted so much attention. More than 7,400 adults at high risk of heart disease were assigned to one of three groups: a Mediterranean diet with extra-virgin olive oil, a Mediterranean diet with mixed nuts, or a control diet with advice to reduce fat. In 2013, the researchers reported about 30% fewer major cardiovascular events in the Mediterranean groups.</p>
<p>In 2018, however, the <i>New England Journal of Medicine</i> retracted the article after problems were found in the randomization process — for example, some members of the same household had been placed in the same group without being randomly assigned. The team reanalyzed the data, excluding or adjusting for these participants, and the journal published a corrected version. The main result was similar, but the conclusions were worded more cautiously. For many experts, the episode showed both the strength of the evidence for the diet and the importance of checking how studies are done.</p>`,
      vocab: [["physiologist", "fisiologista"], ["rate", "taxa"], ["middle-aged", "de meia-idade"], ["pattern", "padrão"], ["legumes", "leguminosas"], ["whole grains", "grãos integrais"], ["dairy products", "laticínios"], ["occasionally", "ocasionalmente"], ["intangible heritage", "patrimônio imaterial"], ["observational study", "estudo observacional"], ["association", "associação"], ["cause and effect", "causa e efeito"], ["to assign", "designar, alocar"], ["extra-virgin", "extravirgem"], ["to retract", "retirar (um artigo)"], ["randomization", "randomização, sorteio"], ["household", "família, domicílio"], ["to reanalyze", "reanalisar"], ["cautiously", "com cautela"]],
      task: {
        pt: `<p>Escreva um parágrafo de 80 a 120 palavras em inglês. Explique, com as suas palavras, a diferença entre um estudo observacional (como o de Keys) e um ensaio com grupos sorteados (como o PREDIMED). Depois diga por que a retratação de 2018 pode ser vista como algo positivo para a ciência.</p><p>Dica: use <i>while, whereas, because, that is why</i>.</p>`,
        en: `<p>Write a paragraph of 80 to 120 words in English. Explain, in your own words, the difference between an observational study (like Keys's) and a randomized trial (like PREDIMED). Then say why the 2018 retraction can be seen as something positive for science.</p><p>Tip: use <i>while, whereas, because, that is why</i>.</p>` },
      ex: [
        [
          ["Keys was surprised that heart disease rates were ___ in Crete than in the US.", ["much lower", "much higher", "the same"], "Muito menores.", "Much lower."],
          ["In the traditional pattern, the main source of fat is ___.", ["olive oil", "butter", "red meat"], "Azeite.", "Olive oil."],
          ["Observational studies cannot prove ___.", ["cause and effect", "anything at all", "associations"], "Causa e efeito.", "Cause and effect."],
          ["The PREDIMED control group received ___.", ["advice to reduce fat", "extra olive oil", "free nuts"], "Conselho para reduzir gordura.", "Advice to reduce fat."],
          ["The 2018 problem involved ___.", ["household members placed in groups without randomization", "fake participants", "wrong food"], "Familiares alocados sem sorteio.", "Household members not randomized."]
        ],
        { title: "Nutrition Research Vocabulary in Context",
          lines: [
            "The diet is based on plant foods such as [[1]] and whole grains.",
            "Fish and [[2]] products are eaten in moderate amounts.",
            "[[3]] studies show associations, not cause and effect.",
            "Participants were [[4]] to one of three groups.",
            "The journal [[5]] the article in 2018.",
            "The team [[6]] the data and published a corrected version."
          ],
          bank: ["legumes", "dairy", "Observational", "assigned", "retracted", "reanalyzed", "candy", "Imaginary", "deleted"],
          answers: { 1: "legumes", 2: "dairy", 3: "Observational", 4: "assigned", 5: "retracted", 6: "reanalyzed" },
          why: {
            1: ["Legumes — leguminosas.", "Legumes."],
            2: ["Dairy products — laticínios.", "Dairy products."],
            3: ["Observational studies.", "Observational studies."],
            4: ["Assigned to — alocados em.", "Assigned to."],
            5: ["Retracted — retirou.", "Retracted."],
            6: ["Reanalyzed — reanalisou.", "Reanalyzed."]
          } },
        { lines: [
            "Red meat is eaten only [[1]].",
            "Fish is eaten in [[2]] amounts.",
            "UNESCO recognized the diet as [[3]] heritage.",
            "Many people believe food can [[4]] heart disease.",
            "Problems were found in the [[5]] process.",
            "The new conclusions were worded more [[6]]."
          ],
          hint: { 1: "OCCASION", 2: "MODERATION", 3: "CULTURE", 4: "PREVENTION", 5: "RANDOM", 6: "CAUTION" },
          answers: { 1: "occasionally", 2: "moderate", 3: "cultural", 4: "prevent", 5: "randomization", 6: "cautiously" },
          why: {
            1: ["Advérbio de occasional — occasionally.", "Adverb — occasionally."],
            2: ["Adjetivo de moderation — moderate.", "Adjective — moderate."],
            3: ["Adjetivo de culture — cultural.", "Adjective — cultural."],
            4: ["Verbo de prevention — prevent.", "Verb from prevention — prevent."],
            5: ["Substantivo de randomize — randomization.", "Noun — randomization."],
            6: ["Advérbio de cautious — cautiously.", "Adverb — cautiously."]
          } },
        [
          ["People who follow a Mediterranean diet may also differ in other ways, such as ___.", ["exercise and income", "eye color", "height only"], "Exercício e renda.", "Exercise and income."],
          ["PREDIMED was important because it ___.", ["assigned people to diets instead of just observing them", "studied only Keys's family", "had no control group"], "Alocou pessoas em vez de só observar.", "It assigned people instead of just observing."],
          ["Placing members of the same household together without randomization is a problem because ___.", ["families share habits, so groups may not be comparable", "families eat less", "it is illegal"], "Famílias têm hábitos em comum.", "Families share habits."],
          ["The text suggests that a retraction ___.", ["can strengthen trust in how science corrects itself", "always means the research was invented", "proves the diet is harmful"], "Pode reforçar a confiança na autocorreção.", "Can show science correcting itself."]
        ]
      ]
    },
    B2: {
      text: `
<h2>From Crete to PREDIMED: the rise, retraction and resilience of a diet</h2>
<p>Few eating patterns enjoy the scientific prestige of the Mediterranean diet, and few illustrate as clearly how nutrition science builds — and occasionally rebuilds — its claims. The concept took shape in the 1950s, when the American physiologist Ancel Keys noticed that rates of coronary heart disease appeared strikingly low in parts of southern Europe, notably Crete and southern Italy, despite relatively modest incomes. His Seven Countries Study, launched in 1958, followed cohorts of middle-aged men across several nations for decades, and the books he wrote with his wife, Margaret, introduced a wider public to a diet rich in vegetables, legumes, fruit, whole grains and olive oil, with modest amounts of fish and dairy and little red meat.</p>
<p>Observational evidence of this kind, however suggestive, carries a well-known limitation: associations between diet and health may be distorted by confounding factors such as physical activity, smoking or socioeconomic status. Settling the question of causation requires randomized trials, which are notoriously difficult in nutrition because diets are hard to assign and harder to maintain. That is what made PREDIMED, conducted in Spain, so significant. Some 7,447 adults at high cardiovascular risk were allocated to a Mediterranean diet supplemented with extra-virgin olive oil, a Mediterranean diet supplemented with mixed nuts, or a control diet in which they were advised to reduce dietary fat. Published in the <i>New England Journal of Medicine</i> in 2013, the results showed roughly a 30% reduction in major cardiovascular events in the two Mediterranean arms, and the trial was stopped early.</p>
<p>Five years later, the study was retracted. A statistical analysis of thousands of trials had flagged unusual patterns in its baseline data, and the investigators subsequently disclosed irregularities in randomization: some household members had been enrolled into the same group as their partners without being randomized, and at one site, whole clinics rather than individuals had been assigned to diets. The authors reanalyzed the data, accounting for these departures from protocol, and the journal published the revised paper alongside the retraction. The headline estimate barely changed, but the language of the conclusions was softened, reflecting the weaker claim that could now be made about part of the sample.</p>
<p>For nutrition professionals, the episode offers two lessons. The first is that the Mediterranean pattern remains one of the best-supported dietary approaches, backed by converging observational and experimental evidence. The second is that even landmark trials deserve scrutiny of their methods, not just their results — and that a transparent correction is a sign of science working as it should.</p>`,
      vocab: [["prestige", "prestígio"], ["to take shape", "tomar forma"], ["coronary heart disease", "doença coronariana"], ["notably", "notadamente"], ["cohort", "coorte"], ["suggestive", "sugestivo"], ["confounding factor", "fator de confusão"], ["socioeconomic status", "nível socioeconômico"], ["causation", "causalidade"], ["notoriously", "notoriamente"], ["to allocate", "alocar"], ["arm (of a trial)", "braço (de um ensaio)"], ["to flag", "sinalizar"], ["baseline data", "dados iniciais"], ["to disclose", "revelar"], ["irregularity", "irregularidade"], ["to enroll", "inscrever"], ["departure from protocol", "desvio do protocolo"], ["headline estimate", "estimativa principal"], ["converging", "convergente"], ["landmark", "marco, histórico"], ["scrutiny", "escrutínio"]],
      task: {
        pt: `<p>Escreva de 150 a 200 palavras em inglês, em dois parágrafos.</p><ol><li>Explique por que estudos observacionais não bastam para provar que uma dieta causa um efeito e por que o PREDIMED foi importante.</li><li>Um cliente diz: \"Li que o estudo da dieta mediterrânea foi retirado, então ela não funciona.\" Como você responderia, como nutricionista ou personal trainer?</li></ol>`,
        en: `<p>Write 150 to 200 words in English, in two paragraphs.</p><ol><li>Explain why observational studies are not enough to prove that a diet causes an effect, and why PREDIMED was important.</li><li>A client says: "I read that the Mediterranean diet study was retracted, so the diet doesn't work." How would you respond, as a nutritionist or personal trainer?</li></ol>` },
      ex: [
        [
          ["Keys noticed low heart disease rates in Crete despite ___.", ["relatively modest incomes", "high meat consumption", "a cold climate"], "Rendas relativamente modestas.", "Relatively modest incomes."],
          ["A known limitation of observational evidence is ___.", ["confounding factors", "too many participants", "high cost"], "Fatores de confusão.", "Confounding factors."],
          ["Randomized nutrition trials are difficult because diets are ___.", ["hard to assign and maintain", "too cheap", "always identical"], "Difíceis de designar e manter.", "Hard to assign and maintain."],
          ["The PREDIMED problems included ___.", ["whole clinics being assigned to diets at one site", "invented data", "the wrong journal"], "Clínicas inteiras alocadas num local.", "Whole clinics assigned at one site."],
          ["After reanalysis, the headline estimate ___.", ["barely changed", "disappeared", "doubled"], "Quase não mudou.", "Barely changed."]
        ],
        { lines: [
            "The concept took shape [[1]] the 1950s.",
            "Rates appeared low in southern Europe, [[2]] relatively modest incomes.",
            "The study followed cohorts [[3]] decades.",
            "Associations may be distorted [[4]] confounding factors.",
            "Participants were allocated [[5]] one of three diets.",
            "Some household members were enrolled into the same group [[6]] being randomized.",
            "The journal published the revised paper [[7]] the retraction.",
            "Even landmark trials deserve scrutiny of their methods, not [[8]] their results."
          ],
          answers: { 1: "in", 2: "despite", 3: "for", 4: "by", 5: "to", 6: "without", 7: "alongside", 8: "just" },
          why: {
            1: ["In the 1950s.", "In the 1950s."],
            2: ["Despite + substantivo.", "Despite + noun."],
            3: ["For decades.", "For decades."],
            4: ["Passiva: distorted by.", "Passive: distorted by."],
            5: ["Allocated to.", "Allocated to."],
            6: ["Without + -ing.", "Without + -ing."],
            7: ["Alongside — junto com.", "Alongside."],
            8: ["Not just — não apenas.", "Not just."]
          } },
        { lines: [
            "Rates of heart disease were [[1]] low.",
            "Observational evidence can be [[2]] but not conclusive.",
            "Trials are needed to establish [[3]].",
            "Nutrition trials are [[4]] difficult.",
            "The investigators reported [[5]] in randomization.",
            "The evidence is [[6]] from different kinds of studies."
          ],
          hint: { 1: "STRIKE", 2: "SUGGEST", 3: "CAUSE", 4: "NOTORIOUS", 5: "REGULAR", 6: "CONVERGE" },
          answers: { 1: "strikingly", 2: "suggestive", 3: "causation", 4: "notoriously", 5: "irregularities", 6: "converging" },
          why: {
            1: ["Advérbio — strikingly.", "Adverb — strikingly."],
            2: ["Adjetivo de suggest — suggestive.", "Adjective — suggestive."],
            3: ["Substantivo — causation.", "Noun — causation."],
            4: ["Advérbio de notorious — notoriously.", "Adverb — notoriously."],
            5: ["Ir- + regular + -ities — irregularities.", "Ir- + regular + -ities."],
            6: ["Adjetivo -ing: converging.", "-ing adjective: converging."]
          } },
        { lines: [
            ["The idea was formed in the 1950s.", "SHAPE", "The idea [[1]] the 1950s."],
            ["Confounding factors may distort the associations.", "DISTORTED", "The associations [[2]] confounding factors."],
            ["The investigators revealed problems in randomization.", "DISCLOSED", "The investigators [[3]] in randomization."],
            ["The revised paper was published together with the retraction.", "ALONGSIDE", "The revised paper was published [[4]]."],
            ["The headline estimate changed very little.", "BARELY", "The headline estimate [[5]]."]
          ],
          answers: {
            1: ["took shape in"],
            2: ["may be distorted by"],
            3: ["disclosed problems", "disclosed irregularities"],
            4: ["alongside the retraction"],
            5: ["barely changed"]
          },
          why: {
            1: ["Take shape.", "Take shape."],
            2: ["Passiva com modal: may be distorted by.", "Modal passive: may be distorted by."],
            3: ["Disclose — revelar.", "Disclose."],
            4: ["Alongside — junto com.", "Alongside."],
            5: ["Barely changed — quase não mudou.", "Barely changed."]
          } }
      ]
    },
    C1: {
      text: `
<h2>Evidence on the plate: what PREDIMED's retraction did and did not change</h2>
<p>The Mediterranean diet occupies an unusual position in nutrition: it is at once a cultural tradition, inscribed by UNESCO in 2010 as part of the Intangible Cultural Heritage of Humanity, and a research construct, operationalized through scoring systems that rate adherence to a pattern rich in vegetables, legumes, fruit, whole grains, nuts and olive oil, moderate in fish and dairy, and low in red and processed meat. Its scientific career began with Ancel Keys, whose observations of low coronary mortality in Crete and southern Italy in the 1950s led to the Seven Countries Study and, with Margaret Keys, to popular books that gave the pattern its name. Keys's broader claims about dietary fat have since been fiercely contested, but the association between Mediterranean-style eating and cardiovascular health has been reproduced in numerous cohorts.</p>
<p>Cohort data, however consistent, leave causation unresolved: adherents may also exercise more, smoke less or enjoy greater social support. PREDIMED was designed to address precisely this weakness. Beginning in 2003, Spanish investigators enrolled 7,447 adults at high cardiovascular risk and allocated them to one of three arms — a Mediterranean diet supplemented with extra-virgin olive oil, one supplemented with mixed nuts, or a control diet with advice to reduce fat. The 2013 report, which recorded a hazard reduction of roughly 30% for a composite of myocardial infarction, stroke and cardiovascular death, became one of the most cited nutrition trials ever published.</p>
<p>Its retraction in June 2018 followed an analysis by the anaesthetist John Carlisle, who had screened thousands of trials for baseline distributions improbable under genuine randomization. PREDIMED was among those flagged. The investigators' audit revealed that some participants' partners had been enrolled into the same arm without separate randomization and that, at one of the eleven sites, allocation had been made by clinic rather than by individual. Reanalyses that excluded or accounted for these participants yielded estimates almost identical to the original. Nonetheless, because a portion of the cohort could no longer be treated as randomized, the revised article — published simultaneously — reframed some findings in more guarded, associational terms.</p>
<p>Interpretations diverged predictably. Advocates stressed the robustness of the effect; sceptics argued that the irregularities, along with the trial's early termination and the soft nature of the control intervention, warranted greater humility about effect sizes. Both positions contain truth. The cumulative evidence for a Mediterranean pattern remains among the strongest in nutritional epidemiology, yet the precise magnitude of its benefit, and the contribution of any single component such as olive oil, is less certain than headlines implied. For practitioners advising clients, the episode suggests a disciplined middle path: recommend patterns supported by converging lines of evidence, communicate uncertainty honestly, and treat the self-correction of science not as a scandal but as one of its defining strengths.</p>`,
      vocab: [["to inscribe", "inscrever"], ["construct", "construto"], ["to operationalize", "operacionalizar"], ["adherence", "adesão"], ["processed meat", "carne processada"], ["mortality", "mortalidade"], ["fiercely", "ferozmente"], ["adherent", "adepto"], ["hazard reduction", "redução de risco"], ["composite", "composto (desfecho)"], ["myocardial infarction", "infarto do miocárdio"], ["stroke", "AVC"], ["to screen", "triar, examinar"], ["improbable", "improvável"], ["audit", "auditoria"], ["to reframe", "reformular"], ["guarded", "cauteloso, reservado"], ["early termination", "interrupção precoce"], ["to warrant", "justificar"], ["humility", "humildade"], ["magnitude", "magnitude"], ["epidemiology", "epidemiologia"]],
      task: {
        pt: `<p>Escreva um ensaio curto, de 250 a 300 palavras, em inglês. Pergunta: como um profissional de saúde (nutricionista, personal trainer) deveria comunicar a incerteza científica aos clientes sem perder a confiança deles? Use o caso PREDIMED.</p><p>Considere o risco de soar inseguro demais e o risco de prometer demais, discuta ao menos um contra-argumento e conclua com orientações práticas. Use registro formal.</p>`,
        en: `<p>Write a short essay of 250 to 300 words in English. Question: how should a health professional (nutritionist, personal trainer) communicate scientific uncertainty to clients without losing their trust? Use the PREDIMED case.</p><p>Consider the risk of sounding too unsure and the risk of overpromising, address at least one counterargument and end with practical guidelines. Use a formal register.</p>` },
      about: "on how health professionals should communicate scientific uncertainty to clients",
      ex: [
        [
          ["The author says the Mediterranean diet is both ___.", ["a cultural tradition and a research construct", "a medicine and a sport", "a recipe book and a law"], "Tradição cultural e construto de pesquisa.", "A tradition and a research construct."],
          ["Regarding Keys's broader claims about dietary fat, the text says they ___.", ["have been fiercely contested", "are universally accepted", "were never published"], "Foram fortemente contestadas.", "Have been fiercely contested."],
          ["Carlisle's analysis looked for ___.", ["baseline distributions unlikely under real randomization", "plagiarism", "wrong recipes"], "Distribuições iniciais improváveis.", "Improbable baseline distributions."],
          ["The revised article reframed some findings as ___.", ["more guarded and associational", "stronger than before", "completely false"], "Mais cautelosos e associativos.", "More guarded and associational."],
          ["Sceptics mentioned, besides the irregularities, ___.", ["early termination and a soft control intervention", "the cost of olive oil", "the participants' ages only"], "Interrupção precoce e controle fraco.", "Early termination, soft control."],
          ["The author recommends that practitioners ___.", ["communicate uncertainty honestly", "avoid recommending any diet", "trust headlines"], "Comunicar a incerteza com honestidade.", "Communicate uncertainty honestly."]
        ],
        { lines: [
            "It is [[1]] once a cultural tradition and a research construct.",
            "Cohort data, [[2]] consistent, leave causation unresolved.",
            "PREDIMED was designed to address precisely [[3]] weakness.",
            "Allocation had been made by clinic rather [[4]] by individual.",
            "Reanalyses yielded estimates almost identical [[5]] the original.",
            "[[6]] a portion of the cohort could no longer be treated as randomized, findings were reframed.",
            "The irregularities warranted greater humility [[7]] effect sizes.",
            "Treat self-correction not as a scandal [[8]] as a strength."
          ],
          answers: { 1: "at", 2: "however", 3: ["this", "that"], 4: "than", 5: "to", 6: ["Because", "Since", "As"], 7: "about", 8: "but" },
          why: {
            1: ["At once — ao mesmo tempo.", "At once."],
            2: ["However + adjetivo — por mais que.", "However + adjective."],
            3: ["This/that weakness — essa fraqueza.", "This/that weakness."],
            4: ["Rather than.", "Rather than."],
            5: ["Identical to.", "Identical to."],
            6: ["Because/Since — porque.", "Because/Since."],
            7: ["Humility about.", "Humility about."],
            8: ["Not as X but as Y.", "Not as X but as Y."]
          } },
        { lines: [
            "Scoring systems rate [[1]] to the pattern.",
            "Keys's claims have been [[2]] contested.",
            "The baseline distributions were [[3]] under genuine randomization.",
            "Some findings were reframed in more [[4]] terms.",
            "The irregularities [[5]] greater humility.",
            "The [[6]] of the benefit is less certain."
          ],
          hint: { 1: "ADHERE", 2: "FIERCE", 3: "PROBABLE", 4: "GUARD", 5: "WARRANTY", 6: "MAGNIFY" },
          answers: { 1: "adherence", 2: "fiercely", 3: "improbable", 4: "guarded", 5: "warranted", 6: "magnitude" },
          why: {
            1: ["Substantivo de adhere — adherence.", "Noun from adhere — adherence."],
            2: ["Advérbio de fierce — fiercely.", "Adverb — fiercely."],
            3: ["Im- + probable — improbable.", "Im- + probable — improbable."],
            4: ["Adjetivo -ed: guarded (cauteloso).", "-ed adjective: guarded."],
            5: ["Verbo warrant, passado — warranted.", "Verb warrant, past — warranted."],
            6: ["Substantivo relacionado — magnitude.", "Related noun — magnitude."]
          } },
        { lines: [
            ["However consistent cohort data are, they do not resolve causation.", "UNRESOLVED", "Cohort data, however consistent, [[1]]."],
            ["Allocation was made by clinic instead of by individual.", "RATHER", "Allocation was made [[2]] by individual."],
            ["The reanalyses produced estimates almost the same as the original.", "IDENTICAL", "The reanalyses yielded estimates [[3]] the original."],
            ["The irregularities justified more humility about effect sizes.", "WARRANTED", "The irregularities [[4]] about effect sizes."],
            ["Self-correction should be seen as a strength, not a scandal.", "BUT", "Self-correction should be seen not as a scandal [[5]]."]
          ],
          answers: {
            1: ["leave causation unresolved"],
            2: ["by clinic rather than"],
            3: ["almost identical to"],
            4: ["warranted greater humility", "warranted more humility"],
            5: ["but as a strength"]
          },
          why: {
            1: ["Leave causation unresolved.", "Leave causation unresolved."],
            2: ["By X rather than by Y.", "By X rather than by Y."],
            3: ["Almost identical to.", "Almost identical to."],
            4: ["Warrant greater humility.", "Warrant greater humility."],
            5: ["Not as X but as Y.", "Not as X but as Y."]
          } }
      ]
    }
  }
};
