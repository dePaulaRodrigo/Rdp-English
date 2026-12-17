addLesson({
  id:"other-another",
  title:"Other, Another, The Other(s)",
  area:"Inglês Cotidiano", icon:"🔀", color:"#e9eef6", level:"A2", part:9, order:49.1,
  tags:["other","another","the other","others","the others","shopping"],
  explanation:{
pt:`
    <h2>Other, Another, The Other(s)</h2>
    <h3>Quando usar</h3>
    <p>O português tem só \"outro\"; o inglês escolhe pela quantidade e por saber, ou não, de qual se fala:</p>
    <table>
      <tr><th>Palavra</th><th>Depois vem</th><th>Sentido</th><th>Exemplo</th></tr>
      <tr><td><b>another</b></td><td>singular</td><td>outro (mais um, ou um diferente)</td><td>Can I have <b>another</b> coffee?</td></tr>
      <tr><td><b>other</b></td><td>plural ou incontável</td><td>outros, outras</td><td>Do you have <b>other</b> colors?</td></tr>
      <tr><td><b>the other</b></td><td>singular</td><td>o outro (de dois)</td><td>I can't find <b>the other</b> sock.</td></tr>
      <tr><td><b>the other</b></td><td>plural</td><td>os outros (do grupo)</td><td><b>The other</b> students left early.</td></tr>
    </table>
    <h3>Sozinhos, sem o substantivo</h3>
    <p>Sem o substantivo depois, o plural ganha S:</p>
    <ul>
      <li><b>another</b> (= another one): This cup is dirty. Can I have <b>another</b>?</li>
      <li><b>others</b> (= other people / other ones): Some people like jazz; <b>others</b> hate it.</li>
      <li><b>the other</b> (= the other one): I have two brothers. One lives in Recife; <b>the other</b> lives in Natal.</li>
      <li><b>the others</b> (= the other ones): Ana is here. Where are <b>the others</b>?</li>
    </ul>
    <h3>Expressões</h3>
    <ul>
      <li><b>another + número + plural</b> = mais: We need <b>another two days</b>. (mais dois dias)</li>
      <li><b>the other day</b> = outro dia, há poucos dias: I saw your mom <b>the other day</b>.</li>
      <li><b>each other</b> = um ao outro: They help <b>each other</b>.</li>
      <li><b>on the other hand</b> = por outro lado.</li>
    </ul>
    <h3>Cuidado</h3>
    <ul>
      <li><b>OTHER antes de substantivo nunca vai para o plural</b>: <b>other</b> people, <b>other</b> books. (<s>others people</s>, <s>others books</s>)</li>
      <li><b>ANOTHER é só para o singular</b>: <b>another</b> book, <b>other</b> books. (<s>another books</s>) Exceção: com número, <i>another two books</i>.</li>
      <li><b>ANOTHER é uma palavra só</b> e já contém o artigo: <b>another</b> day. (<s>an other day</s>, <s>the another day</s>)</li>
      <li><b>\"O outro\" de dois é THE OTHER</b>, não ANOTHER: One shoe is here. Where's <b>the other</b> one? (<s>Where's another one?</s> = um outro qualquer)</li>
    </ul>`,
en:`
    <h2>Other, Another, The Other(s)</h2>
    <h3>When to use them</h3>
    <p>Portuguese has only \"outro\"; English chooses by quantity and by whether we know which one:</p>
    <table>
      <tr><th>Word</th><th>Followed by</th><th>Meaning</th><th>Example</th></tr>
      <tr><td><b>another</b></td><td>singular</td><td>one more, or a different one</td><td>Can I have <b>another</b> coffee?</td></tr>
      <tr><td><b>other</b></td><td>plural or uncountable</td><td>different ones</td><td>Do you have <b>other</b> colors?</td></tr>
      <tr><td><b>the other</b></td><td>singular</td><td>the second of two</td><td>I can't find <b>the other</b> sock.</td></tr>
      <tr><td><b>the other</b></td><td>plural</td><td>the rest of the group</td><td><b>The other</b> students left early.</td></tr>
    </table>
    <h3>On their own, without the noun</h3>
    <p>Without a noun after it, the plural takes an S:</p>
    <ul>
      <li><b>another</b> (= another one): This cup is dirty. Can I have <b>another</b>?</li>
      <li><b>others</b> (= other people / other ones): Some people like jazz; <b>others</b> hate it.</li>
      <li><b>the other</b> (= the other one): I have two brothers. One lives in Recife; <b>the other</b> lives in Natal.</li>
      <li><b>the others</b> (= the other ones): Ana is here. Where are <b>the others</b>?</li>
    </ul>
    <h3>Expressions</h3>
    <ul>
      <li><b>another + number + plural</b> = more: We need <b>another two days</b>.</li>
      <li><b>the other day</b> = a few days ago: I saw your mom <b>the other day</b>.</li>
      <li><b>each other</b>: They help <b>each other</b>.</li>
      <li><b>on the other hand</b>.</li>
    </ul>
    <h3>Careful</h3>
    <ul>
      <li><b>OTHER before a noun never goes plural</b>: <b>other</b> people, <b>other</b> books. (<s>others people</s>, <s>others books</s>)</li>
      <li><b>ANOTHER is only for the singular</b>: <b>another</b> book, <b>other</b> books. (<s>another books</s>) Except with a number: <i>another two books</i>.</li>
      <li><b>ANOTHER is one word</b> and already includes the article: <b>another</b> day. (<s>an other day</s>, <s>the another day</s>)</li>
      <li><b>The second of two is THE OTHER</b>, not ANOTHER: One shoe is here. Where's <b>the other</b> one? (<s>Where's another one?</s> = any other one)</li>
    </ul>`
  },
  exercises:[
    { id:"mc-easy", rev:1, title:"Multiple choice — other or another?", type:"mc",
      instructions:{pt:"Escolha a forma correta.", en:"Choose the correct form."},
      items:[
        {q:"Can I have ___ coffee, please?", o:["another","other","an other"], a:0, sub:"another",
         why:{pt:"Mais um, no singular: another.", en:"One more, singular: another."}},
        {q:"Do you have this shirt in ___ colors?", o:["other","another","others"], a:0, sub:"other",
         why:{pt:"Outros + plural: other, sem S.", en:"Other + plural, with no S."}},
        {q:"I found one sock. Where's ___ one?", o:["the other","another","the another"], a:0, sub:"the other",
         why:{pt:"O outro de dois: the other.", en:"The second of two: the other."}},
        {q:"Some people love the beach. ___ prefer the mountains.", o:["Others","Other","Another"], a:0, sub:"others",
         why:{pt:"Sozinho, no plural: others.", en:"On its own, plural: others."}},
        {q:"Ana is here. Where are ___?", o:["the others","the other","another"], a:0, sub:"others",
         why:{pt:"Os outros do grupo, sem substantivo: the others.", en:"The rest of the group, no noun: the others."}},
        {q:"___ people in my family are teachers.", o:["Other","Others","Another"], a:0, sub:"other",
         why:{pt:"Other + substantivo: sem S.", en:"Other + noun: no S."}},
        {q:"This glass is dirty. Can I have ___?", o:["another","other","an other"], a:0, sub:"another",
         why:{pt:"Mais um, sozinho: another.", en:"One more, on its own: another."}},
        {q:"I have two sisters. One is a nurse, and ___ is a lawyer.", o:["the other","another","the another"], a:0, sub:"the other",
         why:{pt:"A outra de duas: the other.", en:"The second of two: the other."}},
        {q:"We need ___ two days to finish the project.", o:["another","other","others"], a:0, sub:"another",
         why:{pt:"Another + número + plural = mais.", en:"Another + number + plural = more."}},
        {q:"I saw your brother ___ day at the mall.", o:["the other","another","other"], a:0, sub:"expressions",
         why:{pt:"The other day = há poucos dias.", en:"The other day = a few days ago."}}
      ]},
    { id:"mc-hard", title:"Multiple choice — every kind of other", type:"mc", reveal:"end",
      instructions:{pt:"Escolha a opção correta em todos os itens e depois toque em Corrigir respostas.", en:"Choose the correct option for every item, then tap Corrigir respostas."},
      items:[
        {q:"\"Outras pessoas acham diferente.\" → ___ think differently.", o:["Other people","Others people","Another people"], a:0, sub:"other",
         why:{pt:"Other + substantivo: sem S.", en:"Other + noun: no S."}},
        {q:"\"Me vê outra cerveja?\" → Can I have ___ beer?", o:["another","an other","other"], a:0, sub:"another",
         why:{pt:"Another é uma palavra só.", en:"Another is one word."}},
        {q:"The store has three branches. One is downtown; ___ are in the suburbs.", o:["the other two","the others two","others two"], a:0, sub:"the other",
         why:{pt:"Os outros do grupo, com substantivo ou número: the other, sem S.", en:"The rest of the group, with a noun or number: the other, no S."}},
        {q:"These shoes are too small. Do you have ___ in a bigger size?", o:["other ones","others ones","another ones"], a:0, sub:"other",
         why:{pt:"Other + ones (plural).", en:"Other + ones (plural)."}},
        {q:"I don't like this hotel. Let's look for ___.", o:["another one","other one","the another one"], a:0, sub:"another",
         why:{pt:"Um outro qualquer: another one.", en:"Any different one: another one."}},
        {q:"Some of the guests arrived early; ___ came after dinner.", o:["others","other","another"], a:0, sub:"others",
         why:{pt:"Sozinho, no plural: others.", en:"On its own, plural: others."}},
        {q:"I lost one earring. I hope I can find ___.", o:["the other one","another one","other one"], a:0, sub:"the other",
         why:{pt:"O par de dois: the other one.", en:"The second of a pair: the other one."}},
        {q:"The two neighbors don't talk to ___.", o:["each other","the others","another"], a:0, sub:"expressions",
         why:{pt:"Um ao outro: each other.", en:"To one another: each other."}},
        {q:"This apartment is small. ___, it's close to the subway.", o:["On the other hand","On another hand","On the others hand"], a:0, sub:"expressions",
         why:{pt:"Por outro lado = on the other hand.", en:"Expression: on the other hand."}},
        {q:"I've read this book, but I haven't read his ___ books.", o:["other","others","another"], a:0, sub:"other",
         why:{pt:"Other + plural: sem S.", en:"Other + plural: no S."}}
      ]},
    { id:"dialogue-medium", title:"Dialogue: At the Shoe Store", type:"gap", layout:"dialogue",
      instructions:{pt:"Complete o diálogo. Toque em uma lacuna e escolha a opção.", en:"Complete the dialogue. Tap a blank and choose an option."},
      scene:{pt:"Paula experimenta tênis numa loja do shopping.", en:"Paula is trying on sneakers at a store in the mall."},
      lines:[
        ["Clerk","How are those?"],
        ["Paula","The left one is fine, but [[1]] one is a little tight."],
        ["Clerk","Let me get you [[2]] pair. A size 38?"],
        ["Paula","Yes, please. And do you have them in [[3]] colors?"],
        ["Clerk","We have white and gray. [[4]] are sold out."],
        ["Paula","I'll try the gray ones. My sister has white ones, and some [[5]] friends of mine too."],
        ["Clerk","Here you go."],
        ["Paula","Perfect! Oh, and I need [[6]] two pairs of socks."],
        ["Clerk","They're on [[7]] side of the store, by the door."]
      ],
      bank:["the other","another","other","The others","others","an other","the another"],
      answers:{1:["the other"],2:["another","the other"],3:["other"],4:["The others"],5:["other"],6:["another"],7:["the other"]},
      sub:{1:"the other",2:"another",3:"other",4:"others",5:"other",6:"another",7:"the other"},
      why:{
        1:{pt:"O outro de dois: the other.", en:"The second of two: the other."},
        2:{pt:"Um par diferente, no singular: another.", en:"A different pair, singular: another."},
        3:{pt:"Other + plural: sem S.", en:"Other + plural: no S."},
        4:{pt:"Os outros do grupo, sem substantivo: the others.", en:"The rest of the group, no noun: the others."},
        5:{pt:"Other + plural: sem S.", en:"Other + plural: no S."},
        6:{pt:"Another + número + plural = mais.", en:"Another + number + plural = more."},
        7:{pt:"O outro lado (de dois): the other.", en:"The other side (of two): the other."}
      }},
    { id:"type-gap", rev:1, title:"Type the answer", type:"gap", input:"type", layout:"list",
      instructions:{pt:"Digite other, another, others ou the other.", en:"Type other, another, others or the other."},
      lines:[
        "Can I have [[1]] coffee, please?",
        "I have two brothers. One is a doctor, and [[2]] is a teacher.",
        "Some people like tea. [[3]] prefer coffee.",
        "Do you have any [[4]] colors?",
        "We help each [[5]].",
        "This shirt is too small. Do you have [[6]] one?",
        "Where are [[7]] students? Only three are here.",
        "I'll call you [[8]] day."
      ],
      answers:{1:["another"],2:["the other"],3:["Others"],4:["other"],5:["other"],6:["another"],7:["the other"],8:["another","some other"]},
      sub:{"1":"other","2":"other","3":"other","4":"other","5":"other","6":"other","7":"other","8":"other"},
      why:{
        1:{pt:"Mais um (singular): another.", en:"One more (singular): another."},
        2:{pt:"O outro (de dois): the other.", en:"The second of two: the other."},
        3:{pt:"Outros, sozinho (sem substantivo): others.", en:"Others, on its own."},
        4:{pt:"Antes de plural: other.", en:"Before a plural: other."},
        5:{pt:"Um ao outro: each other.", en:"Each other."},
        6:{pt:"Um outro (singular): another.", en:"A different one: another."},
        7:{pt:"Os outros (do grupo): the other + plural.", en:"The rest of the group: the other + plural."},
        8:{pt:"Outro dia (futuro): another day.", en:"Another day."}
      }},
    { id:"rewrite", rev:1, title:"Rewrite", type:"gap", input:"type", layout:"transform",
      instructions:{pt:"Escreva a frase em inglês. Digite a frase inteira.", en:"Write the sentence in English. Type the whole sentence."},
      lines:[
        {src:"Quero outra cerveja.", key:{pt:"EM INGLÊS", en:"IN ENGLISH"}, text:"[[1]]"},
        {src:"Eles se amam.", key:{pt:"EM INGLÊS", en:"IN ENGLISH"}, text:"[[2]]"},
        {src:"Onde está o outro sapato?", key:{pt:"EM INGLÊS", en:"IN ENGLISH"}, text:"[[3]]"},
        {src:"Você tem outras cores?", key:{pt:"EM INGLÊS", en:"IN ENGLISH"}, text:"[[4]]"},
        {src:"Alguns gostam, outros não.", key:{pt:"EM INGLÊS", en:"IN ENGLISH"}, text:"[[5]]"},
        {src:"Fica para outro dia.", key:{pt:"EM INGLÊS", en:"IN ENGLISH"}, text:"[[6]]"}
      ],
      answers:{1:["I want another beer","I would like another beer"],2:["They love each other","They love one another"],3:["Where is the other shoe?","Where's the other shoe"],4:["Do you have other colors?","Do you have any other colors?"],5:["Some like it, others don't","Some like it others don't","Some people like it, others don't","Some people like it others don't","Some like it, others do not","Some like it others do not","Some people like it, others do not","Some people like it others do not"],6:["Maybe another day","Let's leave it for another day","Another day","Some other time","Let's do it another day"]},
      why:{
        1:{pt:"Mais uma: another (uma palavra só).", en:"Another (one word)."},
        2:{pt:"Um ao outro: each other.", en:"Each other."},
        3:{pt:"O outro (de dois): the other.", en:"The other."},
        4:{pt:"Plural: other (sem S).", en:"Plural: other (no S)."},
        5:{pt:"Outros sozinho: others.", en:"Others on its own."},
        6:{pt:"Outro dia: another day.", en:"Another day."}
      }}
  ]
});
