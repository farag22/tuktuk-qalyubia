/* توكتوك القليوبية — السكربت المشترك لكل الصفحات */
(function () {
  "use strict";

  var SUPA_URL = "https://xckmtyvpehoriwteugnq.supabase.co";
  var SUPA_KEY = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Inhja210eXZwZWhvcml3dGV1Z25xIiwicm9sZSI6ImFub24iLCJpYXQiOjE3OTA1MzMwMTEsImV4cCI6MjEwNjEwOTAxMX0.2IYyZY_apFnXmJ4vWFB3fXP73_PD1cgoJpREYJf-QM0";
  var PHONE_DOMAIN = "phone.sahil-drive.app";
  var APK_RIDER = "https://github.com/farag22/review/releases/download/apk-1.6-16/sahil-drive-rider-1.6.apk";
  var APK_CAPTAIN = "https://github.com/farag22/review/releases/download/apk-1.6-16/sahil-drive-captain-1.6.apk";

  /* العروض من offers.json */
  var listEl = document.getElementById("offers-list");
  var titleEl = document.getElementById("offers-title");
  var subEl = document.getElementById("offers-sub");
  var hasOffers = !!listEl;

  if (hasOffers) {
  function esc(s) {
    return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }

  function renderOffers(cfg) {
    if (!cfg) return;
    if (cfg.title) titleEl.textContent = cfg.title;
    if (cfg.subtitle) subEl.textContent = cfg.subtitle;
    if (cfg.enabled === false) {
      listEl.innerHTML = '<p class="empty">مفيش عروض شغالة دلوقتي.</p>';
      return;
    }
    if (!Array.isArray(cfg.offers) || !cfg.offers.length) return;
    listEl.innerHTML = cfg.offers.map(function (o) {
      return '<div class="offer">' +
        (o.badge ? '<span class="badge">' + esc(o.badge) + "</span>" : "") +
        "<h3>" + esc(o.title || "") + "</h3>" +
        "<p>" + esc(o.text || "") + "</p>" +
        (o.until ? '<span class="until">' + esc(o.until) + "</span>" : "") +
        "</div>";
    }).join("");
  }

  fetch("offers.json?ts=" + Date.now(), { cache: "no-store" })
    .then(function (r) { return r.ok ? r.json() : null; })
    .then(renderOffers)
    .catch(function () {});
  }

  /* ظهور تدريجي */
  var reveals = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window) {
    var io = new IntersectionObserver(function (es) {
      es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } });
    }, { rootMargin: "0px 0px -8% 0px", threshold: 0.06 });
    reveals.forEach(function (el) { io.observe(el); });
  } else {
    reveals.forEach(function (el) { el.classList.add("in"); });
  }

  /* التسجيل */
  var role = "rider";
  var tabs = document.querySelectorAll(".tabs button");
  var form = document.getElementById("signup-form");
  var msg = document.getElementById("form-msg");
  var submitBtn = document.getElementById("submit-btn");
  var successBox = document.getElementById("success-box");
  var formCard = document.getElementById("form-card");
  if (form) {

  tabs.forEach(function (tab) {
    tab.addEventListener("click", function () {
      role = tab.dataset.role;
      tabs.forEach(function (t) { t.setAttribute("aria-selected", String(t === tab)); });
      submitBtn.textContent = role === "captain" ? "إنشاء حساب كابتن" : "إنشاء الحساب";
      hideMsg();
    });
  });

  function showMsg(text, kind) { msg.className = "msg " + kind; msg.textContent = text; }
  function hideMsg() { msg.className = "msg"; msg.textContent = ""; }

  function normalizePhone(v) {
    var d = String(v || "").replace(/\D/g, "");
    if (d.indexOf("0020") === 0) d = d.slice(4);
    if (d.indexOf("20") === 0 && d.length === 12) d = "0" + d.slice(2);
    return d;
  }

  form.addEventListener("submit", function (e) {
    e.preventDefault();
    hideMsg();

    var name = document.getElementById("f-name").value.trim();
    var phone = normalizePhone(document.getElementById("f-phone").value);
    var city = document.getElementById("f-city").value;
    var pass = document.getElementById("f-pass").value;

    if (name.length < 3) { showMsg("اكتب اسمك بالكامل.", "err"); return; }
    if (!/^01[0125][0-9]{8}$/.test(phone)) { showMsg("رقم الموبايل مش صح — لازم يبدأ بـ 010 أو 011 أو 012 أو 015 ويكون 11 رقم.", "err"); return; }
    if (!city) { showMsg("اختار المدينة أو المركز.", "err"); return; }
    if (pass.length < 6) { showMsg("كلمة السر لازم ٦ حروف أو أرقام على الأقل.", "err"); return; }

    submitBtn.disabled = true;
    var oldLabel = submitBtn.textContent;
    submitBtn.textContent = "جاري إنشاء الحساب…";

    fetch(SUPA_URL + "/auth/v1/signup", {
      method: "POST",
      headers: { "Content-Type": "application/json", apikey: SUPA_KEY },
      body: JSON.stringify({
        email: phone + "@" + PHONE_DOMAIN,
        password: pass,
        data: { full_name: name, phone: phone, city: city, role: role }
      })
    })
      .then(function (r) { return r.json().then(function (body) { return { ok: r.ok, body: body }; }); })
      .then(function (res) {
        var b = res.body || {};
        if (!res.ok) {
          var raw = String(b.msg || b.message || b.error_description || "").toLowerCase();
          if (raw.indexOf("already") > -1 || raw.indexOf("registered") > -1) {
            showMsg("الرقم ده مسجّل بالفعل. سجّل الدخول من التطبيق بنفس الموبايل وكلمة السر.", "err");
          } else if (raw.indexOf("password") > -1) {
            showMsg("كلمة السر ضعيفة — جرّب كلمة أطول.", "err");
          } else if (raw.indexOf("rate limit") > -1 || raw.indexOf("too many") > -1) {
            showMsg("محاولات كتير في وقت قصير — استنى دقيقة وجرّب تاني.", "err");
          } else {
            showMsg("مش قادر أنشئ الحساب دلوقتي. جرّب تاني بعد شوية.", "err");
          }
          return;
        }

        var user = b.user || b;
        var token = b.access_token || (b.session && b.session.access_token);
        var uid = user && user.id;
        if (!uid) { showMsg("حصلت مشكلة في إنشاء الحساب. جرّب تاني.", "err"); return; }

        var saveProfile = token
          ? fetch(SUPA_URL + "/rest/v1/profiles", {
              method: "POST",
              headers: {
                "Content-Type": "application/json",
                apikey: SUPA_KEY,
                Authorization: "Bearer " + token,
                Prefer: "resolution=merge-duplicates,return=minimal"
              },
              body: JSON.stringify({ id: uid, full_name: name, phone: phone, role: role })
            }).catch(function () {})
          : Promise.resolve();

        saveProfile.then(function () {
          form.hidden = true;
          successBox.hidden = false;
          document.getElementById("success-title").textContent = role === "captain" ? "تم إنشاء حساب الكابتن" : "تم إنشاء حسابك";
          document.getElementById("success-text").textContent = role === "captain"
            ? "نزّل تطبيق الكابتن وادخل بنفس رقم الموبايل وكلمة السر. حساب الكابتن بيتفعّل بعد مراجعة الإدارة."
            : "نزّل تطبيق الراكب وادخل بنفس رقم الموبايل وكلمة السر.";
          document.getElementById("success-links").innerHTML = role === "captain"
            ? '<a class="r" href="' + APK_CAPTAIN + '" rel="noopener">حمّل تطبيق الكابتن</a><a class="c" href="' + APK_RIDER + '" rel="noopener">حمّل تطبيق الراكب</a>'
            : '<a class="r" href="' + APK_RIDER + '" rel="noopener">حمّل تطبيق الراكب</a><a class="c" href="' + APK_CAPTAIN + '" rel="noopener">حمّل تطبيق الكابتن</a>';
          formCard.scrollIntoView({ behavior: "smooth", block: "center" });
        });
      })
      .catch(function () { showMsg("مش قادر أوصل للسيرفر. اتأكد من النت وجرّب تاني.", "err"); })
      .then(function () { submitBtn.disabled = false; submitBtn.textContent = oldLabel; });
  });

  document.getElementById("again-btn").addEventListener("click", function () {
    successBox.hidden = true;
    form.hidden = false;
    form.reset();
    hideMsg();
  });
  }
})();

