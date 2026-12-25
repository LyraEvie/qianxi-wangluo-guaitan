(function(){
  var QX = window.QX = window.QX || {pages:[], byId:{}, byUrlOrder:[]};
  var S = "font:12px/18px 'SimSun','宋体',serif;color:#222;";
  var CHARS = '啊阿埃挨哎唉哀皑癌蔼矮艾碍爱隘鞍氨安俺按暗岸胺案肮昂盎凹敖熬翱袄傲奥懊澳芭捌扒叭吧笆八疤巴拔跋靶把耙坝霸罢爸白柏百摆佰败拜稗斑班搬扳般颁板版扮拌伴半办绊邦帮梆榜膀绑棒磅蚌镑傍谤苞胞包褒剥薄雹保堡饱宝抱报暴豹鲍爆杯碑悲卑北辈背贝钡倍狈备惫焙被奔苯本笨崩绷甭泵蹦迸逼鼻比鄙笔彼碧蓖蔽毕毙毖币庇痹闭敝弊必辟壁臂避陛鞭边编贬扁便变卞辨辩辫遍标彪膘表鳖憋别瘪彬斌濒滨宾摈兵冰柄丙秉饼炳病并玻菠播拨钵波博勃搏铂箔伯帛舶脖膊渤泊驳捕卜哺补埠不布步簿部怖擦猜裁材才财睬踩采彩菜蔡餐参蚕残惭惨灿苍舱仓沧藏操糙槽曹草厕策侧册测层蹭插叉茬茶查碴搽察岔差诧拆柴豺搀掺蝉馋谗缠铲产阐颤昌猖场尝常长偿肠厂敞畅唱倡超抄钞朝嘲潮巢吵炒车扯撤掣彻澈郴臣辰尘晨忱沉陈趁衬撑称城橙成呈乘程惩澄诚承逞骋秤吃痴持匙池迟弛驰耻齿侈尺赤翅斥炽充冲虫崇宠抽酬畴踌稠愁筹仇绸瞅丑臭初出橱厨躇锄雏滁除楚础储矗搐触处揣川穿椽传船喘串疮窗幢床闯创吹炊捶锤垂春椿醇唇淳纯蠢戳绰疵茨磁雌辞慈瓷词此刺赐次聪葱囱匆从丛凑粗醋簇促蹿篡窜摧崔催脆瘁粹淬翠村存寸磋撮搓措挫错搭达答瘩打大呆歹傣戴带殆代贷袋待逮怠耽担丹单郸掸胆旦氮但惮淡诞弹蛋当挡党荡档刀捣蹈倒岛祷导到稻悼道盗德得的蹬灯登等瞪凳邓堤低滴迪敌笛狄涤翟嫡抵底地蒂第帝弟递缔颠掂滇碘点典靛垫电佃甸店惦奠淀殿碉叼雕凋刁掉吊钓调跌爹碟蝶迭谍叠丁盯叮钉顶鼎锭定订丢东冬董懂动栋侗恫冻洞兜抖斗陡豆逗痘都督毒犊独读堵睹赌杜镀肚度渡妒端短锻段断缎堆兑队对墩吨蹲敦顿囤钝盾遁掇哆多夺垛躲朵跺舵剁惰堕蛾峨鹅俄额讹娥恶厄扼遏鄂饿恩而儿耳尔饵洱二壹贰叁肆伍陆柒捌玖拾佰仟万亿个';
  var rows = [];
  for(var i = 0; i < CHARS.length; i += 24){ rows.push(CHARS.slice(i, i + 24)); }
  var html = '<div style="' + S + 'background:#fff;min-height:660px">' +
    '<div style="background:#eef4fa;border-bottom:1px solid #b9cfe6;padding:7px 14px;color:#14569a;font-weight:bold">' +
      '<span style="font:bold 17px/22px SimSun,serif;color:#14569a;margin-right:24px">汉字宝典</span>' +
      ['首页','字典','词典','成语','字表','书法'].map(function(t){ return '<span style="margin-right:16px;font-weight:normal">' + t + '</span>'; }).join('') +
    '</div>' +
    '<div style="padding:14px 20px 24px">' +
      '<div style="text-align:center;font:bold 19px/27px SimSun,serif">常用汉字表（一级字3755个）</div>' +
      '<div style="text-align:center;color:#777;margin:5px 0 12px">发布：2008-06-11　来源：本站整理　点击：12764</div>' +
      '<div style="border-top:1px solid #ddd;padding-top:8px;font-weight:bold;color:#14569a">一级常用字（按拼音排列）</div>' +
      '<div style="margin-top:6px;line-height:24px;font-size:14px;letter-spacing:1px" id="hz-table">' +
        rows.map(function(r){ return '<div>' + r + '</div>'; }).join('') +
      '</div>' +
      '<div style="margin-top:16px;color:#777">汉字宝典 &copy; 2008　常用汉字表（一级字3755个）　仅供学习参考</div>' +
    '</div>' +
  '</div>';
  QX.addPages([{id:'ep13_hanzibaodian_3500', ep:13, site:'汉字宝典', title:'常用汉字表（一级字3755个） - 汉字宝典', url:'http://www.hanzibaodian.com/zibiao/3500.html', html:html}]);
})();