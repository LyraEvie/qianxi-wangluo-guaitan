(function(){
  'use strict';

  var QX = window.QX = window.QX || {pages:[], byId:{}, byUrlOrder:[]};
  QX.pages = QX.pages || [];
  QX.byId = QX.byId || {};
  QX.byUrlOrder = QX.byUrlOrder || [];
  QX.urlMap = {};

  var $ = function(sel, root){ return (root || document).querySelector(sel); };
  var $$ = function(sel, root){ return Array.prototype.slice.call((root || document).querySelectorAll(sel)); };
  var viewport = $('#viewport');

  function esc(s){
    return String(s == null ? '' : s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;');
  }

  function embedImages(root){
    var map = window.QX_EMBED_IMAGES || {};
    var nodes = (root || document).querySelectorAll ? (root || document).querySelectorAll('img[src]') : [];
    Array.prototype.forEach.call(nodes, function(img){
      var src = img.getAttribute('src') || '';
      if(map[src]) img.setAttribute('src', map[src]);
    });
  }

  /* ================= 模式 / 剧情进度 ================= */
  var STORY_GOALS = {
    1:'ep01_wuxi_post', 2:'ep02_qq_step2', 3:'ep03_tieba_rules', 4:'ep04_return',
    5:'ep05_tieba_wuxi_post', 6:'ep06_bbs_laoguiju', 8:'ep08_skysoft_qq', 9:'ep09_matome',
    12:'ep12_dict_xu', 13:'ep13_hanzibaodian_3500', 14:'ep14_wuxi_cache', 16:'ep16_chen_platform',
    17:'ep17_return_list', 19:'ep19_return_list', 20:'ep20_tieba_fog', 21:'ep21_tieba_pingan',
    22:'ep22_return_list', 23:'ep23_qzone_msg', 24:'ep24_return_list', 25:'ep25_baike_spider',
    26:'ep26_qzone_hao', 29:'ep29_wuxi_admin', 30:'ep30_router'
  };
  var HOT_QUERIES = ['雾溪 失踪','雾溪县寻人信息网','陈志强 寻人启事','回来的人','雾溪吧','苏雨','魔界世界吧','珊瑚虫','生僻字 霿魖','城关的报个平安','无名男尸协查通报','小雨的QQ空间','浩子的空间','雾溪县寻人信息网 后台','192.168.1.1','小酒窝'];

  function lsGet(k){ try{ return localStorage.getItem(k); }catch(e){ return null; } }
  function lsSet(k,v){ try{ localStorage.setItem(k,v); }catch(e){} }
  var state = {
    mode: lsGet('qx_mode') || null,
    unlocked: parseInt(lsGet('qx_unlocked') || '1', 10) || 1,
    visited: (function(){ try{ return JSON.parse(lsGet('qx_visited') || '[]'); }catch(e){ return []; } })()
  };
  if(state.mode !== 'story' && state.mode !== 'free') state.mode = null;

  function saveVisited(){ lsSet('qx_visited', JSON.stringify(state.visited)); }
  function markVisited(id){
    if(state.visited.indexOf(id) < 0){ state.visited.push(id); saveVisited(); }
  }

  function pagesOfEp(ep){
    return QX.pages.filter(function(p){ return !p.hidden && p.dynamicSearch !== true && p.ep === ep; });
  }
  function playableEps(){
    var set = {};
    QX.pages.forEach(function(p){ if(!p.hidden && p.dynamicSearch !== true && p.ep) set[p.ep] = true; });
    return Object.keys(set).map(Number).sort(function(a,b){ return a-b; });
  }
  function nextPlayableEp(ep){
    var eps = playableEps();
    for(var i=0;i<eps.length;i++) if(eps[i] > ep) return eps[i];
    return 0;
  }
  function isEpisodeDone(ep){ return !!STORY_GOALS[ep] && state.visited.indexOf(STORY_GOALS[ep]) >= 0; }
  QX.isStory = function(){ return state.mode === 'story'; };
  QX.isUnlockedEp = function(ep){ return state.mode !== 'story' || !ep || ep <= state.unlocked; };
  function pageAllowed(p){
    if(!p) return false;
    if(state.mode !== 'story') return true;
    if(p.dynamicSearch) return true;
    if(!p.ep) return true;
    return p.ep <= state.unlocked;
  }

  QX.setMode = function(mode, keepHash){
    if(mode !== 'story' && mode !== 'free') return;
    state.mode = mode;
    lsSet('qx_mode', mode);
    if(mode === 'story'){
      var eps = playableEps();
      if(eps.indexOf(state.unlocked) < 0) state.unlocked = eps.length ? eps[0] : 1;
      lsSet('qx_unlocked', String(state.unlocked));
    }
    QX.buildDrawer();
    var h = location.hash || '';
    if(keepHash && /^#\/p\//.test(h)){ render(); }
    else if(h === '#/home' || h === '' ){ render(); }
    else { location.hash = '#/home'; }
  };
  QX.resetStory = function(){
    state.unlocked = 1;
    state.visited = [];
    lsSet('qx_unlocked', '1'); saveVisited();
    QX.buildDrawer(); render();
  };

  /* ================= URL / 页面注册 ================= */
  function normUrl(u){
    u = String(u || '').trim().toLowerCase();
    u = u.replace(/^https?:\/\//, '');
    u = u.replace(/\/+$/, '');
    return u;
  }
  function rebuildUrlMap(){
    QX.urlMap = {};
    QX.pages.forEach(function(p){
      if(!p.url) return;
      QX.urlMap[normUrl(p.url)] = p.id;
      (p.aliases || []).forEach(function(a){ QX.urlMap[normUrl(a)] = p.id; });
    });
  }
  function findPageByUrl(u){
    var n = normUrl(u);
    if(QX.urlMap[n]) return QX.byId[QX.urlMap[n]];
    var base = n.replace(/[?#].*$/, '');
    var hit = null;
    Object.keys(QX.urlMap).some(function(k){
      if(k.replace(/[?#].*$/, '') === base){ hit = QX.byId[QX.urlMap[k]]; return true; }
      return false;
    });
    return hit;
  }

  QX.addPages = function(list){
    list.forEach(function(p){
      if(!p || !p.id || QX.byId[p.id]) return;
      QX.pages.push(p);
      QX.byId[p.id] = p;
    });
    QX._searchIndex = null;
    rebuildUrlMap();
    if(QX.ready && QX.buildDrawer) QX.buildDrawer();
  };

  function go(id){ location.hash = '#/p/' + encodeURIComponent(id); }
  QX.go = go;

  /* ================= 全站搜索索引 ================= */
  function htmlText(html){
    var d = document.createElement('div');
    d.innerHTML = String(html || '');
    if(d.querySelector('iframe')) return '';
    return (d.textContent || '').replace(/\s+/g, ' ').trim();
  }
  QX.buildSearchIndex = function(){
    if(QX._searchIndex) return QX._searchIndex;
    var idx = [];
    QX.pages.forEach(function(p){
      if(p.hidden || p.dynamicSearch) return;
      var text = p.searchText || htmlText(p.html);
      idx.push({id:p.id, title:p.title || '', site:p.site || '', url:p.url || '', keywords:p.keywords || '', text:text});
    });
    QX._searchIndex = idx;
    return idx;
  };
  function highlight(text, terms){
    var s = esc(text || '');
    terms.forEach(function(t){
      if(!t) return;
      var safe = esc(t).replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
      try{ s = s.replace(new RegExp(safe, 'gi'), function(m){ return '<mark style="background:#ffff00;color:#000">' + m + '</mark>'; }); }catch(e){}
    });
    return s;
  }
  QX.searchPages = function(q){
    var terms = String(q || '').trim().toLowerCase().split(/\s+/).filter(Boolean);
    if(!terms.length) return [];
    var idx = QX.buildSearchIndex(), out = [];
    idx.forEach(function(it){
      var p = QX.byId[it.id];
      if(!p || !pageAllowed(p)) return;
      var title = it.title.toLowerCase(), site = it.site.toLowerCase(), url = it.url.toLowerCase();
      var kw = it.keywords.toLowerCase(), body = it.text.toLowerCase();
      var hay = title + ' ' + site + ' ' + url + ' ' + kw + ' ' + body;
      var score = 0, all = true;
      terms.forEach(function(t){
        if(hay.indexOf(t) < 0){ all = false; return; }
        var cnt = 0, pos = 0;
        while(pos >= 0 && cnt < 10){ pos = hay.indexOf(t, pos); if(pos >= 0){ cnt++; pos += Math.max(1, t.length); } }
        score += cnt;
        if(title.indexOf(t) >= 0) score += 18;
        if(kw.indexOf(t) >= 0) score += 10;
        if(site.indexOf(t) >= 0) score += 5;
        if(url.indexOf(t) >= 0) score += 2;
      });
      if(!all) return;
      var full = terms.join(' ');
      if(title.indexOf(full) >= 0) score += 30;
      if(kw.indexOf(full) >= 0) score += 16;
      out.push({page:p, score:score, text:it.text});
    });
    out.sort(function(a,b){ return b.score - a.score; });
    return out;
  };
  function makeSnippet(text, q){
    var terms = String(q || '').trim().toLowerCase().split(/\s+/).filter(Boolean);
    var src = String(text || '');
    var low = src.toLowerCase(), idx = -1;
    for(var i=0;i<terms.length;i++){ var pos = low.indexOf(terms[i]); if(pos >= 0 && (idx < 0 || pos < idx)) idx = pos; }
    if(idx < 0) idx = 0;
    var start = Math.max(0, idx - 46);
    var snip = src.slice(start, start + 132);
    if(start > 0) snip = '……' + snip;
    if(start + 132 < src.length) snip += '……';
    return highlight(snip, terms);
  }

  /* ================= 搜索候选框 ================= */
  QX.getSuggestions = function(q){
    var ql = String(q || '').trim().toLowerCase();
    var out = [], seen = {};
    function add(v, kind, extra){
      v = String(v || '').replace(/\s+/g, ' ').trim();
      if(!v) return;
      var k = v.toLowerCase();
      if(seen[k]) return;
      seen[k] = 1;
      var item = {v:v, kind:kind || '搜索'};
      if(extra){ for(var ek in extra){ if(Object.prototype.hasOwnProperty.call(extra, ek)) item[ek] = extra[ek]; } }
      out.push(item);
    }
    var CHEN_DL_URL = 'http://b23.photo.oozomm.oo.com/psb?/V13qL8sbxOKf';
    var chenTry = '陈志强.jpg 图片直链 陈志强照片 陈志强';
    var chenAllowed = !QX.isStory() || state.unlocked >= 5;
    if(chenAllowed && (!ql || chenTry.toLowerCase().indexOf(ql) >= 0)){
      add('陈志强.jpg', '图片直链', {url:CHEN_DL_URL, action:'chen-dl'});
    }
    function hotVisible(v){
      if(!QX.isStory()) return true;
      return QX.searchPages(v).length > 0;
    }
    if(!ql){
      HOT_QUERIES.forEach(function(v){ if(hotVisible(v)) add(v, '热门搜索'); });
      return out.slice(0, 9);
    }
    HOT_QUERIES.forEach(function(v){ if(v.toLowerCase().indexOf(ql) >= 0 && hotVisible(v)) add(v, '热门搜索'); });
    var idx = QX.buildSearchIndex();
    idx.forEach(function(it){
      var p = QX.byId[it.id];
      if(!p || !pageAllowed(p)) return;
      var title = String(it.title || '').split(/\s+[·-]\s+/)[0];
      var main = title.replace(/_(百喥贴吧|百喥搜索|百喥百科|百喥快照)$/, '');
      if(main.toLowerCase().indexOf(ql) >= 0) add(main, '网页');
      if(it.site && it.site.toLowerCase().indexOf(ql) >= 0) add(it.site, '站点');
      if(it.keywords && it.keywords.toLowerCase().indexOf(ql) >= 0){
        it.keywords.split(/[,\s，]+/).forEach(function(k){
          if(k.toLowerCase().indexOf(ql) >= 0) add(k, '关键词');
        });
      }
    });
    if(out.length < 9){
      var res = QX.searchPages(q).slice(0, 4);
      res.forEach(function(r){ add(r.page.title.split(/\s+[·-]\s+/)[0], '网页'); });
    }
    return out.slice(0, 9);
  };

  function triggerInputSearch(input){
    var id = input.id || '', cls = input.className || '';
    var btn = null;
    if(id === 'bd-q') btn = $('#bd-go');
    else if(id === 'bd4-q') btn = $('#bd4-go');
    else if(id === 'home-q' || id === 'sh-q') btn = $('#home-go');
    else if(cls.indexOf('bd-qx') >= 0) btn = input.parentNode && input.parentNode.querySelector('.bd-gox');
    else if(cls.indexOf('bk-q') >= 0) btn = input.parentNode && input.parentNode.querySelector('.bk-go1');
    else if(cls.indexOf('gg-q') >= 0) btn = input.parentNode && input.parentNode.querySelector('.gg-go');
    else if(cls.indexOf('bbs-q') >= 0) btn = input.parentNode && input.parentNode.querySelector('.bbs-go');
    if(btn){ btn.click(); return; }
    var v = (input.value || '').trim();
    if(v) QX.baiduGo(v);
  }

  QX.attachSuggest = function(input){
    if(!input || input.getAttribute('data-qx-sugg')) return;
    input.setAttribute('data-qx-sugg', '1');
    input.setAttribute('autocomplete', 'off');
    var box = document.createElement('div');
    box.className = 'qx-suggest';
    box.style.display = 'none';
    document.body.appendChild(box);
    var items = [], active = -1;

    function place(){
      var r = input.getBoundingClientRect();
      box.style.left = Math.max(4, r.left) + 'px';
      box.style.top = (r.bottom + 2) + 'px';
      box.style.width = Math.max(r.width, 270) + 'px';
    }
    function paint(){
      if(!items.length){ box.style.display = 'none'; return; }
      box.innerHTML = items.map(function(it, i){
        return '<div class="qx-suggest-item' + (i === active ? ' active' : '') + '" data-i="' + i + '">' +
          '<span class="qx-suggest-text">' + esc(it.v) +
            (it.url ? '<span class="qx-suggest-url">' + esc(it.url) + '</span>' : '') +
          '</span><span class="qx-suggest-kind' + (it.action === 'chen-dl' ? ' dl' : '') + '">' + esc(it.kind) + '</span></div>';
      }).join('');
      $$('.qx-suggest-item', box).forEach(function(el){
        el.addEventListener('mousedown', function(e){ e.preventDefault(); choose(parseInt(el.getAttribute('data-i'), 10)); });
      });
      place();
      box.style.display = 'block';
    }
    function hide(){ box.style.display = 'none'; active = -1; }
    function choose(i){
      var it = items[i]; if(!it) return;
      if(it.action === 'chen-dl'){
        hide();
        if(typeof QX.openChenDownload === 'function') QX.openChenDownload();
        return;
      }
      input.value = it.v;
      hide();
      triggerInputSearch(input);
    }
    function update(){
      items = QX.getSuggestions(input.value || '');
      active = -1;
      paint();
    }
    input.addEventListener('input', update);
    input.addEventListener('focus', update);
    input.addEventListener('keydown', function(e){
      if(e.key === 'ArrowDown'){ if(!items.length) return; e.preventDefault(); active = (active + 1) % items.length; paint(); }
      else if(e.key === 'ArrowUp'){ if(!items.length) return; e.preventDefault(); active = (active - 1 + items.length) % items.length; paint(); }
      else if(e.key === 'Enter'){ if(active >= 0 && items.length){ e.preventDefault(); e.stopPropagation(); choose(active); } else hide(); }
      else if(e.key === 'Escape'){ hide(); }
    });
    input.addEventListener('blur', function(){ setTimeout(hide, 160); });
    window.addEventListener('resize', hide);
    window.addEventListener('scroll', hide, true);
  };

  function enhanceSearchInputs(root){
    $$('input.bd-qx, #bd-q, #bd4-q, .bk-q, .gg-q', root).forEach(function(inp){
      QX.attachSuggest(inp);
    });
  }

  /* ================= 百喥搜索 ================= */
  function buildDynamicSearch(q){
    q = String(q || '').trim();
    var terms = q.toLowerCase().split(/\s+/).filter(Boolean);
    var results = QX.searchPages(q);
    var rows;
    if(!results.length){
      rows = '<div style="padding:26px 8px;color:#333;line-height:22px">' +
        '没有找到与“<b>' + esc(q) + '</b>”相关的网页。<br>' +
        '<span style="color:#777">可以换一个关键词，或者打开右下角“档案索引”按剧集浏览。</span></div>';
    } else {
      rows = results.slice(0, 40).map(function(r){
        var p = r.page;
        var title = highlight(p.title || p.id, terms);
        var snip = makeSnippet(r.text, q);
        var urlTxt = highlight(String(p.url || '').replace(/^https?:\/\//, ''), terms);
        return '<div style="margin-bottom:15px">' +
          '<div style="font:16px/22px SimSun,serif"><a href="#/p/' + encodeURIComponent(p.id) + '" style="color:#0000cc;text-decoration:underline">' + title + '</a></div>' +
          '<div style="color:#333;line-height:19px;margin-top:2px">' + snip + '</div>' +
          '<div style="color:#008000;line-height:18px">' + urlTxt + '　<span style="color:#666">' + esc(p.site || '') + ' - <a style="color:#0000cc;text-decoration:underline">百喥快照</a></span></div>' +
        '</div>';
      }).join('');
    }
    var countLine = results.length ? ('找到相关网页约 ' + results.length + ' 篇，用时 0.001 秒') : '没有找到相关网页';
    var related = ['雾溪 失踪','陈志强 寻人启事','回来的人','雾溪吧','苏雨'].map(function(t){
      return '<a class="dyn-rel" data-q="' + esc(t) + '" style="color:#0000cc;text-decoration:underline;cursor:pointer;margin-right:12px">' + esc(t) + '</a>';
    }).join('');
    var html = '<div style="font:12px/18px SimSun,serif;color:#000;background:#fff;min-height:660px">' +
      '<div style="padding:8px 12px 4px;display:flex;align-items:flex-end;gap:10px;border-bottom:1px solid #eee">' +
        '<img src="assets/img/logo-baiqu-2008.png" style="width:122px;height:35px">' +
        '<div style="flex:1">' +
          '<div style="margin-bottom:3px">' + ['新闻','网页','贴吧','知道','MP3','图片','视频'].map(function(t,i){ return '<span style="margin-right:9px;color:' + (i===1?'#000;font-weight:bold':'#0000cc') + ';cursor:pointer">' + t + '</span>'; }).join('') + '</div>' +
          '<div><input class="bd-qx" value="' + esc(q) + '" style="width:320px;max-width:55vw;height:24px;border:2px solid #7f9db9;padding:1px 5px;font:12px SimSun,serif;outline:none"><button type="button" class="bd-gox" style="height:24px;padding:0 10px;margin-left:3px;border:1px solid #7f9db9;background:#eef4ff;color:#003399;cursor:pointer;font:12px SimSun,serif">百喥一下</button></div>' +
        '</div>' +
      '</div>' +
      '<div style="padding:5px 12px 4px;color:#666">百喥一下，' + esc(countLine) + '</div>' +
      '<div style="padding:8px 12px 4px">' + rows + '</div>' +
      '<div style="padding:7px 12px;border-top:1px dashed #ccc;color:#333"><b>相关搜索：</b>' + related + '</div>' +
      '<div style="padding:14px 12px;text-align:center;color:#888">©2008 Baiqu　使用百喥前必读</div>' +
    '</div>';
    return { html: html, init: function(root){
      var inp = root.querySelector('.bd-qx'), btn = root.querySelector('.bd-gox');
      function run(){ var v = (inp.value || '').trim(); if(v) QX.baiduGo(v); }
      if(btn) btn.addEventListener('click', run);
      if(inp) inp.addEventListener('keydown', function(e){ if(e.key === 'Enter'){ e.preventDefault(); run(); } });
      $$('.dyn-rel', root).forEach(function(a){
        a.addEventListener('click', function(){ QX.baiduGo(a.getAttribute('data-q')); });
      });
    }};
  }

  QX.showSearch = function(q){
    q = String(q || '').trim();
    if(!q) return;
    var id = 'search_' + encodeURIComponent(q);
    var built = buildDynamicSearch(q);
    if(!QX.byId[id]){
      QX.addPages([{id:id, hidden:true, dynamicSearch:true, query:q, site:'百喥', title:q + '_百喥搜索', url:'http://www.baidoo.com/s?wd=' + encodeURIComponent(q), html:built.html, init:built.init}]);
    } else {
      var p = QX.byId[id];
      p.html = built.html; p.init = built.init;
    }
    go(id);
  };

  QX.baiduGo = function(v){
    var q = String(v || '').trim();
    if(!q) return;
    var direct = [
      [/^魔界世界(吧)?$/, 'ep01_baidu_1'],
      [/^雾溪\s*(失踪|走失|不见了)/, 'ep01_baidu_2'],
      [/^(ping是什么|ping)$/i, 'ep05_baidu_ping'],
      [/^陈志强(寻人)?$/, 'ep05_baidu_chen'],
      [/^珊瑚虫$/, 'ep08_baidu_coral'],
      [/^霿魖$/, 'ep12_baidu_meng']
    ];
    for(var i=0;i<direct.length;i++){
      if(direct[i][0].test(q) && QX.byId[direct[i][1]] && pageAllowed(QX.byId[direct[i][1]])) return go(direct[i][1]);
    }
    QX.showSearch(q);
  };

  /* ================= 分组 ================= */
  function groups(){
    var out = [], map = {};
    QX.pages.forEach(function(p){
      if(p.hidden || p.dynamicSearch) return;
      if(!pageAllowed(p)) return;
      var key = p.group || ('第' + (p.ep || '?') + '集 · 网页');
      if(!map[key]){ map[key] = {key:key, ep:p.ep, pages:[]}; out.push(map[key]); }
      map[key].pages.push(p);
    });
    out.sort(function(a,b){ return (a.ep || 99) - (b.ep || 99); });
    return out;
  }

  /* ================= 抽屉 ================= */
  QX.buildDrawer = function(){
    var body = $('#drawer-body'); if(!body) return;
    var hint = $('.drawer-hint');
    if(hint){
      hint.textContent = state.mode === 'story'
        ? '剧情模式：只显示已解锁的剧集和页面。未解锁的剧集不会显示标题与内容，避免剧透。'
        : '自由浏览模式：按剧集整理的网页，点击任意条目直接打开对应页面。';
    }
    var html = '<button type="button" class="drawer-home-btn" data-home="1">◀ 回到档案首页</button>';
    if(state.mode === 'story'){
      var eps = playableEps();
      var unlockedGroups = groups();
      var ug = {}; unlockedGroups.forEach(function(g){ if(g.ep) ug[g.ep] = g; });
      eps.forEach(function(ep){
        if(ep <= state.unlocked && ug[ep]){
          var open = ep === state.unlocked ? ' open' : '';
          html += '<details class="drawer-group"' + open + '><summary>第 ' + ep + ' 集' + (isEpisodeDone(ep) ? ' · 已完成' : (ep === state.unlocked ? ' · 当前' : '')) + '（' + ug[ep].pages.length + '）</summary><div class="dg-list">';
          ug[ep].pages.forEach(function(p){
            html += '<button type="button" class="drawer-page" data-id="' + esc(p.id) + '"><span class="dp-site">' + esc(p.site || '') + '</span><span class="dp-title">' + esc(p.title || p.id) + '</span></button>';
          });
          html += '</div></details>';
        } else if(ep > state.unlocked){
          html += '<div class="drawer-locked-row">第 ' + ep + ' 集 · 未解锁</div>';
        }
      });
    } else {
      groups().forEach(function(g, gi){
        var open = gi < 2 ? ' open' : '';
        html += '<details class="drawer-group"' + open + '><summary>' + esc(g.key) + '（' + g.pages.length + '）</summary><div class="dg-list">';
        g.pages.forEach(function(p){
          html += '<button type="button" class="drawer-page" data-id="' + esc(p.id) + '"><span class="dp-site">' + esc(p.site || '') + '</span><span class="dp-title">' + esc(p.title || p.id) + '</span></button>';
        });
        html += '</div></details>';
      });
    }
    body.innerHTML = html;
    body.querySelectorAll('.drawer-page').forEach(function(btn){
      btn.addEventListener('click', function(){ QX.go(btn.getAttribute('data-id')); closeDrawer(); });
    });
    var hb = body.querySelector('[data-home]'); if(hb) hb.addEventListener('click', function(){ location.hash = '#/home'; closeDrawer(); });
    markActiveDrawer();
  };
  function markActiveDrawer(){
    var id = currentId();
    document.querySelectorAll('.drawer-page').forEach(function(b){ b.classList.toggle('active', b.getAttribute('data-id') === id); });
  }
  function openDrawer(){ var d = $('#index-drawer'); if(d){ d.classList.add('open'); d.setAttribute('aria-hidden','false'); } }
  function closeDrawer(){ var d = $('#index-drawer'); if(d){ d.classList.remove('open'); d.setAttribute('aria-hidden','true'); } }

  /* ================= 模式选择页 ================= */
  function renderGate(){
    document.title = '选择观看模式 · 千禧网络怪谈';
    var total = QX.pages.filter(function(p){ return !p.hidden && !p.dynamicSearch; }).length;
    var cur = state.mode === 'story' ? ('当前进度：第 ' + state.unlocked + ' 集') : (state.mode === 'free' ? '当前：自由浏览模式' : '尚未选择');
    viewport.innerHTML = '<div class="mode-gate"><div class="mg-box">' +
      '<div class="mg-kicker">JADESPART · 千禧网络怪谈 · 网页复刻档案馆</div>' +
      '<h1>选择观看模式</h1>' +
      '<p class="mg-sub">两种方式进入剧中的网页世界。模式可以随时在右下角切换，剧情进度会自动保存在本机。</p>' +
      '<div class="mg-cards">' +
        '<button type="button" class="mg-card' + (state.mode === 'story' ? ' current' : '') + '" data-mode="story">' +
          '<span class="mg-tag">推荐</span>' +
          '<strong>剧情模式</strong>' +
          '<span class="mg-kicker2">按集数剧情观看</span>' +
          '<span class="mg-desc">从第 1 集开始，跟着页面里的线索和链接走。看完本集关键页面才会解锁下一集；未解锁的剧集不显示标题、不显示页面、搜索也搜不到，完全不剧透。</span>' +
          '<span class="mg-meta">' + (state.mode === 'story' ? '继续第 ' + state.unlocked + ' 集' : '从第 1 集开始') + '</span>' +
        '</button>' +
        '<button type="button" class="mg-card' + (state.mode === 'free' ? ' current' : '') + '" data-mode="free">' +
          '<span class="mg-tag alt">浏览</span>' +
          '<strong>自由浏览模式</strong>' +
          '<span class="mg-kicker2">自主选择集数</span>' +
          '<span class="mg-desc">全部 ' + total + ' 个网页直接开放，可以按集数、按站点、按关键词自由选择。适合已经看过原片，或想直接查某一页、某一集的内容。</span>' +
          '<span class="mg-meta">全部 ' + total + ' 页开放</span>' +
        '</button>' +
      '</div>' +
      '<div class="mg-foot">' + esc(cur) + '　|　只复刻网页本身，不含浏览器外壳</div>' +
      '<div style="margin-top:9px;font-size:11px;color:#7b8797;line-height:18px;text-align:center">原作：抖音 @jadespart（鸡蛋叔叔）《千禧网络怪谈》　·　非官方粉丝同人复刻，欢迎补充与提意见；如有侵权请告知必删</div>' +
    '</div></div>';
    $$('.mg-card', viewport).forEach(function(btn){
      btn.addEventListener('click', function(){ QX.setMode(btn.getAttribute('data-mode'), false); });
    });
    embedImages(viewport);
    viewport.scrollTop = 0;
  }

  /* ================= 首页 ================= */
  function homeSearchHtml(){
    return '<div class="home-search">' +
      '<img src="assets/img/logo-baiqu-2008.png" alt="百喥">' +
      '<input id="home-q" type="text" placeholder="百喥搜索：输入人物、地点、网页名……" autocomplete="off">' +
      '<button type="button" id="home-go">百喥一下</button>' +
    '</div>';
  }
  function bindHomeSearch(){
    var q = $('#home-q'), b = $('#home-go');
    if(!q || !b) return;
    QX.attachSuggest(q);
    function run(){ var v = (q.value || '').trim(); if(v) QX.baiduGo(v); }
    b.addEventListener('click', run);
    q.addEventListener('keydown', function(e){ if(e.key === 'Enter'){ e.preventDefault(); run(); } });
  }

  function buildStoryHomeHtml(){
    var eps = playableEps();
    var curEp = state.unlocked;
    var curPages = pagesOfEp(curEp);
    var visitedCount = curPages.filter(function(p){ return state.visited.indexOf(p.id) >= 0; }).length;
    var firstUnvisited = curPages.filter(function(p){ return state.visited.indexOf(p.id) < 0; })[0] || curPages[0];
    var done = isEpisodeDone(curEp);
    var nxt = nextPlayableEp(curEp);
    var html = '<div class="archive-home story-home">' +
      '<div class="ah-top">' +
        '<div class="ah-kicker">JADESPART · 千禧网络怪谈 · 剧情模式</div>' +
        '<h1>千禧网络怪谈 · 剧情推进</h1>' +
        '<p>按集数剧情观看：从第 1 集开始，一集一集解锁。未解锁的剧集不会露出任何标题和内容。</p>' +
      '</div>' +
      '<div class="ah-nav">当前位置：<b>剧情模式</b>　|　当前进度：<b>第 ' + curEp + ' 集</b>　|　已解锁：<b>' + eps.filter(function(e){ return e <= state.unlocked; }).length + ' / ' + eps.length + ' 集</b>　|　运行方式：本地离线</div>' +
      '<div class="ah-body">' +
        homeSearchHtml() +
        '<div class="sh-panel">' +
          '<div class="sh-main">' +
            '<div class="sh-ep-label">正在观看</div>' +
            '<div class="sh-ep-title">第 ' + curEp + ' 集</div>' +
            '<div class="sh-progress">本集网页进度：已浏览 ' + visitedCount + ' / ' + curPages.length + ' 个页面' + (done ? '　·　本集已完成' : '') + '</div>' +
            '<div class="ah-action-row">' +
              '<a class="ah-big-btn" href="#/p/' + encodeURIComponent(firstUnvisited ? firstUnvisited.id : '') + '">' + (visitedCount ? (done && nxt ? '本集已完成，继续浏览' : '继续本集剧情') : '开始第 ' + curEp + ' 集') + '</a>' +
              '<button type="button" class="ah-big-btn" id="story-open-index">本集页面索引</button>' +
              (done && nxt ? '<button type="button" class="ah-big-btn red" id="story-next-ep">直接进入第 ' + nxt + ' 集</button>' : '') +
            '</div>' +
          '</div>' +
          '<div class="sh-side">' +
            '<b>怎么推进剧情？</b><br>' +
            '跟着当前网页里的链接、搜索框和按钮走。看完本集的关键页面后，下一集会自动解锁；也可以点右下角“档案索引”查看已解锁的页面。' +
            '<div class="sh-reset"><button type="button" id="story-reset-btn">重置剧情进度</button></div>' +
          '</div>' +
        '</div>' +
        '<div class="ah-section-title">已解锁剧集 <span class="ah-stats">点击可直接进入对应集数</span></div>' +
        '<div class="sh-ep-grid">';
    eps.forEach(function(ep){
      if(ep <= state.unlocked){
        html += '<button type="button" class="sh-ep-btn' + (ep === curEp ? ' current' : '') + '" data-ep="' + ep + '">第 ' + ep + ' 集' + (isEpisodeDone(ep) ? '<small>已完成</small>' : (ep === curEp ? '<small>当前</small>' : '<small>已解锁</small>')) + '</button>';
      } else {
        html += '<div class="sh-ep-btn locked">第 ' + ep + ' 集<small>未解锁</small></div>';
      }
    });
    html += '</div>' +
      '<div class="ah-foot">本档案为非官方粉丝同人复刻，原作：抖音 @jadespart（鸡蛋叔叔）《千禧网络怪谈》；页面文字与图片依据原片画面、公开资料及社区复刻项目整理，纯属虚构，非任何真实网站或机构。欢迎补充与提意见；如有侵权请告知必删。</div>' +
      '</div></div>';
    return html;
  }

  function buildFreeHomeHtml(){
    var gs = groups(); var total = 0; gs.forEach(function(g){ total += g.pages.length; });
    var html = '<div class="archive-home">' +
      '<div class="ah-top">' +
        '<div class="ah-kicker">JADESPART · 千禧网络怪谈 · 自由浏览模式</div>' +
        '<h1>千禧网络怪谈 · 网页复刻档案馆</h1>' +
        '<p>把剧里出现过的网页，一页一页搬回来。自由浏览模式下全部页面直接开放。</p>' +
      '</div>' +
      '<div class="ah-nav">当前位置：<b>首页</b>　|　档案总数：<b>' + total + '</b> 页　|　当前模式：<b>自由浏览</b>　|　运行方式：本地离线　|　纯属虚构，粉丝复刻</div>' +
      '<div class="ah-body">' +
        homeSearchHtml() +
        '<div class="ah-welcome"><b>使用说明：</b>这里只复刻网页本身，不带浏览器外壳。页面里的链接、百喥搜索框、贴吧回复框都可以点；搜索框会弹出候选词，输入后能真正搜索全站网页。点左下角<b>“档案首页”</b>或右下角<b>“档案索引”</b>可以按剧集挑页面。<b>剧情模式</b>下会按集数逐集解锁，不剧透。</div>' +
        '<div class="ah-action-row">' +
          '<a class="ah-big-btn" href="#/p/ep01_17137">从第 1 集 · 17137 首页开始</a>' +
          '<a class="ah-big-btn red" href="#/p/wuxi_list">雾溪县寻人信息网</a>' +
          '<button type="button" class="ah-big-btn" id="home-open-index">打开全部页面索引</button>' +
        '</div>' +
        '<div class="ah-section-title">按剧集浏览 <span class="ah-stats">共 ' + total + ' 页</span></div>';
    gs.forEach(function(g){
      html += '<div class="ah-group"><h3>' + esc(g.key) + ' <span style="font-weight:normal;color:#666">（' + g.pages.length + ' 页）</span></h3><div class="ah-links">';
      g.pages.forEach(function(p){
        html += '<a class="ah-link" href="#/p/' + encodeURIComponent(p.id) + '">' + esc(p.title) + ' <small>' + esc(p.site || '') + '</small></a>';
      });
      html += '</div></div>';
    });
    html += '<div class="ah-foot">本档案为非官方粉丝同人复刻，原作：抖音 @jadespart（鸡蛋叔叔）《千禧网络怪谈》；页面文字与图片依据原片画面、公开资料及社区复刻项目整理，纯属虚构，非任何真实网站或机构。欢迎补充与提意见；如有侵权请告知必删。<br>字体：文泉驿点阵宋体 / Fusion Pixel（随附授权文件）；寻人启事子站来自 GitHub 开源复刻项目 Wn102009/wuxi-xunren。</div>' +
      '</div></div>';
    return html;
  }

  function renderHome(){
    var story = state.mode === 'story';
    document.title = story ? '剧情模式 · 千禧网络怪谈' : '千禧网络怪谈 · 网页复刻档案馆';
    viewport.innerHTML = '<div class="legacy-page">' + (story ? buildStoryHomeHtml() : buildFreeHomeHtml()) + '</div>';
    embedImages(viewport);
    bindHomeSearch();
    var b = $('#home-open-index'); if(b) b.addEventListener('click', openDrawer);
    var sb = $('#story-open-index'); if(sb) sb.addEventListener('click', openDrawer);
    var rb = $('#story-reset-btn'); if(rb) rb.addEventListener('click', function(){
      if(window.confirm('重置剧情进度？会回到第 1 集，已锁定的集数重新上锁。')) QX.resetStory();
    });
    $$('.sh-ep-btn[data-ep]', viewport).forEach(function(btn){
      btn.addEventListener('click', function(){
        var ep = parseInt(btn.getAttribute('data-ep'), 10);
        var ps = pagesOfEp(ep); if(ps.length) QX.go(ps[0].id);
      });
    });
    var nb = $('#story-next-ep'); if(nb) nb.addEventListener('click', function(){
      var nxt = nextPlayableEp(state.unlocked);
      if(!nxt) return;
      var ps = pagesOfEp(nxt);
      if(ps.length) QX.go(ps[0].id);
    });
    viewport.scrollTop = 0;
    markActiveDrawer();
  }

  /* ================= 剧情未解锁页 ================= */
  function renderLocked(page){
    document.title = '剧情尚未解锁';
    var cur = state.unlocked;
    var curPages = pagesOfEp(cur);
    var first = curPages[0];
    viewport.innerHTML = '<div class="legacy-page"><div class="story-locked">' +
      '<div class="sl-kicker">千禧网络怪谈 · 剧情模式</div>' +
      '<div class="sl-lock">尚未解锁</div>' +
      '<h2>这一集还在后面的剧情里</h2>' +
      '<p>为了不剧透，未解锁的集数不会显示标题、站点和页面内容。当前进度是<b>第 ' + cur + ' 集</b>，先跟着当前剧情的线索往下走吧。</p>' +
      '<div class="sl-actions">' +
        (first ? '<a class="ah-big-btn" href="#/p/' + encodeURIComponent(first.id) + '">回到第 ' + cur + ' 集继续观看</a>' : '') +
        '<a class="ah-big-btn" href="#/home">回到剧情首页</a>' +
        '<button type="button" class="ah-big-btn red" id="locked-to-free">切换到自由浏览模式并查看此页</button>' +
      '</div>' +
      '<p class="sl-tip">自由浏览模式会开放全部网页，但会看到尚未解锁的集数内容。</p>' +
    '</div></div>';
    var fb = $('#locked-to-free');
    if(fb) fb.addEventListener('click', function(){ QX.setMode('free', true); });
    embedImages(viewport);
    viewport.scrollTop = 0;
  }

  /* ================= 404 ================= */
  function show404(u){
    document.title = '无法显示网页';
    viewport.innerHTML = '<div class="legacy-page"><div class="ie-error">' +
      '<div class="err-head">无法显示网页</div>' +
      '<div class="err-body">' +
        '<p>您要访问的网页 <span class="err-url">' + esc(u) + '</span> 当前不在本地档案中。</p>' +
        '<p><b>请尝试以下操作：</b></p>' +
        '<ul>' +
          '<li>点左下角“档案首页”回到首页，或点右下角“档案索引”查看已收录的页面。</li>' +
          '<li>检查链接里的网址是否写错（剧里的网址是虚构的：www.17137.com、www.baidoo.com、tieba.baidoo.com、news.xinlang.com.cn）。</li>' +
          '<li>一些页面在后续集数里才出现，剧情模式下会在解锁后出现。</li>' +
        '</ul>' +
        '<p style="margin-top:16px"><a href="#/home" style="color:#0000cc;text-decoration:underline">返回档案首页</a></p>' +
      '</div></div></div>';
    embedImages(viewport);
    viewport.scrollTop = 0;
  }
  QX.show404 = show404;

  /* ================= 页面内链接 ================= */
  function bindPageLinks(root){
    root.querySelectorAll('[data-href]').forEach(function(el){
      if(el.getAttribute('data-bound')) return;
      el.setAttribute('data-bound','1');
      el.addEventListener('click', function(e){
        e.preventDefault();
        var href = el.getAttribute('data-href');
        var target = findPageByUrl(href);
        if(target){ go(target.id); }
        else { show404(href); }
      });
    });
  }

  /* ================= 解锁提示条 ================= */
  function showUnlockBar(ep, nxt){
    var old = document.getElementById('unlock-bar'); if(old) old.parentNode.removeChild(old);
    var bar = document.createElement('div');
    bar.id = 'unlock-bar';
    bar.innerHTML = '<span>' + (nxt ? '第 ' + ep + ' 集剧情已完成，已解锁第 ' + nxt + ' 集' : '第 ' + ep + ' 集剧情已完成，已追到目前复刻进度') + '</span>' +
      (nxt ? '<button type="button" id="unlock-next">进入第 ' + nxt + ' 集</button>' : '') +
      '<button type="button" id="unlock-close" title="关闭">×</button>';
    document.body.appendChild(bar);
    var nx = $('#unlock-next', bar);
    if(nx) nx.addEventListener('click', function(){
      var ps = pagesOfEp(nxt);
      if(ps.length) QX.go(ps[0].id);
      bar.parentNode.removeChild(bar);
    });
    var cl = $('#unlock-close', bar);
    if(cl) cl.addEventListener('click', function(){ bar.parentNode.removeChild(bar); });
  }
  function checkStoryUnlock(page){
    if(state.mode !== 'story' || !page.ep) return;
    var goal = STORY_GOALS[page.ep];
    if(!goal || page.id !== goal) return;
    var nxt = nextPlayableEp(page.ep);
    if(nxt && state.unlocked < nxt){
      state.unlocked = nxt;
      lsSet('qx_unlocked', String(nxt));
      QX.buildDrawer();
      showUnlockBar(page.ep, nxt);
    }
  }

  /* ================= 陈志强.jpg 下载环境（原片引用页细节） ================= */
  var CHEN_IMG_URL = 'http://b23.photo.oozomm.oo.com/psb?/V13qL8sbxOKf';
  QX.CHEN_IMG_URL = CHEN_IMG_URL;

  function updateChenSlots(){
    $$('[data-chen-slot]', document).forEach(function(slot){
      if(slot.getAttribute('data-chen-done') === '1') return;
      slot.setAttribute('data-chen-done','1');
      slot.style.padding = '0';
      slot.style.overflow = 'hidden';
      slot.innerHTML = '<img src="assets/img/chen_zhiqiang.jpg" alt="陈志强.jpg" style="display:block;width:100%;height:100%;object-fit:cover">';
      slot.title = '陈志强.jpg（已下载）';
    });
    embedImages(document);
  }

  QX.openChenDownload = function(){
    var old = document.getElementById('chen-dl-modal');
    if(old && old.parentNode) old.parentNode.removeChild(old);
    var m = document.createElement('div');
    m.id = 'chen-dl-modal';
    m.className = 'qx-modal chen-modal';
    var imgRef = 'http://b23.photo.oozomm.oo.com/psb?/V13qL8sbxOKf/陈志强.jpg';
    m.innerHTML =
      '<div class="thunder-win" role="dialog" aria-modal="true" aria-label="迅雷5 新建下载任务">' +
        '<div class="thunder-title"><span>迅雷5 - 新建下载任务</span><button type="button" class="thunder-x" data-chen-close="1" title="关闭">×</button></div>' +
        '<div class="thunder-body">' +
          '<div class="thunder-row"><label>网址(<u>U</u>)：</label><input class="thunder-in" id="chen-url" readonly value="' + esc(imgRef) + '"></div>' +
          '<div class="thunder-row"><label>引用页(<u>R</u>)：</label><input class="thunder-in" id="chen-ref" value="" placeholder="下载此图片需要填写 QQ 空间引用页"></div>' +
          '<div class="thunder-row"><label>文件类别(<u>T</u>)：</label><select class="thunder-in thunder-sel"><option>图片</option><option>所有文件</option></select></div>' +
          '<div class="thunder-row"><label>存储目录(<u>A</u>)：</label><input class="thunder-in" value="C:\\TDDOWNLOAD\\" readonly></div>' +
          '<div class="thunder-row"><label>另存名称(<u>N</u>)：</label><input class="thunder-in" value="陈志强.jpg" readonly></div>' +
          '<div class="thunder-row"><label>原始地址下载线程数(<u>T</u>)：</label><input class="thunder-in thunder-num" value="5" readonly></div>' +
          '<div class="thunder-row"><label>注释(<u>M</u>)：</label><input class="thunder-in" value="" readonly></div>' +
          '<div class="thunder-row"><label>开始：</label><span class="thunder-radio"><input type="radio" name="chen-start"> 手动(<u>M</u>)　<input type="radio" name="chen-start" checked> 立即(<u>I</u>)</span></div>' +
          '<div class="thunder-note">原片细节：这张图片只允许从 QQ 空间引用，直接下载会被服务器拒绝。把“引用页”填成 QQ 空间地址再点“确定”。</div>' +
          '<div class="thunder-msg" id="chen-dl-msg"></div>' +
          '<div class="thunder-foot">' +
            '<button type="button" class="thunder-btn thunder-fill" id="chen-fill-ref">填入 QQ 空间引用页</button>' +
            '<span style="flex:1"></span>' +
            '<button type="button" class="thunder-btn" id="chen-ok">确定(<u>O</u>)</button>' +
            '<button type="button" class="thunder-btn" id="chen-cancel">取消(<u>C</u>)</button>' +
          '</div>' +
        '</div>' +
      '</div>';
    document.body.appendChild(m);
    var ref = $('#chen-ref', m), msg = $('#chen-dl-msg', m);
    $('#chen-fill-ref', m).addEventListener('click', function(){
      ref.value = 'http://user.qzone.qq.com/';
      ref.focus();
      msg.textContent = ''; msg.className = 'thunder-msg';
    });
    function close(){
      if(m.parentNode) m.parentNode.removeChild(m);
      document.removeEventListener('keydown', onKey);
    }
    function onKey(e){ if(e.key === 'Escape') close(); }
    document.addEventListener('keydown', onKey);
    $$('[data-chen-close]', m).forEach(function(b){ b.addEventListener('click', close); });
    $('#chen-cancel', m).addEventListener('click', close);
    m.addEventListener('mousedown', function(e){ if(e.target === m) close(); });
    function validRef(v){ return /qzone\.qq\.com/i.test(v) || /574120983/.test(v); }
    function download(){
      var v = (ref.value || '').trim();
      if(!v){
        msg.className = 'thunder-msg err';
        msg.textContent = '下载失败：此图片仅限 QQ 空间使用，引用页不能为空。';
        ref.focus(); return;
      }
      if(!validRef(v)){
        msg.className = 'thunder-msg err';
        msg.textContent = '下载失败：引用页校验未通过，请填写 QQ 空间地址（例如 http://user.qzone.qq.com/）。';
        ref.focus(); return;
      }
      msg.className = 'thunder-msg'; msg.textContent = '';
      QX._chenDownloaded = true;
      updateChenSlots();
      showDone();
    }
    $('#chen-ok', m).addEventListener('click', download);
    ref.addEventListener('keydown', function(e){ if(e.key === 'Enter'){ e.preventDefault(); download(); } });
    ref.focus();

    function showDone(){
      var body = $('.thunder-body', m);
      body.innerHTML = '<div class="thunder-done">' +
          '<div class="thunder-fileicon">迅</div>' +
          '<div class="thunder-fileinfo"><b>陈志强.jpg</b>' +
            '<div class="thunder-bar"><i id="chen-bar"></i></div>' +
            '<div class="thunder-pct" id="chen-pct">0%</div>' +
          '</div>' +
        '</div>' +
        '<div class="thunder-done-actions">' +
          '<button type="button" class="thunder-btn" id="chen-open-img" disabled>打开图片</button>' +
          '<button type="button" class="thunder-btn" id="chen-done-close">关闭(<u>C</u>)</button>' +
        '</div>';
      var bar = $('#chen-bar', body), pct = $('#chen-pct', body), openBtn = $('#chen-open-img', body);
      var p = 0;
      var timer = setInterval(function(){
        p += 20;
        if(p > 100) p = 100;
        if(bar) bar.style.width = p + '%';
        if(pct) pct.textContent = p + '%';
        if(p >= 100){
          clearInterval(timer);
          if(pct) pct.innerHTML = '下载完成　<span style="color:#0a7a0a">100%</span>';
          if(openBtn) openBtn.disabled = false;
        }
      }, 160);
      $('#chen-done-close', body).addEventListener('click', close);
      openBtn.addEventListener('click', function(){ openViewer(); });
    }

    function openViewer(){
      var v = document.createElement('div');
      v.className = 'chen-viewer';
      v.innerHTML = '<div class="chen-viewer-win">' +
        '<div class="thunder-title"><span>陈志强.jpg - Windows 图片和传真查看器</span><button type="button" class="thunder-x" data-vclose="1">×</button></div>' +
        '<div class="chen-viewer-body"><img src="assets/img/chen_zhiqiang.jpg" alt="陈志强.jpg"></div>' +
        '<div class="chen-viewer-cap">陈志强.jpg　（雾溪县寻人信息网寻人启事照片）</div>' +
      '</div>';
      m.appendChild(v);
      embedImages(v);
      function vclose(){ if(v.parentNode) v.parentNode.removeChild(v); }
      $('[data-vclose]', v).addEventListener('click', vclose);
      v.addEventListener('mousedown', function(e){ if(e.target === v) vclose(); });
    }
  };

  function bindChenSlots(root){
    $$('[data-chen-dl]', root).forEach(function(el){
      if(el.getAttribute('data-chen-bound')) return;
      el.setAttribute('data-chen-bound','1');
      el.addEventListener('click', function(e){
        e.preventDefault();
        QX.openChenDownload();
      });
    });
  }

  /* ================= 渲染 ================= */
  function currentId(){
    var h = location.hash || '';
    if(h === '#/mode') return 'mode';
    var m = h.match(/^#\/p\/([^/?#]+)/);
    if(m){ try{ return decodeURIComponent(m[1]); }catch(e){ return m[1]; } }
    return 'home';
  }
  function updateModeBtn(){
    var b = $('#mode-btn'); if(!b) return;
    if(state.mode === 'story') b.textContent = '剧情模式 · 切换';
    else if(state.mode === 'free') b.textContent = '自由浏览 · 切换';
    else b.textContent = '选择观看模式';
  }
  function render(){
    updateModeBtn();
    var id = currentId();
    if(!state.mode){ renderGate(); return; }
    if(id === 'mode'){ renderGate(); return; }
    if(id === 'home' || !id){ renderHome(); return; }
    var page = QX.byId[id];
    if(!page){ show404('archive://' + id); return; }
    if(!pageAllowed(page)){ renderLocked(page); return; }
    if(page.dynamicSearch){
      var built = buildDynamicSearch(page.query || '');
      page.html = built.html; page.init = built.init;
    }
    document.title = (page.title || page.id) + ' · 千禧网络怪谈网页复刻';
    var isFrame = /^\s*<iframe/i.test(page.html || '');
    viewport.innerHTML = '';
    var wrap = document.createElement('div');
    wrap.className = 'legacy-page' + (isFrame ? ' iframe-page' : '');
    wrap.innerHTML = page.html || '';
    embedImages(wrap);
    viewport.appendChild(wrap);
    if(typeof page.init === 'function'){
      try{ page.init(wrap, page); }catch(e){ if(window.console) console.error(e); }
    }
    bindPageLinks(wrap);
    bindChenSlots(wrap);
    enhanceSearchInputs(wrap);
    embedImages(wrap);
    viewport.scrollTop = 0;
    markActiveDrawer();
    markVisited(page.id);
    checkStoryUnlock(page);
  }
  QX.render = render;

  /* ================= 启动 ================= */
  function initShell(){
    var it = $('#index-toggle'); if(it) it.addEventListener('click', openDrawer);
    var dc = $('#drawer-close'); if(dc) dc.addEventListener('click', closeDrawer);
    var mb = $('#mode-btn'); if(mb) mb.addEventListener('click', function(){ location.hash = '#/mode'; });
    document.addEventListener('keydown', function(e){ if(e.key === 'Escape') closeDrawer(); });
    window.addEventListener('hashchange', render);
  }

  rebuildUrlMap();
  if(document.readyState === 'loading'){
    document.addEventListener('DOMContentLoaded', function(){ QX.ready = true; QX.buildDrawer(); initShell(); render(); });
  } else {
    QX.ready = true; QX.buildDrawer(); initShell(); render();
  }
})();