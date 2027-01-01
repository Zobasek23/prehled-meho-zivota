(function(){
  'use strict';
  /* Texty z administrace. Když v databázi nic není, zůstane text ze stránky. */
  var URL='https://giijkvltxhytqowgymsw.supabase.co';
  var KEY='sb_publishable_MODxn7ydzGo1SzZom6egxg_ZDgp0hlk';
  var els=document.querySelectorAll('[data-blok]');
  if(!els.length||!window.fetch)return;
  fetch(URL+'/rest/v1/comments?select=name,message&approved=eq.true&name=like.'+encodeURIComponent('Blok: *'),{
    headers:{apikey:KEY,Authorization:'Bearer '+KEY},cache:'no-store'
  }).then(function(r){if(!r.ok)throw new Error(r.status);return r.json()})
  .then(function(rows){
    var map={};
    (rows||[]).forEach(function(row){
      var k=String(row.name||'').replace(/^Blok: /,'');
      if(k&&row.message&&String(row.message).trim())map[k]=String(row.message).trim();
    });
    els.forEach(function(el){
      var t=map[el.getAttribute('data-blok')];
      if(t)el.textContent=t;
    });
  }).catch(function(){});
})();
