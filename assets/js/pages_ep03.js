(function(){
  var QX = window.QX = window.QX || {pages:[], byId:{}, byUrlOrder:[]};
  var S = "font:12px/18px 'SimSun','宋体',serif;color:#000;";
  var A = 'color:#0000cc;text-decoration:underline;cursor:pointer;';
  function mark(t){ return '<span style="background:#ffff00">' + t + '</span>'; }

  var policeHtml =
    '<div style="' + S + 'background:#fff;min-height:660px">' +
      /* 百喥快照提示条 */
      '<div style="padding:6px 10px;background:#fff;border-bottom:1px solid #ddd;color:#333;line-height:19px">' +
        '百喥快照的日期是 2008年11月17日 02:13 的网页。<br>' +
        '这是 http://www.wuxi-gongan.gov.cn/tongbao/20081116.html 在百喥的快照。<br>' +
        '百喥快照和原网页的作者无关，不对其内容负责。百喥快照谨为网络故障时之索引，不代表被搜索网站的即时页面。<br>' +
        '您查询的关键词已标出：' + mark('苏雨') + ' ' + mark('失踪') +
      '</div>' +
      /* 公安网头部 */
      '<div style="background:linear-gradient(180deg,#174a93 0%,#255fae 100%);border-bottom:4px solid #c62020;padding:10px 16px;display:flex;align-items:center;gap:12px">' +
        '<span style="display:inline-block;width:34px;height:34px;border-radius:50%;background:#d21f1f;border:3px solid #ffd24a;box-shadow:inset 0 0 0 3px #a81414"></span>' +
        '<span><span style="display:block;font:bold 26px/30px SimHei,\'Microsoft YaHei\',sans-serif;color:#fff;letter-spacing:3px">雾溪县公安局</span>' +
        '<span style="display:block;font:8px/12px Arial,sans-serif;color:#cfe2ff;letter-spacing:1px">WUXI COUNTY PUBLIC SECURITY BUREAU</span></span>' +
      '</div>' +
      '<div style="background:#e3eefb;border-bottom:1px solid #9db6d8;padding:5px 16px;color:#003399">' +
        '<a style="' + A + '">首页</a>　<a style="' + A + '">警务公开</a>　<a style="' + A + '">通知公告</a>　<a style="' + A + '">协查通报</a>　<a style="' + A + '">办事指南</a>　<a style="' + A + '">警民互动</a>' +
      '</div>' +
      '<div style="padding:6px 16px;color:#333;border-bottom:1px dotted #bbb">当前位置：首页 &gt; 协查通报</div>' +
      '<div style="padding:12px 20px 22px">' +
        '<div style="text-align:center;font:bold 19px/28px SimSun,serif;color:#c00000">雾溪县公安局关于协查失踪人员' + mark('苏雨') + '的通报</div>' +
        '<div style="text-align:center;color:#666;margin:5px 0 12px">发布时间：2008-11-16　来源：县公安局　浏览次数：214</div>' +
        '<div style="line-height:24px;position:relative;padding-right:150px">' +
          '<p style="margin:0 0 8px">各派出所、各有关单位及广大人民群众：</p>' +
          '<p style="margin:0 0 8px;text-indent:2em">2008年11月14日晚，雾溪师范专科学校学前教育专业学生' + mark('苏雨') + '在校返家途中失去联系，至今下落不明。现将有关情况通报如下，请协助查找：</p>' +
          '<div style="position:absolute;right:6px;top:92px;width:110px;height:126px;border:1px solid #999;background:#f7f7f7;display:flex;align-items:center;justify-content:center">' +
            '<span style="display:inline-block;width:24px;height:24px;border:2px solid #d00;color:#d00;font:bold 22px/22px Arial;text-align:center">×</span>' +
          '</div>' +
          '<div style="line-height:26px;margin-left:2em">' +
            '姓　名：' + mark('苏雨') + '<br>' +
            '性　别：女<br>' +
            '出生日期：1988年3月14日<br>' +
            '户籍地：雾川省雾溪县城关镇柳湾村<br>' +
            '失踪时间：' + mark('2008年11月14日晚') + '<br>' +
            '体貌特征：身高约160厘米，偏瘦，长发。失踪时身穿粉色外套、牛仔裤、白色运动鞋。<br>' +
            '请广大人民群众如有线索，及时与雾溪县公安局联系。' +
          '</div>' +
          '<p style="margin:10px 0 0;text-indent:2em">联系人：周警官　联系电话：0538-XXXXXXX</p>' +
          '<p style="margin:14px 0 0;text-align:right;line-height:22px">雾溪县公安局<br>2008年11月16日</p>' +
        '</div>' +
      '</div>' +
    '</div>';

  var rulesHtml =
    '<div style="' + S + 'background:#fff;min-height:660px">' +
      '<div style="padding:6px 10px;border-bottom:2px solid #2b5ca8;display:flex;align-items:flex-end;justify-content:space-between">' +
        '<div><span style="font:bold 24px/28px Arial"><span style="color:#d40000">Bai</span><span style="color:#0033cc">du</span></span>' +
        '<span style="font:bold 21px/28px SimSun;color:#0033cc">百喥</span><span style="font:bold 20px/28px SimSun;color:#0033cc;margin-left:12px">贴吧</span></div>' +
        '<div style="color:#333">百喥首页　登录　注册</div>' +
      '</div>' +
      '<div style="background:#eef4ff;padding:5px 10px;color:#666">◆◇◆◇◆◇◆◇　主题数：312　帖子数：4087　◆◇◆◇◆◇◆◇</div>' +
      '<div style="padding:10px 14px 8px;border-bottom:2px solid #d5d5d5">' +
        '<div style="font:bold 20px/28px SimSun,serif;color:#000">你们看见我了吗</div>' +
        '<div style="color:#666;margin-top:4px">203.0.113.*　2008-11-21 03:20</div>' +
      '</div>' +
      '<div style="padding:14px 28px 10px;font:15px/30px SimSun,serif;color:#000">' +
        '<div>1. 三点十四分以后，有人叫你，不要回头。</div>' +
        '<div>2. 回来的人如果问你今天几号，不要回答。</div>' +
        '<div>3. 在雾里走，如果发现自己又走回了原地，不要再往前走，站着等雾过去。</div>' +
        '<div>4. 不要数雾里的灯。数不完的。</div>' +
        '<div>5. 听到“我在”，就不要再问了。</div>' +
        '<div>6. 是“离开”的，那不是他。</div>' +
      '</div>' +
      '<div style="padding:4px 14px 10px;color:#666;text-align:right">1楼　2008-11-21 03:20　<a style="' + A + '">回复</a></div>' +
      '<div style="padding:10px 14px;border-top:1px solid #ddd">' +
        '<div style="margin-bottom:4px;color:#333">发表回复</div>' +
        '<div id="ep03-reply" contenteditable="true" style="height:46px;background:#fff;border:1px solid #7f9db9;padding:3px 5px;outline:none;overflow:auto"></div>' +
        '<div style="text-align:right;margin-top:5px"><span id="ep03-reply-btn" style="display:inline-block;padding:1px 12px;border:1px solid #7f9db9;background:#eef4ff;color:#003399;cursor:pointer">发表</span></div>' +
      '</div>' +
    '</div>';

  QX.addPages([
    {id:'ep03_police_notice', ep:3, site:'雾溪县公安局（百喥快照）', title:'雾溪县公安局关于协查失踪人员苏雨的通报_百喥快照', url:'http://cache.baidoo.com/c?m=snap&user=baidoo', html:policeHtml},
    {id:'ep03_tieba_rules', ep:3, site:'百喥贴吧', title:'你们看见我了吗_雾溪吧_百喥贴吧', url:'http://tieba.baidoo.com/f?kz=140257', html:rulesHtml, init:function(r){
      var box = r.querySelector('#ep03-reply'), btn = r.querySelector('#ep03-reply-btn'); if(!box || !btn) return;
      btn.addEventListener('click', function(){
        var t = (box.innerText || '').trim(); if(!t){ box.focus(); return; }
        var d = document.createElement('div'); d.style.cssText = 'padding:8px 14px;border-top:1px solid #eee;line-height:21px';
        d.innerHTML = '<b style="color:#0000cc">夜猫</b>　<span style="color:#666">2008-11-21 03:31</span><br>' + t.replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;');
        box.closest('div').parentNode.insertBefore(d, box.closest('div'));
        box.innerText = '';
      });
    }}
  ]);
})();