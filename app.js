/* CSP sem 'unsafe-inline': o HTML gerado não usa style="..."; usa data-css="...", aplicado aqui pelo CSSOM (permitido). */
const applyCss = n => { if(n.nodeType!==1) return; if(n.hasAttribute("data-css")) n.style.cssText = n.getAttribute("data-css"); n.querySelectorAll("[data-css]").forEach(e=>{ e.style.cssText = e.getAttribute("data-css"); }); };
new MutationObserver(ms=>{ for(const m of ms){ if(m.type==="attributes") applyCss(m.target); else m.addedNodes.forEach(applyCss); } })
  .observe(document.body, {childList:true, subtree:true, attributes:true, attributeFilter:["data-css"]});
/* ============================================================
   TEXTOS DA INTERFACE
   Para acrescentar um idioma: copie o bloco "pt", traduza e acrescente o código em UI_LANGS.
   ============================================================ */
const UI_LANGS = ["pt","en"];
const UI = { pt:{
  loading:"Carregando…", loadingLesson:"Carregando a lição…",
  loadFail:"Não foi possível carregar a lição. Verifique a conexão com a internet.", retry:"Tentar novamente", back:"Voltar",
  gateTitle:"<span class=\"hl\">Quatro palavras.</span> Nenhuma senha.", gateSub:"Seu código de quatro palavras em inglês guarda o seu progresso, sem login e sem e-mail.",
  newHere:"Primeira vez aqui? Comece por aqui.", newHereSub:"O site cria o seu código. Anote-o: é com ele que você volta ao seu progresso, em qualquer aparelho.", orWord:"ou",
  haveCode:"Já tem um código?", codePlaceholder:"ex.: piano tiger orbit honey", enter:"Entrar", entering:"Entrando…",
  firstTime:"Primeira vez?", generate:"Gerar meu código", generating:"Gerando…", anyDevice:"O mesmo código funciona em qualquer aparelho. Em computadores compartilhados, toque em Sair ao terminar.",
  codeWords:"O código tem 4 palavras.", codeNotFound:"Código não encontrado. Confira as 4 palavras.",
  serverDown:"Sem conexão com o servidor. Tente novamente em instantes.",
  tooManyTries:"Muitas tentativas com códigos inexistentes a partir desta conexão. Aguarde uma hora e tente novamente.",
  noNewCodes:"Não é possível gerar códigos novos neste momento. Tente novamente mais tarde.",
  offlineCached:"Sem conexão. Usando o progresso salvo neste aparelho.",
  offlineSaved:"Sem conexão. O progresso foi salvo neste aparelho e será enviado quando a internet voltar.",
  saveRejected:"O servidor recusou o envio do progresso. Ele continua salvo neste aparelho.",
  logoutPending:"Sem conexão: o progresso ainda não enviado fica neste aparelho e será enviado na próxima vez que você entrar com este código aqui.",
  newCodeTitle:"Guarde estas <span class=\"hl\">quatro palavras.</span>", newCodeSub:"Anote-as em algum lugar seguro. É com este código que você volta ao seu progresso. Quem tiver o código vê a sua sessão.",
  copyCode:"Copiar código", copy:"Copiar", noted:"Anotei, continuar", copied:"Código copiado.", copyFail:"Não foi possível copiar. Anote o código.",
  yourCode:"Seu código", showCode:"Mostrar código", hideCode:"Ocultar código", logout:"Sair", logoutNote:"Ao sair, o progresso continua guardado com este código.",
  mailTitle:"Quer receber o código por e-mail?", mailSub:"Opcional. Se você não marcar a opção abaixo, o e-mail serve só para enviar o código.", mailLabel:"Seu e-mail",
  mailNews:"Quero receber também novidades sobre inglês: conteúdos, e-books, workshops e webinars. Posso cancelar quando quiser.",
  mailSend:"Enviar", mailSending:"Enviando…", mailBad:"Confira o endereço de e-mail.",
  mailOk:"Código enviado. Se a mensagem não chegar em alguns minutos, verifique a caixa de spam.",
  mailOkNews:"Código enviado. Para receber as novidades, toque no link de confirmação que está na mensagem. Se ela não chegar em alguns minutos, verifique a caixa de spam.",
  mailNoNews:"Código enviado, mas não foi possível fazer a inscrição nas novidades. Tente novamente mais tarde.",
  mailLimit:"Limite de envios atingido. Anote o código e tente novamente mais tarde.", mailFail:"Não foi possível enviar agora. Anote o código.",
  mailPriv:"Como o e-mail é usado", confTitle:"Inscrição confirmada", confText:"Você receberá as novidades por e-mail. Toda mensagem traz um link para cancelar.", confBtn:"Ir para o site", confWait:"Confirmando a inscrição…", confBad:"Este link não é válido ou já venceu. Peça o código por e-mail outra vez, com a opção de novidades marcada.", confFail:"Não foi possível confirmar agora. Tente novamente em instantes.",
  gateSubMail:"Seu código de quatro palavras em inglês guarda o seu progresso, sem cadastro e sem senha.",
  moveMsg:"O Four Words vai mudar de endereço em breve, para <b>fourwordsenglish.com</b>. Guarde o seu código antes da mudança: será preciso digitá-lo no endereço novo. O progresso continua o mesmo.",
  moveCopy:"Copiar código", moveDone:"Já guardei",
  lessons:"Lições", lessonsSub:"Gramática praticada com o vocabulário da sua área.",
  welcomeTitle:"Bem-vindo ao Four Words",
  welcome1:"Pratique inglês com lições de gramática e leituras, cada uma com explicação e exercícios corrigidos na hora.",
  welcome2:"Seu progresso fica guardado no seu código: com ele, você continua em qualquer aparelho.",
  noStatsOn:"Este código não entra mais nas estatísticas.", noStatsOff:"Este código voltou a entrar nas estatísticas.",
  noStatsNote:"Código de professor: o uso dele não entra nas estatísticas.",
  themeDark:"Ativar o modo escuro", themeLight:"Ativar o modo claro",
  welcome3:"O site registra estatísticas anônimas de uso, sem o seu código nem o seu endereço de internet. Detalhes em Privacidade e termos de uso.",
  aboutShow:"Sobre o site", aboutHide:"Ocultar",
  daily:"Gramática", dailySub:"A gramática aplicada a situações do dia a dia: família, compras, viagens, restaurantes e planos.",
  sortBy:"Ordenar", sortBook:"Por tópico", sortLevel:"Por nível", otherLevels:"Outros",
  viewBy:"Exibir:", viewList:"Lista", viewCards:"Cartões", levelF:"Nível:", allLevels:"Todos", groupDone:"{d} de {n} concluídas",
  searchPh:"Buscar lição ou tópico", searchLabel:"Buscar lições", searchClear:"Limpar a busca",
  searchFound1:"1 lição encontrada.", searchFoundN:"{n} lições encontradas.", searchNone:"Nenhuma lição encontrada para “{q}”.",
  searchTip:"Tente uma palavra só, o nome da estrutura (ex.: present perfect) ou um nível (ex.: B1).", searchNoneLv:"Nenhuma lição neste nível.",
  content:"Conteúdo em inglês", contentSub:"Indicações de conteúdo original em inglês para praticar fora dos exercícios: leitura, áudio e vídeo. Os links levam aos sites oficiais.",
  pro:"Leitura", proSub:"Textos sobre profissões e interesses, cada um em quatro níveis, com exercícios e uma tarefa de escrita. Escolha um tema.",
  soon:"Em preparação", fieldEmpty:"Os exercícios desta área estão em preparação.", general:"Geral", nLesson1:"1 lição", nLessonN:"{n} lições", exDone:"{done} de {total} exercícios feitos",
  tabText:"Texto", tabGlossary:"Glossário", tabWriting:"Escrita", reread:"Reler o texto", textLevel:"Escolha o nível:",
  sources:"Fontes", promptTitle:"Prompt para a sua IA", promptHow:"Copie o prompt, cole-o no ChatGPT, no Gemini ou em outra IA e, logo abaixo, cole o seu texto.",
  copyPrompt:"Copiar o prompt", promptCopied:"Prompt copiado.", promptCopyFail:"Não foi possível copiar. Selecione o texto e copie à mão.",
  chooseTextLevel:"Escolha o nível do texto:",
  exercises:"Exercícios:", tabExpl:"Explicação", tabPractice:"Prática", tabVocab:"Vocabulário", explLang:"Idioma das explicações",
  correct:"Correto.", answered:"{n} de {total} respondidas", filled:"{n} de {total} preenchidas", check:"Corrigir respostas",
  missingItem1:"Há 1 item sem resposta; ele conta como erro.", missingItemN:"Há {n} itens sem resposta; eles contam como erros.",
  missingBlank1:"Há 1 lacuna sem resposta; ela conta como erro.", missingBlankN:"Há {n} lacunas sem resposta; elas contam como erros.",
  perfect:"Perfeito.", good:"Bom resultado. Revise os itens marcados em vermelho.", retryExpl:"Revisite a explicação e tente novamente.", redo:"Refazer",
  resetAsk:"↺ Apagar respostas e recomeçar", resetConfirm:"Apagar todas as suas respostas deste exercício?", cancel:"Cancelar", erase:"Apagar", erased:"Respostas apagadas.",
  listen:"Ouvir", playAll:"▶ Ouvir o diálogo inteiro", stopAll:"■ Parar", audioFail:"Não foi possível tocar o áudio.",
  showAnswers:"Revelar respostas certas", hideAnswers:"Mostrar minhas respostas",
  blank:"Lacuna {n}", also:"também aceito", chooseOption:"Escolha a opção", clear:"Limpar", close:"Fechar",
  progress:"Progressão", seeProgress:"Ver progressão", prevLesson:"← Lição anterior", nextLesson:"Próxima lição →", prevLessonShort:"← Anterior", nextLessonShort:"Próxima →", yourLevel:"Seu nível", nextStep:"Próximo passo", continueBtn:"Continuar", open:"Abrir",
  concluded:"Concluída", lessonDoneToast:"Lição concluída.", levelUpToast:"Parabéns: você passou para o nível {l}.",
  progSub:"A trilha sugere a próxima lição de acordo com o seu nível. Ela não trava nada: você pode abrir qualquer lição.",
  progRule:"Uma lição está concluída quando cada exercício dela tem melhor nota de pelo menos 70%. Você passa ao nível seguinte ao concluir 80% das lições do nível atual.",
  chooseLevel:"Mudar o nível:", levelNoteDefault:"Sem teste de nivelamento, você começa no A1. Se já estudou inglês, escolha o seu nível.",
  levelChosen:"Nível alterado para {l}.",
  plTitle:"Teste de nível", plIntroSub:"Um teste de gramática opcional, com até 40 questões do A1 ao C1. No final, você recebe uma sugestão de nível, as lições em que deve focar e o próximo passo.",
  plStep1:"São cinco blocos de 8 questões, do mais fácil ao mais difícil.", plStep2:"Responda sem consultar nada. Se não souber, deixe em branco: questões em branco contam como erro.",
  plStep3:"Você pode parar e continuar depois, em qualquer aparelho.", plStep4:"Leva cerca de 15 minutos.",
  plStart:"Começar o teste", plResume:"Continuar o teste", plBlock:"Bloco {n} de 5", plAnswered:"{n} de 8 respondidas",
  plNextBlock:"Próximo bloco", plFinish:"Ver resultado", plLeave:"Sair e continuar depois",
  plWarnTitle:"Daqui para a frente, o teste estará além do seu nível atual.", plWarnSub:"Neste bloco, você acertou {c} de 8. Quer continuar mesmo assim ou parar aqui?",
  plContinue:"Continuar mesmo assim", plStop:"Parar aqui e ver o resultado",
  plResultTitle:"Seu resultado", plSuggested:"Nível sugerido", plEstimate:"Estimativa feita a partir de {n} questões de gramática, em {date}. Não é um certificado.",
  plAllPassed:"Você foi bem em todos os blocos e domina a gramática do teste. O C1 é o nível mais alto que o site trabalha a fundo.",
  plScore:"{c} de 8", plNotTaken:"não feito", plFocus:"Para focar", plFocusSub:"As lições dos itens que você errou, até o seu nível, das mais básicas para as mais avançadas.",
  plFocusNone:"Você não errou nenhum item até o seu nível.", plAccept:"Começar no {l}", plAccepted:"Seu nível agora é {l}.",
  plAcceptedNote:"Você já está no {l} a partir deste resultado.", plRedo:"Refazer o teste", plRedoTitle:"Quer medir de novo?", plRedoSub:"Um novo teste substitui este resultado. O seu nível atual só muda se você aceitar a nova sugestão.",
  plCardTitle:"Descubra o seu nível", plCardSub:"Um teste de gramática opcional, de cerca de 15 minutos, sugere por onde começar e em que focar.",
  plCardResume:"Você tem um teste de nível em andamento.", plLast:"Último teste de nível ({date}): nível sugerido {l}.", plSeeResult:"Ver resultado",
  plInvite:"Opcional: faça o teste de nível (cerca de 15 minutos) para saber por onde começar.", plInviteBtn:"Fazer o teste de nível",
  plLoadFail:"Não foi possível carregar o teste. Verifique a conexão com a internet.",
  toNext:"Para passar ao {next}: concluir {need} das {total} lições do {lv}. Faltam {left}.", toNext1:"Para passar ao {next}: concluir {need} das {total} lições do {lv}. Falta 1.",
  toC2:"Para chegar ao C2: concluir {need} das {total} lições do C1 e todas as lições do C2.",
  levelTop:"Você está no nível mais alto da trilha.",
  recTitle:"Próxima lição recomendada", recSub:"A primeira lição do seu nível que você ainda não começou, na ordem do livro.",
  recSubOther:"Você já começou todas as lições do seu nível. Esta é a primeira ainda não começada de outro nível.",
  recNone:"Você já começou todas as lições da trilha.",
  allDone:"Você concluiu todas as lições do seu nível. Veja abaixo as lições para revisar.",
  byLevel:"Por nível", lessonsDone:"{done} de {total} lições concluídas", lessonsDone1:"{done} de 1 lição concluída", current:"atual",
  toReview:"Para revisar", toReviewSub:"Lições começadas e ainda não concluídas.", exPassed:"{n} de {total} exercícios com 70% ou mais",
  behind:"Lições de níveis anteriores ainda não concluídas ({n})", reviewNone:"Nenhuma lição para revisar.",
  howToUse:"Como usar:", contentNote:"Os níveis vão de A1 (básico) a C1 (avançado). Os links abrem os sites em outra aba; eles têm regras de privacidade próprias. Lista revisada em {d}.",
  footContent:"Conteúdo em inglês", footPrivacy:"Privacidade e termos de uso", privacyPtOnly:"", siteLang:"Idioma do site",
  settings:"Configurações", themeLbl:"Tema", themeL:"Claro", themeD:"Escuro", codeOnScreen:"Código", codeHid:"Oculto", codeVis:"Visível",
  dailyShort:"Gramática", proShort:"Leitura", contentShort:"Conteúdo", nShown1:"1 lição", nShownN:"{n} lições", nText1:"1 texto", nTextN:"{n} textos", nTopicN:"{n} temas", eraRecent:"Recente", eraHist:"Histórico", eraTip:"Recente: dos últimos 15 anos."
},
en:{
  loading:"Loading…", loadingLesson:"Loading the lesson…",
  loadFail:"The lesson could not be loaded. Check your internet connection.", retry:"Try again", back:"Back",
  gateTitle:"<span class=\"hl\">Four words.</span> No password.", gateSub:"Your four-word code keeps your progress, with no login and no email.",
  newHere:"First time here? Start here.", newHereSub:"The site creates your code. Write it down: it is how you get back to your progress, on any device.", orWord:"or",
  haveCode:"Already have a code?", codePlaceholder:"e.g. piano tiger orbit honey", enter:"Enter", entering:"Entering…",
  firstTime:"First time?", generate:"Create my code", generating:"Creating…",
  anyDevice:"The same code works on any device. On shared computers, tap Log out when you finish.",
  codeWords:"The code has 4 words.", codeNotFound:"Code not found. Check the 4 words.",
  serverDown:"No connection to the server. Try again in a moment.",
  tooManyTries:"Too many attempts with codes that do not exist from this connection. Wait an hour and try again.",
  noNewCodes:"New codes cannot be created right now. Try again later.",
  offlineCached:"No connection. Using the progress saved on this device.",
  offlineSaved:"No connection. Your progress was saved on this device and will be sent when the internet is back.",
  saveRejected:"The server refused your progress. It is still saved on this device.",
  logoutPending:"No connection: the progress not yet sent stays on this device and will be sent the next time you enter this code here.",
  newCodeTitle:"Keep these <span class=\"hl\">four words.</span>",
  newCodeSub:"Write them down somewhere safe. They are how you get back to your progress. Anyone with the code can see your session.",
  copyCode:"Copy code", copy:"Copy", noted:"I wrote it down, continue", copied:"Code copied.", copyFail:"Could not copy. Write the code down.",
  yourCode:"Your code", showCode:"Show code", hideCode:"Hide code", logout:"Log out", logoutNote:"After you log out, your progress stays saved with this code.",
  mailTitle:"Would you like the code by email?", mailSub:"Optional. If you leave the box below unticked, the address is used only to send the code.", mailLabel:"Your email",
  mailNews:"I would also like news about English: new content, ebooks, workshops and webinars. I can unsubscribe at any time.",
  mailSend:"Send", mailSending:"Sending…", mailBad:"Check the email address.",
  mailOk:"Code sent. If the message does not arrive in a few minutes, check your spam folder.",
  mailOkNews:"Code sent. To receive the news, tap the confirmation link in the message. If it does not arrive in a few minutes, check your spam folder.",
  mailNoNews:"Code sent, but the news subscription failed. Try again later.",
  mailLimit:"Sending limit reached. Write the code down and try again later.", mailFail:"The message could not be sent now. Write the code down.",
  mailPriv:"How the address is used", confTitle:"Subscription confirmed", confText:"You will receive the news by email. Every message has an unsubscribe link.", confBtn:"Go to the site", confWait:"Confirming your subscription…", confBad:"This link is not valid or has expired. Ask for the code by email again, with the news option ticked.", confFail:"The subscription could not be confirmed now. Try again in a moment.",
  gateSubMail:"Your four-word code in English keeps your progress, with no sign-up and no password.",
  moveMsg:"Four Words is moving soon to <b>fourwordsenglish.com</b>. Save your code before the move: you will need to enter it at the new address. Your progress stays the same.",
  moveCopy:"Copy code", moveDone:"I saved it",
  lessons:"Lessons", lessonsSub:"Grammar practice with the vocabulary of your field.",
  welcomeTitle:"Welcome to Four Words",
  welcome1:"Practice English with grammar lessons and readings, each with an explanation and exercises corrected instantly.",
  welcome2:"Your progress is saved with your code: use it to continue on any device.",
  noStatsOn:"This code is no longer included in the statistics.", noStatsOff:"This code is included in the statistics again.",
  noStatsNote:"Teacher code: its use is not included in the statistics.",
  themeDark:"Turn on dark mode", themeLight:"Turn on light mode",
  welcome3:"The site records anonymous usage statistics, without your code or your internet address. Details in Privacy and terms of use.",
  aboutShow:"About the site", aboutHide:"Hide",
  daily:"Grammar", dailySub:"Grammar applied to everyday situations: family, shopping, travel, restaurants and plans.",
  sortBy:"Sort", sortBook:"By topic", sortLevel:"By level", otherLevels:"Other",
  viewBy:"Show:", viewList:"List", viewCards:"Cards", levelF:"Level:", allLevels:"All", groupDone:"{d} of {n} completed",
  searchPh:"Search lessons or topics", searchLabel:"Search lessons", searchClear:"Clear the search",
  searchFound1:"1 lesson found.", searchFoundN:"{n} lessons found.", searchNone:"No lessons found for “{q}”.",
  searchTip:"Try a single word, the name of the structure (e.g. present perfect) or a level (e.g. B1).", searchNoneLv:"No lessons at this level.",
  content:"English content", contentSub:"Original content in English to practice outside the exercises: reading, audio and video. The links go to the official websites.",
  pro:"Reading", proSub:"Texts about professions and interests, each in four levels, with exercises and a writing task. Choose a topic.",
  soon:"Coming soon", fieldEmpty:"The exercises for this field are being prepared.", general:"General",
  nLesson1:"1 lesson", nLessonN:"{n} lessons", exDone:"{done} of {total} exercises done",
  chooseTextLevel:"Choose the text level:", explLang:"Language", correct:"Correct.",
  seeProgress:"See progress", yourLevel:"Your level", nextStep:"Next step", continueBtn:"Continue", open:"Open",
  progSub:"The path suggests the next lesson for your level. It does not lock anything: you can open any lesson.",
  progRule:"A lesson is complete when each of its exercises has a best score of at least 70%. You move up a level when you complete 80% of the lessons at your current level.",
  chooseLevel:"Change level:", levelNoteDefault:"Without a placement test, you start at A1. If you have studied English before, choose your level.",
  levelChosen:"Level changed to {l}.",
  plTitle:"Placement test",
  plIntroSub:"An optional grammar test with up to 40 questions from A1 to C1. At the end, you get a suggested level, the lessons to focus on and your next step.",
  plStep1:"There are five blocks of 8 questions, from easiest to hardest.",
  plStep2:"Answer without looking anything up. If you do not know, leave it blank: blank questions count as wrong.",
  plStep3:"You can stop and continue later, on any device.", plStep4:"It takes about 15 minutes.",
  plStart:"Start the test", plResume:"Continue the test", plBlock:"Block {n} of 5", plAnswered:"{n} of 8 answered",
  plNextBlock:"Next block", plFinish:"See result", plLeave:"Leave and continue later",
  plWarnTitle:"From here on, the test will be above your current level.",
  plWarnSub:"In this block, you got {c} of 8 right. Do you want to continue anyway or stop here?",
  plContinue:"Continue anyway", plStop:"Stop here and see the result",
  plResultTitle:"Your result", plSuggested:"Suggested level",
  plEstimate:"Estimate based on {n} grammar questions, on {date}. It is not a certificate.",
  plAllPassed:"You did well in every block and have a good command of the grammar in the test. C1 is the highest level the site covers in depth.",
  plScore:"{c} of 8", plNotTaken:"not taken", plFocus:"Focus on",
  plFocusSub:"The lessons for the items you got wrong, up to your level, from the most basic to the most advanced.",
  plFocusNone:"You did not get any item wrong up to your level.",
  plAccept:"Start at {l}", plAccepted:"Your level is now {l}.", plAcceptedNote:"You are already at {l} based on this result.",
  plRedo:"Take the test again", plRedoTitle:"Want to measure again?", plRedoSub:"A new test replaces this result. Your current level only changes if you accept the new suggestion.", plCardTitle:"Find your level",
  plCardSub:"An optional grammar test of about 15 minutes suggests where to start and what to focus on.",
  plCardResume:"You have a placement test in progress.", plLast:"Last placement test ({date}): suggested level {l}.",
  plSeeResult:"See result", plInvite:"Optional: take the placement test (about 15 minutes) to find out where to start.",
  plInviteBtn:"Take the placement test", plLoadFail:"The test could not be loaded. Check your internet connection.",
  toNext:"To move up to {next}: complete {need} of the {total} {lv} lessons. {left} to go.",
  toNext1:"To move up to {next}: complete {need} of the {total} {lv} lessons. 1 to go.",
  toC2:"To reach C2: complete {need} of the {total} C1 lessons and all C2 lessons.",
  levelTop:"You are at the highest level of the path.",
  recTitle:"Recommended next lesson", recSub:"The first lesson at your level that you have not started yet, in book order.",
  recSubOther:"You have started every lesson at your level. This is the first one not yet started at another level.",
  recNone:"You have started every lesson on the path.",
  allDone:"You have completed every lesson at your level. See the lessons to review below.",
  byLevel:"By level", lessonsDone:"{done} of {total} lessons completed", lessonsDone1:"{done} of 1 lesson completed", current:"current",
  toReview:"To review", toReviewSub:"Lessons started and not yet completed.", exPassed:"{n} of {total} exercises at 70% or more",
  behind:"Lessons from earlier levels not yet completed ({n})", reviewNone:"No lessons to review.",
  howToUse:"How to use:", contentNote:"Levels go from A1 (basic) to C1 (advanced). The links open the websites in another tab; they have their own privacy rules. List reviewed on {d}.",
  footContent:"English content", footPrivacy:"Privacy and terms of use", privacyPtOnly:"This page is available in Portuguese only.", siteLang:"Site language",
  settings:"Settings", themeLbl:"Theme", themeL:"Light", themeD:"Dark", codeOnScreen:"Code", codeHid:"Hidden", codeVis:"Visible",
  dailyShort:"Grammar", proShort:"Reading", contentShort:"Content", nShown1:"1 lesson", nShownN:"{n} lessons", nText1:"1 text", nTextN:"{n} texts", nTopicN:"{n} topics", eraRecent:"Recent", eraHist:"Historical", eraTip:"Recent: from the last 15 years."
}
};
/* Idioma do site (08/12/2026): um só para a interface e para as lições, escolhido no cabeçalho ou na lição.
   Fica nos dados do código (prefs.lang) e, antes da entrada, no aparelho (localStorage "fw_lang"). */
