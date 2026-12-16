export default {
  set: "mei-brazil", area: "empreendedorismo", icon: "🧾", order: 281, year: 2008,
  title: "Going Formal: Brazil's MEI",
  sub: { pt: "O Microempreendedor Individual e a formalização dos pequenos negócios", en: "The Individual Microentrepreneur and the formalization of small businesses" },
  sum: { pt: "Criado em 2008, o MEI permite que pequenos empreendedores tenham CNPJ, emitam nota fiscal e contribuam para a Previdência pagando um valor fixo por mês. Hoje são milhões de MEIs no Brasil, e o limite de faturamento de R$ 81 mil, sem reajuste desde 2018, está em discussão. O texto explica como o regime funciona, por que ele foi um sucesso e quais são as suas limitações.", en: "Created in 2008, the MEI lets small entrepreneurs get a company registration number (CNPJ), issue invoices and contribute to social security by paying a fixed monthly amount. Today there are millions of MEIs in Brazil, and the annual revenue limit of R$81,000, unchanged since 2018, is under discussion. The text explains how the system works, why it succeeded and what its limitations are." },
  tags: ["entrepreneurship", "empreendedorismo", "MEI", "microempreendedor individual", "small business", "pequenos negócios", "formalization", "formalização", "CNPJ", "Simples Nacional", "taxes", "impostos", "Brazil"],
  pro: "entrepreneur",
  about: "about Brazil's MEI (Individual Microentrepreneur) system",
  vocabCheck: "Check my business vocabulary: tell me if any term would sound wrong or unusual to an English-speaking entrepreneur or accountant, and suggest the standard term.",
  styleCheck: "Comment on register and style: point out phrases that sound unnatural, too informal or translated from Portuguese, and suggest how a business publication would phrase them.",
  credit: { pt: "Texto escrito pelo Claude (IA) para o Four Words, a partir das fontes abaixo. Valores e regras de 2026; confira o Portal do Empreendedor para atualizações.", en: "Text written by Claude (AI) for Four Words, based on the sources below. Figures and rules as of 2026; check the government's Portal do Empreendedor for updates." },
  sources: [
    ["Governo Federal (MEMP) — Teto do MEI", "https://www.gov.br/memp/pt-br/teto-do-mei"],
    ["Loggi — Limite de faturamento do MEI em 2026 (PLP 186/26)", "https://loggi.com/conteudos/empreendedorismo/limite-faturamento-mei"],
    ["O Povo — Contribuição mensal do MEI sobe para R$ 81,05 em 2026", "https://www.opovo.com.br/noticias/economia/2026/01/02/contribuicao-mensal-do-mei-sobe-para-rs-8105-em-2026.html"],
    ["SBT News (Agência Brasil) — MEI: o cuidado para o sucesso não virar dívida com a Receita", "https://sbtnews.sbt.com.br/noticia/economia/mei-o-cuidado-para-o-sucesso-nao-virar-divida-com-a-receita"],
  ],
  levels: {
    A2: {
      text: `
<h2>From informal to formal</h2>
<p>In Brazil, millions of people work for themselves. They are hairdressers, cooks, electricians, designers and small shop owners. For many years, most of them worked informally: they had no company registration, they could not give official receipts, and they did not pay into the social security system.</p>
<p>In 2008, a new law created the MEI, or Individual Microentrepreneur. It is a simple way to open a small company. You register online for free, and you receive a CNPJ, the company registration number. Then you pay a small fixed amount every month — in 2026, about 81 reais, plus one or five reais depending on the activity. With this payment, you are part of the social security system, so you can get a pension when you are older and help when you are sick.</p>
<p>There are rules. An MEI can earn up to 81,000 reais per year, and can have only one employee. If the business grows, it must change to another type of company.</p>
<p>The MEI was very popular. Today, more than eleven million people are MEIs. But the limit of 81,000 reais has not changed since 2018, and the government has proposed a higher limit.</p>`,
      vocab: [["to work for yourself", "trabalhar por conta própria"], ["hairdresser", "cabeleireiro"], ["shop owner", "dono de loja"], ["informally", "informalmente"], ["company registration", "registro de empresa"], ["official receipt", "nota fiscal, recibo oficial"], ["social security", "previdência social"], ["to register", "registrar-se, cadastrar-se"], ["fixed amount", "valor fixo"], ["pension", "aposentadoria"], ["to earn", "ganhar, faturar"], ["employee", "funcionário"], ["to grow", "crescer"], ["limit", "limite"]],
      task: {
        pt: `<p>Escreva de 3 a 5 frases em inglês sobre o texto. Responda: o que é o MEI? Quais são as vantagens? Você conhece alguém que é MEI? O que essa pessoa faz?</p><p>Use <i>can</i> e <i>must</i> para falar das regras.</p>`,
        en: `<p>Write 3 to 5 sentences in English about the text. Answer: what is the MEI? What are the advantages? Do you know someone who is an MEI? What does this person do?</p><p>Use <i>can</i> and <i>must</i> to talk about the rules.</p>` },
      ex: [
        [
          ["Before the MEI, many small workers had no ___.", ["company registration", "customers", "work"], "Não tinham registro de empresa.", "They had no company registration."],
          ["The MEI was created in ___.", ["2008", "2018", "2026"], "A lei é de 2008.", "The law is from 2008."],
          ["To register as an MEI, you pay ___.", ["nothing", "81,000 reais", "a big fee"], "O cadastro é gratuito.", "Registration is free."],
          ["An MEI can have only ___ employee.", ["one", "five", "ten"], "Apenas um funcionário.", "Only one employee."],
          ["The limit of 81,000 reais has not changed since ___.", ["2018", "2008", "2026"], "Desde 2018.", "Since 2018."]
        ],
        [
          ["A person who works in a company for a salary is an ___.", ["employee", "owner", "entrepreneur"], "Employee — funcionário.", "Employee."],
          ["Money you receive when you stop working because of age is a ___.", ["pension", "receipt", "limit"], "Pension — aposentadoria.", "Pension."],
          ["To put your name in an official list is to ___.", ["register", "earn", "grow"], "Register — cadastrar-se.", "Register."],
          ["An amount that does not change is a ___ amount.", ["fixed", "small", "free"], "Fixed amount — valor fixo.", "Fixed amount."],
          ["A person who cuts hair is a ___.", ["hairdresser", "cook", "designer"], "Hairdresser — cabeleireiro.", "Hairdresser."]
        ],
        { lines: [
            "Many small workers in Brazil used to work [[1]]. The MEI made it easy to open a small [[2]].",
            "An MEI receives a CNPJ and pays a small fixed [[3]] every month. With it, the MEI can get a [[4]] in the future.",
            "An MEI can [[5]] up to 81,000 reais per year and can have one [[6]]."
          ],
          bank: ["informally", "company", "amount", "pension", "earn", "employee", "formally", "house", "spend"],
          answers: { 1: "informally", 2: "company", 3: "amount", 4: "pension", 5: "earn", 6: "employee" },
          why: {
            1: ["Informally — informalmente.", "Informally."],
            2: ["Company — empresa.", "Company."],
            3: ["Fixed amount — valor fixo.", "Fixed amount."],
            4: ["Pension — aposentadoria.", "Pension."],
            5: ["Earn — ganhar, faturar.", "Earn."],
            6: ["Employee — funcionário.", "Employee."]
          } },
        { id: "have-to", title: "Rules: have to, don't have to, can",
          ipt: "Escolha a forma certa. Have to = obrigação; don't have to = não é obrigatório; can = permissão.",
          ien: "Choose the correct form. Have to = obligation; don't have to = not necessary; can = permission.",
          lines: [
            "An MEI [[1]] pay a fixed amount every month.",
            "You [[2]] pay to register. It is free.",
            "An MEI [[3]] have one employee.",
            "If the business earns more than the limit, it [[4]] change to another type of company.",
            "MEIs [[5]] hire an accountant for the basic tasks, but it can help."
          ],
          opts: { 1: ["has to", "have to", "don't have to"], 2: ["don't have to", "have to", "has to"], 3: ["can", "has to", "can't"], 4: ["has to", "doesn't have to", "have"], 5: ["don't have to", "has to", "can't to"] },
          answers: { 1: "has to", 2: "don't have to", 3: "can", 4: "has to", 5: "don't have to" },
          why: {
            1: ["Obrigação, sujeito singular — has to.", "Obligation, singular subject — has to."],
            2: ["Não é obrigatório — don't have to.", "Not necessary — don't have to."],
            3: ["Permissão — can.", "Permission — can."],
            4: ["Obrigação — has to.", "Obligation — has to."],
            5: ["Não é obrigatório — don't have to.", "Not necessary — don't have to."]
          } }
      ]
    },
    B1: {
      text: `
<h2>The MEI: how Brazil brought millions into the formal economy</h2>
<p>For decades, a large part of Brazil's workforce was informal. Street vendors, manicurists, mechanics, freelance designers and many others earned a living without any legal registration. This had serious consequences. Without a company number, they could not issue invoices, which made it hard to sell to other companies or to the government. They had difficulty getting bank loans, and, because they did not contribute to social security, they had no right to a pension, sick pay or maternity benefits.</p>
<p>To change this, Congress created the Individual Microentrepreneur, or MEI, through a complementary law in 2008, and the system started in July 2009. The idea was to make formalization extremely simple and cheap. Registration is done online and costs nothing. The entrepreneur receives a CNPJ immediately and pays a single monthly bill, called the DAS. In 2026, it is 81.05 reais — 5% of the minimum wage — plus one real for commerce and industry or five reais for services. This payment covers social security and local taxes, and there is no income tax on the company's sales up to the limit.</p>
<p>The rules are strict, however. An MEI may earn up to 81,000 reais a year, may have only one employee and must work in an activity on the official list. If revenue exceeds the limit by up to 20%, the MEI pays extra and must change category the following year; if it exceeds it by more, the consequences are more serious.</p>
<p>The program has been a success in numbers: Brazil has more than eleven million active MEIs. Critics point out problems, though. Some companies use the MEI to hire people as "entrepreneurs" instead of employees, avoiding labor rights. And the revenue limit has not been adjusted for inflation since 2018. In 2026, the federal government sent Congress a proposal to raise it to 110,000 reais in 2027 and 140,000 in 2028.</p>`,
      vocab: [["workforce", "força de trabalho"], ["street vendor", "vendedor ambulante"], ["freelance", "autônomo, freelancer"], ["to earn a living", "ganhar a vida"], ["to issue an invoice", "emitir nota fiscal"], ["bank loan", "empréstimo bancário"], ["sick pay", "auxílio-doença"], ["maternity benefits", "salário-maternidade"], ["complementary law", "lei complementar"], ["monthly bill", "boleto mensal"], ["minimum wage", "salário mínimo"], ["income tax", "imposto de renda"], ["revenue", "receita, faturamento"], ["to exceed", "ultrapassar"], ["labor rights", "direitos trabalhistas"], ["to adjust for inflation", "corrigir pela inflação"]],
      task: {
        pt: `<p>Escreva um parágrafo de 80 a 120 palavras em inglês. Explique, com as suas palavras, como o MEI funciona e quais problemas ele resolveu. Termine com a sua opinião: o limite de faturamento deveria ser maior? Por quê?</p><p>Dica: use conectores como <i>because, so, however, as a result</i>.</p>`,
        en: `<p>Write a paragraph of 80 to 120 words in English. Explain, in your own words, how the MEI works and what problems it solved. End with your opinion: should the revenue limit be higher? Why?</p><p>Tip: use linking words such as <i>because, so, however, as a result</i>.</p>` },
      ex: [
        [
          ["Without a company number, informal workers could not ___.", ["issue invoices", "work", "have customers"], "Não podiam emitir nota fiscal.", "They could not issue invoices."],
          ["The MEI system started in ___.", ["July 2009", "January 2008", "2018"], "A lei é de 2008; o sistema começou em julho de 2009.", "The law is from 2008; the system started in July 2009."],
          ["The monthly DAS in 2026 is based on ___.", ["5% of the minimum wage", "10% of revenue", "the company's profit"], "5% do salário mínimo, mais ICMS/ISS fixo.", "5% of the minimum wage, plus a fixed ICMS/ISS amount."],
          ["If revenue exceeds the limit by up to 20%, the MEI ___.", ["pays extra and changes category the next year", "goes to prison", "loses its CNPJ immediately"], "Paga a diferença e muda de categoria no ano seguinte.", "It pays extra and changes category the following year."],
          ["The government's proposal would raise the limit to ___ in 2028.", ["140,000 reais", "110,000 reais", "81,000 reais"], "R$ 110 mil em 2027 e R$ 140 mil em 2028.", "R$110,000 in 2027 and R$140,000 in 2028."]
        ],
        { title: "Business Vocabulary in Context",
          lines: [
            "Informal workers had difficulty getting bank [[1]].",
            "With a CNPJ, an MEI can [[2]] invoices.",
            "The DAS covers social [[3]] and local taxes.",
            "An MEI's annual [[4]] must not be more than 81,000 reais.",
            "Some companies use the MEI to avoid workers' labor [[5]].",
            "The limit has not been adjusted for [[6]] since 2018."
          ],
          bank: ["loans", "issue", "security", "revenue", "rights", "inflation", "salaries", "print", "profit"],
          answers: { 1: "loans", 2: "issue", 3: "security", 4: "revenue", 5: "rights", 6: "inflation" },
          why: {
            1: ["Bank loans — empréstimos bancários.", "Bank loans."],
            2: ["Issue invoices — emitir notas fiscais.", "Issue invoices."],
            3: ["Social security — previdência social.", "Social security."],
            4: ["Revenue — faturamento.", "Revenue."],
            5: ["Labor rights — direitos trabalhistas.", "Labor rights."],
            6: ["Adjust for inflation — corrigir pela inflação.", "Adjust for inflation."]
          } },
        { lines: [
            "A large part of the workforce worked [[1]].",
            "The MEI made [[2]] simple and cheap.",
            "Registration is free and happens [[3]].",
            "Informal workers had no right to [[4]] benefits.",
            "The rules for the MEI are very [[5]].",
            "Critics say some companies use the MEI [[6]]."
          ],
          hint: { 1: "FORMAL", 2: "FORMAL", 3: "IMMEDIATE", 4: "MATERNAL", 5: "STRICTLY", 6: "FAIR" },
          answers: { 1: "informally", 2: ["formalization", "formalisation"], 3: "immediately", 4: "maternity", 5: "strict", 6: "unfairly" },
          why: {
            1: ["In- + formal + -ly — informally.", "In- + formal + -ly — informally."],
            2: ["Substantivo de formal — formalization.", "Noun from formal — formalization."],
            3: ["Advérbio de immediate — immediately.", "Adverb from immediate — immediately."],
            4: ["Maternity benefits — salário-maternidade.", "Maternity benefits."],
            5: ["Adjetivo de strictly — strict.", "Adjective from strictly — strict."],
            6: ["Un- + fair + -ly — unfairly.", "Un- + fair + -ly — unfairly."]
          } },
        [
          ["Being able to issue invoices matters because ___.", ["it allows MEIs to sell to companies and the government", "it makes taxes higher", "it is required to open a bank account"], "Permite vender a empresas e ao governo.", "It allows them to sell to companies and the government."],
          ["The low monthly payment suggests that the government's main goal was ___.", ["to bring people into the formal system", "to raise a lot of tax money", "to reduce the number of companies"], "Formalizar, não arrecadar muito.", "To formalize, not to collect much tax."],
          ["Hiring workers as MEIs instead of employees is criticized because ___.", ["the workers lose labor rights", "it is too expensive", "MEIs cannot work for companies"], "Os trabalhadores perdem direitos.", "Workers lose labor rights."],
          ["The fact that the limit has not changed since 2018 means that ___.", ["inflation has made it lower in real terms", "MEIs earn more each year", "the limit is now too high"], "Em termos reais, o limite caiu.", "In real terms, the limit has fallen."]
        ]
      ]
    },
    B2: {
      text: `
<h2>The MEI: simplicity as public policy</h2>
<p>Informality has long been one of the defining features of the Brazilian labor market. Millions of self-employed workers — from street vendors and hairdressers to software freelancers — have historically operated outside the legal and tax system, not necessarily out of a desire to evade taxes but because formalization was costly, bureaucratic and offered little in return. The consequences were significant on both sides: workers lacked access to credit, public procurement and social security, while the state lost revenue and statistical visibility.</p>
<p>The Individual Microentrepreneur (MEI) regime, created by a complementary law in 2008 and in operation since July 2009, tackled the problem by stripping formalization down to its essentials. Registration takes place online at no cost and generates a CNPJ on the spot. Instead of the complex calculations faced by larger firms, the MEI pays a single fixed monthly contribution, the DAS, which in 2026 amounts to 5% of the minimum wage — R$81.05 — plus a token amount for state or municipal tax. In exchange, the entrepreneur gains a social security record, entitling them to retirement, sickness and maternity benefits, along with the ability to issue invoices and open a business bank account.</p>
<p>The trade-off is a set of strict eligibility criteria. Annual gross revenue may not exceed R$81,000, the business may employ at most one person, and the activity must appear on an official list. Exceeding the ceiling by up to 20% triggers a supplementary payment and a mandatory move to the Simples Nacional regime the following year; a larger overshoot can lead to retroactive reclassification, with considerably higher taxes.</p>
<p>By the standards of public policy, the uptake has been remarkable, with more than eleven million active registrations. Nonetheless, the regime has attracted criticism. Labor specialists point to "pejotização", the practice of disguising employment relationships as contracts with MEIs to avoid payroll costs and labor protections. Economists, meanwhile, note that because the R$81,000 ceiling has been frozen since 2018, inflation has steadily eroded it, pushing growing businesses out of the regime or encouraging them to underreport revenue. A bill submitted by the federal government in 2026 would raise the limit to R$110,000 in 2027 and R$140,000 in 2028.</p>`,
      vocab: [["informality", "informalidade"], ["self-employed", "autônomo"], ["to evade taxes", "sonegar impostos"], ["public procurement", "compras públicas, licitações"], ["statistical visibility", "visibilidade estatística"], ["to strip down", "reduzir ao essencial"], ["on the spot", "na hora"], ["token amount", "valor simbólico"], ["entitling them to", "dando-lhes direito a"], ["eligibility criteria", "critérios de elegibilidade"], ["gross revenue", "receita bruta"], ["ceiling", "teto"], ["supplementary payment", "pagamento complementar"], ["overshoot", "excesso"], ["retroactive reclassification", "desenquadramento retroativo"], ["uptake", "adesão"], ["to disguise", "disfarçar"], ["payroll costs", "custos de folha de pagamento"], ["frozen", "congelado"], ["to underreport", "declarar a menos"]],
      task: {
        pt: `<p>Escreva de 150 a 200 palavras em inglês, em dois parágrafos.</p><ol><li>Apresente as vantagens do MEI para o empreendedor e para o Estado.</li><li>Dê a sua opinião sobre a \"pejotização\": como evitar que o MEI seja usado para esconder vínculos de emprego sem prejudicar quem realmente empreende?</li></ol>`,
        en: `<p>Write 150 to 200 words in English, in two paragraphs.</p><ol><li>Present the advantages of the MEI for the entrepreneur and for the state.</li><li>Give your opinion on "pejotização": how can the MEI be prevented from being used to disguise employment without harming genuine entrepreneurs?</li></ol>` },
      ex: [
        [
          ["According to the text, many workers stayed informal mainly because ___.", ["formalization was costly and offered little", "they wanted to evade taxes", "it was illegal to register"], "Formalizar era caro e burocrático.", "Formalization was costly and bureaucratic."],
          ["Informality was bad for the state because ___.", ["it lost revenue and statistical information", "it paid too many pensions", "it had too many companies"], "Perdia receita e visibilidade estatística.", "It lost revenue and statistical visibility."],
          ["The phrase \"stripping formalization down to its essentials\" means ___.", ["making it as simple as possible", "removing all rules", "increasing the requirements"], "Simplificar ao máximo.", "Making it as simple as possible."],
          ["A large overshoot of the ceiling can result in ___.", ["retroactive reclassification and higher taxes", "a small fine only", "a higher limit"], "Desenquadramento retroativo.", "Retroactive reclassification."],
          ["Economists criticize the frozen ceiling because ___.", ["inflation has reduced its real value", "it is too generous", "it was raised too often"], "A inflação corroeu o teto.", "Inflation has eroded it."]
        ],
        { lines: [
            "Workers operated outside the system, not necessarily [[1]] of a desire to evade taxes.",
            "The consequences were significant [[2]] both sides.",
            "Registration takes place online [[3]] no cost.",
            "[[4]] of complex calculations, the MEI pays a single fixed contribution.",
            "Annual gross revenue may not exceed R$81,000, and the business may employ [[5]] most one person.",
            "Exceeding the ceiling triggers a mandatory move to the Simples Nacional regime the [[6]] year.",
            "The ceiling has been frozen [[7]] 2018.",
            "Inflation has eroded it, pushing growing businesses [[8]] of the regime."
          ],
          answers: { 1: "out", 2: "on", 3: "at", 4: "Instead", 5: "at", 6: "following", 7: "since", 8: "out" },
          why: {
            1: ["Out of a desire — por desejo de.", "Out of a desire — because of a wish."],
            2: ["On both sides — dos dois lados.", "On both sides."],
            3: ["At no cost — sem custo.", "At no cost."],
            4: ["Instead of — em vez de.", "Instead of."],
            5: ["At most — no máximo.", "At most."],
            6: ["The following year — o ano seguinte.", "The following year."],
            7: ["Since + ano.", "Since + year."],
            8: ["Push out of — expulsar de.", "Push out of."]
          } },
        { lines: [
            "Formalization used to be very [[1]].",
            "MEIs gain access to public [[2]].",
            "The MEI has strict [[3]] criteria.",
            "Exceeding the limit has serious [[4]].",
            "The [[5]] of the program has been remarkable.",
            "Some businesses [[6]] their revenue to stay in the regime."
          ],
          hint: { 1: "BUREAUCRACY", 2: "PROCURE", 3: "ELIGIBLE", 4: "CONSEQUENT", 5: "TAKE", 6: "REPORT" },
          answers: { 1: "bureaucratic", 2: "procurement", 3: "eligibility", 4: "consequences", 5: "uptake", 6: "underreport" },
          why: {
            1: ["Adjetivo de bureaucracy — bureaucratic.", "Adjective from bureaucracy — bureaucratic."],
            2: ["Substantivo de procure — procurement.", "Noun from procure — procurement."],
            3: ["Substantivo de eligible — eligibility.", "Noun from eligible — eligibility."],
            4: ["Substantivo plural — consequences.", "Plural noun — consequences."],
            5: ["Up- + take — uptake (adesão).", "Up- + take — uptake."],
            6: ["Under- + report — underreport.", "Under- + report — underreport."]
          } },
        { lines: [
            ["Formalization was costly, so many workers stayed informal.", "BECAUSE", "Many workers stayed informal [[1]] costly."],
            ["The CNPJ is generated immediately.", "SPOT", "The CNPJ is generated [[2]]."],
            ["The business can employ no more than one person.", "MOST", "The business can employ [[3]] person."],
            ["Some companies pretend that employment relationships are contracts with MEIs.", "DISGUISE", "Some companies [[4]] as contracts with MEIs."],
            ["The ceiling has not been changed since 2018.", "FROZEN", "The ceiling [[5]] 2018."]
          ],
          answers: {
            1: ["because formalization was", "because it was"],
            2: ["on the spot"],
            3: ["at most one"],
            4: ["disguise employment relationships", "disguise employment"],
            5: ["has been frozen since"]
          },
          why: {
            1: ["Because + oração.", "Because + clause."],
            2: ["On the spot — na hora.", "On the spot — immediately."],
            3: ["At most — no máximo.", "At most."],
            4: ["Disguise X as Y — disfarçar X de Y.", "Disguise X as Y."],
            5: ["Passiva no present perfect — has been frozen.", "Present perfect passive — has been frozen."]
          } }
      ]
    },
    C1: {
      text: `
<h2>Formalization by design: what the MEI reveals about policy and informality</h2>
<p>Few Brazilian public policies have achieved the reach of the Individual Microentrepreneur regime. Since its launch in 2009, it has drawn more than eleven million people into the formal economy, a scale that would be the envy of most programmes aimed at small business. Its success rests on an insight that is simple to state and surprisingly rare in practice: that informality is often less a moral failing than a rational response to the cost and complexity of compliance.</p>
<p>The MEI's design reflects this diagnosis. Rather than enforcing the full machinery of corporate taxation, it offers a radically simplified bargain. Registration is free, online and immediate; obligations are reduced to a single fixed monthly payment — in 2026, 5% of the minimum wage plus a nominal amount for ICMS or ISS — and an annual revenue declaration. In return, the microentrepreneur gains legal existence, the ability to invoice clients and participate in public tenders, and coverage under the social security system. For many, the latter is the decisive benefit: a contributory record that converts precarious self-employment into a path towards a pension.</p>
<p>The regime's architecture, however, contains tensions that have grown more visible with time. The first is a threshold problem. By capping annual revenue at R$81,000 and employees at one, the MEI creates a sharp discontinuity: a business that crosses the line faces a jump in tax and administrative burden, which can discourage growth or encourage revenue to be kept off the books. Because the ceiling has been frozen since 2018, inflation has quietly tightened it each year, turning a generous allowance into a constraint. The government's 2026 proposal to raise it to R$110,000 in 2027 and R$140,000 in 2028 seeks to restore some of the lost room, though any ceiling inevitably reproduces the discontinuity at a higher level.</p>
<p>The second tension is distributive. Because contracting an MEI costs a company far less than hiring an employee, the regime has been widely used to repackage dependent work as entrepreneurship — "pejotização" — depriving workers of paid holidays, severance and other protections while shifting social security costs onto the public system, which collects comparatively little from MEIs relative to the benefits it guarantees. Policymakers thus face a familiar dilemma. Tightening oversight risks reintroducing the complexity the MEI was designed to remove; leaving it untouched risks subsidizing the erosion of formal employment. Whatever the solution, the MEI demonstrates that the design of a legal category can shape economic behaviour as powerfully as the level of taxation itself.</p>`,
      vocab: [["reach", "alcance"], ["to be the envy of", "causar inveja a"], ["moral failing", "falha moral"], ["compliance", "cumprimento de obrigações (compliance)"], ["machinery", "engrenagem, aparato"], ["bargain", "acordo, troca"], ["nominal amount", "valor simbólico"], ["public tender", "licitação"], ["contributory record", "histórico de contribuição"], ["precarious", "precário"], ["threshold", "limiar, faixa-limite"], ["discontinuity", "descontinuidade"], ["off the books", "por fora, sem registro"], ["allowance", "margem, limite permitido"], ["distributive", "distributivo"], ["to repackage", "reembalar, rebatizar"], ["dependent work", "trabalho subordinado"], ["severance", "verbas rescisórias"], ["oversight", "fiscalização"], ["to subsidize", "subsidiar"]],
      task: {
        pt: `<p>Escreva um ensaio curto, de 250 a 300 palavras, em inglês. Pergunta: o MEI deveria ter um teto de faturamento mais alto ou ser substituído por um sistema de transição gradual, sem um \"degrau\" de impostos?</p><p>Use os conceitos do texto (limiar, descontinuidade, pejotização), considere ao menos um contra-argumento e conclua com uma recomendação clara. Use registro formal.</p>`,
        en: `<p>Write a short essay of 250 to 300 words in English. Question: should the MEI have a higher revenue ceiling, or should it be replaced by a gradual transition system without a tax "step"?</p><p>Use the concepts in the text (threshold, discontinuity, pejotização), address at least one counterargument and end with a clear recommendation. Use a formal register.</p>` },
      about: "on whether the MEI should have a higher revenue ceiling or be replaced by a gradual transition system",
      ex: [
        [
          ["The insight behind the MEI is that informality is often ___.", ["a rational response to high compliance costs", "a moral problem", "a result of low education"], "Resposta racional ao custo de cumprir as regras.", "A rational response to compliance costs."],
          ["For many MEIs, the decisive benefit is ___.", ["access to social security", "lower prices", "free bank accounts"], "A cobertura previdenciária.", "Social security coverage."],
          ["The \"threshold problem\" refers to ___.", ["the sudden jump in burden when a business crosses the limit", "the cost of registration", "the number of activities allowed"], "O salto de carga ao ultrapassar o limite.", "The jump in burden when crossing the limit."],
          ["According to the author, raising the ceiling ___.", ["would recreate the discontinuity at a higher level", "would solve the problem completely", "would increase pejotização"], "O degrau reaparece num nível mais alto.", "The discontinuity reappears at a higher level."],
          ["Pejotização shifts social security costs onto ___.", ["the public system", "the workers' families", "the MEIs' clients"], "Para o sistema público.", "Onto the public system."],
          ["The final sentence suggests that legal categories ___.", ["can influence behaviour as much as tax rates", "are less important than taxes", "should be abolished"], "Moldam o comportamento tanto quanto a tributação.", "They shape behaviour as much as taxation."]
        ],
        { lines: [
            "Its success rests [[1]] an insight that is simple to state.",
            "Informality is often less a moral failing [[2]] a rational response.",
            "[[3]] than enforcing the full machinery of corporate taxation, it offers a simplified bargain.",
            "For many, the [[4]] is the decisive benefit.",
            "A business that crosses the line faces a jump in tax and administrative burden, [[5]] can discourage growth.",
            "Inflation has quietly tightened the ceiling each year, turning a generous allowance [[6]] a constraint.",
            "Workers are deprived [[7]] paid holidays and severance.",
            "Leaving it untouched risks subsidizing the erosion [[8]] formal employment."
          ],
          answers: { 1: "on", 2: "than", 3: "Rather", 4: "latter", 5: "which", 6: "into", 7: "of", 8: "of" },
          why: {
            1: ["Rest on — apoiar-se em.", "Rest on."],
            2: ["Less X than Y.", "Less X than Y."],
            3: ["Rather than.", "Rather than."],
            4: ["The latter — este último.", "The latter — the second one mentioned."],
            5: ["Which referindo-se à oração anterior.", "Which referring to the previous clause."],
            6: ["Turn X into Y.", "Turn X into Y."],
            7: ["Deprive of — privar de.", "Deprive of."],
            8: ["The erosion of.", "The erosion of."]
          } },
        { lines: [
            "The regime has had an [[1]] reach.",
            "The bargain is [[2]] simplified.",
            "Self-employment is often [[3]].",
            "Crossing the limit can [[4]] growth.",
            "Inflation has [[5]] tightened the ceiling.",
            "Tighter [[6]] could bring back complexity."
          ],
          hint: { 1: "PRECEDENT", 2: "RADICAL", 3: "PRECARIOUSNESS", 4: "COURAGE", 5: "QUIET", 6: "OVERSEE" },
          answers: { 1: "unprecedented", 2: "radically", 3: "precarious", 4: "discourage", 5: "quietly", 6: "oversight" },
          why: {
            1: ["Un- + precedent + -ed — unprecedented.", "Un- + precedent + -ed — unprecedented."],
            2: ["Advérbio de radical — radically.", "Adverb from radical — radically."],
            3: ["Adjetivo de precariousness — precarious.", "Adjective from precariousness — precarious."],
            4: ["Dis- + courage — discourage.", "Dis- + courage — discourage."],
            5: ["Advérbio de quiet — quietly.", "Adverb from quiet — quietly."],
            6: ["Substantivo de oversee — oversight (fiscalização).", "Noun from oversee — oversight."]
          } },
        { lines: [
            ["Most small-business programmes would envy the MEI's scale.", "ENVY", "The MEI's scale would [[1]] most small-business programmes."],
            ["Informality is often a rational response rather than a moral failing.", "LESS", "Informality is often [[2]] than a rational response."],
            ["Crossing the threshold can lead businesses to hide revenue.", "BOOKS", "Crossing the threshold can encourage revenue [[3]]."],
            ["Workers lose paid holidays and severance.", "DEPRIVED", "Workers [[4]] paid holidays and severance."],
            ["Stricter oversight might bring back the complexity the MEI removed.", "RISKS", "Stricter oversight [[5]] the MEI removed."]
          ],
          answers: {
            1: ["be the envy of"],
            2: ["less a moral failing"],
            3: ["to be kept off the books", "to be kept off books"],
            4: ["are deprived of"],
            5: ["risks reintroducing the complexity", "risks bringing back the complexity"]
          },
          why: {
            1: ["Be the envy of — causar inveja a.", "Be the envy of."],
            2: ["Less X than Y.", "Less X than Y."],
            3: ["Keep off the books — manter fora dos registros.", "Keep off the books."],
            4: ["Be deprived of — ser privado de.", "Be deprived of."],
            5: ["Risk + -ing — correr o risco de.", "Risk + -ing."]
          } }
      ]
    }
  }
};
