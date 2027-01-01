(function(){
  function slug(value){
    return String(value||'').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[^a-z0-9]+/g,'-').replace(/^-+|-+$/g,'');
  }
  function eventName(link){
    var href=link.getAttribute('href')||'';
    var lower=href.toLowerCase();
    if(lower.indexOf('facebook.com')>-1) return 'click-facebook';
    if(lower.indexOf('instagram.com')>-1) return 'click-instagram';
    if(lower.indexOf('github.com')>-1) return 'click-github';
    if(lower.indexOf('mailto:')===0) return 'click-email';
    if(lower.indexOf('tel:')===0) return 'click-telefon-'+slug(href.slice(4));
    if(href==='#komentare') return 'click-komentare';
    if(href==='#mapa-cr') return 'click-mapa-pomoci';
    if(href==='#zivotopis') return 'click-zivotopis';
    if(href==='#portfolio') return 'click-portfolio';
    if(href==='#fotky') return 'click-fotky';
    if(href==='#pribehy') return 'click-pribehy';
    if(href==='#pomoc') return 'click-pomoc-kontakty';
    if(href==='#denik') return 'click-denik';
    if(href.charAt(0)==='#' && href.length>1) return 'click-sekce-'+slug(href.slice(1));
    try{
      var url=new URL(href,window.location.href);
      if(url.hostname && url.hostname!==window.location.hostname) return 'click-external-'+slug(url.hostname.replace(/^www\./,''));
    }catch(e){}
    return '';
  }
  document.querySelectorAll('a[href]').forEach(function(link){
    var href=link.getAttribute('href')||'';
    if(href==='admin.html' || href.indexOf('admin.html')>-1) return;
    var name=eventName(link);
    if(!name) return;
    link.setAttribute('data-goatcounter-click',name);
    link.setAttribute('data-goatcounter-title',(link.textContent||name).trim().replace(/\s+/g,' ').slice(0,120));
  });

  document.addEventListener('click',function(e){
    var link=e.target.closest('a[href]');
    if(link && !link.hasAttribute('data-goatcounter-click') && window.goatcounter && window.goatcounter.count){
      var linkName=eventName(link);
      if(linkName) window.goatcounter.count({path:linkName,title:(link.textContent||linkName).trim().replace(/\s+/g,' ').slice(0,120),event:true});
    }
    var el=e.target.closest('button');
    if(!el || !window.goatcounter || !window.goatcounter.count) return;
    var name='';
    if(el.matches('#comment-form button[type="submit"], .comment-submit')) name='click-odeslat-komentar';
    else if(el.matches('.like-btn, .story-heart, [data-story-like]')) name='click-srdicko-pribeh';
    else if(el.matches('.comment-heart, [data-comment-like]')) name='click-srdicko-komentar';
    else if(el.matches('[data-region]')) name='click-mapa-kraj-'+slug(el.getAttribute('data-region'));
    else if(el.matches('.hero-moon')) name='click-mesic';
    if(name) window.goatcounter.count({path:name,title:name,event:true});
  },true);
})();
