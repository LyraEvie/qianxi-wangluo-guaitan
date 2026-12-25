(function(){
  var QX = window.QX = window.QX || {pages:[], byId:{}, byUrlOrder:[]};
  var P = QX.tpl;
  var S = "font:12px/18px 'SimSun','宋体',serif;color:#222;";
  var A = 'color:#0000cc;text-decoration:underline;cursor:pointer;';
  var pages = [];

  var sr = P.baiduSearch({
    q:'霿魖', count:'3',
    items:[
      {t:'GBK 汉字编码表 9F00-9FFF 区 - 天穹软件站',
       d:'……霿 魖 龖 龗 龘 齉 齾 龘 龖 龗 龕 龓 龍 龑 龒 龔 龕……',
       u:'www.skysoft-dl.com/soft/gbk-9f.htm　41K　2008-06-02', m:'百喥快照'},
      {t:'五笔字型 生僻字 编码大全（雨部）',
       d:'……霪 fcbh　霁 fyjj　霸 fcef……',
       u:'www.wubizhijia.com/wubi/shengpi-yu.htm　18K　2008-11-30', m:'百喥快照'},
      {t:'康熙字典 戊集下 雨部 扫描版 第27页',
       d:'……霿……',
       u:'www.gujitushuguan.com/kangxi/yu/027.htm　3K　2008-03-15', m:'百喥快照'}
    ],
    related:[{t:'雾',go:'ep01_baidu_2'},{t:'霾',go:'ep12_baidu_meng'},{t:'生僻字',go:'ep12_baidu_meng'},{t:'五笔 生僻字',go:'ep12_baidu_meng'}]
  });
  pages.push({id:'ep12_baidu_meng', ep:12, site:'百喥', title:'霿魖_百喥搜索', url:'http://www.baidoo.com/s?wd=%F6%F7%F6%F7', html:sr.html, init:sr.init});

  var dictHtml = function(o){
    return '<div style="' + S + 'background:#fff;min-height:660px">' +
      '<div style="background:#f4f4f4;border-bottom:1px solid #c9c9c9;padding:7px 10px">' +
        ['拼音检字','笔画检字','说文解字','康熙字典','留言本'].map(function(t){ return '<a style="' + A + ';margin-right:16px">' + t + '</a>'; }).join('') +
      '</div>' +
      '<div style="margin:14px 22px 0;border:1px solid #c9c9c9;padding:14px 18px 18px;min-height:330px">' +
        '<div style="display:flex;gap:20px;align-items:flex-start">' +
          '<div style="width:100px;height:100px;flex:0 0 100px;position:relative;border:1px solid #d00000">' +
            '<div style="position:absolute;left:0;right:0;top:50%;border-top:1px solid #d00000"></div>' +
            '<div style="position:absolute;top:0;bottom:0;left:50%;border-left:1px solid #d00000"></div>' +
            '<div style="position:absolute;left:0;right:0;top:0;bottom:0;display:flex;align-items:center;justify-content:center;font:52px/52px \'SimSun\',serif;color:#111">' + o.char + '</div>' +
          '</div>' +
          '<div style="line-height:24px">' +
            '<div style="color:#d00000;font:15px/24px SimSun,serif">拼音：' + o.pinyin + '</div>' +
            '<div>' + o.meta + '</div>' +
            '<div>五笔86：　　仓颉：　　四角号码：</div>' +
          '</div>' +
        '</div>' +
        '<div style="margin-top:10px"><span style="color:#14569a;font-size:14px;font-weight:bold">基本解释</span><div style="border-top:1px dotted #b5b5b5;margin:2px 0 6px"></div>' +
          '<div style="line-height:26px">' + o.basic + '</div></div>' +
        '<div style="margin-top:10px"><span style="color:#14569a;font-size:14px;font-weight:bold">古籍解释</span><div style="border-top:1px dotted #b5b5b5;margin:2px 0 6px"></div>' +
          '<div style="line-height:26px">' + o.classic + '</div></div>' +
      '</div>' +
      '<div style="margin:14px 22px 0;color:#666">千字典 版权所有 2005-2008　本站内容来源于公开古籍，仅供学习参考</div>' +
    '</div>';
  };

  pages.push({id:'ep12_dict_meng', ep:12, site:'千字典', title:'霿 基本解释 - 千字典', url:'http://www.qianzidian.com/zidian/meng.html', html:dictHtml({
    char:'霿', pinyin:'méng　mèng', meta:'部首：雨　部外笔画：9　总笔画：17',
    basic:'① 天色昏暗，不明。<br>② 同“雾”。雾。',
    classic:'《说文解字》：霿，天气下地不应曰霿。霿，晦也。从雨，瞀声。'
  })});
  pages.push({id:'ep12_dict_xu', ep:12, site:'千字典', title:'魖 基本解释 - 千字典', url:'http://www.qianzidian.com/zidian/xu.html', html:dictHtml({
    char:'魖', pinyin:'xū', meta:'总笔画：21',
    basic:'① 古代传说中的一种怪物。',
    classic:'《说文解字》：魖，耗神也。'
  })});

  QX.addPages(pages);
})();