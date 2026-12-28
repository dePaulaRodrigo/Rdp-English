// Teste de nivelamento (gramática). Cinco blocos, oito itens cada; cada item ligado a uma lição do mesmo nível.
// Regras (desenho de 07/12/2026): quatro opções, uma só correta (a = índice certo), sem pegadinhas,
// inglês americano, nenhum item dependente da diferença entre americano e britânico.
// Não mude a ordem nem o texto dos itens já publicados sem necessidade: os dados de calibração dependem deles.
addPlacement({
  blocks:[
    { l:"A1", items:[
      {q:"My sister ___ a nurse in Recife.", o:["is","are","am","be"], a:0, lesson:"to-be"},
      {q:"Paulo ___ to work by bus every day.", o:["goes","go","going","is go"], a:0, lesson:"present-simple"},
      {q:"Please be quiet. The baby ___.", o:["is sleeping","sleeping","are sleeping","sleep"], a:0, lesson:"present-continuous"},
      {q:"___ two banks on this street.", o:["There are","There is","It has","They are"], a:0, lesson:"there-be"},
      {q:"She's ___ engineer at a big company.", o:["an","a","some","one"], a:0, lesson:"articles"},
      {q:"\"___ you swim?\" — \"Yes, I can.\"", o:["Can","Do","Are","Does"], a:0, lesson:"can"},
      {q:"This is my brother. ___ name is Lucas.", o:["His","He","Him","Her"], a:0, lesson:"pronouns"},
      {q:"The class starts ___ eight o'clock.", o:["at","in","on","to"], a:0, lesson:"in-on-at-time"}
    ]},
    { l:"A2", items:[
      {q:"We ___ to Salvador last summer.", o:["went","go","have gone","goes"], a:0, lesson:"past-simple"},
      {q:"___ you ever been to Chile?", o:["Have","Did","Are","Do"], a:0, lesson:"present-perfect"},
      {q:"In the summer, Rio is ___ than São Paulo.", o:["hotter","more hot","the hottest","more hotter"], a:0, lesson:"comparatives"},
      {q:"\"It's cold in here.\" — \"I ___ close the window.\"", o:["will","am","do","going"], a:0, lesson:"will"},
      {q:"You ___ wear a seat belt. It's the law.", o:["have to","don't have to","has to","must to"], a:0, lesson:"have-to-must"},
      {q:"We don't have ___ bread. Can you buy some?", o:["any","some","many","a"], a:0, lesson:"some-any-few-little"},
      {q:"What ___ you doing at nine o'clock last night?", o:["were","did","are","was"], a:0, lesson:"past-continuous"},
      {q:"If it ___ tomorrow, we'll stay home.", o:["rains","will rain","rained","raining"], a:0, lesson:"first-conditional"}
    ]},
    { l:"B1", items:[
      {q:"When we got to the station, the train ___ ten minutes earlier.", o:["had left","has left","leaves","have left"], a:0, lesson:"past-perfect"},
      {q:"I'm exhausted. I ___ all morning.", o:["have been studying","am studying","have been study","was study"], a:0, lesson:"present-perfect-continuous"},
      {q:"This bridge ___ in 1890.", o:["was built","built","has built","is building"], a:0, lesson:"passive-voice"},
      {q:"If I ___ more free time, I would learn Japanese.", o:["had","have","would have","will have"], a:0, lesson:"second-conditional"},
      {q:"The woman ___ lives next door is a pilot.", o:["who","which","whose","what"], a:0, lesson:"relative-clauses"},
      {q:"Yesterday, Ana said she ___ tired.", o:["was","were","be","been"], a:0, lesson:"reported-speech"},
      {q:"I'm interested ___ a new language.", o:["in learning","to learn","in learn","on learning"], a:0, lesson:"ing-after-prepositions"},
      {q:"You're from Curitiba, ___?", o:["aren't you","isn't it","don't you","are you"], a:0, lesson:"question-tags"}
    ]},
    { l:"B2", items:[
      {q:"If we ___ earlier, we wouldn't have missed the flight.", o:["had left","left","would leave","have left"], a:0, lesson:"third-conditional"},
      {q:"I wish I ___ how to drive. Life would be much easier.", o:["knew","know","will know","have known"], a:0, lesson:"wish"},
      {q:"Her car isn't in the garage. She ___ already.", o:["must have left","must leave","can have left","should leave"], a:0, lesson:"modals-perfect"},
      {q:"My hair is too long. I'm going to ___ tomorrow.", o:["have it cut","have cut it","it cut","have it to cut"], a:0, lesson:"causative"},
      {q:"After ten years in Canada, she ___ the cold.", o:["is used to","used to","is use to","uses to"], a:0, lesson:"be-used-to"},
      {q:"My brother, ___ lives in Lisbon, is visiting us next week.", o:["who","that","which","whose"], a:0, lesson:"relative-clauses-2"},
      {q:"___ the report, she sent it to her manager.", o:["Having finished","Having finishing","Have finished","Finish"], a:0, lesson:"participle-clauses"},
      {q:"He asked me where ___.", o:["I lived","did I live","do I live","I do live"], a:0, lesson:"reported-questions"}
    ]},
    { l:"C1", items:[
      {q:"If I had accepted that job in 2020, I ___ in London now.", o:["would be living","would have lived","will be living","had lived"], a:0, lesson:"mixed-conditionals"},
      {q:"The committee insisted that the report ___ published before May.", o:["be","being","to be","been"], a:0, lesson:"subjunctive"},
      {q:"Never ___ such a beautiful sunset.", o:["have I seen","I have seen","I saw","did I saw"], a:0, lesson:"inversion"},
      {q:"___ I need right now is a long vacation.", o:["What","That","Which","It"], a:0, lesson:"cleft-sentences"},
      {q:"The plan is too expensive. ___, it would take years to finish.", o:["Moreover","Therefore","Otherwise","Instead"], a:0, lesson:"discourse-markers"},
      {q:"After a long meeting, the board finally ___ a decision.", o:["made","did","got","put"], a:0, lesson:"collocations"},
      {q:"The most appropriate opening for a formal email to Ms. Costa: ___", o:["Dear Ms. Costa,","Hey Ms. Costa!","Hi there,","What's up, Ms. Costa?"], a:0, lesson:"register"},
      {q:"\"Ele pretende viajar em março.\" → He ___ to travel in March.", o:["intends","pretends","attends","extends"], a:0, lesson:"false-friends"}
    ]}
  ]
});
