(function(){
  var QX = window.QX = window.QX || {pages:[], byId:{}, byUrlOrder:[]};
  var P = QX.tpl;
  var S = "font:12px/18px 'SimSun','宋体',serif;color:#222;";
  var A = 'color:#0000cc;text-decoration:underline;cursor:pointer;';
  var pages = [];

  function skysoft(o){
    var ranking = o.ranking || [];
    var rankHtml = ranking.map(function(r, i){ return '<div style="line-height:23px"><span style="color:#c00000;margin-right:4px">' + (i + 1) + '.</span><a style="' + A + '">' + r + '</a></div>'; }).join('');
    var dl = function(n){ return '<a style="' + A + ';margin-right:16px">' + n + '</a>'; };
    var html = '<div style="' + S + 'background:#fff;min-height:660px">' +
      '<div style="background:linear-gradient(180deg,#eef6ff,#d5e8fb);border-bottom:2px solid #6ba3dc;padding:8px 14px 5px">' +
        '<div style="display:flex;justify-content:space-between;align-items:flex-end">' +
          '<div><span style="font:bold 24px/30px SimHei,\'Microsoft YaHei\',sans-serif;color:#14569a;letter-spacing:1px">天穹软件站</span><span style="margin-left:10px;color:#777">www.skysoft-dl.com</span></div>' +
          '<div style="color:#14569a">' + ['首页','软件分类','排行榜','最近更新','装机必备','游戏下载','汉化补丁'].map(function(t){ return '<span style="margin-left:12px;font-weight:bold">' + t + '</span>'; }).join('') + '</div>' +
        '</div>' +
      '</div>' +
      '<div style="background:#ffe9c8;border-bottom:1px solid #e3b67b;padding:4px 14px;color:#a14a00">游戏下载 / 热血传奇1.76复古今日新开　<a style="color:#b00000;text-decoration:underline;cursor:pointer">点击进入</a></div>' +
      '<div style="display:flex;gap:16px;padding:10px 14px;align-items:flex-start">' +
        '<div style="flex:1;min-width:0">' +
          '<div style="color:#555;margin-bottom:6px">首页 &gt; ' + (o.cat || '聊天工具') + ' &gt; ' + o.title + '</div>' +
          '<div style="font:bold 18px/26px SimSun,serif;color:#003399;border-bottom:1px dashed #b9cfe6;padding-bottom:6px">' + o.title + '</div>' +
          '<div style="margin:8px 0 10px">' + (o.metaHtml || '') + '</div>' +
          '<div style="background:#eef5fc;border:1px solid #b9cfe6;padding:4px 10px;font-weight:bold;color:#14569a">软件介绍</div>' +
          '<div style="border:1px solid #b9cfe6;border-top:0;padding:10px 12px;line-height:22px">' + o.intro + '</div>' +
          '<div style="background:#eef5fc;border:1px solid #b9cfe6;border-top:0;padding:4px 10px;font-weight:bold;color:#14569a;margin-top:10px">下载地址</div>' +
          '<div style="border:1px solid #b9cfe6;border-top:0;padding:10px 12px">' + dl('淞浦电信下载') + dl('淞浦网通下载') + dl('穗州电信下载') + dl('泾渭电信下载') +
            '<div style="margin-top:8px"><a style="display:inline-block;background:linear-gradient(180deg,#ffb64a,#ff8a00);color:#fff;font-weight:bold;padding:5px 18px;text-decoration:none;border:1px solid #e07a00;cursor:pointer">高速下载（推荐）</a></div>' +
          '</div>' +
        '</div>' +
        '<div style="width:190px;flex:0 0 190px">' +
          '<div style="background:#eef5fc;border:1px solid #b9cfe6;padding:3px 8px;font-weight:bold;color:#14569a">本类下载排行</div>' +
          '<div style="border:1px solid #b9cfe6;border-top:0;padding:8px 8px">' + rankHtml + '</div>' +
        '</div>' +
      '</div>' +
    '</div>';
    return { html: html };
  }
  var meta = function(rows){
    return '<table style="border-collapse:collapse;font:12px SimSun,serif">' + rows.map(function(r){
      return '<tr><td style="color:#555;padding:2px 10px 2px 0">' + r[0] + '：</td><td style="padding:2px 0">' + r[1] + '</td></tr>';
    }).join('') + '</table>';
  };

  /* 第 8 集：百喥搜“珊瑚虫” */
  var r = P.baiduSearch({
    q:'珊瑚虫', count:'248,000',
    items:[
      {t:'珊瑚虫版QQ2008下载_天穹软件站', go:'ep08_skysoft_qq',
       d:'在腾讯QQ2008的基础上，显示好友IP地址及地理位置。安装前请先退出QQ。安装完重新登录即可。',
       u:'www.skysoft-dl.com/soft/12077.htm　2008-11-20', m:'百喥快照'},
      {t:'珊瑚虫QQ_百喥百科',
       d:'珊瑚虫QQ是在腾讯QQ基础上修改的第三方版本，可以显示好友IP地址及所在地区……',
       u:'baike.baidoo.com/view/7718.htm　12K　2008-10-11', m:'百喥快照'},
      {t:'腾讯QQ2008正式版下载_天穹软件站',
       d:'腾讯QQ2008正式版，国产软件/聊天工具，运行环境：Win2003/WinXP/Win2000……',
       u:'www.skysoft-dl.com/soft/12078.htm　2008-11-18', m:'百喥快照'},
      {t:'珊瑚虫工作室_百喥百科',
       d:'珊瑚虫工作室是珊瑚虫QQ的作者团队……',
       u:'baike.baidoo.com/view/90211.htm　8K　2008-09-02', m:'百喥快照'}
    ],
    related:[{t:'珊瑚虫版QQ2008',go:'ep08_skysoft_qq'},{t:'天穹软件站',go:'ep08_skysoft_qq'},{t:'QQ2008正式版',go:'ep08_skysoft_qq'}]
  });
  pages.push({id:'ep08_baidu_coral', ep:8, site:'百喥', title:'珊瑚虫_百喥搜索', url:'http://www.baidoo.com/s?wd=%C9%BA%BA%FA%B3%E6', html:r.html, init:r.init});

  /* 第 8 集：天穹软件站 珊瑚虫版QQ2008 */
  var s1 = skysoft({
    cat:'聊天工具', title:'珊瑚虫版QQ2008下载',
    metaHtml: meta([
      ['软件类别','国产软件 / 聊天工具'],['运行环境','Win2003 / WinXP / Win2000'],['软件大小','18.6 MB'],
      ['软件等级','<span style="color:#ff9900">★★★★☆</span>'],['更新时间','2008-11-20'],['下载次数','12680 次']
    ]),
    intro:'在腾讯QQ2008的基础上，显示好友IP地址及地理位置。安装前请先退出QQ。安装完重新登录即可。',
    ranking:['珊瑚虫版QQ2008','腾讯QQ2008正式版','飞信2008','阿里旺旺2008','MSN Messenger 6.00 2007 SP2']
  });
  pages.push({id:'ep08_skysoft_qq', ep:8, site:'天穹软件站', title:'珊瑚虫版QQ2008下载_天穹软件站', url:'http://www.skysoft-dl.com/soft/12077.htm', html:s1.html});

  /* 第 9 集：Goolge 搜索 */
  var goolgeHtml = '<div style="' + S + 'background:#fff;min-height:660px">' +
    '<div style="padding:10px 12px 6px;display:flex;align-items:flex-end;gap:18px;border-bottom:1px solid #c9d7ec">' +
      '<div style="font:bold 34px/38px Arial;letter-spacing:-1px"><span style="color:#4285f4">G</span><span style="color:#ea4335">o</span><span style="color:#fbbc05">o</span><span style="color:#4285f4">g</span><span style="color:#34a853">l</span><span style="color:#ea4335">e</span></div>' +
      '<div style="flex:1">' +
        '<div style="margin-bottom:3px;font:13px/18px SimSun,serif"><b>网页</b>　<a style="' + A + '">图片</a>　<a style="' + A + '">资讯</a>　<a style="' + A + '">地图</a>　<a style="' + A + '">更多</a></div>' +
        '<div><input class="gg-q" value="frog rules dont answer name" style="width:330px;height:24px;border:1px solid #7f9db9;padding:1px 5px;font:13px Arial,SimSun,serif;outline:none"><button type="button" class="gg-go" style="height:24px;margin-left:4px;border:1px solid #b5b5b5;background:#f2f2f2;cursor:pointer;font:12px SimSun,serif">Goolge 搜索</button></div>' +
      '</div>' +
    '</div>' +
    '<div style="background:#eef3fb;border-bottom:1px solid #c9d7ec;padding:4px 12px;color:#333">网页</div>' +
    '<div style="padding:10px 14px">' +
      '<div style="margin-bottom:10px"><a style="' + A + ';font:15px/22px SimSun,serif">frog rules dont answer name 的图片搜索结果</a>' +
        '<div style="margin-top:5px"><img src="assets/img/goolge_frogs.jpg" style="width:499px;height:160px;display:block"></div></div>' +
      '<div style="margin-bottom:12px"><a style="' + A + ';font:15px/22px Arial,SimSun">Pet Frog Care Rules - How to keep your frog happy</a>' +
        '<div style="color:#333;line-height:19px">Your frog will not ... Learn how to keep your pet frog healthy and happy with these simple rules.</div>' +
        '<div style="color:#008000">www.petfrogcare.com/rules.html　<a style="' + A + '">网页快照</a></div></div>' +
      '<div style="margin-bottom:12px"><a style="' + A + ';font:15px/22px Arial,SimSun">Fog Days in Millers Hollow - 米勒斯山谷的雾天</a>' +
        '<div style="color:#333;line-height:19px">A small village is covered by fog. The villagers have rules about what to do when the fog comes...</div>' +
        '<div style="color:#008000">www.fogdays-game.com/millers-hollow　<a style="' + A + '">网页快照</a></div></div>' +
      '<div style="margin-bottom:12px"><a href="#/p/ep09_unexplained" style="' + A + ';font:15px/22px Arial,SimSun">UnexplainedBoard - 主题：雾在山上</a>' +
        '<div style="color:#333;line-height:19px">还有别人听说过这些雾规则吗？我的叔叔发誓靠他们大声笑。还有外星人用雾着陆……</div>' +
        '<div style="color:#008000">www.unexplainedboard.com/forum/thread-8812.html　<a style="' + A + '">网页快照</a></div></div>' +
      '<div style="margin-bottom:12px"><a href="#/p/ep09_matome" style="' + A + ';font:15px/22px SimSun,serif">神秘汇总速报 - 【可怕的话】雾的夜被叫名字的话</a>' +
        '<div style="color:#333;line-height:19px">1：无名先生 零的晚上被名字叫唤也不要做回答。2：无名先生 敲门一直敲的东西不可以打开。</div>' +
        '<div style="color:#008000">occult-matome.blog.jp/archives/512.html　<a style="' + A + '">网页快照</a></div></div>' +
      '<div style="margin-top:16px;color:#333">1　<a style="' + A + '">2</a>　<a style="' + A + '">3</a>　<a style="' + A + '">下一页</a></div>' +
    '</div>' +
  '</div>';
  pages.push({id:'ep09_goolge', ep:9, site:'Goolge', title:'frog rules dont answer name - Goolge 搜索', url:'http://www.goolge.cn/search?hl=zh-CN&q=frog+rules+dont+answer+name', html:goolgeHtml, init:function(r){
    var q = r.querySelector('.gg-q'), b = r.querySelector('.gg-go');
    b.addEventListener('click', function(){ var v = (q.value || '').trim(); if(v) QX.showSearch(v); });
    q.addEventListener('keydown', function(e){ if(e.key === 'Enter'){ e.preventDefault(); b.click(); } });
  }});

  /* 第 9 集：天穹软件站 金杉快译2008 */
  var s2 = skysoft({
    cat:'翻译软件', title:'金杉快译2008（个人免费版）下载',
    metaHtml: meta([
      ['软件类别','国产软件 / 翻译软件'],['运行环境','Win2003 / WinXP / Win2000'],['软件大小','32.4 MB'],
      ['软件等级','<span style="color:#ff9900">★★★★☆</span>'],['更新时间','2008-11-16'],['下载次数','8940 次']
    ]),
    intro:'金杉快译2008个人版，英、日、中三语互译。支持网页全文翻译，装好以后IE工具栏会出现“全文翻译”按钮。',
    ranking:['金杉快译2008','金山词霸2008','灵格斯词霸','谷歌金山词霸','有道桌面词典']
  });
  pages.push({id:'ep09_skysoft_kanji', ep:9, site:'天穹软件站', title:'金杉快译2008（个人免费版）下载_天穹软件站', url:'http://www.skysoft-dl.com/soft/18833.htm', html:s2.html});

  /* 第 9 集：UnexplainedBoard 帖 */
  var posts = [
    ['fogwatcher_88','还有别人听说过这些雾规则吗？我的叔叔发誓靠他们大声笑。还有外星人用雾着陆'],
    ['anon_1812','我的朋友的朋友死在雾里，真实故事'],
    ['old_tom','我的爷爷有一次在雾中回答了他的名字，在58年。房子里的灯熄灭了一个小时。他活到了91'],
    ['skeptic_22','这个没有一个是真的']
  ];
  var ubHtml = '<div style="font:13px/20px Verdana,SimSun,serif;background:#fff;min-height:660px">' +
    '<div style="background:#1d3456;color:#fff;padding:8px 14px;font:bold 20px/26px Verdana,sans-serif;letter-spacing:1px">UnexplainedBoard</div>' +
    '<div style="padding:8px 14px;color:#333">主题：雾在山上</div>' +
    '<div style="margin:0 10px;border:1px solid #b9c6da">' +
      posts.map(function(p, i){
        return '<div style="display:flex;border-bottom:1px solid #d8e0ec;' + (i % 2 ? 'background:#f5f7fc;' : '') + '">' +
          '<div style="width:122px;flex:0 0 122px;padding:8px 10px;color:#1d3456;border-right:1px solid #d8e0ec;word-break:break-all">' + p[0] + '</div>' +
          '<div style="flex:1;padding:8px 12px;color:#111">' + p[1] + '</div>' +
        '</div>';
      }).join('') +
    '</div>' +
    '<div style="padding:12px 14px;color:#666">UnexplainedBoard &copy; 2008</div>' +
  '</div>';
  pages.push({id:'ep09_unexplained', ep:9, site:'UnexplainedBoard', title:'雾在山上 - UnexplainedBoard', url:'http://www.unexplainedboard.com/forum/thread-8812.html', html:ubHtml});

  /* 第 9 集：神秘汇总速报 */
  var matomeHtml = '<div style="font:13px/22px \'SimSun\',serif;background:#dfd3bf;min-height:660px;padding-bottom:20px">' +
    '<div style="background:#3a2a1e;color:#e2c47a;padding:10px 18px;font:22px/28px SimSun,serif;letter-spacing:2px">神秘汇总速报</div>' +
    '<div style="margin:14px 18px 0;background:#fff;border:1px solid #c8b89f;padding:14px 20px 26px">' +
      '<div style="font:bold 16px/24px SimSun,serif;margin-bottom:10px">【可怕的话】雾的夜被叫名字的话</div>' +
      '<div style="line-height:28px">' +
        '<div>1：<a style="color:#008000;text-decoration:underline;cursor:pointer">无名先生</a>　零的晚上被名字叫唤也不要做回答。</div>' +
        '<div>2：<a style="color:#008000;text-decoration:underline;cursor:pointer">无名先生</a>　敲门一直敲的东西不可以打开。</div>' +
      '</div>' +
      '<div style="margin-top:12px">引用元：2ch 神秘板</div>' +
    '</div>' +
  '</div>';
  pages.push({id:'ep09_matome', ep:9, site:'神秘汇总速报', title:'【可怕的话】雾的夜被叫名字的话 - 神秘汇总速报', url:'http://occult-matome.blog.jp/archives/512.html', html:matomeHtml});

  QX.addPages(pages);
})();