function savedLang(){ try{ return localStorage.getItem("fw_lang"); }catch(e){ return null; } }
function uiLang(){
  const pr = (S.data && S.data.prefs) || {};
  for(const l of [pr.lang, pr.ui, savedLang()]) if(UI_LANGS.includes(l)) return l;
  return UI_LANGS[0];
}
function setLang(l){
  if(!UI_LANGS.includes(l)) return;
  try{ localStorage.setItem("fw_lang", l); }catch(e){}
  if(S.data){ S.data.prefs = Object.assign({}, S.data.prefs, {lang:l}); persist(S.data.prefs); }
  document.documentElement.lang = l==="en" ? "en" : "pt-BR";
  track("lang",{l:(S.lesson && location.hash.replace("#","")===S.lesson.id) ? S.lesson.id : "site", g:l});
  const y = window.scrollY; route(); window.scrollTo(0, y);
}
const ICON_GEAR = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M4 7h10M18 7h2M4 17h4M12 17h8"/><circle cx="16" cy="7" r="2"/><circle cx="10" cy="17" r="2"/></svg>';
const ICON_KEY = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="8" cy="15" r="4"/><path d="M11 12l9-9M17 6l3 3M15 8l2 2"/></svg>';
/* Menu de configurações no cabeçalho (16/12/2026): idioma, tema e código na tela, num só botão. */
function segBtns(key, opts, cur){ return `<div class="seg" role="group">${opts.map(([v,txt])=>`<button type="button" data-${key}="${v}" class="${cur===v?"on":""}" aria-pressed="${cur===v}">${txt}</button>`).join("")}</div>`; }
function renderMenu(){
  const m = $("#setMenu"), b = $("#setBtn"); if(!m || !b) return;
  b.innerHTML = ICON_GEAR; b.setAttribute("aria-label", t("settings")); b.title = t("settings");
  if(m.hidden) return;
  const th = document.documentElement.dataset.theme==="dark" ? "dark" : "light";
  m.innerHTML = `<div class="setrow"><span>${t("siteLang")}</span>${segBtns("l", UI_LANGS.map(k=>[k,k.toUpperCase()]), uiLang())}</div>
    <div class="setrow"><span>${t("themeLbl")}</span>${segBtns("th", [["light",t("themeL")],["dark",t("themeD")]], th)}</div>
    ${S.code ? `<div class="setrow"><span>${t("codeOnScreen")}</span>${segBtns("cs", [["0",t("codeHid")],["1",t("codeVis")]], codeShown?"1":"0")}</div>` : ""}`;
  m.querySelectorAll("[data-l]").forEach(x=> x.onclick = () => setLang(x.dataset.l));
  m.querySelectorAll("[data-th]").forEach(x=> x.onclick = () => { if(x.dataset.th!==th) toggleTheme(); });
  m.querySelectorAll("[data-cs]").forEach(x=> x.onclick = () => { if((x.dataset.cs==="1")!==codeShown) toggleCode(); });
}
function openMenu(on){ const m = $("#setMenu"); m.hidden = !on; $("#setBtn").setAttribute("aria-expanded", String(on)); renderMenu(); }
/* Aviso da mudança de endereço (28/12/2026): só no endereço antigo e só para quem está com um código aberto. Apagar depois da mudança. */
function renderMove(){
  let done = false; try{ done = localStorage.getItem("fw_move")==="1"; }catch(e){}
  let b = $("#moveBar");
  if(!S.code || done || !/\.github\.io$/.test(location.hostname)){ if(b) b.remove(); return; }
  if(!b){ b = document.createElement("div"); b.id = "moveBar"; b.className = "movebar"; b.setAttribute("role","status"); app.before(b); }
  b.innerHTML = `<p>${t("moveMsg")}</p><div class="row"><button class="btn" id="mvCopy" type="button">${t("moveCopy")}</button><button class="btn plain" id="mvDone" type="button">${t("moveDone")}</button></div>`;
  $("#mvCopy").onclick = copyCode;
  $("#mvDone").onclick = () => { try{ localStorage.setItem("fw_move","1"); }catch(e){} b.remove(); };
}
function renderChrome(){
  renderMenu(); renderMove();
  const f = $("#foot"); if(f) f.innerHTML = `<a href="#conteudo">${t("footContent")}</a><a href="#privacidade">${t("footPrivacy")}</a>`;
}
function t(key, vars){
  let s = (UI[uiLang()]||{})[key] ?? UI.pt[key] ?? key;
  if(vars) for(const k in vars) s = s.split("{"+k+"}").join(vars[k]);
  return s;
}

/* ============================================================
   CONTEÚDO
   ============================================================ */
/* O catálogo (lessons/catalog.js) traz só o resumo de cada lição.
   O conteúdo completo de cada uma fica em lessons/<id>.js e só é baixado quando o aluno abre a lição. */
const LOADED = {}, pending = {};
function addLesson(o){ LOADED[o.id] = o; if(pending[o.id]){ pending[o.id].res(o); delete pending[o.id]; } }
function loadLesson(meta){
  if(LOADED[meta.id]) return Promise.resolve(LOADED[meta.id]);
  if(pending[meta.id]) return pending[meta.id].p;
  let res, rej; const p = new Promise((a,b)=>{ res=a; rej=b; });
  pending[meta.id] = {p, res};
  const sc = document.createElement("script");
  sc.src = `lessons/${meta.id}.js?v=${meta.v}`;
  sc.onerror = () => { delete pending[meta.id]; sc.remove(); rej(new Error("load")); };
  document.head.appendChild(sc);
  return p;
}

/* ============================================================
   SESSÃO POR CÓDIGO (Supabase; cópia de segurança neste navegador)
   ============================================================ */
/* 994 palavras desde 17/12/2026 (antes 148): cerca de 976 bilhões de códigos possíveis. Códigos antigos continuam valendo (o site não confere a lista na entrada). */
const WORDS = "acorn airport airship almond alpaca amber anchor ant antelope antenna anvil apple apricot apron arch armchair attic autumn avocado axle backpack badge badger bag bagel baguette baker bakery balcony bale ball ballad balloon bamboo banana banjo banner barber barge barley barn barrel basil basin basket bathrobe battery bay beach beacon bead beam bean bear beard beaver bed bee beetle beetroot bell belt bench beret berry bib bicycle bike birch bird biscuit bison blanket blaze blender blimp blossom blouse blueberry bolt bonnet book bookcase bookmark boot booth bottle boulder bouquet bow bowl box bracelet branch brass bread breeze brick bridge brim bronze brooch brook broom brownie brush bubble bucket buckle buffalo builder bumblebee bun bundle bunny burger burrito bus bush butcher butter buttercup butterfly button cabbage cabin cabinet cable cactus cafe cage cake calendar calf camel camera camp canary candle cane canoe canopy canvas canyon cap cape captain caramel card cardigan cargo carol carousel carpenter carpet carriage carrot cart carton cartoon cashew cask castle cat catfish cattle cave cedar celery cellar cello cereal chain chair chalk charger chart cheese cheetah chef cherry chest chestnut chick chicken chime chimney chipmunk chisel chocolate chorus cider cinder cinema circus city clam clarinet clay cliff clinic cloak clock cloud clover coach coal coast coat cobalt cocoa coconut coffee coin collar colt comb comet compass concert cone cook cookie copper coral cord cork corn cot cottage cotton couch cove cow crab cracker crate crayon cream creek crest cricket crown crumb crust crystal cub cucumber cuff cup cupboard cupcake curtain cushion daisy dancer dandelion dart dawn deer denim dentist desert desk dessert dial diary dice dock doctor dog doll dolphin dome domino donkey donut door doorway dough dove dragon dragonfly drawer dress driver driveway drum dryer duck duet dumpling dune dusk duvet eagle earring easel echo egg eggplant elephant elk ember emerald engine envelope eraser espresso fabric factory falcon fan farm farmer faucet feast feather fence fender fern ferret ferry festival fiddle field fig fin finch firefly fish fisher flag flake flame flamingo flask fleece flint flipper flock flower fluff flute foal foam folder forest fork fort fossil fountain fox frame freezer fridge fringe frisbee frog funnel fur gadget galaxy gale gallery garage garden gardener garland garlic gazelle gear gecko gelato gem geyser gift ginger giraffe glacier glaze glider globe glove glow glue goat goblet goggles gold goldfish goose gorilla gown grain granite granola grape grass gravel grill grove guide guitar gust gym hairpin hall hallway hammer hammock hamper hamster handle hanger harbor hare harmony harp harvest hat hatch hawk hay hazel hazelnut headband hearth hedge hedgehog helm hen herb heron highway hill hilltop hippo hive hobby holiday honey hoodie hook hoop horizon horse hose hospital hotel house hut inch ink iris iron island ivy jacket jade jaguar jam jar jasmine jeans jeep jellyfish jet jewel jigsaw journal joystick jug juice jungle kangaroo kayak kernel ketchup kettle key keyboard kiosk kitchen kite kitten kiwi koala lab lace ladder lagoon lake lamb lamp lane lantern laptop lark lasso lava lavender lawn leaf leash ledge legend lemon lemonade lens leopard lettuce library lid lily lime linen lion lizard llama loaf lobby lobster lock locker locket lodge loft lollipop loom lotion lotus lumber lunch lunchbox lyric magnet magnolia magpie mall manatee mango map maple marble marigold market marsh mast mat mattress meadow meatball medal melody melon metal meteor microwave milkshake mill mint mirror moat monkey moon moose mop mosaic moss motel mound mountain muffin mug mule mural museum mushroom music nail napkin necklace nectar needle nest net noodle nook notebook notepad novel nugget nurse nut nutmeg oak oar oasis oat oatmeal ocean octopus office olive onion opal opera orange orbit orca orchard orchid organ ostrich otter oven overcoat owl oyster paddle pagoda pail paint painter palace palette palm pan pancake panda panther pantry papaya paper parade parcel park parrot parsley pasta pastry patio pea peach peacock peak peanut pear pearl pebble pecan pedal peel pelican pen pencil pendant penguin pepper perch petal piano picnic pie pier pig pigeon pillar pillow pilot pine pineapple pipe pizza plane planet plank plant plate plaza plum plumber plume pocket pod poem poet poetry pond pony poodle pool popcorn poppy popsicle porch port portrait postcard poster potato potter pouch powder prairie pretzel prism pudding pulley pumpkin puppy puzzle quartz quill quilt rabbit raccoon radio radish raft railway rain rainbow raincoat raisin rake ranch raspberry recipe reed reef reindeer rhino ribbon rice riddle ridge rim ring river riverbank robe robin rock rocket roof rooftop rooster rope rose rosemary rover ruby rudder rug sack saddle safari sail sailboat sailor salad salmon salsa sandal sandbox sandwich satellite satin sauce saucer savanna scarf school scientist scissors scone scooter screen scroll seashore season seed sesame shack shawl shed sheep shelf shell shepherd shirt shoe shop shore shovel shrimp shrub sidewalk silk silver singer sink skate sketch skillet skirt slate sled sleeve slipper slope sloth smoothie snack sneaker snorkel snow snowboard sock sofa song soup spade spark sparrow spatula spice spinach sponge spool spoon spout spring spruce square squirrel stable stadium stairway stamp star starfish station statue stew sticker stingray stitch stone stool stork story stove straw stream street studio stump subway suitcase summer sun sundae sunflower sunrise sunset surfboard sushi swamp swan sweater swing symbol syrup table tablet taco tailor tangerine tart tassel taxi tea teacher teacup teapot telescope tent theater thorn thread thyme ticket tide tiger tile timber toast toaster toffee tofu tomato torch tortilla tote towel tower town toy tractor trail train tray tree treehouse tripod trivia trolley trophy trout truck trumpet trunk tub tuba tulip tuna tune tunnel turkey turnip turtle twig ukulele umbrella valley van vanilla vapor vase velvet vest village vine vinegar vineyard violet violin visor volcano voyage wafer waffle wagon wallet walnut walrus wand wardrobe watch waterfall wave wax whale wheat wheel whisk whistle wick wig willow wind windmill window winter wire wolf wood wool wreath wrench wristband yacht yak yard yarn yogurt yolk zebra zinc zipper zoo".split(" ");
/* Cópia local: { [hash do código]: {d: dados, dirty: true se ainda não foi enviada ao servidor} }.
   O código em si não fica guardado aqui; só em LAST_KEY, enquanto a sessão está aberta. */
const STORE_KEY = "englishPractice.sessions.v2";
const OLD_STORE_KEY = "englishPractice.sessions.v1";
const LAST_KEY = "englishPractice.lastCode.v1";
let memStore = {};
function loadAll(){ try{ const v = JSON.parse(localStorage.getItem(STORE_KEY)||"{}"); return (v && typeof v==="object") ? v : {}; }catch(e){ return memStore; } }
function saveAll(all){ memStore = all; try{ localStorage.setItem(STORE_KEY, JSON.stringify(all)); }catch(e){} }
function localGet(hash){ const e = loadAll()[hash]; return e && typeof e==="object" ? e : null; }
function localPut(hash, d, dirty){ const all = loadAll(); all[hash] = {d, dirty: !!dirty}; saveAll(all); }
function localDel(hash){ const all = loadAll(); delete all[hash]; saveAll(all); }
/* Versão anterior guardava os dados pelo código em texto: converte para o hash e apaga. */
async function migrateOldStore(){
  let old; try{ old = JSON.parse(localStorage.getItem(OLD_STORE_KEY)||"null"); }catch(e){ return; }
  if(!old || typeof old!=="object") return;
  for(const c of Object.keys(old)){ if(!localGet(await hashCode(c))) localPut(await hashCode(c), old[c], true); }
  try{ localStorage.removeItem(OLD_STORE_KEY); }catch(e){}
}
function getLast(){ try{ return localStorage.getItem(LAST_KEY); }catch(e){ return null; } }
function setLast(c){ try{ c ? localStorage.setItem(LAST_KEY,c) : localStorage.removeItem(LAST_KEY); }catch(e){} }
function normCode(s){ return (s||"").toLowerCase().replace(/[^a-z\s-]/g," ").split(/[\s-]+/).filter(Boolean).join(" "); }
const SB_URL = "https://xmvjxzqpwnwxjouxaoar.supabase.co";
const SB_KEY = "sb_publishable_FKNyXJrsHPjt0dHnn_rsBQ_HVb2ipA_";
async function rpc(fn, args, keepalive){
  const body = JSON.stringify(args);
  const r = await fetch(`${SB_URL}/rest/v1/rpc/${fn}`, {method:"POST", headers:{"apikey":SB_KEY,"Content-Type":"application/json"}, body,
    keepalive: !!keepalive && body.length < 60000});
  if(!r.ok){
    /* Limites do banco (supabase-protecao.sql) chegam como "limite: ..." */
    let msg = "HTTP "+r.status;
    try{ const j = await r.json(); if(j && j.message) msg = j.message; }catch(e){}
    const err = new Error(msg); err.limit = /^limite:/.test(msg); throw err;
  }
  const txt = await r.text(); return txt ? JSON.parse(txt) : null;
}
async function hashCode(c){
  const b = await crypto.subtle.digest("SHA-256", new TextEncoder().encode("english-practice:"+c));
  return [...new Uint8Array(b)].map(x=>x.toString(16).padStart(2,"0")).join("");
}
async function newCode(){
  const rnd = n => { const a = new Uint32Array(1); crypto.getRandomValues(a); return a[0] % n; };
  for(let i=0;i<5;i++){
    const c = [0,1,2,3].map(()=>WORDS[rnd(WORDS.length)]).join(" ");
    if(await rpc("create_session", {p_hash: await hashCode(c)})) return c;
  }
  throw new Error("não foi possível gerar um código");
}

/* ---------- Estatísticas anônimas ----------
   Só contadores (supabase-estatisticas.sql): nenhum código, hash ou endereço é enviado.
   Campos: k tipo · l lição · x exercício · i item · d detalhe · ok 1 certo/2 errado · s nota % · t segundos · g idioma · v aparelho */
