(function () {
  const KEY_USER = "wuxi_user_v2";
  const KEY_NOTICES = "wuxi_notices_v2";

  const isFileProtocol = true;
  let currentUser = "pengkai";
  let userNotices = [];
  let captchaCode = "7K4N";
  let uploadedPhotoDataUrl = "";

  function loadStorage() {
    try {
      const u = localStorage.getItem(KEY_USER);
      if (u !== null) currentUser = u;
      const saved = JSON.parse(localStorage.getItem(KEY_NOTICES) || "[]");
      if (Array.isArray(saved)) userNotices = saved;
    } catch (_) {}
  }

  function saveStorage() {
    try {
      localStorage.setItem(KEY_USER, currentUser);
      localStorage.setItem(KEY_NOTICES, JSON.stringify(userNotices));
    } catch (_) {}
  }

  function allNotices() {
    return [...userNotices, ...window.WUXI_DATA.notices];
  }

  function esc(str) {
    return String(str == null ? "" : str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function genCaptcha() {
    const chars = "23456789ABCDEFGHJKLMNPQRSTUVWXYZ";
    let s = "";
    for (let i = 0; i < 4; i++) {
      s += chars[Math.floor(Math.random() * chars.length)];
    }
    captchaCode = s;
    return s;
  }

  function getPath() {
    if (isFileProtocol) {
      return (location.hash || "#/").replace(/^#/, "") || "/";
    }
    return location.pathname || "/";
  }

  function navigate(path) {
    if (isFileProtocol) {
      location.hash = "#" + path;
    } else {
      if (location.pathname !== path) {
        history.pushState(null, "", path);
      }
      render();
    }
  }

  function setNavActive(key) {
    document.querySelectorAll("#siteNav a").forEach((a) => {
      a.classList.toggle("active", a.dataset.nav === key);
    });
  }

  function setBreadcrumb(html) {
    document.getElementById("breadcrumb").innerHTML = "当前位置：" + html;
  }

  function renderMemberBar() {
    const el = document.getElementById("memberBar");
    if (currentUser) {
      el.innerHTML = `
        <span>欢迎您，${esc(currentUser)}</span>
        <a href="/member/my.asp" data-link="/member/my.asp">我发布的信息</a>
        <a href="#" id="btnLogout">退出</a>
      `;
      document.getElementById("btnLogout").addEventListener("click", (e) => {
        e.preventDefault();
        currentUser = "";
        saveStorage();
        renderMemberBar();
        render();
      });
    } else {
      el.innerHTML = `
        <a href="/member/login.asp" data-link="/member/login.asp">登录</a>
        <a href="/member/reg.asp" data-link="/member/reg.asp">会员注册</a>
      `;
    }
  }

  // ==================== 首页 & 寻人启事列表 ====================
  function renderList(isHome) {
    setNavActive(isHome ? "home" : "xr");
    document.title = "寻人启事_雾溪县寻人信息网";
    setBreadcrumb(
      isHome
        ? `<a href="/" data-link="/">首页</a>`
        : `<a href="/" data-link="/">首页</a> &gt; 寻人启事`
    );

    const list = allNotices();
    const itemsHtml = list
      .map(
        (n) => `
        <li>
          <div>
            <span class="dot">·</span>
            <a href="${esc(n.path)}" data-link="${esc(n.path)}">寻人启事：${esc(n.name)}（${esc(n.gender)}，${esc(n.missingDate)}失联）</a>
          </div>
          <span class="dt">${esc(n.date)}</span>
        </li>
      `
      )
      .join("");

    document.getElementById("appRoot").innerHTML = `
      <div class="section-box">
        <div class="section-hd">
          <span>${isHome ? "最新寻人启事" : "寻人启事列表"}</span>
          <a class="more" href="/member/post.asp" data-link="/member/post.asp">发布寻人启事 &gt;&gt;</a>
        </div>
        <ul class="notice-ul">${itemsHtml}</ul>
      </div>
      ${
        isHome
          ? `
        <div class="section-box">
          <div class="section-hd">
            <span>寻亲启事 / 认领启事</span>
            <a class="more" href="/xq/" data-link="/xq/">更多 &gt;&gt;</a>
          </div>
          <div class="empty-tip">暂无新发布信息</div>
        </div>
      `
          : ""
      }
    `;
  }

  // ==================== 1:1 寻人启事正文页 ====================
  function renderNotice(id) {
    setNavActive("xr");
    const n = allNotices().find((item) => item.id === id) || window.WUXI_DATA.notices[0];
    document.title = `寻人启事_雾溪县寻人信息网`;
    setBreadcrumb(
      `<a href="/" data-link="/">首页</a> &gt; <a href="/xr/" data-link="/xr/">寻人启事</a> &gt; 正文`
    );

    const photoHtml = n.photo
      ? `<img src="${esc(n.photo)}" alt="照片">`
      : `<span>暂无照片</span>`;

    const parasHtml = (n.paragraphs || [])
      .map((p) => `<p>${esc(p)}</p>`)
      .join("");

    document.getElementById("appRoot").innerHTML = `
      <div class="notice-title">寻人启事</div>
      <div class="notice-meta">发布时间：${esc(n.time)}&nbsp;&nbsp;&nbsp;浏览次数：${esc(n.views)}</div>

      <div class="notice-main">
        <div class="photo-box">${photoHtml}</div>
        <div class="notice-text">${parasHtml}</div>
      </div>

      <table class="contact-table">
        <tr>
          <th>联系人</th>
          <td>${esc(n.contact)}</td>
        </tr>
        <tr>
          <th>联系电话</th>
          <td>${esc(n.phone)}</td>
        </tr>
      </table>
    `;
  }

  // ==================== 1:1 会员注册 (/member/reg.asp) ====================
  function renderReg() {
    setNavActive("");
    document.title = "寻人启事_雾溪县寻人信息网";
    setBreadcrumb(`<a href="/" data-link="/">首页</a> &gt; 会员注册`);

    captchaCode = "7K4N";
    document.getElementById("appRoot").innerHTML = `
      <div class="form-panel">
        <div class="form-panel-hd">会员注册</div>
        <div class="form-panel-bd">
          <form id="regForm">
            <div class="form-row">
              <label class="form-label" for="rUser">用户名：</label>
              <div class="form-field"><input class="xp-input w-lg" id="rUser" autocomplete="off"></div>
            </div>
            <div class="form-row">
              <label class="form-label" for="rPass">密&nbsp;&nbsp;码：</label>
              <div class="form-field"><input class="xp-input w-lg" id="rPass" type="password"></div>
            </div>
            <div class="form-row">
              <label class="form-label" for="rPass2">确认密码：</label>
              <div class="form-field"><input class="xp-input w-lg" id="rPass2" type="password"></div>
            </div>
            <div class="form-row">
              <label class="form-label" for="rCode">验证码：</label>
              <div class="form-field">
                <input class="xp-input w-code" id="rCode" autocomplete="off">
                <span class="captcha-img" id="captchaBox" title="点击刷新验证码">${esc(captchaCode)}</span>
              </div>
            </div>
            <div class="form-row" style="margin-top:16px;">
              <div class="form-label"></div>
              <div class="form-field">
                <button type="submit" class="xp-btn">注 册</button>
              </div>
            </div>
            <div class="form-msg" id="regMsg"></div>
          </form>
        </div>
      </div>
    `;

    document.getElementById("captchaBox").addEventListener("click", () => {
      document.getElementById("captchaBox").textContent = genCaptcha();
    });

    document.getElementById("regForm").addEventListener("submit", (e) => {
      e.preventDefault();
      const u = document.getElementById("rUser").value.trim();
      const p1 = document.getElementById("rPass").value;
      const p2 = document.getElementById("rPass2").value;
      const code = document.getElementById("rCode").value.trim().toUpperCase();
      const msg = document.getElementById("regMsg");

      if (!u) {
        msg.textContent = "请输入用户名。";
        return;
      }
      if (!p1) {
        msg.textContent = "请输入密码。";
        return;
      }
      if (p1 !== p2) {
        msg.textContent = "两次输入的密码不一致。";
        return;
      }
      if (code !== captchaCode) {
        msg.textContent = "验证码不正确。";
        return;
      }
      currentUser = u;
      saveStorage();
      renderMemberBar();
      navigate("/member/post.asp");
    });
  }

  // ==================== 会员登录 (/member/login.asp) ====================
  function renderLogin() {
    setNavActive("");
    document.title = "寻人启事_雾溪县寻人信息网";
    setBreadcrumb(`<a href="/" data-link="/">首页</a> &gt; 会员登录`);

    document.getElementById("appRoot").innerHTML = `
      <div class="form-panel">
        <div class="form-panel-hd">会员登录</div>
        <div class="form-panel-bd">
          <form id="loginForm">
            <div class="form-row">
              <label class="form-label" for="lUser">用户名：</label>
              <div class="form-field"><input class="xp-input w-lg" id="lUser" value="pengkai"></div>
            </div>
            <div class="form-row">
              <label class="form-label" for="lPass">密&nbsp;&nbsp;码：</label>
              <div class="form-field"><input class="xp-input w-lg" id="lPass" type="password" value="******"></div>
            </div>
            <div class="form-row" style="margin-top:16px;">
              <div class="form-label"></div>
              <div class="form-field">
                <button type="submit" class="xp-btn">登 录</button>
                &nbsp;&nbsp;<a href="/member/reg.asp" data-link="/member/reg.asp">新用户注册</a>
              </div>
            </div>
            <div class="form-msg" id="loginMsg"></div>
          </form>
        </div>
      </div>
    `;

    document.getElementById("loginForm").addEventListener("submit", (e) => {
      e.preventDefault();
      const u = document.getElementById("lUser").value.trim();
      if (!u) {
        document.getElementById("loginMsg").textContent = "请输入用户名。";
        return;
      }
      currentUser = u;
      saveStorage();
      renderMemberBar();
      navigate("/member/post.asp");
    });
  }

  // ==================== 1:1 发布寻人启事 (/member/post.asp) ====================
  function renderPost() {
    setNavActive("post");
    document.title = "发布寻人启事_雾溪县寻人信息网";
    setBreadcrumb(`<a href="/" data-link="/">首页</a> &gt; 发布寻人启事`);

    if (!currentUser) {
      document.getElementById("appRoot").innerHTML = `
        <div class="form-panel">
          <div class="form-panel-hd">提示信息</div>
          <div class="form-panel-bd">
            请先<a href="/member/login.asp" data-link="/member/login.asp">登录</a>或<a href="/member/reg.asp" data-link="/member/reg.asp">注册会员</a>后再发布寻人启事。
          </div>
        </div>
      `;
      return;
    }

    uploadedPhotoDataUrl = "";
    document.getElementById("appRoot").innerHTML = `
      <div class="form-panel">
        <div class="form-panel-hd">发布寻人启事</div>
        <div class="form-panel-bd">
          <form id="postForm">
            <div class="form-row">
              <label class="form-label" for="pName">姓&nbsp;&nbsp;&nbsp;&nbsp;名：</label>
              <div class="form-field"><input class="xp-input w-md" id="pName" autocomplete="off"></div>
            </div>
            <div class="form-row">
              <label class="form-label" for="pGender">性&nbsp;&nbsp;&nbsp;&nbsp;别：</label>
              <div class="form-field"><input class="xp-input w-sm" id="pGender" value="男"></div>
            </div>
            <div class="form-row">
              <label class="form-label" for="pBirth">出生日期：</label>
              <div class="form-field"><input class="xp-input w-lg" id="pBirth" placeholder="例如：1987年6月2日"></div>
            </div>
            <div class="form-row">
              <label class="form-label" for="pMissing">失踪时间：</label>
              <div class="form-field"><input class="xp-input w-lg" id="pMissing" value="2008年11月30日"></div>
            </div>
            <div class="form-row">
              <label class="form-label">照&nbsp;&nbsp;&nbsp;&nbsp;片：</label>
              <div class="form-field">
                <input class="xp-input w-lg readonly" id="pPhotoName" readonly>
                <input type="file" id="pPhotoFile" accept="image/*" style="display:none;">
                <button type="button" class="xp-btn" id="btnBrowse">浏览...</button>
              </div>
            </div>
            <div class="form-row">
              <label class="form-label" for="pDetail">详细情况：</label>
              <div class="form-field">
                <textarea class="xp-textarea" id="pDetail"></textarea>
              </div>
            </div>
            <div class="form-row">
              <label class="form-label" for="pContact">联&nbsp;系&nbsp;人：</label>
              <div class="form-field"><input class="xp-input w-md" id="pContact"></div>
            </div>
            <div class="form-row">
              <label class="form-label" for="pPhone">联系电话：</label>
              <div class="form-field"><input class="xp-input w-md" id="pPhone"></div>
            </div>
            <div class="form-row" style="margin-top:16px;">
              <div class="form-label"></div>
              <div class="form-field">
                <button type="submit" class="xp-btn">发 布</button>
              </div>
            </div>
            <div class="form-msg" id="postMsg"></div>
          </form>
        </div>
      </div>
    `;

    document.getElementById("btnBrowse").addEventListener("click", () => {
      document.getElementById("pPhotoFile").click();
    });

    document.getElementById("pPhotoFile").addEventListener("change", (e) => {
      const file = e.target.files && e.target.files[0];
      if (!file) return;
      document.getElementById("pPhotoName").value = file.name;
      const reader = new FileReader();
      reader.onload = () => {
        uploadedPhotoDataUrl = String(reader.result || "");
      };
      reader.readAsDataURL(file);
    });

    document.getElementById("postForm").addEventListener("submit", (e) => {
      e.preventDefault();
      const name = document.getElementById("pName").value.trim();
      const gender = document.getElementById("pGender").value.trim() || "男";
      const birth = document.getElementById("pBirth").value.trim();
      const missingDate = document.getElementById("pMissing").value.trim() || "2008年11月30日";
      const detail = document.getElementById("pDetail").value.trim();
      const contact = document.getElementById("pContact").value.trim() || currentUser;
      const phone = document.getElementById("pPhone").value.trim() || "未填写";
      const msg = document.getElementById("postMsg");

      if (!name) {
        msg.textContent = "请填写失踪人姓名。";
        return;
      }

      // 1:1 原片行为：提交“林晓东”仅返回“提交失败”
      if (name === "林晓东") {
        msg.textContent = "提交失败";
        return;
      }

      const id = String(418 + userNotices.length);
      const now = new Date();
      const pad = (x) => String(x).padStart(2, "0");
      const timeStr = `2008-11-30 ${pad(now.getHours())}:${pad(now.getMinutes())}`;
      const paragraphs = detail
        ? detail.split(/\r?\n/).filter((s) => s.trim())
        : [
            `${name}，${gender}${birth ? `，${birth}生` : ""}。`,
            `${missingDate}起与家人朋友失去联系。`,
            `有知其下落者，请与联系人联系，必有重谢。`
          ];

      const item = {
        id,
        path: `/xr/2008/1130/${id}.html`,
        date: "2008-11-30",
        time: timeStr,
        views: 1,
        name,
        gender,
        birth,
        missingDate,
        paragraphs,
        contact,
        phone,
        photo: uploadedPhotoDataUrl || "",
        owner: currentUser,
        isUser: true
      };

      userNotices.unshift(item);
      saveStorage();
      navigate(item.path);
    });
  }

  // ==================== 我发布的信息 (/member/my.asp) ====================
  function renderMyPosts() {
    setNavActive("");
    document.title = "我发布的信息_雾溪县寻人信息网";
    setBreadcrumb(`<a href="/" data-link="/">首页</a> &gt; 我发布的信息`);

    if (!currentUser) {
      navigate("/member/login.asp");
      return;
    }

    const mine = allNotices().filter((n) => n.owner === currentUser);
    const rows = mine
      .map(
        (n) => `
        <tr>
          <td>${esc(n.id)}.html</td>
          <td><a href="${esc(n.path)}" data-link="${esc(n.path)}">寻人启事：${esc(n.name)}</a></td>
          <td>${esc(n.time)}</td>
          <td>
            <a href="${esc(n.path)}" data-link="${esc(n.path)}">查看</a>
            &nbsp;|&nbsp;
            <a href="#" class="del-link" data-id="${esc(n.id)}" data-user="${n.isUser ? "1" : "0"}">删除</a>
          </td>
        </tr>
      `
      )
      .join("");

    document.getElementById("appRoot").innerHTML = `
      <div class="section-box">
        <div class="section-hd">
          <span>我发布的信息（${esc(currentUser)}）</span>
          <a class="more" href="/member/post.asp" data-link="/member/post.asp">发布新启事</a>
        </div>
        <div style="padding:12px;">
          ${
            mine.length
              ? `
            <table class="manage-table">
              <thead>
                <tr>
                  <th style="width:86px;">编号</th>
                  <th>标题</th>
                  <th style="width:140px;">发布时间</th>
                  <th style="width:110px;">操作</th>
                </tr>
              </thead>
              <tbody>${rows}</tbody>
            </table>
          `
              : `<div class="empty-tip">您尚未发布任何信息。</div>`
          }
        </div>
      </div>
    `;

    document.querySelectorAll(".del-link").forEach((el) => {
      el.addEventListener("click", (e) => {
        e.preventDefault();
        const id = el.dataset.id;
        const isUser = el.dataset.user === "1";
        if (!window.confirm("确定要删除这条信息吗？")) return;
        if (isUser) {
          userNotices = userNotices.filter((x) => x.id !== id);
          saveStorage();
          renderMyPosts();
        } else {
          window.alert("删除失败：该记录已锁定。");
        }
      });
    });
  }

  // ==================== 其他栏目页 ====================
  function renderEmptyChannel(navKey, title) {
    setNavActive(navKey);
    document.title = `${title}_雾溪县寻人信息网`;
    setBreadcrumb(`<a href="/" data-link="/">首页</a> &gt; ${esc(title)}`);
    document.getElementById("appRoot").innerHTML = `
      <div class="section-box">
        <div class="section-hd"><span>${esc(title)}</span></div>
        <div class="empty-tip">暂无相关记录。</div>
      </div>
    `;
  }

  function renderContact() {
    setNavActive("contact");
    document.title = "联系我们_雾溪县寻人信息网";
    setBreadcrumb(`<a href="/" data-link="/">首页</a> &gt; 联系我们`);
    document.getElementById("appRoot").innerHTML = `
      <div class="section-box">
        <div class="section-hd"><span>联系我们</span></div>
        <div style="padding:14px 18px;" class="contact-info">
          <div>网站名称：雾溪县寻人信息网</div>
          <div>所在地区：霁川省雾溪县城关镇</div>
          <div>服务性质：寻人寻亲公益信息发布平台</div>
          <div>备案编号：雾ICP备08003147号</div>
        </div>
      </div>
    `;
  }

  function renderAdmin403() {
    setNavActive("");
    document.title = "403 Forbidden";
    setBreadcrumb(`<a href="/" data-link="/">首页</a> &gt; admin`);
    document.getElementById("appRoot").innerHTML = `
      <div class="err-403">
        <h2>403 Forbidden</h2>
        <p>nginx/0.6.32</p>
      </div>
    `;
  }

  // ==================== 路由分发 ====================
  function render() {
    const p = getPath();
    if (p === "/" || p === "/index.html" || p === "/index.asp") {
      renderList(true);
    } else if (p === "/xr" || p === "/xr/") {
      renderList(false);
    } else if (/^\/xr\/\d+\/\d+\/(\d+)\.html$/i.test(p)) {
      const m = p.match(/(\d+)\.html$/i);
      renderNotice(m[1]);
    } else if (p === "/xq" || p === "/xq/") {
      renderEmptyChannel("xq", "寻亲启事");
    } else if (p === "/rl" || p === "/rl/") {
      renderEmptyChannel("rl", "认领启事");
    } else if (p === "/member/reg.asp") {
      renderReg();
    } else if (p === "/member/login.asp") {
      renderLogin();
    } else if (p === "/member/post.asp") {
      renderPost();
    } else if (p === "/member/my.asp") {
      renderMyPosts();
    } else if (p === "/contact.asp") {
      renderContact();
    } else if (p === "/admin" || p === "/admin/") {
      renderAdmin403();
    } else {
      renderList(true);
    }
    window.scrollTo(0, 0);
  }

  // 全局拦截站内链接实现无刷新真实路径跳转
  document.addEventListener("click", (e) => {
    const a = e.target.closest("a[data-link]");
    if (!a) return;
    e.preventDefault();
    navigate(a.getAttribute("data-link"));
  });

  window.addEventListener("popstate", render);
  window.addEventListener("hashchange", render);

  loadStorage();
  renderMemberBar();
  render();
})();
