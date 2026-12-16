addLesson({
  id:"ftc-microsoft-b2",
  title:"Microsoft, Activision and the FTC",
  kind:"reading", set:"ftc-microsoft", year:2023, setTitle:"Microsoft, Activision and the FTC",
  setSub:{pt:"FTC v. Microsoft: a compra da Activision Blizzard (2022–2025)", en:"FTC v. Microsoft: the Activision Blizzard acquisition (2022–2025)"},
  setSum:{pt:"Em 2022, a Microsoft anunciou a compra da Activision Blizzard, dona de Call of Duty, por 68,7 bilhões de dólares. A FTC, órgão americano que analisa fusões e aquisições, tentou barrar a operação por temer que a Microsoft tirasse o jogo dos consoles concorrentes. A Justiça negou o pedido em 2023 e confirmou a decisão em 2025; a FTC, então, arquivou o caso.", en:"In 2022, Microsoft announced it would buy Activision Blizzard, the owner of Call of Duty, for $68.7 billion. The FTC, the U.S. agency that reviews mergers and acquisitions, tried to block the deal, fearing that Microsoft would take the game away from rival consoles. The courts refused to stop the deal in 2023 and confirmed that decision in 2025; the FTC then dropped the case."},
  area:"advocacia", icon:"🎮", color:"#efe9f7", level:"B2", part:1, order:113,
  tags:["mergers and acquisitions","M&A","fusões e aquisições","antitrust","competition law","direito concorrencial","FTC","Clayton Act","vertical merger","concentração vertical","foreclosure","fechamento de mercado","preliminary injunction","liminar","relevant market","mercado relevante","Ninth Circuit"],
  explanation:`
    <h2>FTC v. Microsoft: how a vertical merger survived a federal challenge</h2>
    <p>When Microsoft agreed in January 2022 to buy Activision Blizzard for $68.7 billion, the two companies were not direct rivals in the usual sense. Microsoft sells consoles and subscription services; Activision develops and publishes games. Antitrust lawyers call this kind of combination a vertical merger, because the firms operate at different levels of the same supply chain. Vertical deals rarely eliminate a competitor outright, but they can still harm competition if the merged company gains the ability and the incentive to deny rivals an essential input. This theory of harm is known as foreclosure.</p>
    <p>That was the core of the Federal Trade Commission's case. Under Section 7 of the Clayton Act, a merger is unlawful where its effect "may be substantially to lessen competition." The FTC argued that Microsoft could withhold <i>Call of Duty</i> from rivals, or offer them a degraded version, in three relevant markets: high-performance consoles, multi-game subscription services and cloud gaming subscriptions. In December 2022 it filed an administrative complaint, to be tried before its own administrative law judge.</p>
    <p>Administrative proceedings move slowly, and a merger that has already closed is far harder to unwind. In June 2023, therefore, the FTC went to federal court in San Francisco and asked for a preliminary injunction under Section 13(b) of the FTC Act, which would have kept the deal on hold until the administrative case was decided.</p>
    <p>Microsoft's response was largely contractual. It signed ten-year agreements to keep <i>Call of Duty</i> on Nintendo platforms and offered the same to Sony, and it licensed Activision games to several cloud gaming providers. After a five-day evidentiary hearing, Judge Jacqueline Scott Corley denied the injunction in July 2023, finding that the FTC had not shown it was likely to succeed on the merits. In her view, "the record evidence points to more consumer access to <i>Call of Duty</i> and other Activision content." The deal closed in October 2023, once Microsoft had satisfied the United Kingdom's regulator by transferring Activision's cloud streaming rights outside Europe to Ubisoft.</p>
    <p>On appeal, the FTC argued that the district court had applied too demanding a standard and had improperly weighed conflicting evidence at a preliminary stage. The Ninth Circuit disagreed. In May 2025 it held that the FTC had failed to make an adequate showing of likely success on any of its theories, and it gave weight to Microsoft's past conduct: after buying the studio behind <i>Minecraft</i> in 2014, Microsoft had kept the game available on rival platforms. Shortly afterwards, the Commission dismissed its administrative complaint, stating that this best served the public interest.</p>`,
  credit:{pt:"Texto escrito pelo Claude (IA) para o Four Words, a partir das fontes abaixo. As citações entre aspas vêm de decisões de tribunais federais dos EUA, que são de domínio público.", en:"Text written by Claude (AI) for Four Words, based on the sources below. The quotations come from U.S. federal court decisions, which are in the public domain."},
  sources:[
    {title:"U.S. Court of Appeals for the Ninth Circuit — FTC v. Microsoft Corp., No. 23-15992 (May 7, 2025)", url:"https://cdn.ca9.uscourts.gov/datastore/opinions/2025/05/07/23-15992.pdf"},
    {title:"FTC — Order Dismissing Complaint (May 22, 2025)", url:"https://www.ftc.gov/system/files/ftc_gov/pdf/d9412_2025.05.22_commission_order_dismissing_complaint_.pdf"},
    {title:"A&O Shearman (JD Supra) — Ninth Circuit rules in favor of merging parties", url:"https://production.jdsupra.com/legalnews/ninth-circuit-rules-in-favor-of-merging-6342424"},
    {title:"Bloomberg Law — Microsoft ruling offers an antitrust playbook for vertical deals", url:"https://news.bloomberglaw.com/esg/microsoft-ruling-offers-an-antitrust-playbook-for-vertical-deals"},
    {title:"Game Developer — what's happening with the merger (district court quotation)", url:"https://gamedeveloper.com/business/the-rundown-what-s-happening-with-microsoft-s-activision-blizzard-merger-"}
  ],
  vocab:`
    <h3>Glossary</h3>
    <table>
      <tr><th>English</th><th>Português</th></tr>
      <tr><td>antitrust</td><td>direito concorrencial, antitruste</td></tr>
      <tr><td>vertical merger</td><td>concentração vertical</td></tr>
      <tr><td>supply chain</td><td>cadeia produtiva</td></tr>
      <tr><td>input</td><td>insumo</td></tr>
      <tr><td>theory of harm</td><td>teoria do dano</td></tr>
      <tr><td>foreclosure</td><td>fechamento de mercado</td></tr>
      <tr><td>to withhold</td><td>reter, negar acesso a</td></tr>
      <tr><td>relevant market</td><td>mercado relevante</td></tr>
      <tr><td>administrative complaint</td><td>processo administrativo (na FTC)</td></tr>
      <tr><td>administrative law judge</td><td>juiz administrativo</td></tr>
      <tr><td>to unwind a merger</td><td>desfazer uma operação</td></tr>
      <tr><td>evidentiary hearing</td><td>audiência de instrução</td></tr>
      <tr><td>on the merits</td><td>no mérito</td></tr>
      <tr><td>to weigh evidence</td><td>valorar as provas</td></tr>
    </table>`,
  writing:{
    task:{
      pt:`<h3>Sua vez</h3><p>Escreva de 150 a 200 palavras em inglês, em dois parágrafos.</p><ol><li>Explique a teoria de dano da FTC (fechamento de mercado) e por que ela não convenceu os tribunais.</li><li>Dê a sua opinião: compromissos contratuais, como os contratos de dez anos, deveriam bastar para aprovar uma concentração? Compare, se quiser, com a prática do CADE.</li></ol>`,
      en:`<h3>Your turn</h3><p>Write 150 to 200 words in English, in two paragraphs.</p><ol><li>Explain the FTC's theory of harm (foreclosure) and why it did not persuade the courts.</li><li>Give your opinion: should contractual commitments, such as the ten-year agreements, be enough to clear a merger? If you like, compare with CADE's practice.</li></ol>`},
    prompt:`I am a Brazilian lawyer learning English, at level B2 (CEFR). Below is a short text I wrote in English about FTC v. Microsoft (the Activision Blizzard acquisition): an explanation of the FTC's theory of harm and my opinion on behavioral commitments in merger review.

Please:
1. Correct my language mistakes, but do not rewrite my text. For each mistake, show what I wrote and the correct version.
2. Explain each mistake briefly, in English.
3. Check my legal vocabulary: tell me if any antitrust term would sound wrong or unusual to an English-speaking lawyer, and suggest the standard term.
4. Tell me my three most frequent types of mistakes.
5. Estimate my CEFR level based on this text.

Do not change my opinion or add legal arguments of your own. My text:

`
  },
  exercises:[
    { id:"comprehension", title:"Close Reading", type:"mc", reveal:"end",
      instructions:{pt:"Escolha a opção certa de acordo com o texto. A correção aparece no final.", en:"Choose the correct option according to the text. You will see the answers at the end."},
      items:[
        {q:"The deal is called a vertical merger because Microsoft and Activision ___.", o:["operate at different levels of the same supply chain","were direct rivals","both make consoles"], a:0,
         why:{pt:"Concentração vertical: empresas em níveis diferentes da mesma cadeia.", en:"A vertical merger joins firms at different levels of the same chain."}},
        {q:"Foreclosure means that the merged company could ___.", o:["deny rivals an essential input","lower its prices","leave the market"], a:0,
         why:{pt:"Fechamento de mercado: negar a rivais um insumo essencial.", en:"Foreclosure: denying rivals an essential input."}},
        {q:"The FTC went to federal court mainly because ___.", o:["a closed merger is hard to unwind","its own judge had ruled against it","the Clayton Act required it"], a:0,
         why:{pt:"O processo administrativo é lento, e desfazer uma operação concluída é difícil.", en:"Administrative cases are slow, and a closed deal is hard to unwind."}},
        {q:"Judge Corley's quotation suggests that, after the merger, consumers would have ___ access to Call of Duty.", o:["more","less","the same"], a:0,
         why:{pt:"Segundo a juíza, as provas apontavam para mais acesso.", en:"According to the judge, the evidence pointed to more access."}},
        {q:"On appeal, the FTC complained that the lower court had ___.", o:["weighed conflicting evidence too early","ignored the U.K. decision","refused to hear Sony"], a:0,
         why:{pt:"A FTC alegou que a juíza não deveria valorar provas conflitantes nessa fase.", en:"The FTC argued the judge should not weigh conflicting evidence at that stage."}},
        {q:"The Ninth Circuit mentioned Minecraft as evidence of ___.", o:["how Microsoft behaved after an earlier acquisition","a market the FTC forgot","a game that left PlayStation"], a:0,
         why:{pt:"Depois de comprar o estúdio de Minecraft, a Microsoft manteve o jogo em outras plataformas.", en:"After buying Minecraft's studio, Microsoft kept the game on other platforms."}}
      ]},
    { id:"open-cloze", title:"Open Cloze", type:"gap", layout:"text", input:"type",
      instructions:{pt:"Leia o texto e pense na palavra que melhor completa cada lacuna. Digite uma só palavra em cada lacuna; não há opções para escolher.\nAs palavras que faltam costumam ser palavras gramaticais curtas (preposições, artigos, pronomes, verbos auxiliares, conectivos) ou parte de uma expressão fixa. Leia a frase inteira antes de responder: as palavras depois da lacuna muitas vezes decidem a resposta.\n\nExemplo: The court ruled ___ favor of the company.\nResposta: in", en:"Read the text and think of the word that best fits each gap. Type one word only in each gap; there are no options to choose from.\nThe missing words are usually short grammar words (prepositions, articles, pronouns, auxiliary verbs, linking words) or part of a fixed expression. Read the whole sentence before you answer: the words after the gap often decide the answer.\n\nExample: The court ruled ___ favor of the company.\nAnswer: in"},
      lines:[
        "Vertical deals rarely eliminate a competitor outright, [[1]] they can still harm competition.",
        "The FTC argued that Microsoft could withhold Call of Duty from rivals, or offer them a degraded version [[2]] the game.",
        "A merger that has already closed is far harder to unwind [[3]] one that is still on hold.",
        "The injunction would have kept the deal on hold [[4]] the administrative case was decided.",
        "The judge found that the FTC had not shown it was likely to succeed [[5]] the merits.",
        "The Commission dismissed the complaint, stating that this best served the public [[6]]."
      ],
      answers:{1:["but","yet"],2:["of"],3:["than"],4:["until","till"],5:["on"],6:["interest"]},
      why:{
        1:{pt:"Conjunção de contraste — but ou yet.", en:"A contrast conjunction — but or yet."},
        2:{pt:"A version of — uma versão de.", en:"A version of."},
        3:{pt:"Comparativo + than.", en:"Comparative + than."},
        4:{pt:"Until — até que.", en:"Until — up to the time when."},
        5:{pt:"Succeed on the merits — vencer no mérito.", en:"Succeed on the merits."},
        6:{pt:"Public interest — interesse público.", en:"Public interest."}
      }},
    { id:"word-formation", title:"Word Formation", type:"gap", layout:"text", input:"type",
      instructions:{pt:"Leia o texto. Ao lado de cada lacuna há uma palavra em maiúsculas. Transforme essa palavra para que ela caiba na lacuna e digite a forma nova.\nPode ser preciso mudar a classe da palavra (substantivo, verbo, adjetivo ou advérbio), acrescentar um prefixo (un-, in-, dis-, mis-), acrescentar um sufixo (-tion, -ment, -ful, -ly) ou passá-la para o plural. Confira se a frase pede um sentido positivo ou negativo. Digite uma só palavra.\n\nExemplo: Many lawyers thought the new rule was ___. (FAIR)\nResposta: unfair", en:"Read the text. Next to each gap there is a word in capitals. Change that word so that it fits the gap, and type the new form.\nYou may need to change the word class (noun, verb, adjective or adverb), add a prefix (un-, in-, dis-, mis-), add a suffix (-tion, -ment, -ful, -ly) or make it plural. Check whether the sentence needs a positive or a negative meaning. Type one word only.\n\nExample: Many lawyers thought the new rule was ___. (FAIR)\nAnswer: unfair"},
      lines:[
        "Under the Clayton Act, a merger that may substantially lessen competition is [[1]].",
        "The FTC feared that rivals would receive a [[2]] version of the game.",
        "Microsoft's answer to the concerns was largely [[3]].",
        "The district court held a five-day [[4]] hearing.",
        "The Ninth Circuit found the FTC's showing [[5]] on every theory.",
        "Microsoft's past conduct with Minecraft made its promises more [[6]]."
      ],
      hint:{1:"LAW",2:"GRADE",3:"CONTRACT",4:"EVIDENCE",5:"ADEQUATE",6:"CREDIT"},
      answers:{1:["unlawful"],2:["degraded"],3:["contractual"],4:["evidentiary"],5:["inadequate"],6:["credible"]},
      why:{
        1:{pt:"Adjetivo negativo: un- + -FUL — unlawful (ilícito).", en:"Negative adjective: un- + -FUL — unlawful."},
        2:{pt:"Adjetivo com de-: degraded — piorado, rebaixado.", en:"Adjective with de-: degraded — made worse."},
        3:{pt:"Adjetivo de contract: -UAL — contractual.", en:"Adjective from contract: -UAL — contractual."},
        4:{pt:"Adjetivo de evidence: -IARY — evidentiary (de instrução).", en:"Adjective from evidence: -IARY — evidentiary."},
        5:{pt:"Adjetivo negativo: in- — inadequate.", en:"Negative adjective: in- — inadequate."},
        6:{pt:"Adjetivo: -IBLE — credible (crível).", en:"Adjective: -IBLE — credible (believable)."}
      }},
    { id:"transformation", title:"Key Word Transformation", type:"gap", layout:"transform", input:"type",
      instructions:{pt:"Complete a segunda frase para que ela tenha sentido semelhante ao da primeira, usando a palavra dada em maiúsculas.\nNão altere a palavra dada. Digite de duas a cinco palavras, contando a palavra dada. Formas contraídas contam como duas palavras (don't = do not).\n\nExemplo: The court did not accept the appeal. (REJECTED)\nThe appeal ___ the court.\nResposta: was rejected by", en:"Complete the second sentence so that it has a similar meaning to the first sentence, using the word given in capitals.\nDo not change the word given. Type between two and five words, including the word given. Contractions count as two words (don't = do not).\n\nExample: The court did not accept the appeal. (REJECTED)\nThe appeal ___ the court.\nAnswer: was rejected by"},
      lines:[
        {src:"The FTC challenged the deal because it feared foreclosure.", key:"FEAR", text:"The FTC challenged the deal [[1]] foreclosure."},
        {src:"Judge Corley denied the injunction in July 2023.", key:"WAS", text:"The injunction [[2]] Judge Corley in July 2023."},
        {src:"The FTC did not show that it was likely to win.", key:"FAILED", text:"The FTC [[3]] that it was likely to win."},
        {src:"Microsoft kept Minecraft on rival platforms after buying its studio.", key:"AVAILABLE", text:"Microsoft kept Minecraft [[4]] platforms after buying its studio."},
        {src:"The deal could only close after the U.K. regulator approved it.", key:"UNTIL", text:"The deal could not close [[5]] regulator approved it."}
      ],
      answers:{
        1:["for fear of","out of fear of"],
        2:["was denied by"],
        3:["failed to show"],
        4:["available on rival"],
        5:["until the U.K.","until the UK"]
      },
      why:{
        1:{pt:"For fear of + substantivo — por medo de.", en:"For fear of + noun."},
        2:{pt:"Voz passiva: was + particípio + by.", en:"Passive: was + past participle + by."},
        3:{pt:"Fail to + verbo — não conseguir.", en:"Fail to + verb — not manage to."},
        4:{pt:"Keep + objeto + available on — manter disponível em.", en:"Keep + object + available on."},
        5:{pt:"Not... until — só depois que.", en:"Not... until — only after."}
      }}
  ]
});
