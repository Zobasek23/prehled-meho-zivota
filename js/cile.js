(function(){
'use strict';
var URL='https://giijkvltxhytqowgymsw.supabase.co';
var KEY='sb_publishable_MODxn7ydzGo1SzZom6egxg_ZDgp0hlk';
var list=document.getElementById('month-goals-list');
if(!list)return;
fetch(URL+'/rest/v1/comments?select=message&approved=eq.true&name=eq.'+encodeURIComponent('Blok: cile')+'&order=created_at.desc&limit=1',{
 headers:{apikey:KEY,Authorization:'Bearer '+KEY},cache:'no-store'
}).then(function(r){if(!r.ok)throw new Error('http '+r.status);return r.json()})
.then(function(rows){
 if(!Array.isArray(rows)||!rows.length)return;
 var goals=String(rows[0].message||'').split(/\r?\n/).map(function(s){return s.trim()}).filter(Boolean);
 if(!goals.length)return;
 list.textContent='';
 goals.forEach(function(goal){var li=document.createElement('li');li.textContent=goal;list.appendChild(li)});
}).catch(function(){});
})();
