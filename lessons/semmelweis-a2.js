// Gerado por tools/build-readings.mjs a partir de tools/readings/semmelweis.mjs. Não edite aqui: edite a fonte.
addLesson({
  id:"semmelweis-a2",
  title:"The Doctor Who Asked Doctors to Wash Their Hands",
  kind:"reading",
  set:"semmelweis",
  setTitle:"The Doctor Who Asked Doctors to Wash Their Hands",
  setSub:{pt:"Ignaz Semmelweis e a febre puerperal em Viena (1847)", en:"Ignaz Semmelweis and childbed fever in Vienna (1847)"},
  setSum:{
    pt:"No Hospital Geral de Viena, as mães morriam muito mais na clínica dos médicos do que na das parteiras. Em 1847, Ignaz Semmelweis exigiu que os médicos lavassem as mãos com solução de cloro, e as mortes despencaram. Mesmo assim, as ideias dele foram rejeitadas por anos. O texto conta o caso e o que ele ainda ensina sobre evidência e resistência a mudanças.",
    en:"At the Vienna General Hospital, mothers died far more often in the doctors' clinic than in the midwives' clinic. In 1847, Ignaz Semmelweis made doctors wash their hands in a chlorine solution, and deaths fell sharply. Even so, his ideas were rejected for years. The text tells the story and what it still teaches about evidence and resistance to change."
  },
  year:1847,
  area:"medicina",
  icon:"🧼",
  color:"#e4f1ee",
  level:"A2",
  part:1,
  order:131,
  tags:[
    "medicine",
    "medicina",
    "hand hygiene",
    "higiene das mãos",
    "Semmelweis",
    "puerperal fever",
    "febre puerperal",
    "infection control",
    "obstetrics",
    "obstetrícia",
    "history of medicine"
  ],
  explanation:`
    <h2>Clean hands save lives</h2>
    <p>Today, every doctor washes their hands before they examine a patient. But 180 years ago, this was not normal.</p>
    <p>In 1846, a young Hungarian doctor called Ignaz Semmelweis started to work at the big hospital in Vienna, Austria. The hospital had two maternity clinics, where women had their babies. In the first clinic, doctors and medical students helped the mothers. In the second clinic, midwives helped them. Many mothers in the first clinic got a terrible infection after the birth and died. In the second clinic, far fewer mothers died.</p>
    <p>Semmelweis wanted to know why. He noticed that the doctors and students often came to the mothers straight from the autopsy room, where they examined dead bodies. They did not wash their hands. In 1847, Semmelweis told them to wash their hands in a chlorine solution before they touched a patient. Very quickly, the number of deaths in the first clinic fell.</p>
    <p>But many doctors did not believe him. They did not want to hear that their own hands carried the disease. Semmelweis died in 1865. Only later did scientists discover germs and understand that he was right.</p>`,
  credit:{
    pt:"Texto escrito pelo Claude (IA) para o Four Words, a partir das fontes abaixo.",
    en:"Text written by Claude (AI) for Four Words, based on the sources below."
  },
  sources:[
    {
      title:"PubMed Central — Semmelweis and the aetiology of puerperal sepsis (historical review)",
      url:"https://pmc.ncbi.nlm.nih.gov/articles/PMC2870773/"
    },
    {title:"PubMed Central — Semmelweis's studies of death in childbirth", url:"https://pmc.ncbi.nlm.nih.gov/articles/PMC3807776/"},
    {title:"PubMed Central — Semmelweis and puerperal mortality in Vienna", url:"https://pmc.ncbi.nlm.nih.gov/articles/PMC9203449/"},
    {
      title:"European Journal of Epidemiology — re-analysis of Semmelweis's data (2022)",
      url:"https://link.springer.com/article/10.1007/s10654-022-00871-8"
    },
    {title:"World Health Organization — Hand hygiene", url:"https://www.who.int/campaigns/world-hand-hygiene-day"}
  ],
  vocab:`
    <h3>Glossary</h3>
    <table>
      <tr><th>English</th><th>Português</th></tr>
      <tr><td>to examine a patient</td><td>examinar um paciente</td></tr>
      <tr><td>maternity clinic</td><td>maternidade, clínica obstétrica</td></tr>
      <tr><td>to have a baby</td><td>dar à luz</td></tr>
      <tr><td>midwife (plural: midwives)</td><td>parteira</td></tr>
      <tr><td>medical student</td><td>estudante de medicina</td></tr>
      <tr><td>infection</td><td>infecção</td></tr>
      <tr><td>birth</td><td>parto, nascimento</td></tr>
      <tr><td>autopsy room</td><td>sala de necropsia</td></tr>
      <tr><td>dead body</td><td>cadáver</td></tr>
      <tr><td>chlorine solution</td><td>solução de cloro</td></tr>
      <tr><td>germ</td><td>germe, micróbio</td></tr>
    </table>`,
  writing:{
    task:{
      pt:`<h3>Sua vez</h3><p>Escreva de 3 a 5 frases em inglês sobre o texto. Responda: onde Semmelweis trabalhava? Qual era o problema na primeira clínica? O que ele pediu aos médicos?</p><p>Use o passado: <i>worked, noticed, told, fell</i>.</p>`,
      en:`<h3>Your turn</h3><p>Write 3 to 5 sentences in English about the text. Answer: where did Semmelweis work? What was the problem in the first clinic? What did he ask the doctors to do?</p><p>Use the past: <i>worked, noticed, told, fell</i>.</p>`
    },
    prompt:`I am a Brazilian learner of English at level A2 (CEFR). Below is a short text I wrote in English about Ignaz Semmelweis and hand hygiene.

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
      id:"comprehension",
      title:"Understanding the Text",
      type:"mc",
      instructions:{pt:"Escolha a opção certa de acordo com o texto.", en:"Choose the correct option according to the text."},
      items:[
        {
          q:"Semmelweis worked at a big hospital in ___.",
          o:["Vienna","Budapest","Paris"],
          a:0,
          why:{pt:"Ele era húngaro, mas trabalhava em Viena.", en:"He was Hungarian, but he worked in Vienna."}
        },
        {
          q:"In the second clinic, ___ helped the mothers.",
          o:["midwives","medical students","nurses from another hospital"],
          a:0,
          why:{pt:"Na segunda clínica trabalhavam as parteiras.", en:"Midwives worked in the second clinic."}
        },
        {
          q:"More mothers died in the ___ clinic.",
          o:["first","second","new"],
          a:0,
          why:{pt:"A primeira clínica, dos médicos, tinha muito mais mortes.", en:"The first clinic, the doctors' clinic, had many more deaths."}
        },
        {
          q:"The doctors often came from the ___ room.",
          o:["autopsy","waiting","operating"],
          a:0,
          why:{pt:"Eles vinham direto da sala de necropsia.", en:"They came straight from the autopsy room."}
        },
        {
          q:"After 1847, the number of deaths in the first clinic ___.",
          o:["fell","rose","did not change"],
          a:0,
          why:{pt:"Com a lavagem das mãos, as mortes caíram.", en:"With handwashing, deaths fell."}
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
          q:"A woman who helps mothers when they have a baby is a ___.",
          o:["midwife","surgeon","student"],
          a:0,
          why:{pt:"Midwife — parteira.", en:"Midwife — a person trained to help women give birth."}
        },
        {
          q:"When germs enter the body and make it sick, we have an ___.",
          o:["infection","examination","autopsy"],
          a:0,
          why:{pt:"Infection — infecção.", en:"Infection — a disease caused by germs."}
        },
        {
          q:"The examination of a dead body is an ___.",
          o:["autopsy","infection","operation"],
          a:0,
          why:{pt:"Autopsy — necropsia, autópsia.", en:"Autopsy — examining a dead body."}
        },
        {
          q:"Very small living things that cause disease are ___.",
          o:["germs","midwives","solutions"],
          a:0,
          why:{pt:"Germs — germes, micróbios.", en:"Germs — tiny organisms that cause disease."}
        },
        {
          q:"Before a doctor touches a patient, he or she must ___ their hands.",
          o:["wash","break","lose"],
          a:0,
          why:{pt:"Wash your hands — lavar as mãos.", en:"Wash your hands — clean them with water."}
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
        "In 1846, Semmelweis started to work in a [[1]] clinic in Vienna. Many mothers died of an [[2]] after the birth.",
        "In the clinic of the [[3]], far fewer mothers died. Semmelweis noticed that the doctors came from the [[4]] room and did not wash their hands.",
        "He told them to wash their hands in a [[5]] solution, and the deaths [[6]]."
      ],
      bank:["maternity","infection","midwives","autopsy","chlorine","fell","rose","surgery","sugar"],
      answers:{
        "1":["maternity"],
        "2":["infection"],
        "3":["midwives"],
        "4":["autopsy"],
        "5":["chlorine"],
        "6":["fell"]
      },
      why:{
        "1":{pt:"Maternity clinic — maternidade.", en:"Maternity clinic — where women have babies."},
        "2":{pt:"Die of an infection — morrer de uma infecção.", en:"Die of an infection."},
        "3":{pt:"Na clínica das parteiras morriam menos mães.", en:"Fewer mothers died in the midwives' clinic."},
        "4":{pt:"Eles vinham da sala de necropsia.", en:"They came from the autopsy room."},
        "5":{pt:"Chlorine solution — solução de cloro.", en:"Chlorine solution."},
        "6":{pt:"Fall, fell — cair (as mortes diminuíram).", en:"Fall, fell — go down."}
      }
    },
    {
      id:"past-simple", rev:1,
      title:"The Story in the Past",
      type:"gap",
      layout:"text",
      instructions:{
        pt:"Escolha a forma certa do verbo em cada lacuna. A história está no passado.",
        en:"Choose the correct form of the verb in each blank. The story is in the past."
      },
      lines:[
        "In 1846, Semmelweis [[1]] to work at the hospital in Vienna.",
        "Many mothers in the first clinic [[2]] after the birth.",
        "Semmelweis [[3]] that the doctors came from the autopsy room.",
        "He [[4]] them to wash their hands.",
        "Many doctors [[5]] believe him."
      ],
      opts:{
        "1":["started","starts","starting"],
        "2":["died","dies","dyed"],
        "3":["noticed","noticeed","notice"],
        "4":["told","telling","tells"],
        "5":["did not","do not","not"]
      },
      answers:{
        "1":["started"],
        "2":["died"],
        "3":["noticed"],
        "4":["told"],
        "5":["did not"]
      },
      why:{
        "1":{pt:"Verbo regular: -ED — started.", en:"Regular verb: -ED — started."},
        "2":{pt:"Die, died (morrer). Dyed é de dye (tingir).", en:"Die, died. Dyed comes from dye (change the color)."},
        "3":{pt:"Verbo terminado em E: só D — noticed.", en:"Verb ending in E: just add D — noticed."},
        "4":{pt:"Tell é irregular — tell, told, told.", en:"Tell is irregular — tell, told, told."},
        "5":{pt:"Negativa no passado: did not + verbo.", en:"Past negative: did not + verb."}
      }
    }
  ]
});
