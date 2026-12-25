(function(){
  var QX = window.QX = window.QX || {pages:[], byId:{}, byUrlOrder:[]};
  var P = QX.tpl;

  var ROWS = [
    ['陈志强','11月3日','已回来'],['刘秀英','11月6日','已回来'],['严英','11月7日','已回来'],['雷娟德','11月7日','已回来'],
    ['郭桂涵','11月8日','已回来'],['董华','11月9日','已回来'],['王浩','11月9日','失踪'],['唐永杰','11月10日','已回来'],
    ['熊浩明','11月10日','已回来'],['汤涵','11月11日','已回来'],['何春梅','11月11日','已回来'],['范然刚','11月12日','已回来'],
    ['龙杰秀','11月12日','已回来'],['苏婷国','11月13日','已回来'],['石英','11月13日','已回来'],['雷婷梅','11月14日','已回来'],
    ['苏雨','11月14日','失踪'],['韩兰英','11月15日','已回来'],['侯梅伟','11月15日','已回来'],['苏建国','11月15日','已回来'],
    ['周远华','11月16日','已回来'],['崔德','11月16日','已回来'],['方华','11月17日','已回来'],['李华','11月17日','已回来'],
    ['付华雨','11月17日','已回来'],['谭福','11月18日','已回来'],['徐新','11月18日','已回来'],['胡春德','11月19日','已回来'],
    ['孙涛小','11月19日','已回来'],['邹家国','11月20日','已回来'],['薛兰静','11月20日','已回来'],['林晓东','11月21日','已回来'],
    ['黄志刚','11月22日','已回来'],['邓丽萍','11月22日','已回来'],['唐建军','11月23日','已回来'],['方红梅','11月24日','已回来'],
    ['赖德明','11月24日','已回来'],['邓卫东','11月27日','已回来'],['黄海涛','11月27日','已回来'],['龙少凤','11月27日','已回来'],
    ['汪兰敏','11月27日','已回来'],['郑红东','11月27日','已回来'],['韩永涛','11月27日','已回来'],['廖正斌','11月27日','已回来'],
    ['白桂兰','11月27日','已回来'],['韩建平','11月27日','已回来'],['博淑芬','11月27日','已回来'],['田桂英','11月27日','已回来'],
    ['周润康','11月27日','正在回来'],['戴世华','11月27日','已回来'],['彭德厚','11月27日','已回来'],['方家平','11月27日','已回来'],
    ['雷美兰','11月27日','已回来'],['罗玉华','11月27日','已回来'],['武建军','11月28日','已回来'],['姜德才','11月28日','已回来'],
    ['陈志明','11月28日','已回来'],['段继红','11月28日','已回来'],['丁世贵','11月28日','已回来'],['曹德厚','11月28日','已回来'],
    ['杨玉珍','11月28日','已回来'],['彭凯','11月28日','正在回来'],['谭守一','11月28日','正在回来'],['梁嘉豪','11月28日','正在回来'],
    ['蔡继红','11月28日','已回来']
  ];

  function statusHtml(s){
    if(s === '已回来') return '<span style="color:#1a6b1a">已回来</span>';
    if(s === '失踪') return '<span style="color:#c00000;font-weight:bold">失踪</span>';
    return '<span style="color:#c00000;font-weight:bold">' + s + '</span>';
  }
  var rowsHtml = ROWS.map(function(r){
    return '<tr data-name="' + r[0] + '" data-date="' + r[1] + '" data-status="' + r[2] + '">' +
      '<td style="border:1px solid #b9b9b9;padding:2px 6px;width:92px">' + r[0] + '</td>' +
      '<td style="border:1px solid #b9b9b9;padding:2px 6px;width:92px">' + r[1] + '</td>' +
      '<td style="border:1px solid #b9b9b9;padding:2px 6px;width:96px">' + statusHtml(r[2]) + '</td></tr>';
  }).join('');

  var inner = '<div style="font:13px/18px \'SimSun\',serif;background:#fff;padding:0 0 22px">' +
    '<div style="max-width:560px;margin:0 auto;padding:10px 12px 0">' +
      '<div style="text-align:center;font:16px/24px SimSun,serif;margin-bottom:6px">回来的人</div>' +
      '<div style="display:flex;align-items:center;justify-content:center;gap:4px;margin-bottom:8px">' +
        '<span style="color:#555">查找：</span><input id="retlist-q" placeholder="输入姓名 / 日期 / 状态" style="width:180px;height:20px;border:1px solid #999;padding:0 4px;font:12px SimSun,serif;outline:none">' +
        '<button type="button" id="retlist-go" style="height:22px;padding:0 8px;border:1px solid #999;background:#f0f0f0;cursor:pointer;font:12px SimSun,serif">查找</button>' +
        '<span id="retlist-count" style="margin-left:8px;color:#666">共 ' + ROWS.length + ' 人</span>' +
      '</div>' +
      '<table id="retlist-table" style="border-collapse:collapse;width:100%;font:13px SimSun,serif">' +
        '<tr><td style="border:1px solid #b9b9b9;padding:2px 6px;background:#f0f0f0;font-weight:bold">姓名</td><td style="border:1px solid #b9b9b9;padding:2px 6px;background:#f0f0f0;font-weight:bold">日期</td><td style="border:1px solid #b9b9b9;padding:2px 6px;background:#f0f0f0;font-weight:bold">状态</td></tr>' +
        rowsHtml +
      '</table>' +
      '<div style="margin-top:10px;color:#555;display:flex;justify-content:space-between">' +
        '<span>最后更新：<span id="retlist-updated">2008年11月29日</span></span>' +
        '<span id="retlist-refresh" style="color:#0000cc;text-decoration:underline;cursor:pointer">刷新名单</span>' +
      '</div>' +
    '</div>' +
  '</div>';

  var cache = P.cachePage({date:'2008年11月29日 23:41:06', url:'http://www.wuxi-xunren.cn/return.asp', keywords:'回来的人 名单', innerHtml:inner});

  function init(r){
    var q = r.querySelector('#retlist-q'), go = r.querySelector('#retlist-go'), tbl = r.querySelector('#retlist-table'), cnt = r.querySelector('#retlist-count');
    var trs = Array.prototype.slice.call(tbl.querySelectorAll('tr[data-name]'));
    function run(){
      var v = (q.value || '').trim();
      var n = 0;
      trs.forEach(function(tr){
        var hit = !v || tr.getAttribute('data-name').indexOf(v) >= 0 || tr.getAttribute('data-date').indexOf(v) >= 0 || tr.getAttribute('data-status').indexOf(v) >= 0;
        tr.style.display = hit ? '' : 'none'; if(hit) n++;
      });
      cnt.textContent = v ? ('找到 ' + n + ' 人') : ('共 ' + trs.length + ' 人');
    }
    go.addEventListener('click', run);
    q.addEventListener('keydown', function(e){ if(e.key === 'Enter'){ e.preventDefault(); run(); } });
    q.addEventListener('input', run);
    var rf = r.querySelector('#retlist-refresh');
    rf.addEventListener('click', function(){
      trs.forEach(function(tr){
        if(tr.getAttribute('data-name') === '苏雨'){
          tr.setAttribute('data-status','正在回来');
          tr.children[2].innerHTML = statusHtml('正在回来');
        }
      });
      r.querySelector('#retlist-updated').textContent = '2008年11月30日 00:37';
    });
  }

  var defs = [
    ['ep17_return_list', 17, 'http://cache.baidoo.com/c?m=9d78d513d9d431a94f9e9e697d1bc0161f4381132ba7'],
    ['ep19_return_list', 19, 'http://cache.baidoo.com/c?m=9d78d513d9d431a94f9e9e697d1bc0161f4381132ba7'],
    ['ep22_return_list', 22, 'http://cache.baidoo.com/c?m=9d78d513d9d431a94f9e9e697d1bc0161f4381132ba7'],
    ['ep24_return_list', 24, 'http://cache.baidoo.com/c?m=9d78d513d9d431a94f9e9e697d1bc0161f4381132ba7']
  ];
  QX.addPages(defs.map(function(d){
    return {id:d[0], ep:d[1], site:'回来的人', title:'回来的人 - 百喥快照', url:d[2], html:cache.html, init:init};
  }));
})();