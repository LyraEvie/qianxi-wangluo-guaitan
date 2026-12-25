(function(){
  var QX = window.QX = window.QX || {pages:[], byId:{}, byUrlOrder:[]};
  var P = QX.tpl;
  var S = "font:12px/18px 'SimSun','宋体',serif;color:#000;";

  function noticeHtml(saved){
    return '<div style="' + S + 'background:#fff;min-height:660px">' +
      '<div style="padding:5px 10px;border-bottom:1px solid #ccc;color:#333">当前位置：首页 &gt; 通知公告 &gt; 正文</div>' +
      '<div style="padding:28px 58px 30px">' +
        '<div style="text-align:center;font:20px/28px SimSun,serif">无名男尸协查通报</div>' +
        '<div style="text-align:center;color:#888;margin:8px 0 28px">发布时间：2008-11-27　来源：回龙镇派出所</div>' +
        '<div style="font:15px/34px SimSun,serif;color:#000">' +
          '<div>2008年11月26日17时许，在本镇雾溪河下游河段发现一具无名男尸。</div>' +
          '<div>死者特征：男，年龄约30岁，身高约172厘米，体型偏瘦，短发，上身白色衬衫。</div>' +
          '<div>如有知情者，请与本所联系。</div>' +
          '<div id="notice-chen">经家属辨认，死者为陈志强，霁川省雾溪县城关镇柳湾村人。</div>' +
        '</div>' +
        (saved
          ? '<div style="margin-top:30px;color:#999">本地存档副本：存档\\无名男尸协查通报.htm</div>'
          : '<div style="margin-top:30px"><span id="notice-refresh" style="color:#0000cc;text-decoration:underline;cursor:pointer">刷新页面</span><span id="notice-tip" style="margin-left:10px;color:#999"></span></div>') +
      '</div>' +
    '</div>';
  }

  var pages = [];
  pages.push({id:'ep21_huilong_notice', ep:21, site:'回龙镇人民政府', title:'无名男尸协查通报 - 回龙镇人民政府',
    url:'http://www.jc-huilong.gov.cn/tzgg/2008/1127/31.htm', html:noticeHtml(false), init:function(r){
      var b = r.querySelector('#notice-refresh'); if(!b) return;
      b.addEventListener('click', function(){
        var line = r.querySelector('#notice-chen');
        if(line) line.parentNode.removeChild(line);
        r.querySelector('#notice-tip').textContent = '已刷新（2008-11-28 11:14）';
      });
    }});
  pages.push({id:'ep21_huilong_notice_saved', ep:21, site:'回龙镇人民政府', title:'无名男尸协查通报 - 本地存档',
    url:'file:///C:/Documents and Settings/shouyi/桌面/存档/无名男尸协查通报.htm', html:noticeHtml(true)});

  var t1 = P.tiebaPost({
    bar:'雾溪吧', count:['318','4296'], title:'城关的报个平安',
    floors:[
      {a:'霁川_老杨', d:'2008-11-27 20:41', t:'城关的在这儿报个平安 让家里人放心'},
      {a:'淞浦_小周', d:'2008-11-27 20:55', t:'人在淞浦 家在城关 妈妈电话打不通'},
      {a:'柳湾的娃在广州', d:'2008-11-27 21:30', t:'人在广州 家在柳湾村 爸妈都联系不上'}
    ]
  });
  pages.push({id:'ep21_tieba_pingan', ep:21, site:'百喥贴吧', title:'城关的报个平安_雾溪吧_百喥贴吧',
    url:'http://tieba.baidoo.com/f?kz=4127', html:t1.html, init:t1.init});

  var t2 = P.tiebaPost({
    bar:'雾溪吧', count:['318','4296'], title:'雾',
    floors:[
      {a:'城关_小舟', d:'2008-11-27 19:08', t:'<img src="assets/img/ep20_fog.jpg" style="width:380px;height:auto;display:block;border:1px solid #d0d0d0"><div style="color:#666;margin-top:4px">今天下午城关拍的，雾大得看不清路。</div>'}
    ]
  });
  pages.push({id:'ep20_tieba_fog', ep:20, site:'百喥贴吧', title:'雾_雾溪吧_百喥贴吧',
    url:'http://tieba.baidoo.com/f?kz=4098', html:t2.html, init:t2.init});

  QX.addPages(pages);
})();