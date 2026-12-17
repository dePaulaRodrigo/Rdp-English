addLesson({
  id:"patentes-stf-a2",
  title:"Patents and Brazil's Supreme Court",
  kind:"reading", set:"patentes-stf", year:2021, setTitle:"Patents and Brazil's Supreme Court",
  setSub:{pt:"ADI 5529: o STF e a extensão do prazo das patentes (2021)", en:"ADI 5529: the STF and patent term extensions (2021)"},
  setSum:{pt:"A Lei da Propriedade Industrial garantia a toda patente pelo menos 10 anos de vigência depois de concedida. Como o INPI demorava anos para examinar os pedidos, muitas patentes passavam de 20 anos e atrasavam a chegada de medicamentos genéricos. Em 2021, na ADI 5529, o STF declarou a regra inconstitucional e decidiu que as patentes de medicamentos e de produtos de saúde perderiam a extensão; meses depois, o Congresso revogou o dispositivo.", en:"Brazil's Industrial Property Law guaranteed every patent at least 10 years of protection after it was granted. Because INPI took years to examine applications, many patents lasted well over 20 years and delayed generic medicines. In 2021, in ADI 5529, the Supreme Court struck the rule down and decided that patents for medicines and health products would lose their extension; months later, Congress repealed the provision."},
  area:"advocacia", icon:"💊", color:"#efe9f7", level:"A2", part:1, order:101,
  tags:["patents","intellectual property","propriedade intelectual","patente","STF","ADI 5529","INPI","generic medicines","unconstitutional","past simple"],
  explanation:`
    <h2>How long can a patent last?</h2>
    <p>A patent is a right to an invention. When a company has a patent, other companies cannot copy the invention. But a patent does not last forever. In Brazil, a patent for an invention lasts 20 years. The 20 years start on the day the company asks for the patent.</p>
    <p>In Brazil, the patent office is called INPI. INPI was very slow. Sometimes it took more than ten years to answer a company. Because of this, an old rule in the law gave companies extra time: after INPI approved a patent, the patent always had at least 10 more years. So some patents lasted more than 20 years.</p>
    <p>Many people did not like this rule. Some medicines stayed expensive for a long time, because other companies could not make cheaper copies. These copies are called generic medicines.</p>
    <p>In 2016, the Prosecutor General asked Brazil's Supreme Court (the STF) to end the rule. In May 2021, the STF decided that the rule was against the Constitution. Patents for medicines lost their extra time. A few months later, Congress removed the rule from the law.</p>`,
  credit:{pt:"Texto escrito pelo Claude (IA) para o Four Words, a partir das fontes abaixo. Decisões judiciais e leis brasileiras são de domínio público (Lei 9.610/1998, art. 8º, IV).", en:"Text written by Claude (AI) for Four Words, based on the sources below. Brazilian court decisions and laws are in the public domain (Law 9,610/1998, art. 8, IV)."},
  sources:[
    {title:"STF, ADI 5.529 — acórdão (portal do Senado Federal)", url:"https://legis.senado.leg.br/norma/33974871/publicacao/34851322"},
    {title:"Lei nº 14.195/2021 (INPI)", url:"https://www.gov.br/inpi/pt-br/central-de-conteudo/legislacao/arquivos/documentos/2021-08-27-lei-no-14-195-de-26-08-2021-altera-lei-no-9-279-de-1996-entre-outros.pdf"},
    {title:"Mattos Filho — ADI 5.529: STF confirma inconstitucionalidade", url:"https://www.mattosfilho.com.br/unico/adi-5529-stf-inconstitucionalidade-patentes"},
    {title:"Mattos Filho — ADI 5.529: modulação de efeitos", url:"https://www.mattosfilho.com.br/unico/adi-5529-modulacao-de-efeitos/"}
  ],
  vocab:`
    <h3>Glossary</h3>
    <table>
      <tr><th>English</th><th>Português</th></tr>
      <tr><td>patent</td><td>patente</td></tr>
      <tr><td>invention</td><td>invenção</td></tr>
      <tr><td>patent office</td><td>órgão de patentes (no Brasil, o INPI)</td></tr>
      <tr><td>to ask for a patent</td><td>pedir uma patente</td></tr>
      <tr><td>to approve</td><td>aprovar, conceder</td></tr>
      <tr><td>generic medicine</td><td>medicamento genérico</td></tr>
      <tr><td>Supreme Court</td><td>Supremo Tribunal Federal (STF)</td></tr>
      <tr><td>Prosecutor General</td><td>Procurador-Geral da República</td></tr>
      <tr><td>against the Constitution</td><td>inconstitucional</td></tr>
      <tr><td>Congress</td><td>Congresso Nacional</td></tr>
      <tr><td>to remove a rule from the law</td><td>revogar uma regra</td></tr>
    </table>`,
  writing:{
    task:{
      pt:`<h3>Sua vez</h3><p>Escreva de 3 a 5 frases em inglês sobre o texto. Responda: o que é uma patente? Qual era o problema da regra antiga? O que o STF decidiu?</p><p>Use o passado: <i>was, decided, lost, removed</i>. Frases curtas são ótimas.</p>`,
      en:`<h3>Your turn</h3><p>Write 3 to 5 sentences in English about the text. Answer: what is a patent? What was the problem with the old rule? What did the STF decide?</p><p>Use the past: <i>was, decided, lost, removed</i>. Short sentences are great.</p>`},
    prompt:`I am a Brazilian learner of English at level A2 (CEFR). Below is a short text I wrote in English about a decision of Brazil's Supreme Court on patents.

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
    { id:"comprehension", title:"Understanding the Text", type:"mc",
      instructions:{pt:"Escolha a opção certa de acordo com o texto.", en:"Choose the correct option according to the text."},
      items:[
        {q:"A patent is a right to an ___.", o:["invention","office","election"], a:0,
         why:{pt:"O texto abre assim: a patente é um direito sobre uma invenção.", en:"The text opens with this: a patent is a right to an invention."}},
        {q:"In Brazil, a patent for an invention lasts ___ years.", o:["20","10","30"], a:0,
         why:{pt:"O prazo normal da patente de invenção é de 20 anos.", en:"The normal term of an invention patent is 20 years."}},
        {q:"The 20 years start on the day the company ___ for the patent.", o:["asks","pays","waits"], a:0,
         why:{pt:"O prazo conta a partir do pedido.", en:"The term counts from the request."}},
        {q:"INPI was very ___.", o:["slow","fast","cheap"], a:0,
         why:{pt:"Às vezes, o INPI levava mais de dez anos para responder.", en:"Sometimes INPI took more than ten years to answer."}},
        {q:"Generic medicines are cheaper ___ of other medicines.", o:["copies","patents","courts"], a:0,
         why:{pt:"O texto define o genérico como uma cópia mais barata.", en:"The text defines a generic medicine as a cheaper copy."}},
        {q:"The STF decided the case in ___ 2021.", o:["May","January","December"], a:0,
         why:{pt:"A decisão é de maio de 2021.", en:"The decision is from May 2021."}}
      ]},
    { id:"vocabulary", title:"Words from the Text", type:"mc", reveal:"end",
      instructions:{pt:"Escolha a palavra que completa a frase. A correção aparece no final.", en:"Choose the word that completes the sentence. You will see the answers at the end."},
      items:[
        {q:"A patent does not last forever. It has a time ___.", o:["limit","office","copy"], a:0,
         why:{pt:"Time limit — prazo, limite de tempo.", en:"Time limit — a fixed amount of time."}},
        {q:"Something that is against the Constitution is ___.", o:["unconstitutional","unnecessary","uncomfortable"], a:0,
         why:{pt:"Unconstitutional — inconstitucional.", en:"Unconstitutional — against the Constitution."}},
        {q:"The highest court in Brazil is the ___ Court.", o:["Supreme","Patent","Federal Police"], a:0,
         why:{pt:"Supreme Court — Supremo Tribunal (o STF).", en:"Supreme Court — the highest court (the STF)."}},
        {q:"When INPI says yes to a patent, it ___ the patent.", o:["approves","copies","removes"], a:0,
         why:{pt:"Approve — aprovar, conceder.", en:"Approve — say yes officially."}},
        {q:"Congress took the rule out of the law. In other words, it ___ the rule.", o:["removed","decided","asked"], a:0,
         why:{pt:"Remove — tirar, revogar (uma regra).", en:"Remove — take out."}},
        {q:"A cheaper copy of a medicine is a ___ medicine.", o:["generic","patent","supreme"], a:0,
         why:{pt:"Generic medicine — medicamento genérico.", en:"Generic medicine — a cheaper copy."}}
      ]},
    { id:"summary", title:"Summary of the Case", type:"gap", layout:"text",
      instructions:{pt:"Complete o resumo com as palavras do banco. Algumas palavras não se usam.", en:"Complete the summary with the words in the bank. Some words are not used."},
      lines:[
        "A patent gives a company the [[1]] to an invention. In Brazil, it lasts [[2]] years from the day the company asks for it.",
        "INPI was very [[3]], so an old rule gave patents extra [[4]]. Because of this, some generic [[5]] arrived late.",
        "In 2021, the Supreme [[6]] said the rule was against the [[7]]."
      ],
      bank:["right","20","slow","time","medicines","Court","Constitution","fast","money","Congress"],
      answers:{1:["right"],2:["20"],3:["slow"],4:["time"],5:["medicines"],6:["Court"],7:["Constitution"]},
      why:{
        1:{pt:"A patente é um direito (right) sobre a invenção.", en:"A patent is a right to an invention."},
        2:{pt:"O prazo da patente de invenção é de 20 anos.", en:"An invention patent lasts 20 years."},
        3:{pt:"A demora do INPI é a causa da regra.", en:"INPI's delay is the reason for the rule."},
        4:{pt:"A regra dava tempo extra (extra time).", en:"The rule gave extra time."},
        5:{pt:"Generic medicines — medicamentos genéricos.", en:"Generic medicines — cheaper copies."},
        6:{pt:"Supreme Court — o STF.", en:"Supreme Court — the STF."},
        7:{pt:"Against the Constitution — inconstitucional.", en:"Against the Constitution — unconstitutional."}
      }},
    { id:"past-simple", rev:1, title:"The Story in the Past", type:"gap", layout:"text",
      instructions:{pt:"Escolha a forma certa do verbo em cada lacuna. A história está no passado.", en:"Choose the correct form of the verb in each blank. The story is in the past."},
      lines:[
        "INPI [[1]] very slow, so an old rule [[2]] patents extra time.",
        "In 2016, the Prosecutor General [[3]] the Supreme Court to end the rule.",
        "In May 2021, the STF [[4]] that the rule was against the Constitution, and patents for medicines [[5]] their extra time.",
        "A few months later, Congress [[6]] the rule from the law."
      ],
      opts:{1:["was","were","is"],2:["gave","gives","given"],3:["asked","asks","ask"],4:["decided","decides","deciding"],5:["lost","lose","losing"],6:["removed","remove","removing"]},
      answers:{1:["was"],2:["gave"],3:["asked"],4:["decided"],5:["lost"],6:["removed"]},
      why:{
        1:{pt:"Passado de be com sujeito no singular — was.", en:"Past of be with a singular subject — was."},
        2:{pt:"Give é irregular — give, gave, given.", en:"Give is irregular — give, gave, given."},
        3:{pt:"Verbo regular no passado: -ED — asked.", en:"Regular verb in the past: -ED — asked."},
        4:{pt:"Verbo terminado em E: só D — decided.", en:"Verb ending in E: just add D — decided."},
        5:{pt:"Lose é irregular — lose, lost, lost.", en:"Lose is irregular — lose, lost, lost."},
        6:{pt:"Verbo terminado em E: só D — removed.", en:"Verb ending in E: just add D — removed."}
      }}
  ]
});
