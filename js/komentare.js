(function(){
  'use strict';
  var SUPABASE_URL = 'https://giijkvltxhytqowgymsw.supabase.co';
  var SUPABASE_KEY = 'sb_publishable_MODxn7ydzGo1SzZom6egxg_ZDgp0hlk';
  var form = document.getElementById('comment-form');
  var nameInput = document.getElementById('comment-name');
  var messageInput = document.getElementById('comment-message');
  var honeypot = document.getElementById('comment-website');
  var submit = document.getElementById('comment-submit');
  var status = document.getElementById('comment-status');
  var list = document.getElementById('comments-list');
  var empty = document.getElementById('comments-empty');
  var formStartedAt = Date.now();
  var lastSubmitKey = 'prehled-meho-zivota:last-comment-at';
  var likedCommentsKey = 'prehled-meho-zivota:liked-comments:v1';
  var lastHeartKey = 'prehled-meho-zivota:last-comment-heart-at';
  var commentHearts = {};
  var likedComments = readLikedComments();
  var savingHearts = {};

  function headers(extra){
    var result = {
      'apikey': SUPABASE_KEY,
      'Authorization': 'Bearer ' + SUPABASE_KEY
    };
    if (extra) for (var key in extra) result[key] = extra[key];
    return result;
  }

  function formatDate(value){
    var date = new Date(value);
    if (isNaN(date.getTime())) return '';
    return date.toLocaleDateString('cs-CZ', {
      day: 'numeric', month: 'numeric', year: 'numeric'
    });
  }

  function readLikedComments(){
    try {
      var ids = JSON.parse(window.localStorage.getItem(likedCommentsKey) || '[]');
      var liked = {};
      if (Array.isArray(ids)) ids.forEach(function(id){ if (typeof id === 'string' && id) liked[id] = true; });
      return liked;
    } catch (e) { return {}; }
  }
  function storeLikedComments(){
    try { window.localStorage.setItem(likedCommentsKey, JSON.stringify(Object.keys(likedComments))); } catch (e) {}
  }
  function heartKey(id){ return 'comment-' + id; }
  function loadCommentHearts(){
    return fetch(SUPABASE_URL + '/rest/v1/likes?select=story_id,count&story_id=like.comment-*', {
      headers: headers(), cache: 'no-store'
    }).then(function(r){ if (!r.ok) throw new Error('http ' + r.status); return r.json(); })
      .then(function(rows){
        commentHearts = {};
        (Array.isArray(rows) ? rows : []).forEach(function(row){
          if (row && typeof row.story_id === 'string' && row.story_id.indexOf('comment-') === 0 && typeof row.count === 'number') {
            commentHearts[row.story_id.slice(8)] = Math.max(0, Math.floor(row.count));
          }
        });
      }).catch(function(){ commentHearts = commentHearts || {}; });
  }
  function saveCommentHeart(id, delta){
    var key = heartKey(id);
    return fetch(SUPABASE_URL + '/rest/v1/likes?select=count&story_id=eq.' + encodeURIComponent(key), {
      headers: headers(), cache: 'no-store'
    }).then(function(r){ if (!r.ok) throw new Error('http ' + r.status); return r.json(); })
      .then(function(rows){
        var serverCount = (Array.isArray(rows) && rows.length && typeof rows[0].count === 'number')
          ? Math.max(0, Math.floor(rows[0].count)) : Math.max(0, (commentHearts[id] || 0) - delta);
        var newCount = Math.max(0, serverCount + delta);
        return fetch(SUPABASE_URL + '/rest/v1/likes?on_conflict=story_id', {
          method: 'POST',
          headers: headers({ 'Content-Type': 'application/json', 'Prefer': 'resolution=merge-duplicates,return=representation' }),
          body: JSON.stringify({ story_id: key, count: newCount })
        }).then(function(r){ if (!r.ok) throw new Error('http ' + r.status); return r.json(); })
          .then(function(saved){
            return (Array.isArray(saved) && saved.length && typeof saved[0].count === 'number')
              ? Math.max(0, Math.floor(saved[0].count)) : newCount;
          });
      });
  }
  function toggleCommentHeart(row, button, countEl){
    var id = row.id;
    if (!id || savingHearts[id]) return;
    var now = Date.now();
    try {
      var last = Number(window.localStorage.getItem(lastHeartKey) || 0);
      if (now - last < 1200) return;
      window.localStorage.setItem(lastHeartKey, String(now));
    } catch (e) {}
    var wasLiked = !!likedComments[id];
    var delta = wasLiked ? -1 : 1;
    savingHearts[id] = true;
    button.disabled = true;
    if (wasLiked) delete likedComments[id]; else likedComments[id] = true;
    storeLikedComments();
    commentHearts[id] = Math.max(0, (commentHearts[id] || 0) + delta);
    button.setAttribute('aria-pressed', String(!wasLiked));
    countEl.textContent = String(commentHearts[id]);
    saveCommentHeart(id, delta).then(function(count){
      commentHearts[id] = count;
      countEl.textContent = String(count);
    }).catch(function(){
      if (wasLiked) likedComments[id] = true; else delete likedComments[id];
      storeLikedComments();
      commentHearts[id] = Math.max(0, (commentHearts[id] || 0) - delta);
      button.setAttribute('aria-pressed', String(wasLiked));
      countEl.textContent = String(commentHearts[id]);
      status.textContent = 'Srdíčko se nepodařilo uložit. Zkus to prosím později.';
    }).finally(function(){
      delete savingHearts[id];
      button.disabled = false;
    });
  }

  function renderComments(rows){
    list.textContent = '';
    var comments = (Array.isArray(rows) ? rows : []).filter(function(row){
      return row && typeof row.name === 'string' && typeof row.message === 'string' && row.name !== 'Q&A odpověď' && row.name !== 'Klidník zpětná vazba' && row.name.indexOf('Příběh: ') !== 0 && row.name.indexOf('Blok: ') !== 0 && row.name.indexOf('Blog: ') !== 0;
    });
    comments.forEach(function(row){
      var article = document.createElement('article');
      article.className = 'comment';
      var meta = document.createElement('div');
      meta.className = 'comment-meta';
      var name = document.createElement('span');
      name.className = 'comment-name';
      name.textContent = row.name;
      var date = document.createElement('time');
      date.className = 'comment-date';
      date.dateTime = row.created_at || '';
      date.textContent = formatDate(row.created_at);
      var message = document.createElement('p');
      message.className = 'comment-message';
      message.textContent = row.message;
      meta.appendChild(name);
      if (date.textContent) meta.appendChild(date);
      article.appendChild(meta);
      article.appendChild(message);
      if (row.id) {
        var heartButton = document.createElement('button');
        heartButton.type = 'button';
        heartButton.className = 'comment-heart';
        heartButton.setAttribute('aria-pressed', String(!!likedComments[row.id]));
        heartButton.setAttribute('aria-label', 'Dát srdíčko komentáři od ' + row.name);
        var heartIcon = document.createElement('span');
        heartIcon.className = 'heart-icon';
        heartIcon.textContent = '♥';
        var heartCount = document.createElement('span');
        heartCount.textContent = String(commentHearts[row.id] || 0);
        heartButton.appendChild(heartIcon);
        heartButton.appendChild(heartCount);
        heartButton.addEventListener('click', function(){ toggleCommentHeart(row, heartButton, heartCount); });
        article.appendChild(heartButton);
      }
      list.appendChild(article);
    });
    empty.textContent = comments.length
      ? ''
      : 'Zatím tu není žádný schválený komentář. Můžeš být první.';
    empty.hidden = comments.length > 0;
  }

  function loadComments(){
    return loadCommentHearts().then(function(){ return fetch(
      SUPABASE_URL + '/rest/v1/comments?select=id,name,message,created_at&approved=eq.true&order=created_at.desc&limit=50',
      { headers: headers(), cache: 'no-store' }
    ).then(function(response){
      if (!response.ok) throw new Error('http ' + response.status);
      return response.json();
    }); }).then(renderComments).catch(function(){
      list.textContent = '';
      empty.hidden = false;
      empty.textContent = 'Komentáře se teď nepodařilo načíst. Zkus stránku za chvíli obnovit.';
    });
  }

  form.addEventListener('submit', function(event){
    event.preventDefault();
    var name = nameInput.value.trim();
    var message = messageInput.value.trim();
    status.textContent = '';

    if (honeypot.value) {
      status.textContent = 'Komentář se nepodařilo odeslat.';
      return;
    }
    if (Date.now() - formStartedAt < 3000) {
      status.textContent = 'Počkej prosím pár vteřin a zkus to znovu.';
      return;
    }
    if (!name || name.length > 40) {
      status.textContent = 'Napiš prosím jméno nebo přezdívku do 40 znaků.';
      nameInput.focus();
      return;
    }
    if (!message || message.length > 600) {
      status.textContent = 'Napiš prosím vzkaz do 600 znaků.';
      messageInput.focus();
      return;
    }
    if (/(https?:\/\/|www\.|@)/i.test(name) ||
        /(https?:\/\/|www\.|[^\s@]+@[^\s@]+\.[^\s@]+)/i.test(message)) {
      status.textContent = 'Do komentáře prosím nepiš odkazy ani e-mailové adresy.';
      return;
    }

    try {
      var lastSubmit = Number(window.localStorage.getItem(lastSubmitKey) || 0);
      if (Date.now() - lastSubmit < 60000) {
        status.textContent = 'Další komentář můžeš poslat za minutu.';
        return;
      }
    } catch (e) {}

    submit.disabled = true;
    status.textContent = 'Odesílám komentář…';
    fetch(SUPABASE_URL + '/rest/v1/comments', {
      method: 'POST',
      headers: headers({
        'Content-Type': 'application/json',
        'Prefer': 'return=minimal'
      }),
      body: JSON.stringify({ name: name, message: message, approved: false })
    }).then(function(response){
      if (!response.ok) throw new Error('http ' + response.status);
      try { window.localStorage.setItem(lastSubmitKey, String(Date.now())); } catch (e) {}
      form.reset();
      formStartedAt = Date.now();
      status.textContent = 'Děkuju. Komentář je uložený a čeká na schválení.';
      return loadComments();
    }).catch(function(){
      status.textContent = 'Komentář se nepodařilo uložit. Zkus to prosím později.';
    }).finally(function(){
      submit.disabled = false;
    });
  });

  loadComments();
})();
