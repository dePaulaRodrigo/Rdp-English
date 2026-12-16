// Gerado por tools/build-readings.mjs a partir de tools/readings/ai-mammography.mjs. Não edite aqui: edite a fonte.
addLesson({
  id:"ai-mammography-b2",
  title:"A Second Pair of Eyes",
  kind:"reading",
  set:"ai-mammography",
  setTitle:"A Second Pair of Eyes",
  setSub:{
    pt:"O estudo sueco MASAI e a inteligência artificial no rastreamento do câncer de mama (2023–2026)",
    en:"Sweden's MASAI trial and artificial intelligence in breast cancer screening (2023–2026)"
  },
  setSum:{
    pt:"Na Europa, cada mamografia de rastreamento costuma ser lida por dois radiologistas. O estudo MASAI, com mais de 100 mil mulheres na Suécia, testou se a inteligência artificial poderia assumir parte desse trabalho. Os resultados, publicados entre 2023 e 2026, mostraram menos carga de leitura, mais cânceres detectados e menos casos que escapam entre um exame e outro. O texto explica o desenho do estudo, os números e as perguntas que ainda ficam.",
    en:"In Europe, each screening mammogram is usually read by two radiologists. The MASAI trial, with more than 100,000 women in Sweden, tested whether artificial intelligence could take on part of that work. The results, published between 2023 and 2026, showed a lighter reading workload, more cancers detected and fewer cases missed between one exam and the next. The text explains the trial design, the numbers and the questions that remain."
  },
  year:2023,
  area:"medicina",
  icon:"🩻",
  color:"#e4f1ee",
  level:"B2",
  part:1,
  order:683,
  tags:[
    "medicine",
    "medicina",
    "radiology",
    "radiologia",
    "mammography",
    "mamografia",
    "breast cancer",
    "câncer de mama",
    "screening",
    "rastreamento",
    "artificial intelligence",
    "inteligência artificial",
    "clinical trial",
    "estudo clínico"
  ],
  explanation:`
    <h2>Evidence, not hype: the MASAI trial</h2>
    <p>Few areas of medicine have attracted as much enthusiasm about artificial intelligence as image interpretation, and few have been as short of rigorous evidence. Retrospective studies showing that algorithms could match radiologists on curated datasets were plentiful; randomized trials in real screening programs were not. The Mammography Screening with Artificial Intelligence (MASAI) trial, led by Kristina Lång at Lund University, set out to fill that gap.</p>
    <p>Between April 2021 and December 2022, more than 105,000 women attending population-based screening at four sites in southwest Sweden were randomly allocated to either standard double reading or an AI-supported pathway. In the intervention arm, a commercially available system, Transpara, assigned each examination a malignancy risk score from 1 to 10. Examinations scoring 10 were double read, the remainder single read, and the software flagged suspicious findings to assist readers. Radiologists retained full responsibility for recall decisions.</p>
    <p>The trial was designed to test, first, whether AI support was safe — that it did not lead to more false positives or missed cancers — and then whether it improved outcomes. The interim safety analysis, published in The Lancet Oncology in 2023, reported a 44% reduction in screen-reading workload. A subsequent analysis in The Lancet Digital Health found a 29% increase in cancer detection with no rise in false-positive recalls; much of the additional yield consisted of small, node-negative invasive cancers and higher-grade in situ lesions.</p>
    <p>Increased detection, however, can signal overdiagnosis as easily as benefit. The decisive endpoint was therefore the interval cancer rate — cancers that surface clinically between screening rounds, typically because they were missed or grew rapidly. The final results, published in The Lancet in early 2026, showed a 12% reduction in interval cancers and fewer aggressive and advanced tumors in the AI arm. The authors argue that this justifies implementation, particularly amid workforce shortages, while acknowledging limits: a single screening round, one AI product and one healthcare system with its own reading culture.</p>`,
  credit:{
    pt:"Texto escrito pelo Claude (IA) para o Four Words, a partir das fontes abaixo.",
    en:"Text written by Claude (AI) for Four Words, based on the sources below."
  },
  sources:[
    {
      title:"Lund University — AI support in breast cancer screening: fewer missed cancer cases (2026)",
      url:"https://www.lunduniversity.lu.se/article/ai-support-breast-cancer-screening-fewer-missed-cancer-cases"
    },
    {
      title:"EurekAlert! / The Lancet — First full results of a randomised trial of AI-supported mammography (2026)",
      url:"https://www.eurekalert.org/news-releases/1114399"
    },
    {
      title:"Lång et al. — Screening performance and characteristics of breast cancer detected in the MASAI trial, The Lancet Digital Health (2025)",
      url:"https://pubmed.ncbi.nlm.nih.gov/39904652/"
    },
    {
      title:"The ASCO Post — Randomized Trial Shows AI-Supported Mammography Improves Sensitivity and Lowers Interval Cancer Rate (2026)",
      url:"https://ascopost.com/articles/2026/02-february/randomized-trial-shows-ai-supported-mammography-improves-sensitivity-and-lowers-interval-cancer-rate/"
    }
  ],
  vocab:`
    <h3>Glossary</h3>
    <table>
      <tr><th>English</th><th>Português</th></tr>
      <tr><td>image interpretation</td><td>interpretação de imagens</td></tr>
      <tr><td>rigorous evidence</td><td>evidência rigorosa</td></tr>
      <tr><td>retrospective study</td><td>estudo retrospectivo</td></tr>
      <tr><td>curated dataset</td><td>conjunto de dados selecionado</td></tr>
      <tr><td>population-based screening</td><td>rastreamento populacional</td></tr>
      <tr><td>to allocate</td><td>alocar, distribuir</td></tr>
      <tr><td>intervention arm</td><td>braço de intervenção</td></tr>
      <tr><td>malignancy</td><td>malignidade</td></tr>
      <tr><td>to flag</td><td>sinalizar</td></tr>
      <tr><td>recall decision</td><td>decisão de reconvocação</td></tr>
      <tr><td>interim analysis</td><td>análise interina</td></tr>
      <tr><td>yield</td><td>rendimento, número de achados</td></tr>
      <tr><td>node-negative</td><td>sem comprometimento linfonodal</td></tr>
      <tr><td>in situ lesion</td><td>lesão in situ</td></tr>
      <tr><td>overdiagnosis</td><td>sobrediagnóstico</td></tr>
      <tr><td>endpoint</td><td>desfecho</td></tr>
      <tr><td>to surface</td><td>surgir, vir à tona</td></tr>
      <tr><td>screening round</td><td>rodada de rastreamento</td></tr>
      <tr><td>workforce shortage</td><td>falta de profissionais</td></tr>
    </table>`,
  writing:{
    task:{
      pt:`<h3>Sua vez</h3><p>Escreva de 150 a 200 palavras em inglês, em dois parágrafos.</p><ol><li>Resuma, como para uma reunião clínica, o desenho e os principais resultados do estudo MASAI.</li><li>Explique por que a taxa de câncer de intervalo é um desfecho mais importante do que o simples aumento da detecção, e diga se os resultados justificam adotar IA no seu serviço.</li></ol>`,
      en:`<h3>Your turn</h3><p>Write 150 to 200 words in English, in two paragraphs.</p><ol><li>Summarize, as for a clinical meeting, the design and main results of the MASAI trial.</li><li>Explain why the interval cancer rate is a more important endpoint than a simple increase in detection, and say whether the results justify adopting AI in your service.</li></ol>`
    },
    prompt:`I am a Brazilian doctor learning English, at level B2 (CEFR). Below is a short text I wrote in English about the use of artificial intelligence in breast cancer screening.

Please:
1. Correct my mistakes, but do not rewrite my text. For each mistake, show what I wrote and the correct version.
2. Explain each mistake briefly, in English.
3. Check my medical vocabulary: tell me if any term would sound wrong or unusual to an English-speaking radiologist, and suggest the standard term.
4. Tell me my three most frequent types of mistakes.
5. Estimate my CEFR level based on this text.

Do not change my ideas or my opinion, and do not add arguments of your own. My text:

`
  },
  exercises:[
    {
      id:"comprehension",
      title:"Close Reading",
      type:"mc",
      reveal:"end",
      instructions:{
        pt:"Escolha a opção certa de acordo com o texto. A correção aparece no final.",
        en:"Choose the correct option according to the text. You will see the answers at the end."
      },
      items:[
        {
          q:"The first paragraph contrasts enthusiasm about AI with ___.",
          o:["the lack of randomized trials","the high cost of algorithms","radiologists' resistance"],
          a:0,
          why:{pt:"Muito entusiasmo, pouca evidência rigorosa.", en:"Much enthusiasm, little rigorous evidence."}
        },
        {
          q:"In the AI arm, recall decisions were made by ___.",
          o:["radiologists","the software","the patients"],
          a:0,
          why:{pt:"Os radiologistas mantiveram a responsabilidade.", en:"Radiologists retained responsibility."}
        },
        {
          q:"The trial first had to show that AI support was ___.",
          o:["safe","cheaper","faster than humans"],
          a:0,
          why:{pt:"Primeiro, segurança.", en:"Safety first."}
        },
        {
          q:"The author warns that higher detection could also mean ___.",
          o:["overdiagnosis","fewer false positives","lower costs"],
          a:0,
          why:{pt:"Pode sinalizar sobrediagnóstico.", en:"It can signal overdiagnosis."}
        },
        {
          q:"One limitation mentioned is that the trial ___.",
          o:["tested only one AI product","included too few women","ignored interval cancers"],
          a:0,
          why:{pt:"Um único produto de IA.", en:"A single AI product."}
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
        "Few areas have attracted [[1]] much enthusiasm about AI as image interpretation.",
        "Retrospective studies were plentiful; randomized trials were [[2]].",
        "The trial set out [[3]] fill that gap.",
        "Women were randomly allocated to [[4]] double reading or an AI-supported pathway.",
        "Examinations scoring 10 were double read, the remainder single [[5]].",
        "Increased detection can signal overdiagnosis as easily [[6]] benefit.",
        "Interval cancers surface clinically [[7]] screening rounds.",
        "The results justify implementation, particularly [[8]] workforce shortages."
      ],
      answers:{
        "1":["as"],
        "2":["not"],
        "3":["to"],
        "4":["either"],
        "5":["read"],
        "6":["as"],
        "7":["between"],
        "8":["amid","amidst","given","during"]
      },
      why:{
        "1":{pt:"As much… as — tanto quanto.", en:"As much… as."},
        "2":{pt:"Elipse: randomized trials were not (plentiful).", en:"Ellipsis: were not (plentiful)."},
        "3":{pt:"Set out to — propor-se a.", en:"Set out to."},
        "4":{pt:"Either… or — ou… ou.", en:"Either… or."},
        "5":{pt:"Single read — lidos uma vez (particípio).", en:"Single read (participle)."},
        "6":{pt:"As easily as — tão facilmente quanto.", en:"As easily as."},
        "7":{pt:"Between rounds — entre rodadas.", en:"Between rounds."},
        "8":{pt:"Amid — em meio a.", en:"Amid — in the middle of."}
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
        "Algorithms could match radiologists in [[1]] studies.",
        "The software assigned a [[2]] risk score.",
        "The trial first assessed the [[3]] of AI support.",
        "AI support led to a 44% [[4]] in workload.",
        "Higher detection can lead to [[5]].",
        "The authors acknowledged several [[6]]."
      ],
      hint:{"1":"RETROSPECT", "2":"MALIGNANT", "3":"SAFE", "4":"REDUCE", "5":"DIAGNOSE", "6":"LIMIT"},
      answers:{
        "1":["retrospective"],
        "2":["malignancy"],
        "3":["safety"],
        "4":["reduction"],
        "5":["overdiagnosis"],
        "6":["limitations"]
      },
      why:{
        "1":{pt:"Adjetivo — retrospective.", en:"Adjective — retrospective."},
        "2":{pt:"Substantivo usado como adjetivo — malignancy (risk score).", en:"Noun used as modifier — malignancy."},
        "3":{pt:"Substantivo de safe — safety.", en:"Noun from safe — safety."},
        "4":{pt:"Substantivo de reduce: -TION — reduction.", en:"Noun from reduce: -TION — reduction."},
        "5":{pt:"Over- + diagnosis — overdiagnosis.", en:"Over- + diagnosis — overdiagnosis."},
        "6":{pt:"Substantivo plural de limit — limitations.", en:"Plural noun from limit — limitations."}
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
Não altere a palavra dada. Digite de duas a cinco palavras, contando a palavra dada. Formas contraídas contam como duas palavras (don't = do not).

Exemplo: The court did not accept the appeal. (REJECTED)
The appeal ___ the court.
Resposta: was rejected by`,
        en:`Complete the second sentence so that it has a similar meaning to the first sentence, using the word given in capitals.
Do not change the word given. Type between two and five words, including the word given. Contractions count as two words (don't = do not).

Example: The court did not accept the appeal. (REJECTED)
The appeal ___ the court.
Answer: was rejected by`
      },
      lines:[
        {
          src:"There were not many randomized trials in real screening programs.",
          key:"SHORT",
          text:"The field was [[1]] randomized trials in real screening programs."
        },
        {src:"The trial aimed to fill that gap.", key:"SET", text:"The trial [[2]] fill that gap."},
        {src:"Radiologists remained fully responsible for recall decisions.", key:"RETAINED", text:"Radiologists [[3]] for recall decisions."},
        {src:"False-positive recalls did not increase.", key:"RISE", text:"There was [[4]] false-positive recalls."},
        {src:"The authors admit the study has limits.", key:"ACKNOWLEDGE", text:"The authors [[5]] the study has limits."}
      ],
      answers:{
        "1":["short of"],
        "2":["set out to"],
        "3":["retained full responsibility","retained responsibility"],
        "4":["no rise in"],
        "5":["acknowledge that"]
      },
      why:{
        "1":{pt:"Be short of — ter falta de.", en:"Be short of."},
        "2":{pt:"Set out to — propor-se a.", en:"Set out to."},
        "3":{pt:"Retain responsibility — manter a responsabilidade.", en:"Retain responsibility."},
        "4":{pt:"No rise in — nenhum aumento de.", en:"No rise in."},
        "5":{pt:"Acknowledge that — reconhecer que.", en:"Acknowledge that."}
      }
    }
  ]
});
