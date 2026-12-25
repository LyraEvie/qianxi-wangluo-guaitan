(function(){
  var QX = window.QX = window.QX || {pages:[], byId:{}, byUrlOrder:[]};
  var S = "font:14px/26px 'SimSun','宋体',serif;color:#111;";
  var NAV = ['首页','寻人启事','寻亲启事','认领启事','发布信息','联系我们'];
  var html = '<div style="' + S + 'background:#fff;min-height:660px">' +
    '<div style="background:#144a8c;color:#fff;padding:5px 14px;font:bold 15px/22px SimSun,serif;letter-spacing:1px">公益寻人寻亲 公益平台　让每一个人都能回家</div>' +
    '<div style="background:#dce9f7;border-bottom:2px solid #144a8c;padding:6px 0">' +
      NAV.map(function(t, i){ return '<a style="color:#14569a;text-decoration:none;margin:0 14px;cursor:pointer' + (i === 0 ? ';font-weight:bold' : '') + '">' + t + '</a>'; }).join('') +
    '</div>' +
    '<div style="padding:14px 20px 22px">' +
      '<div style="text-align:center;color:#c00;font:bold 30px/42px SimSun,serif;letter-spacing:6px">寻人启事</div>' +
      '<div style="text-align:center;color:#888;font-size:12px;margin:6px 0 16px">发布时间：2008-11-14　　浏览次数：3</div>' +
      '<div style="display:flex;gap:16px;align-items:flex-start">' +
        '<div data-chen-dl="1" data-chen-slot="1" title="点击尝试下载陈志强.jpg（需引用页）" style="width:138px;height:196px;flex:0 0 138px;border:1px solid #b9b9b9;background:#efefef;padding:26px 0 10px;text-align:center;box-sizing:border-box;cursor:pointer">' +
          '<div style="font-size:54px;line-height:60px;color:#9db8dc">⌂</div>' +
          '<div style="color:#777;font-size:11px;line-height:17px;margin-top:6px">此图片来自　空间<br>仅限　空间使用</div>' +
          '<div style="color:#1a4f9c;font-size:11px;margin-top:8px;text-decoration:underline">陈志强.jpg 点击下载</div>' +
        '</div>' +
        '<div style="flex:1;min-width:0;font-size:15px;line-height:29px">' +
          '<p style="margin:0 0 8px;text-indent:2em">陈志强，男，1980年5月生，霁川省雾溪县人，家住雾溪县城关镇。身高约172厘米，偏瘦，短发。11月3日晚饭后出门，说是去镇上，之后再没有回来。</p>' +
          '<p style="margin:0 0 8px;text-indent:2em">失踪时间：2008年11月3日晚。</p>' +
          '<p style="margin:0 0 8px;text-indent:2em">如有知情者，请与本网站联系。其表弟盼其早日回来。</p>' +
          '<p style="margin:0;color:#c00000">状态：已回来</p>' +
        '</div>' +
      '</div>' +
    '</div>' +
    '<div style="border-top:1px solid #dcdcdc;padding:10px 20px;color:#999;font-size:12px">公益寻人寻亲平台　让每一个人都能回家　&copy; 2008</div>' +
  '</div>';
  QX.addPages([{id:'ep16_chen_platform', ep:16, site:'寻人寻亲公益平台', title:'寻人启事 - 公益寻人寻亲平台', url:'http://cache.baidoo.com/c?m=9d78d513d9d431a94f9e9e697d1bc0161f4381', html:html}]);
})();