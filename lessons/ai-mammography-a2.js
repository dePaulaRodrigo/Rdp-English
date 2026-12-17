// Gerado por tools/build-readings.mjs a partir de tools/readings/ai-mammography.mjs. Não edite aqui: edite a fonte.
addLesson({
  id:"ai-mammography-a2",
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
  level:"A2",
  part:1,
  order:681,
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
    <h2>Can a computer help doctors find cancer?</h2>
    <p>A mammogram is an X-ray picture of the breast. Doctors use it to find breast cancer early, when it is small and easier to treat. In many countries in Europe, two doctors called radiologists look at every mammogram. This is safe, but it takes a lot of time, and there are not enough radiologists.</p>
    <p>In Sweden, scientists did a big study called MASAI. More than 100,000 women took part between 2021 and 2022. For half of the women, two radiologists looked at the pictures as usual. For the other half, a computer program with artificial intelligence (AI) looked at the pictures first. It gave each mammogram a number for risk. Pictures with low risk went to one radiologist. Pictures with high risk went to two.</p>
    <p>The results were good. With AI, radiologists had 44% less work. They also found 29% more cancers, but they did not call back more healthy women for extra tests. In 2026, the final results showed that fewer cancers appeared between two exams.</p>
    <p>The AI did not replace the doctors. A radiologist always made the final decision.</p>`,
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
      <tr><td>X-ray</td><td>raio X</td></tr>
      <tr><td>breast</td><td>mama, seio</td></tr>
      <tr><td>early</td><td>cedo, precocemente</td></tr>
      <tr><td>to treat</td><td>tratar</td></tr>
      <tr><td>radiologist</td><td>radiologista</td></tr>
      <tr><td>safe</td><td>seguro</td></tr>
      <tr><td>study</td><td>estudo</td></tr>
      <tr><td>to take part</td><td>participar</td></tr>
      <tr><td>half</td><td>metade</td></tr>
      <tr><td>risk</td><td>risco</td></tr>
      <tr><td>result</td><td>resultado</td></tr>
      <tr><td>to call back</td><td>chamar de volta</td></tr>
      <tr><td>extra test</td><td>exame adicional</td></tr>
      <tr><td>to replace</td><td>substituir</td></tr>
      <tr><td>final decision</td><td>decisão final</td></tr>
    </table>`,
  writing:{
    task:{
      pt:`<h3>Sua vez</h3><p>Escreva de 3 a 5 frases em inglês sobre o texto. Responda: como a IA ajudou os radiologistas no estudo MASAI? Quais foram os resultados? Você confiaria num exame lido com a ajuda de IA?</p><p>Use comparativos: <i>less work, more cancers, fewer…</i></p>`,
      en:`<h3>Your turn</h3><p>Write 3 to 5 sentences in English about the text. Answer: how did AI help radiologists in the MASAI study? What were the results? Would you trust an exam read with the help of AI?</p><p>Use comparatives: <i>less work, more cancers, fewer…</i></p>`
    },
    prompt:`I am a Brazilian learner of English at level A2 (CEFR). Below is a short text I wrote in English about the use of artificial intelligence in breast cancer screening.

Please:
1. Correct my mistakes, but do not rewrite my text. For each mistake, show what I wrote and the correct version.
2. Explain each mistake in one short sentence, in Brazilian Portuguese.
3. Tell me my three most frequent types of mistakes.
4. Estimate my CEFR level based on this text.
5. Suggest one more sentence I could add, in simple English.

Do not change my ideas. My text:

`
  },
  exercises:[
    {
      id:"comprehension", rev:1,
      title:"Understanding the Text",
      type:"mc",
      instructions:{pt:"Escolha a opção certa de acordo com o texto.", en:"Choose the correct option according to the text."},
      items:[
        {
          q:"A mammogram is an X-ray picture of the ___.",
          o:["breast","lungs","stomach"],
          a:0,
          why:{pt:"Raio X da mama.", en:"An X-ray of the breast."}
        },
        {
          q:"In many European countries, every mammogram is read by ___.",
          o:["two radiologists","one nurse","a computer program only"],
          a:0,
          why:{pt:"Dois radiologistas.", en:"Two radiologists."}
        },
        {
          q:"In the AI group, pictures with high risk went to ___.",
          o:["two radiologists","only one radiologist","no doctor"],
          a:0,
          why:{pt:"Alto risco: dois radiologistas.", en:"High risk: two radiologists."}
        },
        {
          q:"With AI, radiologists found ___ cancers.",
          o:["29% more","29% fewer","the same number of"],
          a:0,
          why:{pt:"29% mais cânceres.", en:"29% more cancers."}
        },
        {
          q:"In the study, the final decision was made by ___.",
          o:["a radiologist","the AI","the patient's own doctor"],
          a:0,
          why:{pt:"Sempre um radiologista.", en:"Always a radiologist."}
        }
      ]
    },
    {
      id:"vocabulary",
      title:"Words from the Text",
      type:"mc",
      reveal:"end",
      instructions:{
        pt:"Escolha a palavra que completa a frase. A correção aparece no final.",
        en:"Choose the word that completes the sentence. You will see the answers at the end."
      },
      items:[
        {
          q:"A doctor who reads X-ray pictures is a ___.",
          o:["radiologist","surgeon","dentist"],
          a:0,
          why:{pt:"Radiologist — radiologista.", en:"Radiologist."}
        },
        {
          q:"To be in a study or game is to take ___.",
          o:["part","risk","half"],
          a:0,
          why:{pt:"Take part — participar.", en:"Take part."}
        },
        {
          q:"50% of something is ___.",
          o:["half","early","extra"],
          a:0,
          why:{pt:"Half — metade.", en:"Half."}
        },
        {
          q:"To take the place of someone is to ___ them.",
          o:["replace","treat","call"],
          a:0,
          why:{pt:"Replace — substituir.", en:"Replace."}
        },
        {
          q:"Before the usual time is ___.",
          o:["early","safe","late"],
          a:0,
          why:{pt:"Early — cedo.", en:"Early."}
        }
      ]
    },
    {
      id:"summary",
      title:"Summary",
      type:"gap",
      layout:"text",
      instructions:{
        pt:"Complete o resumo com as palavras do banco. Algumas palavras não se usam.",
        en:"Complete the summary with the words in the bank. Some words are not used."
      },
      lines:[
        "Doctors use mammograms to find breast cancer [[1]].",
        "In Sweden, more than 100,000 women took [[2]] in a study called MASAI.",
        "An AI program gave each picture a number for [[3]].",
        "With AI, radiologists had 44% less [[4]] and found more cancers.",
        "The AI did not [[5]] the doctors: a radiologist made the final [[6]]."
      ],
      bank:["early","part","risk","work","replace","decision","late","money","sleep"],
      answers:{
        "1":["early"],
        "2":["part"],
        "3":["risk"],
        "4":["work"],
        "5":["replace"],
        "6":["decision"]
      },
      why:{
        "1":{pt:"Early — precocemente.", en:"Early."},
        "2":{pt:"Take part — participar.", en:"Take part."},
        "3":{pt:"Risk — risco.", en:"Risk."},
        "4":{pt:"Less work — menos trabalho.", en:"Less work."},
        "5":{pt:"Replace — substituir.", en:"Replace."},
        "6":{pt:"Final decision — decisão final.", en:"Final decision."}
      }
    },
    {
      id:"comparatives",
      title:"More, Less or Fewer?",
      type:"gap",
      layout:"text",
      instructions:{
        pt:"Escolha a palavra certa: more (mais), less (menos, com incontáveis) ou fewer (menos, com contáveis no plural).",
        en:"Choose the correct word: more, less (with uncountable nouns) or fewer (with plural countable nouns)."
      },
      lines:[
        "With AI, radiologists had [[1]] work.",
        "They found [[2]] cancers than in the normal group.",
        "[[3]] cancers appeared between two exams.",
        "The radiologists spent [[4]] time on low-risk pictures.",
        "Europe needs [[5]] radiologists."
      ],
      opts:{
        "1":["less","fewer","more fewer"],
        "2":["more","less","fewer more"],
        "3":["Fewer","Less","Few more"],
        "4":["less","fewer","few"],
        "5":["more","much","less more"]
      },
      answers:{
        "1":["less"],
        "2":["more"],
        "3":["Fewer"],
        "4":["less"],
        "5":["more"]
      },
      why:{
        "1":{pt:"Work é incontável — less.", en:"Work is uncountable — less."},
        "2":{pt:"Mais cânceres — more.", en:"More cancers."},
        "3":{pt:"Cancers é contável no plural — fewer.", en:"Cancers is a plural countable noun — fewer."},
        "4":{pt:"Time é incontável — less.", en:"Time is uncountable — less."},
        "5":{pt:"Mais radiologistas — more.", en:"More radiologists."}
      }
    }
  ]
});
