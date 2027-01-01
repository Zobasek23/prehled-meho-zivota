(function(){
  'use strict';

  /* proužek nahoře a zvýraznění v menu podle toho, kde právě čteš */
  var bar = document.getElementById('progress');
  var links = Array.prototype.slice.call(document.querySelectorAll('nav.toc a'));
  var sections = links.map(function(a){ var href = a.getAttribute('href'); return href && href.charAt(0) === '#' ? document.querySelector(href) : null; });
  function onScroll(){
    var h = document.documentElement;
    var max = h.scrollHeight - h.clientHeight;
    bar.style.width = (max > 0 ? (h.scrollTop / max) * 100 : 0) + '%';
    var current = -1, bestTop = -Infinity;
    sections.forEach(function(sec, i){
      if (!sec) return;
      var top = sec.getBoundingClientRect().top;
      if (top <= 120 && top > bestTop) { bestTop = top; current = i; }
    });
    links.forEach(function(a, i){ a.classList.toggle('active', i === current); });
  }
  document.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  /* tlačítko zpátky nahoru */
  document.getElementById('home-btn').addEventListener('click', function(){
    var reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    window.scrollTo({ top: 0, behavior: reduced ? 'auto' : 'smooth' });
  });

  /* ---------- stories of others (data:application/json;base64,ewogICJub3RlIjogIlDFmcOtYsSbaHkgb3N0YXRuw61jaC4gTm92w6kgcMWZw61ixJtoeSBwxZlpZMOhdmVqIG5hIHphxI3DoXRlayBzZXpuYW11IHN0b3JpZXMuIE5hIHN0csOhbmNlIHNlIHVrw6HFvmUgbmVqbm92xJtqxaHDrWNoIDYsIHN0YXLFocOtIHNlIHNhbXkgcMWZZXN1bm91IGRvIHJvemJhbG92YWPDrWhvIEFyY2hpdnUgcMWZw61ixJtoxa8uIFogYXJjaGl2dSBzZSBuaWtkeSBuaWMgbmVtYcW+ZS4gU3Jkw63EjWthIHNlIHVrbMOhZGFqw60gZG8gZGF0YWLDoXplIFN1cGFiYXNlICh0YWJ1bGthIGxpa2VzKSBhIHDFmcOtYsSbaHkgc2UgxZlhZMOtIG9kIG5lanbDrWMgbGlrb3ZhbsO9Y2g7IHBvbGUgbGlrZXMgdGFkeSBqZSBqZW4gesOhbG9oYSwga2R5xb4gZGF0YWLDoXplIG5lb2Rwb3bDrWTDoS4iLAogICJzdG9yaWVzIjogWwogICAgewogICAgICAiYWRkZWRBdCI6ICIyMDI2LTEyLTI0IiwKICAgICAgImlkIjogInZlcm9uaWthIiwKICAgICAgImxpa2VzIjogMCwKICAgICAgIm5hbWUiOiAiVmVyb25pa2EiLAogICAgICAic291cmNlTmFtZSI6ICJNUFNWIiwKICAgICAgInNvdXJjZVVybCI6ICJodHRwczovL3NvY2lhbG5pYnlkbGVuaS5tcHN2LmN6L3NvY2lhbG5pLWJ5ZGxlbmkvcHJpYmVoeSIsCiAgICAgICJzdW1tYXJ5IjogIlBvIHBzeWNoaWNrw6ltIHRyYXVtYXR1IGEgaG9zcGl0YWxpemFjaSBuYSBwc3ljaGlhdHJpaSBza29uxI1pbGEgbmEgdWxpY2ksIGtkZSB6YcW+w612YWxhIG7DoXNpbMOtIGEgcHJvcGFkbGEgbsOhdnlrb3bDvW0gbMOhdGvDoW0uIETDrWt5IGJ5ZGxlbsOtIHYgcHJvZ3JhbXUgSG91c2luZyBGaXJzdCBqZSB2IGJlenBlxI3DrSwgc291c3TFmWVkw60gc2UgbmEgdXpkcmF2ZW7DrSBhIG9ibm92dWplIHZ6dGFoIHMgZGNlcm91IGEgYmFiacSNa291LiIsCiAgICAgICJ0YWciOiAixIxlc2tvIMK3IEhvdXNpbmcgRmlyc3QiCiAgICB9LAogICAgewogICAgICAiYWRkZWRBdCI6ICIyMDI2LTEyLTI0IiwKICAgICAgImlkIjogImFuZHJlYSIsCiAgICAgICJsaWtlcyI6IDAsCiAgICAgICJuYW1lIjogIkFuZHJlYSIsCiAgICAgICJzb3VyY2VOYW1lIjogIk1QU1YiLAogICAgICAic291cmNlVXJsIjogImh0dHBzOi8vc29jaWFsbmlieWRsZW5pLm1wc3YuY3ovc29jaWFsbmktYnlkbGVuaS9wcmliZWh5IiwKICAgICAgInN1bW1hcnkiOiAiTsSba29saWsgbGV0IMW+aWxhIG5hIHVsaWNpIGEgesOhcm92ZcWIIMWZZcWhaWxhIHrDoXZpc2xvc3QgaSBwc3ljaGlja8OpIG9uZW1vY27Em27DrS4gU3RhYmlsbsOtIGJ5ZGxlbsOtIGrDrSBkYWxvIGJlenBlxI3DrSwgbMOpxI3DrSBzZSwgZMOhdsOhIHNpIMW+aXZvdCBkbyBwb8WZw6Fka3UgYSB6bm92dSBuYcWhbGEgY2VzdHUga2Ugc3bDqSByb2RpbsSbLiIsCiAgICAgICJ0YWciOiAixIxlc2tvIMK3IHNvY2nDoWxuw60gYnlkbGVuw60iCiAgICB9LAogICAgewogICAgICAiYWRkZWRBdCI6ICIyMDI2LTEyLTI0IiwKICAgICAgImlkIjogImplc3NpY2EiLAogICAgICAibGlrZXMiOiAwLAogICAgICAibmFtZSI6ICJKZXNzaWNhIiwKICAgICAgInNvdXJjZU5hbWUiOiAiUHJldmVudCBPdmVyZG9zZSBSSSIsCiAgICAgICJzb3VyY2VVcmwiOiAiaHR0cHM6Ly9wcmV2ZW50b3ZlcmRvc2VyaS5vcmcvcGVlci1vdXRyZWFjaC1zdG9yaWVzLyIsCiAgICAgICJzdW1tYXJ5IjogIlBvIG9wZXJhY2kgdmUgdMWZaWFkdmFjZXRpIGRvc3RhbGEgb3Bpb2lkeSBuYSBib2xlc3QgYSBwb3N0dXBuxJsgc2UgZG9zdGFsYSBhxb4gayBoZXJvaW51LCDFvml2b3R1IGJleiBkb21vdmEgYSB6YXTDvWvDoW7DrS4gT2QgbMOpxI1ieSB2IHJvY2UgMjAxNCBzZSBkcsW+w60gdiB6b3RhdmVuw60sIG9ibm92aWxhIHZ6dGFoeSBzIHJvZGlub3UgYSB2ZSBzdsOpbSByb2Ruw6ltIG3Em3N0xJsgZG5lcyBwb23DoWjDoSBvc3RhdG7DrW0gamFrbyBwZWVyIHByYWNvdm5pY2UuIiwKICAgICAgInRhZyI6ICJVU0EgwrcgcGVlciBwcsOhY2UiCiAgICB9LAogICAgewogICAgICAiYWRkZWRBdCI6ICIyMDI2LTEyLTI0IiwKICAgICAgImlkIjogInBldGVyLWxhbmUiLAogICAgICAibGlrZXMiOiAwLAogICAgICAibmFtZSI6ICJQZXRlciBMYW5lIiwKICAgICAgInNvdXJjZU5hbWUiOiAiQXJtw6FkYSBzcMOhc3kiLAogICAgICAic291cmNlVXJsIjogImh0dHBzOi8vd3d3LnNhbHZvc29ubGluZS5vcmcuYXUvcG9zdC9wZXRlci1zLWpvdXJuZXktaG9tZWxlc3NuZXNzLWFuZC1hZGRpY3Rpb24tdG8tc3VwcG9ydGluZy1vdGhlcnMiLAogICAgICAic3VtbWFyeSI6ICJQxZllZCB6aHJ1YmEgZHZhY2V0aSBsZXR5IGJ5ZGxlbCB2IHphxZnDrXplbsOtIEFybcOhZHkgc3DDoXN5IHYgQWRlbGFpZGUsIHByb3Rvxb5lIG5lbcSbbCBkb21vdiBhIGJvam92YWwgc2UgesOhdmlzbG9zdMOtLiBWeXN0dWRvdmFsIHNvY2nDoWxuw60gcHLDoWNpLCDFoWVzdCBsZXQgYWJzdGludWplIGEgZG5lcyB2IHRvbXTDqcW+IG3DrXN0xJsgcHJhY3VqZSBqYWtvIHByYWNvdm7DrWsgcG9kcG9yeS4gUG8gc2tvcm8gdMWZaWNldGkgbGV0ZWNoIHNlIHRha8OpIHVzbcOtxZlpbCBzZSBzZXN0cm91LiIsCiAgICAgICJ0YWciOiAiQXVzdHLDoWxpZSDCtyBwZWVyIHByw6FjZSIKICAgIH0sCiAgICB7CiAgICAgICJhZGRlZEF0IjogIjIwMjYtMTItMjQiLAogICAgICAiaWQiOiAid2lsbCIsCiAgICAgICJsaWtlcyI6IDAsCiAgICAgICJuYW1lIjogIldpbGwiLAogICAgICAic291cmNlTmFtZSI6ICJOZWhlbWlhaCBQcm9qZWN0IiwKICAgICAgInNvdXJjZVVybCI6ICJodHRwczovL3d3dy50bnAub3JnLnVrL291ci1yZXNpZGVudHMtc3RvcmllcyIsCiAgICAgICJzdW1tYXJ5IjogIlRyYXVtYSB6IG1sw6Fkw60gZGxvdWhvIHp2bMOhZGFsIGFsa29ob2xlbSBhIGRyb2dhbWkgYSBuYXZlbmVrIHDFr3NvYmlsIHYgcG9ob2TEmywgaSBrZHnFviBieWwgdXZuaXTFmSBzw6FtLiBWIGNocsOhbsSbbsOpbSBieWRsZW7DrSBuYcWhZWwga2xpZCBuYSB0bywgYWJ5IG1pbnVsb3N0IHphxI1hbCDFmWXFoWl0IOKAlCBkbmVzIGFic3RpbnVqZSBhIGNoeXN0w6Egc2UgbmEgbm92b3UgcHLDoWNpIG1pbW8gcG9ob3N0aW5zdHbDrS4iLAogICAgICAidGFnIjogIkxvbmTDvW4gwrcgY2hyw6FuxJtuw6kgYnlkbGVuw60iCiAgICB9LAogICAgewogICAgICAiYWRkZWRBdCI6ICIyMDI2LTEyLTI0IiwKICAgICAgImlkIjogInBldGUiLAogICAgICAibGlrZXMiOiAwLAogICAgICAibmFtZSI6ICJQZXRlIiwKICAgICAgInNvdXJjZU5hbWUiOiAiTmVoZW1pYWggUHJvamVjdCIsCiAgICAgICJzb3VyY2VVcmwiOiAiaHR0cHM6Ly93d3cudG5wLm9yZy51ay9vdXItcmVzaWRlbnRzLXN0b3JpZXMiLAogICAgICAic3VtbWFyeSI6ICJaw6F2aXNsb3N0IGhvIHDFmWlwcmF2aWxhIG8gcHLDoWNpLCBkb21vdiBpIHZ6dGFoIHMgZGNlcm91LiBQb3JhZGVuc3R2w60gYSBza3VwaW5vdsOhIHByw6FjZSBtdSBwb21vaGx5IHpub3Z1IHrDrXNrYXQgc2ViZWTFr3bEm3J1OiBwb3N1bnVsIHNlIGRvIGJ5ZGxlbsOtIGRydWjDqSBmw6F6ZSwgZG9icm92b2xuacSNw60gdSBwb3VsacSNbsOtaG8gZm90YmFsdSwgdnLDoXRpbCBzZSBrIHJvZGluxJsgYSB6YWhyw6FsIHNpIHphIEFuZ2xpaSBuYSBtaXN0cm92c3R2w60gc3bEm3RhIGxpZMOtIGJleiBkb21vdmEuIiwKICAgICAgInRhZyI6ICJMb25kw71uIMK3IGNocsOhbsSbbsOpIGJ5ZGxlbsOtIgogICAgfSwKICAgIHsKICAgICAgImFkZGVkQXQiOiAiMjAyNi0xMi0yNCIsCiAgICAgICJpZCI6ICJvbGx5IiwKICAgICAgImxpa2VzIjogMCwKICAgICAgIm5hbWUiOiAiT2xseSIsCiAgICAgICJzb3VyY2VOYW1lIjogIk5laGVtaWFoIFByb2plY3QiLAogICAgICAic291cmNlVXJsIjogImh0dHBzOi8vd3d3LnRucC5vcmcudWsvb3VyLXJlc2lkZW50cy1zdG9yaWVzIiwKICAgICAgInN1bW1hcnkiOiAiUm9reSBzZSB2cmFjZWwgZG8gdsSbemVuw60sIG5lxb4gdiBwcm9ncmFtdSBwcm8gbXXFvmUgdiB6b3RhdmVuw60gemHEjWFsIGhsZWRhdCBwxZnDrcSNaW55IHN2w6kgesOhdmlzbG9zdGkuIFpub3Z1IHNlIHNwb2ppbCBzIHTDoXRvdSBpIG9ixJttYSBzeW55IGEgVsOhbm9jZSBzIGJyYXRyeSBzdHLDoXZpbCBwb3BydsOpIHBvIHbDrWNlIG5lxb4gZGVzZXRpIGxldGVjaC4gQ2hjZSBwb23DoWhhdCBkYWzFocOtbSBsaWRlbS4iLAogICAgICAidGFnIjogIkxvbmTDvW4gwrcgY2hyw6FuxJtuw6kgYnlkbGVuw60iCiAgICB9CiAgXQp9Cg==) ----------
     Newest 6 stories are shown, older ones go to the archive and are
     never deleted. Within each list, most-liked stories come first.
     Heart counts live in a free Supabase database (table likes:
     story_id, count), so they stay after reload and are the same
     for every visitor. The publishable key is meant to be public;
     row-level security on the table limits what it can do.
     Which stories this browser already hearted is remembered in
     localStorage, so a reload (even a hard Shift+F5) cannot add a
     second heart to the same story: the button stays liked and
     clicking it again only takes that one heart back. */
  var STORIES_SHOWN = 6;
  var SUPABASE_URL = 'https://giijkvltxhytqowgymsw.supabase.co';
  var SUPABASE_KEY = 'sb_publishable_MODxn7ydzGo1SzZom6egxg_ZDgp0hlk';
  var LIKED_STORAGE_KEY = 'prehled-meho-zivota:liked-stories:v1';
  var storyData = [];
  var likedStories = readLikedStories();
  var savingStories = {};

  function readLikedStories(){
    try {
      var raw = window.localStorage.getItem(LIKED_STORAGE_KEY);
      var ids = raw ? JSON.parse(raw) : [];
      var liked = {};
      if (Array.isArray(ids)) {
        ids.forEach(function(id){
          if (typeof id === 'string' && id) liked[id] = true;
        });
      }
      return liked;
    } catch (e) {
      return {};
    }
  }
  function storeLikedStories(){
    try {
      window.localStorage.setItem(
        LIKED_STORAGE_KEY, JSON.stringify(Object.keys(likedStories)));
    } catch (e) {
      /* Když prohlížeč nedovolí ukládat, srdíčko funguje aspoň pro tuhle návštěvu. */
    }
  }
  var HEART = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 20.7C6.4 16.9 3 13.6 3 9.9 3 7.2 5 5 7.6 5c1.7 0 3.4.9 4.4 2.4C13 5.9 14.7 5 16.4 5 19 5 21 7.2 21 9.9c0 3.7-3.4 7-9 10.8z"/></svg>';

  function supabaseHeaders(extra){
    var headers = {
      'apikey': SUPABASE_KEY,
      'Authorization': 'Bearer ' + SUPABASE_KEY
    };
    if (extra) for (var k in extra) headers[k] = extra[k];
    return headers;
  }
  function loadLikes(){
    return fetch(SUPABASE_URL + '/rest/v1/likes?select=story_id,count', {
      headers: supabaseHeaders(), cache: 'no-store'
    })
      .then(function(r){ if (!r.ok) throw new Error('http ' + r.status); return r.json(); })
      .then(function(rows){
        var counts = {};
        (Array.isArray(rows) ? rows : []).forEach(function(row){
          if (row && typeof row.story_id === 'string' && typeof row.count === 'number') {
            counts[row.story_id] = Math.max(0, Math.floor(row.count));
          }
        });
        return counts;
      })
      .catch(function(){ return null; });
  }
  function saveLike(story, delta){
    /* Nejdřív načtu čerstvý počet, ať nepřepíšu srdíčka od někoho jiného. */
    return fetch(SUPABASE_URL + '/rest/v1/likes?select=count&story_id=eq.' +
        encodeURIComponent(story.id), {
        headers: supabaseHeaders(), cache: 'no-store'
      })
      .then(function(r){ if (!r.ok) throw new Error('http ' + r.status); return r.json(); })
      .then(function(rows){
        var serverCount = (Array.isArray(rows) && rows.length &&
            typeof rows[0].count === 'number')
          ? Math.max(0, Math.floor(rows[0].count))
          : Math.max(0, story.likes - delta);
        var newCount = Math.max(0, serverCount + delta);
        return fetch(SUPABASE_URL + '/rest/v1/likes?on_conflict=story_id', {
          method: 'POST',
          headers: supabaseHeaders({
            'Content-Type': 'application/json',
            'Prefer': 'resolution=merge-duplicates,return=representation'
          }),
          body: JSON.stringify({ story_id: story.id, count: newCount })
        }).then(function(r){
          if (!r.ok) throw new Error('http ' + r.status);
          return r.json();
        }).then(function(saved){
          return (Array.isArray(saved) && saved.length &&
              typeof saved[0].count === 'number')
            ? Math.max(0, Math.floor(saved[0].count)) : newCount;
        });
      });
  }

  function storyLikes(story){
    return story.likes || 0;
  }
  function byLikesThenNewest(a, b){
    var diff = storyLikes(b) - storyLikes(a);
    if (diff) return diff;
    diff = String(b.addedAt || '').localeCompare(String(a.addedAt || ''));
    if (diff) return diff;
    return a._order - b._order;
  }
  function storyCard(story){
    var card = document.createElement('div');
    card.className = 'card';
    if (story.tag) {
      var tag = document.createElement('span');
      tag.className = 'tag';
      tag.textContent = story.tag;
      card.appendChild(tag);
    }
    var h = document.createElement('h3');
    h.textContent = story.name;
    card.appendChild(h);
    var p = document.createElement('p');
    p.textContent = story.summary || '';
    card.appendChild(p);
    var foot = document.createElement('div');
    foot.className = 'story-foot';
    if (typeof story.sourceUrl === 'string' && story.sourceUrl.indexOf('https://') === 0) {
      var a = document.createElement('a');
      a.className = 'story-link';
      a.href = story.sourceUrl;
      a.target = '_blank';
      a.rel = 'noopener';
      a.textContent = 'Celý příběh' + (story.sourceName ? ' — ' + story.sourceName : '');
      foot.appendChild(a);
    }
    var btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'like-btn' + (likedStories[story.id] ? ' liked' : '') +
      (savingStories[story.id] ? ' saving' : '');
    btn.dataset.storyId = story.id;
    btn.setAttribute('aria-pressed', likedStories[story.id] ? 'true' : 'false');
    btn.setAttribute('aria-label', 'Líbí se mi příběh: ' + story.name);
    btn.innerHTML = HEART;
    var count = document.createElement('span');
    count.textContent = String(storyLikes(story));
    btn.appendChild(count);
    btn.addEventListener('click', function(){
      if (savingStories[story.id]) return;
      var delta = likedStories[story.id] ? -1 : 1;
      if (delta > 0) likedStories[story.id] = true;
      else delete likedStories[story.id];
      storeLikedStories();
      story.likes = Math.max(0, storyLikes(story) + delta);
      savingStories[story.id] = true;
      renderStories(story.id);
      saveLike(story, delta)
        .then(function(savedCount){
          story.likes = savedCount;
          delete savingStories[story.id];
          renderStories(story.id);
        })
        .catch(function(){
          /* Když se uložení nepovede, srdíčko zase odeberu. Stránka nemá ukazovat číslo, které v databázi není. */
          story.likes = Math.max(0, storyLikes(story) - delta);
          if (delta > 0) delete likedStories[story.id];
          else likedStories[story.id] = true;
          storeLikedStories();
          delete savingStories[story.id];
          renderStories(story.id);
        });
    });
    foot.appendChild(btn);
    card.appendChild(foot);
    return card;
  }
  function renderStories(focusId){
    var active = document.activeElement;
    var keepFocus = !!focusId && !!active && active.dataset &&
      active.dataset.storyId === focusId;
    var newestFirst = storyData.slice().sort(function(a, b){
      var diff = String(b.addedAt || '').localeCompare(String(a.addedAt || ''));
      return diff || (a._order - b._order);
    });
    var shown = newestFirst.slice(0, STORIES_SHOWN).sort(byLikesThenNewest);
    var archived = newestFirst.slice(STORIES_SHOWN).sort(byLikesThenNewest);
    var list = document.getElementById('stories-list');
    list.textContent = '';
    shown.forEach(function(story){ list.appendChild(storyCard(story)); });
    var empty = document.getElementById('stories-empty');
    empty.hidden = shown.length > 0;
    if (!shown.length) empty.textContent = 'Zatím tu žádný příběh není.';
    var archive = document.getElementById('stories-archive');
    archive.hidden = archived.length === 0;
    document.getElementById('stories-archive-title').textContent =
      'Archiv příběhů (' + archived.length + ')';
    var archiveList = document.getElementById('stories-archive-list');
    archiveList.textContent = '';
    archived.forEach(function(story){ archiveList.appendChild(storyCard(story)); });
    if (keepFocus) {
      var btn = document.querySelector('.like-btn[data-story-id="' + focusId + '"]');
      if (btn) btn.focus({ preventScroll: true });
    }
  }
  function loadStories(){
    var storiesRequest = fetch('assets/stories.json?v=' + Date.now(), { cache: 'no-store' })
      .then(function(r){ if (!r.ok) throw new Error('http ' + r.status); return r.json(); });
    Promise.all([storiesRequest, Promise.race([
      loadLikes(),
      new Promise(function(resolve){ setTimeout(function(){ resolve(null); }, 4000); })
    ])])
      .then(function(results){
        var d = results[0];
        var counts = results[1];
        storyData = (d && Array.isArray(d.stories) ? d.stories : [])
          .filter(function(story){ return story && typeof story.name === 'string'; })
          .map(function(story, i){
            var id = typeof story.id === 'string' && story.id ? story.id : 'story-' + i;
            var fallback = typeof story.likes === 'number' && story.likes > 0
              ? Math.floor(story.likes) : 0;
            return {
              id: id,
              name: story.name,
              tag: typeof story.tag === 'string' ? story.tag : '',
              summary: typeof story.summary === 'string' ? story.summary : '',
              sourceName: typeof story.sourceName === 'string' ? story.sourceName : '',
              sourceUrl: typeof story.sourceUrl === 'string' ? story.sourceUrl : '',
              addedAt: typeof story.addedAt === 'string' ? story.addedAt : '',
              /* Počet z databáze má přednost. Číslo ze souboru je jen záloha, když databáze neodpoví. */
              likes: counts && typeof counts[id] === 'number' ? counts[id] : fallback,
              _order: i
            };
          });
        /* Srdíčka u příběhů, které už na webu nejsou, si prohlížeč nemusí pamatovat. */
        var pruned = false;
        Object.keys(likedStories).forEach(function(id){
          var known = storyData.some(function(story){ return story.id === id; });
          if (!known) { delete likedStories[id]; pruned = true; }
        });
        if (pruned) storeLikedStories();
        renderStories();
      })
      .catch(function(){
        document.getElementById('stories-empty').textContent =
          'Příběhy se nepodařilo načíst. Zkus stránku obnovit.';
      });
  }

  /* Srdíčko z jiné záložky platí i tady, aby nešlo dát dvakrát. */
  window.addEventListener('storage', function(event){
    if (event.key !== LIKED_STORAGE_KEY) return;
    likedStories = readLikedStories();
    if (!storyData.length) return;
    renderStories();
    if (Object.keys(savingStories).length) return;
    loadLikes().then(function(counts){
      if (!counts || Object.keys(savingStories).length) return;
      storyData.forEach(function(story){
        if (typeof counts[story.id] === 'number') story.likes = counts[story.id];
      });
      renderStories();
    });
  });

  loadStories();

  /* zvětšení fotky po kliknutí */
  var galleryButtons = Array.prototype.slice.call(
    document.querySelectorAll('.gallery button'));
  var lightbox = document.getElementById('lightbox');
  var lightboxImg = document.getElementById('lightbox-img');
  var lightboxCaption = document.getElementById('lightbox-caption');
  var currentPhoto = 0;
  function showPhoto(i){
    currentPhoto = (i + galleryButtons.length) % galleryButtons.length;
    var img = galleryButtons[currentPhoto].querySelector('img');
    lightboxImg.src = img.getAttribute('src');
    lightboxImg.alt = img.alt;
    lightboxCaption.textContent =
      galleryButtons[currentPhoto].getAttribute('data-caption') || '';
  }
  galleryButtons.forEach(function(btn, i){
    btn.addEventListener('click', function(){
      showPhoto(i);
      if (typeof lightbox.showModal === 'function') lightbox.showModal();
    });
  });
  document.getElementById('lightbox-close').addEventListener('click', function(){
    lightbox.close();
  });
  document.getElementById('lightbox-prev').addEventListener('click', function(){
    showPhoto(currentPhoto - 1);
  });
  document.getElementById('lightbox-next').addEventListener('click', function(){
    showPhoto(currentPhoto + 1);
  });
  lightbox.addEventListener('click', function(event){
    if (event.target === lightbox) lightbox.close();
  });
  document.addEventListener('keydown', function(event){
    if (!lightbox.open) return;
    if (event.key === 'ArrowLeft') showPhoto(currentPhoto - 1);
    if (event.key === 'ArrowRight') showPhoto(currentPhoto + 1);
  });
})();
