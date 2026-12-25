(function(){
  var QX = window.QX = window.QX || {pages:[], byId:{}, byUrlOrder:[]};
  var S = "font:12px/18px 'SimSun','宋体',serif;color:#333;";

  function adminShell(active, contentHtml){
    var menus = ['首页','启事管理','批量导入','名单管理','留言审核','系统设置'];
    var menuHtml = menus.map(function(m){
      var on = m === active;
      return '<div style="padding:8px 12px;' + (on ? 'background:#fff;color:#d00000;font-weight:bold;' : 'color:#1a3f66;') + '">' + m + '</div>';
    }).join('');
    return '<div style="' + S + 'background:#fff;min-height:660px">' +
      '<div style="background:linear-gradient(180deg,#3478bc,#2a66a8);color:#fff;padding:6px 12px;display:flex;justify-content:space-between;align-items:center">' +
        '<span style="font:bold 15px/22px SimSun,serif;letter-spacing:1px">雾溪县寻人信息网 · 后台管理</span>' +
        '<span>当前管理员：suyu　<a href="#/p/wuxi_login" style="color:#fff;text-decoration:none">[退出]</a></span>' +
      '</div>' +
      '<div style="display:flex;align-items:stretch;min-height:600px">' +
        '<div style="width:112px;flex:0 0 112px;background:#dce9f7;border-right:1px solid #b6cde4;padding-top:4px">' + menuHtml + '</div>' +
        '<div style="flex:1;min-width:0;padding:10px 12px">' + contentHtml + '</div>' +
      '</div>' +
    '</div>';
  }

  var rows = [
    ['423','苏雨','梁嘉豪','2008-11-30 07:02'],
    ['422','谭守一','梁嘉豪','2008-11-30 06:59'],
    ['421','周润康','梁嘉豪','2008-11-30 06:57'],
    ['419','王德明','周润康','2008-11-30 06:51'],
    ['418','王浩','周润康','2008-11-30 06:49'],
    ['417','周润康','彭凯','2008-11-30 01:35'],
    ['416','苏雨','彭凯','2008-11-30 00:37'],
    ['415','梁嘉豪','梁嘉豪','2008-11-29 23:08'],
    ['414','谭守一','彭凯','2008-11-29 22:41'],
    ['413','彭凯','谭守一','2008-11-29 15:12']
  ];
  var trs = rows.map(function(r){
    return '<tr data-id="' + r[0] + '">' +
      '<td class="c-id">' + r[0] + '</td><td class="c-name">' + r[1] + '</td><td class="c-contact">' + r[2] + '</td><td>' + r[3] + '</td>' +
      '<td class="c-op"><a class="adm-edit" style="color:#0000cc;cursor:pointer">修改</a> | <a class="adm-del" style="color:#0000cc;cursor:pointer">删除</a></td></tr>';
  }).join('');
  var table = '<table id="adm-table" style="width:100%;border-collapse:collapse;font:12px SimSun,serif">' +
    '<tr style="background:#e8f1fa;color:#333"><td style="border:1px solid #a9c4de;padding:4px 8px;width:52px">编号</td><td style="border:1px solid #a9c4de;padding:4px 8px;width:92px">姓名</td><td style="border:1px solid #a9c4de;padding:4px 8px;width:92px">联系人</td><td style="border:1px solid #a9c4de;padding:4px 8px">发布时间</td><td style="border:1px solid #a9c4de;padding:4px 8px;width:104px">操作</td></tr>' +
    trs + '</table>';
  var adminHtml = adminShell('启事管理', table);

  var pages = [];
  pages.push({id:'ep29_wuxi_admin', ep:29, site:'雾溪县寻人信息网·后台', title:'雾溪县寻人信息网 · 后台管理', url:'http://www.wuxi-xunren.cn/admin/index.php', html:adminHtml, init:function(r){
    var tbl = r.querySelector('#adm-table'); if(!tbl) return;
    tbl.addEventListener('click', function(e){
      var a = e.target.closest('a'); if(!a) return;
      var tr = a.closest('tr'); if(!tr) return;
      if(a.classList.contains('adm-del')){
        if(window.confirm('确定要删除这条寻人信息吗？删除后不可恢复。')) tr.parentNode.removeChild(tr);
      } else if(a.classList.contains('adm-edit')){
        var editing = tr.getAttribute('data-editing') === '1';
        if(editing){
          var ni = tr.querySelector('.c-name input'), ci = tr.querySelector('.c-contact input');
          tr.querySelector('.c-name').textContent = ni ? ni.value : '';
          tr.querySelector('.c-contact').textContent = ci ? ci.value : '';
          tr.querySelector('.c-op').innerHTML = '<a class="adm-edit" style="color:#0000cc;cursor:pointer">修改</a> | <a class="adm-del" style="color:#0000cc;cursor:pointer">删除</a>';
          tr.setAttribute('data-editing','0');
        } else {
          var name = tr.querySelector('.c-name').textContent, contact = tr.querySelector('.c-contact').textContent;
          tr.querySelector('.c-name').innerHTML = '<input value="' + name + '" style="width:66px;height:18px;border:1px solid #7f9db9;font:12px SimSun,serif;padding:0 2px">';
          tr.querySelector('.c-contact').innerHTML = '<input value="' + contact + '" style="width:66px;height:18px;border:1px solid #7f9db9;font:12px SimSun,serif;padding:0 2px">';
          tr.querySelector('.c-op').innerHTML = '<a class="adm-edit" style="color:#0000cc;cursor:pointer;font-weight:bold">保存</a> | <a class="adm-cancel" style="color:#0000cc;cursor:pointer">取消</a>';
          tr.setAttribute('data-editing','1');
        }
      } else if(a.classList.contains('adm-cancel')){
        tr.querySelector('.c-op').innerHTML = '<a class="adm-edit" style="color:#0000cc;cursor:pointer">修改</a> | <a class="adm-del" style="color:#0000cc;cursor:pointer">删除</a>';
        tr.setAttribute('data-editing','0');
      }
    });
  }});

  var form = '<div style="display:flex;justify-content:space-between;color:#555;margin-bottom:8px"><span>启事管理</span><span>今日已修改 37 / 948</span></div>' +
    '<div style="font:bold 15px/22px SimSun,serif;margin:4px 0 8px">启事管理</div>' +
    '<div style="display:flex;gap:10px;font:13px/26px SimSun,serif">' +
      '<div style="width:68px;text-align:right;color:#333">姓　　名：</div><div><input id="xe-name" value="王浩" style="width:118px;height:22px;border:1px solid #9bb0c6;padding:0 4px;font:13px SimSun,serif"></div>' +
    '</div>' +
    '<div style="display:flex;gap:10px;font:13px/26px SimSun,serif">' +
      '<div style="width:68px;text-align:right;color:#333">性　　别：</div><div><input id="xe-sex" value="男" style="width:118px;height:22px;border:1px solid #9bb0c6;padding:0 4px;font:13px SimSun,serif"></div>' +
    '</div>' +
    '<div style="display:flex;gap:10px;font:13px/26px SimSun,serif">' +
      '<div style="width:68px;text-align:right;color:#333">出生年月：</div><div><input id="xe-birth" value="1991年8月" style="width:118px;height:22px;border:1px solid #9bb0c6;padding:0 4px;font:13px SimSun,serif"></div>' +
    '</div>' +
    '<div style="display:flex;gap:10px;font:13px/26px SimSun,serif">' +
      '<div style="width:68px;text-align:right;color:#333">失踪时间：</div><div><input id="xe-miss" value="2008年11月9日" style="width:118px;height:22px;border:1px solid #9bb0c6;padding:0 4px;font:13px SimSun,serif"></div>' +
    '</div>' +
    '<div style="display:flex;gap:10px;font:13px/26px SimSun,serif">' +
      '<div style="width:68px;text-align:right;color:#333">详细情况：</div><div><textarea id="xe-detail" style="width:332px;height:52px;border:1px solid #9bb0c6;padding:2px 4px;font:13px SimSun,serif;resize:none">晚自习下课以后没有回宿舍。身高约172厘米，穿二中校服。</textarea></div>' +
    '</div>' +
    '<div style="display:flex;gap:10px;font:13px/26px SimSun,serif">' +
      '<div style="width:68px;text-align:right;color:#333">联 系 人：</div><div><input id="xe-contact" value="苏雨" style="width:118px;height:22px;border:1px solid #9bb0c6;padding:0 4px;font:13px SimSun,serif"></div>' +
    '</div>' +
    '<div style="display:flex;gap:10px;font:13px/26px SimSun,serif">' +
      '<div style="width:68px;text-align:right;color:#333">状　　态：</div><div><select id="xe-status" style="width:118px;height:23px;border:1px solid #9bb0c6;font:13px SimSun,serif"><option>查找中</option><option>已回来</option><option>正在回来</option><option>失踪</option></select></div>' +
    '</div>' +
    '<div style="display:flex;gap:10px;margin-top:6px">' +
      '<div style="width:68px"></div>' +
      '<button type="button" id="xe-save" style="width:54px;height:25px;border:1px solid #7f9db9;background:#f2f2f2;cursor:pointer;font:12px SimSun,serif">保存</button>' +
      '<button type="button" id="xe-back" style="width:54px;height:25px;border:1px solid #7f9db9;background:#f2f2f2;cursor:pointer;font:12px SimSun,serif">返回</button>' +
      '<span id="xe-msg" style="display:none;color:#1a8a1a;line-height:25px">保存成功</span>' +
    '</div>';
  pages.push({id:'ep30_wuxi_admin_edit', ep:30, site:'雾溪县寻人信息网·后台', title:'启事管理 - 雾溪县寻人信息网 · 后台管理', url:'http://www.wuxi-xunren.cn/admin/xr_edit.php', html:adminShell('启事管理', form), init:function(r){
    var save = r.querySelector('#xe-save'), back = r.querySelector('#xe-back'), msg = r.querySelector('#xe-msg');
    save.addEventListener('click', function(){ msg.style.display = 'inline'; });
    back.addEventListener('click', function(){ QX.go('ep29_wuxi_admin'); });
  }});

  var routerHtml = '<div style="' + S + 'background:#fff;min-height:660px">' +
    '<div style="background:#0f6b5b;background:linear-gradient(180deg,#18796a,#0d5f52);color:#fff;padding:9px 18px;font:20px/28px SimHei,\'Microsoft YaHei\',sans-serif;letter-spacing:1px">宽带路由器</div>' +
    '<div style="display:flex;min-height:590px">' +
      '<div style="width:140px;flex:0 0 140px;background:#e7eded;border-right:1px solid #c6d1d1;padding:8px 0;line-height:34px;font-size:14px;color:#1c1c1c">' +
        '<div style="padding:0 16px">运行状态</div>' +
        '<div style="padding:0 16px">设置向导</div>' +
        '<div style="padding:0 16px">网络参数</div>' +
        '<div style="padding:0 16px;font-weight:bold">转发规则</div>' +
        '<div style="padding:0 16px 0 34px;color:#c00000;font-weight:bold">虚拟服务器</div>' +
        '<div style="padding:0 16px 0 34px">DMZ 主机</div>' +
        '<div style="padding:0 16px">安全设置</div>' +
        '<div style="padding:0 16px">系统工具</div>' +
      '</div>' +
      '<div style="flex:1;min-width:0;padding:16px 30px">' +
        '<div style="font:19px/26px SimSun,serif;color:#222">虚拟服务器</div>' +
        '<div style="border-top:2px solid #156d5e;margin:8px 0 14px"></div>' +
        '<table style="border-collapse:collapse;font:14px SimSun,serif">' +
          '<tr style="background:#e4efed"><td style="border:1px solid #5d9b90;padding:7px 14px">服务端口</td><td style="border:1px solid #5d9b90;padding:7px 14px">IP 地址</td><td style="border:1px solid #5d9b90;padding:7px 14px">启用</td></tr>' +
          '<tr><td style="border:1px solid #9bbdb6;padding:8px 10px"><input id="rt-port" style="width:110px;height:22px;border:1px solid #7f9db9;padding:0 3px;font:13px SimSun,serif"></td>' +
          '<td style="border:1px solid #9bbdb6;padding:8px 10px;white-space:nowrap">192.168.1.<input id="rt-ip" maxlength="3" style="width:48px;height:22px;border:1px solid #7f9db9;padding:0 3px;font:13px SimSun,serif"></td>' +
          '<td style="border:1px solid #9bbdb6;padding:8px 10px;text-align:center"><input id="rt-en" type="checkbox" checked style="width:16px;height:16px"></td></tr>' +
        '</table>' +
        '<div style="margin-top:10px"><button type="button" id="rt-save" style="width:62px;height:28px;border:1px solid #7f9db9;background:#f2f2f2;cursor:pointer;font:13px SimSun,serif">保存</button><span id="rt-msg" style="margin-left:12px;color:#1a8a1a"></span></div>' +
        '<div id="rt-rule" style="margin-top:16px;color:#555;line-height:22px"></div>' +
      '</div>' +
    '</div>' +
  '</div>';
  pages.push({id:'ep30_router', ep:30, site:'宽带路由器', title:'宽带路由器', url:'http://192.168.1.1/', html:routerHtml, init:function(r){
    var port = r.querySelector('#rt-port'), ip = r.querySelector('#rt-ip'), en = r.querySelector('#rt-en'), save = r.querySelector('#rt-save'), msg = r.querySelector('#rt-msg'), rule = r.querySelector('#rt-rule');
    save.addEventListener('click', function(){
      var p = (port.value || '').trim(), i = (ip.value || '').trim();
      if(!/^\d{1,5}$/.test(p) || +p < 1 || +p > 65535){ msg.style.color = '#c00000'; msg.textContent = '请输入正确的服务端口（1-65535）'; return; }
      if(!/^\d{1,3}$/.test(i) || +i < 1 || +i > 254){ msg.style.color = '#c00000'; msg.textContent = '请输入正确的 IP 地址'; return; }
      msg.style.color = '#1a8a1a'; msg.textContent = '保存成功';
      rule.textContent = '已保存规则：服务端口 ' + p + ' → 192.168.1.' + i + (en.checked ? '（启用）' : '（未启用）');
    });
  }});

  QX.addPages(pages);
})();