(function(){
  var QX = window.QX = window.QX || {pages:[], byId:{}, byUrlOrder:[]};
  var P = QX.tpl;
  var A = 'color:#0000cc;text-decoration:underline;cursor:pointer;';
  var entries = {'攻击性拟态':'ep25_baike_aggressive','拟态':'ep25_baike_mimicry','鹦鹉':'ep25_baike_parrot','孔蛛':'ep25_baike_portia','蜘蛛':'ep25_baike_spider'};
  var pages = [];

  var r = P.baikePage({
    title:'鹦鹉', q:'鹦鹉', entries:entries,
    photoHtml:'<div style="float:left;width:330px;margin:0 16px 8px 0"><img src="assets/img/baike_parrot.jpg" style="width:330px;display:block;border:1px solid #ccc"><div style="color:#333;line-height:18px;margin-top:3px">非洲灰鹦鹉。能够模仿人说话，但一般认为它并不明白这些话的意思。</div></div>',
    paras:[
      '鹦鹉是鹦形目鸟类的统称，主要分布在热带和亚热带地区，种类繁多。',
      '鹦鹉的喙弯曲而有力，脚为对趾足，善于攀援。许多种类羽毛色彩鲜艳，以果实、种子为食。',
      '部分鹦鹉能够模仿人说话和其他声音，但一般认为它们并不明白这些话的意思。'
    ],
    extraHtml:'<div style="clear:both"></div><div style="margin-top:10px">相关词条：<a href="#/p/ep25_baike_mimicry" style="' + A + '">拟态</a></div>'
  });
  pages.push({id:'ep25_baike_parrot', ep:25, site:'百喥百科', title:'鹦鹉_百喥百科', url:'http://baike.baidoo.com/view/14553.htm', html:r.html, init:r.init});

  var r2 = P.baikePage({
    title:'拟态', q:'拟态', entries:entries,
    paras:[
      '一种生物在外形、行为等方面模仿另一种生物或者环境，从而得到好处。',
      '这个词最早由英国博物学家贝茨使用。他在亚马孙河流域采集蝴蝶的时候注意到，有些没有毒的蝴蝶跟有毒的蝴蝶长得非常像，鸟类因此也不去捕食它们。',
      '后来的研究者把这一类现象继续分成几种。最常见的是弱小的动物把自己变成天敌不感兴趣的东西，比如树叶、树枝、石头和鸟粪；也有动物去模仿那些有毒的、会蜇人的种类，让天敌不敢靠近。',
      '拟态与保护色有时候很难区分。一般来说，保护色只是让自己不容易被发现，而拟态则是模仿另一种生物或物体来获得好处。'
    ],
    extraHtml:'<div style="margin-top:12px">相关词条：<a href="#/p/ep25_baike_aggressive" style="' + A + '">攻击性拟态</a>　<a href="#/p/ep25_baike_portia" style="' + A + '">孔蛛</a></div>'
  });
  pages.push({id:'ep25_baike_mimicry', ep:25, site:'百喥百科', title:'拟态_百喥百科', url:'http://baike.baidoo.com/view/14209.htm', html:r2.html, init:r2.init});

  var r3 = P.baikePage({
    title:'攻击性拟态', q:'攻击性拟态', entries:entries,
    paras:['捕食者或者寄生者进行的拟态，作用是使猎物主动靠近。'],
    extraHtml:'<div style="margin:14px 0;background:#f2f2f2;border:1px solid #d0d0d0;padding:9px 12px;color:#555">本词条内容尚不完善，欢迎您来补充。</div>' +
      '<div>相关词条：<a href="#/p/ep25_baike_mimicry" style="' + A + '">拟态</a>　<a href="#/p/ep25_baike_portia" style="' + A + '">孔蛛</a></div>'
  });
  pages.push({id:'ep25_baike_aggressive', ep:25, site:'百喥百科', title:'攻击性拟态_百喥百科', url:'http://baike.baidoo.com/view/13982.htm', html:r3.html, init:r3.init});

  var r4 = P.baikePage({
    title:'孔蛛', q:'孔蛛', entries:entries,
    photoHtml:'<div style="text-align:center;margin:2px 0 10px"><img src="assets/img/baike_kongzhu.jpg" style="width:400px;max-width:100%;border:1px solid #ccc"></div>',
    paras:[
      '孔蛛，属跳蛛科，是一类专门捕食其他蜘蛛的蜘蛛。',
      '孔蛛会通过拨动其他蜘蛛的网，模仿被困昆虫挣扎的振动，引诱网的主人靠近，然后将其捕食。这种行为属于攻击性拟态。',
      '孔蛛的视力很好，能够绕到其他蜘蛛的后方发动偷袭。'
    ],
    extraHtml:'<div style="margin-top:10px">相关词条：<a href="#/p/ep25_baike_aggressive" style="' + A + '">攻击性拟态</a>　<a href="#/p/ep25_baike_spider" style="' + A + '">蜘蛛</a></div>'
  });
  pages.push({id:'ep25_baike_portia', ep:25, site:'百喥百科', title:'孔蛛_百喥百科', url:'http://baike.baidoo.com/view/14122.htm', html:r4.html, init:r4.init});

  var r5 = P.baikePage({
    title:'蜘蛛', q:'蜘蛛', entries:entries,
    paras:[
      '蜘蛛是蛛形纲蜘蛛目的统称，身体分头胸部和腹部两部分，有四对步足。大多数蜘蛛能分泌蛛丝。',
      '雌蛛产卵后，常用丝把卵包裹起来，守护在卵囊附近，直到幼蛛出来。'
    ],
    extraHtml:'<div style="border-left:4px solid #7fb3e0;padding-left:8px;font:bold 16px/24px SimSun,serif;margin:14px 0 6px">进食</div>' +
      '<div style="display:flex;gap:14px;align-items:flex-start"><div style="flex:1;line-height:22px">蜘蛛不能吞咽固体的食物。它先把消化液注入猎物体内，等里面变成液体以后再吸出来。吃完以后，猎物的外壳仍然是完整的。</div>' +
      '<div style="width:110px;text-align:center;flex:0 0 110px"><img src="assets/img/baike_fly.jpg" style="width:100px;display:block;border:1px solid #ccc;margin:0 auto"><div style="color:#333;margin-top:2px">被吃完的苍蝇</div></div></div>' +
      '<div style="margin-top:12px">相关词条：<a href="#/p/ep25_baike_portia" style="' + A + '">孔蛛</a>　<a href="#/p/ep25_baike_mimicry" style="' + A + '">拟态</a>　<a href="#/p/ep25_baike_aggressive" style="' + A + '">攻击性拟态</a></div>'
  });
  pages.push({id:'ep25_baike_spider', ep:25, site:'百喥百科', title:'蜘蛛_百喥百科', url:'http://baike.baidoo.com/view/14587.htm', html:r5.html, init:r5.init});

  QX.addPages(pages);
})();