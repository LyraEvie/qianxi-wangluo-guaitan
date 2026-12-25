(function(){
  var QX = window.QX = window.QX || {pages:[], byId:{}, byUrlOrder:[]};
  var S = "font:12px/18px 'SimSun','宋体',serif;color:#333;";
  var A = 'color:#b0446c;text-decoration:none;cursor:pointer;';
  var AVATAR = 'assets/img/qzone_avatar.jpg';

  function visitorRow(n, d){
    return '<div style="display:flex;justify-content:space-between;line-height:19px"><span style="color:#b0446c">' + n + '</span><span style="color:#999">' + d + '</span></div>';
  }
  function sidebarHtml(){
    return '<div style="width:176px;flex:0 0 176px">' +
      '<div style="background:#fff;border:1px solid #efc3d5;margin-bottom:10px">' +
        '<div style="background:#fbe3ed;border-bottom:1px solid #efc3d5;padding:3px 7px;color:#b0446c;font-weight:bold">个人档</div>' +
        '<div style="padding:8px 8px 10px;line-height:20px">' +
          '<div style="text-align:center;margin:2px 0 6px"><img src="' + AVATAR + '" style="width:64px;height:64px;border:1px solid #e9a9c0;display:inline-block"></div>' +
          '<div style="text-align:center;color:#b0446c;font-weight:bold">~小雨~</div>' +
          '<div style="text-align:center">女 20岁</div>' +
          '<div style="text-align:center">霁川 雾溪</div>' +
          '<div style="text-align:center">签名：我在</div>' +
        '</div>' +
      '</div>' +
      '<div style="background:#fff;border:1px solid #efc3d5;margin-bottom:10px">' +
        '<div style="background:#fbe3ed;border-bottom:1px solid #efc3d5;padding:3px 7px;color:#b0446c;font-weight:bold">最近访客</div>' +
        '<div style="padding:6px 8px">' +
          visitorRow('~ぅ阿凯','11-27') + visitorRow('无限丶','11-27') + visitorRow('丶林静','11-24') +
          visitorRow('ゞ夜猫°','11-21') + visitorRow('ミMia☆','11-17') + visitorRow('霞霞班长','11-15') +
        '</div>' +
      '</div>' +
      '<div style="background:#fff;border:1px solid #efc3d5">' +
        '<div style="background:#fbe3ed;border-bottom:1px solid #efc3d5;padding:3px 7px;color:#b0446c;font-weight:bold">背景音乐</div>' +
        '<div style="padding:6px 8px;line-height:21px">林俊杰 - 小酒窝<br><span id="qz-play" style="color:#b0446c;text-decoration:underline;cursor:pointer">播放</span></div>' +
      '</div>' +
    '</div>';
  }
  function qzoneShell(active, title, mainHtml){
    var tabs = [
      ['主页','ep23_qzone_home'],['日志','ep23_qzone_blog'],['相册','ep23_qzone_home'],
      ['心情','ep23_qzone_home'],['留言板','ep23_qzone_msg'],['个人档','ep23_qzone_home']
    ];
    var tabHtml = tabs.map(function(t){
      var on = t[0] === active;
      return '<a href="#/p/' + t[1] + '" style="display:inline-block;padding:6px 13px;margin-right:2px;color:#b0446c;text-decoration:none;cursor:pointer;' + (on ? 'background:#fbe3ed;border:1px solid #efc3d5;border-bottom-color:#fbe3ed;font-weight:bold' : '') + '">' + t[0] + '</a>';
    }).join('');
    var html = '<div style="' + S + 'background:#f7c9dc;min-height:660px;padding-bottom:26px">' +
      '<div style="height:86px;background:linear-gradient(180deg,#f8c4d9 0%,#f3a5c3 70%,#ef9bbd 100%);padding:8px 18px;box-sizing:border-box;position:relative">' +
        '<div style="font:bold 25px/34px SimHei,\'Microsoft YaHei\',sans-serif;color:#fff;text-shadow:1px 1px 2px #d56d96;letter-spacing:1px">~小雨的窝~</div>' +
        '<div style="color:#fff;font-size:11px;margin-top:4px;text-shadow:1px 1px 1px #d56d96">下雨天　草莓　粉色</div>' +
        '<div style="position:absolute;right:16px;top:10px;color:#fff;font-size:12px">~小雨~　<a style="color:#fff;text-decoration:underline;cursor:pointer">进入管理</a>　|　<a style="color:#fff;text-decoration:underline;cursor:pointer">退出</a></div>' +
      '</div>' +
      '<div style="background:#fff;border-top:1px solid #e9a7c0;border-bottom:1px solid #e9a7c0;padding:2px 14px">' + tabHtml + '</div>' +
      '<div style="padding:10px 14px 0;display:flex;gap:12px;align-items:flex-start">' +
        sidebarHtml() +
        '<div style="flex:1;min-width:0">' + mainHtml + '</div>' +
      '</div>' +
    '</div>';
    return { html: html, init: function(r){
      var p = r.querySelector('#qz-play'); if(p) p.addEventListener('click', function(){
        p.textContent = p.textContent === '播放' ? '暂停' : '播放';
      });
    }};
  }

  function moodCard(){
    var items = [
      ['2008-11-20 23:12','雾好大~ 某只猪说要来接我 哼 等着=.='],
      ['2008-11-13 22:40','降温了 冻成狗 明天要穿那件厚的'],
      ['2008-11-11 20:05','新买的围巾 嘿嘿 好看不^_^'],
      ['2008-11-08 21:31','某只猪又跑飞车去了 不理他 哼'],
      ['2008-11-02 19:48','实习课 小朋友们好可爱~~']
    ];
    return '<div style="background:#fff;border:1px solid #efc3d5">' +
      '<div style="background:#fbe3ed;border-bottom:1px solid #efc3d5;padding:4px 10px;color:#b0446c;font-weight:bold">心情</div>' +
      '<div style="padding:2px 12px 14px">' +
        items.map(function(it, i){
          return '<div style="padding:11px 2px 12px;' + (i ? 'border-top:1px dashed #efc3d5;' : '') + '">' +
            '<div style="display:flex;justify-content:space-between;color:#b897a6;font-size:11px;margin-bottom:3px"><span>' + it[0] + '</span><span><span style="color:#b0446c">评论</span>　<span style="color:#b0446c">删除</span></span></div>' +
            '<div style="font-size:14px;color:#333">' + it[1] + '</div>' +
          '</div>';
        }).join('') +
      '</div>' +
    '</div>';
  }

  var pages = [];
  var rHome = qzoneShell('心情', '~小雨的QQ空间', moodCard());
  pages.push({id:'ep23_qzone_home', ep:23, site:'QQ空间', title:'~小雨的QQ空间', url:'http://xiaoyuer.qzone.qq.com/', html:rHome.html, init:rHome.init});

  var blogMain = '<div style="background:#fff;border:1px solid #efc3d5;padding:10px 16px 18px">' +
    '<div style="padding-bottom:8px;border-bottom:1px dashed #efc3d5;display:flex;align-items:baseline;gap:12px">' +
      '<span style="font-size:15px;color:#b0446c">讲故事比赛一等奖！！！</span>' +
      '<span style="color:#b897a6;font-size:11px">2008-10-24 21:15</span>' +
    '</div>' +
    '<div style="line-height:26px;font-size:14px;color:#333;margin-top:10px">' +
      '今天讲故事比赛 讲的《小熊的雨伞》 拿了一等奖！！！<br>' +
      '学校网上也登了 嘿嘿　<a href="#/p/ep23_wxsz_news" style="color:#0000cc;text-decoration:underline">http://www.wxsz.edu.cn/news/2008/1024.htm</a>' +
    '</div>' +
    '<div style="margin-top:12px;border:1px solid #e4b8ca;overflow:hidden">' +
      '<div style="height:44px;background:linear-gradient(180deg,#d92b2b,#b81e1e);position:relative">' +
        '<div style="position:absolute;left:0;right:0;top:0;height:44px;background:radial-gradient(circle,#e85c5c 0%,transparent 70%)"></div>' +
      '</div>' +
      '<div style="background:linear-gradient(90deg,#8f7c50,#b7a16d 20%,#9c8a5b 40%,#b7a16d 60%,#8f7c50);padding:0 8px">' +
        '<img src="assets/img/wxsz_photo.jpg" style="display:block;width:100%;height:auto">' +
      '</div>' +
    '</div>' +
    '<div style="color:#b897a6;margin-top:6px;font-size:11px">（讲故事比赛合影）</div>' +
  '</div>';
  var rBlog = qzoneShell('日志', '~小雨的QQ空间 - 日志', blogMain);
  pages.push({id:'ep23_qzone_blog', ep:23, site:'QQ空间', title:'讲故事比赛一等奖！！！ - ~小雨的QQ空间', url:'http://xiaoyuer.qzone.qq.com/blog/1024', html:rBlog.html, init:rBlog.init});

  var msgs = [
    ['丶林静','2008-11-24 22:41','说好一辈子的','~小雨~ 回复：我记着呢'],
    ['丶林静','2008-11-21 23:05','我每天都来看一遍',''],
    ['丶林静','2008-11-18 21:17','你妈打电话到寝室了 你快回个话',''],
    ['芸芸众生丿','2008-11-16 12:20','小雨快回来 见习要分组了',''],
    ['霞霞班长','2008-11-15 19:02','苏雨你去哪了 辅导员说你家里人在找你 看到回个话',''],
    ['丶林静','2008-11-15 08:33','雨你在哪','']
  ];
  var msgMain = '<div style="background:#fff;border:1px solid #efc3d5">' +
    '<div style="background:#fbe3ed;border-bottom:1px solid #efc3d5;padding:4px 10px;color:#b0446c;font-weight:bold">留言板</div>' +
    '<div id="qz-msgs" style="padding:0 18px 8px">' +
      msgs.map(function(m){
        return '<div style="padding:12px 0 12px;border-bottom:1px dashed #efc3d5">' +
          '<div style="color:#b0446c;font-size:12px;display:flex;justify-content:space-between"><span>' + m[0] + '　<span style="color:#b897a6">' + m[1] + '</span></span><span style="color:#b0446c">回复</span></div>' +
          '<div style="font-size:14px;margin:5px 0 0">' + m[2] + '</div>' +
          (m[3] ? '<div style="margin:6px 0 0 26px;background:#fbeaf1;border:1px solid #f1cfdd;padding:4px 8px;color:#555">' + m[3] + '</div>' : '') +
        '</div>';
      }).join('') +
    '</div>' +
    '<div style="padding:8px 18px 14px;background:#fdf2f7">' +
      '<div style="color:#b0446c;margin-bottom:4px">我也要留言：</div>' +
      '<textarea id="qz-msg-text" style="width:100%;height:50px;border:1px solid #e4b8ca;padding:4px;font:12px SimSun,serif;outline:none"></textarea>' +
      '<div style="text-align:right;margin-top:4px"><button type="button" id="qz-msg-btn" style="padding:2px 14px;border:1px solid #e4b8ca;background:#fbe3ed;color:#b0446c;cursor:pointer">发表留言</button></div>' +
    '</div>' +
  '</div>';
  var rMsg = qzoneShell('留言板', '~小雨的QQ空间 - 留言板', msgMain);
  pages.push({id:'ep23_qzone_msg', ep:23, site:'QQ空间', title:'~小雨的QQ空间 - 留言板', url:'http://xiaoyuer.qzone.qq.com/msgboard', html:rMsg.html, init:function(r){
    if(rMsg.init) rMsg.init(r);
    var t = r.querySelector('#qz-msg-text'), b = r.querySelector('#qz-msg-btn'), box = r.querySelector('#qz-msgs');
    b.addEventListener('click', function(){
      var v = (t.value || '').trim(); if(!v){ t.focus(); return; }
      var d = document.createElement('div');
      d.style.cssText = 'padding:12px 0;border-bottom:1px dashed #efc3d5';
      d.innerHTML = '<div style="color:#b0446c;font-size:12px;display:flex;justify-content:space-between"><span>访客　<span style="color:#b897a6">2008-11-30 20:32</span></span><span style="color:#b0446c">回复</span></div><div style="font-size:14px;margin:5px 0 0"></div>';
      d.querySelector('div div').textContent = v;
      box.insertBefore(d, box.firstChild); t.value = '';
    });
  }});

  var newsHtml = '<div style="' + S + 'background:#fff;min-height:660px">' +
    '<div style="background:linear-gradient(180deg,#3b7a49,#2c6238);color:#fff;padding:8px 26px 6px">' +
      '<div style="font:bold 25px/32px SimSun,serif;letter-spacing:2px">雾溪师范专科学校</div>' +
      '<div style="font:11px/16px Georgia,serif;color:#cfe3d2;letter-spacing:1px">Wuxi Teachers College</div>' +
    '</div>' +
    '<div style="background:#fff;border-top:3px solid #f0c31a;border-bottom:1px solid #d8d8d8;padding:6px 26px;color:#245a31">' +
      ['学校首页','学校概况','新闻中心','教务在线','招生就业','学生工作','图书馆'].map(function(t){ return '<span style="margin-right:18px;font-weight:bold">' + t + '</span>'; }).join('') +
    '</div>' +
    '<div style="padding:18px 58px 26px;text-align:center">' +
      '<div style="font:bold 19px/28px SimSun,serif;color:#1b4d25">我校第三届幼儿故事大赛落幕</div>' +
      '<div style="color:#777;margin:6px 0 14px">发布时间：2008-10-24　来源：学前教育系　点击：312</div>' +
      '<div style="border-top:1px dashed #bbb;margin-bottom:18px"></div>' +
      '<img src="assets/img/wxsz_photo.jpg" style="width:452px;max-width:100%;border:1px solid #ccc">' +
      '<div style="color:#777;margin-top:8px">（图为获奖选手合影）</div>' +
      '<div style="text-align:left;max-width:620px;margin:16px auto 0;line-height:24px;font-size:13px;color:#333">' +
        '<p style="margin:0 0 8px;text-indent:2em">10月24日下午，我校第三届幼儿故事大赛在礼堂举行。来自学前教育系的选手们依次登台，讲述了自己准备的故事。</p>' +
        '<p style="margin:0 0 8px;text-indent:2em">经过评委现场打分，比赛评出一等奖、二等奖和三等奖若干名。学前教育系2007级学生苏雨讲述的《小熊的雨伞》获得一等奖。</p>' +
      '</div>' +
    '</div>' +
  '</div>';
  pages.push({id:'ep23_wxsz_news', ep:23, site:'雾溪师范专科学校', title:'我校第三届幼儿故事大赛落幕 - 雾溪师范专科学校', url:'http://www.wxsz.edu.cn/news/2008/1024.htm', html:newsHtml});

  QX.addPages(pages);
})();