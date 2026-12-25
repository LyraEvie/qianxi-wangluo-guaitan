(function(){
  var QX = window.QX = window.QX || {pages:[], byId:{}, byUrlOrder:[]};
  var S = "font:12px/18px 'SimSun','宋体',serif;color:#333;";

  var qzoneHtml = '<div style="' + S + 'background:#f7c9dc;min-height:660px;padding-bottom:26px">' +
    '<div style="height:86px;background:linear-gradient(180deg,#f8c4d9 0%,#f3a5c3 70%,#ef9bbd 100%);padding:8px 18px;box-sizing:border-box;position:relative">' +
      '<div style="font:bold 25px/34px SimHei,\'Microsoft YaHei\',sans-serif;color:#fff;text-shadow:1px 1px 2px #d56d96;letter-spacing:1px">小雨的窝~</div>' +
      '<div style="color:#fff;font-size:12px;margin-top:4px;text-shadow:1px 1px 1px #d56d96">锟斤拷</div>' +
      '<div style="position:absolute;right:16px;top:9px;color:#fff;font-size:12px">您还没有登录　<a style="color:#fff;text-decoration:underline;cursor:pointer">登录</a>　|　<a style="color:#fff;text-decoration:underline;cursor:pointer">开通空间</a></div>' +
    '</div>' +
    '<div style="background:#fff;border-top:1px solid #e9a7c0;border-bottom:1px solid #e9a7c0;padding:2px 14px">' +
      ['主页','日志','相册','心情','留言板','个人档'].map(function(t){
        var on = t === '心情';
        return '<a style="display:inline-block;padding:6px 13px;margin-right:2px;color:#b0446c;text-decoration:none;cursor:pointer;' + (on ? 'background:#fbe3ed;border:1px solid #efc3d5;border-bottom-color:#fbe3ed;font-weight:bold' : '') + '">' + t + '</a>';
      }).join('') +
    '</div>' +
    '<div style="padding:10px 14px 0;display:flex;gap:12px;align-items:flex-start">' +
      '<div style="width:176px;flex:0 0 176px">' +
        '<div style="background:#fff;border:1px solid #efc3d5">' +
          '<div style="background:#fbe3ed;border-bottom:1px solid #efc3d5;padding:3px 7px;color:#b0446c;font-weight:bold">个人档</div>' +
          '<div style="padding:8px 8px 12px;line-height:20px">' +
            '<div style="width:76px;height:88px;background:#fbe3ed;border:1px solid #efc3d5;margin:4px auto 8px"></div>' +
            '<div style="text-align:center;color:#b0446c">锟斤拷</div>' +
          '</div>' +
        '</div>' +
      '</div>' +
      '<div style="flex:1;min-width:0">' +
        '<div style="background:#fff;border:1px solid #efc3d5">' +
          '<div style="background:#fbe3ed;border-bottom:1px solid #efc3d5;padding:4px 10px;color:#b0446c;font-weight:bold">心情</div>' +
          '<div style="padding:2px 12px 16px">' +
            '<div style="padding:14px 2px 16px">' +
              '<div style="color:#b897a6;font-size:11px;margin-bottom:5px">2008-11-20 23:12</div>' +
              '<div style="font-size:14px;line-height:24px;color:#333">锟斤拷锟斤拷~ 烫烫烫锟斤拷屯屯屯锟斤拷 锟 锟斤拷=。=</div>' +
            '</div>' +
            '<div style="padding:14px 2px 16px;border-top:1px dashed #efc3d5">' +
              '<div style="color:#b897a6;font-size:11px;margin-bottom:5px">2008-11-13 22:40</div>' +
              '<div style="font-size:14px;line-height:24px;color:#333">啵沮了 法式街 明日两安那件…的</div>' +
            '</div>' +
            '<div style="padding:14px 2px 16px;border-top:1px dashed #efc3d5">' +
              '<div style="color:#b897a6;font-size:11px;margin-bottom:5px">2008-11-11 20:05</div>' +
              '<div style="font-size:14px;line-height:24px;color:#333">锟斤拷 锟斤拷 锟斤拷锟斤拷锟斤拷</div>' +
            '</div>' +
          '</div>' +
        '</div>' +
      '</div>' +
    '</div>' +
  '</div>';

  var rows = [
    ['汤向阳','2008-11-26 22:47'],['秦长江','2008-11-26 18:26'],['宋华英','2008-11-26 15:41'],
    ['王娟','2008-11-26 12:23'],['张玉芬','2008-11-26 09:46'],['孟文军','2008-11-26 07:39'],
    ['宋丽华','2008-11-25 21:38'],['李志勇','2008-11-25 14:11'],['郭二妹','2008-11-25 14:02'],
    ['廖学文','2008-11-25 13:39'],['王德明','2008-11-25 13:16'],['余晓燕','2008-11-24 21:28'],
    ['史文军','2008-11-24 18:13'],['杨建华','2008-11-24 10:06'],['苏雨','2008-11-17 16:08'],
    ['何春梅','2008-11-12 10:23']
  ];
  var cacheHtml = '<div style="' + S + 'background:#fff;min-height:660px;padding:6px 10px 20px">' +
    '<div style="font:bold 15px/26px SimSun,serif;color:#222;border-bottom:1px solid #3355aa;padding-bottom:2px;margin-bottom:2px">最新寻人启事</div>' +
    rows.map(function(r){
      var href = r[0] === '苏雨' ? '#/p/wuxi_417' : '#/p/wuxi_list';
      return '<div style="display:flex;justify-content:space-between;align-items:center;border-bottom:1px dotted #b9b9b9;line-height:21px;padding:1px 0">' +
        '<a href="' + href + '" style="color:#0000cc;text-decoration:underline;cursor:pointer">寻人启事　' + r[0] + '</a>' +
        '<span style="color:#0000cc;text-decoration:underline">' + r[1] + '</span>' +
      '</div>';
    }).join('') +
  '</div>';

  QX.addPages([
    {id:'ep14_qzone_574120983', ep:14, site:'QQ空间', title:'小雨的窝 - QQ空间', url:'http://user.qzone.qq.com/574120983', html:qzoneHtml},
    {id:'ep14_wuxi_cache', ep:14, site:'百喥快照', title:'寻人启事_雾溪县寻人信息网', url:'http://cache.baidoo.com/c?m=9d78d513d9d431a94f9e9e697d1bc0161f4381', html:cacheHtml}
  ]);
})();