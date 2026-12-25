(function(){
  var QX = window.QX = window.QX || {pages:[], byId:{}, byUrlOrder:[]};
  var P = QX.tpl;
  var A = 'color:#0000cc;text-decoration:underline;cursor:pointer;';
  var pages = [];
  function add(p){ pages.push(p); }
  function setHtml(p, res){ p.html = res.html; if(res.init) p.init = res.init; return p; }

  /* 1. 百喥搜索：雾溪 失踪 */
  add(setHtml({
    id:'ep05_baidu_wuxi_search', ep:5, site:'百喥', title:'雾溪 失踪_百喥搜索',
    url:'http://www.baidoo.com/s?wd=%CE%ED%CF%AA+%CA%A7%D7%D9',
    searchMap:{'苏雨':'ep04_baidu_search','ping':'ep05_baidu_ping','陈志强':'ep05_baidu_chen','雾溪':'ep05_baidu_wuxi_search'}
  }, P.baiduSearch({
    q:'雾溪 失踪', count:'4,610',
    items:[
      {t:'雾川雾溪县近一月多人失踪 家属四处寻找_新闻中心_新浪网', go:'ep05_sina_article',
       d:'记者昨日从雾川省雾溪县有关部门获悉，近一个月来，该县已陆续有多户人家有人失踪，家属正在四处寻找……',
       u:'news.xinlang.com.cn/s/2008-11-21/091216620437.shtml　17K　2008-11-21', m:'百喥快照'},
      {t:'雾溪又不见了一个 这个月第九个了 - 雾川论坛 - 城市生活 - 雾川杂谈', go:'ep05_bbs_thread',
       d:'城关镇那边又一个 晚上出去倒垃圾就没回来 这个月第九个了',
       u:'bbs.jichuan.net/thread-28831-1-1.html　11K　2008-11-17', m:'百喥快照'},
      {t:'雾溪县失踪人数升至17人 家属自发组织搜寻_新闻中心_新浪网', go:'ep05_sina_17_cache',
       d:'截至11月18日，雾川省雾溪县已有17人失踪，家属已自发组织搜寻……',
       u:'news.xinlang.com.cn/s/2008-11-19/173840.shtml　15K　2008-11-19', m:'百喥快照'},
      {t:'雾溪县三名村民大雾中走失 搜救仍在进行_雾川新闻网',
       d:'11月8日，雾溪县柳湾村等地三名村民在大雾天气中走失，当地已组织人员搜救……',
       u:'www.jichuan-news.com/2008/1110/0912.html　9K　2008-11-10', m:'百喥快照'},
      {t:'雾溪吧_百喥贴吧', go:'ep01_tieba_wuxi',
       d:'【求助】雾溪最近到底怎么了 好几个人不见了……',
       u:'tieba.baidoo.com/f?kw=雾溪　2008-11-21', m:'百喥快照'}
    ],
    related:[{t:'雾溪 失踪 最新',go:'ep05_baidu_wuxi_search'},{t:'雾溪吧',go:'ep01_tieba_wuxi'},{t:'雾溪县寻人信息网',go:'wuxi_list'},{t:'陈志强寻人',go:'ep05_baidu_chen'}]
  })));
  pages[pages.length-1].searchMap = {'苏雨':'ep04_baidu_search','ping':'ep05_baidu_ping','陈志强':'ep05_baidu_chen','雾溪':'ep05_baidu_wuxi_search'};

  /* 2. 新浪文章：家属四处寻找 */
  add(setHtml({
    id:'ep05_sina_article', ep:5, site:'新朗新闻', title:'雾川雾溪县近一月多人失踪 家属四处寻找_新闻中心_新浪网',
    url:'http://news.xinlang.com.cn/s/2008-11-21/091216620437.shtml'
  }, P.sinaArticle({
    title:'雾川雾溪县近一月多人失踪 家属四处寻找',
    meta:'2008年11月21日 09:12　雾川晚报　记者 周平',
    paras:[
      '记者昨日从雾川省雾溪县有关部门获悉，近一个月来，该县已陆续有多户人家有人失踪，家属正在四处寻找，但至今没有任何消息。',
      '雾溪县地处雾川西部山区，境内多山，常年多雾。据当地居民介绍，入冬以来大雾天气增多，夜间能见度很低，镇上的人晚上大多不再出门。',
      '一位失踪者的家属告诉记者，家里人已经找遍了县城和附近几个乡镇，也去派出所报了案，但一直没有下落。',
      '目前，当地警方已介入调查，具体失踪人数和原因仍在进一步核实中。'
    ],
    comments:[
      {a:'雾溪人', d:'2008-11-21 09:40', t:'我们这儿最近晚上都没人敢出门了。'},
      {a:'过路人', d:'2008-11-21 10:05', t:'希望人都能平安回来。'}
    ]
  })));

  /* 3. 雾川论坛帖 */
  add(setHtml({
    id:'ep05_bbs_thread', ep:5, site:'雾川论坛', title:'雾溪又不见了一个 这个月第九个了 - 雾川论坛',
    url:'http://bbs.jichuan.net/thread-28831-1-1.html'
  }, P.bbsThread({
    forum:'雾川论坛', crumb:'城市生活 &gt; 雾川杂谈',
    title:'雾溪又不见了一个 这个月第九个了', author:'雾里看花', date:'2008-11-17 22:16', views:412,
    posts:[
      {a:'雾里看花', role:'楼主', score:128, d:'2008-11-17 22:16', t:'城关镇那边又一个 晚上出去倒垃圾就没回来 这个月第九个了。<br>听说家属找了两天两夜 一点消息都没有。'},
      {a:'山城老客', role:'注册会员', score:87, d:'2008-11-17 22:24', t:'真的假的 我姑妈家就在城关镇'},
      {a:'雾川在线', role:'注册会员', score:42, d:'2008-11-17 22:31', t:'晚上别出门了 最近雾太大了'},
      {a:'雾里看花', role:'楼主', score:128, d:'2008-11-17 22:40', t:'刚又听说柳湾村那边也有一个 大家晚上都当心点'}
    ]
  })));

  /* 4. 百喥快照：雾溪县失踪人数升至17人 */
  (function(){
    var inner = '<div style="font:12px/20px SimSun,serif;background:#fff;padding:12px 22px 26px">' +
      '<div style="text-align:center;font:bold 19px/27px SimSun,serif">雾溪县失踪人数升至17人 家属自发组织搜寻</div>' +
      '<div style="text-align:center;color:#666;margin:5px 0 12px">新朗网　2008年11月19日 17:38　来源：雾川时报</div>' +
      '<p style="margin:0 0 9px;text-indent:2em">本报讯 截至11月18日，雾川省雾溪县已有17人失踪，家属已自发组织搜寻。</p>' +
      '<p style="margin:0 0 9px;text-indent:2em">据家属介绍，失踪者均为当地居民，年龄从十几岁到六十多岁不等。最近的一起发生在11月17日晚，一名中年男子出门倒垃圾后没有再回家。</p>' +
      '<p style="margin:0 0 9px;text-indent:2em">雾溪县地处雾川西部山区，境内多山，常年多雾。入冬以来当地大雾天气明显增多，夜间能见度极低。</p>' +
      '<p style="margin:0 0 9px;text-indent:2em">目前，家属已自发在县城及周边乡镇张贴寻人启事，并分组进山搜寻。当地有关部门表示，正在全力开展调查和搜寻工作。</p>' +
      '<div style="border-top:1px dashed #ccc;margin-top:12px;padding-top:6px;color:#333">相关新闻：<br><a style="' + A + '">雾川雾溪县近一月多人失踪 家属四处寻找</a><br><a style="' + A + '">雾溪县三名村民大雾中走失 搜救仍在进行</a></div>' +
    '</div>';
    add(setHtml({
      id:'ep05_sina_17_cache', ep:5, site:'新朗新闻', title:'雾溪县失踪人数升至17人 家属自发组织搜寻_新闻中心_新浪网',
      url:'http://news.xinlang.com.cn/s/2008-11-19/173840.shtml'
    }, P.cachePage({date:'2008年11月19日 18:20:51', url:'http://news.xinlang.com.cn/s/2008-11-19/173840.shtml', keywords:'雾溪 失踪', innerHtml:inner})));
  })();

  /* 5. 百喥搜索：ping是什么 */
  add(setHtml({
    id:'ep05_baidu_ping', ep:5, site:'百喥', title:'ping是什么_百喥搜索',
    url:'http://www.baidoo.com/s?wd=ping%CA%C7%CA%B2%C3%B4',
    searchMap:{'苏雨':'ep04_baidu_search','ping':'ep05_baidu_ping','陈志强':'ep05_baidu_chen'}
  }, P.baiduSearch({
    q:'ping是什么', count:'1,380,000',
    items:[
      {t:'ping_百喥百科',
       d:'Ping是Windows系统下自带的一个可执行命令。利用它可以检查网络是否能够连通，用好它可以很好地帮助我们分析判定网络故障……',
       u:'baike.baidoo.com/view/5248.htm　26K　2008-10-08', m:'百喥快照'},
      {t:'ping到底是什么意思啊？_百喥知道',
       d:'问题：老听人说ping一下ping一下的 ping是什么？最佳答案：就是向对方的电脑发送一个数据包，看对方在不在线……',
       u:'zhidao.baidoo.com/question/18392044.html　2008-11-01', m:'百喥快照'},
      {t:'ping 命令使用详解_电脑报',
       d:'ping 是一个十分好用的 TCP/IP 工具，它主要用来检测网络连接是否正常……',
       u:'www.yesky.com/20040921/1856241.shtml　12K　2008-09-12', m:'百喥快照'}
    ],
    related:[{t:'ping命令',go:'ep05_baidu_ping'},{t:'ping是什么 意思',go:'ep05_baidu_ping'},{t:'陈志强寻人',go:'ep05_baidu_chen'}]
  })));

  /* 6. 百喥搜索：陈志强寻人 */
  add(setHtml({
    id:'ep05_baidu_chen', ep:5, site:'百喥', title:'陈志强寻人_百喥搜索',
    url:'http://www.baidoo.com/s?wd=%B3%C2%D6%BE%C7%BF%D1%B0%C8%CB',
    searchMap:{'苏雨':'ep04_baidu_search','ping':'ep05_baidu_ping','陈志强':'ep05_baidu_chen'}
  }, P.baiduSearch({
    q:'陈志强寻人', count:'1,260',
    items:[
      {t:'濮讳汉锡浜織寮', go:'ep05_chen_cache',
       d:'陈志强 寻人 雾溪县寻人信息网 陈志强，男，1980年5月生，雾川省雾溪县人，家住雾溪县城关镇……',
       u:'cache.baidoo.com/c?m=9d78d51349d431a94f9e9e697d1be0161f4381132ba7a3020fa38　2K　2008-11-21', m:'百喥快照'},
      {t:'寻人 我表哥陈志强11月3号出门就没回来_雾溪吧_百喥贴吧', go:'ep02_tieba_chen',
       d:'我表哥陈志强，11月3号晚上出门就没回来，家里人都急疯了。有谁在雾溪见过他麻烦楼下回我一声……',
       u:'tieba.baidoo.com/f?kz=512770318　2008-11-12', m:'百喥快照'},
      {t:'陈志强_百喥百科',
       d:'陈志强，男，1958年生，江南省人，高级工程师，长期从事水利工程设计工作……',
       u:'baike.baidoo.com/view/1682324.htm　8K　2008-08-19', m:'百喥快照'}
    ],
    related:[{t:'陈志强 雾溪',go:'ep05_baidu_chen'},{t:'雾溪 失踪',go:'ep05_baidu_wuxi_search'},{t:'雾溪县寻人信息网',go:'wuxi_list'}]
  })));
  pages[pages.length-1].searchMap = {'苏雨':'ep04_baidu_search','ping':'ep05_baidu_ping','陈志强':'ep05_baidu_chen'};

  /* 7. 百喥快照：雾溪县寻人信息网 陈志强启事 */
  (function(){
    var inner = '<div style="font:12px/18px SimSun,serif;background:#fff;min-height:520px">' +
      '<div style="background:#2b62a8;color:#fff;padding:8px 16px;border-bottom:3px solid #f0b400">' +
        '<div style="font:bold 22px/28px SimHei,sans-serif;letter-spacing:2px">雾溪县寻人信息网</div>' +
        '<div style="font-size:11px;color:#dbeaff;margin-top:2px">寻人寻亲公益平台　让每一个人都能回家</div>' +
      '</div>' +
      '<div style="background:#eaf1fb;border-bottom:1px solid #b6cbe6;padding:5px 16px;color:#003399">' +
        '<a href="#/p/wuxi_home" style="' + A + '">首页</a>　<a href="#/p/wuxi_list" style="' + A + '">寻人启事</a>　<a style="' + A + '">寻亲启事</a>　<a style="' + A + '">认领启事</a>　<a style="' + A + '">发布信息</a>　<a style="' + A + '">联系我们</a>' +
      '</div>' +
      '<div style="padding:10px 18px;color:#666">当前位置：<a href="#/p/wuxi_home" style="' + A + '">首页</a> &gt; <a href="#/p/wuxi_list" style="' + A + '">寻人启事</a> &gt; 陈志强</div>' +
      '<div style="margin:0 18px;border:1px solid #d5e0ef;padding:12px 16px">' +
        '<div style="text-align:center;font:bold 18px/26px SimHei,sans-serif;color:#1f4f8f">寻人启事</div>' +
        '<div style="text-align:center;color:#666;margin:4px 0 12px">发布时间：2008-11-14　浏览次数：3</div>' +
        '<div style="display:flex;gap:18px">' +
          '<div style="flex:1;line-height:23px;font-size:13px">' +
            '<div>陈志强，男，1980年5月生，雾川省雾溪县人，家住雾溪县城关镇。</div>' +
            '<div>身高约172厘米，偏瘦，短发。11月3日晚饭后出门，说是去镇上之后再也没有回来。</div>' +
            '<div>失踪时间：2008年11月3日晚。</div>' +
            '<div>失踪时衣着：黑色夹克，灰色裤子，黑色皮鞋。</div>' +
            '<div style="margin-top:8px">如有知情者，请与本网站联系。其表弟电话：137××××××××</div>' +
            '<div style="margin-top:10px;color:#555">雾溪县寻人信息网　2008年11月14日</div>' +
            '<div style="margin-top:6px;color:#c00000">状态：已回来</div>' +
          '</div>' +
          '<div data-chen-dl="1" data-chen-slot="1" title="点击尝试下载陈志强.jpg（需引用页）" style="width:128px;height:160px;flex:0 0 128px;border:1px solid #999;background:#f4f4f4;display:flex;flex-direction:column;align-items:center;justify-content:center;color:#888;cursor:pointer">' +
            '<span style="font-size:28px;color:#c00000;line-height:30px">×</span><span>照片</span>' +
          '</div>' +
        '</div>' +
      '</div>' +
      '<div style="margin:14px 18px 0;text-align:center;color:#888">雾溪县寻人信息网　主办：雾溪县寻人志愿者协会</div>' +
    '</div>';
    add(setHtml({
      id:'ep05_chen_cache', ep:5, site:'雾溪县寻人信息网', title:'寻人启事 陈志强 - 雾溪县寻人信息网',
      url:'http://cache.baidoo.com/c?m=9d78d51349d431a94f9e9e697d1be0161f4381132ba7a3020fa38'
    }, P.cachePage({date:'2008年11月21日 3:14:15', url:'http://www.wuxixunren.gov.cn/xr/2008/1114/089.html', keywords:'陈志强 寻人', innerHtml:inner})));
  })();

  /* 8. 乱码缓存页 */
  (function(){
    var g = [];
    for(var i=0;i<18;i++){
      g.push('0016060600602008601160216031415' + (i%7) + '000:00　woootr1moomoooomo　olooo.htpl/moomoooomo　' + (i%3?'锟斤拷烫烫烫':'屯屯屯'));
    }
    var inner = '<div style="font:13px/20px \'Courier New\',monospace;background:#fff;padding:14px 16px;color:#000">' + g.join('<br>') + '</div>';
    add(setHtml({
      id:'ep05_chen_glitch_cache', ep:5, site:'百喥快照', title:'寻人启事 陈志强 - 百喥快照',
      url:'http://cache.baidoo.com/c?m=9fa38e1c2b7'
    }, P.cachePage({date:'2008年11月21日 3:14:15', url:'http://www.wuxixunren.gov.cn/xr/2008/1114/089.html', keywords:'陈志强', innerHtml:inner})));
  })();

  /* 9. 雾溪吧求助帖（第5集完整楼层） */
  add(setHtml({
    id:'ep05_tieba_wuxi_post', ep:5, site:'百喥贴吧', title:'【求助】雾溪最近到底怎么了 好几个人不见了_雾溪吧_百喥贴吧',
    url:'http://tieba.baidoo.com/f?kz=7213'
  }, P.tiebaPost({
    bar:'雾溪吧', count:['312','4087'],
    title:'【求助】雾溪最近到底怎么了 好几个人不见了',
    floors:[
      {a:'雾溪小妖精', d:'2008-11-20 20:13', t:'我表弟十一月五号晚上出门倒垃圾到现在没回来 报警了警察说在找 这一个月光我们城关镇就少了四五个 到底怎么回事啊'},
      {a:'222.183.41.*', d:'2008-11-20 20:31', t:'沙发 同问 我隔壁单元的老太太也不见了'},
      {a:'城关小胖', d:'2008-11-20 20:44', t:'我们村也有人失踪了'},
      {a:'218.75.102.*', d:'2008-11-20 20:58', t:'楼主是雾溪哪的'},
      {a:'雾溪小妖精', d:'2008-11-20 21:06', t:'回4楼 城关的'},
      {a:'阿Q的春天', d:'2008-11-20 21:41', t:'晚上别出门 雾太大了 我妈现在天一黑就不让我出去'},
      {a:'61.139.8.*', d:'2008-11-20 22:03', t:'新闻都上了 新朗上有'},
      {a:'58.42.242.*', d:'2008-11-20 23:37', t:'是“离开”的，那不是他。'},
      {a:'蓝色雨', d:'2008-11-21 00:17', t:'求真相'},
      {a:'203.0.113.*', d:'2008-11-21 03:14', t:'我知道他们都在哪里，他们都在锟斤拷锟斤拷烫烫烫屯屯屯'},
      {a:'二中小胖', d:'2008-11-21 07:52', t:'楼上什么东西 乱码了'},
      {a:'218.75.102.*', d:'2008-11-21 08:05', t:'听到“我在”，就不要再问了。'}
    ]
  })));

  QX.addPages(pages);
})();