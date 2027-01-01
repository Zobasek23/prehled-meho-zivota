(function(){
'use strict';
/* Příběhy návštěvníků. Ukládají se do stejné tabulky jako komentáře,
   jen s prefixem v názvu. Veřejně se ukážou až po mém schválení
   v administraci. */
var URL='https://giijkvltxhytqowgymsw.supabase.co';
var KEY='sb_publishable_MODxn7ydzGo1SzZom6egxg_ZDgp0hlk';
function headers(extra){var h={apikey:KEY,Authorization:'Bearer '+KEY};if(extra)for(var k in extra)h[k]=extra[k];return h}
var started=Date.now();
var form=document.getElementById('story-form');
if(form){form.addEventListener('submit',function(e){e.preventDefault();
 var nick=document.getElementById('story-name').value.trim();
 var text=document.getElementById('story-text').value.trim();
 var consent=document.getElementById('story-consent').checked;
 var hp=document.getElementById('story-website').value;
 var st=document.getElementById('story-status');var btn=document.getElementById('story-submit');
 if(hp){st.textContent='Příběh se nepodařilo odeslat.';return}
 if(Date.now()-started<3000){st.textContent='Počkej prosím pár vteřin a zkus to znovu.';return}
 if(nick.length>40){st.textContent='Jméno nebo přezdívka může mít nejvýš 40 znaků.';return}
 if(text.length<50||text.length>4000){st.textContent='Napiš prosím příběh o délce 50 až 4000 znaků.';return}
 if(!consent){st.textContent='Bez souhlasu se zveřejněním příběh poslat nejde.';return}
 if(/(https?:\/\/|www\.|[^\s@]+@[^\s@]+\.[^\s@]+)/i.test(text)||/(https?:\/\/|www\.|@)/i.test(nick)){
  st.textContent='Do příběhu prosím nepiš odkazy ani e-mailové adresy.';return}
 try{var last=Number(localStorage.getItem('story:last')||0);
  if(Date.now()-last<300000){st.textContent='Další příběh můžeš poslat za pár minut.';return}}catch(err){}
 btn.disabled=true;st.textContent='Posílám příběh…';
 fetch(URL+'/rest/v1/comments',{method:'POST',headers:headers({'Content-Type':'application/json',Prefer:'return=minimal'}),
  body:JSON.stringify({name:'Příběh: '+(nick||'anonym'),message:'[PRIBEH]\n'+text,approved:false})})
 .then(function(r){if(!r.ok)throw new Error(r.status);
  try{localStorage.setItem('story:last',String(Date.now()))}catch(err){}
  form.reset();started=Date.now();
  st.textContent='Díky. Příběh je uložený. Nejdřív si ho přečtu a teprve pak se může ukázat na webu.';})
 .catch(function(){st.textContent='Příběh se nepodařilo uložit. Zkus to prosím později.'})
 .finally(function(){btn.disabled=false});
});}
function loadVisitorStories(){
 var list=document.getElementById('visitor-stories-list');
 var empty=document.getElementById('visitor-stories-empty');
 if(!list)return;
 fetch(URL+'/rest/v1/comments?select=id,name,message,created_at&approved=eq.true&name=like.'+encodeURIComponent('Příběh: *')+'&order=created_at.desc&limit=50',
  {headers:headers(),cache:'no-store'})
 .then(function(r){if(!r.ok)throw new Error(r.status);return r.json()})
 .then(function(rows){list.textContent='';var shown=0;
  (rows||[]).forEach(function(row){var m=String(row.message||'');
   if(m.indexOf('[PRIBEH]\n')!==0)return;
   var card=document.createElement('article');card.className='card visitor-story';
   var h=document.createElement('h3');
   h.textContent=String(row.name||'').replace(/^Příběh: /,'')||'anonym';
   var p=document.createElement('p');p.textContent=m.slice(9);
   card.appendChild(h);card.appendChild(p);list.appendChild(card);shown++;});
  if(empty)empty.hidden=shown>0;})
 .catch(function(){if(empty){empty.hidden=false;
  empty.textContent='Příběhy návštěvníků se teď nepodařilo načíst.';}});
}
loadVisitorStories();
})();
