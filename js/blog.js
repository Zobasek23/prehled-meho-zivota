(function(){
'use strict';
var URL='https://giijkvltxhytqowgymsw.supabase.co';
var KEY='sb_publishable_MODxn7ydzGo1SzZom6egxg_ZDgp0hlk';
var list=document.getElementById('blog-list');
var empty=document.getElementById('blog-empty');
if(!list||!empty)return;
function parse(row){
 try{
  var data=JSON.parse(String(row.message||'').replace(/^\[BLOG\]\n/,''));
  if(!data||!data.text)return null;
  return {title:String(row.name||'').replace(/^Blog: /,''),author:String(data.author||'Zbyněk'),type:String(data.type||'zbynek'),text:String(data.text),created_at:row.created_at};
 }catch(e){return null}
}
function label(type){return type==='ai'?'Napsala AI':type==='host'?'Host':'Zbyněk'}
fetch(URL+'/rest/v1/comments?select=id,name,message,created_at&approved=eq.true&name=like.'+encodeURIComponent('Blog: *')+'&order=created_at.desc&limit=50',{
 headers:{apikey:KEY,Authorization:'Bearer '+KEY},cache:'no-store'
}).then(function(r){if(!r.ok)throw new Error('http '+r.status);return r.json()})
.then(function(rows){
 var posts=(Array.isArray(rows)?rows:[]).map(parse).filter(Boolean);
 list.textContent='';
 posts.forEach(function(post){
  var article=document.createElement('article');article.className='blog-post';
  var meta=document.createElement('div');meta.className='blog-meta';
  var badge=document.createElement('span');badge.className='blog-badge'+(post.type==='ai'?' ai':'');badge.textContent=label(post.type);
  var author=document.createElement('span');author.textContent=post.author;
  var date=document.createElement('time');date.dateTime=post.created_at||'';
  var d=new Date(post.created_at);date.textContent=isNaN(d.getTime())?'':d.toLocaleDateString('cs-CZ');
  meta.append(badge,author,date);
  var h=document.createElement('h3');h.textContent=post.title;
  var text=document.createElement('p');text.className='blog-text';text.textContent=post.text;
  article.append(meta,h,text);list.appendChild(article);
 });
 empty.textContent=posts.length?'':'Zatím tu žádný příspěvek není.';
 empty.hidden=posts.length>0;
}).catch(function(){
 empty.hidden=false;
 empty.textContent='Příspěvky se teď nepodařilo načíst. Zkus stránku za chvíli obnovit.';
});
})();
