(function(){
  var QX = window.QX = window.QX || {pages:[], byId:{}, byUrlOrder:[]};
  var S = "font:12px/18px 'SimSun','宋体',serif;color:#000;";
  var A = 'color:#0000cc;text-decoration:underline;cursor:pointer;';

  function tiebaLogo(){
    return '<span style="font:bold 24px/28px Arial,sans-serif"><span style="color:#d40000">Bai</span><span style="color:#0033cc">du</span></span>' +
      '<span style="font:bold 21px/28px SimSun,serif;color:#0033cc;margin-left:2px">百喥</span>' +
      '<span style="font:bold 20px/28px SimSun,serif;color:#0033cc;margin-left:12px">贴吧</span>';
  }
  function tiebaTop(bar, stats){
    var extra = bar ? '<div style="color:#333;margin-top:5px;font-weight:bold">' + bar + '</div>' : '';
    return '<div style="background:#fff;border-bottom:2px solid #2b5ca8;padding:4px 10px;display:flex;align-items:flex-end;justify-content:space-between">' +
      '<div>' + tiebaLogo() + '</div>' +
      '<div style="color:#333;padding-bottom:4px"><a style="' + A + '">百喥首页</a>　<a style="' + A + '">登录</a>　<a style="' + A + '">注册</a></div>' +
    '</div>' +
    '<div style="background:#eef4ff;border-bottom:1px solid #c7d8ef;padding:5px 10px;color:#333">' +
      '<span style="font:bold 15px/22px SimSun,serif;color:#0033cc">' + (stats && stats.bar ? stats.bar : '贴吧') + '</span>' +
      (stats && stats.count ? '<span style="color:#333;margin-left:14px">主题数：' + stats.count[0] + '　帖子数：' + stats.count[1] + '</span>' : '') +
    '</div>' + extra;
  }
  function floor(a, d, t, n){
    return '<div style="border-bottom:1px solid #e5e5e5;padding:7px 10px;display:flex;gap:10px">' +
      '<div style="width:112px;flex:0 0 112px;color:#0000cc;word-break:break-all">' + a + '</div>' +
      '<div style="flex:1;min-width:0">' +
        '<div style="line-height:21px;color:#000">' + t + '</div>' +
        '<div style="text-align:right;color:#666;margin-top:3px">' + n + '楼　' + d + '　<a style="' + A + '">回复</a></div>' +
      '</div>' +
    '</div>';
  }
  function replyBox(id){
    return '<div style="padding:8px 10px;background:#f7f7f7;border-top:1px solid #ddd">' +
      '<div style="color:#333;margin-bottom:4px">发表回复</div>' +
      '<div id="' + id + '" style="height:46px;background:#fff;border:1px solid #7f9db9;padding:3px 5px;overflow:auto;outline:none;line-height:20px"></div>' +
      '<div style="text-align:right;margin-top:5px"><span id="' + id + '-btn" style="display:inline-block;padding:1px 12px;border:1px solid #7f9db9;background:#eef4ff;color:#003399;cursor:pointer">发表</span></div>' +
    '</div>';
  }
  function bindReply(root, boxId, name, floorStart){
    var box = root.querySelector('#' + boxId), btn = root.querySelector('#' + boxId + '-btn');
    if(!box || !btn) return;
    box.setAttribute('contenteditable', 'true');
    btn.addEventListener('click', function(){
      var t = (box.innerText || '').trim(); if(!t){ box.focus(); return; }
      var wrap = document.createElement('div');
      wrap.style.cssText = 'border-bottom:1px solid #e5e5e5;padding:7px 10px;display:flex;gap:10px';
      wrap.innerHTML = '<div style="width:112px;flex:0 0 112px;color:#0000cc">' + name + '</div><div style="flex:1;min-width:0"><div style="line-height:21px;color:#000">' +
        t.replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;') + '</div><div style="text-align:right;color:#666;margin-top:3px">' + (floorStart++) + '楼　2008-11-05 21:07　<a style="' + A + '">回复</a></div></div>';
      box.closest('div').parentNode.insertBefore(wrap, box.closest('div'));
      box.innerText = ''; box.focus();
    });
  }

  /* ---------- 雾溪吧首页列表（第2集 t=332） ---------- */
  function wuxiListHtml(){
    var rows = [
      ['【吧规】雾溪吧吧规请大家遵守[置顶]', '雾溪人在外', 203, 467, '', ''],
      ['【精品】雾溪老照片 你还记得这些地方吗[精品]', '老城关', 64, 467, '', ''],
      ['雾溪二中的进来报个到', '二中小胖', 28, 64, '', ''],
      ['锟斤拷烫烫烫 屯屯屯屯屯', '221.10.77.*', 0, 0, 'http://tieba.baidoo.com/f?kz=518047213', ''],
      ['城关哪家米粉最好吃 在线等', '吃货', 19, 57, '', ''],
      ['今年的雾怎么这么大 白天都要开灯', '蓝色雨', 11, 28, '', ''],
      ['【求助】雾溪最近到底怎么了 好几个人不见了', '雾溪小妖精', 57, 1204, 'http://tieba.baidoo.com/f?kz=518047213', ''],
      ['有没有雾溪师专的老乡 进来认识一下', '师专小白', 0, 19, '', ''],
      ['烫烫烫 屯屯屯 锟斤拷锟斤拷', '221.10.77.*', 0, 0, '', ''],
      ['求购二手摩托125 价格好说', '58.42.242.*', 9, 24, '', ''],
      ['寻人 我表哥陈志强11月3号失踪 有见过的请联系', '阿Q的春天', 6, 88, 'http://tieba.baidoo.com/f?kz=512770318', ''],
      ['梁川到雾溪的班车停了吗', '在外打工', 0, 6, '', ''],
      ['□□□□□□，鎢賊灤', '221.10.77.*', 0, 0, '', ''],
      ['【水】雾溪吧的人都去哪了 出来冒个泡', '雾溪人在外', 88, 312, '', ''],
      ['我在雾里', '221.10.77.*', 0, 57, 'http://tieba.baidoo.com/f?kz=518311190', ''],
      ['都回来了', '221.10.77.*', 0, 24, 'http://tieba.baidoo.com/f?kz=518311377', ''],
      ['你们看见我了吗', '221.10.77.*', 0, 11, '', '']
    ];
    var trs = rows.map(function(r){
      var title = r[5]
        ? '<a data-href="' + r[5] + '" style="' + A + '">' + r[0] + '</a>'
        : '<a style="' + A + '">' + r[0] + '</a>';
      return '<tr>' +
        '<td style="width:36px;text-align:center;color:#333;border-bottom:1px solid #eee">' + (r[2] || '') + '</td>' +
        '<td style="padding:3px 4px;border-bottom:1px solid #eee">' + title + '</td>' +
        '<td style="width:92px;color:#333;border-bottom:1px solid #eee">' + r[1] + '</td>' +
        '<td style="width:46px;text-align:center;color:#333;border-bottom:1px solid #eee">' + (r[3] || '') + '</td>' +
      '</tr>';
    }).join('');
    return '<div style="' + S + 'background:#fff;min-height:620px">' +
      '<div style="padding:4px 10px;background:#fff;border-bottom:2px solid #2b5ca8;display:flex;align-items:center;justify-content:space-between">' +
        '<div>' + tiebaLogo() + '</div>' +
        '<div style="color:#333"><a style="' + A + '">百喥首页</a>　<a style="' + A + '">登录</a>　<a style="' + A + '">注册</a></div>' +
      '</div>' +
      '<div style="padding:4px 10px;background:#f7f9ff;color:#333">百喥贴吧 &gt; 地区 &gt; <b>雾溪吧</b>　吧主：雾溪人在外</div>' +
      '<div style="padding:3px 10px;background:#eef4ff;border-top:1px solid #d5e2f4;border-bottom:1px solid #d5e2f4;color:#333">' +
        '贴吧公告 | <a style="' + A + '">申请吧主</a> | <a style="' + A + '">贴吧投诉</a>' +
        '<span style="float:right">吧内搜索：<input style="width:110px;height:18px;border:1px solid #7f9db9;font:12px SimSun" value="雾溪">　<a style="' + A + '">百喥一下</a></span>' +
      '</div>' +
      '<div style="padding:3px 10px;color:#333;border-bottom:1px solid #e5e5e5">进入帖吧　帖子搜索　按作者搜索</div>' +
      '<table style="width:100%;border-collapse:collapse;font:12px SimSun,serif">' +
        '<tr style="background:#f0f0f0;color:#333"><td style="width:36px;text-align:center">回复</td><td>标题</td><td style="width:92px">作者</td><td style="width:46px;text-align:center">点击</td></tr>' +
        trs +
      '</table>' +
      '<div style="padding:8px 10px;color:#333">首页　上一页　<a style="' + A + '">下一页</a>　末页</div>' +
    '</div>';
  }

  /* ---------- 陈志强寻人帖 ---------- */
  function chenPostHtml(){
    return '<div style="' + S + 'background:#fff;min-height:620px">' +
      tiebaTop('', {bar:'雾溪吧', count:['312','4087']}) +
      '<div style="padding:8px 10px;border-bottom:1px solid #d5d5d5">' +
        '<div style="font:bold 15px/22px SimSun,serif;color:#000">寻人 我表哥陈志强11月3号失踪 有见过的请联系</div>' +
        '<div style="color:#666;margin-top:3px">只看楼主　收藏　回复</div>' +
      '</div>' +
      floor('阿Q的春天', '2008-11-05 20:12', '我表哥陈志强11月3号晚上出门就没回来 到现在都联系不上 家里人都急疯了 有在城关见过他的 请联系我 137×××××××× 谢谢大家了' +
        '<div data-chen-dl="1" title="右键 → 使用迅雷下载（需要引用页）" style="margin-top:8px;width:132px">' +
          '<div data-chen-slot="1" style="width:132px;height:156px;border:1px solid #b5b5b5;background:#fff;display:flex;align-items:center;justify-content:center">' +
            '<span style="display:inline-block;width:24px;height:24px;border:2px solid #d00;color:#d00;font:bold 22px/20px Arial;text-align:center;line-height:21px">×</span>' +
          '</div>' +
          '<div style="font-size:11px;color:#555;line-height:17px;margin-top:3px">陈志强.jpg　点击用迅雷下载（需引用页）</div>' +
        '</div>', 1) +
      floor('61.139.8.*', '2008-11-05 20:31', '帮顶 希望早点找到', 2) +
      floor('♀蓝色的雨', '2008-11-08 19:02', '我们村也有人不见了', 3) +
      floor('阿Q的春天', '2008-11-08 20:16', '报警了 警察说还在找', 4) +
      floor('雾溪小妖精', '2008-11-09 09:41', '陈志强家是不是在城关镇老街那边？我好像见过寻人启事　<a data-href="http://www.wuxixunren.gov.cn/xr/2008/1116/089.html" style="' + A + '">雾溪县寻人信息网</a>', 5) +
      replyBox('ep02-reply') +
    '</div>';
  }

  /* ---------- “都回来了”帖：嵌入陈志强寻人启事 ---------- */
  function returnPostHtml(){
    return '<div style="' + S + 'background:#fff;min-height:620px">' +
      tiebaTop('', null) +
      '<div style="padding:6px 10px;border-bottom:1px solid #e5e5e5">' +
        '<div style="font:bold 16px/24px SimSun,serif">都回来了</div>' +
        '<div style="color:#666;margin-top:3px">221.10.77.*　2008-11-05 20:12</div>' +
      '</div>' +
      '<div style="padding:10px 14px;line-height:22px">' +
        '<div style="color:#333;font-weight:bold;margin-bottom:5px">寻人启事</div>' +
        '<div style="width:112px;height:126px;border:1px solid #888;background:#f4f4f4;margin:0 0 8px 4px;display:flex;align-items:center;justify-content:center">' +
          '<span style="display:inline-block;width:26px;height:26px;border:2px solid #d00;color:#d00;font:bold 24px/24px Arial;text-align:center">×</span>' +
        '</div>' +
        '<div>陈志强，男，1984年6月2日生，霁川省雾溪县城关镇人。身高约172厘米，偏瘦，短发。</div>' +
        '<div>失踪时间：2008年11月3日晚。当晚出门后失去联系，至今未归。</div>' +
        '<div>失踪时衣着：黑色夹克，灰色裤子，黑色皮鞋。</div>' +
        '<div>如有知情者，请联系其表弟：</div>' +
        '<div>137××××××××</div>' +
        '<div><a data-href="http://www.wuxixunren.gov.cn/xr/2008/1116/089.html" style="' + A + '">雾溪县寻人信息网</a>　2008年11月5日</div>' +
        '<div style="margin-top:12px"><a style="' + A + '">回复</a>　<a style="' + A + '">举报</a></div>' +
      '</div>' +
    '</div>';
  }

  /* ---------- “我在雾里”页：整屏重复“我在” ---------- */
  function wowHtml(){
    return '<div style="' + S + 'background:#fff;min-height:620px">' +
      '<div style="padding:4px 10px;border-bottom:1px solid #ddd">' + tiebaLogo() + '</div>' +
      '<div style="padding:4px 10px;color:#333;border-bottom:1px solid #ddd">雾溪吧 &gt; <b>我在雾里</b></div>' +
      '<div id="wow-wall" style="padding:2px 8px;font:13px/18px SimSun,serif;color:#000;white-space:normal;word-break:break-all;overflow:hidden"></div>' +
    '</div>';
  }

  /* ---------- 异常版贴吧列表 ---------- */
  function glitchListHtml(){
    var rows = [
      ['???？', '???', '203', '467'],
      ['我在雾里', '????', '28', '19'],
      ['都回来了', '????', '57', '11'],
      ['你们看见我了吗', '????', '24', '6'],
      ['12479 991999919999', '221.10.77.*', '0', '9'],
      ['我在雾里', '221.10.77.*', '0', '6'],
      ['都回来了', '221.10.77.*', '0', '24'],
      ['你们看见我了吗', '221.10.77.*', '0', '11']
    ];
    var trs = rows.map(function(r){
      return '<div style="display:flex;padding:3px 8px;border-bottom:1px solid #eee;color:#000">' +
        '<span style="width:52px;color:#666;text-align:center">' + r[2] + '</span>' +
        '<span style="flex:1"><a style="' + A + '">' + r[0] + '</a></span>' +
        '<span style="width:90px;color:#333">' + r[1] + '</span>' +
        '<span style="width:46px;text-align:center;color:#666">' + r[3] + '</span></div>';
    }).join('');
    return '<div style="' + S + 'background:#fff;min-height:620px">' +
      '<div style="padding:6px 10px;display:flex;align-items:center;justify-content:space-between;border-bottom:2px solid #2b5ca8">' +
        '<div>' + tiebaLogo().replace(/百喥/g, '百喥') + '</div>' +
        '<div style="color:#333">◆◇◆◇　<a style="' + A + '">百喥首页</a>　登录　注册</div>' +
      '</div>' +
      '<div style="background:#eef4ff;padding:5px 10px;color:#333">◆◇◆◇◆◇◆◇◆◇◆◇ 主题数：312　帖子数：4087</div>' +
      '<div style="display:flex;padding:2px 8px;background:#f0f0f0;color:#333;font-weight:bold"><span style="width:52px;text-align:center">回复</span><span style="flex:1">标题</span><span style="width:90px">作者</span><span style="width:46px;text-align:center">点击</span></div>' +
      trs +
      '<div style="padding:8px 10px;color:#333">首页　上一页　<a style="' + A + '">下一页</a>　末页</div>' +
    '</div>';
  }

  /* ---------- QQ 安全中心 ---------- */
  function qqSecurity(active, stepHtml){
    var steps = ['1.填写帐号','2.验证密保','3.设置新密码','4.完成'];
    var stepBar = steps.map(function(s, i){
      return (i ? ' &gt; ' : '') + '<span style="color:' + (i === active ? '#ff6600' : '#999') + ';font-weight:' + (i === active ? 'bold' : 'normal') + '">' + s + '</span>';
    }).join('');
    var tabs = [['首页',''],['找回密码','active'],['密码保护',''],['帐号申诉','']].map(function(t){
      var act = t[1] === 'active';
      return '<span style="display:inline-block;padding:4px 14px;margin-right:1px;border:1px solid #9cb8d8;border-bottom:0;background:' + (act ? '#fff' : '#eef4ff') + ';color:' + (act ? '#003399' : '#333') + ';font-weight:bold">' + t[0] + '</span>';
    }).join('');
    return '<div style="' + S + 'background:#fff;min-height:620px;font-family:SimSun,serif">' +
      '<div style="height:42px;background:linear-gradient(180deg,#2c8ce0 0%,#54b1f1 100%);border-bottom:2px solid #1b6fc0;display:flex;align-items:center;justify-content:space-between;padding:0 14px;color:#fff">' +
        '<span style="font:bold 20px/28px \'Microsoft YaHei\',SimHei,SimSun,sans-serif;letter-spacing:1px">QQ安全中心</span>' +
        '<span style="font:12px/18px Tahoma;color:#dff4ff">aq.qq.com</span>' +
      '</div>' +
      '<div style="padding:6px 14px 0;background:#fff">' + tabs + '<div style="border-top:1px solid #9cb8d8;margin-top:-1px"></div></div>' +
      '<div style="padding:8px 18px 0;color:#333">' + stepBar + '</div>' +
      '<div style="margin:8px 18px 0;border:1px solid #cccccc;background:#fff;padding:16px 20px 18px;min-height:320px">' + stepHtml + '</div>' +
      '<div style="margin:22px 18px 0;padding-top:8px;border-top:1px solid #ddd;text-align:center;color:#777;font:12px/20px Tahoma,SimSun,serif">Copyright © 1998 - 2008 Tencent. All Rights Reserved</div>' +
    '</div>';
  }
  function qqStep1Html(){
    return qqSecurity(0,
      '<div style="font-weight:bold;font-size:13px;color:#003399;margin-bottom:10px">请输入您要找回密码的QQ号码</div>' +
      '<div style="margin:6px 0 4px 30px">QQ号码：<input id="qq-acct" value="574120983" style="width:210px;height:22px;border:1px solid #7f9db9;padding:1px 4px;font:12px SimSun,serif;margin-left:8px"></div>' +
      '<div style="margin:0 0 14px 68px;color:#666">如果您设置了密码保护问题，可通过回答问题找回密码。</div>' +
      '<div style="margin-left:68px"><button type="button" id="qq-next" style="width:78px;height:26px;border:1px solid #6f9bd1;background:#e8f2ff;color:#003399;cursor:pointer">下一步</button></div>'
    );
  }
  function qqStep2Html(){
    return qqSecurity(1,
      '<div style="font-weight:bold;font-size:13px;color:#003399;margin-bottom:12px">请回答您设置的密码保护问题</div>' +
      '<div style="line-height:26px">' +
        '问题一：父亲的姓名？<br>答案：<input id="qq-a1" style="width:210px;height:22px;border:1px solid #7f9db9;padding:1px 4px;margin-left:8px"><br>' +
        '问题二：母亲的姓名？<br>答案：<input id="qq-a2" style="width:210px;height:22px;border:1px solid #7f9db9;padding:1px 4px;margin-left:8px"><br>' +
        '问题三：您的出生地？<br>答案：<input id="qq-a3" style="width:210px;height:22px;border:1px solid #7f9db9;padding:1px 4px;margin-left:8px">' +
      '</div>' +
      '<div style="margin:12px 0 0 68px"><button type="button" id="qq-next2" style="width:78px;height:26px;border:1px solid #6f9bd1;background:#e8f2ff;color:#003399;cursor:pointer">下一步</button>' +
      '<span id="qq-msg" style="margin-left:10px;color:#c00"></span></div>'
    );
  }

  QX.addPages([
    {id:'ep02_tieba_wuxi', ep:2, site:'百喥贴吧', title:'雾溪吧_百喥贴吧', url:'http://tieba.baidoo.com/f?kw=%CE%ED%CF%AA', html:wuxiListHtml()},
    {id:'ep02_tieba_chen', ep:2, site:'百喥贴吧', title:'寻人 我表哥陈志强11月3号失踪 有见过的请联系_雾溪吧_百喥贴吧', url:'http://tieba.baidoo.com/f?kz=512770318', html:chenPostHtml(), init:function(r){ bindReply(r, 'ep02-reply', '夜猫', 6); }},
    {id:'ep02_tieba_return', ep:2, site:'百喥贴吧', title:'都回来了_雾溪吧_百喥贴吧', url:'http://tieba.baidoo.com/f?kz=518311377', html:returnPostHtml()},
    {id:'ep02_tieba_wow', ep:2, site:'百喥贴吧', title:'我在雾里_雾溪吧_百喥贴吧', url:'http://tieba.baidoo.com/f?kz=518311190', html:wowHtml(), init:function(r){
      var wall = r.querySelector('#wow-wall'); if(!wall) return;
      var s = ''; for(var i = 0; i < 34; i++){ s += '在我在我在我在我在我在我在我在我在我在我在我在我在我<br>'; }
      wall.innerHTML = s;
    }},
    {id:'ep02_tieba_glitch_list', ep:2, site:'百喥贴吧', title:'雾溪吧_百喥贴吧', url:'http://tieba.baidoo.com/f?kw=%CE%ED%CF%AA&pn=2', html:glitchListHtml()},
    {id:'ep02_qq_step1', ep:2, site:'QQ安全中心', title:'QQ安全中心-找回密码', url:'http://aq.qq.com/', html:qqStep1Html(), init:function(r){
      var btn = r.querySelector('#qq-next'); if(btn) btn.addEventListener('click', function(){ QX.go('ep02_qq_step2'); });
    }},
    {id:'ep02_qq_step2', ep:2, site:'QQ安全中心', title:'QQ安全中心-找回密码-验证密保', url:'http://aq.qq.com/cgi-bin/getpass', html:qqStep2Html(), init:function(r){
      var btn = r.querySelector('#qq-next2'), msg = r.querySelector('#qq-msg');
      if(btn) btn.addEventListener('click', function(){
        var vals = ['#qq-a1','#qq-a2','#qq-a3'].map(function(s){ var el = r.querySelector(s); return el ? el.value.trim() : ''; });
        if(vals.some(function(v){ return !v; })){ msg.textContent = '请回答全部问题。'; return; }
        if(/^(.)\1+$/.test(vals[0]) || vals[0].indexOf('我在') >= 0){ msg.textContent = '答案错误。'; return; }
        msg.textContent = '答案错误，请重试。';
      });
    }}
  ]);
})();