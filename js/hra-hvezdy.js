(function(){
  var arena=document.getElementById('game-arena');
  var startBtn=document.getElementById('game-start');
  var scoreEl=document.getElementById('game-score');
  var timeEl=document.getElementById('game-time');
  var bestEl=document.getElementById('game-best');
  var msg=document.getElementById('game-message');
  var saveForm=document.getElementById('game-save-form');
  var nameInput=document.getElementById('game-player-name');
  var honeypot=document.getElementById('game-website');
  var saveBtn=document.getElementById('game-save-btn');
  var saveStatus=document.getElementById('game-save-status');
  var leaderboardList=document.getElementById('game-leaderboard-list');
  var leaderboardStatus=document.getElementById('game-leaderboard-status');
  if(!arena||!startBtn) return;
  var SUPABASE_URL='https://giijkvltxhytqowgymsw.supabase.co';
  var SUPABASE_KEY='sb_publishable_MODxn7ydzGo1SzZom6egxg_ZDgp0hlk';
  var MAX_SCORE=90;
  var score=0,time=30,playing=false,timer=null,spawnTimer=null,startedAt=0,endedAt=0,lastScore=null;
  var best=0;try{best=Number(localStorage.getItem('prehled-meho-zivota:star-game-best')||0)||0}catch(e){}
  bestEl.textContent=best;
  var reduced=window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  function headers(extra){
    var h={'apikey':SUPABASE_KEY,'Authorization':'Bearer '+SUPABASE_KEY};
    if(extra) Object.keys(extra).forEach(function(k){h[k]=extra[k];});
    return h;
  }
  function loadLeaderboard(){
    if(!leaderboardList||!leaderboardStatus) return;
    leaderboardStatus.textContent='Žebříček se právě načítá.';
    fetch(SUPABASE_URL+'/rest/v1/game_scores?select=name,score,created_at&game=eq.star-game&order=score.desc,created_at.asc&limit=10',{headers:headers()})
      .then(function(r){ if(!r.ok) throw new Error('load'); return r.json(); })
      .then(function(rows){
        leaderboardList.textContent='';
        if(!rows.length){ leaderboardStatus.textContent='Zatím tu není žádný výsledek. Buď první.'; return; }
        rows.forEach(function(row,i){
          var li=document.createElement('li');
          var rank=document.createElement('span'); rank.className='rank'; rank.textContent=(i+1)+'.';
          var player=document.createElement('span'); player.className='player'; player.textContent=row.name;
          var points=document.createElement('span'); points.textContent=row.score+' ★';
          li.appendChild(rank); li.appendChild(player); li.appendChild(points);
          leaderboardList.appendChild(li);
        });
        leaderboardStatus.textContent='';
      })
      .catch(function(){ leaderboardStatus.textContent='Žebříček se teď nepodařilo načíst.'; });
  }
  function clearStars(){arena.querySelectorAll('.game-star').forEach(function(el){el.remove();});}
  function spawn(){
    if(!playing) return;
    var star=document.createElement('button');
    star.type='button'; star.className='game-star'; star.textContent='★';
    star.setAttribute('aria-label','Chytit hvězdu');
    star.style.left=(10+Math.random()*80)+'%';
    star.style.top=(12+Math.random()*76)+'%';
    star.addEventListener('click',function(){
      if(!playing) return;
      score=Math.min(score+1,MAX_SCORE); scoreEl.textContent=score; star.remove(); spawn();
    },{once:true});
    arena.appendChild(star);
    setTimeout(function(){ if(star.isConnected){star.remove(); if(playing) spawn();} }, reduced?2200:1300);
  }
  function end(){
    playing=false; startBtn.disabled=false; endedAt=Date.now(); lastScore=score;
    clearInterval(timer); clearTimeout(spawnTimer); clearStars();
    startBtn.textContent='Znovu';
    if(score>best){best=score;bestEl.textContent=best;try{localStorage.setItem('prehled-meho-zivota:star-game-best',String(best))}catch(e){}}
    msg.textContent='Hotovo. Chytil jsi '+score+' hvězd. Můžeš výsledek uložit do žebříčku, nebo zkusit znovu.';
    if(saveForm && score>0){ saveForm.hidden=false; saveStatus.textContent=''; }
  }
  function start(){
    if(playing) return; startBtn.disabled=true;
    score=0; time=30; playing=true; startedAt=Date.now(); endedAt=0; lastScore=null;
    scoreEl.textContent=score; timeEl.textContent=time;
    startBtn.textContent='Hraje se…';
    msg.textContent='Ťukej na hvězdy.';
    if(saveForm) saveForm.hidden=true;
    clearStars(); spawn(); spawn();
    clearInterval(timer);
    timer=setInterval(function(){time--; timeEl.textContent=Math.max(time,0); if(time<=0) end();},1000);
  }
  if(saveForm){
    saveForm.addEventListener('submit',function(ev){
      ev.preventDefault();
      var name=(nameInput.value||'').trim();
      var now=Date.now();
      var lastSave=Number(localStorage.getItem('prehled-meho-zivota:star-game-last-save')||0);
      if(honeypot && honeypot.value) return;
      if(lastScore===null || lastScore<=0 || lastScore>MAX_SCORE){ saveStatus.textContent='Nejdřív dohraj hru.'; return; }
      if(!name || name.length>24 || /(https?:\/\/|www\.|@)/i.test(name)){ saveStatus.textContent='Napiš jméno nebo přezdívku bez odkazu a e-mailu.'; return; }
      if(!startedAt || !endedAt || endedAt-startedAt<28000 || now-endedAt<1000){ saveStatus.textContent='Počkej chvíli a zkus uložení znovu.'; return; }
      if(now-lastSave<60000){ saveStatus.textContent='Další výsledek můžeš uložit za chvíli.'; return; }
      saveBtn.disabled=true; saveStatus.textContent='Ukládám…';
      fetch(SUPABASE_URL+'/rest/v1/game_scores',{
        method:'POST',
        headers:headers({'Content-Type':'application/json','Prefer':'return=representation'}),
        body:JSON.stringify({name:name,score:lastScore,game:'star-game'})
      }).then(function(r){ if(!r.ok) throw new Error('save'); return r.json(); })
      .then(function(){
        localStorage.setItem('prehled-meho-zivota:star-game-last-save',String(Date.now()));
        saveStatus.textContent='Uloženo. Jsi v žebříčku.';
        saveForm.hidden=true;
        loadLeaderboard();
      }).catch(function(){ saveStatus.textContent='Uložení se nepodařilo. Zkus to prosím znovu.'; })
      .finally(function(){ saveBtn.disabled=false; });
    });
  }
  startBtn.addEventListener('click',start);
  loadLeaderboard();
})();
