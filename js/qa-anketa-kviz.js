(function(){
'use strict';
var URL='https://giijkvltxhytqowgymsw.supabase.co';
var KEY='sb_publishable_MODxn7ydzGo1SzZom6egxg_ZDgp0hlk';
function headers(extra){var h={apikey:KEY,Authorization:'Bearer '+KEY};if(extra)for(var k in extra)h[k]=extra[k];return h}
var started=Date.now();
/* Moje otázky pro návštěvníky. Odpověď se uloží bez jména a vidím ji jen já. */
var form=document.getElementById('qa-form');
if(form){form.addEventListener('submit',function(e){e.preventDefault();
 var q=document.getElementById('qa-question').value;
 var a=document.getElementById('qa-answer').value.trim();
 var hp=document.getElementById('qa-website').value;
 var st=document.getElementById('qa-status');var btn=document.getElementById('qa-submit');
 if(hp){st.textContent='Odpověď se nepodařilo odeslat.';return}
 if(Date.now()-started<3000){st.textContent='Počkej prosím pár vteřin a zkus to znovu.';return}
 if(!a||a.length>600){st.textContent='Napiš prosím odpověď do 600 znaků.';return}
 if(/(https?:\/\/|www\.|[^\s@]+@[^\s@]+\.[^\s@]+)/i.test(a)){st.textContent='Do odpovědi prosím nepiš odkazy ani e-mail.';return}
 try{var last=Number(localStorage.getItem('qa:last')||0);if(Date.now()-last<60000){st.textContent='Další odpověď můžeš poslat za minutu.';return}}catch(err){}
 btn.disabled=true;st.textContent='Posílám…';
 fetch(URL+'/rest/v1/comments',{method:'POST',headers:headers({'Content-Type':'application/json',Prefer:'return=minimal'}),
  body:JSON.stringify({name:'Q&A odpověď',message:'[QNA] '+q+'\n'+a,approved:false})})
 .then(function(r){if(!r.ok)throw new Error(r.status);
  try{localStorage.setItem('qa:last',String(Date.now()))}catch(err){}
  form.reset();started=Date.now();st.textContent='Díky. Odpověď je uložená a přečtu si ji v administraci.';})
 .catch(function(){st.textContent='Odpověď se nepodařilo uložit. Zkus to prosím později.'})
 .finally(function(){btn.disabled=false});
});}
function loadQa(){
 fetch(URL+'/rest/v1/comments?select=id,name,message,created_at&approved=eq.true&name=eq.'+encodeURIComponent('Q&A odpověď')+'&order=created_at.desc&limit=30',
  {headers:headers(),cache:'no-store'}).then(function(r){if(!r.ok)throw new Error(r.status);return r.json()})
 .then(function(rows){var list=document.getElementById('qa-list');var empty=document.getElementById('qa-empty');
  list.textContent='';var shown=0;
  (rows||[]).forEach(function(row){var m=String(row.message||'');
   if(m.indexOf('[QNA] ')!==0)return;var rest=m.slice(6);var nl=rest.indexOf('\n');
   var q=nl>=0?rest.slice(0,nl):'';var a=nl>=0?rest.slice(nl+1):rest;
   var d=document.createElement('article');d.className='qa-item';
   var qp=document.createElement('p');qp.className='q';qp.textContent=q;
   var ap=document.createElement('p');ap.textContent=a;
   d.appendChild(qp);d.appendChild(ap);list.appendChild(d);shown++;});
  empty.hidden=shown>0;})
 .catch(function(){document.getElementById('qa-empty').textContent='Odpovědi se teď nepodařilo načíst.'});
}
loadQa();
/* anketa: co mám napsat příště */
var pollBtns=document.querySelectorAll('[data-poll]');
function pollLoad(){fetch(URL+'/rest/v1/likes?select=story_id,count&story_id=like.poll-next-*',{headers:headers(),cache:'no-store'})
 .then(function(r){return r.ok?r.json():[]}).then(function(rows){var c={};
  (rows||[]).forEach(function(x){c[x.story_id]=x.count});
  pollBtns.forEach(function(b){var base=b.textContent.replace(/ \(\d+\)$/,'');
   b.textContent=base+' ('+(c[b.dataset.poll]||0)+')';});}).catch(function(){});}
pollBtns.forEach(function(b){b.addEventListener('click',function(){
 var st=document.getElementById('poll-status');
 try{if(localStorage.getItem('poll:next')){st.textContent='Už jsi hlasoval. Díky.';return}}catch(e){}
 b.disabled=true;
 fetch(URL+'/rest/v1/likes?select=count&story_id=eq.'+encodeURIComponent(b.dataset.poll),{headers:headers(),cache:'no-store'})
 .then(function(r){return r.json()}).then(function(rows){
  var cur=(rows&&rows[0]&&typeof rows[0].count==='number')?rows[0].count:0;
  return fetch(URL+'/rest/v1/likes?on_conflict=story_id',{method:'POST',
   headers:headers({'Content-Type':'application/json',Prefer:'resolution=merge-duplicates,return=representation'}),
   body:JSON.stringify({story_id:b.dataset.poll,count:cur+1})});})
 .then(function(r){if(!r.ok)throw new Error(r.status);
  try{localStorage.setItem('poll:next',b.dataset.poll)}catch(e){}
  st.textContent='Díky za hlas. Podle toho budu psát dál.';pollLoad();})
 .catch(function(){st.textContent='Hlas se nepodařilo uložit.';b.disabled=false;});
});});
pollLoad();
/* kvíz Poznej mě */
var quiz=[{q:'Kde teď bydlím?',o:['V Písku','V Kolíně','V Praze'],a:1},
{q:'Od kolika let stavím weby?',o:['Od patnácti','Od dvanácti','Od dvaceti'],a:1},
{q:'Komu fandím?',o:['Spartě Praha','Slavii','Plzni'],a:0},
{q:'Jaká hudba mě drží?',o:['Rap, Samey a Yzomandias','Kabát','Lucie Bílá'],a:0},
{q:'Co se teď učím?',o:['Javu','Francouzštinu','Účetnictví'],a:0}];
var box=document.getElementById('quiz');var score=0,answered=0;
quiz.forEach(function(item,qi){var p=document.createElement('p');p.className='quiz-q';p.textContent=item.q;box.appendChild(p);
 var opts=document.createElement('div');opts.className='quiz-opts';
 item.o.forEach(function(text,oi){var b=document.createElement('button');b.type='button';b.className='quiz-opt';b.textContent=text;
  b.addEventListener('click',function(){if(b.disabled)return;
   opts.querySelectorAll('button').forEach(function(x){x.disabled=true});
   var ok=oi===item.a;if(ok)score++;answered++;
   b.textContent=text+(ok?' ✓':' ✗');
   if(answered===quiz.length)document.getElementById('quiz-status').textContent=
     score===quiz.length?'Všechno správně. Už mě znáš.':'Máš '+score+' ze '+quiz.length+'. Zbytek najdeš na webu.';});
  opts.appendChild(b);});
 box.appendChild(opts);});
})();
