const fs=require('fs'),vm=require('vm'),assert=require('assert');const data=fs.readFileSync(require('path').join(__dirname,'data.js'),'utf8'),app=fs.readFileSync(require('path').join(__dirname,'app-academy.js'),'utf8');let elems=new Map(),storage=new Map(),history=[];function el(id){if(!elems.has(id))elems.set(id,{_innerHTML:'',get innerHTML(){return this._innerHTML},set innerHTML(v){this._innerHTML=v;history.push(v)},get options(){return Array.from(this._innerHTML.matchAll(/<option(?: value="([^"]*)")?[^>]*>([^<]*)<\/option>/g),m=>({value:m[1]??m[2]}))},textContent:'',disabled:false,hidden:false,value:'',focus(){},click(){},insertAdjacentHTML(){},querySelector(){return el('_modal')},classList:{add(){},remove(){},toggle(){}},style:{setProperty(){}},dataset:{}});return elems.get(id)}const ctx=vm.createContext({console,structuredClone,document:{addEventListener(){},getElementById:el,documentElement:el('html'),body:el('body'),querySelector:()=>el('theme'),querySelectorAll:()=>[]},localStorage:{getItem:k=>storage.get(k)||null,setItem:(k,v)=>storage.set(k,v)},window:{scrollTo(){},addEventListener(){}},navigator:{onLine:true},location:{hash:'',protocol:'file:',href:'file:///test/index.html'},history:{pushState(){},replaceState(){}},confirm:()=>true,setTimeout:()=>1,clearTimeout(){},Date,Math,URL,Blob});function evalx(s){return vm.runInContext(s,ctx)}evalx(data+'\n'+fs.readFileSync(require('path').join(__dirname,'expansion.js'),'utf8')+'\n'+fs.readFileSync(require('path').join(__dirname,'academy.js'),'utf8')+'\n'+app);console.log(evalx('({lessons:lessons.length,placement:PLACEMENT.length,questions:Object.values(PRACTICE).map(x=>x.length),total:lessons.flatMap(l=>l.qs).length,vocab:V.length})'));evalx('chooseMode("beginner")');assert(el('app').innerHTML.includes('Continuar aprendizaje'));
let summary=evalx('lessons.map(l=>[l.id,l.title,l.qs.length])');console.log(summary);
const allQ=evalx('[...lessons.flatMap(l=>l.qs),...Object.values(PRACTICE).flat(),...PLACEMENT,...READINGS.flatMap(r=>r.qs)]');for(let q of allQ){assert(q.answers.length);if(q.options){assert(new Set(q.options).size===q.options.length,JSON.stringify(q));assert(q.options.includes(q.answers[0]),JSON.stringify(q))}if(q.kind==='table')assert(q.rows.flat().filter(x=>x==='?').length===q.answers.length);if(q.kind==='assign')assert(q.labels.length===q.answers.length)}
function play(){while(evalx('run&&!run.finished')){let q=evalx('run.qs[run.i]');if(q.kind==='input'){el('entry').value=q.answers[0]}else if(q.kind==='build'){evalx('run.built=run.qs[run.i].answers.map(a=>run.order.indexOf(a))')}else if(q.options){evalx('run.selection=run.qs[run.i].answers[0]');}else q.answers.forEach((v,i)=>el('ans'+i).value=v);evalx('refreshCheck();checkAnswer()');assert(evalx('run.records.at(-1).ok'),JSON.stringify(q));evalx('nextQuestion()')}}
for(let [id] of summary){evalx('run=null;openLesson('+JSON.stringify(id)+');beginLesson('+JSON.stringify(id)+')');play()}
console.log('all lessons',evalx('({done:completed(),coins:state.coins,xp:state.xp})'));
evalx('go("shop",true);buy("theme-burgundy")');assert(evalx('state.theme==="theme-burgundy"'));evalx('go("inventory",true)');assert(el('app').innerHTML.includes('Púrpura romana'));evalx('go("reading",true);readingIndex=1;renderReading();showGloss(1,"amico");startReading(1)');play();
evalx('go("practice",true);startPlacement()');play();console.log('placement',evalx('state.placement'));
evalx('go("practice",true);startDaily()');play();let old=evalx('state.coins');evalx('startDaily()');play();assert(evalx('state.coins')===old,'Daily repeated reward');
evalx('go("practice",true);start("Prueba",[lessons[0].qs[0]],{origin:"practice"})');evalx('run.selection="wrong";refreshCheck();checkAnswer();nextQuestion()');assert(evalx('due().length')>0);evalx('retryErrors()');play();assert(evalx('due().length')===0);
evalx('go("profile",true)');assert(el('app').innerHTML.includes('Evidencia de aprendizaje'));evalx('go("codex",true);codexTab="verbs";renderCodex();');el('verbModel').value='2';el('verbTime').value=String(evalx('CODEX_VERB_DATA.findIndex(v=>v[0]==="Futuro de indicativo (activa)")'));evalx('codexVerb()');assert(el('modelTable').innerHTML.includes('-am'))
evalx('go("missions",true)');assert(el('app').innerHTML.includes('Misiones semanales'));let balance=evalx('state.coins');evalx('claimMission(10)');assert(evalx('state.coins')===balance+20);evalx('claimMission(10)');assert(evalx('state.coins')===balance+20);evalx('go("settings",true);settingsToggle("large",true)');assert(evalx('state.settings.large'));evalx('go("explore",true)');assert(el('app').innerHTML.includes('Biblioteca latina'));console.log('All logic tests passed; stored bytes',storage.get('latinkuest_v2_release').length)


assert(evalx('V.length>=1000'));
assert(evalx('new Set(V.map(x=>norm(x[0]))).size===V.length'));
evalx('go("reading",true);readingFilter="classic";renderReading()');assert(el('app').innerHTML.includes('El valor del tiempo'));assert(!el('app').innerHTML.includes('In villa'));
evalx('readingIndex=READINGS.length-1;renderReading()');assert(el('app').innerHTML.includes('Ficha para el cuaderno'));
evalx('openWorksheet("reading",READINGS.length-1)');assert(el('app').innerHTML.includes('Traduce el texto al español'));
evalx('printSolutions=true;renderScriptorium()');assert(el('app').innerHTML.includes('Traducción orientativa'));
evalx('openWorksheet("mixed");');let before=evalx('printSet.map(key).join("|")');evalx('printSolutions=true;renderScriptorium()');assert(before===evalx('printSet.map(key).join("|")'));
evalx('openWorksheet("codex")');assert(el('app').innerHTML.includes('Preposiciones, pronombres y partículas'));
evalx('go("codex",true);codexTab="vocab";renderCodex()');el('vocabSearch').value='pergamena';evalx('vocabList()');assert(el('vocabList').innerHTML.includes('pergamena'));
evalx('go("codex",true);codexTab="particles";renderCodex()');assert(el('codexbody').innerHTML.includes('Preposición')&&el('codexbody').innerHTML.includes('Caso'));
evalx('state.coins=2500;go("shop",true);shopTab="titles";renderShop();buy("title-doctor")');assert(evalx('state.title==="title-doctor"'));assert(el('equippedTitle').textContent.includes('Doctor'));
evalx('go("practice",true);practiceSetup("particles")');el('amount').value='5';evalx('startCustom("particles")');play();
console.log('PASS expansion: vocab, classic filters, workbook, matching solution, Codex, particles, title purchase');

assert(evalx('PRACTICE.voc.every(q=>new Set(q.options).size===4&&q.options.includes(q.answers[0]))'));
assert(el('app').innerHTML);evalx('go("explore",true)');assert(el('app').innerHTML.includes('/guias/'));
console.log('PASS vocabularies and guide navigation');


// Regression: the first lesson tests Latin rather than geography. Old review
// records keep historical stats but are never served again.
assert(evalx('lessons[0].qs.every(q=>!retiredQuestion(q))'));
assert(evalx('lessons[0].qs[0].context==="Liber in arca est."'));
assert(evalx('correct(lessons[0].qs[0],"En")&&!correct(lessons[0].qs[0],"Hacia")'));
evalx('state.items["retired-test"]={q:M("Lectura","¿Dónde está Roma?","En Italia",["En Gallia"],"Roma in Italia est.","Roma in Italia est."),next:0,attempts:1,correct:1,step:0,lastCorrect:false}');
assert(evalx('!due().some(x=>retiredQuestion(x.q))&&state.items["retired-test"].attempts===1'));
assert(evalx('PARTICLE_MEMORY.length===88&&new Set(PARTICLE_MEMORY.map(key)).size===88'));
for(const focus of ['meaning','recall','prepositions','conjunctions','pronouns','adverbs','grammar']){
 const questions=evalx('practicePool("particles",'+JSON.stringify(focus)+')');
 assert(questions.length>0,focus);
 if(focus==='meaning'||focus==='recall')assert(questions.every(q=>q.particleMode===focus));
 else if(focus!=='grammar')assert(questions.every(q=>q.particleGroup===focus));
}
assert(evalx('PARTICLE_MEMORY.filter(q=>q.particleMode==="recall").every(q=>q.kind==="input"&&q.context.includes("___")&&q.answers.length)'));
assert(evalx('PARTICLE_MEMORY.filter(q=>q.particleMode==="meaning").every(q=>q.kind==="choice"&&q.options.length===4)'));
assert(evalx('correct(PARTICLE_MEMORY.find(q=>q.particleWord==="et"&&q.particleMode==="recall"),"atque")'));
assert(evalx('!correct(PARTICLE_MEMORY.find(q=>q.particleWord==="quid"&&q.particleMode==="recall"),"quis")'));
evalx('go("home",true)');assert(el('app').innerHTML.includes('Memoriza preposiciones, conectores y pronombres'));
evalx('practiceSetup("particles")');assert(el('overlay').innerHTML.includes('Memorizar · completar sin opciones'));
el('focus').value='recall';el('amount').value='Todo';evalx('startCustom("particles")');assert(evalx('run.qs.length===44'));play();
console.log('PASS particles: 88 new contextual recall/recognition exercises, filters, accepted synonyms, retired question, and complete recall session.');


// Focused questions remain answer-safe and lesson continuation is direct.
evalx('go("practice",true);start("Conjugación",[verbQ(VERBS[1],"Imperfecto de indicativo",0),verbQ(VERBS[1],"Presente de indicativo",0)],{origin:"practice"})');
assert(el('app').innerHTML.includes('Tiempo verbal'));
assert(el('app').innerHTML.includes('Imperfecto de indicativo'));
assert(el('app').innerHTML.includes('1.ª singular · yo'));
assert(!el('app').innerHTML.includes('amabam'));
el('entry').value='amabam';evalx('refreshCheck();checkAnswer()');
assert(el('checkBtn').textContent==='Siguiente ejercicio →');
evalx('nextQuestion()');
assert(!el('app').innerHTML.includes('amo ·'));
assert(el('app').innerHTML.includes('amare'));
play();
evalx('state.mode="beginner";go("learn",true);openLesson("l0");beginLesson("l0")');play();
assert(el('app').innerHTML.includes('Siguiente lección')&&el('app').innerHTML.includes(evalx('latinNext("l0").title')));
evalx('nextLesson()');assert(el('app').innerHTML.includes(evalx('latinNext("l0").title')));
assert(evalx('run===null'));
assert(evalx('latinNext(levelPath().at(-1).id)===undefined'));
assert(evalx('questionPresentation(nounQ(NOUNS[0],2,0)).includes("Acusativo")'));
assert(!evalx('questionPresentation(nounQ(NOUNS[0],0,0)).includes(">rosa<")'));
console.log('PASS focus presentation and next lesson');
