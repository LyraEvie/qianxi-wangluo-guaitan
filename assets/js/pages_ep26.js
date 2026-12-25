(function(){
  var QX = window.QX = window.QX || {pages:[], byId:{}, byUrlOrder:[]};
  var S = "font:12px/18px 'SimSun','宋体',serif;color:#333;";
  function moodRow(t, txt, i){
    return '<div style="padding:11px 2px 13px;' + (i ? 'border-top:1px dashed #b8d3ea;' : '') + '">' +
      '<div style="color:#7ea3c2;font-size:11px;margin-bottom:3px">' + t + '</div>' +
      '<div style="font-size:14px;color:#333">' + txt + '</div>' +
    '</div>';
  }
  var moods = [
    ['2008-11-08 23:40','小叔回来了 我爸不让我出门 我偷偷去他原来住的屋 帮他拿手机'],
    ['2008-11-08 22:15','作业还没写 明天再说吧'],
    ['2008-11-08 20:26','飞车新出的车好帅 没钱买 唉'],
    ['2008-11-08 19:12','我小叔回来了 不吃饭 一直问我今天几号 跟他说了8号 他就笑']
  ];
  var tabs = ['主页','日志','相册','心情','留言板','个人档'];
  var tabHtml = tabs.map(function(t){
    return '<span style="display:inline-block;padding:6px 14px;color:#356d9e;' + (t === '心情' ? 'background:#dcebf8;border:1px solid #a9c9e4;border-bottom-color:#dcebf8;font-weight:bold;' : '') + '">' + t + '</span>';
  }).join('');
  var html = '<div style="' + S + 'background:#b8d4ec;min-height:660px;padding-bottom:26px">' +
    '<div style="height:84px;background:linear-gradient(180deg,#79b6e3 0%,#5aa0d5 65%,#4a8fc6 100%);padding:8px 18px;box-sizing:border-box;position:relative">' +
      '<div style="font:bold 24px/33px SimHei,\'Microsoft YaHei\',sans-serif;color:#fff;text-shadow:1px 1px 2px #2e6b9d;letter-spacing:1px">浩子的空间</div>' +
      '<div style="color:#eaf5ff;margin-top:4px;font-size:12px">高二了 好烦</div>' +
      '<div style="position:absolute;right:16px;top:10px;color:#eaf5ff;font-size:12px">您还没有登录　<a style="color:#eaf5ff;text-decoration:underline;cursor:pointer">登录</a>　|　<a style="color:#eaf5ff;text-decoration:underline;cursor:pointer">开通空间</a></div>' +
    '</div>' +
    '<div style="background:#fff;border-top:1px solid #a9c9e4;border-bottom:1px solid #a9c9e4;padding:2px 14px">' + tabHtml + '</div>' +
    '<div style="padding:10px 14px 0;display:flex;gap:12px;align-items:flex-start">' +
      '<div style="width:172px;flex:0 0 172px;background:#fff;border:1px solid #a9c9e4">' +
        '<div style="background:#dcebf8;border-bottom:1px solid #a9c9e4;padding:3px 7px;color:#356d9e;font-weight:bold">个人档</div>' +
        '<div style="padding:8px 8px 10px;line-height:21px">' +
          '<div style="width:86px;height:86px;background:#eef4fa;border:1px solid #a9c9e4;margin:0 auto 6px"></div>' +
          '<div style="color:#356d9e;font-weight:bold">浩子</div>' +
          '<div>男 17岁</div>' +
          '<div>霁川 雾溪</div>' +
          '<div style="margin-top:6px"><button type="button" id="hao-add" style="border:1px solid #8ab3d6;background:#eef6fd;color:#2b6192;padding:2px 10px;cursor:pointer">加为好友</button></div>' +
        '</div>' +
      '</div>' +
      '<div style="flex:1;min-width:0;background:#fff;border:1px solid #a9c9e4">' +
        '<div style="background:#dcebf8;border-bottom:1px solid #a9c9e4;padding:4px 10px;color:#356d9e;font-weight:bold">心情</div>' +
        '<div style="padding:2px 14px 10px">' + moods.map(function(m, i){ return moodRow(m[0], m[1], i); }).join('') + '</div>' +
      '</div>' +
    '</div>' +
  '</div>';
  QX.addPages([{id:'ep26_qzone_hao', ep:26, site:'QQ空间', title:'浩子的空间', url:'http://user.qzone.qq.com/435027781', html:html, init:function(r){
    var b = r.querySelector('#hao-add'); if(b) b.addEventListener('click', function(){ b.textContent = '已发送申请'; b.disabled = true; });
  }}]);
})();