const STQ = []; let stTimer = null;
const DEVICE = (window.matchMedia && matchMedia("(pointer:coarse)").matches) || innerWidth < 700 ? "celular" : "computador";
/* Código do professor (marcado com #nao-contar): nada do que ele faz entra nas estatísticas. */
const noStats = () => !!(S.data && S.data.prefs && S.data.prefs.noStats);
function track(k, o){
  if(noStats()) return;
  const e = Object.assign({k, v:DEVICE}, o||{});
  if(S.lesson && e.l && !e.g) e.g = S.lang;
  STQ.push(e);
  if(STQ.length >= 40) flushStats(); else if(!stTimer) stTimer = setTimeout(flushStats, 60000);
}
function flushStats(leaving){
  clearTimeout(stTimer); stTimer = null;
  if(!STQ.length) return;
  rpc("log_events", {p_events: STQ.splice(0, 60)}, leaving).catch(()=>{});
  if(STQ.length) stTimer = setTimeout(flushStats, 5000);
}
document.addEventListener("visibilitychange", () => { if(document.visibilityState==="hidden") flushStats(true); });
/* Abertura de exercício: conta uma vez por visita ao exercício e marca o início, para o tempo de conclusão. */
function trackEx(l, ex){
  const key = l.id+"/"+ex.id;
  if(S.exKey===key) return;
  S.exKey = key; S.exStart = Date.now();
  track("ex", {l:l.id, x:ex.id});
}
function trackDone(l, ex, p){
  const [c,tot] = exScore(ex,p);
  track("done", {l:l.id, x:ex.id, s: tot ? Math.round(100*c/tot) : 0, t: S.exStart ? Math.min(3600, Math.round((Date.now()-S.exStart)/1000)) : 0});
}

const S = { lang:"en", code:null, hash:null, data:null, lesson:null, ex:0, tab:"ex", activeBlank:null, dirty:false, rev:0 };

/* Visibilidade do código na tela (para gravar vídeos ou usar o site diante de outras pessoas).
   Começa oculto; volta a ficar oculto ao recarregar a página ou mudar de página. Não fica salvo em lugar nenhum. */
let codeShown = false;
const CODE_MASK = "•••• •••• •••• ••••";
const codeText = () => codeShown ? S.code : CODE_MASK;
function codeBox(){ return `<div class="bigcode${codeShown?"":" masked"}" data-code>${esc(codeText())}</div>`; }
function codeToggleBtn(){ return `<button class="btn plain" data-codetoggle type="button">${t(codeShown?"hideCode":"showCode")}</button>`; }
/* Atualiza tudo o que mostra o código: cabeçalho, caixas grandes e botões de mostrar/ocultar. */
function refreshCode(){
  const p = $("#codepill");
  if(p){ if(S.code){ p.hidden=false; p.innerHTML = ICON_KEY + (codeShown ? `<span>${esc(S.code)}</span>` : `<span class="mfull">${CODE_MASK}</span><span class="mshort">••••</span>`); p.title = t("yourCode"); p.setAttribute("aria-label", t("yourCode")); } else p.hidden=true; }
  renderMenu();
  document.querySelectorAll("[data-code]").forEach(b => { b.textContent = codeText(); b.classList.toggle("masked", !codeShown); });
  document.querySelectorAll("[data-codetoggle]").forEach(b => { b.textContent = t(codeShown?"hideCode":"showCode"); b.onclick = toggleCode; });
}
function toggleCode(){ codeShown = !codeShown; refreshCode(); }
let saveTimer=null, warned=false, pushing=null;

/* Grava localmente e agenda o envio. "changed" é o trecho alterado pelo aluno (exercício ou preferências):
   recebe a hora da alteração, usada para juntar progresso feito em aparelhos diferentes. */
function persist(changed){
  if(!S.hash) return;
  if(changed) changed.t = Date.now();
  localPut(S.hash, S.data, true);
  S.rev++; S.dirty = true; clearTimeout(saveTimer); saveTimer = setTimeout(pushRemote, 700);
}

const BAD_KEYS = new Set(["__proto__","constructor","prototype"]);
const isObj = v => v!==null && typeof v==="object" && !Array.isArray(v);
/* Garante a estrutura esperada, mesmo que os dados venham corrompidos ou adulterados. */
function sanitize(d){
  const out = {progress:{}};
  if(!isObj(d)) return out;
  if(isObj(d.prefs)){
    out.prefs = {};
    for(const k of ["lang","native","ui","theme","sort","view"]) if(typeof d.prefs[k]==="string" && d.prefs[k].length<=8) out.prefs[k]=d.prefs[k];
    if(typeof d.prefs.t==="number") out.prefs.t = d.prefs.t;
    if(d.prefs.noStats===true) out.prefs.noStats = true;
  }
  if(isObj(d.progress)) for(const lid of Object.keys(d.progress)){
    if(BAD_KEYS.has(lid) || !isObj(d.progress[lid])) continue;
    for(const eid of Object.keys(d.progress[lid])){
      const e = d.progress[lid][eid];
      if(BAD_KEYS.has(eid) || !isObj(e)) continue;
      const c = {answers:{}, checked: e.checked===true};
      if(isObj(e.answers)) for(const k of Object.keys(e.answers)){
        const v = e.answers[k];
        if(!BAD_KEYS.has(k) && (typeof v==="number" || (typeof v==="string" && v.length<=200))) c.answers[k]=v;
      }
      if(Array.isArray(e.order)) c.order = e.order;
      if(Array.isArray(e.prevOrder)) c.prevOrder = e.prevOrder;
      if(isObj(e.optOrder)) c.optOrder = e.optOrder;
      if(isObj(e.prevOptOrder)) c.prevOptOrder = e.prevOptOrder;
      if(typeof e.best==="number" && e.best>=0 && e.best<=100){ c.best = e.best; if(typeof e.bestAt==="string") c.bestAt = e.bestAt.slice(0,10); }
      if(typeof e.t==="number") c.t = e.t;
      if(Number.isInteger(e.rev)) c.rev = e.rev;
      (out.progress[lid] = out.progress[lid] || {})[eid] = c;
    }
  }
  const lv = cleanLevels(d.levels); if(lv) out.levels = lv;
  const pl = cleanPlacement(d.placement); if(pl) out.placement = pl;
  return out;
}
/* ---------- Teste de nivelamento: dados ----------
   placement.run:  teste em andamento — a (resposta de cada um dos 40 itens: 0–3, ou -1 em branco), ord (ordem das opções),
                   blk (bloco atual, 0–4), warn (bloco não aprovado, à espera de "continuar" ou "parar").
   placement.last: último resultado — at (data), sc (acertos por bloco, -1 se não feito), sug (nível sugerido),
                   miss (lições dos itens errados até o nível sugerido), acc (o aluno aceitou o nível). */
const PL_N = 40;
function cleanPlacement(v){
  if(!isObj(v)) return null;
  const o = {};
  if(typeof v.t==="number") o.t = v.t;
  const r = v.run;
  if(isObj(r) && Array.isArray(r.a) && r.a.length===PL_N && r.a.every(x=>Number.isInteger(x) && x>=-1 && x<=3)
     && Number.isInteger(r.blk) && r.blk>=0 && r.blk<=4){
    o.run = {a: r.a.slice(), blk: r.blk};
    if(Array.isArray(r.ord) && r.ord.length===PL_N && r.ord.every(x=>isPerm(x,4))) o.run.ord = r.ord.map(x=>x.slice());
    if(Number.isInteger(r.warn) && r.warn>=0 && r.warn<=4) o.run.warn = r.warn;
  }
  const l = v.last;
  if(isObj(l) && typeof l.at==="string" && /^\d{4}-\d{2}-\d{2}$/.test(l.at) && CEFR.includes(l.sug)
     && Array.isArray(l.sc) && l.sc.length===5 && l.sc.every(x=>Number.isInteger(x) && x>=-1 && x<=8)){
    o.last = {at:l.at, sug:l.sug, sc:l.sc.slice(), acc: l.acc===true,
      miss: Array.isArray(l.miss) ? l.miss.filter(x=>typeof x==="string" && /^[a-z0-9-]{1,40}$/.test(x)).slice(0,40) : []};
  }
  return (o.run || o.last) ? o : null;
}
/* ---------- Níveis do aluno (preparado para o teste de nivelamento e a trilha) ----------
   levels.start: nível inicial (primeiro resultado do teste de nivelamento; não muda depois).
   levels.cur:   nível atual (último teste refeito ou avanço na trilha).
   levels.hist:  histórico de mudanças, para medir o tempo entre um nível e outro (até 30 registros).
   Cada registro: {l:"A2", at:"AAAA-MM-DD", src:"test"|"trail"|"choice", t: hora em ms}. Ficam nos dados do código, como o progresso.
   "choice": o aluno escolheu o nível na tela de Progressão. O nível inicial (start) só vem do teste de nivelamento. */
const CEFR = ["A1","A2","B1","B2","C1","C2"];
function cleanLvl(e){
  if(!isObj(e) || !CEFR.includes(e.l) || typeof e.at!=="string" || !/^\d{4}-\d{2}-\d{2}$/.test(e.at)) return null;
  const o = {l:e.l, at:e.at}; if(e.src==="test" || e.src==="trail" || e.src==="choice") o.src = e.src;
  if(typeof e.t==="number" && e.t>0) o.t = e.t;
  return o;
}
function cleanLevels(v){
  if(!isObj(v)) return null;
  const o = {}, st = cleanLvl(v.start), cu = cleanLvl(v.cur);
  if(st) o.start = st; if(cu) o.cur = cu;
  if(Array.isArray(v.hist)) o.hist = v.hist.map(cleanLvl).filter(Boolean).slice(-30);
  return Object.keys(o).length ? o : null;
}
function mergeLevels(a, b){
  if(!a) return b; if(!b) return a;
  const o = {};
  const st = [a.start, b.start].filter(Boolean).sort((x,y)=>x.at.localeCompare(y.at));
  const cu = [a.cur, b.cur].filter(Boolean).sort((x,y)=>y.at.localeCompare(x.at) || (y.t||0)-(x.t||0));
  if(st.length) o.start = st[0]; if(cu.length) o.cur = cu[0];
  const seen = new Set(), h = [];
  [...(a.hist||[]), ...(b.hist||[])].sort((x,y)=>x.at.localeCompare(y.at)).forEach(e=>{ const k=e.l+e.at+(e.src||""); if(!seen.has(k)){ seen.add(k); h.push(e); } });
  if(h.length) o.hist = h.slice(-30);
  return o;
}
/* A chamar pelo teste de nivelamento (src "test") ou pela trilha (src "trail"). */
function setLevel(l, src){
  if(!CEFR.includes(l) || !S.data) return;
  const e = {l, at: new Date().toISOString().slice(0,10), src, t: Date.now()};
  const lv = S.data.levels = S.data.levels || {};
  if(!lv.start && src==="test") lv.start = e;
  lv.cur = e;
  lv.hist = (lv.hist||[]).concat(e).slice(-30);
  persist();
}
/* Junta dois estados: em cada exercício vale a versão alterada por último; a melhor nota é a maior das duas. */
function merge(a, b){
  a = sanitize(a); b = sanitize(b);
  const out = sanitize(a);
  for(const lid of Object.keys(b.progress)) for(const eid of Object.keys(b.progress[lid])){
    const x = (out.progress[lid]||{})[eid], y = b.progress[lid][eid];
    const pick = !x || (y.t||0) > (x.t||0) ? y : x;
    const best = Math.max(x && x.best>=0 ? x.best : -1, y.best>=0 ? y.best : -1);
    const merged = Object.assign({}, pick);
    if(best>=0){ merged.best = best; merged.bestAt = ((x && x.best===best) ? x.bestAt : y.bestAt) || pick.bestAt; }
    (out.progress[lid] = out.progress[lid] || {})[eid] = merged;
  }
  if(b.prefs && (!out.prefs || (b.prefs.t||0) > (out.prefs.t||0))) out.prefs = b.prefs;
  const lv = mergeLevels(out.levels, b.levels); if(lv) out.levels = lv;
  if(b.placement && (!out.placement || (b.placement.t||0) > (out.placement.t||0))) out.placement = b.placement;
  return out;
}
/* Envia ao servidor, que junta com o que já está lá (save_session): progresso de outro aparelho ou aba não é sobrescrito.
   Os dados locais (S.data) não são trocados aqui: as telas abertas guardam referências a eles.
   O progresso vindo de outro aparelho entra no próximo login. */
function pushRemote(leaving){
  if(!S.hash || !S.dirty) return Promise.resolve(true);
  if(pushing) return pushing.then(()=>pushRemote(leaving));
  const hash = S.hash, rev = S.rev;
  pushing = (async()=>{
    try{
      /* Desde 17/12/2026 o servidor junta este envio com o que já está lá (save_session), com a linha travada. */
      const data = S.data;
      let ok = await rpc("save_session", {p_hash:hash, p_data:data}, leaving);
      if(!ok){ await rpc("create_session", {p_hash:hash}); ok = await rpc("save_session", {p_hash:hash, p_data:data}, leaving); }
      if(!ok) throw new Error("save");
      if(S.hash===hash && S.rev===rev){ S.dirty = false; localPut(hash, S.data, false); }
      warned = false; return true;
    }catch(e){
      const big = e.limit && /tamanho/.test(e.message);
      if(!warned || big){ toast(e.limit ? t("saveRejected") : t("offlineSaved")); warned = true; }
      return false;
    }finally{ pushing = null; }
  })();
  return pushing;
}
window.addEventListener("online", ()=>pushRemote());
document.addEventListener("visibilitychange", ()=>{ if(document.visibilityState==="hidden") pushRemote(true); });
function prog(lid, eid){
  S.data.progress[lid] = S.data.progress[lid] || {};
  return S.data.progress[lid][eid] = S.data.progress[lid][eid] || {answers:{}, checked:false};
}
/* Exercício reformulado (campo rev): respostas antigas não valem para os itens novos. A melhor nota fica. */
function progEx(l, ex){
  const p = prog(l.id, ex.id), r = ex.rev||0;
  if((p.rev||0)!==r){
    p.answers={}; p.checked=false; delete p.order; delete p.prevOrder; delete p.optOrder; delete p.prevOptOrder;
    if(r) p.rev=r; else delete p.rev;
    persist(p);
  }
  return p;
}

/* ============================================================
   UTILIDADES
   ============================================================ */
