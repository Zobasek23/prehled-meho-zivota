(function(){
  var moon=document.querySelector('.hero-moon');
  var hero=document.querySelector('.hero');
  if(!moon||!hero) return;
  var wishes=['✨','★','✦','☾','✧'];
  moon.addEventListener('click',function(){
    var hr=hero.getBoundingClientRect(), mr=moon.getBoundingClientRect();
    var cx=mr.left-hr.left+mr.width/2, cy=mr.top-hr.top+mr.height/2;
    for(var i=0;i<18;i++){
      var sp=document.createElement('span');
      sp.className='moon-spark';
      sp.textContent=wishes[i%wishes.length];
      sp.style.left=cx+'px'; sp.style.top=cy+'px';
      var ang=(Math.PI*2*i/18)+(Math.random()*.35);
      var dist=70+Math.random()*110;
      sp.style.setProperty('--dx',(Math.cos(ang)*dist)+'px');
      sp.style.setProperty('--dy',(Math.sin(ang)*dist-28)+'px');
      hero.appendChild(sp);
      (function(el){setTimeout(function(){el.remove();},1250);})(sp);
    }
  });
})();
