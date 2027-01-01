(function(){
  var slider=document.getElementById('heroSlider'); if(!slider) return;
  var wrap=slider.querySelector('.hero-slides');
  var popisky=['Na koni — léto, klid a stromy kolem.','Kytara v Peer klubu v léčebně. Hudba mě drží.','Černobílý portrét v kapuci · 1. 4. 2024','Anglie · 16. 9. 2018'];
  popisky.forEach(function(popisek){
    var btn=document.querySelector('#fotky [data-caption="'+popisek.replace(/"/g,'')+'"]');
    if(!btn) return; var src=btn.querySelector('img'); if(!src) return;
    var slide=document.createElement('div'); slide.className='hero-slide';
    var img=document.createElement('img'); img.src=src.src; img.alt=src.alt; img.loading='lazy'; img.decoding='async';
    var p=document.createElement('p'); p.className='hero-caption'; p.textContent=popisek;
    slide.appendChild(img); slide.appendChild(p); wrap.appendChild(slide);
  });
  var slides=Array.prototype.slice.call(wrap.children);
  var dotsBox=slider.querySelector('.hero-dots'); var aktualni=0, timer=null;
  slides.forEach(function(_,i){
    var d=document.createElement('button'); d.type='button'; d.className='hero-dot'+(i===0?' active':'');
    d.setAttribute('aria-label','Fotka '+(i+1)+' z '+slides.length);
    d.addEventListener('click',function(){show(i);restart();}); dotsBox.appendChild(d);
  });
  var dots=Array.prototype.slice.call(dotsBox.children);
  function show(i){ aktualni=(i+slides.length)%slides.length;
    slides.forEach(function(sl,j){sl.classList.toggle('active',j===aktualni);});
    dots.forEach(function(d,j){d.classList.toggle('active',j===aktualni);});
  }
  function next(){show(aktualni+1);}
  function start(){ if(window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    timer=setInterval(next,6000); }
  function stop(){ if(timer){clearInterval(timer);timer=null;} }
  function restart(){stop();start();}
  slider.querySelector('.hero-slider-prev').addEventListener('click',function(){show(aktualni-1);restart();});
  slider.querySelector('.hero-slider-next').addEventListener('click',function(){show(aktualni+1);restart();});
  slider.addEventListener('mouseenter',stop); slider.addEventListener('mouseleave',start);
  slider.addEventListener('focusin',stop); slider.addEventListener('focusout',start);
  var zacatekDoteku=null;
  slider.addEventListener('touchstart',function(e){zacatekDoteku=e.touches[0].clientX;stop();},{passive:true});
  slider.addEventListener('touchend',function(e){ if(zacatekDoteku===null)return;
    var dx=e.changedTouches[0].clientX-zacatekDoteku; zacatekDoteku=null;
    if(Math.abs(dx)>40) show(aktualni+(dx<0?1:-1)); start(); },{passive:true});
  start();
})();
