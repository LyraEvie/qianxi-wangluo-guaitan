(function(){
  var QX = window.QX = window.QX || {pages:[], byId:{}, byUrlOrder:[]};
  var S = "font:12px/18px 'SimSun','宋体',serif;color:#000;";
  var A = 'color:#0000cc;text-decoration:underline;cursor:pointer;';
  var G = 'color:#008000;';
  var LOGO_B = 'assets/img/logo-baiqu-2008.png';
  var LOGO_S = 'assets/img/logo-sina-2008.png';

  function esc(s){ return String(s == null ? '' : s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;'); }
  function linkFor(it){
    var inner = esc(it.t);
    if(it.go) return '<a href="#/p/' + encodeURIComponent(it.go) + '" style="' + A + ';font:16px/22px SimSun,serif">' + inner + '</a>';
    if(it.href) return '<a data-href="' + esc(it.href) + '" style="' + A + ';font:16px/22px SimSun,serif">' + inner + '</a>';
    return '<a style="' + A + ';font:16px/22px SimSun,serif">' + inner + '</a>';
  }
  function bindBaiqu(root, page){
    var q = root.querySelector('.bd-qx'), go = root.querySelector('.bd-gox'); if(!q || !go) return;
    function run(){
      var v = (q.value || '').trim(); if(!v) return;
      var map = page && page.searchMap;
      if(map){ for(var k in map){ if(v.indexOf(k) >= 0){ QX.go(map[k]); return; } } }
      QX.baiduGo(v);
    }
    go.addEventListener('click', run);
    q.addEventListener('keydown', function(e){ if(e.key === 'Enter'){ e.preventDefault(); run(); } });
  }

  /* ---------- 百喥搜索页 ---------- */
  function baiduSearch(o){
    var tabs = ['新闻','网页','贴吧','知道','MP3','图片','视频'];
    var tabHtml = tabs.map(function(t){ return '<span style="margin-right:9px;color:' + (t === '网页' ? '#000;font-weight:bold' : '#0000cc') + ';cursor:pointer">' + t + '</span>'; }).join('');
    var rows = (o.items || []).map(function(it){
      return '<div style="margin-bottom:13px">' + linkFor(it) +
        '<div style="line-height:19px;color:#333;margin-top:1px">' + esc(it.d || '') + '</div>' +
        '<div style="line-height:18px;' + G + '">' + esc(it.u || '') + '　<span style="color:#666">' + esc(it.m || '') + ' <a style="' + A + '">百喥快照</a></span></div>' +
      '</div>';
    }).join('');
    var related = (o.related || []).map(function(r){
      if(r.go) return '<a href="#/p/' + encodeURIComponent(r.go) + '" style="' + A + '">' + esc(r.t) + '</a>';
      return '<a style="' + A + '">' + esc(r.t) + '</a>';
    }).join('　');
    var html = '<div style="' + S + 'background:#fff;min-height:660px">' +
      '<div style="padding:8px 10px 4px;display:flex;align-items:flex-end;gap:10px">' +
        '<img src="' + LOGO_B + '" style="width:118px;height:36px">' +
        '<div style="flex:1">' +
          '<div style="margin-bottom:3px">' + tabHtml + '</div>' +
          '<div><input class="bd-qx" value="' + esc(o.q || '') + '" style="width:250px;height:24px;border:2px solid #7f9db9;padding:1px 5px;font:12px SimSun,serif;outline:none"><button type="button" class="bd-gox" style="height:24px;padding:0 10px;margin-left:3px;border:1px solid #7f9db9;background:#eef4ff;color:#003399;cursor:pointer;font:12px SimSun,serif">百喥一下</button><span style="margin-left:8px;border:1px solid #7f9db9;padding:3px 8px;color:#333">结果中找</span></div>' +
        '</div>' +
      '</div>' +
      '<div style="padding:2px 10px 6px;color:#333">百喥一下，找到相关网页约' + esc(o.count || '1,270') + '篇，用时0.001秒</div>' +
      '<div style="padding:8px 10px 0;border-top:1px solid #eee">' + rows + '</div>' +
      (related ? '<div style="padding:6px 10px;border-top:1px dashed #ccc;color:#333"><b>相关搜索：</b>' + related + '</div>' : '') +
      '<div style="padding:14px 10px;text-align:center;color:#777">©2008 Baiqu <a style="' + A + '">使用百喥前必读</a></div>' +
    '</div>';
    return { html: html, init: function(r, p){ bindBaiqu(r, p); } };
  }

  /* ---------- 新浪文章页 ---------- */
  function sinaArticle(o){
    var paras = (o.paras || []).map(function(p){ return '<p style="margin:0 0 9px;text-indent:2em">' + p + '</p>'; }).join('');
    var comments = (o.comments || []).length ? '<div style="margin-top:12px;border-top:1px solid #ccc;padding-top:6px"><div style="color:#d40000;font-weight:bold;margin-bottom:4px">网友评论</div>' +
      o.comments.map(function(c){ return '<div style="line-height:21px;color:#333;margin-bottom:7px"><b>' + c.a + '</b>　<span style="color:#666">' + c.d + '</span><br>' + c.t + '</div>'; }).join('') + '</div>' : '';
    var related = (o.related || []).length ? '<div style="border-top:1px dashed #ccc;padding-top:6px;margin-top:8px;color:#333;line-height:20px"><b>相关链接：</b><br>' + o.related.map(function(x){ return x.go ? '<a href="#/p/' + encodeURIComponent(x.go) + '" style="' + A + '">' + esc(x.t) + '</a>' : '<a style="' + A + '">' + esc(x.t) + '</a>'; }).join('<br>') + '</div>' : '';
    var html = '<div style="' + S + 'background:#fff;min-height:660px">' +
      '<div style="padding:4px 10px;border-bottom:1px solid #ccc"><img src="' + LOGO_S + '" style="height:24px;vertical-align:middle"><span style="color:#333;margin-left:6px">新闻中心 &gt; 社会新闻 &gt; 正文</span></div>' +
      '<div style="padding:10px 16px">' +
        (o.preHtml || '') +
        '<div style="font:bold 19px/27px SimSun,serif;text-align:center">' + esc(o.title) + '</div>' +
        '<div style="text-align:center;color:#666;margin:6px 0 11px">' + esc(o.meta || '') + '</div>' +
        '<div style="line-height:22px;color:#000">' + paras + '</div>' +
        (o.afterHtml || '') + related + comments +
      '</div>' +
    '</div>';
    return { html: html };
  }

  /* ---------- 百喥快照包装 ---------- */
  function cachePage(o){
    var kws = (o.keywords || '').split(/\s+/).filter(Boolean).map(function(k){ return '<span style="background:#ffff00">' + esc(k) + '</span>'; }).join(' ');
    var head = '<div style="' + S + 'background:#fff">' +
      '<div style="padding:6px 10px;border-bottom:1px solid #ddd;color:#333;line-height:19px">' +
        '百喥快照的日期是 ' + esc(o.date || '') + ' 的网页。<br>' +
        '这是 ' + esc(o.url || '') + ' 在百喥的快照。<br>' +
        '百喥快照和原网页的作者无关，不对其内容负责。百喥快照谨为网络故障时之索引，不代表被搜索网站的即时页面。<br>' +
        (kws ? '您查询的关键词已标出：' + kws : '') +
      '</div>' +
    '</div>';
    return { html: head + (o.innerHtml || '') };
  }

  /* ---------- 论坛帖页 ---------- */
  function bbsThread(o){
    var posts = (o.posts || []).map(function(p, i){
      return '<div style="display:flex;border:1px solid #c7d5e8;margin-bottom:8px;background:#fff">' +
        '<div style="width:128px;flex:0 0 128px;background:#eef4fc;border-right:1px solid #c7d5e8;padding:8px 8px;font:12px/18px SimSun,serif">' +
          '<div style="color:#003399;font-weight:bold">' + esc(p.a) + '</div>' +
          '<div style="color:#666;margin-top:2px">' + esc(p.role || (i === 0 ? '楼主' : '注册会员')) + '</div>' +
          '<div style="color:#666">积分：' + (p.score || (i === 0 ? 128 : 36)) + '</div>' +
        '</div>' +
        '<div style="flex:1;min-width:0;padding:8px 10px">' +
          '<div style="color:#666;border-bottom:1px dashed #ddd;padding-bottom:4px;margin-bottom:6px">发表于 ' + esc(p.d) + '　' + (p.floor || '#' + (i + 1)) + '</div>' +
          '<div style="line-height:21px;color:#000">' + p.t + '</div>' +
        '</div>' +
      '</div>';
    }).join('');
    var html = '<div style="' + S + 'background:#fff;min-height:660px">' +
      '<div style="background:#1f5fa8;color:#fff;padding:7px 14px;font:bold 18px/24px SimHei,\'Microsoft YaHei\',sans-serif;letter-spacing:1px">' + esc(o.forum || '雾川论坛') + '</div>' +
      '<div style="background:#e6f0fb;border-bottom:1px solid #9db6d8;padding:5px 14px">' +
        '<a style="' + A + '">' + esc(o.forum || '雾川论坛') + '首页</a> &gt; ' + esc(o.crumb || '城市生活 &gt; 雾川杂谈') +
        '<span style="float:right"><a style="' + A + '">登录</a> | <a style="' + A + '">注册</a> | <a style="' + A + '">搜索</a></span>' +
      '</div>' +
      '<div style="padding:10px 14px 6px;border-bottom:1px solid #ddd">' +
        '<div style="font:bold 18px/26px SimSun,serif">' + esc(o.title) + '</div>' +
        '<div style="color:#666;margin-top:3px">' + esc(o.author) + '　发表于 ' + esc(o.date) + (o.views ? '　查看：' + o.views : '') + '</div>' +
      '</div>' +
      '<div style="padding:10px 14px">' + posts +
        '<div style="margin-top:10px;border:1px solid #c7d5e8;background:#f7faff;padding:8px">' +
          '<div style="margin-bottom:4px;color:#333">快速回复主题</div>' +
          '<textarea class="bbs-reply" style="width:100%;height:64px;border:1px solid #7f9db9;font:12px SimSun,serif;padding:4px;outline:none"></textarea>' +
          '<div style="text-align:right;margin-top:5px"><button type="button" class="bbs-submit" style="padding:2px 14px;border:1px solid #7f9db9;background:#eef4ff;color:#003399;cursor:pointer">发表回复</button></div>' +
        '</div>' +
      '</div>' +
    '</div>';
    return { html: html, init: function(r){ bindReplyGeneric(r, '.bbs-reply', '.bbs-submit', '雾溪过客'); } };
  }
  function bindReplyGeneric(r, boxSel, btnSel, name){
    var box = r.querySelector(boxSel), btn = r.querySelector(btnSel); if(!box || !btn) return;
    btn.addEventListener('click', function(){
      var t = (box.value || '').trim(); if(!t){ box.focus(); return; }
      var d = document.createElement('div');
      d.style.cssText = 'display:flex;border:1px solid #c7d5e8;margin-bottom:8px;background:#fff';
      d.innerHTML = '<div style="width:128px;flex:0 0 128px;background:#eef4fc;border-right:1px solid #c7d5e8;padding:8px;color:#003399;font-weight:bold">' + name + '</div><div style="flex:1;padding:8px 10px"><div style="color:#666;border-bottom:1px dashed #ddd;padding-bottom:4px;margin-bottom:6px">发表于 2008-11-22 15:20　#' + (Math.floor(Math.random()*20)+10) + '</div><div style="line-height:21px">' + esc(t).replace(/\n/g,'<br>') + '</div></div>';
      box.closest('div').parentNode.insertBefore(d, box.closest('div'));
      box.value = '';
    });
  }

  /* ---------- 贴吧列表 / 帖子 ---------- */
  function tiebaHeader(bar, count){
    return '<div style="padding:5px 10px;border-bottom:2px solid #2b5ca8;display:flex;align-items:flex-end;justify-content:space-between;background:#fff">' +
      '<div><span style="font:bold 24px/28px Arial"><span style="color:#d40000">Bai</span><span style="color:#0033cc">du</span></span><span style="font:bold 21px/28px SimSun;color:#0033cc;margin-left:2px">百喥</span><span style="font:bold 20px/28px SimSun;color:#0033cc;margin-left:12px">贴吧</span></div>' +
      '<div style="color:#333"><a style="' + A + '">百喥首页</a>　<a style="' + A + '">登录</a>　<a style="' + A + '">注册</a></div></div>' +
      '<div style="background:#eef4ff;border-bottom:1px solid #c7d8ef;padding:5px 10px;color:#333">' +
        '<span style="font:bold 15px/22px SimSun,serif;color:#0033cc">' + esc(bar || '雾溪吧') + '</span>' +
        (count ? '<span style="margin-left:14px">主题数：' + count[0] + '　帖子数：' + count[1] + '</span>' : '') +
      '</div>';
  }
  function tiebaList(o){
    var rows = (o.rows || []).map(function(r){
      var isObj = typeof r === 'object';
      var title = isObj ? (r.go ? '<a href="#/p/' + encodeURIComponent(r.go) + '" style="' + A + '">' + esc(r.t) + '</a>' : (r.href ? '<a data-href="' + esc(r.href) + '" style="' + A + '">' + esc(r.t) + '</a>' : '<a style="' + A + '">' + esc(r.t) + '</a>')) : '<a style="' + A + '">' + esc(r) + '</a>';
      var author = isObj ? (r.a || '221.10.77.*') : (r.author || o.author || '221.10.77.*');
      var reply = isObj ? (r.c || 0) : (r.length + 12);
      var click = isObj ? (r.v || 0) : 0;
      return '<tr><td style="width:38px;text-align:center;color:#666;border-bottom:1px solid #eee">' + reply + '</td><td style="padding:3px 4px;border-bottom:1px solid #eee">' + title + '</td><td style="width:96px;color:#333;border-bottom:1px solid #eee">' + esc(author) + '</td><td style="width:48px;text-align:center;color:#666;border-bottom:1px solid #eee">' + click + '</td></tr>';
    }).join('');
    var html = '<div style="' + S + 'background:#fff;min-height:660px">' + tiebaHeader(o.bar || '雾溪吧', o.count || ['312','4087']) +
      '<div style="padding:4px 10px;color:#333">吧主：' + esc(o.master || '雾溪人在外') + '　<a style="' + A + '">贴吧公告</a> | <a style="' + A + '">申请吧主</a> | <a style="' + A + '">贴吧投诉</a></div>' +
      '<table style="width:100%;border-collapse:collapse;font:12px SimSun,serif"><tr style="background:#f0f0f0;color:#333"><td style="width:38px;text-align:center">回复</td><td>标题</td><td style="width:96px">作者</td><td style="width:48px;text-align:center">点击</td></tr>' + rows + '</table>' +
      '<div style="padding:8px 10px;color:#333">首页　上一页　<a style="' + A + '">下一页</a>　末页</div>' +
    '</div>';
    return { html: html };
  }
  function tiebaPost(o){
    var floors = (o.floors || []).map(function(f, i){
      return '<div style="border-bottom:1px solid #e5e5e5;padding:7px 10px;display:flex;gap:10px">' +
        '<div style="width:112px;flex:0 0 112px;color:#0000cc;word-break:break-all">' + esc(f.a) + '</div>' +
        '<div style="flex:1;min-width:0"><div style="line-height:21px;color:#000">' + (f.t || '') + '</div>' +
        '<div style="text-align:right;color:#666;margin-top:3px">' + (f.n || (i + 1) + '楼') + '　' + esc(f.d || '') + '　<a style="' + A + '">回复</a></div></div>' +
      '</div>';
    }).join('');
    var html = '<div style="' + S + 'background:#fff;min-height:660px">' + tiebaHeader(o.bar || '雾溪吧', o.count || ['312','4087']) +
      '<div style="padding:8px 10px;border-bottom:1px solid #d5d5d5"><div style="font:bold 15px/22px SimSun,serif">' + esc(o.title) + '</div><div style="color:#666;margin-top:3px">' + esc(o.sub || '只看楼主　收藏　回复') + '</div></div>' +
      floors +
      '<div style="padding:8px 10px;background:#f7f7f7;border-top:1px solid #ddd"><div style="color:#333;margin-bottom:4px">发表回复</div><div class="tb-q" contenteditable="true" style="height:46px;background:#fff;border:1px solid #7f9db9;padding:3px 5px;overflow:auto;outline:none"></div><div style="text-align:right;margin-top:5px"><span class="tb-b" style="display:inline-block;padding:1px 12px;border:1px solid #7f9db9;background:#eef4ff;color:#003399;cursor:pointer">发表</span></div></div>' +
    '</div>';
    return { html: html, init: function(r){
      var box = r.querySelector('.tb-q'), btn = r.querySelector('.tb-b'); if(!box || !btn) return;
      btn.addEventListener('click', function(){
        var t = (box.innerText || '').trim(); if(!t){ box.focus(); return; }
        var d = document.createElement('div'); d.style.cssText = 'border-bottom:1px solid #e5e5e5;padding:7px 10px;display:flex;gap:10px';
        d.innerHTML = '<div style="width:112px;flex:0 0 112px;color:#0000cc">夜猫</div><div style="flex:1"><div style="line-height:21px">' + esc(t) + '</div><div style="text-align:right;color:#666;margin-top:3px">新回复　2008-11-22 15:30　<a style="' + A + '">回复</a></div></div>';
        box.closest('div').parentNode.insertBefore(d, box.closest('div')); box.innerText = '';
      });
    }};
  }

  /* ---------- 官方通报/公告通用 ---------- */
  function govNotice(o){
    var html = '<div style="' + S + 'background:#fff;min-height:660px">' +
      '<div style="background:linear-gradient(180deg,#174a93,#255fae);border-bottom:4px solid #c62020;padding:10px 16px;display:flex;align-items:center;gap:12px">' +
        '<span style="display:inline-block;width:32px;height:32px;border-radius:50%;background:#d21f1f;border:3px solid #ffd24a"></span>' +
        '<span><span style="display:block;font:bold 24px/28px SimHei,sans-serif;color:#fff;letter-spacing:2px">' + esc(o.org) + '</span><span style="display:block;font:8px/12px Arial;color:#cfe2ff">' + esc(o.en || '') + '</span></span>' +
      '</div>' +
      '<div style="background:#e3eefb;border-bottom:1px solid #9db6d8;padding:5px 16px;color:#003399">首页　警务公开　通知公告　协查通报　办事指南　警民互动</div>' +
      '<div style="padding:12px 20px 22px">' +
        '<div style="text-align:center;font:bold 19px/28px SimSun,serif;color:#c00000">' + esc(o.title) + '</div>' +
        '<div style="text-align:center;color:#666;margin:5px 0 12px">' + esc(o.meta || '') + '</div>' +
        '<div style="line-height:24px">' + (o.bodyHtml || '') + '</div>' +
      '</div>' +
    '</div>';
    return { html: html };
  }


  /* ---------- 论坛版块列表 / 搜索 ---------- */
  function bbsShell(crumb, bodyHtml){
    var navs = ['首页','搜索','会员','统计','帮助'].map(function(t){ return '<span style="display:inline-block;padding:0 12px;color:#fff;cursor:pointer">' + t + '</span>'; }).join('');
    return '<div style="' + S + 'background:#fff;min-height:660px">' +
      '<div style="background:#e8f0fa;border-bottom:1px solid #9bb5d6;padding:8px 14px 0">' +
        '<div style="display:flex;justify-content:space-between;align-items:flex-start">' +
          '<div><div style="font:bold 22px/28px SimSun,serif;color:#174a8b;letter-spacing:2px">雾川论坛</div><div style="color:#5a7396">雾川人自己的网上家园</div></div>' +
          '<div style="color:#333;padding-top:4px">游客：<a style="' + A + '">注册</a> | <a style="' + A + '">登录</a> | <a style="' + A + '">帮助</a></div>' +
        '</div>' +
        '<div style="background:#2b62a8;margin:6px -14px 0;height:24px;line-height:24px">' + navs + '</div>' +
      '</div>' +
      '<div style="padding:5px 14px;color:#333">' + crumb + '</div>' + bodyHtml +
    '</div>';
  }
  function bbsBoard(o){
    var rows = (o.rows || []).map(function(r, i){
      var title = r.go ? '<a href="#/p/' + encodeURIComponent(r.go) + '" style="' + A + '">' + esc(r.t) + '</a>' : '<a style="' + A + '">' + esc(r.t) + '</a>';
      return '<tr><td style="padding:6px 6px;border-bottom:1px solid #e2e8f0">' +
        (r.top ? '<span style="display:inline-block;background:#c8d4e6;width:14px;height:14px;vertical-align:middle;margin-right:6px"></span>' : '<span style="display:inline-block;background:#e8eef6;width:14px;height:14px;vertical-align:middle;margin-right:6px"></span>') +
        title + '</td>' +
        '<td style="width:96px;color:#333;border-bottom:1px solid #e2e8f0">' + esc(r.a || '') + '<div style="color:#999">' + esc(r.d || '') + '</div></td>' +
        '<td style="width:46px;text-align:center;color:#666;border-bottom:1px solid #e2e8f0">' + (r.c == null ? 0 : r.c) + '</td></tr>';
    }).join('');
    var body = '<div style="padding:0 14px 14px">' +
      '<div style="margin:6px 0 8px;color:#333">版内搜索：<input class="bbs-q" value="" style="width:310px;height:22px;border:1px solid #7f9db9;padding:1px 5px;font:13px SimSun,serif;outline:none;vertical-align:middle"><button type="button" class="bbs-go" style="height:26px;margin-left:4px;border:1px solid #8aa3c4;background:#eef4ff;color:#003399;cursor:pointer">搜索</button></div>' +
      '<div style="background:#dfeaf7;border:1px solid #c1d3e8;padding:4px 8px;color:#003399;font-weight:bold">主题</div>' +
      '<table style="width:100%;border-collapse:collapse;font:13px SimSun,serif">' + rows + '</table>' +
    '</div>';
    return { html: bbsShell('雾川论坛 &raquo; 城市生活 &raquo; ' + esc(o.board || '雾溪版'), body), init: function(r){
      var q = r.querySelector('.bbs-q'), b = r.querySelector('.bbs-go'); if(!q || !b) return;
      function run(){ var v = (q.value || '').trim(); if(!v) return; if(/雾/.test(v) && QX.byId['ep06_bbs_search']) QX.go('ep06_bbs_search'); else QX.showSearch(v); }
      b.addEventListener('click', run); q.addEventListener('keydown', function(e){ if(e.key === 'Enter'){ e.preventDefault(); run(); } });
    }};
  }
  function bbsSearch(o){
    var rows = (o.rows || []).map(function(r){
      var title = r.go ? '<a href="#/p/' + encodeURIComponent(r.go) + '" style="' + A + '">' + esc(r.t) + '</a>' : '<a style="' + A + '">' + esc(r.t) + '</a>';
      return '<tr><td style="padding:7px 6px;border-bottom:1px solid #e2e8f0">' + title + '</td>' +
        '<td style="width:86px;color:#333;border-bottom:1px solid #e2e8f0">' + esc(r.b || '') + '</td>' +
        '<td style="width:96px;color:#333;border-bottom:1px solid #e2e8f0">' + esc(r.a || '') + '<div style="color:#999">' + esc(r.d || '') + '</div></td></tr>';
    }).join('');
    var body = '<div style="padding:0 14px 14px">' +
      '<div style="margin:6px 0 8px;color:#333">关键字：<input class="bbs-q" value="' + esc(o.q || '') + '" style="width:120px;height:22px;border:1px solid #7f9db9;padding:1px 5px;font:13px SimSun,serif;outline:none;vertical-align:middle"><button type="button" class="bbs-go" style="height:26px;margin-left:4px;border:1px solid #8aa3c4;background:#eef4ff;color:#003399;cursor:pointer">搜索</button>' +
      '<span style="margin-left:12px">共搜索到 ' + (o.total == null ? 15 : o.total) + ' 个主题</span></div>' +
      '<table style="width:100%;border-collapse:collapse;font:13px SimSun,serif">' +
        '<tr style="background:#dfeaf7;color:#003399"><td style="padding:4px 6px;border:1px solid #c1d3e8">标题</td><td style="width:86px;border:1px solid #c1d3e8">版块</td><td style="width:96px;border:1px solid #c1d3e8">作者</td></tr>' +
        rows +
      '</table>' +
      '<div style="margin-top:10px;color:#333">' + (o.pager || '1　<a style="' + A + '">2</a>　<a style="' + A + '">3</a>　<a style="' + A + '">下一页</a>') + '</div>' +
    '</div>';
    return { html: bbsShell('雾川论坛 &raquo; 搜索', body), init: function(r){ var q = r.querySelector('.bbs-q'); if(q) q.addEventListener('keydown', function(e){ if(e.key === 'Enter') e.preventDefault(); }); }};
  }


  /* ---------- 百喥百科 ---------- */
  function baikePage(o){
    var links = ['百喥首页','百科首页','自然','文化','地理','历史','生活','帮助'].map(function(t){ return '<a style="' + A + '">' + t + '</a>'; }).join('　|　');
    var paras = (o.paras || []).map(function(p){ return '<p style="margin:0 0 10px;text-indent:2em">' + p + '</p>'; }).join('');
    var html = '<div style="' + S + 'background:#fff;min-height:660px;padding-bottom:20px">' +
      '<div style="display:flex;align-items:center;gap:10px;padding:6px 12px 4px">' +
        '<span style="font:bold 21px/28px Arial,SimSun"><span style="color:#d40000">Bai</span><span style="color:#1a4fbf">du</span></span>' +
        '<span style="font:bold 19px/28px SimSun,serif"><span style="color:#e00000">百喥</span><span style="color:#003399">百科</span></span>' +
        '<input class="bk-q" value="' + esc(o.q || '') + '" style="width:150px;height:20px;border:1px solid #7f9db9;padding:1px 5px;font:12px SimSun,serif;outline:none;margin-left:8px">' +
        '<button type="button" class="bk-go1" style="height:23px;border:1px solid #b5b5b5;background:#f2f2f2;font:12px SimSun,serif;cursor:pointer">进入词条</button>' +
        '<button type="button" class="bk-go2" style="height:23px;border:1px solid #b5b5b5;background:#f2f2f2;font:12px SimSun,serif;cursor:pointer">搜索词条</button>' +
      '</div>' +
      '<div style="margin:0 12px;background:#eef4fa;border-top:1px solid #c6d8ee;border-bottom:1px solid #c6d8ee;padding:4px 8px">' + links + '</div>' +
      '<div style="padding:10px 18px 0">' +
        '<div style="border-bottom:2px solid #7fa8d4;padding-bottom:3px"><span style="font:bold 20px/26px SimSun,serif">' + esc(o.title) + '</span><span style="margin-left:10px;font-size:12px"><a style="' + A + '">编辑词条</a></span></div>' +
        '<div style="padding:10px 0 0;line-height:21px;font-size:13px">' + (o.photoHtml || '') + paras + (o.extraHtml || '') + '</div>' +
        '<div style="text-align:center;color:#777;margin-top:22px">©2008 Baiqu <a style="' + A + '">使用百喥前必读</a></div>' +
      '</div>' +
    '</div>';
    return { html: html, init: function(r){
      var q = r.querySelector('.bk-q');
      function go(){
        var v = (q.value || '').trim(); if(!v) return;
        var map = o.entries || {};
        for(var k in map){ if(v.indexOf(k) >= 0) return QX.go(map[k]); }
        QX.showSearch(v);
      }
      r.querySelector('.bk-go1').addEventListener('click', go);
      r.querySelector('.bk-go2').addEventListener('click', go);
      q.addEventListener('keydown', function(e){ if(e.key === 'Enter'){ e.preventDefault(); go(); } });
    }};
  }

  QX.tpl = { baikePage: baikePage, bbsBoard: bbsBoard, bbsSearch: bbsSearch, baiduSearch: baiduSearch, sinaArticle: sinaArticle, cachePage: cachePage, bbsThread: bbsThread, tiebaList: tiebaList, tiebaPost: tiebaPost, govNotice: govNotice };
})();