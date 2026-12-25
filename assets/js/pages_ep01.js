(function(){
var QX = window.QX = window.QX || {pages:[], byId:{}, byUrlOrder:[]};
var S = "font:12px/18px SimSun,'宋体',serif;color:#000;";
var A = 'color:#0000cc;text-decoration:underline;cursor:pointer;';

/* 页面里的链接必须带 data-href：引擎的 click 靠它决定"点完去哪儿"
   （只写 style 的 <a> 点了什么都不会发生——第一版全片就卡在这一条上）。 */
function link(id, text, href, extra) {
  return '<a id="' + id + '"' + (href ? ' data-href="' + href + '"' : '') +
         ' style="' + A + (extra || '') + '">' + text + '</a>';
}

/* ---- 17137 门户首页（t=67，原片只记"链接密集，未逐条抄录"） ---- */
var URL_17137 = 'http://www.17137.com/';
var URL_NEWS  = 'http://news.17137.com/content/2008-11-21/20081121093012345.shtml';

/* 这一集要打开的每一页。常量写在一处，剧本里的 go / 链接的 data-href
   都从这里取——网址写错一个字，观众看到的就是一页空白。 */
var URL_BAIDU    = 'http://www.baidoo.com/';
var URL_BAIDU1   = 'http://www.baidoo.com/s?wd=%C4%A7%BD%E7%CA%C0%BD%E7%B0%C9';
var URL_BAIDU2   = 'http://www.baidoo.com/s?wd=%CE%ED%CF%AA+%CA%A7%D7%D9';
var URL_TIEBA1   = 'http://tieba.baidoo.com/f?kw=%C4%A7%BD%E7%CA%C0%BD%E7';
var URL_POST_A   = 'http://tieba.baidoo.com/f?kz=518102395';
var URL_POST_B   = 'http://tieba.baidoo.com/f?kz=518102395&pn=1';
var URL_POST_C   = 'http://tieba.baidoo.com/f?kz=518102395&pn=2';
var URL_SINA     = 'http://news.xinlang.com.cn/';
var URL_SINA_ART = 'http://news.xinlang.com.cn/s/2008-11-21/091216620437.shtml';
var URL_TWUXI    = 'http://tieba.baidoo.com/f?kw=%CE%ED%CF%AA';
var URL_WPOST    = 'http://tieba.baidoo.com/f?kz=518047213';

var PG_17137 =
  '<div style="' + S + 'background:#fff">' +
    '<img src="assets/img/17137_banner.jpg" style="display:block;width:100%">' +
    '<div style="background:#f5f5f5;border-bottom:1px solid #ccc;padding:3px 10px;color:#333">' +
      '首页　新闻中心　网游资料　新游频道　网页游戏　单机游戏　电视游戏　小游戏　社区</div>' +
    '<div style="display:flex;padding:8px 10px;gap:8px">' +
      '<img src="assets/img/17137_ad_left.jpg" style="width:56px;height:auto;align-self:flex-start;border:1px solid #ddd">' +
      '<div style="flex:1.6">' +
        '<div style="border:1px solid #ddd;padding:6px 8px">' +
          '<div style="font:bold 15px/20px SimSun,serif;color:#d40000">' +
            link('lk-qqfc', '《QQ飞车》告别单身新版上线 情侣系统正式开放', URL_NEWS) + '</div>' +
          '<div style="color:#666;margin-top:3px">2008-11-21 09:30　来源：17137.com　作者：小鱼</div>' +
          '<div style="color:#333;margin-top:6px">' +
            '腾迅旗下休闲竞速网游《QQ飞车》今日迎来"告别单身"版本更新。新版本最大的亮点是' +
            '全新的情侣系统：两名互为好友的玩家，从今天起可以在游戏中正式"结婚"了。</div>' +
        '</div>' +
        '<div style="margin-top:6px;line-height:20px">' +
          '· <a style="' + A + '">魔兽世界巫妖王之怒 国服何时开</a><br>' +
          '· <a style="' + A + '">年末网游大作 谁与争锋</a><br>' +
          '· <a style="' + A + '">虚拟货币交易征 20% 个税 玩家怎么看</a><br>' +
          '· <a style="' + A + '">三十张最传神的 Cosplay</a><br>' +
          '· <a style="' + A + '">QQ飞车漂移技巧大全（新手必看）</a>' +
        '</div>' +
      '</div>' +
      '<div style="width:220px">' +
        '<div style="border:1px solid #ddd">' +
          '<div style="background:#eef4ff;padding:3px 6px;color:#003399;font-weight:bold">新闻排行</div>' +
          '<div style="padding:5px 6px;line-height:19px;color:#333">' +
            '1. 魔兽世界巫妖王之怒国服何时开<br>' +
            '2. 虚拟货币交易征20%个税<br>' +
            '3. QQ飞车告别单身新版上线<br>' +
            '4. 年末网游大作谁与争锋<br>' +
            '5. 三十张最传神的Cosplay' +
          '</div>' +
        '</div>' +
        '<div style="border:1px solid #ddd;margin-top:6px;padding:6px">' +
          '<div style="color:#d40000;font-weight:bold">新游期待榜</div>' +
          '<div style="line-height:19px;color:#333;margin-top:3px">' +
            '剑网3　永恒之塔<br>巫妖王之怒　星尘传说</div>' +
        '</div>' +
      '</div>' +
    '</div>' +
    '<div style="border-top:1px solid #ccc;padding:4px 10px;color:#888">' +
      '关于我们 | 广告服务 | 联系方式 | 招聘信息　©2008 17137.com</div>' +
  '</div>';

/* ---- 17137 新闻正文（t=74–77） ---- */
var PG_NEWS =
  '<div style="' + S + 'background:#fff">' +
    '<div style="background:#ffcc00;padding:5px 10px;border-bottom:2px solid #e89400">' +
      '<span style="font:bold 18px/22px SimSun,serif;color:#d40000">17137</span>' +
      '<span style="color:#7a4b00;margin-left:6px">.COM 新闻中心</span></div>' +
    '<div style="background:#f5f5f5;border-bottom:1px solid #ccc;padding:3px 10px;color:#333">' +
      '17137首页　新闻　新游　论坛　博客　视频　下载</div>' +
    '<div style="padding:10px 14px">' +
      '<div style="font:bold 18px/24px SimSun,serif;text-align:center">' +
        '《QQ飞车》告别单身新版上线 情侣系统正式开放</div>' +
      '<div style="text-align:center;color:#666;margin:6px 0 10px">' +
        '2008-11-21 09:30　来源：17137.com　作者：小鱼</div>' +
      '<div style="line-height:21px;color:#000">' +
        '<p style="margin:0 0 8px">腾迅旗下休闲竞速网游《QQ飞车》今日迎来"告别单身"版本更新。' +
          '新版本最大的亮点是全新的情侣系统：两名互为好友的玩家，从今天起可以在游戏中正式"结婚"了。</p>' +
        '<p style="margin:0 0 8px;color:#d40000;font-weight:bold">游戏里也能结婚</p>' +
        '<p style="margin:0 0 8px">据官方介绍，满足条件的男女玩家可以向对方发出求婚邀请，' +
          '对方同意后即可前往"爱情教堂"登记，系统会为两人颁发专属的结婚证书和情侣戒指，' +
          '并在全服公告祝福。</p>' +
        '<div style="border:1px solid #ccc;background:#0b1a3a;color:#9fc3ff;height:120px;' +
          'display:flex;align-items:center;justify-content:center;margin:8px 0">' +
          '［游戏截图］爱情教堂 · 爱情教堂内景</div>' +
        '<p style="margin:0 0 8px;color:#333">据悉，本次更新还加入了双人坐骑、情侣任务与' +
          '情侣专属赛道。已经结婚的玩家在比赛中会获得额外的亲密度加成。</p>' +
      '</div>' +
      '<div style="border-top:1px dashed #ccc;margin-top:10px;padding-top:6px;color:#333;line-height:19px">' +
        '<b>相关新闻：</b><br>' +
        '<a style="' + A + '">QQ飞车新赛车曝光 全新外观抢先看</a>　' +
        '<a style="' + A + '">QQ飞车S联赛冬季赛报名开始</a><br>' +
        '<a style="' + A + '">QQ飞车漂移技巧大全（新手必看）</a>　' +
        '<a style="' + A + '">玩家自制 QQ飞车婚礼视频</a>' +
      '</div>' +
    '</div>' +
  '</div>';

/* 2008 真 logo：百喥熊掌 GIF 是 Wayback 原始素材，新浪 sina.com.cn 从存档渲染图裁出。
   这是用户铁律"用真素材、不猜画"的落点——logo 用真图，正文仍代码渲染。 */
var LOGO_BAIDU = 'assets/img/logo-baiqu-2008.png';
var LOGO_SINA  = 'assets/img/logo-sina-2008.png';

/* ---- 百喥首页（t=117 地址栏 www.baidoo.com） ---- */
var PG_BAIDU =
  '<div style="' + S + 'background:#fff;text-align:center;padding-top:60px">' +
    '<div style="text-align:center"><img src="' + LOGO_BAIDU + '" style="width:270px;height:81px;image-rendering:auto"></div>' +
    '<div style="margin:16px auto 0;width:420px;border:2px solid #7f9db9;display:flex">' +
      '<input id="bd-q" type="text" style="flex:1;border:0;outline:0;padding:3px 6px;font:12px SimSun,serif;min-width:0" autocomplete="off">' +
      '<div id="bd-go" style="width:78px;background:#eef4ff;border-left:1px solid #7f9db9;' +
        'line-height:22px;color:#003399">百喥一下</div>' +
    '</div>' +
    '<div style="margin-top:10px;color:#333">' +
      '<a style="' + A + '">新闻</a>　<a style="' + A + '">网页</a>　' +
      '<a style="' + A + '">贴吧</a>　<a style="' + A + '">知道</a>　' +
      '<a style="' + A + '">MP3</a>　<a style="' + A + '">图片</a></div>' +
    '<div style="margin-top:80px;color:#888">©2008 Baiquu</div>' +
  '</div>';

/* ---- 百喥搜索结果（t=124 / t=214，两套结果共用一套排版） ---- */
function baiduResults(q, count, items, related) {
  var rows = items.map(function (r, i) {
    return '<div style="margin-bottom:14px">' +
      '<div style="font:16px/22px SimSun,serif">' + link(r.id || ('lk-r' + i), r.t, r.href) + '</div>' +
      '<div style="color:#333;line-height:19px;margin-top:2px">' + r.d + '</div>' +
      '<div style="color:#008000;line-height:18px">' + r.u +
        '　<span style="color:#666">' + r.m + ' - <a style="' + A + '">百喥快照</a></span></div>' +
      '</div>';
  }).join('');
  return '<div style="' + S + 'background:#fff;padding:0 0 10px">' +
    '<div style="border-bottom:1px solid #ccc;padding:6px 10px;display:flex;align-items:center;gap:8px">' +
      '<img src="' + LOGO_BAIDU + '" style="width:100px;height:30px">' +
      '<div style="flex:1;border:1px solid #7f9db9;padding:3px 6px;max-width:380px">' + q + '</div>' +
      '<div style="border:1px solid #7f9db9;background:#eef4ff;padding:3px 12px">百喥一下</div>' +
    '</div>' +
    '<div style="padding:4px 10px;color:#666">百喥一下，找到相关网页约 ' + count +
      ' 篇，用时 0.001 秒</div>' +
    '<div style="padding:0 10px">' + rows + '</div>' +
    '<div style="padding:6px 10px;border-top:1px dashed #ccc;color:#333">' +
      '<b>相关搜索：</b>' + related.join('　') + '</div>' +
    '<div style="padding:4px 10px;color:#888">©2008 Baiqu 使用百喥前必读</div>' +
  '</div>';
}

var PG_BAIDU_1 = baiduResults('魔界世界吧', '1,860,000', [
  { t: '魔界世界_百喥百科', m: '2008-11-02',
    d: '《魔界世界》是一款大型多人在线角色扮演游戏，玩家可以在游戏中扮演联盟或部落的一员……',
    u: 'baike.baidoo.com/view/2208.htm　48K' },
  { t: '魔界世界中国官方网站', m: '2008-11-20',
    d: '魔界世界 新闻公告 游戏资料 下载中心 账号管理 客服中心……',
    u: 'www.mojie-china.com.cn/　22K' },
  { t: '魔界世界吧_百喥贴吧', m: '2008-11-21', id: 'lk-tieba1', href: URL_TIEBA1,
    d: '魔界世界吧 主题数：1250873 帖子数：19870211 魔界世界吧吧规 今晚卡拉兹又灭了 求个靠谱的MT……',
    u: 'tieba.baidoo.com/f?kw=……' },
  { t: '17137魔界世界专区_网游频道', m: '2008-11-21',
    d: '魔界世界专区 卡拉兹攻略 职业心得 插件下载 截图壁纸……',
    u: 'www.17137.com/　31K' }
], ['魔界世界', '魔界世界吧', '卡拉兹 攻略', '魔界世界 插件', 'WLK']);

/* ---- 贴吧列表页（t=131 魔界世界吧 / t=218 雾溪吧） ---- */
function tiebaList(name, posts, opts) {
  opts = opts || {};
  var rows = posts.map(function (p, i) {
    if (typeof p === 'string') {
      /* 雾溪吧那三条：标题不可辨认，原片就是这样 */
      return '<tr><td style="padding:2px 4px">' + p + '</td>' +
        '<td style="text-align:center;color:#333">' + (p.length + 12) + '</td>' +
        '<td style="text-align:center;color:#333">0</td>' +
        '<td style="color:#333">' + (opts.author || '221.10.77.*') + '</td>' +
        '<td style="color:#333">' + (opts.date || '11-20') + '</td></tr>';
    }
    return '<tr><td style="padding:2px 4px">' + link(p.id || ('lk-p' + i), p.t, p.href) + '</td>' +
      '<td style="text-align:center;color:#333">' + (p.c || 0) + '</td>' +
      '<td style="text-align:center;color:#333">' + (p.v || 1) + '</td>' +
      '<td style="color:#333">' + p.a + '</td>' +
      '<td style="color:#333">' + p.d + '</td></tr>';
  }).join('');
  return '<div style="' + S + 'background:#fff">' +
    '<div style="background:#eef4ff;border-bottom:1px solid #ccc;padding:5px 10px;color:#333">' +
      '百喥贴吧 &gt; 游戏 &gt; <b>' + name + '</b></div>' +
    '<div style="padding:6px 10px;color:#333">' +
      '吧主：' + (opts.master || '暴风城卫兵') +
      '　　<a style="' + A + '">贴吧公告</a> | ' +
      '<a style="' + A + '">申请吧主</a> | <a style="' + A + '">贴吧投诉</a></div>' +
    '<table style="width:100%;border-collapse:collapse;font-size:12px">' +
      '<tr style="background:#f0f0f0;color:#333">' +
        '<td style="padding:3px 4px;border:1px solid #ddd">主题</td>' +
        '<td style="width:44px;text-align:center;border:1px solid #ddd">回复</td>' +
        '<td style="width:44px;text-align:center;border:1px solid #ddd">点击</td>' +
        '<td style="width:110px;border:1px solid #ddd">作者</td>' +
        '<td style="width:64px;border:1px solid #ddd">最后回复</td></tr>' +
      rows +
    '</table>' +
    '<div style="padding:8px 10px;color:#333">' +
      '<a style="' + A + '">1</a>　<a style="' + A + '">2</a>　' +
      '<a style="' + A + '">3</a>　<a style="' + A + '">下一页</a></div>' +
  '</div>';
}

var PG_TIEBA1 = tiebaList('魔界世界吧', [
  { t: '关于近期盗号贴的处理办法', a: '暴风城卫兵', d: '11-20', c: 37, v: 812 },
  { t: '魔界世界吧吧规 发帖前必看（11月修订）', a: '暴风城卫兵', d: '11-21', c: 12, v: 2044 },
  { t: '卡拉兹全BOSS打法 新手MT必看 图文版', a: '~老坦克', d: '11-21', c: 268, v: 19302 },
  { t: 'WL国服到底什么时候开啊 等得花都谢了', a: '218.18.6.*', d: '11-21', c: 96, v: 3411 },
  { t: '晒晒我刚出的橙色武器', a: '小法师', d: '11-21', c: 54, v: 2871 },
  { t: '贾君鹏你妈妈喊你回家吃饭', a: '222.47.11.*', d: '11-21', c: 1203, v: 80213 },
  { t: '今晚卡拉兹又灭了 求个靠谱的MT', a: '~法师の泪', d: '11-21', c: 88, v: 1904 },
  { t: '暗影之月 联盟 卡拉兹一直进不去 求好心人带', id: 'lk-post1', href: URL_POST_A,
    a: '~萌萌の小法', d: '11-21', c: 7, v: 236 },
  { t: '盗号的死全家 我的70级号被洗了', a: '伤心の猎人', d: '11-21', c: 203, v: 5120 },
  { t: '第一次进团就被骂了 心里难受', a: '小德不哭', d: '11-21', c: 31, v: 780 },
  { t: '70级了还在打卡拉兹的进来报个到', a: '~老坦克', d: '11-21', c: 412, v: 9203 },
  { t: '有没有一起去网吧通宵的 城东的', a: '小法师', d: '11-21', c: 19, v: 402 },
  { t: 'LZ是个好人', a: '218.75.102.*', d: '11-21', c: 3, v: 88 },
  { t: '求个暗影之月部落的公会 每天晚上都在线', a: '兽人永不为奴', d: '11-21', c: 26, v: 611 },
  { t: '新人求问 天赋怎么点', a: '~老坦克', d: '11-21', c: 44, v: 1201 }
]);

var PG_TIEBA_WUXI = tiebaList('雾溪吧', [
  { t: '锟斤拷烫烫烫，屯屯屯屯屯', id: 'wx-p0', href: URL_WPOST, a: '221.10.77.*',
    d: '11-20', c: 4, v: 218 },
  '烫烫烫 屯屯屯 锟斤拷锟斤拷',
  '□□□□□□，鎢賊灤'
], { master: '（暂无）', author: '221.10.77.*', idp: 'wx' });

/* ---- 贴吧帖子页（楼层通用） ---- */
function tiebaPost(title, sub, floors, opts) {
  opts = opts || {};
  var body = floors.map(function (f, i) {
    var id = f.id ? ' id="' + f.id + '"' : '';
    var isOp = i === 0;
    return '<div' + id + ' style="border-bottom:1px solid #e5e5e5;padding:8px 10px">' +
      '<div style="color:#333">' +
        '<b style="color:#0000cc">' + f.a + '</b>' +
        (f.d ? '　<span style="color:#666">' + f.d + '</span>' : '') +
        '<span style="float:right;color:#666">' + (isOp ? '1楼' : (i + 1) + '楼') + '</span></div>' +
      '<div style="margin-top:4px;line-height:21px;color:#000">' + f.t + '</div>' +
    '</div>';
  }).join('');
  return '<div style="' + S + 'background:#fff">' +
    '<div style="background:#eef4ff;border-bottom:1px solid #ccc;padding:5px 10px;color:#333">' +
      '百喥贴吧 &gt; 游戏 &gt; <b>' + (opts.bar || '魔界世界吧') + '</b></div>' +
    '<div style="padding:8px 10px;border-bottom:1px solid #ccc">' +
      '<div style="font:bold 15px/20px SimSun,serif">' + title + '</div>' +
      '<div style="color:#666;margin-top:3px">' + sub + '</div></div>' +
    body +
    /* 回复框：原片 02:23 他就在这个框里打字（拼音停在 k 上） */
    '<div style="padding:8px 10px;background:#f7f7f7">' +
      '<div style="color:#333;margin-bottom:4px">发表回复</div>' +
      '<div id="tb-reply" style="height:44px;background:#fff;border:1px solid #7f9db9;' +
        'padding:3px 5px;overflow:hidden"></div>' +
      '<div style="margin-top:5px;text-align:right">' +
        '<span class="dlg-btn def" id="tb-post" data-clear="tb-reply">发表</span></div>' +
    '</div>' +
  '</div>';
}

function FLOOR_XY(extra) {
  return [
    { a: '~萌萌の小法', d: '2008-11-21 08:52',
      t: '暗影之月 联盟 法师 刚满70 钥匙任务做完了 问了好几个公会都不带新人 ' +
         '有没有好心人带一下卡拉兹 谢谢了' },
    { a: '121.33.18.*', d: '2008-11-21 08:55', t: '沙发' },
    { a: '亡灵小德', d: '2008-11-21 09:04',
      t: '暗影之月联盟现在打卡拉兹的团都要装备 LZ先去刷刷英雄本吧' },
    { a: '~萌萌の小法', d: '2008-11-21 09:11', t: '回3楼 英雄本也没人带啊。。' }
  ].concat(extra || []);
}

var PG_POST_A = tiebaPost(
  '暗影之月 联盟 卡拉兹一直进不去 求好心人带',
  '点击 236　回复 4　　http://tieba.baidoo.com/f?kz=518102395',
  FLOOR_XY());

var PG_POST_B = tiebaPost(
  '暗影之月 联盟 卡拉兹一直进不去 求好心人带',
  '点击 258　回复 6　　http://tieba.baidoo.com/f?kz=518102395&pn=1',
  FLOOR_XY([
    { a: '222.183.53.*', d: '2008-11-21 09:43',
      t: 'LZ我也暗影之月的 MT 周末有空可以带你' },
    { a: '~萌萌の小法', d: '2008-11-21 09:43', t: '回5楼 好人一生平安！！求ID' }
  ]));

var PG_POST_C = tiebaPost(
  '暗影之月 联盟 卡拉兹一直进不去 求好心人带',
  '点击 271　回复 7　　http://tieba.baidoo.com/f?kz=518102395&pn=2',
  FLOOR_XY([
    { a: '222.183.53.*', d: '2008-11-21 09:43',
      t: 'LZ我也暗影之月的 MT 周末有空可以带你' },
    { a: '~萌萌の小法', d: '2008-11-21 09:43', t: '回5楼 好人一生平安！！求ID' },
    { id: 'fl-7', a: '222.183.53.*', d: '2008-11-21 09:47', t: '夜猫、周末上线密我' }
  ]));

/* ---- 新浪首页（t=174） ---- */
var PG_SINA =
  '<div style="' + S + 'background:#fff">' +
    '<div style="background:#fff;border-bottom:1px solid #ccc;padding:5px 10px">' +
      '<img src="' + LOGO_SINA + '" style="height:26px;vertical-align:middle">' +
      '<span style="color:#333;margin-left:4px">首页</span>' +
      '<span style="float:right;color:#333">新闻　体育　娱乐　财经　科技　汽车　房产</span></div>' +
    '<div style="padding:8px 10px">' +
      '<div style="font:bold 18px/24px SimSun,serif;text-align:center;color:#000">' +
        '日本试射海基拦截导弹失败</div>' +
      '<div style="text-align:center;color:#666;margin:3px 0 8px">' +
        '［大图］　2008-11-21 08:40　来源：新浪军事</div>' +
      '<div style="border-top:1px solid #ddd;padding-top:6px;line-height:22px">' +
        '<div style="color:#333;line-height:20px">' +
          '燃油税改革方案逐渐明朗 拟不纳入过路过桥费<br>' +
          '某省会城市地铁一号线开通试运营 首日客流破20万<br>' +
          /* 这条以前被放在头条位置加粗——"一进首页第一眼就看见巫溪失踪"，
             那不是他会点开的东西。放在要闻列表第三行，得往下翻才注意得到。 */
          link('lk-wuxi', '雾川雾溪县近一月多人失踪 当地警方已介入调查', URL_SINA_ART) + '<br>' +
          '国际油价连续五周下跌<br>' +
          '多地出租车运价调整听证会召开 市民代表发言<br>' +
          '岚原塌陷事故已致10人死亡（图）<br>' +
          '高校毕业生就业招聘会人气火爆<br>' +
          '纽约油价收盘跌破50美元关口 股市滚动 环球股指<br>' +
          '涯城回应灾区干部自杀问题 称大多数人心态健康<br>' +
          '媒体称谢亚龙留任足协四名副主席重新分工<br>' +
          '肥将申报国家文化遗产未果 可能被日本抢先申报出遗<br>' +
          '雾川牧民捡获雪豹幼崽<br>' +
          '沧海将建成旅游渡假单车区 推行带薪休假制度' +
        '</div>' +
      '</div>' +
      '<div style="border-top:1px solid #ddd;margin-top:8px;padding-top:6px;line-height:20px;color:#333">' +
        '<b>中国投资4万亿扩大内需 全球抗击金融危机</b><br>' +
        '雾潮来袭 多地提前启动供暖　纪念改革开放30年<br>' +
        '30个城市变迁 尚晓记忆 30年30人　多地中小学调整冬季作息<br>' +
        '第六届漳洲国际车展　首届中国环保形象大使评选　十大警察评选<br>' +
        '每日评论：燃油税什么时候开始公开征求讨论的时间<br>' +
        '国内新闻：峰峰煤气管道爆炸事故致2死3伤（图）<br>' +
        '据目前统计……地震中有关19065名学生遇难<br>' +
        '警方开始调查国际航班遭电话威胁事件' +
      '</div>' +
    '</div>' +
    '<div style="border-top:1px solid #ccc;padding:4px 10px;color:#888">' +
      '新浪简介 | 广告服务 | 联系我们　©2008 SINA Corporation</div>' +
  '</div>';

/* ---- 新浪新闻正文（t=184）+ 评论区（t=191） ---- */
var PG_SINA_ART =
  '<div style="' + S + 'background:#fff">' +
    '<div style="background:#fff;border-bottom:1px solid #ccc;padding:4px 10px">' +
      '<img src="' + LOGO_SINA + '" style="height:24px;vertical-align:middle">' +
      '<span style="color:#333;margin-left:4px">新闻中心 &gt; 国内新闻</span></div>' +
    '<div style="padding:8px 14px">' +
      '<div style="font:bold 19px/26px SimSun,serif;text-align:center">' +
        '雾川雾溪县近一月多人失踪 当地警方已介入调查</div>' +
      '<div style="text-align:center;color:#666;margin:5px 0 10px">' +
        'http://news.xinlang.com.cn　2008年11月21日 09:12　雾川晚报</div>' +
      '<div style="line-height:22px;color:#000">' +
        '<p style="margin:0 0 9px">本报讯（记者 周平）记者昨日从雾川省雾溪县有关部门获悉，' +
          '近一个月来，该县已陆续接到多起人员失踪报案，失踪者均为当地居民。目前，' +
          '县公安局已成立专案组，对相关情况展开调查。</p>' +
        '<p style="margin:0 0 9px">雾溪县地处雾川西部山区，境内多山，常年多雾。' +
          '据当地居民介绍，入冬以来大雾天气明显增多，有时一连数日不散。</p>' +
        '<p style="margin:0 0 9px">一位不愿透露姓名的居民告诉记者，失踪的人里有他认识的，' +
          '"前几天还在一起说话，第二天家里人就找不到了。"</p>' +
        '<p style="margin:0 0 9px">专案组有关负责人表示，目前尚未发现失踪事件之间存在关联，' +
          '具体情况仍在进一步调查中。警方提醒广大居民，大雾天气尽量减少外出，' +
          '夜间不要单独行走，如发现可疑情况请及时报警。</p>' +
        '<p style="margin:0 0 9px">本报将继续关注此事进展。<br>（编辑：林晓）</p>' +
      '</div>' +
      '<div style="border-top:1px dashed #ccc;padding-top:6px;color:#333;line-height:19px">' +
        '<b>相关链接：</b><br>' +
        '<a style="' + A + '">雾川西部山区迎来今冬首场大雾（11/18 08:41）</a><br>' +
        '<a style="' + A + '">雾溪县：大雾天气 部分乡村客运暂停（11/12 17:20）</a>' +
      '</div>' +
      '<div style="border:1px solid #ddd;background:#f7f7f7;margin-top:8px;padding:6px 8px;' +
        'color:#333;line-height:19px">' +
        '<b>新闻排行：</b>寒潮南下 全国大部地区降温 / 春运火车票预售期公布 / ' +
        '雾川雾溪县近一月多人失踪 / 国际油价连续五周下跌 / 高校毕业生招聘会人气火爆<br>' +
        '<b>社会新闻：</b>男子网吧连续上网三天三夜 / 七旬老人坚持义务扫街十年 / ' +
        '出租车司机拾金不昧归还失主' +
      '</div>' +
      /* 评论区：原片 03:11 往下滚出来的那四条 */
      '<div id="cmts" style="margin-top:10px;border-top:1px solid #ccc;padding-top:6px">' +
        '<div style="color:#d40000;font-weight:bold;margin-bottom:4px">网友评论</div>' +
        '<div style="line-height:21px;color:#333">' +
          '<b>新浪网友[IP:59.42.*.*]</b>　<span style="color:#666">2008-11-21 09:37</span><br>' +
            '顶 希望人都没事<br><br>' +
          '<b>新浪网友[IP:222.183.*.*]</b>　<span style="color:#666">2008-11-21 09:51</span><br>' +
            '雾那么大 是不是走丢了 山里找过没有<br><br>' +
          '<b>新浪网友[IP:61.139.*.*]</b>　<span style="color:#666">2008-11-21 09:58</span><br>' +
            '又是这种新闻 最后肯定不了了之<br><br>' +
          '<b>新浪网友[IP:218.75.*.*]</b>　<span style="color:#666">2008-11-21 10:02</span><br>' +
            '雾溪的 现在天一黑街上就没人了' +
        '</div>' +
      '</div>' +
    '</div>' +
  '</div>';

/* ---- 百喥"雾溪 失踪"（t=214） ---- */
var PG_BAIDU_2 = baiduResults('雾溪 失踪', '3,270', [
  { t: '雾溪_百喥百科', m: '2008-10-17',
    d: '雾溪县，雾川省辖县，位于雾川省西部山区。境内山峦起伏，河谷纵横，常年多雾，' +
       '年均雾日二百天以上，素有"雾乡"之称。全县辖镇9乡……',
    u: 'baike.baidoo.com/view/173062.htm　21K' },
  { t: '寻人启事 - 雾川论坛 - 寻人寻物', m: '2008-11-12',
    d: '本人一家住雾溪县城关镇，表弟11月9日晚外出后未归，至今联系不上，有知情者请联系……',
    u: 'bbs.jichuan.net/thread-28813-1-1.html　9K' },
  { t: '雾溪县人民政府门户网站', m: '2008-11-19',
    d: '雾溪县人民政府门户网站 政务公开 县情概况 办事指南 招商引资 雾溪新闻 通知公告……',
    u: 'www.wuxi-xian.gov.cn/　14K' },
  { t: '雾溪吧_百喥贴吧', m: '2008-11-21', id: 'lk-wuxibar', href: URL_TWUXI,
    d: '雾溪最近到底怎么了 好几个人不见了 我们村也有人失踪了 隔壁家的 上个礼拜还见着……',
    u: 'tieba.baidoo.com/f?kw=……' },
  { t: '雾川雾溪县近一月多人失踪 当地警方已介入调查_新闻中心_新浪网', m: '2008-11-21',
    d: '记者昨日从雾川省雾溪县有关部门获悉，近一个月来，该县已陆续接到多起人员失踪报案……',
    u: 'news.xinlang.com.cn/s/2008-11-21/091216……　17K' },
  { t: '雾溪天气预报_一周天气', m: '2008-11-21',
    d: '雾溪今天：大雾 6℃~11℃ 微风　明天：大雾转阴 5℃~10℃……',
    u: 'www.tianqi-cn.com/……　8K' }
], ['雾溪', '雾溪 失踪', '雾川 失踪', '雾溪吧', '雾溪 天气']);

/* ---- 雾溪吧求助帖（t=224；8 楼是这一集的刀） ---- */
var PG_WUXI_POST = tiebaPost(
  '雾溪最近到底怎么了 好几个人不见了',
  '点击 1,204　回复 12　　http://tieba.baidoo.com/f?kz=518047213',
  [
    { a: '雾溪小妖精', d: '2008-11-20 21:13',
      t: '我们镇上这个月已经不见了好几个人了 家里人到处找 有没有人知道到底怎么回事啊' },
    { a: '222.183.41.*', d: '2008-11-20 21:15', t: '沙发' },
    { a: '城关小胖', d: '2008-11-20 21:20',
      t: '我们村也有人失踪了 隔壁家的 上个礼拜还见着' },
    { a: '218.75.102.*', d: '2008-11-20 21:24', t: '楼主是雾溪哪的' },
    { a: '雾溪小妖精', d: '2008-11-20 21:28', t: '回4楼 城关的' },
    { a: '阿啪的春天', d: '2008-11-20 21:41',
      t: '晚上别出门 雾太大了 我妈现在天一黑就不让我出去' },
    { a: '61.139.8.*', d: '2008-11-20 22:03', t: '新闻都上了 新浪上有' },
    { id: 'fl-8', a: '218.75.102.*', d: '2008-11-20 22:41',
      t: '<b>听到"我在"，就不要再问了。</b>' },
    { a: '58.42.242.*', d: '2008-11-20 23:37', t: '是"离开"的，那不是他。' },
    { a: '♪蓝色的雨', d: '2008-11-21 00:17', t: '求真相' },
    { a: '221.10.77.*', d: '2008-11-21 03:14',
      t: '我知道他们都在哪里，他们都在镜子锟斤拷锟斤拷锟斤拷烫烫烫屯屯屯' },
    { id: 'fl-12', a: '二中小胖', d: '2008-11-21 07:52', t: '楼上什么东西 乱码了' }
  ], { bar: '雾溪吧' });


function initTieba(root, id){
  var box = root.querySelector('#tb-reply'), btn = root.querySelector('#tb-post');
  if(!box || !btn) return;
  box.setAttribute('contenteditable','true'); box.style.outline='none';
  btn.style.cssText='display:inline-block;padding:2px 12px;border:1px solid #7f9db9;background:#eef4ff;color:#003399;cursor:pointer;font:12px SimSun,serif';
  btn.addEventListener('click', function(){
    var t = (box.innerText||'').trim(); if(!t) { box.focus(); return; }
    var replyWrap = btn.closest('div').parentNode;
    var body = replyWrap.parentNode;
    var wrap = document.createElement('div');
    wrap.style.cssText='border-bottom:1px solid #e5e5e5;padding:8px 10px';
    wrap.innerHTML='<div style="color:#333"><b style="color:#0000cc">夜猫</b>　<span style="color:#666">2008-11-21 10:05</span><span style="float:right;color:#666">新回复</span></div><div style="margin-top:4px;line-height:21px;color:#000">'+t.replace(/</g,'&lt;').replace(/>/g,'&gt;')+'</div>';
    body.insertBefore(wrap, replyWrap);
    box.innerText='';
    if(t.indexOf('我在')>=0){ var r=document.createElement('div'); r.style.cssText='border-bottom:1px solid #e5e5e5;padding:8px 10px'; r.innerHTML='<div style="color:#333"><b style="color:#0000cc">218.75.102.*</b>　<span style="color:#666">2008-11-21 10:06</span></div><div style="margin-top:4px;line-height:21px;color:#000"><b>听到“我在”，就不要再问了。</b></div>'; body.insertBefore(r, replyWrap); }
  });
}
function initBaiqu(root){
  var q=root.querySelector('#bd-q'), go=root.querySelector('#bd-go'); if(!q||!go) return;
  function run(){ var v=(q.value||'').trim(); if(v) QX.baiduGo(v); }
  go.addEventListener('click',run);
  q.addEventListener('keydown',function(e){ if(e.key==='Enter'){ e.preventDefault(); run(); } });
  setTimeout(function(){ try{q.focus();}catch(_){} },30);
}
function initSinaHome(root){
  var hot=root.querySelector('#lk-wuxi'); if(hot) hot.style.fontWeight='normal';
}
QX.addPages([
 {id:'ep01_17137', ep:1, site:'17137', title:'17137.com 中国网游第一门户', url:URL_17137, html:PG_17137},
 {id:'ep01_news', ep:1, site:'17137', title:'《QQ飞车》告别单身新版上线 情侣系统正式开放_17137.com', url:URL_NEWS, html:PG_NEWS},
 {id:'ep01_baidu_home', ep:1, site:'百喥', title:'百喥一下，你就知道', url:URL_BAIDU, html:PG_BAIDU, init:initBaiqu},
 {id:'ep01_baidu_1', ep:1, site:'百喥', title:'魔界世界吧_百喥搜索', url:URL_BAIDU1, html:PG_BAIDU_1},
 {id:'ep01_tieba1', ep:1, site:'百喥贴吧', title:'魔界世界吧_百喥贴吧', url:URL_TIEBA1, html:PG_TIEBA1},
 {id:'ep01_post_a', ep:1, site:'百喥贴吧', title:'暗影之月 联盟 卡拉兹一直进不去 求好心人带_魔界世界吧_百喥贴吧', url:URL_POST_A, html:PG_POST_A, init:function(r){initTieba(r,'ep01_post_a');}},
 {id:'ep01_post_b', ep:1, site:'百喥贴吧', title:'暗影之月 联盟 卡拉兹一直进不去 求好心人带_魔界世界吧_百喥贴吧（第2页）', url:URL_POST_B, html:PG_POST_B, init:function(r){initTieba(r,'ep01_post_b');}},
 {id:'ep01_post_c', ep:1, site:'百喥贴吧', title:'暗影之月 联盟 卡拉兹一直进不去 求好心人带_魔界世界吧_百喥贴吧（第3页）', url:URL_POST_C, html:PG_POST_C, init:function(r){initTieba(r,'ep01_post_c');}},
 {id:'ep01_sina_home', ep:1, site:'新浪', title:'新浪首页', url:URL_SINA, html:PG_SINA, init:initSinaHome},
 {id:'ep01_sina_article', ep:1, site:'新浪', title:'雾川雾溪县近一月多人失踪 当地警方已介入调查_新闻中心_新浪网', url:URL_SINA_ART, html:PG_SINA_ART},
 {id:'ep01_baidu_2', ep:1, site:'百喥', title:'雾溪 失踪_百喥搜索', url:URL_BAIDU2, html:PG_BAIDU_2},
 {id:'ep01_tieba_wuxi', ep:1, site:'百喥贴吧', title:'雾溪吧_百喥贴吧', url:URL_TWUXI, html:PG_TIEBA_WUXI},
 {id:'ep01_wuxi_post', ep:1, site:'百喥贴吧', title:'雾溪最近到底怎么了 好几个人不见了_雾溪吧_百喥贴吧', url:URL_WPOST, html:PG_WUXI_POST, init:function(r){initTieba(r,'ep01_wuxi_post');}}
]);
})();
