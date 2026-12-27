'use strict';
(() => {
  const d=window.KUEST_STUDY;
  if(!d)return;
  const $=id=>document.getElementById(id);
  const el=(tag,cls,txt)=>{const n=document.createElement(tag);if(cls)n.className=cls;if(txt!==undefined)n.textContent=txt;return n};
  const key='kuest-study-center-v1:'+d.name;
  let storageOK=true, record={};
  try{const parsed=JSON.parse(localStorage.getItem(key)||'{}');if(parsed&&typeof parsed==='object'&&!Array.isArray(parsed))record=parsed}catch{storageOK=false}
  let level=0, queue=[], idx=0, selected=null, locked=false, results=[], mode='level';
  const levels=['Novato','Intermedio','Experto'];
  const normalize=s=>s.normalize('NFD').replace(/\p{Diacritic}/gu,'').toLowerCase();
  const isArabic=s=>/^[\s\u0600-\u06ff\u0750-\u077f\u08a0-\u08ff]+$/u.test(s);
  function language(n,s){if(isArabic(s)){n.lang='ar';n.dir='rtl'}else {n.removeAttribute('lang');n.dir='auto'}return n}
  function persist(){try{localStorage.setItem(key,JSON.stringify(record))}catch{storageOK=false}$('ks-storage').textContent=storageOK?'Avance guardado en este navegador; no modifica tus XP ni monedas.':'El navegador no permite guardar el avance. Esta sesión sigue disponible mientras permanezcas aquí.'}
  function overview(){const n=d.qs.filter((_,i)=>record[i]===true).length;$('ks-mastered').textContent=n+' / '+d.qs.length;$('ks-mastery').max=d.qs.length;$('ks-mastery').value=n;$('ks-review').disabled=!d.qs.some((_,i)=>record[i]===false);persist()}
  function start(nextLevel,review=false){level=nextLevel;mode=review?'review':'level';queue=review?d.qs.map((_,i)=>i).filter(i=>record[i]===false):d.qs.map((_,i)=>i).filter(i=>d.levels[i]===level);idx=0;selected=null;locked=false;results=[];draw()}
  function draw(){
    for(const b of $('ks-levels').querySelectorAll('button'))b.setAttribute('aria-pressed',String(mode==='level'&&Number(b.dataset.level)===level));
    $('ks-session').hidden=idx>=queue.length;$('ks-summary').hidden=idx<queue.length;
    if(idx>=queue.length){summary();return}
    const q=d.qs[queue[idx]];
    $('ks-count').textContent=(idx+1)+' / '+queue.length+' · '+(mode==='review'?'Repaso':levels[level]);
    $('ks-skill').textContent=q[0];$('ks-progress').max=queue.length;$('ks-progress').value=idx;
    $('ks-question').textContent=q[1];language($('ks-context'),q[2]).textContent=q[2];
    $('ks-options').replaceChildren();const order=[0,1,2];for(let j=order.length-1;j>0;j--){const k=Math.floor(Math.random()*(j+1));[order[j],order[k]]=[order[k],order[j]]}
    for(const [i,x] of order.entries()){const b=el('button','ks-option');b.type='button';b.dataset.option=x;b.setAttribute('aria-pressed','false');const letter=el('span','ks-letter',String.fromCharCode(65+i));letter.setAttribute('aria-hidden','true');b.append(letter,language(el('span','',q[x+3]),q[x+3]));b.addEventListener('click',()=>choose(x));$('ks-options').append(b)}
    $('ks-feedback').hidden=true;$('ks-check').hidden=false;$('ks-check').disabled=true;$('ks-next').hidden=true;
  }
  function choose(x){if(locked)return;selected=x;for(const b of $('ks-options').children)b.setAttribute('aria-pressed',String(Number(b.dataset.option)===x));$('ks-check').disabled=false}
  function check(){if(locked||selected===null)return;locked=true;const qid=queue[idx],q=d.qs[qid],correct=selected===0;record[qid]=correct;results.push({id:qid,correct});overview();for(const b of $('ks-options').children){const x=Number(b.dataset.option);b.disabled=true;if(x===0)b.classList.add('good');else if(x===selected)b.classList.add('bad')}
    $('ks-feedback-title').textContent=correct?'Respuesta correcta':'Respuesta para repasar: '+q[3];$('ks-explanation').textContent=q[6];$('ks-reference').href=q[7];$('ks-feedback').hidden=false;$('ks-check').hidden=true;$('ks-progress').value=idx+1;$('ks-next').hidden=false;$('ks-next').textContent=idx+1===queue.length?'Ver resultado':'Siguiente';$('ks-feedback').focus({preventScroll:true})}
  function next(){if(!locked)return;idx++;selected=null;locked=false;draw();(idx>=queue.length?$('ks-summary'): $('ks-question')).focus()}
  function summary(){const n=results.filter(x=>x.correct).length;$('ks-score').textContent=n+' / '+results.length;$('ks-result-text').textContent=n===results.length?'Has acertado todas. Puedes pasar a otro nivel o repasar más adelante.':'Ya sabes en qué conceptos centrarte. Repasa las respuestas incorrectas sin límite de tiempo.';$('ks-again').textContent=mode==='review'?'Volver al nivel':'Repetir nivel';$('ks-weak').disabled=!d.qs.some((_,i)=>record[i]===false)}
  $('ks-levels').addEventListener('click',e=>{const b=e.target.closest('button[data-level]');if(!b)return;const next=Number(b.dataset.level);if(mode!=='level'||next!==level){start(next);$('ks-question').focus({preventScroll:true})}});
  $('ks-check').addEventListener('click',check);$('ks-next').addEventListener('click',next);$('ks-review').addEventListener('click',()=>start(level,true));$('ks-weak').addEventListener('click',()=>start(level,true));$('ks-again').addEventListener('click',()=>start(level));
  let category='Todos';
  function resources(){const query=normalize($('ks-search').value.trim());let count=0;for(const a of $('ks-resources').children){const c=a.dataset.category;const show=(category==='Todos'||category===c)&&normalize(a.textContent).includes(query);a.hidden=!show;count+=Number(show)}$('ks-found').textContent=count===0?'Sin resultados. Prueba otra palabra o categoría.':count+' recursos disponibles'}
  $('ks-filter').addEventListener('click',e=>{const b=e.target.closest('button[data-category]');if(!b)return;category=b.dataset.category;for(const item of $('ks-filter').children)item.setAttribute('aria-pressed',String(item===b));resources()});
  $('ks-search').addEventListener('input',resources);
  $('ks-reset').addEventListener('click',()=>{if(confirm('¿Borrar solo el avance de este taller? Tu progreso principal no cambiará.')){record={};overview();start(level)}});
  overview();start(0);resources();
})();