(function(){
  var slides=[].slice.call(document.querySelectorAll('.mini'));
  if(!slides.length) return;
  var dots=[].slice.call(document.querySelectorAll('.look-dot'));
  var capEl=document.getElementById('look-cap');
  var caps=[
    '<b>١ · اطلب من مكانك</b> — التطبيق بيلقط موقعك، وانت تحدد وجهتك.',
    '<b>٢ · شوف السعر قبل ما تأكد</b> — توكتوك ١٢ ج.م · موتوسيكل ١١ ج.م.',
    '<b>٣ · أكد وادفع كاش</b> — بتدفع للكابتن لما توصل.'
  ];
  var i=0,timer=null;
  function show(n){
    i=(n+slides.length)%slides.length;
    slides.forEach(function(el,k){el.classList.toggle('on',k===i)});
    dots.forEach(function(d,k){d.setAttribute('aria-selected',k===i?'true':'false')});
    if(capEl) capEl.innerHTML=caps[i];
  }
  function stop(){if(timer){clearInterval(timer);timer=null;}}
  function start(){
    stop();
    if(window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    timer=setInterval(function(){show(i+1)},4200);
  }
  dots.forEach(function(d,k){d.addEventListener('click',function(){show(k);start();})});
  var stage=document.querySelector('.look-stage');
  if(stage){stage.addEventListener('mouseenter',stop);stage.addEventListener('mouseleave',start);stage.addEventListener('focusin',stop);}
  show(0);start();
})();

(function(){
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  /* stagger */
  var groups=[].slice.call(document.querySelectorAll('.cards,.steps,.chips'));
  groups.forEach(function(g){
    [].slice.call(g.children).forEach(function(c,i){
      if(!c.classList.contains('reveal')){c.classList.add('reveal');}
      c.style.setProperty('--d',(i*90)+'ms');
    });
  });
  if('IntersectionObserver' in window){
    var gio=new IntersectionObserver(function(es){
      es.forEach(function(e){ if(e.isIntersecting){ e.target.classList.add('in'); gio.unobserve(e.target); } });
    },{rootMargin:'0px 0px -6% 0px',threshold:0.05});
    groups.forEach(function(g){ gio.observe(g); });
  } else { groups.forEach(function(g){ g.classList.add('in'); }); }
  /* 3D phone */
  var stage=document.querySelector('.look-stage'), side=document.querySelector('.look-side');
  if(stage&&side){
    var tx=-9,ty=4,cx=-9,cy=4,raf=null;
    function loop(){
      cx+=(tx-cx)*.09; cy+=(ty-cy)*.09;
      stage.style.transform='perspective(1200px) rotateY('+cx.toFixed(2)+'deg) rotateX('+cy.toFixed(2)+'deg)';
      if(Math.abs(tx-cx)>.05||Math.abs(ty-cy)>.05){raf=requestAnimationFrame(loop);}else{raf=null;}
    }
    function kick(){ if(!raf) raf=requestAnimationFrame(loop); }
    if(window.matchMedia('(pointer:fine)').matches){
      window.addEventListener('pointermove',function(e){
        var r=side.getBoundingClientRect(), mx=r.left+r.width/2, my=r.top+r.height/2;
        tx=-9+((e.clientX-mx)/window.innerWidth)*16;
        ty=4-((e.clientY-my)/window.innerHeight)*12;
        kick();
      },{passive:true});
    }else{
      window.addEventListener('scroll',function(){
        var r=side.getBoundingClientRect();
        var p=Math.max(-1,Math.min(1,(window.innerHeight/2-(r.top+r.height/2))/window.innerHeight));
        tx=-9+p*10; ty=4+p*4; kick();
      },{passive:true});
    }
  }
  /* parallax على صورة التغطية */
  var bg=document.querySelector('.coverage .bg img');
  if(bg){
    window.addEventListener('scroll',function(){
      var host=bg.parentElement, r=host.getBoundingClientRect();
      if(r.bottom<0||r.top>window.innerHeight) return;
      var p=(window.innerHeight-r.top)/(window.innerHeight+r.height);
      bg.style.transform='translate3d(0,'+((p-.5)*44).toFixed(1)+'px,0) scale(1.08)';
    },{passive:true});
  }
})();

(function(){
  var btn=document.querySelector('.nav-toggle'), nav=document.getElementById('nav');
  if(!btn||!nav) return;
  btn.addEventListener('click',function(){
    var open=nav.classList.toggle('open');
    btn.setAttribute('aria-expanded',String(open));
  });
  nav.addEventListener('click',function(e){
    if(e.target && e.target.tagName==='A'){ nav.classList.remove('open'); btn.setAttribute('aria-expanded','false'); }
  });
  window.addEventListener('resize',function(){
    if(window.innerWidth>900){ nav.classList.remove('open'); btn.setAttribute('aria-expanded','false'); }
  });
})();
