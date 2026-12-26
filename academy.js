/* Additional academy views. This script loads before app.js initializes. */
function icon(name){
 const paths={bag:'<path d="M5 8h14l1.5 13h-17L5 8Z"/><path d="M9 10V6a3 3 0 0 1 6 0v4"/>',book:'<path d="M12 6c-3-3-7-3-10-2v15c4-1 7 0 10 2 3-2 6-3 10-2V4c-3-1-7-1-10 2v15"/>',print:'<rect x="3" y="8" width="18" height="10" rx="2"/><path d="M7 8V3h10v5M7 15h10v6H7zM17 11h1"/>',pen:'<path d="m4 20 4-1 12-12-4-4L4 15zM13 6l4 4"/>',grid:'<rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/><rect x="14" y="14" width="7" height="7" rx="1"/>',award:'<circle cx="12" cy="8" r="5"/><path d="m8 12-2 9 6-3 6 3-2-9"/>',study:'<path d="m2 8 10-5 10 5-10 5L2 8Zm4 2v7c4 3 8 3 12 0v-7M22 8v7"/>',refresh:'<path d="M20 7a9 9 0 1 0 1 10M20 2v5h-5"/>',chart:'<path d="M3 3v18h18M8 16v-4m5 4V8m5 8V5"/>'};
 return '<svg class="ui-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'+(paths[name]||paths.book)+'</svg>';
}
let readingFilter='all', vocabularyGroup='all', vocabularyPage=0, printKind='sentences', printSolutions=false, printSet=null, printReading=0, printCount=12, printCodexPart='all', printVocabGroup='all';
function titleName(){return SHOP.find(x=>x.id===state.title)?.name||'Discipulus'}
function vocabRows(){
 let catalog=new Map(V.map(([entry,es])=>[norm(entry),{entry,es,group:'Fundamentos'}]));
 for(const v of EXPANDED_VOCAB)catalog.set(norm(v.entry),v);
 return [...catalog.values()].sort((a,b)=>a.entry.localeCompare(b.entry,'la'));
}
function vocabularyView(){
 const groups=uniq(vocabRows().map(x=>x.group)).sort();
 return '<div class="card stack"><div class="row between"><h3>Diccionario de estudio</h3><span class="pill">'+vocabRows().length+' entradas</span></div><label>Buscar por latín o español <input id="vocabSearch" class="entry" placeholder="Ej. aqua, agua, legere" oninput="vocabularyPage=0;vocabList()" autocomplete="off"></label><label>Tema <select id="vocabGroup" onchange="vocabularyGroup=this.value;vocabularyPage=0;vocabList()"><option value="all">Todos</option>'+groups.map(g=>'<option '+(g===vocabularyGroup?'selected':'')+'>'+esc(g)+'</option>').join('')+'</select></label><div id="vocabList" class="tablewrap"></div></div>';
}
function vocabularyList(){
 let query=norm($('vocabSearch').value),v=vocabRows().filter(x=>(vocabularyGroup==='all'||x.group===vocabularyGroup)&&norm(x.entry+' '+x.es).includes(query)),size=30, max=Math.max(0,Math.ceil(v.length/size)-1);
 vocabularyPage=Math.min(max,Math.max(0,vocabularyPage));
 $('vocabList').innerHTML='<p class="muted" role="status">'+v.length+' resultados</p><table><thead><tr><th>Latín</th><th>Español</th></tr></thead><tbody>'+v.slice(vocabularyPage*size,(vocabularyPage+1)*size).map(x=>'<tr><td class="latin">'+esc(x.entry)+'</td><td>'+esc(x.es)+'</td></tr>').join('')+'</tbody></table><div class="row between"><button '+(!vocabularyPage?'disabled':'')+' onclick="vocabularyPage--;vocabList()">Anterior</button><small>Página '+(vocabularyPage+1)+' de '+(max+1)+'</small><button '+(vocabularyPage>=max?'disabled':'')+' onclick="vocabularyPage++;vocabList()">Siguiente</button></div>';
}
function particleTables(){return '<div class="card stack"><h3>Preposiciones y régimen</h3><div class="tablewrap"><table><thead><tr><th>Preposición</th><th>Caso</th><th>Sentido</th><th>Ejemplo</th></tr></thead><tbody>'+PARTICLES.map(x=>'<tr>'+x.map(s=>'<td>'+esc(s)+'</td>').join('')+'</tr>').join('')+'</tbody></table></div></div>'+FUNCTION_RULES.map(x=>'<div class="card stack"><h3>'+esc(x[0])+'</h3><p>'+esc(x[1])+'</p><div class="example"><strong class="latin">'+esc(x[2])+'</strong><p>'+esc(x[3])+'</p></div></div>').join('')}
function printableTable(head,rows){return '<table><thead><tr>'+head.map(x=>'<th>'+esc(x)+'</th>').join('')+'</tr></thead><tbody>'+rows.map(r=>'<tr>'+r.map(x=>'<td>'+esc(x)+'</td>').join('')+'</tr>').join('')+'</tbody></table>'}

