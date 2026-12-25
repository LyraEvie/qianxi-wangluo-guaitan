(function(){
  var QX = window.QX = window.QX || {pages:[], byId:{}, byUrlOrder:[]};
  var S = "font:12px/18px 'SimSun','宋体',serif;color:#000;";
  var A = 'color:#0000cc;text-decoration:underline;cursor:pointer;';
  var G = 'color:#008000;';
  var LOGO = 'assets/img/logo-baiqu-2008.png';

  function baiduHeader(q){
    var tabs = ['新闻','网页','贴吧','知道','MP3','图片','视频'];
    var tabHtml = tabs.map(function(t){ return '<span style="margin-right:10px;color:' + (t === '网页' ? '#000;font-weight:bold' : '#0000cc') + ';text-decoration:' + (t === '网页' ? 'none' : 'underline') + ';cursor:pointer">' + t + '</span>'; }).join('');
    return '<div style="padding:8px 10px 4px;background:#fff">' +
      '<div style="display:flex;align-items:flex-end;gap:10px">' +
        '<img src="' + LOGO + '" style="width:118px;height:36px">' +
        '<div style="flex:1">' +
          '<div style="margin-bottom:3px">' + tabHtml + '</div>' +
          '<div style="display:flex;align-items:center;gap:0">' +
            '<input id="bd4-q" value="' + q + '" style="width:250px;height:24px;border:2px solid #7f9db9;padding:1px 5px;font:12px SimSun,serif;outline:none">' +
            '<button type="button" id="bd4-go" style="height:24px;padding:0 10px;margin-left:3px;border:1px solid #7f9db9;background:#eef4ff;color:#003399;cursor:pointer;font:12px SimSun,serif">百喥一下</button>' +
            '<span style="margin-left:8px;border:1px solid #7f9db9;padding:3px 8px;color:#333">结果中找</span>' +
          '</div>' +
        '</div>' +
      '</div>' +
    '</div>';
  }
  function bindBaiqu4(root){
    var q = root.querySelector('#bd4-q'), go = root.querySelector('#bd4-go'); if(!q || !go) return;
    function run(){
      var v = (q.value || '').trim(); if(!v) return;
      if(/魔界世界/.test(v)) return QX.go('ep01_baidu_1');
      if(/苏雨|回来的人|雾溪/.test(v)) return QX.go('ep04_baidu_search');
      if(/雾溪/.test(v) && /失踪/.test(v)) return QX.go('ep01_baidu_2');
      QX.showSearch(v);
    }
    go.addEventListener('click', run);
    q.addEventListener('keydown', function(e){ if(e.key === 'Enter'){ e.preventDefault(); run(); } });
  }

  function baiduHomeHtml(){
    return '<div style="' + S + 'background:#fff;min-height:660px">' +
      '<div style="padding:38px 0 0;text-align:center">' +
        '<img src="' + LOGO + '" style="width:270px;height:81px">' +
        '<div style="margin:14px auto 0;width:520px;display:flex;align-items:center;justify-content:center">' +
          '<div style="margin-right:10px;color:#000;font:bold 14px SimSun,serif;color:#003399">Bai du 百喥</div>' +
          '<input id="bd4-q" value="" style="width:330px;height:26px;border:2px solid #7f9db9;padding:1px 5px;font:13px SimSun,serif;outline:none">' +
          '<button type="button" id="bd4-go" style="height:26px;padding:0 12px;margin-left:4px;border:1px solid #7f9db9;background:#eef4ff;color:#003399;cursor:pointer;font:12px SimSun,serif">百喥一下</button>' +
        '</div>' +
        '<div style="margin:9px 0 0;color:#333">' +
          '<a style="' + A + '">新闻</a>　<a style="' + A + '">网页</a>　<a style="' + A + '">贴吧</a>　<a style="' + A + '">知道</a>　<a style="' + A + '">MP3</a>　<a style="' + A + '">图片</a>　<a style="' + A + '">视频</a>' +
        '</div>' +
        '<div style="margin:30px 0 0;color:#333"><a style="' + A + '">把百喥设为主页</a>　<span style="color:#ddd">|</span>　<a style="' + A + '">空间</a>　<a style="' + A + '">网址大全</a>　<a style="' + A + '">更多&gt;&gt;</a></div>' +
      '</div>' +
      '<div style="margin:140px 0 0;padding:8px 10px;border-top:1px solid #ddd;text-align:center;color:#777">' +
        '<a style="' + A + '">加入百喥推广</a> | <a style="' + A + '">搜索风云榜</a> | <a style="' + A + '">关于百喥</a> | <a style="' + A + '">About Baiqu</a><br>' +
        '©2008 Baiqu 使用百喥前必读　京ICP证030173号' +
      '</div>' +
    '</div>';
  }

  function baiduSearchHtml(){
    var results = [
      {t:'锲炔澈睛动汉', href:'http://www.wuxixunren.gov.cn/return.asp',
       d:'锲炔澈睛动汉 1988锟斤拷3锟斤拷14锟斤拷锟斤拷 锟斤拷锟斤拷 11锟斤拷14锟斤拷 锟斤拷 锟斤拷锟斤拷 锟斤拷 锟斤拷 11锟斤拷14锟斤拷 锟斤拷',
       u:'www.wuxixunren.gov.cn/return.asp　2K　2008-11-22', m:'百喥快照'},
      {t:'雾溪师范专科学校', href:'',
       d:'雾溪师范专科学校 学校概况 院系设置 招生就业 校园新闻 学前教育系2007级……',
       u:'www.wuxi-shifan.edu.cn　12K　2008-11-10', m:'百喥快照'},
      {t:'雾溪吧_百喥贴吧', href:'http://tieba.baidoo.com/f?kw=%CE%ED%CF%AA',
       d:'锟斤拷烫烫烫 屯屯屯 锟斤拷 锟斤拷 锟斤拷 锟斤拷【求助】雾溪最近到底怎么了 好几个人不见了……',
       u:'tieba.baidoo.com/f?kw=雾溪　2008-11-21', m:'百喥快照'},
      {t:'雾溪县人民政府门户网站', href:'http://www.wuxixunren.gov.cn/',
       d:'雾溪县人民政府门户网站 政务公开 县情概况 办事指南 招商引资 雾溪新闻 通知公告……',
       u:'www.wuxi-xian.gov.cn　14K　2008-11-19', m:'百喥快照'},
      {t:'雾川雾溪县近一月多人失踪 当地警方已介入调查_新闻中心_新浪网', href:'http://news.xinlang.com.cn/s/2008-11-21/091216620437.shtml',
       d:'记者昨日从雾川省雾溪县有关部门获悉，近一个月来，该县已陆续接到多起人员失踪报案……',
       u:'news.xinlang.com.cn　17K　2008-11-21', m:'百喥快照'}
    ];
    var rows = results.map(function(r){
      var title = r.href
        ? '<a data-href="' + r.href + '" style="' + A + ';font:16px/22px SimSun,serif">' + r.t + '</a>'
        : '<a style="' + A + ';font:16px/22px SimSun,serif">' + r.t + '</a>';
      return '<div style="margin-bottom:14px">' + title +
        '<div style="line-height:19px;color:#333;margin-top:2px">' + r.d + '</div>' +
        '<div style="line-height:18px;' + G + '">' + r.u + '　<a style="' + A + '">' + r.m + '</a></div></div>';
    }).join('');
    return '<div style="' + S + 'background:#fff;min-height:660px">' +
      baiduHeader('苏雨 雾溪') +
      '<div style="padding:2px 10px 6px;background:#fff;color:#333">百喥一下，找到相关网页约1,270篇，用时0.001秒</div>' +
      '<div style="padding:0 10px;border-top:1px solid #eee;padding-top:10px">' + rows + '</div>' +
      '<div style="padding:6px 10px;border-top:1px dashed #ccc;color:#333"><b>相关搜索：</b><a style="' + A + '">苏雨</a>　<a style="' + A + '">雾溪 失踪</a>　<a style="' + A + '">雾溪师范</a>　<a style="' + A + '">回来的人</a></div>' +
      '<div style="padding:16px 10px;text-align:center;color:#777">©2008 Baiqu <a style="' + A + '">使用百喥前必读</a></div>' +
    '</div>';
  }

  function returnHtml(){
    var rows = [
      ['陈志强','11月3日','已回来'],
      ['刘秀英','11月6日','已回来'],
      ['王浩','11月9日','已回来'],
      ['何春梅','11月11日','已回来'],
      ['苏雨','11月14日','已回来']
    ];
    var trs = rows.map(function(r){
      return '<tr><td style="border:1px solid #999;padding:2px 5px;width:100px">' + r[0] + '</td>' +
        '<td style="border:1px solid #999;padding:2px 5px;width:100px">' + r[1] + '</td>' +
        '<td style="border:1px solid #999;padding:2px 5px;width:90px">' + r[2] + '</td></tr>';
    }).join('');
    return '<div style="' + S + 'background:#fff;min-height:660px">' +
      '<div style="padding:10px 14px 0;width:520px;margin:0 auto">' +
        '<div style="text-align:center;font:16px/26px SimSun,serif;margin-bottom:8px">回来的人</div>' +
        '<table style="border-collapse:collapse;font:12px SimSun,serif;width:100%">' +
          '<tr><td style="border:1px solid #999;padding:3px 5px;background:#f3f3f3;font-weight:bold">姓名</td><td style="border:1px solid #999;padding:3px 5px;background:#f3f3f3;font-weight:bold">日期</td><td style="border:1px solid #999;padding:3px 5px;background:#f3f3f3"></td></tr>' +
          trs +
        '</table>' +
        '<div style="margin-top:18px">须知</div>' +
        '<div style="line-height:24px;margin-top:2px">' +
          '<div>1. 不要把这些告诉别人。</div>' +
          '<div>2. 不要去敲雾里的门。</div>' +
          '<div>3. 不要替回来的人找东西。</div>' +
          '<div>4. 不要用回来的人的名字进门。</div>' +
          '<div>5. 不要问他们在哪。</div>' +
          '<div>6. 违反了的，就留下来。</div>' +
        '</div>' +
        '<div style="margin-top:16px;border-top:1px solid #bbb;padding-top:8px;color:#333">最后更新：<span id="ret-date">2008年11月22日</span>　<span id="ret-refresh" style="color:#0000cc;text-decoration:underline;cursor:pointer;margin-left:18px">刷新名单</span></div>' +
        '<div id="ret-new" style="margin-top:6px"></div>' +
      '</div>' +
    '</div>';
  }

  function qqDoneHtml(){
    var steps = ['1.填写帐号','2.验证密保','3.设置新密码','4.完成'];
    var stepBar = steps.map(function(s, i){
      return (i ? ' &gt; ' : '') + '<span style="color:' + (i === 3 ? '#ff6600' : '#999') + ';font-weight:' + (i === 3 ? 'bold' : 'normal') + '">' + s + '</span>';
    }).join('');
    return '<div style="' + S + 'background:#fff;min-height:660px">' +
      '<div style="height:42px;background:linear-gradient(180deg,#2c8ce0 0%,#54b1f1 100%);border-bottom:2px solid #1b6fc0;display:flex;align-items:center;justify-content:space-between;padding:0 14px;color:#fff">' +
        '<span style="font:bold 20px/28px \'Microsoft YaHei\',SimHei,SimSun,sans-serif;letter-spacing:1px">QQ安全中心</span>' +
        '<span style="font:12px/18px Tahoma;color:#dff4ff">aq.qq.com</span>' +
      '</div>' +
      '<div style="padding:6px 14px 0"><span style="display:inline-block;padding:4px 14px;margin-right:1px;border:1px solid #9cb8d8;border-bottom:0;background:#eef4ff;color:#333;font-weight:bold">首页</span><span style="display:inline-block;padding:4px 14px;margin-right:1px;border:1px solid #9cb8d8;border-bottom:0;background:#eef4ff;color:#333;font-weight:bold">找回密码</span><span style="display:inline-block;padding:4px 14px;margin-right:1px;border:1px solid #9cb8d8;border-bottom:0;background:#eef4ff;color:#333;font-weight:bold">密码保护</span><span style="display:inline-block;padding:4px 14px;margin-right:1px;border:1px solid #9cb8d8;border-bottom:0;background:#eef4ff;color:#333;font-weight:bold">帐号申诉</span></div>' +
      '<div style="padding:8px 18px 0;color:#333">' + stepBar + '</div>' +
      '<div style="margin:8px 18px 0;border:1px solid #ccc;padding:22px 22px 30px;min-height:300px">' +
        '<div style="font:bold 14px/26px SimSun,serif;color:#003399;margin-bottom:8px">密码修改成功</div>' +
        '<div style="line-height:22px">QQ账号小雨的密码已经修改，请牢记您的新密码。</div>' +
        '<div style="margin-top:14px"><button type="button" id="qq-login-btn" style="width:78px;height:26px;border:1px solid #6f9bd1;background:#e8f2ff;color:#003399;cursor:pointer">立即登录</button></div>' +
      '</div>' +
      '<div style="margin:22px 18px 0;padding-top:8px;border-top:1px solid #ddd;text-align:center;color:#777">Copyright © 1998 - 2008 Tencent. All Rights Reserved</div>' +
    '</div>';
  }

  QX.addPages([
    {id:'ep04_baidu_home', ep:4, site:'百喥', title:'百喥一下，你就知道', url:'http://www.baidoo.com/', aliases:['http://www.baidoo.com/'], html:baiduHomeHtml(), init:bindBaiqu4},
    {id:'ep04_baidu_search', ep:4, site:'百喥', title:'苏雨 雾溪_百喥搜索', url:'http://www.baidoo.com/s?wd=%CB%D5%D3%EA+%CE%ED%CF%AA', html:baiduSearchHtml(), init:bindBaiqu4},
    {id:'ep04_return', ep:4, site:'回来的人', title:'回来的人', url:'http://www.wuxixunren.gov.cn/return.asp', html:returnHtml(), init:function(r){
      var btn = r.querySelector('#ret-refresh'), box = r.querySelector('#ret-new'), date = r.querySelector('#ret-date'); if(!btn) return;
      btn.addEventListener('click', function(){
        if(box.getAttribute('data-done')) return;
        box.setAttribute('data-done','1');
        box.innerHTML = '<table style="border-collapse:collapse;font:12px SimSun,serif;width:100%"><tr><td style="border:1px solid #999;padding:2px 5px;width:100px">林晓东</td><td style="border:1px solid #999;padding:2px 5px;width:100px">11月21日</td><td style="border:1px solid #999;padding:2px 5px;width:90px;color:#c00000">正在回来</td></tr></table>';
        if(date) date.textContent = '2008年11月22日';
      });
    }},
    {id:'ep04_qq_done', ep:4, site:'QQ安全中心', title:'QQ安全中心-找回密码-密码修改成功', url:'http://aq.qq.com/cgi-bin/resetpwd?step=4', html:qqDoneHtml(), init:function(r){
      var b = r.querySelector('#qq-login-btn'); if(b) b.addEventListener('click', function(){ QX.show404('http://aq.qq.com/'); });
    }}
  ]);
})();