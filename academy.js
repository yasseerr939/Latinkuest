/* Additional academy views. This script loads before app.js initializes. */
function icon(name){
 const paths={bag:'<path d="M5 8h14l1.5 13h-17L5 8Z"/><path d="M9 10V6a3 3 0 0 1 6 0v4"/>',book:'<path d="M12 6c-3-3-7-3-10-2v15c4-1 7 0 10 2 3-2 6-3 10-2V4c-3-1-7-1-10 2v15"/>',print:'<rect x="3" y="8" width="18" height="10" rx="2"/><path d="M7 8V3h10v5M7 15h10v6H7zM17 11h1"/>',pen:'<path d="m4 20 4-1 12-12-4-4L4 15zM13 6l4 4"/>',grid:'<rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/><rect x="14" y="14" width="7" height="7" rx="1"/>',award:'<circle cx="12" cy="8" r="5"/><path d="m8 12-2 9 6-3 6 3-2-9"/>',study:'<path d="m2 8 10-5 10 5-10 5L2 8Zm4 2v7c4 3 8 3 12 0v-7M22 8v7"/>',refresh:'<path d="M20 7a9 9 0 1 0 1 10M20 2v5h-5"/>',chart:'<path d="M3 3v18h18M8 16v-4m5 4V8m5 8V5"/>'};
 return '<svg class="ui-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'+(paths[name]||paths.book)+'</svg>';
}
let readingFilter='all', vocabularyGroup='all', vocabularyPage=0, printKind='sentences', printSolutions=false, printSet=null, printReading=0;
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
function printCodex(){
 return '<h2>Declinaciones</h2>'+NOUNS.map(n=>'<section class="print-block"><h3>'+esc(n.lemma)+' · '+esc(n.gender)+' · '+esc(n.gloss)+'</h3>'+printableTable(['Caso','Singular','Plural'],CASES.map((c,i)=>[c,n.sg[i],n.pl[i]]))+'</section>').join('')+'<h2>Conjugaciones</h2>'+VERBS.map(v=>'<section class="print-verb"><h3>'+esc(v.lemma)+'</h3>'+Object.entries(v.forms).map(([time,forms])=>'<h4>'+esc(time)+'</h4>'+printableTable(['Persona','Forma'],PERSONS.map((p,i)=>[p,forms[i]]))).join('')+'</section>').join('')+'<h2>Preposiciones, pronombres y partículas</h2>'+printableTable(['Preposición','Caso','Sentido','Ejemplo'],PARTICLES)+FUNCTION_RULES.map(x=>'<section class="print-block"><h3>'+esc(x[0])+'</h3><p>'+esc(x[1])+'</p><p>'+esc(x[2])+' — '+esc(x[3])+'</p></section>').join('')+'<h2>Sintaxis y reglas</h2>'+lessons.filter(l=>l.domain==='Sintaxis').map(l=>'<section class="print-block"><h3>'+esc(l.title)+'</h3><p>'+esc(l.rule)+'</p><p>'+esc(l.example)+' — '+esc(l.translation)+'</p></section>').join('');
}
function printQuestion(q,i){
 let prompt='<strong>'+(i+1)+'. '+esc(q.prompt)+'</strong>';
 if(q.context)prompt+='<p class="latin">'+esc(q.context)+'</p>';
 if(printSolutions)return '<section class="print-block">'+prompt+'<p><b>'+esc(formatAnswer(q))+'</b> — '+esc(q.explain)+'</p></section>';
 if(q.kind==='table')prompt+=printableTable(q.headers,q.rows);
 if(q.kind==='assign')prompt+='<p>'+q.labels.map(esc).join(' · ')+'</p>';
 if(q.kind==='build')prompt+='<p>'+shuffle(q.options).map(esc).join(' · ')+'</p>';
 if(q.kind==='forge')prompt+='<p>Raíz: '+esc(q.stem)+'-</p>';
 return '<section class="print-block">'+prompt+'<div class="writing-line"></div><div class="writing-line"></div></section>';
}
function makeWorksheet(kind){
 const map={sentences:[...PRACTICE.translation,...PRACTICE.syntax].filter(q=>q.context||q.domain==='Traducción'),decl:PRACTICE.decl,verb:PRACTICE.verb,particles:lessons.filter(l=>l.ch===ch).flatMap(l=>l.qs),mixed:Object.values(PRACTICE).flat().filter(q=>q.domain!=='Lectura')};
 return shuffle(map[kind]||map.sentences).slice(0,12);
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
 else if(printKind==='vocabulary'){const rows=vocabRows();content=uniq(rows.map(x=>x.group)).map(g=>'<section><h2>'+esc(g)+'</h2>'+printableTable(['Latín','Español'],rows.filter(x=>x.group===g).map(x=>[x.entry,x.es]))+'</section>').join('')}
 else if(printKind==='reading'){const r=READINGS[printReading]||READINGS[0];content='<h2>'+esc(r.title)+'</h2><p>'+esc(r.source||'Texto didáctico original')+'</p><p class="latin">'+esc(r.text)+'</p>'+(printSolutions?'<h3>Traducción orientativa</h3><p>'+esc(r.translation)+'</p>':'<h3>Traduce el texto al español</h3>'+Array.from({length:5},()=>'<div class="writing-line"></div>').join(''))+'<h3>Análisis y comprensión</h3>'+r.qs.map((q,i)=>printQuestion({...q,context:''},i)).join('');}
 else content=printSet.map(printQuestion).join('');
 $('app').innerHTML='<div class="screen-only">'+heading('Scriptorium','Estudia también en papel: fichas A4, referencias y solucionarios.')+'<div class="card stack print-controls"><label>Material <select onchange="printKind=this.value;printSet=null;printSolutions=false;renderScriptorium()">'+choices.map(([k,t])=>'<option value="'+k+'" '+(printKind===k?'selected':'')+'>'+esc(t)+'</option>').join('')+'</select></label>'+(printKind==='reading'?'<label>Texto <select onchange="printReading=+this.value;renderScriptorium()">'+READINGS.map((r,i)=>'<option value="'+i+'" '+(i===printReading?'selected':'')+'>'+esc(r.title)+'</option>').join('')+'</select></label>':'')+'<div class="row">'+(!['codex','vocabulary'].includes(printKind)?'<button onclick="printSolutions=!printSolutions;renderScriptorium()">'+(printSolutions?'Ver ficha de ejercicios':'Ver solucionario')+'</button>':'')+(!['codex','vocabulary','reading'].includes(printKind)?'<button onclick="printSet=makeWorksheet(printKind);printSolutions=false;renderScriptorium()">Nueva ficha</button>':'')+'<button class="primary" onclick="window.print()">'+icon('print')+' Imprimir / guardar PDF</button></div><small>La impresión incluye solo la ficha. El solucionario conserva las mismas preguntas.</small></div></div><article id="print-sheet" class="card print-sheet"><header class="print-heading"><strong>LatinKuest · Scriptorium</strong><h1>'+esc(titles[printKind])+ (printSolutions?' — Solucionario':'')+'</h1>'+(!printSolutions&&!['codex','vocabulary'].includes(printKind)?'<p>Nombre: ______________________ Fecha: ______________</p>':'')+'</header>'+content+'</article>';
}