// Paradigmas del Codex independientes del vocabulario de los ejercicios.
// Orden: nominativo, vocativo, acusativo, genitivo, dativo, ablativo.
const CODEX_NOUNS=[
 ['1ª · masculino/femenino','a a am ae ae a','ae ae as arum is is'],
 ['2ª · masculino en -us','us e um i o o','i i os orum is is'],
 ['2ª · masculino en -er','~ ~ um i o o','i i os orum is is','Nominativo y vocativo en -er; la base de los demás casos se obtiene del genitivo.'],
 ['2ª · neutro','um um um i o o','a a a orum is is'],
 ['3ª · tema consonántico, masculino/femenino','~ ~ em is i e','es es es um ibus ibus'],
 ['3ª · tema consonántico, neutro','~ ~ ~ is i e','a a a um ibus ibus'],
 ['3ª · tema en i, masculino/femenino','~ ~ em/im is i e/i','es es es/is ium ibus ibus','Las variantes -im y -i del singular corresponden a ciertos nombres.'],
 ['3ª · tema en i, neutro','~ ~ ~ is i i','ia ia ia ium ibus ibus'],
 ['4ª · masculino/femenino','us us um us ui u','us us us uum ibus ibus'],
 ['4ª · neutro','u u u us u u','ua ua ua uum ibus ibus'],
 ['5ª · masculino/femenino','es es em ei ei e','es es es erum ebus ebus']
];
const CODEX_CONJ=['1ª','2ª','3ª','3ª mixta','4ª'];
const CODEX_END=s=>s==='~'?'Variable':s.split('/').map(x=>'-'+x).join(' / ');
const CODEX_NOUN_NOTE='Vocales largas sin marcar. Variable = forma determinada por el tema; en neutro, nominativo, vocativo y acusativo coinciden. El vocativo singular en -ius puede acabar en -i. Hay excepciones léxicas.';
function codexNounRows(i){let n=CODEX_NOUNS[i],s=n[1].split(' '),p=n[2].split(' ');return CASES.map((c,j)=>[c,CODEX_END(s[j]),CODEX_END(p[j])]);}
const CODEX_VERB_DATA=[
 ['Presente de indicativo (activa)','o as at amus atis ant','eo es et emus etis ent','o is it imus itis unt','io is it imus itis iunt','io is it imus itis iunt'],
 ['Imperfecto de indicativo (activa)','abam abas abat abamus abatis abant','ebam ebas ebat ebamus ebatis ebant','ebam ebas ebat ebamus ebatis ebant','iebam iebas iebat iebamus iebatis iebant','iebam iebas iebat iebamus iebatis iebant'],
 ['Futuro de indicativo (activa)','abo abis abit abimus abitis abunt','ebo ebis ebit ebimus ebitis ebunt','am es et emus etis ent','iam ies iet iemus ietis ient','iam ies iet iemus ietis ient'],
 ['Perfecto de indicativo (activa)','i isti it imus istis erunt/ere'],
 ['Pluscuamperfecto de indicativo (activa)','eram eras erat eramus eratis erant'],
 ['Futuro perfecto de indicativo (activa)','ero eris erit erimus eritis erint'],
 ['Presente de subjuntivo (activa)','em es et emus etis ent','eam eas eat eamus eatis eant','am as at amus atis ant','iam ias iat iamus iatis iant','iam ias iat iamus iatis iant'],
 ['Imperfecto de subjuntivo (activa)','arem ares aret aremus aretis arent','erem eres eret eremus eretis erent','erem eres eret eremus eretis erent','erem eres eret eremus eretis erent','irem ires iret iremus iretis irent'],
 ['Perfecto de subjuntivo (activa)','erim eris erit erimus eritis erint'],
 ['Pluscuamperfecto de subjuntivo (activa)','issem isses isset issemus issetis issent'],
 ['Presente de indicativo (pasiva)','or aris/are atur amur amini antur','eor eris/ere etur emur emini entur','or eris/ere itur imur imini untur','ior eris/ere itur imur imini iuntur','ior iris/ire itur imur imini iuntur'],
 ['Imperfecto de indicativo (pasiva)','abar abaris/abare abatur abamur abamini abantur','ebar ebaris/ebare ebatur ebamur ebamini ebantur','ebar ebaris/ebare ebatur ebamur ebamini ebantur','iebar iebaris/iebare iebatur iebamur iebamini iebantur','iebar iebaris/iebare iebatur iebamur iebamini iebantur'],
 ['Futuro de indicativo (pasiva)','abor aberis/abere abitur abimur abimini abuntur','ebor eberis/ebere ebitur ebimur ebimini ebuntur','ar eris/ere etur emur emini entur','iar ieris/iere ietur iemur iemini ientur','iar ieris/iere ietur iemur iemini ientur'],
 ['Presente de subjuntivo (pasiva)','er eris/ere etur emur emini entur','ear earis/eare eatur eamur eamini eantur','ar aris/are atur amur amini antur','iar iaris/iare iatur iamur iamini iantur','iar iaris/iare iatur iamur iamini iantur'],
 ['Imperfecto de subjuntivo (pasiva)','arer areris/arere aretur aremur aremini arentur','erer ereris/erere eretur eremur eremini erentur','erer ereris/erere eretur eremur eremini erentur','erer ereris/erere eretur eremur eremini erentur','irer ireris/irere iretur iremur iremini irentur']
];
const CODEX_VERB_NOTE='Las terminaciones incluyen la vocal temática y la marca temporal. Los tiempos activos de perfecto se añaden a la raíz del perfecto; los demás, a la raíz de presente sin vocal temática. El perfecto pasivo, pluscuamperfecto pasivo y futuro perfecto pasivo son compuestos (participio de perfecto + auxiliar); los verbos irregulares requieren sus propias formas y se estudian en las lecciones.';
function codexVerbRows(i,t){let data=CODEX_VERB_DATA[t],e=(data[i+1]||data[1]).split(' ');return PERSONS.map((p,j)=>[p,CODEX_END(e[j])]);}
function codexVerbComparisonRows(t){return PERSONS.map((p,j)=>[p,...CODEX_CONJ.map((_,i)=>codexVerbRows(i,t)[j][1])]);}
function codexVerbTable(t){return printableTable(['Persona',...CODEX_CONJ],codexVerbComparisonRows(t));}
function codexParticleReference(){return printableTable(['Preposición','Caso','Sentido'],PARTICLES.map(x=>x.slice(0,3)))+FUNCTION_RULES.map(x=>'<section class="print-block"><h3>'+esc(x[0])+'</h3><p>'+esc(x[1])+'</p></section>').join('');}
const CODEX_PRINT_PARTS=[['all','Codex completo'],['nouns','Declinaciones'],['verbs','Verbos'],['particles','Partículas y preposiciones'],['syntax','Sintaxis']];
function printCodex(){
 const parts={
 nouns:()=>'<h2>Declinaciones</h2><p>'+esc(CODEX_NOUN_NOTE)+'</p><div class="codex-noun-grid">'+CODEX_NOUNS.map((n,i)=>'<section class="print-block"><h3>'+esc(n[0])+'</h3>'+printableTable(['Caso','Singular','Plural'],codexNounRows(i))+(n[3]?'<p>'+esc(n[3])+'</p>':'')+'</section>').join('')+'</div>',
 verbs:()=>'<h2>Conjugaciones</h2><p>'+esc(CODEX_VERB_NOTE)+'</p>'+CODEX_VERB_DATA.map((v,i)=>'<section class="print-block"><h3>'+esc(v[0])+'</h3>'+codexVerbTable(i)+'</section>').join(''),
 particles:()=>'<h2>Preposiciones, pronombres y partículas</h2>'+codexParticleReference(),
 syntax:()=>'<h2>Sintaxis y reglas</h2>'+lessons.filter(l=>l.domain==='Sintaxis').map(l=>'<section class="print-block"><h3>'+esc(l.title)+'</h3><p>'+esc(l.rule)+'</p></section>').join('')
 };
 return printCodexPart==='all'?Object.values(parts).map(fn=>fn()).join(''):(parts[printCodexPart]||parts.nouns)();
}
function printQuestion(q,i){
 let prompt='<strong>'+(i+1)+'. '+esc(challengePrompt(q))+'</strong>';
 if(q.context)prompt+='<p class="latin">'+esc(q.context)+'</p>';
 if(printSolutions)return '<section class="print-block">'+prompt+'<p><b>'+esc(formatAnswer(q))+'</b> — '+esc(q.explain)+'</p></section>';
 if(q.kind==='table')prompt+=printableTable(q.headers,q.rows);
 if(q.kind==='assign')prompt+='<p>'+q.labels.map(esc).join(' · ')+'</p>';
 if(q.kind==='choice'||q.kind==='word')prompt+='<p class="print-options">'+shuffle(challengeOptions(q)||[]).map(esc).join(' · ')+'</p>';
 if(q.kind==='build')prompt+='<p>'+shuffle(q.options).map(esc).join(' · ')+'</p>';
 if(q.kind==='forge')prompt+='<p>Raíz: '+esc(q.stem)+'-</p>';
 const lines=q.domain==='Traducción'||q.kind==='assign'||q.kind==='build'?2:1;
 return '<section class="print-block exercise-block">'+prompt+'<div class="writing-line"></div>'.repeat(lines)+'</section>';
}
function makeWorksheet(kind){
 const map={sentences:[...PRACTICE.translation,...PRACTICE.syntax].filter(q=>q.context||q.domain==='Traducción'),decl:PRACTICE.decl,verb:PRACTICE.verb,particles:lessons.filter(l=>l.ch===ch).flatMap(l=>l.qs),mixed:Object.values(PRACTICE).flat().filter(q=>q.domain!=='Lectura')};
 return shuffle((map[kind]||map.sentences).filter(q=>!directCognate(q))).slice(0,printCount);
}
function openWorksheet(kind,reading){
 printKind=kind;printSolutions=false;printSet=null;if(Number.isInteger(reading))printReading=reading;go('scriptorium',true);
}
function renderScriptorium(){
 let choices=[['sentences','Frases y traducción'],['decl','Declinaciones'],['verb','Verbos'],['particles','Partículas y preposiciones'],['mixed','Examen mixto'],['reading','Lectura y análisis'],['codex','Codex completo'],['vocabulary','Vocabulario por temas']];
 let titles=Object.fromEntries(choices);
 if(!printSet&&!['reading','codex','vocabulary'].includes(printKind))printSet=makeWorksheet(printKind);
 let content='';
 if(printKind==='codex')content=printCodex();
 else if(printKind==='vocabulary'){const rows=vocabRows().filter(x=>printVocabGroup==='all'||x.group===printVocabGroup);content=uniq(rows.map(x=>x.group)).map(g=>'<section><h2>'+esc(g)+'</h2>'+printableTable(['Latín','Español'],rows.filter(x=>x.group===g).map(x=>[x.entry,x.es]))+'</section>').join('')}
 else if(printKind==='reading'){const r=READINGS[printReading]||READINGS[0];content='<h2>'+esc(r.title)+'</h2><p>'+esc(r.source||'Texto didáctico original')+'</p><p class="latin">'+esc(r.text)+'</p>'+(printSolutions?'<h3>Traducción orientativa</h3><p>'+esc(r.translation)+'</p>':'<h3>Traduce el texto al español</h3>'+Array.from({length:5},()=>'<div class="writing-line"></div>').join(''))+'<h3>Análisis y comprensión</h3>'+r.qs.map((q,i)=>printQuestion({...q,context:''},i)).join('');}
 else content=printSet.map(printQuestion).join('');
 $('app').innerHTML='<div class="screen-only">'+heading('Scriptorium','Estudia también en papel: fichas A4, referencias y solucionarios.')+'<div class="card stack print-controls"><label>Material <select onchange="printKind=this.value;printSet=null;printSolutions=false;renderScriptorium()">'+choices.map(([k,t])=>'<option value="'+k+'" '+(printKind===k?'selected':'')+'>'+esc(t)+'</option>').join('')+'</select></label>'+(printKind==='codex'?'<label>Sección <select onchange="printCodexPart=this.value;renderScriptorium()">'+CODEX_PRINT_PARTS.map(([k,t])=>'<option value="'+k+'" '+(printCodexPart===k?'selected':'')+'>'+esc(t)+'</option>').join('')+'</select></label>':'')+(printKind==='vocabulary'?'<label>Tema <select onchange="printVocabGroup=this.value;renderScriptorium()"><option value="all">Todos</option>'+uniq(vocabRows().map(x=>x.group)).sort().map(g=>'<option '+(printVocabGroup===g?'selected':'')+'>'+esc(g)+'</option>').join('')+'</select></label>':'')+(!['reading','codex','vocabulary'].includes(printKind)?'<label>Preguntas <select onchange="printCount=+this.value;printSet=null;printSolutions=false;renderScriptorium()">'+[6,12,20,30].map(n=>'<option '+(printCount===n?'selected':'')+'>'+n+'</option>').join('')+'</select></label>':'')+(printKind==='reading'?'<label>Texto <select onchange="printReading=+this.value;renderScriptorium()">'+READINGS.map((r,i)=>'<option value="'+i+'" '+(i===printReading?'selected':'')+'>'+esc(r.title)+'</option>').join('')+'</select></label>':'')+'<div class="row">'+(!['codex','vocabulary'].includes(printKind)?'<button onclick="printSolutions=!printSolutions;renderScriptorium()">'+(printSolutions?'Ver ficha de ejercicios':'Ver solucionario')+'</button>':'')+(!['codex','vocabulary','reading'].includes(printKind)?'<button onclick="printSet=makeWorksheet(printKind);printSolutions=false;renderScriptorium()">Nueva ficha</button>':'')+'<button class="primary" onclick="window.print()">'+icon('print')+' Imprimir / guardar PDF</button></div><small>Formato A4 sin decoración. Imprime solo la sección o ficha que necesitas; el solucionario se imprime por separado.</small></div></div><article id="print-sheet" class="card print-sheet"><header class="print-heading"><strong>LatinKuest · Scriptorium</strong><h1>'+esc(printKind==='codex'?Object.fromEntries(CODEX_PRINT_PARTS)[printCodexPart]:titles[printKind])+ (printSolutions?' — Solucionario':'')+'</h1>'+(!printSolutions&&!['codex','vocabulary'].includes(printKind)?'<p>Nombre: ______________________ Fecha: ______________</p>':'')+'</header>'+content+'</article>';
}