const $ = s => document.querySelector(s);
const app = $("#app");
const esc = s => String(s).replace(/[&<>"]/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
const norm = s => String(s||"").toLowerCase().replace(/[’‘]/g,"'").replace(/\s+/g," ").trim();
const normC = s => String(s||"").replace(/[’‘]/g,"'").replace(/\s+/g," ").trim();
/* Compara respostas; em exercícios com caseSensitive, maiúsculas e minúsculas contam. */
/* Respostas digitadas: aspas curvas, espaços e pontuação final não contam. */
/* Vírgulas também não contam ("No, I'm not" = "No I'm not"). */
const normT = s => String(s||"").replace(/[“”]/g,'"').replace(/,/g," ").replace(/\s+([.!?;:])/g,"$1").replace(/[.!?;:]+$/,"");
const same = (ex,a,b) => { if(ex.input==="type"){ a=normT(a); b=normT(b); } return ex.caseSensitive ? normC(a)===normC(b) : norm(a)===norm(b); };
/* Texto digitado que vai para as estatísticas: só letras sem acento, espaço, apóstrofo e hífen, no máximo 40 caracteres.
   Assim nada que o aluno digitar (e-mail, telefone, código, comandos) é registrado como foi escrito. */
const statText = v => norm(v).replace(/[^a-z' -]/g,"").replace(/\s+/g," ").trim().slice(0,40);
const TYPED_MAX = 120;
const accepts = (ex,list,v) => list.some(a=>same(ex,a,v));
/* Texto bilíngue: aceita "texto" ou {pt:"...", en:"..."}. */
/* "Correto." acompanha o idioma das explicações, não o da interface. */
const CORRECT = {pt:"Correto.", en:"Correct.", es:"Correcto.", it:"Corretto.", fr:"Correct."};
/* Abas e paginador da lição seguem o idioma das explicações (como o rótulo de acerto). */
const LESSON_UI = {
  en:{tabText:"Text", tabGlossary:"Glossary", tabWriting:"Writing", reread:"Read the text again", textLevel:"Choose level:", sources:"Sources",
    promptTitle:"Prompt for your AI", promptHow:"Copy the prompt, paste it into ChatGPT, Gemini or another AI, and paste your text right below it.",
    copyPrompt:"Copy the prompt", promptCopied:"Prompt copied.", promptCopyFail:"Could not copy. Select the text and copy it by hand.",
    prevLessonShort:"← Previous", nextLessonShort:"Next →", prevLesson:"← Previous lesson", nextLesson:"Next lesson →", progress:"Progress", tabExpl:"Explanation", tabPractice:"Practice", tabVocab:"Vocabulary", exercises:"Exercises:",
    answered:"{n} of {total} answered", filled:"{n} of {total} filled in", check:"Check answers",
    missingItem1:"1 item has no answer; it counts as a mistake.", missingItemN:"{n} items have no answer; they count as mistakes.",
    missingBlank1:"1 blank has no answer; it counts as a mistake.", missingBlankN:"{n} blanks have no answer; they count as mistakes.",
    perfect:"Perfect.", good:"Good result. Review the items marked in red.", retryExpl:"Review the explanation and try again.", redo:"Redo",
    resetAsk:"↺ Erase answers and start over", resetConfirm:"Erase all your answers to this exercise?", cancel:"Cancel", erase:"Erase", erased:"Answers erased.",
    listen:"Listen", playAll:"▶ Listen to the whole dialogue", stopAll:"■ Stop", audioFail:"The audio could not be played.",
    showAnswers:"Show the correct answers", hideAnswers:"Show my answers",
    blank:"Blank {n}", also:"also accepted", chooseOption:"Choose an option", clear:"Clear", close:"Close",
    lessonDoneToast:"Lesson completed.", levelUpToast:"Congratulations: you have moved up to level {l}.", concluded:"Completed"},
  es:{prevLessonShort:"← Anterior", nextLessonShort:"Siguiente →", prevLesson:"← Lección anterior", nextLesson:"Próxima lección →", progress:"Progresión", tabExpl:"Explicación", tabPractice:"Práctica", tabVocab:"Vocabulario", exercises:"Ejercicios:",
    answered:"{n} de {total} respondidas", filled:"{n} de {total} completadas", check:"Corregir respuestas",
    missingItem1:"Hay 1 ítem sin respuesta; cuenta como error.", missingItemN:"Hay {n} ítems sin respuesta; cuentan como errores.",
    missingBlank1:"Hay 1 espacio sin respuesta; cuenta como error.", missingBlankN:"Hay {n} espacios sin respuesta; cuentan como errores.",
    perfect:"Perfecto.", good:"Buen resultado. Revise los ítems marcados en rojo.", retryExpl:"Revise la explicación e inténtelo de nuevo.", redo:"Rehacer",
    resetAsk:"↺ Borrar respuestas y empezar de nuevo", resetConfirm:"¿Borrar todas sus respuestas de este ejercicio?", cancel:"Cancelar", erase:"Borrar", erased:"Respuestas borradas.",
    listen:"Escuchar", playAll:"▶ Escuchar el diálogo completo", stopAll:"■ Detener", audioFail:"No se pudo reproducir el audio.",
    showAnswers:"Mostrar las respuestas correctas", hideAnswers:"Mostrar mis respuestas",
    blank:"Espacio {n}", also:"también se acepta", chooseOption:"Elija una opción", clear:"Borrar", close:"Cerrar",
    lessonDoneToast:"Lección completada.", levelUpToast:"Felicidades: usted pasó al nivel {l}.", concluded:"Completada"},
  it:{prevLessonShort:"← Precedente", nextLessonShort:"Successiva →", prevLesson:"← Lezione precedente", nextLesson:"Lezione successiva →", progress:"Progressione", tabExpl:"Spiegazione", tabPractice:"Pratica", tabVocab:"Vocabolario", exercises:"Esercizi:",
    answered:"{n} di {total} risposte", filled:"{n} di {total} completati", check:"Correggi le risposte",
    missingItem1:"C'è 1 domanda senza risposta; conta come errore.", missingItemN:"Ci sono {n} domande senza risposta; contano come errori.",
    missingBlank1:"C'è 1 spazio vuoto; conta come errore.", missingBlankN:"Ci sono {n} spazi vuoti; contano come errori.",
    perfect:"Perfetto.", good:"Buon risultato. Rivedi le voci segnate in rosso.", retryExpl:"Rivedi la spiegazione e riprova.", redo:"Rifai",
    resetAsk:"↺ Cancella le risposte e ricomincia", resetConfirm:"Cancellare tutte le risposte di questo esercizio?", cancel:"Annulla", erase:"Cancella", erased:"Risposte cancellate.",
    listen:"Ascolta", playAll:"▶ Ascolta tutto il dialogo", stopAll:"■ Ferma", audioFail:"Impossibile riprodurre l'audio.",
    showAnswers:"Mostra le risposte corrette", hideAnswers:"Mostra le mie risposte",
    blank:"Spazio {n}", also:"accettato anche", chooseOption:"Scegli un'opzione", clear:"Cancella", close:"Chiudi",
    lessonDoneToast:"Lezione completata.", levelUpToast:"Complimenti: sei passato al livello {l}.", concluded:"Completata"},
  fr:{prevLessonShort:"← Précédente", nextLessonShort:"Suivante →", prevLesson:"← Leçon précédente", nextLesson:"Leçon suivante →", progress:"Progression", tabExpl:"Explication", tabPractice:"Pratique", tabVocab:"Vocabulaire", exercises:"Exercices:",
    answered:"{n} sur {total} répondues", filled:"{n} sur {total} remplies", check:"Corriger les réponses",
    missingItem1:"1 question est sans réponse ; elle compte comme une erreur.", missingItemN:"{n} questions sont sans réponse ; elles comptent comme des erreurs.",
    missingBlank1:"1 blanc est sans réponse ; il compte comme une erreur.", missingBlankN:"{n} blancs sont sans réponse ; ils comptent comme des erreurs.",
    perfect:"Parfait.", good:"Bon résultat. Revoyez les éléments marqués en rouge.", retryExpl:"Revoyez l'explication et réessayez.", redo:"Refaire",
    resetAsk:"↺ Effacer les réponses et recommencer", resetConfirm:"Effacer toutes vos réponses à cet exercice ?", cancel:"Annuler", erase:"Effacer", erased:"Réponses effacées.",
    listen:"Écouter", playAll:"▶ Écouter tout le dialogue", stopAll:"■ Arrêter", audioFail:"Impossible de lire l'audio.",
    showAnswers:"Afficher les bonnes réponses", hideAnswers:"Afficher mes réponses",
    blank:"Blanc {n}", also:"également accepté", chooseOption:"Choisissez une option", clear:"Effacer", close:"Fermer",
    lessonDoneToast:"Leçon terminée.", levelUpToast:"Félicitations : vous êtes passé au niveau {l}.", concluded:"Terminée"}
};
/* A interface em inglês reaproveita os textos de lição em inglês que ainda não estão em UI.en. */
for(const k in LESSON_UI.en) if(!(k in UI.en)) UI.en[k] = LESSON_UI.en[k];
const lt = (key, vars) => { const v = (LESSON_UI[S.lang]||{})[key]; if(v==null) return t(key, vars); let r=v; if(vars) for(const k in vars) r = r.split("{"+k+"}").join(vars[k]); return r; };
const tx = v => v==null ? "" : (typeof v==="string" ? v : (v[S.lang]||v.en||v.pt||""));
const isBi = v => v && typeof v==="object" && (v.pt||v.en);
/* Idiomas de conteúdo, na ordem do seletor. O idioma nativo padrão do aluno é o português. */
const LANG_ORDER = ["en","pt","es","it","fr"];
const langsOf = v => isBi(v) ? LANG_ORDER.filter(k=>v[k]) : [];
/* Leituras profissionais: o texto é sempre em inglês; o seletor de idioma vale para instruções e correções. */
const langSrc = l => l.kind==="reading" ? ((l.exercises||[])[0]||{}).instructions : l.explanation;
function lessonLang(l){
  const avail = langsOf(langSrc(l)), pr = S.data.prefs || {};
  const native = pr.native || "pt";
  const want = pr.lang || savedLang() || (/^A[12]/.test(l.level) ? native : "en");
  return avail.includes(want) ? want : (avail.includes(native) ? native : (avail[0] || "en"));
}
function toast(msg){ const el=$("#toast"); el.textContent=msg; el.classList.add("on"); clearTimeout(el._h); el._h=setTimeout(()=>el.classList.remove("on"),3200); }
function copyCode(){
  navigator.clipboard.writeText(S.code).then(()=>toast(t("copied")),()=>toast(t("copyFail")));
}
/* Exercícios visíveis: os que estão no catálogo (os de áudio só entram quando todos os áudios existem). */
function metaOf(l){ return CATALOG.find(c=>c.id===l.id); }
function exsOf(l){ const m = metaOf(l); return m ? l.exercises.filter(e=>m.exercises.some(x=>x.id===e.id)) : l.exercises; }
/* Números dos itens/falas que têm áudio: audio/<lição>/<exercício>-<n>.mp3 */
function auOf(l, ex){ const m = metaOf(l); const e = m && m.exercises.find(x=>x.id===ex.id); return (e && e.au) || []; }
const player = { el:null, btn:null, queue:null };
function stopAudio(){
  if(player.el){ player.el.pause(); player.el.onended=null; }
  document.querySelectorAll(".play.on, .lines p.au.on").forEach(e=>e.classList.remove("on"));
  const pa = $("#playAll"); if(pa) pa.textContent = lt("playAll");
  player.btn = null; player.queue = null;
}
function playFile(src, btn, done){
  if(!player.el) player.el = new Audio();
  const a = player.el; a.onended = null; a.pause();
  document.querySelectorAll(".play.on, .lines p.au.on").forEach(e=>e.classList.remove("on"));
  player.btn = btn; if(btn){ btn.classList.add("on"); const row = btn.closest("p.au"); if(row) row.classList.add("on"); }
  a.src = src;
  a.onended = () => { if(btn){ btn.classList.remove("on"); const row = btn.closest("p.au"); if(row) row.classList.remove("on"); } player.btn=null; if(done) done(); };
  a.play().catch(()=>{ toast(lt("audioFail")); stopAudio(); });
}
function wirePlay(root, l, ex){
  root.querySelectorAll(".play").forEach(b=> b.onclick = e => {
    e.stopPropagation();
    if(player.btn===b){ stopAudio(); return; }
    player.queue = null; const pa = $("#playAll"); if(pa) pa.textContent = lt("playAll");
    track("audio",{l:l.id, x:ex.id, i:+b.dataset.au});
    playFile(`audio/${l.id}/${ex.id}-${b.dataset.au}.mp3`, b);
  });
  const pa = $("#playAll"); if(pa) pa.onclick = () => {
    if(player.queue){ stopAudio(); return; }
    const btns = [...root.querySelectorAll(".lines .play")]; let i = 0;
    player.queue = true; pa.textContent = lt("stopAll");
    const next = () => { if(!player.queue || i>=btns.length){ stopAudio(); return; } const b = btns[i++]; b.scrollIntoView({block:"nearest",behavior:"smooth"}); playFile(`audio/${l.id}/${ex.id}-${b.dataset.au}.mp3`, b, next); };
    next();
  };
}
const playBtn = n => `<button class="play" data-au="${n}" title="${lt("listen")}" aria-label="${lt("listen")}">▶</button>`;
function exDone(lesson, ex){
  const p = (S.data.progress[lesson.id]||{})[ex.id]; if(!p) return false;
  if(ex.type==="mc") return ex.reveal==="end" ? !!p.checked : Object.keys(p.answers).length === (ex.items ? ex.items.length : ex.n);
  return p.checked;
}
function exScore(ex, p){
  if(ex.type==="mc"){ let c=0; ex.items.forEach((it,i)=>{ if(p.answers[i]===it.a) c++; }); return [c, ex.items.length]; }
  const keys = Object.keys(ex.answers); let c=0;
  keys.forEach(k=>{ if(accepts(ex, ex.answers[k], p.answers[k])) c++; });
  return [c, keys.length];
}

/* ============================================================
   TRILHA
   Lição concluída: todos os exercícios visíveis (os do catálogo) com melhor nota de pelo menos 70%.
   Os exercícios de escuta só entram no catálogo quando todos os áudios existem; a partir daí, contam.
   Subida de nível: 80% das lições do Inglês Cotidiano do nível atual concluídas (C2: 80% do C1 e todas as C2).
   O nível nunca desce sozinho. A trilha sugere, nunca trava.
   ============================================================ */
const PASS = 70, LEVEL_UP = 0.8;
const trailLessons = () => CATALOG.filter(l=>l.area==="Inglês Cotidiano");
const byBook = (a,b) => (a.part||0)-(b.part||0) || (a.order||0)-(b.order||0);
/* m: resumo da lição no catálogo */
function lessonState(m){
  const pr = (S.data.progress||{})[m.id] || {};
  const bests = m.exercises.map(e => { const p = pr[e.id]; return p && p.best>=0 ? p.best : -1; });
  const passed = bests.filter(b=>b>=PASS).length;
  const started = m.exercises.some(e => { const p = pr[e.id]; return p && (p.best>=0 || Object.keys(p.answers||{}).length>0); });
  return {done: bests.length>0 && passed===bests.length, started, passed, total: bests.length};
}
const curLevel = () => (S.data.levels && S.data.levels.cur && S.data.levels.cur.l) || "A1";
function levelInfo(lv){
  const ls = trailLessons().filter(l=>l.level===lv);
  const done = ls.filter(l=>lessonState(l).done).length;
  return {ls, done, total: ls.length, need: Math.ceil(LEVEL_UP*ls.length - 1e-9)};
}
function levelPassed(lv){
  const i = levelInfo(lv);
  if(!i.total || i.done < i.need) return false;
  if(lv==="C1") return trailLessons().filter(l=>l.level==="C2").every(l=>lessonState(l).done);
  return true;
}
/* Sobe o nível quantas vezes a regra permitir (um registro por nível). Devolve o novo nível, ou nada. */
function checkTrail(){
  if(!S.data) return null;
  let cur = curLevel(), up = null;
  while(CEFR.indexOf(cur) < CEFR.length-1 && levelPassed(cur)){ cur = CEFR[CEFR.indexOf(cur)+1]; setLevel(cur, "trail"); up = cur; }
  return up;
}
/* Próximo passo: lição começada e não concluída do nível atual; senão, a primeira não concluída do nível atual
   na ordem do ebook; senão, a primeira não concluída dos níveis seguintes. */
/* Próxima lição recomendada: a primeira ainda não começada do nível atual, na ordem do ebook;
   depois, as dos níveis seguintes; por fim, as de níveis anteriores. */
function recommended(){
  const ci = CEFR.indexOf(curLevel());
  const fresh = trailLessons().slice().sort(byBook).filter(l=>{ const s = lessonState(l); return !s.done && !s.started; });
  const rank = l => { const d = CEFR.indexOf(l.level) - ci; return d===0 ? 0 : d>0 ? d : 10-d; };
  return fresh.sort((a,b)=> rank(a)-rank(b) || byBook(a,b))[0] || null;
}
function nextStep(){
  const all = trailLessons().slice().sort(byBook), ci = CEFR.indexOf(curLevel());
  const open = all.filter(l=>!lessonState(l).done);
  const here = open.filter(l=>l.level===curLevel());
  return here.find(l=>lessonState(l).started) || here[0] || open.find(l=>CEFR.indexOf(l.level)>ci) || null;
}

/* ============================================================
   TELAS
   ============================================================ */
function route(){
  if(pendingServer && S.hash){ const sv = pendingServer; pendingServer = null; applyServer(sv, false); }
  closeSheet(); stopAudio(); renderChrome();
  const h = location.hash.replace("#","");
  /* lições unidas: o endereço antigo leva à lição nova */
  const MERGED = {"going-to":"will"};
  if(MERGED[h]){ location.replace("#"+MERGED[h]); return; }
  if(h==="privacidade"){ renderPrivacy(); window.scrollTo(0,0); return; }
  if(h==="testar-email" || h==="testar-email-fim"){
    try{ h==="testar-email" ? localStorage.setItem("fw_mailtest","1") : localStorage.removeItem("fw_mailtest"); }catch(e){}
    history.replaceState(null, "", location.pathname); location.reload(); return;
  }
  if(h.startsWith("confirmar=")){ confirmNews(h.slice(10)); return; }
  if(h==="confirmado"){ renderConfirmed(); window.scrollTo(0,0); return; }
  if(h==="conteudo"){ if(S.code) track("home",{d:"content"}); renderContent(); window.scrollTo(0,0); return; }
  if(!S.code){ renderGate(); return; }
  if(h==="nao-contar" || h==="contar"){
    const on = h==="nao-contar";
    S.data.prefs = Object.assign({}, S.data.prefs);
    if(on){ S.data.prefs.noStats = true; STQ.length = 0; } else delete S.data.prefs.noStats;
    persist(S.data.prefs); toast(t(on?"noStatsOn":"noStatsOff")); location.hash = ""; return;
  }
  if(h==="nivelamento"){ S.lesson=null; S.exKey=null; renderPlacement(); window.scrollTo(0,0); return; }
  if(h==="progressao"){ S.lesson=null; S.exKey=null; track("home",{d:"progress"}); renderProgress(); window.scrollTo(0,0); return; }
  if(h.startsWith("area/")){ const f = fieldOf(h.slice(5)); if(f){ S.lesson=null; S.exKey=null; track("area",{d:f.id}); renderField(f); window.scrollTo(0,0); return; } }
  const meta = CATALOG.find(x=>x.id===h);
  if(!meta){ S.lesson=null; S.exKey=null; track("home",{d:S.home||"daily"}); renderLibrary(); window.scrollTo(0,0); return; }
  const show = l => { if(location.hash.replace("#","")!==h) return; if(S.lesson!==l){ S.lesson=l; S.ex=0; S.tab = l.kind==="reading" ? "expl" : "ex"; S.exKey=null; S.lang=lessonLang(l); track("lesson",{l:l.id}); track("tab",{l:l.id, d:S.tab}); } renderLesson(); window.scrollTo(0,0); };
  if(LOADED[h]){ show(LOADED[h]); return; }
  setHeader();
  app.innerHTML = `<p class="muted center">${t("loadingLesson")}</p>`;
  loadLesson(meta).then(show).catch(()=>{
    app.innerHTML = `<div class="card center" data-css="max-width:520px;margin:24px auto"><p>${t("loadFail")}</p><div class="row" data-css="justify-content:center"><button class="btn" id="retry">${t("retry")}</button><button class="btn plain" id="bk2">${t("back")}</button></div></div>`;
    $("#retry").onclick = route; $("#bk2").onclick = () => { location.hash=""; };
  });
}
/* ---------- Privacidade e termos de uso ----------
   Contato público do responsável (canal exigido pela LGPD para agentes de pequeno porte). */
const PRIVACY_CONTACT = "rodrigogp98@gmail.com";
const PRIVACY_UPDATED = "17/12/2026";
function renderPrivacy(){
  setHeader();
  const contact = PRIVACY_CONTACT ? `<a href="mailto:${esc(PRIVACY_CONTACT)}">${esc(PRIVACY_CONTACT)}</a>` : "o professor responsável pelo site";
  app.innerHTML = `
  <div class="card legal" data-css="max-width:720px;margin:24px auto">
    ${t("privacyPtOnly") ? `<p class="small" lang="en" data-css="background:var(--soft);padding:10px 14px;border-radius:10px">${t("privacyPtOnly")}</p>` : ""}
    <h1 lang="pt-BR">Privacidade e termos de uso</h1>
    <p class="small muted">Última atualização: ${PRIVACY_UPDATED}</p>
    <p>O Four Words é um site gratuito de exercícios de inglês, mantido por um professor particular de inglês. Ele foi feito para guardar o mínimo possível sobre quem o usa: não há cadastro, e o site não pede nome, telefone nem idade${MAIL_ON ? ". Informar um e-mail é opcional" : ", nem e-mail"}.</p>
    <h2>Quem é responsável</h2>
    <p>O site e os dados descritos aqui estão sob a responsabilidade do professor que o mantém (o controlador dos dados, nos termos da LGPD). Dúvidas, pedidos e avisos: ${contact}.</p>
    <h2>O que o site guarda</h2>
    <ul>
      <li><b>O seu progresso</b>, ligado ao seu código de quatro palavras. O servidor recebe só uma versão embaralhada do código (um <i>hash</i>), nunca o código em si.</li>
      <li><b>No seu aparelho</b>, uma cópia do progresso e, enquanto a sessão estiver aberta, o código. Ao tocar em Sair, os dois são apagados do aparelho; o progresso continua guardado no servidor.</li>
      <li><b>Estatísticas anônimas de uso</b>: contadores por dia de lições abertas, respostas certas e erradas, idioma das explicações, país e tipo de aparelho. Elas não guardam o código, o endereço de internet nem nada que identifique você. Com o código de professor, nada é contado. Nos exercícios em que se digita a resposta, as estatísticas guardam só uma versão curta dela (até 40 caracteres, apenas letras, sem números nem símbolos). Não digite dados pessoais nos exercícios.</li>
      <li><b>Proteção contra abuso</b>: para limitar tentativas de adivinhar códigos, o site usa uma impressão do seu endereço de internet, misturada com um segredo que muda todos os dias. O endereço em si não é guardado, e as impressões são apagadas em até um dia.</li>
    </ul>
    ${MAIL_ON ? `<h2>Se você informar o seu e-mail</h2>
    <ul>
      <li><b>Para receber o código</b>: o e-mail e o código passam pelo servidor do site só para o envio e não são gravados no banco de dados dele. O envio é feito pelo Brevo, serviço de e-mail que mantém por um mês o registro do envio (destinatário, data e assunto), sem cópia do conteúdo da mensagem.</li>
      <li><b>Para receber novidades</b>: só se você marcar a opção e tocar no link de confirmação. O seu e-mail fica na lista guardada no Brevo, separada do seu progresso, até você cancelar. São mensagens sobre inglês: conteúdos, e-books, workshops e webinars, inclusive pagos. Toda mensagem traz um link para cancelar.</li>
      <li><b>Contra abuso</b>: impressões do e-mail, do código e do endereço de internet, misturadas com o segredo do dia, limitam os envios e são apagadas em até dois dias.</li>
      <li>O Brevo é uma empresa europeia; os dados podem ser tratados fora do Brasil. Para apagar o seu e-mail, use o link de cancelamento ou escreva para ${contact}.</li>
    </ul>` : ""}
    <h2>Onde os dados ficam</h2>
    <ul>
      <li>O progresso e as estatísticas ficam no Supabase, em servidores em São Paulo.</li>
      <li>As páginas do site são entregues pelo GitHub Pages. Como qualquer servidor, o GitHub recebe o endereço de internet de quem abre a página, segundo a política de privacidade do próprio GitHub.</li>
      <li>O site não usa cookies de rastreamento, anúncios nem outros serviços de terceiros${MAIL_ON ? ", além do Brevo, no envio de e-mails" : ""}. A fonte do texto é hospedada no próprio site.</li>
      <li>A página Conteúdo em inglês tem links para sites de terceiros. Ao abrir um deles, você sai deste site, e valem as regras de privacidade daquele site.</li>
    </ul>
    <h2>Por que os dados são usados</h2>
    <p>Só para guardar o seu progresso, proteger o site contra abuso e melhorar os exercícios. ${MAIL_ON ? "O e-mail, se informado, é usado para enviar o código e, com a sua autorização, as novidades. Nada é vendido." : "Nada é vendido nem compartilhado."}</p>
    <h2>Os seus direitos</h2>
    <p>Pela Lei Geral de Proteção de Dados (Lei 13.709/2018), você pode pedir informações sobre os dados ligados ao seu código e pedir que o progresso seja apagado. Para isso, escreva para ${contact}, informando o código. Códigos criados e nunca usados são apagados automaticamente depois de 30 dias.</p>
    <h2>Termos de uso</h2>
    <ul>
      <li>O site é destinado a maiores de 18 anos.</li>
      <li>O site é gratuito. As explicações e os exercícios são de autoria do responsável pelo site; não os copie para outros sites ou materiais sem autorização.</li>
      <li><b>Guarde o seu código.</b> Ele é a única forma de recuperar o progresso, porque o site não tem contas. Quem tiver o código vê e altera o progresso; não o compartilhe.</li>
      <li>Em computadores compartilhados, toque em Sair ao terminar.</li>
      <li>Os exercícios podem ser revisados e corrigidos. Quando um exercício muda, as respostas antigas dele são apagadas, mas a sua melhor nota é mantida.</li>
      <li>O site é oferecido como está e pode mudar ou sair do ar.</li>
    </ul>
    <div class="row" data-css="margin-top:22px"><button class="btn" id="privBack">${t("back")}</button></div>
  </div>`;
  $("#privBack").onclick = () => { location.hash = ""; };
}
/* ---------- Conteúdo curado (curated.js): só links para os sites oficiais ---------- */
function renderContent(){
  setHeader();
  const secs = (typeof CURATED!=="undefined" ? CURATED : []).map(sec => `
    <section class="card sec" id="c-${esc(sec.id)}">
      <h2><span aria-hidden="true">${sec.icon}</span>${esc(sec.title)}</h2>
      <p>${esc(sec.intro)}</p>
      <p class="how"><b>${t("howToUse")}</b> ${esc(sec.how)}</p>
      <ul>${sec.items.map(it => `<li>${it.url ? `<a class="nm" href="${esc(it.url)}" target="_blank" rel="noopener noreferrer" lang="en">${esc(it.name)}</a>` : `<span class="nm" lang="en"><b>${esc(it.name)}</b></span>`}<span class="lv">${esc(it.level)}</span><div class="small muted">${esc(it.note)}</div></li>`).join("")}</ul>
    </section>`).join("");
  app.innerHTML = `
  <div class="cur">
    <div class="card"><h1>${t("content")}</h1><p>${t("contentSub")}</p>
      <p class="small muted">${t("contentNote",{d:CURATED_UPDATED || ""})}</p></div>
    ${secs || `<div class="card sec"><p class="muted">${t("soon")}.</p></div>`}
    <div class="row" data-css="margin:22px 0"><button class="btn" id="curBack">${t("back")}</button></div>
  </div>`;
  $("#curBack").onclick = () => { location.hash = ""; };
}
function setHeader(){
  renderChrome();
  refreshCode();
}

function renderGate(msg){
  setHeader();
  app.innerHTML = `
  <div class="card" data-css="max-width:520px;margin:24px auto">
    <h1 class="gatetitle">${t("gateTitle")}</h1>
    <p class="muted">${t(MAIL_ON?"gateSubMail":"gateSub")}</p>
    <div class="gate-new">
      <h2>${t("newHere")}</h2>
      <p class="small muted" data-css="margin:0">${t("newHereSub")}</p>
      <button class="btn" id="new">${t("generate")}</button>
      <div class="err" id="err2"></div>
    </div>
    <div class="gate-or">${t("orWord")}</div>
    <h3>${t("haveCode")}</h3>
    <input class="code" id="codeIn" placeholder="${t("codePlaceholder")}" autocomplete="off" autocapitalize="off" spellcheck="false">
    <div class="err" id="err">${msg||""}</div>
    <div class="row"><button class="btn ghost" id="enter">${t("enter")}</button></div>
    <p class="small muted" data-css="margin-top:22px">${t("anyDevice")}</p>
  </div>`;
  const busy = (on, label, box) => { ["#enter","#new"].forEach(id=>$(id).disabled=on); if(label) $(box||"#err").textContent=label; };
  const go = async () => {
    const c = normCode($("#codeIn").value);
    if(c.split(" ").length!==4){ $("#err").textContent=t("codeWords"); return; }
    busy(true, t("entering"));
    const msg = await login(c);
    if(msg){ busy(false); $("#err").textContent = msg; } else track("code",{d:"login"});
  };
  $("#enter").onclick = go;
  $("#codeIn").onkeydown = e => { if(e.key==="Enter") go(); };
  $("#new").onclick = async () => {
    $("#err").textContent = "";
    busy(true, t("generating"), "#err2");
    try{ const c = await newCode(); await login(c, true); track("code",{d:"new"}); }
    catch(e){ busy(false); $("#err2").textContent = e.limit ? t("noNewCodes") : t("serverDown"); }
  };
}

/* Devolve uma mensagem de erro, ou nada se entrou. */
async function login(c, isNew, fast){
  const hash = await hashCode(c);
  const local = localGet(hash);
  let data, dirty = false, bg = false;
  if(isNew){ data = {progress:{}}; }
  /* Volta ao site neste aparelho: abre na hora com a cópia local e confere o servidor em segundo plano. */
  else if(fast && local && local.d){ data = sanitize(local.d); dirty = !!local.dirty; bg = true; }
  else {
    try{
      const server = await rpc("get_session", {p_hash:hash});
      if(server===null && !(local && local.dirty)) return t("codeNotFound");
      /* Progresso feito sem internet neste aparelho e ainda não enviado: junta com o do servidor. */
      if(local && local.dirty){ data = server===null ? sanitize(local.d) : merge(server, local.d); dirty = true; }
      else data = sanitize(server);
    }catch(e){
      if(e.limit) return t("tooManyTries");
      if(!local) return t("serverDown");
      data = sanitize(local.d); dirty = !!local.dirty; toast(t("offlineCached"));
    }
  }
  S.code=c; S.hash=hash; S.data=data; S.dirty=dirty; setLast(c);
  applyTheme(true);
  if(noStats()) STQ.length = 0;   /* descarta a abertura do site, registrada antes da entrada */
  localPut(hash, data, dirty);
  if(dirty) pushRemote();
  if(isNew) renderNewCode(); else route();
  if(bg) refreshFromServer(hash);
}
/* Progresso feito em outro aparelho: chega depois da abertura rápida.
   Fora de uma lição, a tela é redesenhada na hora; dentro de uma lição, entra na próxima troca de tela. */
let pendingServer = null;
async function refreshFromServer(hash){
  let server;
  try{ server = await rpc("get_session", {p_hash:hash}); }catch(e){ return; }
  if(S.hash!==hash) return;
  if(server===null){
    if(S.dirty) return;   /* ainda não enviado: o próximo envio recria a sessão */
    localDel(hash); setLast(null); S.code=null; S.hash=null; S.data=null; renderGate(t("codeNotFound")); return;
  }
  const merged = merge(server, S.data);
  if(JSON.stringify(merged)===JSON.stringify(S.data)) return;
  if(CATALOG.some(x=>x.id===location.hash.replace("#",""))){ pendingServer = server; return; }
  applyServer(server, true);
}
function applyServer(server, redraw){
  S.data = merge(server, S.data); S.rev = (S.rev||0) + 1;
  localPut(S.hash, S.data, S.dirty);
  if(redraw){ const y = window.scrollY; route(); window.scrollTo(0, y); }
}

/* ---------- Código por e-mail e novidades (26/12/2026) ----------
   Desligado para os alunos até o teste do Rodrigo. Para ligar para todos: MAIL_LIVE = true (a página de privacidade muda junto).
   Teste: abrir o site com #testar-email liga o formulário só naquele aparelho; #testar-email-fim desliga.
   Envio: função "email" do Supabase (supabase/functions/email). */
const MAIL_LIVE = false;
const MAIL_ON = MAIL_LIVE || (()=>{ try{ return localStorage.getItem("fw_mailtest")==="1"; }catch(e){ return false; } })();
function mailBox(){
  return MAIL_ON ? `<form class="mailbox" id="mailF" novalidate>
    <h3>${t("mailTitle")}</h3>
    <p class="small muted">${t("mailSub")} <a href="#privacidade">${t("mailPriv")}</a></p>
    <label class="small" for="mailIn">${t("mailLabel")}</label>
    <div class="row"><input class="code" id="mailIn" type="email" autocomplete="email" maxlength="200"><button class="btn ghost" id="mailGo">${t("mailSend")}</button></div>
    <label class="mailnews small"><input type="checkbox" id="mailNews"><span>${t("mailNews")}</span></label>
    <p class="small" id="mailMsg" role="status"></p>
  </form>` : "";
}
function wireMail(){
  const f = $("#mailF"); if(!f) return;
  f.onsubmit = async e => {
    e.preventDefault();
    const email = $("#mailIn").value.trim(), news = $("#mailNews").checked, msg = $("#mailMsg"), go = $("#mailGo");
    const say = (k, bad) => { msg.textContent = t(k); msg.classList.toggle("bad", !!bad); };
    if(!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)){ say("mailBad", true); $("#mailIn").focus(); return; }
    go.disabled = true; say("mailSending");
    try{
      const r = await fetch(`${SB_URL}/functions/v1/email`, {method:"POST", headers:{"apikey":SB_KEY,"Content-Type":"application/json"}, body:JSON.stringify({code:S.code, email, news, lang:uiLang()})});
      const j = await r.json().catch(()=>({}));
      if(r.ok){ say(!news ? "mailOk" : j.news ? "mailOkNews" : "mailNoNews"); $("#mailIn").value = ""; $("#mailNews").checked = false; }
      else say(j.error==="email" ? "mailBad" : r.status===429 ? "mailLimit" : "mailFail", true);
    }catch(err){ say("mailFail", true); }
    go.disabled = false;
  };
}
/* Link de confirmação da mensagem (#confirmar=…): envia o link à função e, se der certo, troca o endereço por #confirmado, para não repetir. */
async function confirmNews(tok){
  setHeader();
  app.innerHTML = `<div class="card center" data-css="max-width:520px;margin:24px auto"><p id="cfMsg" role="status">${t("confWait")}</p></div>`;
  let k = "confFail", ok = false;
  try{
    const r = await fetch(`${SB_URL}/functions/v1/email`, {method:"POST", headers:{"apikey":SB_KEY,"Content-Type":"application/json"}, body:JSON.stringify({confirm:tok})});
    ok = r.ok; if(r.status===400) k = "confBad";
  }catch(e){}
  if(ok){ history.replaceState(null, "", "#confirmado"); renderConfirmed(); return; }
  const m = $("#cfMsg"); if(!m) return;
  m.textContent = t(k); m.insertAdjacentHTML("afterend", `<div class="row" data-css="justify-content:center">${k==="confFail" ? `<button class="btn" id="cfRe">${t("retry")}</button>` : ""}<button class="btn plain" id="cfGo">${t("confBtn")}</button></div>`);
  if($("#cfRe")) $("#cfRe").onclick = () => confirmNews(tok);
  $("#cfGo").onclick = () => { location.hash = ""; };
}
function renderConfirmed(){
  setHeader();
  app.innerHTML = `<div class="card center" data-css="max-width:520px;margin:24px auto"><h1>${t("confTitle")}</h1><p>${t("confText")}</p><button class="btn" id="cfGo">${t("confBtn")}</button></div>`;
  $("#cfGo").onclick = () => { location.hash = ""; };
}

function renderNewCode(){
  codeShown = true;   /* tela do código novo: o código aparece logo (o aluno precisa anotá-lo); nas outras telas continua oculto por padrão */
  setHeader();
  app.innerHTML = `
  <div class="card" data-css="max-width:520px;margin:24px auto">
    <h1 class="gatetitle inl">${t("newCodeTitle")}</h1>
    <p class="muted">${t("newCodeSub")}</p>
    ${codeBox()}
    <div class="row" data-css="margin-top:16px">
      ${codeToggleBtn()}
      <button class="btn plain" id="cp">${t("copyCode")}</button>
      <button class="btn" id="go">${t("noted")}</button>
    </div>
    ${mailBox()}
    <div class="gate-or" data-css="margin-top:22px"></div>
    <p class="small muted">${t("plInvite")}</p>
    <button class="btn ghost" id="pl">${t("plInviteBtn")}</button>
  </div>`;
  $("#pl").onclick = () => { location.hash = "nivelamento"; };
  $("#cp").onclick = copyCode; refreshCode(); wireMail();
  $("#go").onclick = () => { codeShown=false; location.hash=""; route(); };
}

/* Nome legível da área (Inglês Cotidiano ou uma das áreas profissionais) e da especialidade. */
const fieldOf = id => FIELDS.find(f=>f.id===id);
const nameOf = o => o ? (o[uiLang()] || o.pt) : "";
function areaLabel(l){
  const f = fieldOf(l.area); if(!f) return l.area==="Inglês Cotidiano" ? t("daily") : l.area;
  const sb = l.sub && f.subs.find(x=>x.id===l.sub);
  return sb ? nameOf(sb) : nameOf(f);
}
/* Exibição em lista ou cartões (prefs.view): uma escolha só, que vale para lições, temas e textos. */
const ICON_LIST = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M8 6h13M8 12h13M8 18h13M3.5 6h.01M3.5 12h.01M3.5 18h.01"/></svg>';
const ICON_GRID = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><rect x="3.5" y="3.5" width="7" height="7" rx="1.5"/><rect x="13.5" y="3.5" width="7" height="7" rx="1.5"/><rect x="3.5" y="13.5" width="7" height="7" rx="1.5"/><rect x="13.5" y="13.5" width="7" height="7" rx="1.5"/></svg>';
const isCards = () => ((S.data && S.data.prefs) || {}).view==="cards";
function viewSwitch(){
  const cur = isCards() ? "cards" : "list";
  return `<div class="seg icons" role="group" aria-label="${t("viewBy").replace(/:$/,"")}">${[["list",ICON_LIST,t("viewList")],["cards",ICON_GRID,t("viewCards")]].map(([v,ic,lb])=>`<button data-view="${v}" class="${cur===v?"on":""}" aria-pressed="${cur===v}" aria-label="${lb}" title="${lb}">${ic}</button>`).join("")}</div>`;
}
function wireView(root, rerender){
  root.querySelectorAll("[data-view]").forEach(b => b.onclick = () => {
    if((b.dataset.view==="cards") === isCards()) return;
    track("home",{d:"view-"+b.dataset.view});
    S.data.prefs = Object.assign({}, S.data.prefs);
    if(b.dataset.view==="cards") S.data.prefs.view = "cards"; else delete S.data.prefs.view;
    persist(S.data.prefs); rerender();
  });
}
/* Número de textos de uma lista de lições do Inglês por Tema: cada texto (set) conta uma vez, com todas as versões por nível. */
/* Etiqueta de época das leituras (16/12/2026): recente se o fato central for dos últimos 15 anos; histórico, se mais antigo. */
function eraTag(l){
  if(!l || !Number.isInteger(l.year)) return "";
  const rec = new Date().getFullYear() - l.year <= 15;
  return `<span class="tag era ${rec?"rec":"hist"}" title="${t("eraTip")}">${t(rec?"eraRecent":"eraHist")}</span>`;
}
const textCount = arr => arr.filter(l=>!l.set).length + new Set(arr.filter(l=>l.set).map(l=>l.set)).size;
function lessonCard(l){
  const done = l.exercises.filter(e=>exDone(l,e)).length;
  return `<button class="lcard" data-id="${l.id}">
    <div class="art" data-css="background:${l.color}">${l.icon}</div>
    <div class="body">
      <div class="t">${esc(l.title)}</div>
      <div class="tags"><span class="tag lv">${l.level}</span>${lessonState(l).done?`<span class="tag okt">✓ ${t("concluded")}</span>`:""}</div>
      <div class="bar"><i data-css="width:${Math.round(100*done/l.exercises.length)}%"></i></div>
      <div class="small muted" data-css="margin-top:6px">${t("exDone",{done, total:l.exercises.length})}</div>
    </div></button>`;
}
function wireCards(){ app.querySelectorAll(".lcard[data-id], .lrow[data-id], .lvpick2[data-id], .minilv [data-id]").forEach(b=> b.onclick = () => { location.hash = b.dataset.id; }); }

/* ---------- Lista compacta e busca (08/12/2026) ----------
   Lista: uma linha por lição, com uma bolinha por exercício (cheia: 70% ou mais; meia: começado; vazia: não começado).
   Busca: título, tags, títulos das seções da explicação (kw, gerado pelo build), parte do ebook, área e nível.
   Sem acento e sem diferença de maiúsculas; cada palavra digitada precisa aparecer em algum campo.
   O texto da busca nunca vai para as estatísticas. */
const LV_ALL = ["A1","A2","B1","B2","C1","C2"];
const fold = s => String(s||"").normalize("NFD").replace(/[̀-ͯ]/g,"").toLowerCase().replace(/[^a-z0-9]+/g," ").trim();
function exDots(l){
  const pr = (S.data.progress||{})[l.id] || {}, st = lessonState(l);
  const dots = l.exercises.map(e => {
    const p = pr[e.id];
    const ok = p && p.best>=PASS, part = p && (p.best>=0 || Object.keys(p.answers||{}).length>0);
    return `<i class="${ok?"ok":part?"part":""}"></i>`;
  }).join("");
  const lab = t("exPassed",{n:st.passed, total:st.total});
  return `<span class="dots" role="img" aria-label="${lab}" title="${lab}">${dots}</span>`;
}
function lessonRow(l, extra){
  const done = lessonState(l).done;
  return `<button class="lrow" data-id="${l.id}"><span class="pi" aria-hidden="true">${l.icon}</span>
    <span class="pt"><b>${esc(l.title)}${done?` <span class="okm" title="${t("concluded")}">✓</span>`:""}</b>${extra?`<span class="small muted">${extra}</span>`:""}</span>
    ${exDots(l)}<span class="tag lv">${l.level}</span></button>`;
}
let SEARCH_IX = null;
function searchIndex(){
  if(SEARCH_IX) return SEARCH_IX;
  SEARCH_IX = CATALOG.map(l => {
    const f = fieldOf(l.area), sb = f && l.sub && f.subs.find(x=>x.id===l.sub), p = PARTS.find(x=>x.n===l.part);
    return { l, title: fold(l.title), lv: String(l.level||"").toLowerCase(),
      tags: (l.tags||[]).map(x=>[x, fold(x)]), kw: (l.kw||[]).map(x=>[x, fold(x)]),
      ctx: fold([l.setTitle||"", f ? "" : "cotidiano", f&&f.pt, f&&f.en, sb&&sb.pt, sb&&sb.en, p&&p.pt, p&&p.en].join(" ")) };
  });
  return SEARCH_IX;
}
/* Palavra digitada no começo de uma palavra do campo (ex.: "pass" acha "passado" e "passive"). */
const hasWord = (hay, w) => (" "+hay).includes(" "+w);
function searchLessons(q){
  const words = fold(q).split(" ").filter(Boolean);
  if(!words.length) return [];
  const out = [];
  for(const x of searchIndex()){
    let score = 0, hint = "", ok = true;
    for(const w of words){
      let s = 0, h = "";
      if(x.lv===w) s = 3;
      if(hasWord(x.title, w)) s = Math.max(s, x.title.startsWith(w) ? 9 : 7);
      const tg = x.tags.find(([,n])=>hasWord(n, w));
      if(tg && s<5){ s = 5; h = tg[0]; }
      const kw = x.kw.find(([,n])=>hasWord(n, w));
      if(kw && s<4){ s = 4; h = kw[0]; }
      if(!s && hasWord(x.ctx, w)) s = 2;
      if(!s && w.length>=4 && (x.title.includes(w) || x.tags.some(([,n])=>n.includes(w)))) s = 1;
      if(!s){ ok = false; break; }
      score += s; if(h && !hint) hint = h;
    }
    if(ok) out.push({l:x.l, score, hint});
  }
  return out.sort((a,b)=> b.score-a.score || byBook(a.l,b.l));
}
function searchBox(){
  return `<div class="searchbox" role="search">
    <svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="10.5" cy="10.5" r="6.5" fill="none" stroke="currentColor" stroke-width="2"/><path d="M15.5 15.5 21 21" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>
    <input id="q" type="text" enterkeyhint="search" autocomplete="off" autocapitalize="off" spellcheck="false" maxlength="60" placeholder="${t("searchPh")}" aria-label="${t("searchLabel")}" value="${esc(S.q||"")}">
    <button id="qx" class="qx" type="button" aria-label="${t("searchClear")}" ${S.q?"":"hidden"}>×</button>
  </div>`;
}
function searchResults(q){
  const res = searchLessons(q);
  if(!res.length) return `<p class="muted homesub">${t("searchNone",{q:esc(q)})}</p><p class="small muted">${t("searchTip")}</p>`;
  return `<p class="muted homesub">${t(res.length===1?"searchFound1":"searchFoundN",{n:res.length})}</p>
    <div class="llist">${res.map(r => lessonRow(r.l, esc(areaLabel(r.l)) + (r.hint ? ` — ${esc(r.hint)}` : ""))).join("")}</div>`;
}
function renderLibrary(){
  setHeader();
  const isNew = !Object.keys(S.data.progress||{}).length;
  const about = isNew || S.about;
  const tab = S.q ? "" : (S.home || "daily");
  app.innerHTML = `
    ${about ? `<div class="card welcome"><h1>${t("welcomeTitle")}</h1><p>${t("welcome1")}</p><p>${t("welcome2")}</p><p class="small muted">${t("welcome3")}</p>${isNew?"":`<button class="linkbtn about" id="aboutBtn">${t("aboutHide")}</button>`}</div>`
            : `<div data-css="text-align:right"><button class="linkbtn about" id="aboutBtn">${t("aboutShow")}</button></div>`}
    ${trailCard()}
    ${searchBox()}
    <div class="hometabs">${[["daily","daily"],["pro","pro"],["content","content"]].map(([h,k])=>`<button data-h="${h}" class="${tab===h?"on":""}"><span class="full">${t(k)}</span><span class="short">${t(k+"Short")}</span></button>`).join("")}</div>
    <div id="libBody"></div>`;
  const ab = $("#aboutBtn"); if(ab) ab.onclick = () => { S.about = !S.about; renderLibrary(); };
  app.querySelectorAll(".hometabs button").forEach(b=> b.onclick = () => {
    if(b.dataset.h==="content"){ location.hash = "conteudo"; return; }
    S.q = ""; S.home = b.dataset.h; track("home",{d:S.home}); renderLibrary();
  });
  const qi = $("#q"), qx = $("#qx");
  const onQuery = () => {
    const had = !!S.q;
    S.q = qi.value.slice(0, 60);
    qx.hidden = !S.q;
    if(S.q && !S.searched){ S.searched = true; track("home",{d:"search"}); }
    if(had !== !!S.q) app.querySelectorAll(".hometabs button").forEach(b=> b.classList.toggle("on", !S.q && b.dataset.h===(S.home||"daily")));
    renderLibBody();
  };
  qi.oninput = onQuery;
  qi.onkeydown = e => { if(e.key==="Escape" && qi.value){ qi.value = ""; onQuery(); } else if(e.key==="Enter") qi.blur(); };
  qx.onclick = () => { qi.value = ""; onQuery(); qi.focus(); };
  wireTrail();
  renderLibBody();
}
/* Corpo da página inicial: resultados da busca ou a aba escolhida. Separado para a busca não recriar o campo a cada letra. */
function renderLibBody(){
  const box = $("#libBody"); if(!box) return;
  const q = (S.q||"").trim();
  if(q){ box.innerHTML = searchResults(q); wireCards(); return; }
  const tab = S.home || "daily";
  if(tab==="daily"){
    const daily = CATALOG.filter(l=>l.area==="Inglês Cotidiano");
    const pr = S.data.prefs || {}, byLevel = pr.sort==="level", cards = pr.view==="cards";
    const lvs = LV_ALL.filter(lv => daily.some(l=>l.level===lv));
    const lvf = lvs.includes(S.lvf) ? S.lvf : "";
    const shown = daily.filter(l => !lvf || l.level===lvf);
    /* Filtro de nível em chips; ordem e exibição ficam discretas, ao lado da contagem de resultados.
       Com um nível filtrado, ordenar por nível não muda nada: a ordem some e vale a do ebook. */
    const chips = `<div class="lvchips" role="group" aria-label="${t("levelF").replace(/:$/,"")}">${[["",t("allLevels")]].concat(lvs.map(lv=>[lv,lv])).map(([v,txt])=>`<button data-lvf="${v}" class="${lvf===v?"on":""}" aria-pressed="${lvf===v}">${txt}</button>`).join("")}</div>`;
    const sortSel = lvf ? "" : `<label class="sortsel"><span>${t("sortBy")}</span><select id="sortSel"><option value="book" ${byLevel?"":"selected"}>${t("sortBook")}</option><option value="level" ${byLevel?"selected":""}>${t("sortLevel")}</option></select></label>`;
    const viewSw = viewSwitch();
    const controls = `${chips}<div class="resbar"><span class="cnt">${t(shown.length===1?"nShown1":"nShownN",{n:shown.length})}</span>${sortSel}${viewSw}</div>`;
    let groups;
    if(byLevel && !lvf){
      const rank = l => { const i = LV_ALL.indexOf(l.level); return i<0 ? 99 : i; };
      groups = LV_ALL.concat([""]).map(lv => [lv || t("otherLevels"), shown.filter(l => lv ? l.level===lv : rank(l)===99).sort(byBook)]);
    } else groups = PARTS.map(p => [nameOf(p), shown.filter(l=>l.part===p.n).sort(byBook)]);
    groups = groups.filter(g => g[1].length);
    const inner = ls => cards ? `<div class="grid">${ls.map(lessonCard).join("")}</div>`
      : `<div class="llist">${ls.map(l => lessonRow(l, byLevel && !lvf ? esc(partName(l.part)) : "")).join("")}</div>`;
    const list = groups.map(([h, ls]) => {
      const d = ls.filter(l=>lessonState(l).done).length;
      return `<h2 class="lvhead">${esc(h)} <span class="small muted">${t("groupDone",{d, n:ls.length})}</span></h2>${inner(ls)}`;
    }).join("");
    box.innerHTML = `${controls}${list || `<p class="muted">${t("searchNoneLv")}</p>`}`;
    box.querySelectorAll("[data-lvf]").forEach(b => b.onclick = () => { S.lvf = b.dataset.lvf; track("home",{d:"filter-"+(S.lvf||"all")}); renderLibBody(); });
    const setPref = (k, v, on) => { S.data.prefs = Object.assign({}, S.data.prefs); if(on) S.data.prefs[k] = v; else delete S.data.prefs[k]; persist(S.data.prefs); renderLibBody(); };
    wireView(box, renderLibBody);
    const ss = $("#sortSel"); if(ss) ss.onchange = () => { track("home",{d:"sort-"+ss.value}); setPref("sort", "level", ss.value==="level"); };
  } else {
    const cards = isCards();
    const items = FIELDS.map(f => {
      const n = textCount(CATALOG.filter(l=>l.area===f.id)), sub = n ? t(n===1?"nText1":"nTextN",{n}) : t("soon");
      return cards ? `<button class="lcard" data-field="${f.id}">
        <div class="art ${n?"":"soon"}" data-css="background:${f.color}">${f.icon}</div>
        <div class="body"><div class="t">${esc(nameOf(f))}</div>
        <div class="small muted" data-css="margin-top:6px">${sub}</div></div></button>`
      : `<button class="lrow ${n?"":"soonrow"}" data-field="${f.id}"><span class="pi" aria-hidden="true">${f.icon}</span><span class="pt"><b>${esc(nameOf(f))}</b></span><span class="small muted">${sub}</span></button>`;
    }).join("");
    box.innerHTML = `<p class="muted homesub">${t("proSub")}</p><div class="resbar"><span class="cnt">${t("nTopicN",{n:FIELDS.length})}</span>${viewSwitch()}</div>
      ${cards ? `<div class="grid">${items}</div>` : `<div class="llist">${items}</div>`}`;
    wireView(box, renderLibBody);
    box.querySelectorAll("[data-field]").forEach(b=> b.onclick = () => { location.hash = "area/"+b.dataset.field; });
  }
  wireCards();
}
/* Tecla / leva à busca na página inicial (como em muitos sites); Ctrl+F continua com o navegador. */
document.addEventListener("keydown", e => {
  if(e.key!=="/" || e.ctrlKey || e.metaKey || e.altKey) return;
  const tg = e.target, tn = tg && tg.tagName;
  if(tn==="INPUT" || tn==="TEXTAREA" || tn==="SELECT" || (tg && tg.isContentEditable)) return;
  const qi = document.getElementById("q"); if(!qi) return;
  e.preventDefault(); qi.focus(); qi.select();
});
/* Resumo da trilha na página inicial: nível atual e próximo passo. */
function trailCard(){
  const n = nextStep();
  return `<div class="card trailcard">
    <div class="tc-lv"><span class="small muted">${t("yourLevel")}</span><b>${curLevel()}</b></div>
    <div class="tc-next">${n ? `<span class="small muted">${t("nextStep")}</span><div class="tc-t">${n.icon} ${esc(n.title)} <span class="tag lv">${n.level}</span></div>` : `<span class="small muted">${t("allDone")}</span>`}</div>
    <div class="tc-act">${n ? `<button class="btn sm" data-go="${n.id}">${t("continueBtn")}</button>` : ""}<button class="btn sm plain" data-go="progressao">${t("seeProgress")}</button></div>
  </div>`;
}
function wireTrail(){ app.querySelectorAll("[data-go]").forEach(b=> b.onclick = () => { location.hash = b.dataset.go; }); }
const partName = n => { const p = PARTS.find(x=>x.n===n); return p ? (p[uiLang()] || p.pt) : ""; };
function progRow(l, extra){
  return `<button class="prow" data-go="${l.id}"><span class="pi">${l.icon}</span><span class="pt"><b>${esc(l.title)}</b><span class="small muted">${extra}</span></span><span class="tag lv">${l.level}</span></button>`;
}
/* Tela de Progressão (#progressao): nível, próximo passo, barras por nível e lições para revisar. */
function renderProgress(){
  setHeader();
  const cur = curLevel(), ci = CEFR.indexOf(cur), rec = recommended();
  const lvs = CEFR.filter(lv => levelInfo(lv).total);
  let goal;
  if(cur==="C2") goal = t("levelTop");
  else if(cur==="C1"){ const i = levelInfo("C1"); goal = t("toC2",{need:i.need, total:i.total}); }
  else { const i = levelInfo(cur); const left = Math.max(0, i.need-i.done); goal = t(left===1?"toNext1":"toNext",{next:CEFR[ci+1], need:i.need, total:i.total, lv:cur, left}); }
  const bars = lvs.map(lv => { const i = levelInfo(lv); return `<div class="lvrow ${lv===cur?"on":""}">
      <div class="lvh"><b>${lv}</b>${lv===cur?`<span class="tag lv">${t("current")}</span>`:""}<span class="spacer"></span><span class="small muted">${t(i.total===1?"lessonsDone1":"lessonsDone",{done:i.done, total:i.total})}</span></div>
      <div class="bar"><i data-css="width:${i.total ? Math.round(100*i.done/i.total) : 0}%"></i></div></div>`; }).join("");
  const all = trailLessons().slice().sort((a,b)=> CEFR.indexOf(a.level)-CEFR.indexOf(b.level) || byBook(a,b));
  const started = all.filter(l => { const s = lessonState(l); return s.started && !s.done; });
  const behind = all.filter(l => CEFR.indexOf(l.level) < ci && !lessonState(l).started);
  const exLine = l => { const s = lessonState(l); return t("exPassed",{n:s.passed, total:s.total}); };
  app.innerHTML = `
    <div class="crumb"><a id="back">${t("lessons")}</a> › ${t("progress")}</div>
    <h1>${t("progress")}</h1>
    <p class="muted">${t("progSub")}</p>
    ${placementCard()}
    <div class="card" data-css="margin-top:14px">
      <div class="lvtop"><div><span class="small muted">${t("yourLevel")}</span><div class="biglv">${cur}</div></div>
        <label class="lvpick small"><span>${t("chooseLevel")}</span><select id="lvSel">${CEFR.map(lv=>`<option value="${lv}" ${lv===cur?"selected":""}>${lv}</option>`).join("")}</select></label></div>
      ${!(S.data.levels && S.data.levels.cur) ? `<p class="small muted">${t("levelNoteDefault")}</p>` : ""}
      <p>${goal}</p>
    </div>
    <h2 class="area">${t("recTitle")}</h2>
    <div class="card">${rec ? `<p class="small muted" data-css="margin-top:0">${t(rec.level===cur?"recSub":"recSubOther")}</p>${progRow(rec, esc(partName(rec.part)))}` : `<p class="muted" data-css="margin:0">${t("recNone")}</p>`}</div>
    <h2 class="area">${t("toReview")}</h2>
    <div class="card">
      ${started.length ? `<p class="small muted" data-css="margin-top:0">${t("toReviewSub")}</p>${started.map(l=>progRow(l, exLine(l))).join("")}` : `<p class="muted" data-css="margin:0">${t("reviewNone")}</p>`}
      ${behind.length ? `<details class="behind"><summary>${t("behind",{n:behind.length})}</summary>${behind.map(l=>progRow(l, esc(partName(l.part)))).join("")}</details>` : ""}
    </div>
    <h2 class="area">${t("byLevel")}</h2>
    <div class="card">${bars}</div>
    <p class="small muted" data-css="margin-top:18px">${t("progRule")}</p>`;
  $("#back").onclick = () => { S.home = "daily"; location.hash = ""; };
  $("#lvSel").onchange = e => {
    const lv = e.target.value; if(!CEFR.includes(lv) || lv===curLevel()) return;
    setLevel(lv, "choice"); track("home",{d:"level-"+lv}); toast(t("levelChosen",{l:lv})); renderProgress();
  };
  wireTrail();
}
/* ---------- Teste de nivelamento: telas ---------- */
let PLACEMENT = null, plPending = null;
function addPlacement(o){ PLACEMENT = o; if(plPending){ plPending.res(o); plPending = null; } }
function loadPlacement(){
  if(PLACEMENT) return Promise.resolve(PLACEMENT);
  if(plPending) return plPending.p;
  let res, rej; const p = new Promise((a,b)=>{ res=a; rej=b; });
  plPending = {p, res};
  const sc = document.createElement("script");
  sc.src = `lessons/_placement.js?v=${typeof PLACEMENT_V!=="undefined" ? PLACEMENT_V : ""}`;
  sc.onerror = () => { plPending = null; sc.remove(); rej(new Error("load")); };
  document.head.appendChild(sc);
  return p;
}
const PL_LV = ["A1","A2","B1","B2","C1"];
const plData = () => S.data.placement || null;
function plSave(){ const P = S.data.placement = S.data.placement || {}; persist(P); }
const plItem = i => PLACEMENT.blocks[Math.floor(i/8)].items[i%8];
function plBlockScore(run, b){ let c = 0; for(let k=b*8; k<b*8+8; k++) if(run.a[k]===plItem(k).a) c++; return c; }
/* Cartão da tela de Progressão: convite em destaque, teste em andamento ou resumo do último resultado. */
function placementCard(){
  const P = plData();
  if(P && P.run) return `<div class="card plcard"><h2>${t("plTitle")}</h2><p class="small muted" data-css="margin:0">${t("plCardResume")}</p>
    <div class="plactions"><button class="btn" data-go="nivelamento">${t("plResume")}</button></div></div>`;
  if(P && P.last) return `<div class="card"><p data-css="margin:0">${t("plLast",{date:fmtDate(P.last.at), l:P.last.sug})}</p>
    <div class="plactions"><button class="btn sm plain" data-go="nivelamento">${t("plSeeResult")}</button></div></div>`;
  return `<div class="card plcard"><h2>${t("plCardTitle")}</h2><p class="small muted" data-css="margin:0">${t("plCardSub")}</p>
    <div class="plactions"><button class="btn" data-go="nivelamento">${t("plInviteBtn")}</button></div></div>`;
}
function fmtDate(iso){ const [y,m,d] = iso.split("-"); return `${d}/${m}/${y}`; }
function renderPlacement(){
  setHeader();
  if(!PLACEMENT){
    app.innerHTML = `<p class="muted center">${t("loadingLesson")}</p>`;
    loadPlacement().then(()=>{ if(location.hash==="#nivelamento") renderPlacement(); }).catch(()=>{
      app.innerHTML = `<div class="card center" data-css="max-width:520px;margin:24px auto"><p>${t("plLoadFail")}</p><div class="row" data-css="justify-content:center"><button class="btn" id="retry">${t("retry")}</button></div></div>`;
      $("#retry").onclick = renderPlacement;
    });
    return;
  }
  const P = plData();
  const crumb = `<div class="crumb"><a id="back">${t("lessons")}</a> › <a data-go="progressao">${t("progress")}</a> › ${t("plTitle")}</div>`;
  let body;
  if(P && P.run) body = P.run.warn!==undefined ? plWarnView(P.run) : plBlockView(P.run);
  else if(P && P.last && !S.plIntro) body = plResultView(P.last);
  else body = plIntroView();
  app.innerHTML = `<div data-css="max-width:760px;margin:0 auto">${crumb}${body}</div>`;
  $("#back").onclick = () => { S.home = "daily"; location.hash = ""; };
  app.querySelectorAll("[data-go]").forEach(b=> b.onclick = () => { S.plIntro = false; location.hash = b.dataset.go; });
  wirePlacement();
}
function plIntroView(){
  const P = plData();
  return `<h1>${t("plTitle")}</h1><div class="card plcard"><p data-css="margin-top:0">${t("plIntroSub")}</p>
    <ul class="plsteps small"><li>${t("plStep1")}</li><li>${t("plStep2")}</li><li>${t("plStep3")}</li><li>${t("plStep4")}</li></ul>
    <div class="plactions"><button class="btn" id="plStart">${t("plStart")}</button>${P && P.last ? `<button class="btn plain" id="plBackRes">${t("plSeeResult")}</button>` : ""}</div></div>`;
}
function plDots(cur){ return `<div class="pldots">${PL_LV.map((_,i)=>`<i class="${i<cur?"done":i===cur?"on":""}"></i>`).join("")}</div>`; }
function plBlockView(run){
  const b = run.blk, base = b*8, n = run.a.slice(base, base+8).filter(x=>x>=0).length;
  const qs = PLACEMENT.blocks[b].items.map((it,k)=>{
    const i = base+k, q = fmtQ(it.q);
    const opts = run.ord[i].map((j,pos)=>`<button class="opt ${run.a[i]===j?"sel":""}" data-i="${i}" data-o="${j}">${String.fromCharCode(97+pos)}) ${esc(it.o[j])}</button>`).join("");
    return `<div class="q"><div lang="en"><span class="qn">${k+1}</span>${q}</div><div class="opts" lang="en">${opts}</div></div>`;
  }).join("");
  return `<div class="plhead"><h1 data-css="margin:0">${t("plTitle")}</h1><span class="spacer"></span><span class="tag lv">${PL_LV[b]}</span></div>
    <div class="small muted">${t("plBlock",{n:b+1})}</div>${plDots(b)}
    <div class="card">${qs}
      <p class="small muted center" id="plCount">${t("plAnswered",{n})}</p>
      <div class="plactions" data-css="justify-content:space-between"><button class="btn plain" data-go="progressao">${t("plLeave")}</button><button class="btn" id="plNext">${t(b===4?"plFinish":"plNextBlock")}</button></div>
    </div>`;
}
function plWarnView(run){
  const c = plBlockScore(run, run.warn);
  return `<h1>${t("plTitle")}</h1>${plDots(run.warn)}<div class="card plcard"><h2>${t("plWarnTitle")}</h2>
    <p class="muted">${t("plWarnSub",{c})}</p>
    <div class="plactions">${run.warn<4 ? `<button class="btn" id="plCont">${t("plContinue")}</button>` : ""}<button class="btn ${run.warn<4?"ghost":""}" id="plStop">${t("plStop")}</button></div></div>`;
}
function plResultView(last){
  const done = last.sc.filter(x=>x>=0).length;
  const allPassed = last.sc.every(x=>x>=5);
  const bars = PL_LV.map((lv,i)=>{ const c = last.sc[i]; return `<div class="lvrow ${lv===last.sug?"on":""}">
    <div class="lvh"><b>${lv}</b><span class="spacer"></span><span class="small muted">${c<0 ? t("plNotTaken") : t("plScore",{c})}</span></div>
    <div class="bar"><i data-css="width:${c<0?0:Math.round(100*c/8)}%"></i></div></div>`; }).join("");
  const focus = last.miss.map(id=>CATALOG.find(x=>x.id===id)).filter(Boolean);
  const accepted = last.acc && curLevel()===last.sug;
  return `<h1>${t("plResultTitle")}</h1>
    <div class="card plcard"><div class="plsug"><div><span class="small muted">${t("plSuggested")}</span><div class="biglv">${last.sug}</div></div></div>
      <p class="small muted">${t("plEstimate",{n:done*8, date:fmtDate(last.at)})}</p>
      ${allPassed ? `<p>${t("plAllPassed")}</p>` : ""}
      <div class="plactions">${accepted ? `<p class="small" data-css="margin:0">✓ ${t("plAcceptedNote",{l:last.sug})}</p>` : `<button class="btn" id="plAccept">${t("plAccept",{l:last.sug})}</button>`}<button class="btn plain" data-go="progressao">${t("seeProgress")}</button></div>
    </div>
    <div class="card plbars">${bars}</div>
    <h2 class="area">${t("plFocus")}</h2>
    <div class="card">${focus.length ? `<p class="small muted" data-css="margin-top:0">${t("plFocusSub")}</p>${focus.map(l=>progRow(l, esc(partName(l.part)))).join("")}` : `<p class="muted" data-css="margin:0">${t("plFocusNone")}</p>`}</div>
    <div class="card plredo"><div><h3>${t("plRedoTitle")}</h3><p class="small muted">${t("plRedoSub")}</p></div>
      <button class="btn ghost" id="plRedo"><span aria-hidden="true">↺</span> ${t("plRedo")}</button></div>`;
}
function plStartRun(){
  const P = S.data.placement = S.data.placement || {};
  P.run = {a: Array(PL_N).fill(-1), ord: Array.from({length:PL_N}, ()=>shuffledIdx(4)), blk:0};
  S.plIntro = false; track("ex", {l:"placement", x:"test"}); plSave(); renderPlacement(); window.scrollTo(0,0);
}
function plFinish(run, lastBlk){
  const sc = PL_LV.map((_,b)=> b<=lastBlk ? plBlockScore(run, b) : -1);
  const fail = sc.findIndex(x=>x>=0 && x<5);
  const sugI = fail<0 ? 4 : fail, sug = PL_LV[sugI];
  const miss = [];
  for(let i=0; i<(sugI+1)*8; i++) if(run.a[i]!==plItem(i).a && !miss.includes(plItem(i).lesson)) miss.push(plItem(i).lesson);
  const P = S.data.placement;
  delete P.run;
  P.last = {at: new Date().toISOString().slice(0,10), sc, sug, miss, acc:false};
  const answered = sc.filter(x=>x>=0).length*8;
  track("done", {l:"placement", x:"test", s: answered ? Math.round(100*sc.filter(x=>x>=0).reduce((s,x)=>s+x,0)/answered) : 0, d:sug});
  plSave(); renderPlacement(); window.scrollTo(0,0);
}
function wirePlacement(){
  const P = plData();
  const st = $("#plStart"); if(st) st.onclick = plStartRun;
  const br = $("#plBackRes"); if(br) br.onclick = () => { S.plIntro = false; renderPlacement(); };
  const rd = $("#plRedo"); if(rd) rd.onclick = () => { S.plIntro = true; renderPlacement(); window.scrollTo(0,0); };
  const ac = $("#plAccept"); if(ac) ac.onclick = () => {
    const l = P.last.sug; setLevel(l, "test"); P.last.acc = true; plSave();
    track("home", {d:"placement-accept-"+l}); toast(t("plAccepted",{l})); location.hash = "progressao";
  };
  if(!P || !P.run) return;
  const run = P.run;
  app.querySelectorAll(".opt[data-i]").forEach(b=> b.onclick = () => {
    const i = +b.dataset.i, o = +b.dataset.o;
    run.a[i] = run.a[i]===o ? -1 : o; plSave();
    b.parentNode.querySelectorAll(".opt").forEach(x=>x.classList.toggle("sel", +x.dataset.o===run.a[i]));
    const base = run.blk*8; $("#plCount").textContent = t("plAnswered",{n: run.a.slice(base, base+8).filter(x=>x>=0).length});
  });
  const nx = $("#plNext"); if(nx) nx.onclick = () => {
    const b = run.blk, base = b*8, left = run.a.slice(base, base+8).filter(x=>x<0).length;
    if(left>0) toast(left===1 ? t("missingItem1") : t("missingItemN",{n:left}));
    for(let k=base; k<base+8; k++){ const it = plItem(k), a = run.a[k]; track("answer", {l:"placement", x:PL_LV[b], i:k-base+1, ok: a===it.a ? 1 : 2, d: a<0 ? "" : it.o[a]}); }
    if(plBlockScore(run, b) < 5){ run.warn = b; plSave(); renderPlacement(); window.scrollTo(0,0); return; }
    if(b===4){ plFinish(run, 4); return; }
    run.blk = b+1; plSave(); renderPlacement(); window.scrollTo(0,0);
  };
  const co = $("#plCont"); if(co) co.onclick = () => {
    track("home", {d:"placement-continue-"+PL_LV[run.warn]});
    run.blk = run.warn+1; delete run.warn; plSave(); renderPlacement(); window.scrollTo(0,0);
  };
  const sp = $("#plStop"); if(sp) sp.onclick = () => {
    const w = run.warn; track("home", {d:"placement-stop-"+PL_LV[w]}); plFinish(run, w);
  };
}
/* Página de uma área profissional: especialidades (quando houver) e lições. */
function renderField(f){
  setHeader();
  const ls = CATALOG.filter(l=>l.area===f.id);
  /* Leituras: um bloco por texto, com as versões por nível em lista compacta. */
  const cards = isCards();
  /* Lista: uma linha por texto, com os níveis ao lado. Cartões: o texto com resumo e botões de nível. */
  const textRow = ls => { const h = ls[0];
    return `<div class="trow"><span class="pi" aria-hidden="true">${h.icon}</span><span class="pt"><b>${esc(h.setTitle||h.title)}</b><span class="small muted">${eraTag(h)}${h.setSub?esc(txUI(h.setSub)):""}</span></span>
      <span class="minilv" role="group" aria-label="${t("chooseTextLevel").replace(/:$/,"")}">${ls.map(x=>{ const st = lessonState(x);
        return `<button class="${st.done?"done":st.started?"part":""}" data-id="${x.id}" aria-label="${esc(x.title)} — ${x.level}">${x.level}${st.done?" ✓":""}</button>`; }).join("")}</span></div>`; };
  const grid = arr => {
    const plain = arr.filter(l=>!l.set), sets = [...new Set(arr.filter(l=>l.set).map(l=>l.set))];
    if(!cards) return `<div class="llist">${plain.map(l=>lessonRow(l,"")).join("")}${sets.map(id=>textRow(setOf(arr.find(l=>l.set===id)))).join("")}</div>`;
    return (plain.length ? `<div class="grid">${plain.map(lessonCard).join("")}</div>` : "")
      + sets.map(id => { const ls = setOf(arr.find(l=>l.set===id)); const h = ls[0];
          return `<div class="card setcard"><div class="sethead"><span class="pi">${h.icon}</span><div><h3>${esc(h.setTitle||h.title)}</h3><p class="small muted">${eraTag(h)}${h.setSub?esc(txUI(h.setSub)):""}</p></div></div>
            ${h.setSum?`<p class="setsum">${esc(txUI(h.setSum))}</p>`:""}
            <p class="setpick">${t("chooseTextLevel")}</p><div class="lvpicks">${ls.map(x=>{ const st = lessonState(x);
              return `<button class="lvpick2 ${st.done?"done":""}" data-id="${x.id}" aria-label="${esc(x.title)} — ${x.level}">${x.level}${st.done?` <span class="okm">✓</span>`:""}${exDots(x)}</button>`; }).join("")}</div></div>`; }).join("");
  };
  let body;
  if(!ls.length) body = `<p class="muted">${t("fieldEmpty")}</p>`;
  else {
    const general = ls.filter(l=>!l.sub);
    body = (general.length ? (f.subs.length ? `<h2 class="area">${t("general")}</h2>` : "") + grid(general) : "")
      + f.subs.map(sb=>{ const a = ls.filter(l=>l.sub===sb.id); return a.length ? `<h2 class="area">${esc(nameOf(sb))}</h2>${grid(a)}` : ""; }).join("");
  }
  const n = textCount(ls);
  app.innerHTML = `<div class="crumb"><a id="back">${t("lessons")}</a> › ${t("pro")}</div><h1>${f.icon} ${esc(nameOf(f))}</h1>
    ${n ? `<div class="resbar"><span class="cnt">${t(n===1?"nText1":"nTextN",{n})}</span>${viewSwitch()}</div>` : ""}${body}`;
  $("#back").onclick = () => { S.home="pro"; location.hash=""; };
  wireView(app, () => { const y = window.scrollY; renderField(f); window.scrollTo(0, y); });
  wireCards();
}

/* Lição anterior e próxima: Inglês Cotidiano segue a ordenação escolhida na página inicial (ebook ou nível);
   lições profissionais seguem a ordem da própria área. */
function lessonSeq(l){
  const daily = l.area==="Inglês Cotidiano";
  let ls = CATALOG.filter(x=>x.area===l.area).slice().sort((a,b)=>(a.order||0)-(b.order||0));
  if(daily && (S.data.prefs||{}).sort==="level"){
    const LV = ["A1","A2","B1","B2","C1","C2"];
    const rank = x => { const i = LV.indexOf(x.level); return i<0 ? 99 : i; };
    ls = ls.sort((a,b)=> rank(a)-rank(b) || (a.order||0)-(b.order||0));
  }
  const i = ls.findIndex(x=>x.id===l.id);
  return {prev: i>0 ? ls[i-1] : null, next: i>=0 && i<ls.length-1 ? ls[i+1] : null};
}
function lessonNav(l, cls){
  const {prev, next} = lessonSeq(l);
  const btn = (m, k, c) => m ? `<button class="ln ${c}" data-go="${m.id}"><b><i class="full" data-css="font-style:normal">${lt(k)}</i><i class="short" data-css="font-style:normal">${lt(k+"Short")}</i></b><span>${esc(m.title)}</span></button>` : `<span class="ln gap"></span>`;
  return `<nav class="lnav ${cls}" aria-label="${esc(lt("progress"))}">${btn(prev,"prevLesson","prev")}<button class="ln prog" data-go="progressao"><b>${lt("progress")}</b></button>${btn(next,"nextLesson","next")}</nav>`;
}
/* Setas compactas no topo da lição (16/12/2026); a navegação completa, com Progressão, fica no fim da página. */
function lessonArrows(l){
  const {prev, next} = lessonSeq(l);
  const P = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M15 6l-6 6 6 6"/></svg>';
  const N = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 6l6 6-6 6"/></svg>';
  const b = (m, k, ic) => { const lb = m ? `${lt(k)}: ${m.title}` : lt(k); return `<button class="arw" ${m?`data-go="${m.id}"`:"disabled"} aria-label="${esc(lb)}" title="${esc(lb)}">${ic}</button>`; };
  return `<nav class="arrows" aria-label="${esc(lt("prevLessonShort").replace(/[←→]/g,"").trim()+" / "+lt("nextLessonShort").replace(/[←→]/g,"").trim())}">${b(prev,"prevLesson",P)}${b(next,"nextLesson",N)}</nav>`;
}
/* ---------- Leituras do Inglês Profissional (08/12/2026) ----------
   Um texto em quatro versões (A2–C1), cada versão numa lição própria com o mesmo "set".
   Abas: Texto (explanation, em inglês), Glossário (vocab), Prática e Escrita (writing: tarefa e prompt para IA). */
const txUI = v => v==null ? "" : (typeof v==="string" ? v : (v[uiLang()] || v.pt || v.en || ""));
const setOf = l => CATALOG.filter(x=>x.set && x.set===l.set).sort((a,b)=> CEFR.indexOf(a.level)-CEFR.indexOf(b.level));
function levelSwitch(l){
  const sib = setOf(l); if(sib.length<2) return "";
  return `<div class="lvsw" role="group" aria-label="${lt("textLevel")}"><span class="small muted">${lt("textLevel")}</span>${sib.map(x=>`<button data-go="${x.id}" data-lv="${x.level}" class="${x.id===l.id?"on":""}" aria-pressed="${x.id===l.id}">${x.level}</button>`).join("")}</div>`;
}
function readingText(l){
  const src = (l.sources||[]).map(s=>`<li>${s.url?`<a href="${esc(s.url)}" target="_blank" rel="noopener noreferrer">${esc(s.title)}</a>`:esc(s.title)}${s.note?` — ${esc(tx(s.note))}`:""}</li>`).join("");
  return `<div class="expl rtext" lang="en">${l.explanation}</div>
    ${l.credit?`<p class="small muted">${esc(tx(l.credit))}</p>`:""}
    ${src?`<h3 class="srch">${lt("sources")}</h3><ul class="small srcs">${src}</ul>`:""}`;
}
function writingPanel(l){
  const w = l.writing;
  return `<div class="expl" lang="${S.lang==="en"?"en":"pt-BR"}">${tx(w.task)}</div>
    <h3 class="srch">${lt("promptTitle")}</h3>
    <p class="small muted">${esc(lt("promptHow"))}</p>
    <pre class="prompt" lang="en">${esc(w.prompt.trimEnd())}</pre>
    <button class="btn sm" id="copyPrompt">${lt("copyPrompt")}</button>`;
}
function renderLesson(){
  setHeader();
  stopAudio();
  const l = S.lesson, exs = exsOf(l);
  if(!(S.ex < exs.length)) S.ex = 0;
  const ex = exs[S.ex];
  S.lang = lessonLang(l);
  const langs = langsOf(langSrc(l)), bi = langs.length > 1, rd = l.kind==="reading";
  if(S.tab==="vocab" && !l.vocab) S.tab="ex";
  if(S.tab==="write" && !l.writing) S.tab="ex";
  const pager = exs.length>1 ? `<div class="pager"><span class="small muted">${lt("exercises")}</span>${
    exs.map((e,i)=>`<button class="pg ${i===S.ex?"on":""} ${exDone(l,e)?"done":""}" data-i="${i}" title="${esc(tx(e.title))}">${i+1}</button>`).join("")}</div>` : "";
  let body;
  if(S.tab==="expl"){ body = rd ? readingText(l) : `<div class="expl" lang="${S.lang==="en"?"en":"pt-BR"}">${tx(l.explanation)}</div>`; }
  else if(S.tab==="write"){ body = writingPanel(l); }
  else if(S.tab==="vocab"){ body = `<div class="expl">${tx(l.vocab)}</div>`; }
  else {
    body = `${pager}<h2 data-css="margin-top:6px">${esc(tx(ex.title))}</h2>
      <div class="instr">${esc(tx(ex.instructions))}</div>
      ${rd ? `<details class="reread"><summary>${lt("reread")}</summary><div class="expl rtext" lang="en">${l.explanation}</div></details>` : ""}
      <div class="resetbar" id="resetbar"></div>
      <div id="exBody"></div>
      ${exs.length>1 ? `<div data-css="margin-top:24px">${pager}</div>`:""}`;
  }
  app.innerHTML = `
    <div class="crumbrow"><div class="crumb"><a id="back">${t("lessons")}</a> › ${fieldOf(l.area)?`<a id="backField">${esc(nameOf(fieldOf(l.area)))}</a> › `:""}${esc(l.title)}</div>${lessonArrows(l)}</div>
    <h1>${l.icon} ${esc(l.title)}</h1>
    <div class="lmeta">${rd ? levelSwitch(l) : ""}
    <div class="metarow"><div class="tags">${rd && setOf(l).length>1 ? "" : `<span class="tag lv">${l.level}</span>`}<span class="tag">${esc(areaLabel(l))}</span>${eraTag(metaOf(l)||l)}${metaOf(l) && lessonState(metaOf(l)).done?`<span class="tag okt">✓ ${lt("concluded")}</span>`:""}</div>${bi?`<div class="langsw" title="${t("explLang")}">${langs.map(k=>`<button data-l="${k}" class="${S.lang===k?"on":""}">${k.toUpperCase()}</button>`).join("")}</div>`:""}</div></div>
    <div class="tabs">${(()=>{
      /* Leituras: Texto, Glossário, Prática, Escrita. Lições de gramática: Explicação, Prática, Vocabulário. */
      const tExpl = `<button class="tab ${S.tab==="expl"?"on":""}" data-t="expl">${lt(rd?"tabText":"tabExpl")}</button>`;
      const tEx = `<button class="tab ${S.tab==="ex"?"on":""}" data-t="ex">${lt("tabPractice")}</button>`;
      const tVoc = l.vocab ? `<button class="tab ${S.tab==="vocab"?"on":""}" data-t="vocab">${lt(rd?"tabGlossary":"tabVocab")}</button>` : "";
      const tWr = l.writing ? `<button class="tab ${S.tab==="write"?"on":""}" data-t="write">${lt("tabWriting")}</button>` : "";
      return rd ? tExpl + tVoc + tEx + tWr : tExpl + tEx + tVoc + tWr;
    })()}</div>
    <div class="card panel">${body}</div>
    ${lessonNav(l,"lnav-bottom")}`;
  app.querySelectorAll(".lnav [data-go], .arrows [data-go]").forEach(b=> b.onclick = () => { closeSheet(); location.hash = b.dataset.go; });
  $("#back").onclick = () => { S.home = fieldOf(l.area) ? "pro" : "daily"; location.hash=""; };
  const bf = $("#backField"); if(bf) bf.onclick = () => { location.hash = "area/"+l.area; };
  app.querySelectorAll(".tab").forEach(b=> b.onclick=()=>{ if(S.tab!==b.dataset.t) track("tab",{l:l.id, d:b.dataset.t}); S.tab=b.dataset.t; closeSheet(); renderLesson(); });
  app.querySelectorAll(".metarow .langsw button").forEach(b=> b.onclick=()=> setLang(b.dataset.l));
  app.querySelectorAll(".pg").forEach(b=> b.onclick=()=>{ S.ex=+b.dataset.i; closeSheet(); renderLesson(); window.scrollTo(0,0); });
  app.querySelectorAll(".lvsw [data-go]").forEach(b=> b.onclick=()=>{ track("home",{d:"text-level-"+b.dataset.lv}); location.hash = b.dataset.go; });
  const cp = $("#copyPrompt"); if(cp) cp.onclick = () => {
    navigator.clipboard.writeText(l.writing.prompt).then(()=>{ toast(lt("promptCopied")); track("tab",{l:l.id, d:"prompt-copy"}); }, ()=>toast(lt("promptCopyFail")));
  };
  if(S.tab==="ex"){ trackEx(l, ex); ex.type==="mc" ? renderMC(l,ex) : renderGap(l,ex); }
}

/* ---------- Múltipla escolha por item ---------- */
/* Ordem embaralhada das alternativas; evita repetir a ordem anterior. */
function shuffledIdx(n, avoid){
  let a;
  for(let tries=0; tries<10; tries++){
    a = [...Array(n).keys()];
    for(let k=n-1;k>0;k--){ const r=new Uint32Array(1); crypto.getRandomValues(r); const m=r[0]%(k+1); [a[k],a[m]]=[a[m],a[k]]; }
    if(!avoid || a.join()!==avoid.join()) break;
  }
  return a;
}
/* Enunciado da múltipla escolha. Troca de falas escrita como "Fala A" — "Fala B" vira uma fala por linha,
   aberta por travessão e sem aspas (norma dos diálogos em português). Texto depois das falas: na mesma linha,
   ou numa linha própria quando começa com →. */
const BLANK_HTML = '<b data-css="letter-spacing:2px">_____</b>';
function fmtQ(q){
  const m = q.match(/^("[^"]*"(?:\s*—\s*"[^"]*")+)(.*)$/);
  if(!m) return esc(q).replace("___", BLANK_HTML);
  const lines = m[1].match(/"[^"]*"/g).map(x=>"— "+x.slice(1,-1));
  const rest = m[2].trim();
  if(rest){ if(rest.startsWith("→")) lines.push(rest); else lines[lines.length-1] += " "+rest; }
  return `<span class="dlg">${lines.map(l=>`<span>${esc(l)}</span>`).join("")}</span>`.replace("___", BLANK_HTML);
}
function renderMC(l, ex){
  const p = progEx(l, ex);
  const box = $("#exBody");
  const atEnd = ex.reveal==="end";   /* difícil: correção só no final, de uma vez */
  if(!Array.isArray(p.order) || p.order.length!==ex.items.length || p.order.some((o,i)=>!Array.isArray(o) || o.length!==ex.items[i].o.length)){
    const prev = p.prevOrder || [];
    p.order = ex.items.map((it,i)=>shuffledIdx(it.o.length, prev[i]));
    delete p.prevOrder; persist();
  }
  box.innerHTML = ex.items.map((it,i)=>{
    const ans = p.answers[i];
    const shown = atEnd ? p.checked : ans!==undefined;
    const q = fmtQ(it.q);
    const opts = p.order[i].map((j,pos)=>{
      const o = it.o[j];
      let cls="opt";
      if(shown){ if(j===it.a) cls+=" right"; else if(j===ans) cls+=" wrong"; }
      else if(j===ans) cls+=" sel";
      return `<button class="${cls}" data-q="${i}" data-o="${j}" ${shown?"disabled":""}>${String.fromCharCode(97+pos)}) ${esc(o)}</button>`;
    }).join("");
    const au = auOf(l, ex), hasAu = au.includes(i+1) && (ex.listen || shown);
    const why = shown ? `<div class="why ${ans===it.a?"ok":"no"}">${ans===it.a?`<b>${CORRECT[S.lang]||t("correct")}</b> `:""}${tx(it.why)}</div>` : "";
    return `${it.part?`<h3 class="qpart">${tx(it.part)}</h3>`:""}<div class="q"><div lang="en">${hasAu?playBtn(i+1):""}<span class="qn">${i+1}</span>${q}</div><div class="opts" lang="en">${opts}</div>${why}</div>`;
  }).join("") + mcSummary(ex,p);
  wirePlay(box, l, ex);
  box.querySelectorAll(".opt").forEach(b=> b.onclick=()=>{
    const i=+b.dataset.q;
    if(atEnd){ if(p.checked) return; }
    else if(p.answers[i]!==undefined) return;
    p.answers[i]=+b.dataset.o; persist(p);
    const kb = kbNav;
    if(!atEnd){
      track("answer", {l:l.id, x:ex.id, i:i+1, ok: p.answers[i]===ex.items[i].a ? 1 : 2, d: ex.items[i].o[p.answers[i]]});
      if(Object.keys(p.answers).length===ex.items.length) trackDone(l, ex, p);
    }
    const y = window.scrollY; renderLesson(); window.scrollTo(0,y);
    if(kb){
      const nx = [...document.querySelectorAll(".opt:not(:disabled)")].find(o => +o.dataset.q > i && (atEnd || p.answers[+o.dataset.q]===undefined))
        || document.querySelector(`.opt[data-q="${i}"]:not(:disabled)`) || $("#check") || $("#redo");
      if(nx) nx.focus({preventScroll:false});
    }
  });
  const ck=$("#check"); if(ck) ck.onclick=()=>{
    const left = ex.items.length-Object.keys(p.answers).length;
    if(left>0) toast(left===1?lt("missingItem1"):lt("missingItemN",{n:left}));
    ex.items.forEach((it,i)=>{ const a=p.answers[i]; track("answer", {l:l.id, x:ex.id, i:i+1, ok: a===it.a ? 1 : 2, d: a===undefined ? "" : it.o[a]}); });
    trackDone(l, ex, p);
    p.checked=true; persist(p); renderLesson();
    const s=document.querySelector(".score"); if(s) s.scrollIntoView({behavior:"smooth",block:"center"});
  };
  wireReset(p);
}
/* Guarda a melhor nota de cada exercício (em %), que sobrevive ao "Refazer". Usada pela trilha. */
function recordBest(p, c, tot){
  const pct = tot ? Math.round(100*c/tot) : 0;
  if(p.best >= pct) return;
  const m = S.lesson && metaOf(S.lesson), was = m && lessonState(m).done;
  p.best = pct; p.bestAt = new Date().toISOString().slice(0,10); persist(p);
  if(m && !was && lessonState(m).done){
    toast(lt("lessonDoneToast"));
    const tg = document.querySelector(".metarow .tags");
    if(tg && !tg.querySelector(".okt")) tg.insertAdjacentHTML("beforeend", `<span class="tag okt">✓ ${lt("concluded")}</span>`);
  }
  const up = checkTrail(); if(up) toast(lt("levelUpToast",{l:up}));
}
function scoreBox(c,tt){
  const msg = c===tt ? lt("perfect") : c>=tt*0.7 ? lt("good") : lt("retryExpl");
  return `<div class="score"><b>${c}/${tt}</b><span class="msg">${msg}</span><button class="btn plain" id="redo">${lt("redo")}</button></div>`;
}
function mcSummary(ex,p){
  const n = Object.keys(p.answers).length, total = ex.items.length;
  if(ex.reveal==="end" && !p.checked)
    return `<div class="center"><p class="small muted">${lt("answered",{n,total})}</p><button class="btn" id="check" ${n===0?"disabled":""}>${lt("check")}</button></div>`;
  if(ex.reveal!=="end" && n<total) return `<p class="small muted center">${lt("answered",{n,total})}</p>`;
  const [c,tot]=exScore(ex,p);
  recordBest(p, c, tot);
  return scoreBox(c,tot);
}

/* ---------- Preencher texto/diálogo com banco de opções ---------- */
function bankOf(ex){
  if(ex._bank) return ex._bank;
  if(ex.bank){ ex._bank = ex.bank.slice(); return ex._bank; }
  const set = new Set(); Object.values(ex.answers).forEach(a=>set.add(a[0]));
  const order=["up","down","in","out","by","on","off","over","away","back","around","through","along","apart"];
  if(ex.layout==="dialogue" || ![...set].every(w=>order.includes(w))){ ex._bank = [...set].sort((a,b)=>a.localeCompare(b)); }
  else { ex._bank=[...set].sort((a,b)=>order.indexOf(a)-order.indexOf(b)); ex._fixed=true; }
  return ex._bank;
}
/* Opções da lacuna: as da própria lacuna (ex.opts[n]) ou o banco geral, sempre em ordem embaralhada.
   A ordem fica guardada no progresso (p.optOrder; chave "b" para o banco geral) e muda a cada "Apagar respostas",
   sem repetir a ordem anterior (p.prevOptOrder). */
function isPerm(a, n){ return Array.isArray(a) && a.length===n && a.every(j=>Number.isInteger(j) && j>=0 && j<n) && new Set(a).size===n; }
/* Banco com famílias (ex.families: formas do mesmo verbo): embaralha as famílias, nunca as formas dentro delas. */
function famGroups(ex, base){
  const seen = new Set(), g = [];
  base.forEach((w,i)=>{ if(seen.has(i)) return;
    const f = ex.families.find(f=>f.includes(w)), ix = f ? f.map(x=>base.indexOf(x)) : [i];
    ix.forEach(j=>seen.add(j)); g.push(ix); });
  return g;
}
function optionsFor(ex, p, n){
  const own = ex.opts && ex.opts[n];
  const base = own || bankOf(ex), fam = !own && ex.families, key = own ? String(n) : fam ? "f" : "b";
  if(!own && ex._fixed) return base;   /* partículas (up, down, in...) ficam na ordem lógica */
  p.optOrder = isObj(p.optOrder) ? p.optOrder : {};
  if(!isPerm(p.optOrder[key], base.length)){
    const prev = isObj(p.prevOptOrder) && isPerm(p.prevOptOrder[key], base.length) ? p.prevOptOrder[key] : null;
    if(fam){ const g = famGroups(ex, base); p.optOrder[key] = shuffledIdx(g.length).flatMap(i=>g[i]); }
    else p.optOrder[key] = shuffledIdx(base.length, prev);
    if(isObj(p.prevOptOrder)){ delete p.prevOptOrder[key]; if(!Object.keys(p.prevOptOrder).length) delete p.prevOptOrder; }
    persist();
  }
  return p.optOrder[key].map(j=>base[j]);
}
function capIfStart(before, val){
  if(sheetCaseSensitive) return val;
  const plain = before.replace(/<[^>]*>/g,"").trim();
  if(plain==="" || /[.?!]$/.test(plain)) return val.charAt(0).toUpperCase()+val.slice(1);
  return val;
}
let sheetCaseSensitive = false;
function renderGap(l, ex){
  sheetCaseSensitive = !!ex.caseSensitive;
  const p = progEx(l, ex);
  const box = $("#exBody");
  const reveal = p.checked && S.reveal === l.id+"/"+ex.id;
  const typed = ex.input==="type";
  /* Pista ao lado da lacuna (ex.: palavra-base na formação de palavras). */
  const hintHTML = n => ex.hint && ex.hint[n] ? `<span class="hint">(${esc(ex.hint[n])})</span>` : "";
  const blankHTML = (n, before) => {
    const v = p.answers[n]; const accepted = ex.answers[n];
    let cls="blank", inner;
    if(p.checked){
      /* Depois da correção, o texto mantém as respostas do aluno; as certas só aparecem se ele pedir. */
      const ok = accepts(ex, accepted, v);
      if(ok){ cls += " ok"; inner = `<span class="v">${esc(capIfStart(before, v))}</span>`; }
      else if(reveal){ cls += " rev"; inner = `<span class="v">${esc(capIfStart(before, accepted[0]))}</span>`; }
      else { cls += " no"; inner = v ? `<span class="v">${esc(capIfStart(before,v))}</span>` : `<span class="v" data-css="text-decoration:none">&nbsp;</span>`; }
    } else if(typed){
      /* O valor entra depois, pela propriedade value (nunca como HTML). Corretor e sugestões desligados: entregariam a resposta. */
      const w = Math.min(40, Math.max(6, ...accepted.map(a=>a.length)) + 2);
      return `<span class="blank typed"><span class="n">${n}</span><input class="tin" data-n="${n}" type="text" lang="en" maxlength="${TYPED_MAX}" autocomplete="off" autocorrect="off" autocapitalize="off" spellcheck="false" enterkeyhint="next" data-css="width:${w}ch" aria-label="${esc(lt("blank",{n}))}"></span>${hintHTML(n)}`;
    } else {
      if(S.activeBlank===n) cls+=" active";
      inner = `<span class="v">${v?esc(capIfStart(before,v)):"&nbsp;"}</span>`;
    }
    return `<button class="${cls}" data-n="${n}" aria-label="${esc(lt("blank",{n})+(v?": "+v:""))}" ${p.checked?"disabled":""}><span class="n">${n}</span>${inner}</button>${hintHTML(n)}`;
  };
  const fill = text => {
    const parts = text.split(/\[\[(\d+)\]\]/); let out="", before="";
    parts.forEach((seg,i)=>{ if(i%2===0){ out+=esc(seg); before+=seg; } else { out+=blankHTML(+seg, before); before+="x"; } });
    return out;
  };
  let html = ex.scene ? `<div class="scene">${esc(tx(ex.scene))}</div>` : "";
  if(ex.layout==="dialogue"){
    /* O áudio entrega as respostas, então só aparece depois da correção. */
    const au = p.checked ? auOf(l, ex) : [];
    if(au.length) html += `<button class="btn plain sm playall" id="playAll">${lt("playAll")}</button>`;
    /* Fala sem personagem (sp vazio) = narração, em itálico e sem áudio. */
    html += `<div class="lines" lang="en">${ex.lines.map(([sp,line],i)=> !sp ? `<p class="narr">${fill(line)}</p>` : au.includes(i+1)
      ? `<p class="au">${playBtn(i+1)}<span><span class="sp">${esc(sp)}:</span> ${fill(line)}</span></p>`
      : `<p><span class="sp">${esc(sp)}:</span> ${fill(line)}</p>`).join("")}</div>`;
  } else if(ex.layout==="text"){
    /* Texto corrido, sem numeração (ex.: open cloze). */
    /* Linha que começa com "## " = título de seção (ex.: dois textos no mesmo exercício). */
    html += `<div class="lines text" lang="en">${ex.lines.map(line=> line.startsWith("## ") ? `<h4 class="tsub">${esc(line.slice(3))}</h4>` : `<p>${fill(line)}</p>`).join("")}</div>`;
  } else if(ex.layout==="transform"){
    /* Reescrita com palavra-chave: frase original, palavra-chave e frase nova com a lacuna. */
    html += `<div class="lines" lang="en">${ex.lines.map((it,i)=>`<div class="tf"><p class="src"${ex.srcLang?` lang="${esc(ex.srcLang)}"`:""}><span class="num muted">${i+1}.</span> ${esc(it.src)}</p><p class="key">${esc(tx(it.key))}</p><p class="tgt">${fill(it.text)}</p></div>`).join("")}</div>`;
  } else {
    html += `<div class="lines list" lang="en">${ex.lines.map((line,i)=>`<p><span class="num">${i+1}.</span><span>${fill(line)}</span></p>`).join("")}</div>`;
  }
  const total = Object.keys(ex.answers).length, filled = Object.keys(ex.answers).filter(k=>p.answers[k]).length;
  if(!p.checked){
    html += `<div class="center"><p class="small muted" id="filledMsg">${lt("filled",{n:filled,total})}</p><button class="btn" id="check" ${filled===0?"disabled":""}>${lt("check")}</button></div>`;
  } else {
    const [c,tot] = exScore(ex,p);
    recordBest(p, c, tot);
    html += scoreBox(c,tot);
    if(c<tot) html += `<div class="revealbar"><button class="btn plain sm" id="reveal">${reveal?lt("hideAnswers"):lt("showAnswers")}</button></div>`;
    html += `<div class="corr">${Object.keys(ex.answers).map(k=>{
      const acc=ex.answers[k], ok=accepts(ex, acc, p.answers[k]);
      const alt = acc.length>1 ? ` <span class="muted small">(${lt("also")}: ${esc(acc.slice(1,5).join(" / "))}${acc.length>5?" …":""})</span>` : "";
      return `<div><span class="k ${ok?"ok":"no"}">${ok?"✓":"✗"} ${k}</span> ${tx(ex.why[k])}${alt}</div>`;
    }).join("")}</div>`;
  }
  box.innerHTML = html;
  box.querySelectorAll("button.blank").forEach(b=> b.onclick=()=> openSheet(l, ex, +b.dataset.n));
  if(typed && !p.checked) wireTyped(box, ex, p, total);
  const rv=$("#reveal"); if(rv) rv.onclick=()=>{ if(!reveal) track("reveal",{l:l.id, x:ex.id}); S.reveal = reveal ? null : l.id+"/"+ex.id; const y=window.scrollY; renderLesson(); window.scrollTo(0,y); };
  wirePlay(box, l, ex);
  const ck=$("#check"); if(ck) ck.onclick=()=>{
    /* Contagem refeita na hora: nas respostas digitadas, o aluno preenche sem redesenhar a tela. */
    const filled = Object.keys(ex.answers).filter(k=>p.answers[k]).length;
    if(filled<total){ toast(total-filled===1?lt("missingBlank1"):lt("missingBlankN",{n:total-filled})); }
    Object.keys(ex.answers).forEach(k=>{ const v=p.answers[k]; track("answer", {l:l.id, x:ex.id, i:+k, ok: accepts(ex, ex.answers[k], v) ? 1 : 2, d: typed ? statText(v) : (v||"")}); });
    trackDone(l, ex, p);
    p.checked=true; persist(p); closeSheet(); renderLesson();
    const s=document.querySelector(".score"); if(s) s.scrollIntoView({behavior:"smooth",block:"center"});
  };
  wireReset(p);
}

/* ---------- Resposta digitada ----------
   Cada tecla guarda a resposta (sem redesenhar a tela, para não perder o foco). Enter vai para a próxima lacuna. */
function wireTyped(box, ex, p, total){
  const ins = [...box.querySelectorAll("input.tin")];
  const msg = $("#filledMsg"), ck = $("#check");
  const count = () => Object.keys(ex.answers).filter(k=>p.answers[k]).length;
  ins.forEach((inp,i)=>{
    const n = inp.dataset.n;
    inp.value = typeof p.answers[n]==="string" ? p.answers[n] : "";
    inp.oninput = () => {
      const v = inp.value.slice(0, TYPED_MAX);
      if(v.trim()) p.answers[n] = v; else delete p.answers[n];
      persist(p);
      const f = count();
      if(msg) msg.textContent = lt("filled",{n:f,total});
      if(ck) ck.disabled = f===0;
    };
    inp.onkeydown = e => {
      if(e.key!=="Enter") return;
      e.preventDefault();
      const next = ins[i+1]; if(next) next.focus(); else inp.blur();
    };
  });
}

/* ---------- Apagar progresso do exercício ---------- */
function wireReset(p){
  const doReset = () => { if(S.lesson){ const e=exsOf(S.lesson)[S.ex]; if(e){ track("redo",{l:S.lesson.id, x:e.id}); S.exStart=Date.now(); } } S.reveal=null; p.answers={}; p.checked=false; if(p.optOrder){ p.prevOptOrder=p.optOrder; delete p.optOrder; } if(p.order){ p.prevOrder=p.order; delete p.order; } persist(p); closeSheet(); renderLesson(); window.scrollTo(0,0); toast(lt("erased")); };
  const r = $("#redo"); if(r) r.onclick = doReset;
  const bar = $("#resetbar"); if(!bar) return;
  const has = p.checked || Object.keys(p.answers).length>0;
  if(!has){ bar.innerHTML=""; return; }
  const idle = () => {
    bar.innerHTML = `<button class="linkbtn" id="rsAsk">${lt("resetAsk")}</button>`;
    $("#rsAsk").onclick = () => {
      bar.innerHTML = `<span>${lt("resetConfirm")}</span><button class="btn plain sm" id="rsNo">${lt("cancel")}</button><button class="btn danger sm" id="rsYes">${lt("erase")}</button>`;
      $("#rsNo").onclick = idle; $("#rsYes").onclick = doReset;
    };
  };
  idle();
}

/* ---------- Painel de opções ---------- */
let sheetCtx=null;
function openSheet(l, ex, n){
  sheetCtx={l,ex}; S.activeBlank=n;
  const p = prog(l.id, ex.id);
  $("#sheetTitle").textContent = lt("blank",{n});
  $("#sheetClear").textContent = lt("clear"); $("#sheetClose").textContent = lt("close");
  const chipHTML = o=>`<button class="chip ${p.answers[n]!==undefined && same(ex,p.answers[n],o)?"sel":""}" data-v="${esc(o)}">${esc(o)}</button>`;
  const os = optionsFor(ex, p, n), fams = !(ex.opts && ex.opts[n]) && ex.families;
  $("#chips").innerHTML = fams ? os.map(o=>{ const f = fams.find(f=>f.includes(o)); return !f ? chipHTML(o) : f[0]===o ? `<span class="fam">${f.map(chipHTML).join("")}</span>` : ""; }).join("") : os.map(chipHTML).join("");
  $("#chips").classList.toggle("fams", !!fams);
  $("#chips").querySelectorAll(".chip").forEach(c=> c.onclick=()=> pick(c.dataset.v));
  $("#sheet").classList.add("open");
  refreshGap();
  /* A lacuna escolhida fica visível acima do painel (antes, o painel cobria a primeira lacuna). */
  requestAnimationFrame(() => scrollToBlank(n));
  if(kbNav){ const c = $("#chips .chip.sel") || $("#chips .chip"); if(c) c.focus(); }
}
function pick(v){
  const {l,ex}=sheetCtx; const p=prog(l.id,ex.id);
  p.answers[S.activeBlank]=v; persist(p);
  const keys=Object.keys(ex.answers).map(Number);
  const next = keys.find(k=>k>S.activeBlank && !p.answers[k]) ?? keys.find(k=>!p.answers[k]);
  if(next!==undefined){ openSheet(l,ex,next); } else { closeSheet(); refreshGap(); focusBlank(S.lastBlank); }
}
function scrollToBlank(n){
  const b=document.querySelector(`.blank[data-n="${n}"]`); if(!b) return;
  const r=b.getBoundingClientRect(), sh=$("#sheet").classList.contains("open") ? $("#sheet").getBoundingClientRect().height : 0;
  const room = window.innerHeight - sh;   /* área visível acima do painel */
  if(r.bottom > room - 16 || r.top < 80) window.scrollBy({top: r.top - Math.max(90, (room - r.height)/2), behavior:"smooth"});
}
/* Teclado: depois de redesenhar a tela, o foco volta para onde o aluno estava (antes, ia para o topo da página). */
let kbNav = false;
document.addEventListener("keydown", e => { if(e.key==="Tab" || e.key==="Enter" || e.key===" ") kbNav = true; }, true);
document.addEventListener("pointerdown", () => { kbNav = false; }, true);
function focusBlank(n){ if(!kbNav || n==null) return; const b = document.querySelector(`button.blank[data-n="${n}"]`) || document.querySelector("#check") || document.querySelector("#redo"); if(b) b.focus(); }
function refreshGap(){ const y=window.scrollY; if(S.lesson && S.tab==="ex"){ renderLesson(); window.scrollTo(0,y); } }
function closeSheet(){ $("#sheet").classList.remove("open"); if(S.activeBlank!=null) S.lastBlank=S.activeBlank; S.activeBlank=null; }
$("#sheetClose").onclick=()=>{ closeSheet(); refreshGap(); focusBlank(S.lastBlank); };
document.addEventListener("keydown", e => { if(e.key==="Escape" && $("#sheet").classList.contains("open")){ closeSheet(); refreshGap(); focusBlank(S.lastBlank); } });
$("#sheetClear").onclick=()=>{ if(!sheetCtx) return; const p=prog(sheetCtx.l.id,sheetCtx.ex.id); delete p.answers[S.activeBlank]; persist(p); openSheet(sheetCtx.l,sheetCtx.ex,S.activeBlank); };

/* ---------- Cabeçalho ---------- */
$("#brand").onclick=()=>{ if(S.code){ codeShown=false; if(location.hash.length>1) location.hash=""; else route(); } };
$("#setBtn").onclick = e => { e.stopPropagation(); openMenu($("#setMenu").hidden); };
document.addEventListener("click", e => { const m = $("#setMenu"); if(!m.hidden && !m.contains(e.target) && !$("#setBtn").contains(e.target)) openMenu(false); }, true);
document.addEventListener("keydown", e => { if(e.key==="Escape" && !$("#setMenu").hidden){ openMenu(false); $("#setBtn").focus(); } });
$("#codepill").onclick=()=>{
  closeSheet(); openMenu(false);
  app.innerHTML = `<div class="card" data-css="max-width:520px;margin:24px auto">
    <h2>${t("yourCode")}</h2>${codeBox()}
    <div class="row" data-css="margin-top:16px">${codeToggleBtn()}<button class="btn plain" id="cp">${t("copy")}</button><button class="btn ghost" id="out">${t("logout")}</button><span class="spacer"></span><button class="btn" id="bk">${t("back")}</button></div>
    <p class="small muted" data-css="margin-top:14px">${t("logoutNote")}</p>${noStats()?`<p class="small muted">${t("noStatsNote")}</p>`:""}${mailBox()}</div>`;
  $("#cp").onclick=copyCode; refreshCode(); wireMail();
  $("#out").onclick=async()=>{
    const ok = await pushRemote();
    /* Enviado: apaga a cópia deste aparelho. Sem conexão: mantém a cópia (sem o código) para enviar na próxima entrada. */
    if(ok) localDel(S.hash); else toast(t("logoutPending"));
    S.code=null; S.hash=null; S.data=null; S.dirty=false; setLast(null); codeShown=false; refreshCode();
    if(location.hash.length>1) location.hash=""; else route();
  };
  $("#bk").onclick=()=>{ codeShown=false; route(); };
};

/* ---------- Modo claro / escuro ----------
   Sem escolha: segue o aparelho. A escolha do aluno fica neste aparelho e nos dados do código (prefs.theme). */
const THEME_KEY = "ep-theme";
const okTheme = v => v==="light" || v==="dark";
const darkMQ = window.matchMedia ? matchMedia("(prefers-color-scheme: dark)") : null;
function storedTheme(){ try{ const v = localStorage.getItem(THEME_KEY); return okTheme(v) ? v : null; }catch(e){ return null; } }
function applyTheme(fromCode){
  const c = S.data && S.data.prefs && S.data.prefs.theme;
  if(fromCode && okTheme(c)){ try{ localStorage.setItem(THEME_KEY, c); }catch(e){} }
  const pick = (okTheme(c) ? c : null) || storedTheme();
  const th = pick || (darkMQ && darkMQ.matches ? "dark" : "light");
  document.documentElement.dataset.theme = th;
  renderMenu();
}
function toggleTheme(){
  const next = document.documentElement.dataset.theme==="dark" ? "light" : "dark";
  try{ localStorage.setItem(THEME_KEY, next); }catch(e){}
  if(S.data){ S.data.prefs = Object.assign({}, S.data.prefs, {theme:next}); persist(S.data.prefs); }
  applyTheme();
};
if(darkMQ){ const f = () => applyTheme(); darkMQ.addEventListener ? darkMQ.addEventListener("change", f) : darkMQ.addListener(f); }
applyTheme();

window.addEventListener("hashchange", () => { codeShown = false; refreshCode(); route(); });
$("#sheetClear").textContent=t("clear"); $("#sheetClose").textContent=t("close");
(async function init(){
  await migrateOldStore();
  const last=getLast();
  track("visit", {d: String(navigator.language||"").slice(0,10), ok: last ? 1 : 2});
  if(last){
    app.innerHTML = `<p class="muted center">${t("loading")}</p>`;
    const msg = await login(last, false, true);
    if(msg){ setLast(null); renderGate(msg); }
  } else route();
})();
