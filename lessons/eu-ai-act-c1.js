// Gerado por tools/build-readings.mjs a partir de tools/readings/eu-ai-act.mjs. Não edite aqui: edite a fonte.
addLesson({
  id:"eu-ai-act-c1",
  title:"Rules for Machines",
  kind:"reading",
  set:"eu-ai-act",
  setTitle:"Rules for Machines",
  setSub:{
    pt:"A Lei de IA da União Europeia (2024) e a regulação por nível de risco",
    en:"The EU Artificial Intelligence Act (2024) and risk-based regulation"
  },
  setSum:{
    pt:"Em agosto de 2024 entrou em vigor a primeira lei ampla sobre inteligência artificial do mundo: o AI Act da União Europeia. Em vez de tratar toda IA do mesmo jeito, a lei classifica os sistemas por nível de risco, proíbe alguns usos e impõe obrigações pesadas a outros. O texto explica essa lógica, o cronograma de aplicação, já adiado em parte, e o debate entre proteger direitos e não frear a inovação.",
    en:"In August 2024, the world's first broad law on artificial intelligence came into force: the European Union's AI Act. Instead of treating all AI the same way, the law classifies systems by level of risk, bans some uses and imposes heavy obligations on others. The text explains this logic, the timetable for applying the law, already partly postponed, and the debate between protecting rights and not slowing down innovation."
  },
  year:2024,
  area:"advocacia",
  icon:"🤖",
  color:"#efe9f7",
  level:"C1",
  part:1,
  order:664,
  tags:[
    "law",
    "direito",
    "AI Act",
    "artificial intelligence",
    "inteligência artificial",
    "regulation",
    "regulação",
    "European Union",
    "União Europeia",
    "risk",
    "risco",
    "compliance",
    "chatbot",
    "deepfake"
  ],
  explanation:`
    <h2>The AI Act and the limits of anticipatory regulation</h2>
    <p>Regulators confronting a general-purpose technology rarely get to legislate before its effects are understood. The European Union's Artificial Intelligence Act — Regulation (EU) 2024/1689, in force since 1 August 2024 — is an unusually ambitious attempt to do precisely that. Rather than prescribing how AI should be built, it attaches obligations to the contexts in which systems are deployed, on the premise that the same model may be innocuous in a recommendation engine and hazardous in a recruitment tool. The approach borrows heavily from EU product safety law, with its conformity assessments, CE marking and market surveillance, grafted onto a fundamental-rights rationale more familiar from data protection.</p>
    <p>The architecture is tiered. A short list of practices deemed incompatible with Union values — including social scoring, the exploitation of vulnerabilities, untargeted scraping of facial images and, subject to narrow exceptions, real-time remote biometric identification in public spaces for law enforcement — has been prohibited since February 2025. High-risk systems, identified either because they serve as safety components of regulated products or because they fall within the use cases enumerated in Annex III, attract the bulk of the obligations: risk management throughout the life cycle, data governance aimed at mitigating bias, logging, transparency towards deployers, human oversight and standards of accuracy and robustness. Transparency duties attach to chatbots and synthetic media, while the residual category of minimal-risk systems is left essentially untouched. Penalties for prohibited practices reach €35 million or 7% of worldwide turnover.</p>
    <p>The emergence of large generative models in late 2022, midway through the legislative process, exposed the limits of a use-based logic: a foundation model has no single intended purpose. Legislators responded with a bespoke regime for general-purpose AI models, applicable since August 2025, combining documentation and copyright-related duties for all providers with evaluation, incident-reporting and cybersecurity requirements for models presenting "systemic risk," presumed above a threshold of training compute.</p>
    <p>That the high-risk provisions were deferred before taking effect — under the 2026 Digital Omnibus, to December 2027 for Annex III systems and August 2028 for embedded systems — has fueled two competing narratives. One holds that the delay is the sensible correction of an overambitious timetable, given that the harmonized standards on which compliance depends were not ready. The other sees it as evidence that the EU is retreating under competitive pressure, weakening the very "Brussels effect" the Act was expected to produce. Brazil, where the Senate approved its own risk-based AI bill in December 2024, illustrates both the model's appeal and the open question of whether it can be implemented as written.</p>`,
  credit:{
    pt:"Texto escrito pelo Claude (IA) para o Four Words, a partir das fontes abaixo.",
    en:"Text written by Claude (AI) for Four Words, based on the sources below."
  },
  sources:[
    {title:"EUR-Lex — Regulation (EU) 2024/1689 (Artificial Intelligence Act)", url:"https://eur-lex.europa.eu/eli/reg/2024/1689/oj"},
    {
      title:"European Commission — AI Act: regulatory framework for AI",
      url:"https://digital-strategy.ec.europa.eu/en/policies/regulatory-framework-ai"
    },
    {
      title:"European Parliament — Legislative Train: Digital Omnibus on AI",
      url:"https://www.europarl.europa.eu/legislative-train/package-digital-package/file-digital-omnibus-on-ai"
    },
    {
      title:"Gibson Dunn — EU AI Act Omnibus Agreement: Postponed High-Risk Deadlines and Other Key Changes (2026)",
      url:"https://www.gibsondunn.com/eu-ai-act-omnibus-agreement"
    }
  ],
  vocab:`
    <h3>Glossary</h3>
    <table>
      <tr><th>English</th><th>Português</th></tr>
      <tr><td>anticipatory regulation</td><td>regulação antecipatória</td></tr>
      <tr><td>to prescribe</td><td>prescrever, determinar</td></tr>
      <tr><td>to deploy</td><td>implantar, colocar em uso</td></tr>
      <tr><td>innocuous</td><td>inofensivo</td></tr>
      <tr><td>hazardous</td><td>perigoso</td></tr>
      <tr><td>conformity assessment</td><td>avaliação de conformidade</td></tr>
      <tr><td>market surveillance</td><td>fiscalização do mercado</td></tr>
      <tr><td>to graft onto</td><td>enxertar em</td></tr>
      <tr><td>rationale</td><td>fundamento, lógica</td></tr>
      <tr><td>tiered</td><td>em camadas</td></tr>
      <tr><td>to enumerate</td><td>enumerar</td></tr>
      <tr><td>the bulk of</td><td>a maior parte de</td></tr>
      <tr><td>to mitigate bias</td><td>mitigar vieses</td></tr>
      <tr><td>logging</td><td>registro de eventos (logs)</td></tr>
      <tr><td>deployer</td><td>responsável pela implantação (usuário profissional)</td></tr>
      <tr><td>robustness</td><td>robustez</td></tr>
      <tr><td>residual</td><td>residual</td></tr>
      <tr><td>bespoke</td><td>sob medida</td></tr>
      <tr><td>training compute</td><td>capacidade de computação usada no treinamento</td></tr>
      <tr><td>to defer</td><td>adiar</td></tr>
      <tr><td>to retreat</td><td>recuar</td></tr>
    </table>`,
  writing:{
    task:{
      pt:`<h3>Sua vez</h3><p>Escreva um ensaio curto, de 250 a 300 palavras, em inglês. Pergunta: é possível regular uma tecnologia que muda tão rápido quanto a IA, ou leis como o AI Act estarão sempre atrasadas?</p><p>Apresente os dois lados, use exemplos do texto, considere ao menos um contra-argumento e conclua com uma posição clara. Use registro formal.</p>`,
      en:`<h3>Your turn</h3><p>Write a short essay of 250 to 300 words in English. Question: is it possible to regulate a technology that changes as fast as AI, or will laws like the AI Act always be behind?</p><p>Present both sides, use examples from the text, address at least one counterargument and end with a clear position. Use a formal register.</p>`
    },
    prompt:`I am a Brazilian lawyer learning English, at level C1 (CEFR). Below is a short essay I wrote in English on whether a technology that changes as fast as AI can be effectively regulated.

Please:
1. Correct my mistakes, but do not rewrite my text. For each mistake, show what I wrote and the correct version.
2. Explain each mistake briefly, in English.
3. Comment on register and style: point out phrases that sound unnatural, too informal or translated from Portuguese, and suggest how a client briefing from a law firm would phrase them.
4. Tell me my three most frequent types of mistakes.
5. Estimate my CEFR level based on this text.

Do not change my ideas or my opinion, and do not add arguments of your own. My text:

`
  },
  exercises:[
    {
      id:"comprehension", rev:1,
      title:"Close Reading",
      type:"mc",
      reveal:"end",
      instructions:{
        pt:"Escolha a opção certa de acordo com o texto. A correção aparece no final.",
        en:"Choose the correct option according to the text. You will see the answers at the end."
      },
      items:[
        {
          q:"The first paragraph presents the AI Act as unusual because it ___.",
          o:["tries to regulate before the effects are understood","was drafted mainly by the large technology companies","applies only to AI used by governments and police"],
          a:0,
          why:{pt:"Tenta legislar antes de os efeitos serem compreendidos.", en:"It tries to legislate before effects are understood."}
        },
        {
          q:"The example of the recommendation engine and the recruitment tool shows that ___.",
          o:["the same model can carry different risks in different contexts","recruitment tools of every kind are banned under the Act","recommendation engines are treated as high-risk systems"],
          a:0,
          why:{
            pt:"O mesmo modelo pode ser inofensivo ou perigoso, conforme o uso.",
            en:"The same model can be harmless or hazardous depending on use."
          }
        },
        {
          q:"The Act combines product safety law with ___.",
          o:["a fundamental-rights rationale","principles of criminal law","rules taken from tax law"],
          a:0,
          why:{pt:"Enxerta uma lógica de direitos fundamentais.", en:"It grafts on a fundamental-rights rationale."}
        },
        {
          q:"Generative models challenged the Act's logic because ___.",
          o:["they have no single intended purpose","they are banned under the first tier","they are too small to be regulated"],
          a:0,
          why:{pt:"Um modelo de base não tem uma finalidade única.", en:"A foundation model has no single intended purpose."}
        },
        {
          q:"\"Systemic risk\" is presumed when a model ___.",
          o:["exceeds a threshold of training compute","is used by public authorities","is able to produce deepfakes"],
          a:0,
          why:{pt:"Acima de um limite de computação de treinamento.", en:"Above a threshold of training compute."}
        },
        {
          q:"The final paragraph presents the 2026 delay as ___.",
          o:["open to two opposing interpretations","clearly a mistake by the EU","clearly a success for the EU"],
          a:0,
          why:{pt:"Duas narrativas concorrentes.", en:"Two competing narratives."}
        }
      ]
    },
    {
      id:"open-cloze",
      title:"Open Cloze",
      type:"gap",
      layout:"text",
      input:"type",
      instructions:{
        pt:`Leia o texto e pense na palavra que melhor completa cada lacuna. Digite uma só palavra em cada lacuna; não há opções para escolher.
As palavras que faltam costumam ser palavras gramaticais curtas (preposições, artigos, pronomes, verbos auxiliares, conectivos) ou parte de uma expressão fixa. Leia a frase inteira antes de responder: as palavras depois da lacuna muitas vezes decidem a resposta.

Exemplo: The court ruled ___ favor of the company.
Resposta: in`,
        en:`Read the text and think of the word that best fits each gap. Type one word only in each gap; there are no options to choose from.
The missing words are usually short grammar words (prepositions, articles, pronouns, auxiliary verbs, linking words) or part of a fixed expression. Read the whole sentence before you answer: the words after the gap often decide the answer.

Example: The court ruled ___ favor of the company.
Answer: in`
      },
      lines:[
        "Regulators rarely get to legislate before a technology's effects [[1]] understood.",
        "The Act attaches obligations to the contexts [[2]] which systems are deployed.",
        "The approach borrows heavily [[3]] EU product safety law.",
        "Real-time biometric identification is prohibited, subject [[4]] narrow exceptions.",
        "High-risk systems attract the bulk [[5]] the obligations.",
        "Large generative models emerged midway [[6]] the legislative process.",
        "[[7]] the high-risk provisions were deferred has fueled two narratives.",
        "Critics see the delay as evidence that the EU is retreating [[8]] competitive pressure."
      ],
      answers:{
        "1":["are"],
        "2":["in"],
        "3":["from"],
        "4":["to"],
        "5":["of"],
        "6":["through"],
        "7":["That"],
        "8":["under"]
      },
      why:{
        "1":{pt:"Voz passiva no presente — are understood.", en:"Present passive — are understood."},
        "2":{pt:"The contexts in which — os contextos em que.", en:"The contexts in which."},
        "3":{pt:"Borrow from — tomar emprestado de.", en:"Borrow from."},
        "4":{pt:"Subject to — sujeito a.", en:"Subject to."},
        "5":{pt:"The bulk of — a maior parte de.", en:"The bulk of."},
        "6":{pt:"Midway through — no meio de.", en:"Midway through."},
        "7":{pt:"Oração com that como sujeito — o fato de que.", en:"A that-clause as subject — the fact that."},
        "8":{pt:"Under pressure — sob pressão.", en:"Under pressure."}
      }
    },
    {
      id:"word-formation",
      title:"Word Formation",
      type:"gap",
      layout:"text",
      input:"type",
      instructions:{
        pt:`Leia o texto. Ao lado de cada lacuna há uma palavra em maiúsculas. Transforme essa palavra para que ela caiba na lacuna e digite a forma nova.
Pode ser preciso mudar a classe da palavra (substantivo, verbo, adjetivo ou advérbio), acrescentar um prefixo (un-, in-, dis-, mis-), acrescentar um sufixo (-tion, -ment, -ful, -ly) ou passá-la para o plural. Confira se a frase pede um sentido positivo ou negativo. Digite uma só palavra.

Exemplo: Many lawyers thought the new rule was ___. (FAIR)
Resposta: unfair`,
        en:`Read the text. Next to each gap there is a word in capitals. Change that word so that it fits the gap, and type the new form.
You may need to change the word class (noun, verb, adjective or adverb), add a prefix (un-, in-, dis-, mis-), add a suffix (-tion, -ment, -ful, -ly) or make it plural. Check whether the sentence needs a positive or a negative meaning. Type one word only.

Example: Many lawyers thought the new rule was ___. (FAIR)
Answer: unfair`
      },
      lines:[
        "The same model may be [[1]] in one context and dangerous in another.",
        "Certain practices are deemed [[2]] with Union values.",
        "Data governance should help reduce [[3]] in outcomes.",
        "Providers must guarantee the accuracy and [[4]] of their systems.",
        "The timetable was arguably [[5]].",
        "The delay could mean the EU is losing its [[6]] edge."
      ],
      hint:{"1":"HARM", "2":"COMPATIBLE", "3":"BIAS", "4":"ROBUST", "5":"AMBITION", "6":"COMPETE"},
      answers:{
        "1":["harmless"],
        "2":["incompatible"],
        "3":["biases","bias"],
        "4":["robustness"],
        "5":["overambitious"],
        "6":["competitive"]
      },
      why:{
        "1":{pt:"Harm + -less — harmless.", en:"Harm + -less — harmless."},
        "2":{pt:"Prefixo in- — incompatible.", en:"Prefix in- — incompatible."},
        "3":{pt:"Substantivo, no plural — biases.", en:"Noun, plural — biases."},
        "4":{pt:"Substantivo de robust: -NESS — robustness.", en:"Noun from robust: -NESS — robustness."},
        "5":{pt:"Over- + ambitious — overambitious.", en:"Over- + ambitious — overambitious."},
        "6":{pt:"Adjetivo de compete: -ITIVE — competitive.", en:"Adjective from compete: -ITIVE — competitive."}
      }
    },
    {
      id:"transformation",
      title:"Key Word Transformation",
      type:"gap",
      layout:"transform",
      input:"type",
      instructions:{
        pt:`Complete a segunda frase para que ela tenha sentido semelhante ao da primeira, usando a palavra dada em maiúsculas.
Não altere a palavra dada. Digite de três a seis palavras, contando a palavra dada. Formas contraídas contam como duas palavras (don't = do not).

Exemplo: The court did not accept the appeal. (REJECTED)
The appeal ___ the court.
Resposta: was rejected by`,
        en:`Complete the second sentence so that it has a similar meaning to the first sentence, using the word given in capitals.
Do not change the word given. Type between three and six words, including the word given. Contractions count as two words (don't = do not).

Example: The court did not accept the appeal. (REJECTED)
The appeal ___ the court.
Answer: was rejected by`
      },
      lines:[
        {src:"The Act does not say how AI should be built.", key:"PRESCRIBING", text:"The Act refrains [[1]] AI should be built."},
        {src:"Most of the obligations fall on high-risk systems.", key:"BULK", text:"High-risk systems [[2]] the obligations."},
        {src:"A foundation model does not have one single intended purpose.", key:"NO", text:"A foundation model [[3]] intended purpose."},
        {
          src:"Legislators created a regime designed specifically for general-purpose models.",
          key:"BESPOKE",
          text:"Legislators created [[4]] for general-purpose models."
        },
        {src:"The high-risk rules were postponed before they took effect.", key:"DEFERRED", text:"The high-risk rules [[5]] taking effect."}
      ],
      answers:{
        "1":["from prescribing how"],
        "2":["attract the bulk of","bear the bulk of","carry the bulk of"],
        "3":["has no single"],
        "4":["a bespoke regime","a bespoke legal regime"],
        "5":["were deferred before"]
      },
      why:{
        "1":{pt:"Refrain from + -ing — abster-se de.", en:"Refrain from + -ing."},
        "2":{pt:"The bulk of — a maior parte de.", en:"The bulk of."},
        "3":{pt:"Have no + substantivo.", en:"Have no + noun."},
        "4":{pt:"Bespoke — sob medida.", en:"Bespoke — tailor-made."},
        "5":{pt:"Defer before + -ing.", en:"Defer before + -ing."}
      }
    }
  ]
});
