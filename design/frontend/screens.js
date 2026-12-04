// The 24 screens and 3 shared parts of the UI drafts design canvas, one AF.define each (rendered by runtime.js).

AF.define("AccountType", "<div class=\"af af-page\" dir=\"rtl\" lang=\"ar\" data-appearance=\"{{appearance}}\" data-section=\"main\" style=\"font-family: var(--font); color: var(--text); background: var(--canvas)\">\n  <div class=\"af-atmosphere\" aria-hidden=\"true\"></div>\n  <header class=\"af-glass\" style=\"position: relative; z-index: 2; display: flex; align-items: center; justify-content: space-between; height: 64px; padding-inline: 20px\">\n    <a class=\"af-logo\" href=\"Main.dc.html\" aria-label=\"أفلامي، الرئيسية\"><span class=\"af-rec\" aria-hidden=\"true\"></span><span>أفلامي</span></a>\n    <div class=\"af-line\" style=\"gap: 4px\">\n      <button class=\"af-iconbtn\" type=\"button\" lang=\"en\" aria-label=\"English\" style=\"font-size: var(--t-caption); font-weight: 600\">EN</button>\n      <button class=\"af-iconbtn\" type=\"button\" aria-label=\"{{lookLabel}}\" onClick=\"{{toggleLook}}\">\n        <svg class=\"af-ic\" viewBox=\"0 0 24 24\" aria-hidden=\"true\"><path d=\"{{lookIcon}}\"></path></svg>\n      </button>\n    </div>\n  </header>\n  <span class=\"af-merge\" aria-hidden=\"true\" style=\"position: relative; z-index: 2\"></span>\n\n  <main style=\"position: relative; z-index: 1; max-width: 980px; margin-inline: auto; padding: 56px var(--gutter) 72px; display: flex; flex-direction: column; align-items: center; gap: 36px; text-align: center\">\n    <div class=\"af-stack\" style=\"gap: 12px; align-items: center\">\n      <p class=\"af-eyebrow\">الخطوة 2 من 2</p>\n      <h1 class=\"af-h1\" id=\"typeTitle\" style=\"font-size: clamp(2rem, 1.6rem + 1.6vw, 2.75rem)\">اختر نوع حسابك</h1>\n      <p class=\"af-muted\" style=\"font-size: var(--t-lead); max-width: 52ch\">اختر ما يناسب استخدامك لأفلامي. يمكن للمشاهد أن يصبح صانع أفلام لاحقًا من الإعدادات.</p>\n    </div>\n\n    <div role=\"radiogroup\" aria-labelledby=\"typeTitle\" style=\"width: 100%; display: flex; flex-wrap: wrap; gap: 24px; justify-content: center\">\n      <sc-for list=\"{{cards}}\" as=\"c\" hint-placeholder-count=\"2\">\n        <label class=\"af-choice\" data-on=\"{{c.on}}\" style=\"position: relative; flex: 1 1 340px; max-width: 440px; min-width: 0; flex-direction: column; align-items: center; text-align: center; gap: 16px; padding: 36px 28px 32px; border-radius: var(--r-lg)\">\n          <input type=\"radio\" name=\"type\" checked=\"{{c.checked}}\" onChange=\"{{c.pick}}\" style=\"position: absolute; top: 18px; inset-inline-start: 18px; margin: 0\">\n          <span class=\"af-charslot\" aria-hidden=\"true\" style=\"width: 190px; height: 190px\"><span>{{c.slot}}</span></span>\n          <span class=\"af-h2\" style=\"margin-top: 4px\">{{c.label}}</span>\n          <span class=\"af-muted\" style=\"max-width: 34ch\">{{c.desc}}</span>\n        </label>\n      </sc-for>\n    </div>\n\n    <div class=\"af-line\" style=\"gap: 12px; justify-content: center; flex-wrap: wrap\">\n      <a class=\"af-btn af-btn--ghost\" href=\"SignIn.dc.html\" style=\"height: 48px\">رجوع</a>\n      <a class=\"af-btn af-btn--primary\" href=\"{{nextHref}}\" aria-disabled=\"{{notChosen}}\" style=\"height: 48px; min-width: 240px\">{{nextLabel}}</a>\n    </div>\n  </main>\n</div>", {"appearance": "ink", "chosen": "none"}, function (DCLogic) {
class Component extends DCLogic {
  constructor(props) {
    super(props);
    this.state = { type: null, look: null };
  }
  renderVals() {
    var self = this, s = this.state;
    var appearance = s.look || this.props.appearance || 'ink';
    var type = s.type || (this.props.chosen && this.props.chosen !== 'none' ? this.props.chosen : null);
    var CARDS = [
      { id: 'creator', label: 'صانع أفلام', slot: 'صورة صانع الأفلام', desc: 'تنشئ مشاريع، وتتقدم لإعلانات الكاستنق، وتنضم إلى فرق، وتقيّم الأفلام.' },
      { id: 'viewer', label: 'مشاهد', slot: 'صورة المشاهد', desc: 'تشاهد الأفلام المنشورة، وتبدي إعجابك بها أو عدمه.' }
    ];
    var LABELS = { creator: 'إنشاء حساب صانع أفلام', viewer: 'إنشاء حساب مشاهد' };
    var HREFS = { creator: 'Projects.dc.html', viewer: 'Main.dc.html' };
    return {
      appearance: appearance,
      lookLabel: appearance === 'ink' ? 'المظهر الفاتح' : 'المظهر الداكن',
      lookIcon: appearance === 'ink' ? 'M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4M16 12a4 4 0 1 1-8 0 4 4 0 0 1 8 0' : 'M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z',
      toggleLook: function () { self.setState({ look: appearance === 'ink' ? 'paper' : 'ink' }); },
      cards: CARDS.map(function (c) {
        return { label: c.label, slot: c.slot, desc: c.desc, checked: type === c.id, on: type === c.id ? 'true' : 'false', pick: function () { self.setState({ type: c.id }); } };
      }),
      notChosen: type ? 'false' : 'true',
      nextHref: type ? HREFS[type] : '#type',
      nextLabel: type ? LABELS[type] : 'إنشاء الحساب'
    };
  }
}
return Component;
}, "أفلامي: نوع الحساب");

AF.define("Activity", "<div class=\"af af-page\" dir=\"rtl\" lang=\"ar\" data-appearance=\"{{appearance}}\" data-section=\"film\" style=\"font-family: var(--font); color: var(--text); background: var(--canvas)\">\n  <div class=\"af-atmosphere\" aria-hidden=\"true\"></div>\n  <dc-import name=\"TopBar\" appearance=\"{{appearance}}\" section=\"film\" toggle=\"{{toggleLook}}\" hint-size=\"100%,66px\"></dc-import>\n  <div class=\"af-body\">\n    <dc-import name=\"SideNav\" appearance=\"{{appearance}}\" section=\"film\" active=\"projects\" hint-size=\"248px,640px\"></dc-import>\n    <main class=\"af-main\">\n      <dc-import name=\"ProjectHead\" appearance=\"{{appearance}}\" tab=\"activity\" hint-size=\"100%,180px\"></dc-import>\n      <div class=\"af-spread\">\n        <div class=\"af-line\">\n          <sc-for list=\"{{filters}}\" as=\"f\" hint-placeholder-count=\"5\">\n            <button class=\"af-chip\" type=\"button\" aria-pressed=\"{{f.pressed}}\" onClick=\"{{f.pick}}\">{{f.label}}</button>\n          </sc-for>\n        </div>\n        <p class=\"af-faint af-small\">السجل للقراءة فقط: لا يُعدَّل ولا يُحذف. يراه المالك والمديرون.</p>\n      </div>\n      <div class=\"af-stack\" style=\"gap: 20px; max-width: 920px\">\n        <sc-for list=\"{{days}}\" as=\"d\" hint-placeholder-count=\"3\">\n          <section class=\"af-panel\" style=\"gap: 4px; padding-block: 18px\">\n            <h2 class=\"af-h3 af-faint\" style=\"font-weight: 500\">{{d.label}}</h2>\n            <ol class=\"af-list\">\n              <sc-for list=\"{{d.items}}\" as=\"e\" hint-placeholder-count=\"3\">\n                <li class=\"af-row\" style=\"align-items: flex-start\">\n                  <span class=\"af-avatar\" aria-hidden=\"true\" style=\"width: 32px; height: 32px\">{{e.initial}}</span>\n                  <div class=\"af-stack\" style=\"gap: 4px; flex: 1; min-width: 0\">\n                    <p><strong style=\"font-weight: 500\">{{e.who}}</strong> {{e.text}} <strong style=\"font-weight: 500\">{{e.object}}</strong></p>\n                    <span class=\"af-line af-faint af-micro\" style=\"gap: 6px\"><span class=\"af-tabdot\" data-section=\"{{e.section}}\" aria-hidden=\"true\"></span>{{e.kind}}<sc-if value=\"{{e.ai}}\" hint-placeholder-val=\"{{ false }}\"><span class=\"af-tag\" style=\"height: 20px\">اقتراح بالذكاء الاصطناعي</span></sc-if></span>\n                  </div>\n                  <time class=\"af-num af-faint af-small\" style=\"flex: none\">{{e.time}}</time>\n                </li>\n              </sc-for>\n            </ol>\n          </section>\n        </sc-for>\n      </div>\n    </main>\n  </div>\n</div>", {"appearance": "ink"}, function (DCLogic) {
class Component extends DCLogic {
  constructor(props) { super(props); this.state = { look: null, f: 'all' }; }
  renderVals() {
    var self = this, s = this.state;
    var appearance = s.look || this.props.appearance || 'ink';
    var KIND = { approve: ['film', 'اعتماد'], casting: ['casting', 'الكاستنق'], tasks: ['tasks', 'المهام'], team: ['projects', 'الفريق والمشروع'] };
    var E = [
      { day: 'اليوم', time: '10:42', who: 'سارة الحربي', initial: 'س', text: 'اعتمدت كريدت', object: '«تمثيل: هند الأحمدي بدور مريم»', k: 'approve' },
      { day: 'اليوم', time: '10:15', who: 'سارة الحربي', initial: 'س', text: 'قبلت طلب', object: 'هند الأحمدي لدور «مريم»', k: 'casting' },
      { day: 'اليوم', time: '09:30', who: 'سارة الحربي', initial: 'س', text: 'اعتمدت المهمة المقترحة', object: '«تجهيز إكسسوارات غرفة الأب»', k: 'approve', ai: true },
      { day: 'أمس', time: '21:05', who: 'أحمد الحازمي', initial: 'أ', text: 'نقل إلى «قيد التنفيذ» مهمة', object: '«مونتاج النسخة الأولى»', k: 'tasks' },
      { day: 'أمس', time: '18:20', who: 'سارة الحربي', initial: 'س', text: 'جعلت مديرًا', object: 'يوسف العمري', k: 'team' },
      { day: 'أمس', time: '16:00', who: 'خالد السبيعي', initial: 'خ', text: 'نشر إعلان كاستنق', object: '«مصمم أزياء»', k: 'casting' },
      { day: '20 نوفمبر', time: '21:40', who: 'يوسف العمري', initial: 'ي', text: 'رفع نسخة جديدة من', object: 'السيناريو', k: 'team' },
      { day: '20 نوفمبر', time: '17:10', who: 'سارة الحربي', initial: 'س', text: 'رفضت الإعلان المقترح', object: '«مساعد إنتاج»', k: 'approve', ai: true },
      { day: '20 نوفمبر', time: '12:00', who: 'لمى الدوسري', initial: 'ل', text: 'أنهت مهمة', object: '«تصميم غرفة الأب»', k: 'tasks' }
    ];
    var F = [['all', 'الكل'], ['approve', 'الاعتمادات'], ['casting', 'الكاستنق'], ['tasks', 'المهام'], ['team', 'الفريق والمشروع']];
    var list = E.filter(function (e) { return s.f === 'all' || e.k === s.f; });
    var days = [];
    list.forEach(function (e) {
      var d = days.length && days[days.length - 1].label === e.day ? days[days.length - 1] : null;
      if (!d) { d = { label: e.day, items: [] }; days.push(d); }
      d.items.push({ time: e.time, who: e.who, initial: e.initial, text: e.text, object: e.object, section: KIND[e.k][0], kind: KIND[e.k][1], ai: !!e.ai });
    });
    return {
      appearance: appearance,
      toggleLook: function () { self.setState({ look: appearance === 'ink' ? 'paper' : 'ink' }); },
      filters: F.map(function (f) { return { label: f[1], pressed: s.f === f[0] ? 'true' : 'false', pick: function () { self.setState({ f: f[0] }); } }; }),
      days: days
    };
  }
}
return Component;
}, "أفلامي: ظل النخلة، سجل النشاط");

AF.define("Applications", "<div class=\"af af-page\" dir=\"rtl\" lang=\"ar\" data-appearance=\"{{appearance}}\" data-section=\"casting\" style=\"font-family: var(--font); color: var(--text); background: var(--canvas)\">\n  <div class=\"af-atmosphere\" aria-hidden=\"true\"></div>\n  <dc-import name=\"TopBar\" appearance=\"{{appearance}}\" section=\"casting\" toggle=\"{{toggleLook}}\" hint-size=\"100%,66px\"></dc-import>\n  <div class=\"af-body\">\n    <dc-import name=\"SideNav\" appearance=\"{{appearance}}\" section=\"casting\" active=\"projects\" hint-size=\"248px,640px\"></dc-import>\n    <main class=\"af-main\">\n      <dc-import name=\"ProjectHead\" appearance=\"{{appearance}}\" tab=\"casting\" hint-size=\"100%,180px\"></dc-import>\n      <div class=\"af-cols\">\n        <aside class=\"af-col-side\" style=\"flex: 1 1 280px; max-width: 320px\">\n          <section class=\"af-panel\" aria-labelledby=\"h-calls\" style=\"padding: 18px; gap: 12px\">\n            <div class=\"af-spread\"><h2 class=\"af-h3\" id=\"h-calls\">إعلانات المشروع</h2><a class=\"af-btn af-btn--primary af-btn--sm\" href=\"NewCall.dc.html\">إعلان جديد</a></div>\n            <sc-for list=\"{{calls}}\" as=\"c\" hint-placeholder-count=\"3\">\n              <button class=\"af-choice\" type=\"button\" data-on=\"{{c.on}}\" aria-pressed=\"{{c.on}}\" onClick=\"{{c.pick}}\" style=\"text-align: start; width: 100%; flex-direction: column; gap: 4px\">\n                <span style=\"font-weight: 500\">{{c.title}}</span>\n                <span class=\"af-faint af-micro\">{{c.meta}}</span>\n              </button>\n            </sc-for>\n          </section>\n          <section class=\"af-panel\" style=\"padding: 18px; gap: 6px\">\n            <h2 class=\"af-h3\">قبول متقدم</h2>\n            <p class=\"af-muted af-small\">يصبح عضوًا في هذا المشروع وحده بدوره في الإعلان، ويصله إشعار. المالك أو المدير يقرر.</p>\n          </section>\n        </aside>\n\n        <section class=\"af-col-main\" aria-labelledby=\"h-call\">\n          <div class=\"af-panel\" style=\"gap: 14px\">\n            <div class=\"af-spread\">\n              <div class=\"af-stack\" style=\"gap: 4px\">\n                <h2 class=\"af-h2\" id=\"h-call\">تمثيل: دور «أم مريم»</h2>\n                <span class=\"af-faint af-small\">مفتوح · آخر موعد <span class=\"af-num\">8</span> ديسمبر · <span class=\"af-num\">14</span> طلبًا</span>\n              </div>\n              <div class=\"af-line\" style=\"gap: 6px\">\n                <button class=\"af-btn af-btn--sm\" type=\"button\">نسخ الرابط العام</button>\n                <a class=\"af-btn af-btn--sm\" href=\"NewCall.dc.html\">تعديل</a>\n                <button class=\"af-btn af-btn--ghost af-btn--sm\" type=\"button\">إغلاق الإعلان</button>\n              </div>\n            </div>\n            <div role=\"tablist\" aria-label=\"حالة الطلبات\" class=\"af-tabs\">\n              <sc-for list=\"{{filters}}\" as=\"f\" hint-placeholder-count=\"4\">\n                <button class=\"af-tab\" type=\"button\" role=\"tab\" aria-selected=\"{{f.sel}}\" onClick=\"{{f.pick}}\">{{f.label}} <span class=\"af-num af-faint\">{{f.n}}</span></button>\n              </sc-for>\n            </div>\n            <sc-if value=\"{{toast}}\" hint-placeholder-val=\"{{ false }}\">\n              <p class=\"af-banner af-small\" role=\"status\" style=\"padding: 10px 14px\">{{toastText}}</p>\n            </sc-if>\n          </div>\n\n          <sc-if value=\"{{none}}\" hint-placeholder-val=\"{{ false }}\">\n            <div class=\"af-panel\" style=\"align-items: center; text-align: center; padding: 48px\">\n              <div class=\"af-charslot\" style=\"width: 120px; height: 120px\">شخصية الكاستنق</div>\n              <p class=\"af-muted\">لا طلبات هنا بعد.</p>\n            </div>\n          </sc-if>\n\n          <div style=\"display: grid; grid-template-columns: repeat(auto-fill, minmax(280px, 1fr)); gap: 16px\">\n            <sc-for list=\"{{apps}}\" as=\"a\" hint-placeholder-count=\"4\">\n              <article class=\"af-panel\" style=\"gap: 12px; padding: 18px\">\n                <div class=\"af-line\" style=\"flex-wrap: nowrap; gap: 12px\">\n                  <span class=\"af-avatar af-avatar--lg\" aria-hidden=\"true\">{{a.initial}}</span>\n                  <div class=\"af-stack\" style=\"gap: 0; flex: 1; min-width: 0\">\n                    <a href=\"Profile.dc.html\" style=\"font-weight: 500\">{{a.name}}</a>\n                    <span class=\"af-faint af-micro\">{{a.when}}{{a.photoNote}}</span>\n                  </div>\n                  <button class=\"af-iconbtn\" type=\"button\" aria-pressed=\"{{a.shortStr}}\" aria-label=\"{{a.shortLabel}}\" onClick=\"{{a.toggleShort}}\" style=\"color: {{a.starColor}}\">\n                    <svg class=\"af-ic\" viewBox=\"0 0 24 24\" aria-hidden=\"true\" style=\"fill: {{a.starFill}}\"><path d=\"M12 2.8l2.8 5.9 6.4.8-4.7 4.5 1.2 6.4L12 17.3l-5.7 3.1 1.2-6.4-4.7-4.5 6.4-.8z\"></path></svg>\n                  </button>\n                </div>\n                <p class=\"af-muted af-small af-clamp-3\" style=\"line-height: var(--lh-body)\">{{a.msg}}</p>\n                <sc-if value=\"{{a.hasLink}}\" hint-placeholder-val=\"{{ false }}\"><a class=\"af-link\" href=\"#work\" dir=\"ltr\" style=\"min-height: 0; align-self: flex-start\">{{a.link}}</a></sc-if>\n                <sc-if value=\"{{a.open}}\" hint-placeholder-val=\"{{ true }}\">\n                  <div class=\"af-line\" style=\"gap: 8px; padding-top: 4px\">\n                    <button class=\"af-btn af-btn--primary af-btn--sm\" type=\"button\" onClick=\"{{a.accept}}\">قبول</button>\n                    <button class=\"af-btn af-btn--ghost af-btn--sm\" type=\"button\" onClick=\"{{a.reject}}\">رفض</button>\n                  </div>\n                </sc-if>\n                <sc-if value=\"{{a.closed}}\" hint-placeholder-val=\"{{ false }}\"><span class=\"af-state\">{{a.result}}</span></sc-if>\n              </article>\n            </sc-for>\n          </div>\n        </section>\n      </div>\n    </main>\n  </div>\n</div>", {"appearance": "ink"}, function (DCLogic) {
class Component extends DCLogic {
  constructor(props) {
    super(props);
    this.state = {
      look: null, call: 'mom', filter: 'new', toast: '',
      st: { a1: 'new', a2: 'new', a3: 'short', a4: 'new', a5: 'short', a6: 'new', a7: 'rejected' }
    };
  }
  renderVals() {
    var self = this, s = this.state;
    var appearance = s.look || this.props.appearance || 'ink';
    var A = [
      { id: 'a1', name: 'أسماء الغامدي', initial: 'أ', when: 'قبل ساعتين', photo: true, msg: 'مثّلت في مسرح الجامعة ثلاث سنوات، وأعرف بيوت الأحساء ولهجتها جيدًا. الدور قريب مني لأن أمي تشبه أم مريم في صمتها.', link: 'vimeo.com/asma-g' },
      { id: 'a2', name: 'نوف العتيبي', initial: 'ن', when: 'أمس', photo: false, msg: 'أول تجربة لي أمام الكاميرا، لكنني درست التمثيل في دورات نادي السينما وأتعلم بسرعة.', link: '' },
      { id: 'a3', name: 'منيرة الشهري', initial: 'م', when: 'قبل يومين', photo: true, msg: 'شاركت في فيلمين قصيرين عُرضا في مهرجان أفلام السعودية، وأحب الأدوار الهادئة التي تقول الكثير بلا كلام.', link: 'instagram.com/munira.acts' },
      { id: 'a4', name: 'ريما القرني', initial: 'ر', when: 'قبل يومين', photo: true, msg: 'ممثلة مسرح منذ عشر سنوات. متاحة أول يناير، ويمكنني الحضور إلى الأحساء قبل التصوير بيوم.', link: '' },
      { id: 'a5', name: 'هيا السبيعي', initial: 'ه', when: 'قبل 3 أيام', photo: true, msg: 'أعمل في التعليق الصوتي وأريد أن أبدأ في التمثيل. أرفقت تسجيلًا لمشهد قرأته من نص مشابه.', link: 'soundcloud.com/haya-s' },
      { id: 'a6', name: 'مها الدوسري', initial: 'م', when: 'قبل 4 أيام', photo: false, msg: 'شاهدت فيلمكم «رسالة لم تُرسل» وأحببته، وأتمنى أن أكون جزءًا من عملكم القادم.', link: '' },
      { id: 'a7', name: 'لطيفة العمري', initial: 'ل', when: 'قبل أسبوع', photo: false, msg: 'خبرة في الإعلانات التجارية.', link: '' }
    ];
    var F = [['new', 'جديدة'], ['short', 'القائمة المختصرة'], ['accepted', 'مقبولة'], ['rejected', 'مرفوضة']];
    function setSt(id, v, toast) { var n = Object.assign({}, s.st); n[id] = v; self.setState({ st: n, toast: toast || '' }); }
    var apps = A.filter(function (a) { return s.st[a.id] === s.filter; }).map(function (a) {
      var st = s.st[a.id];
      var isShort = st === 'short';
      return {
        name: a.name, initial: a.initial, when: a.when, photoNote: a.photo ? ' · أرفقت صورة' : '', msg: a.msg, link: a.link, hasLink: !!a.link,
        shortStr: isShort ? 'true' : 'false',
        shortLabel: isShort ? 'إزالة من القائمة المختصرة' : 'إضافة إلى القائمة المختصرة',
        starColor: isShort ? 'var(--accent-text)' : 'var(--text-3)',
        starFill: isShort ? 'currentColor' : 'none',
        toggleShort: function () { setSt(a.id, isShort ? 'new' : 'short'); },
        open: st === 'new' || st === 'short',
        closed: st === 'accepted' || st === 'rejected',
        result: st === 'accepted' ? 'مقبولة · أصبحت عضوًا' : 'مرفوضة · وصلها إشعار',
        accept: function () { setSt(a.id, 'accepted', 'قُبلت ' + a.name + ' وأصبحت عضوًا في فريق «ظل النخلة» بدور «أم مريم». وصلها إشعار.'); },
        reject: function () { setSt(a.id, 'rejected'); }
      };
    });
    var CALLS = [
      { id: 'mom', title: 'تمثيل: دور «أم مريم»', meta: 'مفتوح · 14 طلبًا · 4 جديدة' },
      { id: 'cos', title: 'مصمم أزياء', meta: 'مفتوح · 4 طلبات' },
      { id: 'ad', title: 'مساعد مخرج', meta: 'مغلق · قُبل 1 من 9' }
    ];
    return {
      appearance: appearance,
      toggleLook: function () { self.setState({ look: appearance === 'ink' ? 'paper' : 'ink' }); },
      calls: CALLS.map(function (c) { return { title: c.title, meta: c.meta, on: c.id === s.call ? 'true' : 'false', pick: function () { self.setState({ call: c.id }); } }; }),
      filters: F.map(function (f) {
        return { label: f[1], n: A.filter(function (a) { return s.st[a.id] === f[0]; }).length, sel: s.filter === f[0] ? 'true' : 'false', pick: function () { self.setState({ filter: f[0], toast: '' }); } };
      }),
      apps: apps,
      none: apps.length === 0,
      toast: !!s.toast,
      toastText: s.toast
    };
  }
}
return Component;
}, "أفلامي: ظل النخلة، الكاستنق");

AF.define("Apply", "<div class=\"af af-page\" dir=\"rtl\" lang=\"ar\" data-appearance=\"{{appearance}}\" data-section=\"casting\" style=\"font-family: var(--font); color: var(--text); background: var(--canvas)\">\n  <div class=\"af-atmosphere\" aria-hidden=\"true\"></div>\n  <dc-import name=\"TopBar\" appearance=\"{{appearance}}\" section=\"casting\" toggle=\"{{toggleLook}}\" hint-size=\"100%,66px\"></dc-import>\n  <div class=\"af-body\">\n    <dc-import name=\"SideNav\" appearance=\"{{appearance}}\" section=\"casting\" active=\"casting\" hint-size=\"248px,640px\"></dc-import>\n    <main class=\"af-main\" style=\"max-width: 1180px\">\n      <nav aria-label=\"مسار الصفحة\" class=\"af-faint af-small\"><a href=\"CallPublic.dc.html\">إعلانات الكاستنق</a> <span aria-hidden=\"true\">/</span> <a href=\"CallPublic.dc.html\">ظل النخلة</a> <span aria-hidden=\"true\">/</span> التقديم</nav>\n      <div class=\"af-stack\" style=\"gap: 6px\">\n        <p class=\"af-eyebrow\">التقديم على دور</p>\n        <h1 class=\"af-title\">تمثيل: دور «أم مريم»</h1>\n      </div>\n\n      <div class=\"af-cols\">\n        <sc-if value=\"{{editing}}\" hint-placeholder-val=\"{{ true }}\">\n          <form class=\"af-panel af-col-main\" onSubmit=\"{{submit}}\" style=\"gap: 20px; max-width: 720px\" novalidate=\"novalidate\">\n            <div class=\"af-field\">\n              <label class=\"af-label\" for=\"msg\">رسالتك إلى فريق الفيلم</label>\n              <textarea class=\"af-textarea\" id=\"msg\" value=\"{{msg}}\" onChange=\"{{setMsg}}\" aria-invalid=\"{{msgInvalid}}\" aria-describedby=\"msg-help\" placeholder=\"من أنت، وما خبرتك، ولماذا يناسبك هذا الدور؟\" style=\"min-height: 160px\"></textarea>\n              <sc-if value=\"{{showErr}}\" hint-placeholder-val=\"{{ false }}\">\n                <span class=\"af-error\" role=\"alert\"><svg class=\"af-ic af-ic--sm\" viewBox=\"0 0 24 24\" aria-hidden=\"true\"><circle cx=\"12\" cy=\"12\" r=\"9\"></circle><path d=\"M12 8v5M12 16h.01\"></path></svg>اكتب رسالة قصيرة قبل الإرسال، فهي الشيء الوحيد المطلوب.</span>\n              </sc-if>\n              <span class=\"af-help\" id=\"msg-help\">مطلوبة. سطران أو ثلاثة تكفي.</span>\n            </div>\n            <div class=\"af-field\">\n              <label class=\"af-label\" for=\"lnk\">رابط لعمل سابق <small>(اختياري)</small></label>\n              <input class=\"af-input\" id=\"lnk\" type=\"url\" dir=\"ltr\" placeholder=\"https://vimeo.com/…\">\n              <span class=\"af-help\">فيديو، أو حساب إنستغرام، أو ملف أعمال.</span>\n            </div>\n            <div class=\"af-field\">\n              <span class=\"af-label\">صورة لك <small>(اختيارية)</small></span>\n              <label class=\"af-drop\" style=\"cursor: pointer\">\n                <span class=\"af-filetag\"><svg class=\"af-ic\" viewBox=\"0 0 24 24\" aria-hidden=\"true\"><rect x=\"3\" y=\"5\" width=\"18\" height=\"14\" rx=\"2\"></rect><circle cx=\"9\" cy=\"10\" r=\"2\"></circle><path d=\"m21 16-5-5-9 8\"></path></svg></span>\n                <span class=\"af-stack\" style=\"gap: 2px\"><span style=\"font-weight: 500\">اختر صورة</span><span class=\"af-faint af-micro\">JPG أو PNG، حتى <span class=\"af-num\">10</span> ميغابايت</span></span>\n                <input type=\"file\" accept=\"image/*\" class=\"af-sr\">\n              </label>\n            </div>\n            <div class=\"af-line\" style=\"border-top: 1px solid var(--line); padding-top: 18px\">\n              <button class=\"af-btn af-btn--primary\" type=\"submit\">إرسال الطلب</button>\n              <a class=\"af-btn af-btn--ghost\" href=\"CallPublic.dc.html\">رجوع</a>\n            </div>\n          </form>\n        </sc-if>\n\n        <sc-if value=\"{{sent}}\" hint-placeholder-val=\"{{ false }}\">\n          <section class=\"af-panel af-panel--tint af-col-main\" role=\"status\" style=\"max-width: 720px; align-items: flex-start\">\n            <div class=\"af-charslot\" style=\"width: 120px; height: 120px\">شخصية الكاستنق</div>\n            <h2 class=\"af-h2\" style=\"font-size: var(--t-h3); font-weight: 400\">وصل طلبك إلى فريق «ظل النخلة»</h2>\n            <p class=\"af-muted\">ستصلك رسالة في الإشعارات حين يقرر المالك. يمكنك متابعة حالة الطلب من صفحة «طلباتي».</p>\n            <div class=\"af-line\"><span class=\"af-state\"><svg viewBox=\"0 0 24 24\" aria-hidden=\"true\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\"><circle cx=\"12\" cy=\"12\" r=\"8\"></circle></svg>مُرسَل</span><a class=\"af-link\" href=\"#applications\">طلباتي</a></div>\n          </section>\n        </sc-if>\n\n        <aside class=\"af-col-side\" style=\"max-width: 380px\">\n          <section class=\"af-panel\" aria-label=\"ملخص الإعلان\" style=\"gap: 10px\">\n            <span class=\"af-faint af-micro\">ظل النخلة · فيلم قصير</span>\n            <span style=\"font-weight: 500\">تمثيل: دور «أم مريم»</span>\n            <span class=\"af-muted af-small\">يومان من التصوير في الأحساء أول يناير.</span>\n            <span class=\"af-faint af-micro\">آخر موعد <span class=\"af-num\">8</span> ديسمبر</span>\n          </section>\n          <section class=\"af-panel\" style=\"gap: 8px\">\n            <h2 class=\"af-h3\">خصوصية طلبك</h2>\n            <p class=\"af-muted af-small\">يرى طلبك وصورتك المالك والمديرون فقط. ولا يظهر بريدك الإلكتروني لأحد.</p>\n          </section>\n        </aside>\n      </div>\n    </main>\n  </div>\n</div>", {"appearance": "ink"}, function (DCLogic) {
class Component extends DCLogic {
  constructor(props) { super(props); this.state = { look: null, msg: '', tried: false, sent: false }; }
  renderVals() {
    var self = this, s = this.state;
    var appearance = s.look || this.props.appearance || 'ink';
    var empty = !(s.msg || '').trim();
    return {
      appearance: appearance,
      toggleLook: function () { self.setState({ look: appearance === 'ink' ? 'paper' : 'ink' }); },
      editing: !s.sent, sent: s.sent,
      msg: s.msg,
      setMsg: function (e) { self.setState({ msg: e.target.value }); },
      showErr: s.tried && empty,
      msgInvalid: s.tried && empty ? 'true' : 'false',
      submit: function (e) { e.preventDefault(); if (empty) { self.setState({ tried: true }); } else { self.setState({ sent: true }); } }
    };
  }
}
return Component;
}, "أفلامي: التقديم على دور");

AF.define("CallPublic", "<div class=\"af af-page\" dir=\"rtl\" lang=\"ar\" data-appearance=\"{{appearance}}\" data-section=\"casting\" style=\"font-family: var(--font); color: var(--text); background: var(--canvas)\">\n  <div class=\"af-atmosphere\" aria-hidden=\"true\"></div>\n  <dc-import name=\"TopBar\" appearance=\"{{appearance}}\" section=\"casting\" toggle=\"{{toggleLook}}\" hint-size=\"100%,66px\"></dc-import>\n  <div class=\"af-body\">\n    <dc-import name=\"SideNav\" appearance=\"{{appearance}}\" section=\"casting\" active=\"casting\" hint-size=\"248px,640px\"></dc-import>\n    <main class=\"af-main\" style=\"max-width: 1180px\">\n      <nav aria-label=\"مسار الصفحة\" class=\"af-faint af-small\"><a href=\"CallPublic.dc.html\">إعلانات الكاستنق</a> <span aria-hidden=\"true\">/</span> ظل النخلة</nav>\n      <header class=\"af-stack\" style=\"gap: 12px\">\n        <p class=\"af-eyebrow\">إعلان كاستنق · ظل النخلة</p>\n        <h1 class=\"af-h1\" style=\"font-size: clamp(2rem, 1.6rem + 1.6vw, 2.75rem)\">تمثيل: دور «أم مريم»</h1>\n        <div class=\"af-line af-muted af-small\" style=\"gap: 14px\">\n          <span class=\"af-state af-state--on\"><svg viewBox=\"0 0 24 24\" aria-hidden=\"true\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\"><circle cx=\"12\" cy=\"12\" r=\"8\"></circle><path d=\"M12 8v4l3 2\"></path></svg>مفتوح · بقي <span class=\"af-num\">14</span> يومًا</span>\n          <span>آخر موعد <span class=\"af-num\">8</span> ديسمبر <span class=\"af-num\">2026</span></span>\n          <span aria-hidden=\"true\">·</span>\n          <span>من مشروع <a class=\"af-link\" href=\"Profile.dc.html\" style=\"min-height: 0\">سارة الحربي</a></span>\n          <span aria-hidden=\"true\">·</span>\n          <span>فيلم قصير · دراما · الأحساء</span>\n        </div>\n      </header>\n\n      <div class=\"af-cols\">\n        <div class=\"af-col-main\">\n          <section class=\"af-panel\" aria-labelledby=\"h-role\">\n            <h2 class=\"af-h2\" id=\"h-role\">عن الدور</h2>\n            <p style=\"line-height: var(--lh-prose)\">نبحث عن ممثلة في الخمسينات لدور «أم مريم»: امرأة هادئة تخفي حزنها خلف تفاصيل البيت. الدور في ثلاثة مشاهد، ويومان من التصوير في الأحساء أول يناير. نرحب بالمبتدئات.</p>\n          </section>\n          <section class=\"af-panel\" aria-labelledby=\"h-film\">\n            <h2 class=\"af-h2\" id=\"h-film\">عن الفيلم</h2>\n            <p class=\"af-muted\" style=\"line-height: var(--lh-prose)\">فيلم قصير عن امرأة تعود إلى قريتها لتبيع بيت أبيها، فيقودها ظل نخلة إلى باب لم يُفتح منذ رحيله.</p>\n            <p class=\"af-faint af-small\">السيناريو والتفاصيل الداخلية للفريق فقط.</p>\n          </section>\n          <section class=\"af-panel\" aria-labelledby=\"h-how\">\n            <h2 class=\"af-h2\" id=\"h-how\">كيف تتقدم</h2>\n            <ol class=\"af-stack\" style=\"gap: 10px\">\n              <li class=\"af-line\" style=\"flex-wrap: nowrap; align-items: flex-start\"><span class=\"af-num af-faint\">1</span><span>رسالة قصيرة عنك ولماذا يناسبك الدور.</span></li>\n              <li class=\"af-line\" style=\"flex-wrap: nowrap; align-items: flex-start\"><span class=\"af-num af-faint\">2</span><span>رابط لعمل سابق إن وُجد، وصورة لك إن أردت.</span></li>\n              <li class=\"af-line\" style=\"flex-wrap: nowrap; align-items: flex-start\"><span class=\"af-num af-faint\">3</span><span>يصلك إشعار حين يقرر المالك. طلبك لا يراه إلا المالك والمديرون.</span></li>\n            </ol>\n          </section>\n        </div>\n        <aside class=\"af-col-side\" style=\"max-width: 380px\">\n          <section class=\"af-panel af-panel--tint\" aria-label=\"التقديم\">\n            <a class=\"af-btn af-btn--primary\" href=\"Apply.dc.html\" style=\"height: 52px; font-size: var(--t-body)\">قدّم على الدور</a>\n            <p class=\"af-muted af-small\">يتطلب حساب صانع أفلام. إن كان حسابك حساب مشاهد، فيمكنك التحويل من الإعدادات في خطوة واحدة.</p>\n          </section>\n          <section class=\"af-panel\" aria-labelledby=\"h-share\">\n            <h2 class=\"af-h3\" id=\"h-share\">شارك الإعلان</h2>\n            <div class=\"af-file\" style=\"padding: 10px 12px\"><span class=\"af-num af-small\" dir=\"ltr\" style=\"flex: 1\">aflami.app/c/7Kp2</span><button class=\"af-btn af-btn--sm\" type=\"button\" onClick=\"{{copy}}\">{{copyLabel}}</button></div>\n            <div class=\"af-line\" style=\"gap: 8px\">\n              <a class=\"af-btn af-btn--ghost af-btn--sm\" href=\"#linkedin\" lang=\"en\">LinkedIn</a>\n              <a class=\"af-btn af-btn--ghost af-btn--sm\" href=\"#x\" lang=\"en\">X</a>\n              <a class=\"af-btn af-btn--ghost af-btn--sm\" href=\"#whatsapp\">واتساب</a>\n            </div>\n          </section>\n        </aside>\n      </div>\n\n      <section aria-labelledby=\"h-more\" class=\"af-stack\" style=\"gap: 16px\">\n        <div class=\"af-spread\"><h2 class=\"af-h2\" id=\"h-more\">إعلانات أخرى مفتوحة</h2><a class=\"af-link\" href=\"#all\">كل الإعلانات</a></div>\n        <div style=\"display: grid; grid-template-columns: repeat(auto-fill, minmax(260px, 1fr)); gap: 16px\">\n          <sc-for list=\"{{more}}\" as=\"c\" hint-placeholder-count=\"3\">\n            <a href=\"CallPublic.dc.html\" class=\"af-panel\" style=\"gap: 8px; padding: 18px\">\n              <span class=\"af-faint af-micro\">{{c.project}}</span>\n              <span style=\"font-weight: 500\">{{c.title}}</span>\n              <span class=\"af-muted af-small\">{{c.where}}</span>\n              <span class=\"af-faint af-micro\">آخر موعد {{c.deadline}}</span>\n            </a>\n          </sc-for>\n        </div>\n      </section>\n    </main>\n  </div>\n</div>", {"appearance": "ink"}, function (DCLogic) {
class Component extends DCLogic {
  constructor(props) { super(props); this.state = { look: null, copied: false }; }
  renderVals() {
    var self = this, s = this.state;
    var appearance = s.look || this.props.appearance || 'ink';
    return {
      appearance: appearance,
      toggleLook: function () { self.setState({ look: appearance === 'ink' ? 'paper' : 'ink' }); },
      copyLabel: s.copied ? 'نُسخ' : 'نسخ الرابط',
      copy: function () { self.setState({ copied: true }); },
      more: [
        { project: 'ظل النخلة', title: 'مصمم أزياء', where: 'تصميم أزياء ثلاث شخصيات، بيوت الأحساء في التسعينات', deadline: '5 ديسمبر' },
        { project: 'قافلة الملح', title: 'تمثيل: دور «سالم»', where: 'شاب في العشرينات، تصوير في العلا', deadline: '12 ديسمبر' },
        { project: 'الغرفة 204', title: 'فني إضاءة', where: 'ثلاث ليالٍ تصوير داخلي في جدة', deadline: '30 نوفمبر' }
      ]
    };
  }
}
return Component;
}, "أفلامي: إعلان كاستنق");

AF.define("Credits", "<div class=\"af af-page\" dir=\"rtl\" lang=\"ar\" data-appearance=\"{{appearance}}\" data-section=\"film\" style=\"font-family: var(--font); color: var(--text); background: var(--canvas)\">\n  <div class=\"af-atmosphere\" aria-hidden=\"true\"></div>\n  <dc-import name=\"TopBar\" appearance=\"{{appearance}}\" section=\"film\" toggle=\"{{toggleLook}}\" hint-size=\"100%,66px\"></dc-import>\n  <div class=\"af-body\">\n    <dc-import name=\"SideNav\" appearance=\"{{appearance}}\" section=\"film\" active=\"projects\" hint-size=\"248px,640px\"></dc-import>\n    <main class=\"af-main\">\n      <dc-import name=\"ProjectHead\" appearance=\"{{appearance}}\" tab=\"credits\" hint-size=\"100%,180px\"></dc-import>\n      <div class=\"af-cols\">\n        <section class=\"af-panel af-col-main\" aria-labelledby=\"h-cr\">\n          <div class=\"af-spread\" style=\"align-items: flex-start\">\n            <div class=\"af-stack\" style=\"gap: 4px; max-width: 560px\">\n              <h2 class=\"af-h2\" id=\"h-cr\">الكريدت</h2>\n              <p class=\"af-muted af-small\">اقتُرح من أدوار الفريق، بترتيب قائمة الأدوار ثم تاريخ الانضمام. صحّح الأسماء كما تريدها أن تظهر، ثم اعتمد.</p>\n            </div>\n            <div class=\"af-stack\" style=\"gap: 8px; align-items: flex-end\">\n              <span class=\"af-small\"><span class=\"af-num\">{{approved}}</span> من <span class=\"af-num\">{{total}}</span> معتمدة</span>\n              <span class=\"af-progress\" style=\"width: 180px\"><span style=\"width: {{pct}}\"></span></span>\n              <button class=\"af-btn af-btn--primary\" type=\"button\" onClick=\"{{approveAll}}\" aria-disabled=\"{{allDone}}\">اعتماد الباقي</button>\n            </div>\n          </div>\n          <div style=\"overflow-x: auto\">\n            <table>\n              <thead><tr><th class=\"af-th\" scope=\"col\">الدور</th><th class=\"af-th\" scope=\"col\">الاسم كما يظهر</th><th class=\"af-th\" scope=\"col\">الشخصية</th><th class=\"af-th\" scope=\"col\">الحالة</th><th class=\"af-th\" scope=\"col\"><span class=\"af-sr\">إجراء</span></th></tr></thead>\n              <tbody>\n                <sc-for list=\"{{rows}}\" as=\"r\" hint-placeholder-count=\"11\">\n                  <tr>\n                    <td class=\"af-td af-muted\" style=\"white-space: nowrap\">{{r.role}}</td>\n                    <td class=\"af-td\"><label class=\"af-sr\" for=\"{{r.nameId}}\">اسم {{r.role}}</label><input class=\"af-input\" id=\"{{r.nameId}}\" type=\"text\" value=\"{{r.name}}\" onChange=\"{{r.setName}}\" style=\"min-height: 38px; padding-block: 6px\"></td>\n                    <td class=\"af-td\"><sc-if value=\"{{r.isActor}}\" hint-placeholder-val=\"{{ false }}\"><input class=\"af-input\" type=\"text\" aria-label=\"اسم الشخصية\" value=\"{{r.char}}\" style=\"min-height: 38px; padding-block: 6px; width: 170px\"></sc-if><sc-if value=\"{{r.notActor}}\" hint-placeholder-val=\"{{ true }}\"><span class=\"af-faint\">—</span></sc-if></td>\n                    <td class=\"af-td\">\n                      <sc-if value=\"{{r.ok}}\" hint-placeholder-val=\"{{ false }}\"><span class=\"af-state af-state--on\"><svg viewBox=\"0 0 24 24\" aria-hidden=\"true\"><circle cx=\"12\" cy=\"12\" r=\"9\" fill=\"currentColor\"></circle><path d=\"m8 12 3 3 5-6\" style=\"fill: none; stroke: var(--surface); stroke-width: 2.4; stroke-linecap: round; stroke-linejoin: round\"></path></svg>معتمد</span></sc-if>\n                      <sc-if value=\"{{r.pending}}\" hint-placeholder-val=\"{{ true }}\"><span class=\"af-state\"><svg viewBox=\"0 0 24 24\" aria-hidden=\"true\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-dasharray=\"3 3\"><circle cx=\"12\" cy=\"12\" r=\"8\"></circle></svg>مقترح</span></sc-if>\n                    </td>\n                    <td class=\"af-td\" style=\"text-align: end\"><sc-if value=\"{{r.pending}}\" hint-placeholder-val=\"{{ true }}\"><button class=\"af-btn af-btn--sm\" type=\"button\" onClick=\"{{r.approve}}\">اعتماد</button></sc-if></td>\n                  </tr>\n                </sc-for>\n              </tbody>\n            </table>\n          </div>\n          <p class=\"af-help\">تعديل اسم معتمد يعيده إلى «مقترح» حتى يُعتمد من جديد. الأعضاء الجدد يُضافون تلقائيًا كسطور مقترحة.</p>\n        </section>\n\n        <aside class=\"af-col-side\" style=\"max-width: 380px\">\n          <section class=\"af-panel\" aria-labelledby=\"h-pv\" style=\"gap: 10px\">\n            <h2 class=\"af-h3\" id=\"h-pv\">كما يظهر في صفحة الفيلم</h2>\n            <dl class=\"af-stack\" style=\"gap: 0; padding: 6px 14px; border-radius: var(--r-md); background: var(--surface-2)\">\n              <sc-for list=\"{{preview}}\" as=\"p\" hint-placeholder-count=\"5\">\n                <div class=\"af-row\" style=\"padding-block: 8px; gap: 12px\"><dt class=\"af-faint af-small\" style=\"width: 96px; flex: none\">{{p.label}}</dt><dd class=\"af-small\" style=\"font-weight: 500\">{{p.name}}</dd></div>\n              </sc-for>\n            </dl>\n            <a class=\"af-link\" href=\"FilmCredits.dc.html\">معاينة الصفحة كاملة</a>\n          </section>\n          <section class=\"af-panel\" style=\"gap: 6px\">\n            <h2 class=\"af-h3\">من يعتمد؟</h2>\n            <p class=\"af-muted af-small\">المالك أو المدير. كل اعتماد يُسجَّل في سجل النشاط باسم من اعتمده ووقته.</p>\n          </section>\n        </aside>\n      </div>\n    </main>\n  </div>\n</div>", {"appearance": "ink"}, function (DCLogic) {
class Component extends DCLogic {
  constructor(props) {
    super(props);
    this.state = {
      look: null,
      ok: { c1: true, c2: true, c3: true, c4: true, c5: true, c6: true, c7: true, c8: true, c9: true, c10: false, c11: false, c12: false, c13: false },
      names: {}
    };
  }
  renderVals() {
    var self = this, s = this.state;
    var appearance = s.look || this.props.appearance || 'ink';
    var C = [
      { id: 'c1', role: 'إخراج', name: 'سارة الحربي' },
      { id: 'c2', role: 'سيناريو', name: 'سارة الحربي' },
      { id: 'c3', role: 'سيناريو', name: 'يوسف العمري' },
      { id: 'c4', role: 'إنتاج', name: 'خالد السبيعي' },
      { id: 'c5', role: 'تمثيل', name: 'هند الأحمدي', char: 'مريم' },
      { id: 'c6', role: 'تمثيل', name: 'ماجد الشمري', char: 'أبو سالم' },
      { id: 'c7', role: 'تمثيل', name: 'جود العنزي', char: 'مريم في طفولتها' },
      { id: 'c8', role: 'إدارة التصوير', name: 'عمر باوزير' },
      { id: 'c9', role: 'مونتاج', name: 'أحمد الحازمي' },
      { id: 'c10', role: 'موسيقى', name: 'دانة الفيفي' },
      { id: 'c11', role: 'تصميم الإنتاج', name: 'لمى الدوسري' },
      { id: 'c12', role: 'تصحيح الألوان', name: 'أحمد الحازمي' },
      { id: 'c13', role: 'تصميم الصوت', name: 'بدر الرشيدي' }
    ];
    var approved = C.filter(function (c) { return s.ok[c.id]; }).length;
    function setOk(id, v) { var n = Object.assign({}, s.ok); n[id] = v; return n; }
    return {
      appearance: appearance,
      toggleLook: function () { self.setState({ look: appearance === 'ink' ? 'paper' : 'ink' }); },
      approved: approved, total: C.length, pct: Math.round(approved / C.length * 100) + '%',
      allDone: approved === C.length ? 'true' : 'false',
      approveAll: function () { var n = {}; C.forEach(function (c) { n[c.id] = true; }); self.setState({ ok: n }); },
      rows: C.map(function (c) {
        var name = s.names[c.id] != null ? s.names[c.id] : c.name;
        return {
          role: c.role, name: name, nameId: 'n-' + c.id, isActor: !!c.char, notActor: !c.char, char: c.char || '',
          ok: !!s.ok[c.id], pending: !s.ok[c.id],
          approve: function () { self.setState({ ok: setOk(c.id, true) }); },
          setName: function (e) { var nn = Object.assign({}, s.names); nn[c.id] = e.target.value; self.setState({ names: nn, ok: setOk(c.id, false) }); }
        };
      }),
      preview: C.slice(0, 6).map(function (c) { return { label: c.role, name: (s.names[c.id] != null ? s.names[c.id] : c.name) + (c.char ? ' بدور ' + c.char : '') }; })
    };
  }
}
return Component;
}, "أفلامي: ظل النخلة، الكريدت");

AF.define("Film", "<div class=\"af\" dir=\"{{dir}}\" lang=\"{{lang}}\" data-appearance=\"{{appearance}}\" data-section=\"viewer\" style=\"position: relative; min-height: 100%; overflow: hidden; font-family: var(--font); color: var(--text); background: var(--canvas)\">\n  <div class=\"af-atmosphere\" aria-hidden=\"true\"></div>\n\n  <header class=\"af-glass\" style=\"position: relative; z-index: 2; display: flex; align-items: center; gap: 16px; height: 64px; padding-inline: 12px 20px\">\n    <div style=\"display: flex; align-items: center; gap: 4px; flex: none\">\n      <button class=\"af-iconbtn\" type=\"button\" aria-label=\"{{T.menu}}\">\n        <svg class=\"af-ic\" viewBox=\"0 0 24 24\" aria-hidden=\"true\"><path d=\"M4 6h16M4 12h16M4 18h16\"></path></svg>\n      </button>\n      <a class=\"af-logo\" href=\"Main.dc.html\" aria-label=\"{{T.home}}\"><span class=\"af-rec\" aria-hidden=\"true\"></span><span>{{T.logo}}</span></a>\n    </div>\n\n    <form role=\"search\" class=\"af-search\" onSubmit=\"{{noSubmit}}\" style=\"flex: 1 1 auto; max-width: 620px; margin-inline: auto\">\n      <label for=\"q\" class=\"af-sr\">{{T.search}}</label>\n      <input id=\"q\" type=\"search\" placeholder=\"{{T.search}}\">\n      <button type=\"submit\" aria-label=\"{{T.searchBtn}}\">\n        <svg class=\"af-ic\" viewBox=\"0 0 24 24\" aria-hidden=\"true\"><circle cx=\"11\" cy=\"11\" r=\"7\"></circle><path d=\"m20 20-3.6-3.6\"></path></svg>\n      </button>\n    </form>\n\n    <div style=\"display: flex; align-items: center; gap: 4px; flex: none\">\n      <button class=\"af-iconbtn\" type=\"button\" lang=\"{{T.langCode}}\" aria-label=\"{{T.langLabel}}\" onClick=\"{{toggleLang}}\" style=\"font-size: var(--t-caption); font-weight: 600\">{{T.langBtn}}</button>\n      <button class=\"af-iconbtn\" type=\"button\" aria-label=\"{{lookLabel}}\" onClick=\"{{toggleLook}}\">\n        <sc-if value=\"{{isInk}}\" hint-placeholder-val=\"{{ true }}\">\n          <svg class=\"af-ic\" viewBox=\"0 0 24 24\" aria-hidden=\"true\"><circle cx=\"12\" cy=\"12\" r=\"4\"></circle><path d=\"M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4\"></path></svg>\n        </sc-if>\n        <sc-if value=\"{{isPaper}}\" hint-placeholder-val=\"{{ false }}\">\n          <svg class=\"af-ic\" viewBox=\"0 0 24 24\" aria-hidden=\"true\"><path d=\"M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z\"></path></svg>\n        </sc-if>\n      </button>\n      <button class=\"af-iconbtn\" type=\"button\" aria-label=\"{{T.notifications}}\">\n        <svg class=\"af-ic\" viewBox=\"0 0 24 24\" aria-hidden=\"true\"><path d=\"M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9\"></path><path d=\"M10.3 21a1.94 1.94 0 0 0 3.4 0\"></path></svg>\n        <span class=\"af-dot\" aria-hidden=\"true\"></span>\n      </button>\n      <a class=\"af-avatar\" href=\"Profile.dc.html\" aria-label=\"{{T.account}}\" style=\"margin-inline-start: 6px\">س</a>\n    </div>\n  </header>\n  <span class=\"af-merge\" aria-hidden=\"true\" style=\"position: relative; z-index: 2\"></span>\n\n  <main style=\"position: relative; z-index: 1; max-width: 1360px; margin-inline: auto; padding: 28px var(--gutter) 72px; display: flex; flex-direction: column; gap: 28px\">\n\n    <section style=\"display: flex; flex-wrap: wrap; align-items: flex-start; gap: 32px\">\n      <div style=\"flex: 999 1 600px; min-width: 0\">\n        <div class=\"af-player\">\n          <img src=\"/_blob/901895bd4f351a1f4f620bbdb97d5fca\" alt=\"\">\n          <button class=\"af-play\" type=\"button\" aria-label=\"{{T.play}}\">\n            <svg class=\"af-ic af-ic--fill\" viewBox=\"0 0 24 24\" aria-hidden=\"true\" style=\"width: 30px; height: 30px; margin-inline-start: 4px\"><path d=\"M7 4.5v15a1 1 0 0 0 1.5.9l12-7.5a1 1 0 0 0 0-1.7l-12-7.5A1 1 0 0 0 7 4.5z\"></path></svg>\n          </button>\n        </div>\n      </div>\n\n      <div style=\"flex: 1 1 440px; min-width: 0; display: flex; flex-direction: column; gap: 14px\">\n        <p class=\"af-eyebrow\">{{T.shortFilm}}</p>\n        <h1 class=\"af-h1\" lang=\"ar\" dir=\"auto\">ظل النخلة</h1>\n\n        <div style=\"display: flex; align-items: center; flex-wrap: wrap; gap: 10px\">\n          <span class=\"af-stars\" role=\"img\" aria-label=\"{{T.ratingLabel}}\">\n            <sc-for list=\"{{avgStars}}\" as=\"st\" hint-placeholder-count=\"5\">\n              <span class=\"af-star\">\n                <svg class=\"af-ic af-ic--fill\" viewBox=\"0 0 24 24\" aria-hidden=\"true\" style=\"width: 18px; height: 18px\"><path d=\"M12 2.8l2.8 5.9 6.4.8-4.7 4.5 1.2 6.4L12 17.3l-5.7 3.1 1.2-6.4-4.7-4.5 6.4-.8z\"></path></svg>\n                <span style=\"width: {{st.pct}}\"><svg class=\"af-ic af-ic--fill\" viewBox=\"0 0 24 24\" aria-hidden=\"true\" style=\"width: 18px; height: 18px\"><path d=\"M12 2.8l2.8 5.9 6.4.8-4.7 4.5 1.2 6.4L12 17.3l-5.7 3.1 1.2-6.4-4.7-4.5 6.4-.8z\"></path></svg></span>\n              </span>\n            </sc-for>\n          </span>\n          <span class=\"af-num\" style=\"font-size: var(--t-lead); font-weight: 500\">4.6</span>\n          <span class=\"af-faint\" style=\"font-size: var(--t-caption)\">(<span class=\"af-num\">32</span> {{T.ratings}})</span>\n        </div>\n\n        <div class=\"af-muted\" style=\"display: flex; align-items: center; flex-wrap: wrap; gap: 10px; font-size: var(--t-caption)\">\n          <span class=\"af-num\">2026</span>\n          <span aria-hidden=\"true\" style=\"width: 1px; height: 14px; background: var(--line-strong)\"></span>\n          <span><span class=\"af-num\">14</span> {{T.minutes}}</span>\n          <span aria-hidden=\"true\" style=\"width: 1px; height: 14px; background: var(--line-strong)\"></span>\n          <span class=\"af-badge\">PG12</span>\n          <span aria-hidden=\"true\" style=\"width: 1px; height: 14px; background: var(--line-strong)\"></span>\n          <span>{{T.genre}} · {{T.language}}</span>\n        </div>\n\n        <div class=\"af-tabs\" role=\"tablist\" aria-label=\"{{T.aboutFilm}}\" style=\"margin-top: 6px\">\n          <button class=\"af-tab\" type=\"button\" role=\"tab\" id=\"tab-overview\" aria-controls=\"panel-overview\" aria-selected=\"{{overviewSel}}\" onClick=\"{{showOverview}}\">{{T.overview}}</button>\n          <button class=\"af-tab\" type=\"button\" role=\"tab\" id=\"tab-credits\" aria-controls=\"panel-credits\" aria-selected=\"{{creditsSel}}\" onClick=\"{{showCredits}}\">{{T.credits}}</button>\n        </div>\n\n        <sc-if value=\"{{isOverview}}\" hint-placeholder-val=\"{{ true }}\">\n          <div role=\"tabpanel\" id=\"panel-overview\" aria-labelledby=\"tab-overview\" style=\"display: flex; flex-direction: column; gap: 4px\">\n            <p class=\"{{synClass}}\" lang=\"ar\" dir=\"auto\" style=\"line-height: var(--lh-prose); color: var(--text-2)\">تعود مريم إلى قريتها على أطراف الأحساء بعد اثني عشر عامًا من الغياب، لتوقّع على بيع بيت العائلة قبل نهاية الأسبوع. لكن النخلة التي زرعها والدها في الفناء لا تريد أن تُنسى؛ ففي كل عصر يمتد ظلها نحو باب غرفته المغلقة منذ رحيله. بين ذكريات طفولة تنتظرها في كل زاوية، واتصالات المشتري الذي ينتظر توقيعها، تفتح مريم الباب أخيرًا لتعرف ما تركه لها والدها. فيلم عن البيوت التي نبيعها، والأشياء التي لا تُباع، وعن ظلٍّ قد يكون أطول من صاحبه.</p>\n            <button class=\"af-link\" type=\"button\" aria-expanded=\"{{moreStr}}\" onClick=\"{{toggleMore}}\" style=\"align-self: flex-start\">{{moreLabel}}</button>\n          </div>\n        </sc-if>\n\n        <sc-if value=\"{{isCredits}}\" hint-placeholder-val=\"{{ false }}\">\n          <div role=\"tabpanel\" id=\"panel-credits\" aria-labelledby=\"tab-credits\" style=\"display: flex; flex-direction: column\">\n            <dl style=\"margin: 0; display: flex; flex-direction: column\">\n              <sc-for list=\"{{credits}}\" as=\"c\" hint-placeholder-count=\"5\">\n                <div style=\"display: grid; grid-template-columns: {{roleCol}} minmax(0, 1fr); gap: 16px; padding-block: 9px; border-bottom: 1px solid var(--line)\">\n                  <dt class=\"af-faint\" style=\"font-size: var(--t-caption); line-height: var(--lh-snug); padding-top: 2px\">{{c.label}}</dt>\n                  <dd style=\"margin: 0; display: flex; flex-direction: column; gap: 2px\">\n                    <sc-for list=\"{{c.people}}\" as=\"p\" hint-placeholder-count=\"1\">\n                      <span style=\"line-height: var(--lh-snug)\">\n                        <a href=\"#profile\" style=\"font-weight: 500\"><bdi lang=\"ar\">{{p.name}}</bdi></a>\n                        <sc-if value=\"{{p.hasChar}}\" hint-placeholder-val=\"{{ false }}\">\n                          <span class=\"af-faint\" style=\"font-size: var(--t-caption)\"> {{T.as}} <bdi lang=\"ar\">{{p.char}}</bdi></span>\n                        </sc-if>\n                      </span>\n                    </sc-for>\n                  </dd>\n                </div>\n              </sc-for>\n            </dl>\n            <button class=\"af-link\" type=\"button\" aria-expanded=\"{{creditsAllStr}}\" onClick=\"{{toggleCredits}}\" style=\"align-self: flex-start\">{{creditsLabel}}</button>\n          </div>\n        </sc-if>\n      </div>\n    </section>\n\n    <div style=\"display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 16px 24px; padding-block: 16px; border-top: 1px solid var(--line); border-bottom: 1px solid var(--line)\">\n      <a href=\"#owner\" style=\"display: flex; align-items: center; gap: 12px; min-height: var(--tap)\">\n        <span class=\"af-avatar\" aria-hidden=\"true\" style=\"width: 44px; height: 44px; font-size: var(--t-body)\">س</span>\n        <span style=\"display: flex; flex-direction: column; line-height: var(--lh-snug)\">\n          <bdi lang=\"ar\" style=\"font-weight: 500\">سارة الحربي</bdi>\n          <span class=\"af-faint\" style=\"font-size: var(--t-caption)\"><span class=\"af-num\">4</span> {{T.works}}</span>\n        </span>\n      </a>\n\n      <div style=\"display: flex; flex-wrap: wrap; align-items: center; gap: 10px\">\n        <div class=\"af-split\" role=\"group\" aria-label=\"{{T.likeGroup}}\">\n          <button type=\"button\" aria-pressed=\"{{likedStr}}\" aria-label=\"{{T.like}}\" onClick=\"{{like}}\">\n            <svg class=\"af-ic\" viewBox=\"0 0 24 24\" aria-hidden=\"true\"><path d=\"M7 10v12\"></path><path d=\"M15 5.9 14 10h5.8a2 2 0 0 1 1.9 2.6l-2.3 8A2 2 0 0 1 17.5 22H4a2 2 0 0 1-2-2v-8a2 2 0 0 1 2-2h2.8a2 2 0 0 0 1.8-1.1L12 2a3.1 3.1 0 0 1 3 3.9Z\"></path></svg>\n            <span class=\"af-num\">{{likeCount}}</span>\n          </button>\n          <button type=\"button\" aria-pressed=\"{{dislikedStr}}\" aria-label=\"{{T.dislike}}\" onClick=\"{{dislike}}\">\n            <svg class=\"af-ic\" viewBox=\"0 0 24 24\" aria-hidden=\"true\"><path d=\"M17 14V2\"></path><path d=\"M9 18.1 10 14H4.2a2 2 0 0 1-1.9-2.6l2.3-8A2 2 0 0 1 6.5 2H20a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2h-2.8a2 2 0 0 0-1.8 1.1L12 22a3.1 3.1 0 0 1-3-3.9Z\"></path></svg>\n          </button>\n        </div>\n\n        <div class=\"af-rate\" role=\"group\" aria-label=\"{{T.rate}}\" style=\"display: inline-flex; align-items: center; gap: 2px; height: var(--tap); padding-inline: 16px 8px; border-radius: var(--r-pill); background: var(--surface-2)\">\n          <span class=\"af-muted\" style=\"font-size: var(--t-caption); font-weight: 500; margin-inline-end: 6px\">{{rateText}}</span>\n          <sc-for list=\"{{rateStars}}\" as=\"r\" hint-placeholder-count=\"5\">\n            <button type=\"button\" data-on=\"{{r.on}}\" aria-pressed=\"{{r.on}}\" aria-label=\"{{r.label}}\" onClick=\"{{r.pick}}\">\n              <svg class=\"af-ic af-ic--fill\" viewBox=\"0 0 24 24\" aria-hidden=\"true\" style=\"width: 18px; height: 18px\"><path d=\"M12 2.8l2.8 5.9 6.4.8-4.7 4.5 1.2 6.4L12 17.3l-5.7 3.1 1.2-6.4-4.7-4.5 6.4-.8z\"></path></svg>\n            </button>\n          </sc-for>\n        </div>\n\n        <button class=\"af-btn\" type=\"button\" onClick=\"{{share}}\" aria-live=\"polite\">\n          <svg class=\"af-ic\" viewBox=\"0 0 24 24\" aria-hidden=\"true\"><path d=\"M4 12v8a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-8\"></path><path d=\"M16 6l-4-4-4 4M12 2v13\"></path></svg>\n          <span>{{shareLabel}}</span>\n        </button>\n\n        <button class=\"af-btn\" type=\"button\" aria-pressed=\"{{savedStr}}\" onClick=\"{{toggleSave}}\">\n          <svg class=\"af-ic\" viewBox=\"0 0 24 24\" aria-hidden=\"true\"><path d=\"m19 21-7-4-7 4V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v16z\"></path></svg>\n          <span>{{saveLabel}}</span>\n        </button>\n      </div>\n    </div>\n\n    <section aria-labelledby=\"row-owner\" style=\"display: flex; flex-direction: column; gap: 16px\">\n      <div style=\"display: flex; align-items: center; justify-content: space-between; gap: 16px\">\n        <h2 class=\"af-h2\" id=\"row-owner\">{{T.moreFrom}} <bdi lang=\"ar\">سارة الحربي</bdi></h2>\n        <a class=\"af-link\" href=\"#owner\">{{T.seeAll}} <svg class=\"af-ic\" viewBox=\"0 0 24 24\" aria-hidden=\"true\" style=\"width: 16px; height: 16px\"><path d=\"{{fwd}}\"></path></svg></a>\n      </div>\n      <div class=\"af-grid\">\n        <sc-for list=\"{{rowOwner}}\" as=\"f\" hint-placeholder-count=\"3\">\n          <a class=\"af-card\" href=\"Film.dc.html\">\n            <div class=\"af-thumb\">\n              <img src=\"{{f.img}}\" alt=\"\" loading=\"lazy\">\n              <sc-if value=\"{{f.series}}\" hint-placeholder-val=\"{{ false }}\">\n                <span class=\"af-stamp\" style=\"top: 10px; inset-inline-start: 10px\">{{T.series}}</span>\n              </sc-if>\n              <span class=\"af-stamp\" style=\"bottom: 10px; inset-inline-end: 10px\"><span class=\"af-num\">{{f.n}}</span> {{f.unit}}</span>\n            </div>\n            <div style=\"display: flex; gap: 12px; align-items: flex-start\">\n              <span class=\"af-avatar\" aria-hidden=\"true\">{{f.initial}}</span>\n              <div style=\"min-width: 0; display: flex; flex-direction: column; gap: 2px\">\n                <h3 class=\"af-clamp-2\" lang=\"ar\" dir=\"auto\" style=\"font-size: var(--t-body); font-weight: 500; line-height: var(--lh-snug)\">{{f.title}}</h3>\n                <bdi class=\"af-muted\" lang=\"ar\" style=\"font-size: var(--t-caption)\">{{f.owner}}</bdi>\n                <span class=\"af-faint\" style=\"font-size: var(--t-caption); display: flex; align-items: center; gap: 6px\">\n                  <svg class=\"af-ic af-ic--fill\" viewBox=\"0 0 24 24\" aria-hidden=\"true\" style=\"width: 14px; height: 14px; color: var(--accent-text)\"><path d=\"M12 2.8l2.8 5.9 6.4.8-4.7 4.5 1.2 6.4L12 17.3l-5.7 3.1 1.2-6.4-4.7-4.5 6.4-.8z\"></path></svg>\n                  <span class=\"af-num\" style=\"color: var(--text-2)\">{{f.rating}}</span>\n                  <span aria-hidden=\"true\">·</span>\n                  <span class=\"af-num\">{{f.year}}</span>\n                  <span class=\"af-badge\">{{f.age}}</span>\n                </span>\n              </div>\n            </div>\n          </a>\n        </sc-for>\n      </div>\n    </section>\n\n    <section aria-labelledby=\"row-similar\" style=\"display: flex; flex-direction: column; gap: 16px\">\n      <div style=\"display: flex; align-items: center; justify-content: space-between; gap: 16px\">\n        <h2 class=\"af-h2\" id=\"row-similar\">{{T.similar}}</h2>\n        <a class=\"af-link\" href=\"#similar\">{{T.seeAll}} <svg class=\"af-ic\" viewBox=\"0 0 24 24\" aria-hidden=\"true\" style=\"width: 16px; height: 16px\"><path d=\"{{fwd}}\"></path></svg></a>\n      </div>\n      <div class=\"af-grid\">\n        <sc-for list=\"{{rowSimilar}}\" as=\"f\" hint-placeholder-count=\"3\">\n          <a class=\"af-card\" href=\"Film.dc.html\">\n            <div class=\"af-thumb\">\n              <img src=\"{{f.img}}\" alt=\"\" loading=\"lazy\">\n              <sc-if value=\"{{f.series}}\" hint-placeholder-val=\"{{ false }}\">\n                <span class=\"af-stamp\" style=\"top: 10px; inset-inline-start: 10px\">{{T.series}}</span>\n              </sc-if>\n              <span class=\"af-stamp\" style=\"bottom: 10px; inset-inline-end: 10px\"><span class=\"af-num\">{{f.n}}</span> {{f.unit}}</span>\n            </div>\n            <div style=\"display: flex; gap: 12px; align-items: flex-start\">\n              <span class=\"af-avatar\" aria-hidden=\"true\">{{f.initial}}</span>\n              <div style=\"min-width: 0; display: flex; flex-direction: column; gap: 2px\">\n                <h3 class=\"af-clamp-2\" lang=\"ar\" dir=\"auto\" style=\"font-size: var(--t-body); font-weight: 500; line-height: var(--lh-snug)\">{{f.title}}</h3>\n                <bdi class=\"af-muted\" lang=\"ar\" style=\"font-size: var(--t-caption)\">{{f.owner}}</bdi>\n                <span class=\"af-faint\" style=\"font-size: var(--t-caption); display: flex; align-items: center; gap: 6px\">\n                  <svg class=\"af-ic af-ic--fill\" viewBox=\"0 0 24 24\" aria-hidden=\"true\" style=\"width: 14px; height: 14px; color: var(--accent-text)\"><path d=\"M12 2.8l2.8 5.9 6.4.8-4.7 4.5 1.2 6.4L12 17.3l-5.7 3.1 1.2-6.4-4.7-4.5 6.4-.8z\"></path></svg>\n                  <span class=\"af-num\" style=\"color: var(--text-2)\">{{f.rating}}</span>\n                  <span aria-hidden=\"true\">·</span>\n                  <span class=\"af-num\">{{f.year}}</span>\n                  <span class=\"af-badge\">{{f.age}}</span>\n                </span>\n              </div>\n            </div>\n          </a>\n        </sc-for>\n      </div>\n    </section>\n\n    <section aria-labelledby=\"row-more\" style=\"display: flex; flex-direction: column; gap: 16px\">\n      <div style=\"display: flex; align-items: center; justify-content: space-between; gap: 16px\">\n        <h2 class=\"af-h2\" id=\"row-more\">{{T.more}}</h2>\n        <a class=\"af-link\" href=\"Main.dc.html\">{{T.seeAll}} <svg class=\"af-ic\" viewBox=\"0 0 24 24\" aria-hidden=\"true\" style=\"width: 16px; height: 16px\"><path d=\"{{fwd}}\"></path></svg></a>\n      </div>\n      <div class=\"af-grid\">\n        <sc-for list=\"{{rowMore}}\" as=\"f\" hint-placeholder-count=\"4\">\n          <a class=\"af-card\" href=\"Film.dc.html\">\n            <div class=\"af-thumb\">\n              <img src=\"{{f.img}}\" alt=\"\" loading=\"lazy\">\n              <sc-if value=\"{{f.series}}\" hint-placeholder-val=\"{{ false }}\">\n                <span class=\"af-stamp\" style=\"top: 10px; inset-inline-start: 10px\">{{T.series}}</span>\n              </sc-if>\n              <span class=\"af-stamp\" style=\"bottom: 10px; inset-inline-end: 10px\"><span class=\"af-num\">{{f.n}}</span> {{f.unit}}</span>\n            </div>\n            <div style=\"display: flex; gap: 12px; align-items: flex-start\">\n              <span class=\"af-avatar\" aria-hidden=\"true\">{{f.initial}}</span>\n              <div style=\"min-width: 0; display: flex; flex-direction: column; gap: 2px\">\n                <h3 class=\"af-clamp-2\" lang=\"ar\" dir=\"auto\" style=\"font-size: var(--t-body); font-weight: 500; line-height: var(--lh-snug)\">{{f.title}}</h3>\n                <bdi class=\"af-muted\" lang=\"ar\" style=\"font-size: var(--t-caption)\">{{f.owner}}</bdi>\n                <span class=\"af-faint\" style=\"font-size: var(--t-caption); display: flex; align-items: center; gap: 6px\">\n                  <svg class=\"af-ic af-ic--fill\" viewBox=\"0 0 24 24\" aria-hidden=\"true\" style=\"width: 14px; height: 14px; color: var(--accent-text)\"><path d=\"M12 2.8l2.8 5.9 6.4.8-4.7 4.5 1.2 6.4L12 17.3l-5.7 3.1 1.2-6.4-4.7-4.5 6.4-.8z\"></path></svg>\n                  <span class=\"af-num\" style=\"color: var(--text-2)\">{{f.rating}}</span>\n                  <span aria-hidden=\"true\">·</span>\n                  <span class=\"af-num\">{{f.year}}</span>\n                  <span class=\"af-badge\">{{f.age}}</span>\n                </span>\n              </div>\n            </div>\n          </a>\n        </sc-for>\n      </div>\n    </section>\n  </main>\n</div>", {"appearance": "ink", "uiLang": "ar", "startTab": "overview", "creditsOpen": false}, function (DCLogic) {
class Component extends DCLogic {
  constructor(props) {
    super(props);
    var open = props.creditsOpen === true || props.creditsOpen === 'true';
    this.state = { tab: null, more: false, creditsAll: open, vote: 0, myRating: 0, saved: false, copied: false, look: null, lang: null };
  }
  renderVals() {
    var self = this;
    var s = this.state;
    var lang = s.lang || this.props.uiLang || 'ar';
    var ar = lang === 'ar';
    var T = ar ? {
      menu: 'القائمة', home: 'أفلامي، الرئيسية', logo: 'أفلامي', search: 'ابحث بعنوان الفيلم أو المسلسل', searchBtn: 'بحث',
      langBtn: 'EN', langLabel: 'English', langCode: 'en', notifications: 'الإشعارات، 3 جديدة', account: 'حسابي',
      shortFilm: 'فيلم قصير', ratings: 'تقييمًا', minutes: 'دقيقة', genre: 'دراما', language: 'العربية', aboutFilm: 'عن الفيلم',
      overview: 'نظرة عامة', credits: 'فريق العمل', showMore: 'عرض المزيد', showLess: 'عرض أقل',
      allCredits: 'عرض فريق العمل كاملًا', fewerCredits: 'عرض أقل', as: 'بدور', play: 'تشغيل الفيلم', works: 'أعمال',
      likeGroup: 'رأيك في الفيلم', like: 'أعجبني', dislike: 'لم يعجبني', rate: 'قيّم الفيلم', yourRating: 'تقييمك',
      share: 'مشاركة', copied: 'تم نسخ الرابط', save: 'حفظ', saved: 'في مكتبتي',
      moreFrom: 'المزيد من', similar: 'أعمال مشابهة', more: 'أفلام ومسلسلات أخرى', seeAll: 'عرض الكل',
      min: 'د', eps: 'حلقات', series: 'مسلسل', ratingLabel: 'متوسط التقييم 4.6 من 5', toLight: 'المظهر الفاتح', toDark: 'المظهر الداكن'
    } : {
      menu: 'Menu', home: 'Aflami home', logo: 'Aflami', search: 'Search by film or series title', searchBtn: 'Search',
      langBtn: 'عربي', langLabel: 'العربية', langCode: 'ar', notifications: 'Notifications, 3 new', account: 'My account',
      shortFilm: 'Short film', ratings: 'ratings', minutes: 'min', genre: 'Drama', language: 'Arabic', aboutFilm: 'About the film',
      overview: 'Overview', credits: 'Credits', showMore: 'Show more', showLess: 'Show less',
      allCredits: 'Show full credits', fewerCredits: 'Show less', as: 'as', play: 'Play the film', works: 'works',
      likeGroup: 'Your opinion', like: 'Like', dislike: 'Dislike', rate: 'Rate this film', yourRating: 'Your rating',
      share: 'Share', copied: 'Link copied', save: 'Save', saved: 'Saved',
      moreFrom: 'More from', similar: 'Similar films', more: 'More films and series', seeAll: 'See all',
      min: 'min', eps: 'episodes', series: 'Series', ratingLabel: 'Average rating 4.6 out of 5', toLight: 'Light appearance', toDark: 'Dark appearance'
    };
    var ROLE = ar ? {
      DIRECTOR: 'إخراج', SCREENWRITER: 'سيناريو', PRODUCER: 'إنتاج', ACTOR: 'تمثيل', CINEMATOGRAPHER: 'إدارة التصوير',
      EDITOR: 'مونتاج', COMPOSER: 'موسيقى', PRODUCTION_DESIGNER: 'تصميم الإنتاج', COLORIST: 'تصحيح الألوان',
      SOUND_RECORDIST: 'تسجيل الصوت', SOUND_DESIGNER: 'تصميم الصوت'
    } : {
      DIRECTOR: 'Director', SCREENWRITER: 'Screenwriter', PRODUCER: 'Producer', ACTOR: 'Cast', CINEMATOGRAPHER: 'Director of Photography',
      EDITOR: 'Editor', COMPOSER: 'Composer', PRODUCTION_DESIGNER: 'Production Designer', COLORIST: 'Colorist',
      SOUND_RECORDIST: 'Sound Recordist', SOUND_DESIGNER: 'Sound Designer'
    };
    // credits in the order of the film role list, then by join date
    var CREDITS = [
      { role: 'DIRECTOR', people: [{ name: 'سارة الحربي' }] },
      { role: 'SCREENWRITER', people: [{ name: 'سارة الحربي' }, { name: 'يوسف العمري' }] },
      { role: 'PRODUCER', people: [{ name: 'خالد السبيعي' }] },
      { role: 'ACTOR', people: [{ name: 'هند الأحمدي', char: 'مريم' }, { name: 'ماجد الشمري', char: 'أبو سالم' }, { name: 'جود العنزي', char: 'مريم في طفولتها' }] },
      { role: 'CINEMATOGRAPHER', people: [{ name: 'عمر باوزير' }] },
      { role: 'EDITOR', people: [{ name: 'أحمد الحازمي' }] },
      { role: 'COMPOSER', people: [{ name: 'دانة الفيفي' }] },
      { role: 'PRODUCTION_DESIGNER', people: [{ name: 'لمى الدوسري' }] },
      { role: 'COLORIST', people: [{ name: 'أحمد الحازمي' }] },
      { role: 'SOUND_RECORDIST', people: [{ name: 'فهد القرني' }] },
      { role: 'SOUND_DESIGNER', people: [{ name: 'بدر الرشيدي' }] }
    ];
    var B = '/_blob/';
    var F = {
      2: { title: 'آخر حافلة إلى أبها', owner: 'فيصل العتيبي', initial: 'ف', img: B + 'ce79b60bb5a5faa2f6cafeafb44de162', mins: 18, age: 'PG', rating: '4.2', year: 2025 },
      3: { title: 'صوت الرمل', owner: 'نورة القحطاني', initial: 'ن', img: B + '1ba8b01816a4f792ea76a18703486b60', mins: 22, age: 'G', rating: '4.8', year: 2026 },
      4: { title: 'مقهى الساعة الثالثة', owner: 'مازن الغامدي', initial: 'م', img: B + '80f9e5928b95c267fc43040afdab8a88', mins: 11, age: 'PG', rating: '3.9', year: 2025 },
      5: { title: 'الغرفة 203', owner: 'عبدالرحمن الزهراني', initial: 'ع', img: B + 'b8bbf9f4b242c0d0d4947bb22c3daaf0', mins: 9, age: 'R15', rating: '4.1', year: 2026 },
      6: { title: 'مدار', owner: 'سارة الحربي', initial: 'س', img: B + 'fee6cb8f8709bf3add0ec847eb4460fa', mins: 16, age: 'PG12', rating: '4.4', year: 2026 },
      7: { title: 'خيوط', owner: 'ريم الشهري', initial: 'ر', img: B + 'dd9edd3e8c8a7e52b6828ec3893a3230', mins: 7, age: 'G', rating: '4.7', year: 2025 },
      8: { title: 'رسالة لم تُرسل', owner: 'سارة الحربي', initial: 'س', img: B + '0dcfac8edcbda58d26f25da1f0d1a27a', mins: 12, age: 'PG', rating: '4.3', year: 2025 },
      9: { title: 'حارس المنارة', owner: 'تركي المالكي', initial: 'ت', img: B + 'bfac86e4640781029e37c63744b43c34', mins: 15, age: 'PG12', rating: '4.0', year: 2026 },
      10: { title: 'بيت جدتي', owner: 'سارة الحربي', initial: 'س', img: B + 'e3f628972feae717088a4e09350b8910', eps: 4, age: 'PG', rating: '4.5', year: 2026 },
      11: { title: 'زحمة', owner: 'مازن الغامدي', initial: 'م', img: B + '17c89ea0564355191101b75b896fe742', eps: 6, age: 'PG', rating: '3.8', year: 2026 }
    };
    function row(ids) {
      return ids.map(function (id) {
        var f = F[id];
        var series = !!f.eps;
        return Object.assign({}, f, { series: series, n: series ? f.eps : f.mins, unit: series ? T.eps : T.min });
      });
    }
    var appearance = s.look || this.props.appearance || 'ink';
    var tab = s.tab || this.props.startTab || 'overview';
    var credits = (s.creditsAll ? CREDITS : CREDITS.slice(0, 5)).map(function (c) {
      return { label: ROLE[c.role], people: c.people.map(function (p) { return { name: p.name, char: p.char || '', hasChar: !!p.char }; }) };
    });
    var avg = 4.6;
    var avgStars = [1, 2, 3, 4, 5].map(function (i) { return { pct: Math.round(Math.max(0, Math.min(1, avg - (i - 1))) * 100) + '%' }; });
    var rateStars = [1, 2, 3, 4, 5].map(function (i) {
      return {
        on: i <= s.myRating ? 'true' : 'false',
        label: ar ? ('قيّم ' + i + ' من 5') : ('Rate ' + i + ' out of 5'),
        pick: function () { self.setState({ myRating: s.myRating === i ? 0 : i }); }
      };
    });
    return {
      T: T,
      lang: lang,
      dir: ar ? 'rtl' : 'ltr',
      fwd: ar ? 'm15 18-6-6 6-6' : 'm9 18 6-6-6-6',
      appearance: appearance,
      identity: this.props.identity || 'ember',
      isInk: appearance === 'ink',
      isPaper: appearance === 'paper',
      lookLabel: appearance === 'ink' ? T.toLight : T.toDark,
      toggleLook: function () { self.setState({ look: appearance === 'ink' ? 'paper' : 'ink' }); },
      toggleLang: function () { self.setState({ lang: ar ? 'en' : 'ar' }); },
      noSubmit: function (e) { e.preventDefault(); },
      isOverview: tab === 'overview',
      isCredits: tab === 'credits',
      overviewSel: tab === 'overview' ? 'true' : 'false',
      creditsSel: tab === 'credits' ? 'true' : 'false',
      showOverview: function () { self.setState({ tab: 'overview' }); },
      showCredits: function () { self.setState({ tab: 'credits' }); },
      synClass: s.more ? '' : 'af-clamp-4',
      moreStr: s.more ? 'true' : 'false',
      moreLabel: s.more ? T.showLess : T.showMore,
      toggleMore: function () { self.setState({ more: !s.more }); },
      credits: credits,
      roleCol: ar ? '112px' : '164px',
      creditsAllStr: s.creditsAll ? 'true' : 'false',
      creditsLabel: s.creditsAll ? T.fewerCredits : (T.allCredits + ' (' + CREDITS.length + ')'),
      toggleCredits: function () { self.setState({ creditsAll: !s.creditsAll }); },
      avgStars: avgStars,
      rateStars: rateStars,
      rateText: s.myRating ? T.yourRating : T.rate,
      likedStr: s.vote === 1 ? 'true' : 'false',
      dislikedStr: s.vote === -1 ? 'true' : 'false',
      likeCount: 128 + (s.vote === 1 ? 1 : 0),
      like: function () { self.setState({ vote: s.vote === 1 ? 0 : 1 }); },
      dislike: function () { self.setState({ vote: s.vote === -1 ? 0 : -1 }); },
      shareLabel: s.copied ? T.copied : T.share,
      share: function () {
        self.setState({ copied: true });
        clearTimeout(self._t);
        self._t = setTimeout(function () { self.setState({ copied: false }); }, 1800);
      },
      savedStr: s.saved ? 'true' : 'false',
      saveLabel: s.saved ? T.saved : T.save,
      toggleSave: function () { self.setState({ saved: !s.saved }); },
      rowOwner: row([8, 6, 10]),
      rowSimilar: row([2, 4, 9]),
      rowMore: row([3, 5, 7, 11])
    };
  }
  componentWillUnmount() { clearTimeout(this._t); }
}
return Component;
}, "أفلامي: صفحة الفيلم");

AF.define("FilmCredits", "<dc-import name=\"Film\" start-tab=\"credits\" credits-open=\"{{ true }}\" hint-size=\"100%,1960px\"></dc-import>", {}, function (DCLogic) {
class Component extends DCLogic {
  renderVals() { return {}; }
}
return Component;
}, "أفلامي: صفحة الفيلم، فريق العمل");

AF.define("FilmEnglish", "<dc-import name=\"Film\" ui-lang=\"en\" hint-size=\"100%,1960px\"></dc-import>", {}, function (DCLogic) {
class Component extends DCLogic {
  renderVals() { return {}; }
}
return Component;
}, "Aflami: film page, English interface");

AF.define("FilmSettings", "<div class=\"af af-page\" dir=\"rtl\" lang=\"ar\" data-appearance=\"{{appearance}}\" data-section=\"film\" style=\"font-family: var(--font); color: var(--text); background: var(--canvas)\">\n  <div class=\"af-atmosphere\" aria-hidden=\"true\"></div>\n  <dc-import name=\"TopBar\" appearance=\"{{appearance}}\" section=\"film\" toggle=\"{{toggleLook}}\" hint-size=\"100%,66px\"></dc-import>\n  <div class=\"af-body\">\n    <dc-import name=\"SideNav\" appearance=\"{{appearance}}\" section=\"film\" active=\"projects\" hint-size=\"248px,640px\"></dc-import>\n    <main class=\"af-main\">\n      <dc-import name=\"ProjectHead\" appearance=\"{{appearance}}\" tab=\"film\" hint-size=\"100%,180px\"></dc-import>\n      <div class=\"af-cols\">\n        <form class=\"af-panel af-col-main\" onSubmit=\"{{noSubmit}}\" style=\"gap: 20px\">\n          <div class=\"af-stack\" style=\"gap: 4px\"><h2 class=\"af-h2\">تفاصيل صفحة الفيلم</h2><p class=\"af-muted af-small\">هذا ما يراه الجميع بعد النشر. السيناريو والفكرة الداخلية لا يظهران.</p></div>\n\n          <div class=\"af-field\">\n            <label class=\"af-label\" for=\"yt\">رابط يوتيوب</label>\n            <input class=\"af-input\" id=\"yt\" type=\"url\" dir=\"ltr\" value=\"https://youtu.be/q8Hn2Lm4XkE\">\n            <span class=\"af-ok\" role=\"status\"><svg class=\"af-ic af-ic--sm\" viewBox=\"0 0 24 24\" aria-hidden=\"true\"><circle cx=\"12\" cy=\"12\" r=\"9\"></circle><path d=\"m8 12 3 3 5-6\"></path></svg>الرابط يعمل، والفيديو غير مدرج ويسمح بالتضمين.</span>\n            <div class=\"af-line\" style=\"gap: 14px; flex-wrap: nowrap; align-items: flex-start\">\n              <div class=\"af-thumb\" style=\"width: 220px; flex: none\"><img src=\"/_blob/2f999812587fe1601654b810f383bf70\" alt=\"\"><span class=\"af-stamp\" style=\"bottom: 8px; inset-inline-end: 8px\"><span class=\"af-num\">14:02</span></span></div>\n              <p class=\"af-help\" style=\"padding-top: 4px\">نعرض الفيديو من يوتيوب داخل الصفحة. استخدم فيديو عامًا أو غير مدرج، لا خاصًا.</p>\n            </div>\n          </div>\n\n          <div class=\"af-field\">\n            <label class=\"af-label\" for=\"syn\">الملخص</label>\n            <textarea class=\"af-textarea\" id=\"syn\" style=\"min-height: 150px\">تعود مريم إلى قريتها على أطراف الأحساء بعد اثني عشر عامًا من الغياب، لتوقّع على بيع بيت العائلة قبل نهاية الأسبوع. لكن النخلة التي زرعها والدها في الفناء لا تريد أن تُنسى؛ ففي كل عصر يمتد ظلها نحو باب غرفته المغلقة منذ رحيله.</textarea>\n            <span class=\"af-help\">تظهر الأسطر الأولى في الصفحة، ويظهر الباقي بزر «عرض المزيد».</span>\n          </div>\n\n          <div style=\"display: grid; grid-template-columns: repeat(auto-fit, minmax(150px, 1fr)); gap: 16px\">\n            <div class=\"af-field\"><label class=\"af-label\" for=\"g\">النوع</label><select class=\"af-select\" id=\"g\"><option>دراما</option><option>كوميديا</option><option>وثائقي</option></select></div>\n            <div class=\"af-field\"><label class=\"af-label\" for=\"d\">المدة <small>(دقيقة)</small></label><input class=\"af-input\" id=\"d\" type=\"number\" value=\"14\" dir=\"ltr\"></div>\n            <div class=\"af-field\"><label class=\"af-label\" for=\"y\">السنة</label><input class=\"af-input\" id=\"y\" type=\"number\" value=\"2026\" dir=\"ltr\"></div>\n            <div class=\"af-field\"><label class=\"af-label\" for=\"l\">اللغة</label><select class=\"af-select\" id=\"l\"><option>العربية</option><option>الإنجليزية</option></select></div>\n            <div class=\"af-field\"><label class=\"af-label\" for=\"a\">التصنيف العمري</label><select class=\"af-select\" id=\"a\"><option>G</option><option>PG</option><option selected=\"selected\">PG12</option><option>PG15</option><option>R15</option><option>R18</option></select></div>\n          </div>\n          <div class=\"af-line\" style=\"border-top: 1px solid var(--line); padding-top: 18px\"><button class=\"af-btn af-btn--primary\" type=\"submit\">حفظ التفاصيل</button><span class=\"af-help\">آخر حفظ قبل 10 دقائق، بواسطة سارة الحربي.</span></div>\n        </form>\n\n        <aside class=\"af-col-side\" style=\"max-width: 400px\">\n          <section class=\"af-panel\" aria-labelledby=\"h-pub\">\n            <div class=\"af-spread\"><h2 class=\"af-h2\" id=\"h-pub\">النشر</h2><span class=\"af-state\">{{stateLabel}}</span></div>\n            <ul class=\"af-stack\" style=\"gap: 10px\">\n              <sc-for list=\"{{checks}}\" as=\"c\" hint-placeholder-count=\"4\">\n                <li class=\"af-line\" style=\"flex-wrap: nowrap; color: {{c.color}}\">\n                  <svg class=\"af-ic af-ic--sm\" viewBox=\"0 0 24 24\" aria-hidden=\"true\"><circle cx=\"12\" cy=\"12\" r=\"8\"></circle><path d=\"{{c.mark}}\"></path></svg>\n                  <span style=\"flex: 1\">{{c.label}}</span>\n                  <sc-if value=\"{{c.hasLink}}\" hint-placeholder-val=\"{{ false }}\"><a class=\"af-link\" href=\"Credits.dc.html\" style=\"min-height: 0\">راجعها</a></sc-if>\n                </li>\n              </sc-for>\n            </ul>\n            <sc-if value=\"{{notPublished}}\" hint-placeholder-val=\"{{ true }}\">\n              <button class=\"af-btn af-btn--primary\" type=\"button\" aria-disabled=\"{{blocked}}\" onClick=\"{{publish}}\" style=\"height: 48px\">نشر صفحة الفيلم</button>\n              <p class=\"af-help\">{{publishHelp}}</p>\n            </sc-if>\n            <sc-if value=\"{{published}}\" hint-placeholder-val=\"{{ false }}\">\n              <div class=\"af-spread\" style=\"padding: 14px; border-radius: var(--r-md); background: var(--surface-2)\">\n                <span class=\"af-stack\" style=\"gap: 2px\"><span style=\"font-weight: 500\">الصفحة ظاهرة للجميع</span><span class=\"af-faint af-micro\">أخفِها لتختفي من الرئيسية ومن رابطها</span></span>\n                <button class=\"af-switch\" type=\"button\" role=\"switch\" aria-checked=\"{{visibleStr}}\" aria-label=\"إظهار صفحة الفيلم\" onClick=\"{{toggleVisible}}\"></button>\n              </div>\n              <a class=\"af-btn\" href=\"Film.dc.html\">فتح صفحة الفيلم</a>\n            </sc-if>\n          </section>\n          <section class=\"af-panel\" style=\"gap: 6px\">\n            <h2 class=\"af-h3\">من ينشر؟</h2>\n            <p class=\"af-muted af-small\">المالك وحده ينشر ويُخفي. المدير يكمل التفاصيل والكريدت.</p>\n          </section>\n        </aside>\n      </div>\n    </main>\n  </div>\n</div>", {"appearance": "ink", "ready": false}, function (DCLogic) {
class Component extends DCLogic {
  constructor(props) { super(props); this.state = { look: null, published: false, visible: true }; }
  renderVals() {
    var self = this, s = this.state;
    var appearance = s.look || this.props.appearance || 'ink';
    var ready = this.props.ready === true || this.props.ready === 'true';
    var OK = 'm8 12 3 3 5-6';
    var checks = [
      { label: 'الفريق: 12 عضوًا', ok: true },
      { label: 'رابط يوتيوب يعمل', ok: true },
      { label: 'الملخص والتفاصيل', ok: true },
      { label: ready ? 'الكريدت: كلها معتمدة' : 'الكريدت: 9 من 13 معتمدة', ok: ready, link: !ready }
    ].map(function (c) { return { label: c.label, mark: c.ok ? OK : '', color: c.ok ? 'var(--text)' : 'var(--text-3)', hasLink: !!c.link }; });
    return {
      appearance: appearance,
      toggleLook: function () { self.setState({ look: appearance === 'ink' ? 'paper' : 'ink' }); },
      checks: checks,
      stateLabel: s.published ? (s.visible ? 'منشورة' : 'مخفية') : 'مسودة',
      notPublished: !s.published, published: s.published,
      blocked: ready ? 'false' : 'true',
      publishHelp: ready ? 'بعد النشر تظهر الصفحة في الرئيسية ويعمل رابطها لأي زائر.' : 'يُتاح النشر بعد اعتماد كل الكريدت.',
      publish: function () { if (ready) { self.setState({ published: true }); } },
      visibleStr: s.visible ? 'true' : 'false',
      toggleVisible: function () { self.setState({ visible: !s.visible }); },
      noSubmit: function (e) { e.preventDefault(); }
    };
  }
}
return Component;
}, "أفلامي: ظل النخلة، صفحة الفيلم");

AF.define("HomePaper", "<dc-import name=\"Main\" appearance=\"paper\" hint-size=\"100%,1080px\"></dc-import>", {}, function (DCLogic) {
class Component extends DCLogic {
  renderVals() { return {}; }
}
return Component;
}, "أفلامي: الرئيسية، المظهر الفاتح");

AF.define("Main", "<div class=\"af af-page\" dir=\"rtl\" lang=\"ar\" data-appearance=\"{{appearance}}\" data-section=\"viewer\" style=\"font-family: var(--font); color: var(--text); background: var(--canvas)\">\n  <div class=\"af-atmosphere\" aria-hidden=\"true\"></div>\n  <dc-import name=\"TopBar\" appearance=\"{{appearance}}\" section=\"viewer\" toggle=\"{{toggleLook}}\" q=\"{{q}}\" on-search=\"{{onSearch}}\" hint-size=\"100%,66px\"></dc-import>\n  <div class=\"af-body\">\n    <dc-import name=\"SideNav\" appearance=\"{{appearance}}\" section=\"viewer\" active=\"home\" hint-size=\"248px,640px\"></dc-import>\n    <main class=\"af-main\" style=\"padding-top: 12px\">\n      <div role=\"group\" aria-label=\"تصفية حسب النوع\" style=\"display: flex; flex-wrap: wrap; gap: 10px\">\n        <sc-for list=\"{{chips}}\" as=\"c\" hint-placeholder-count=\"8\">\n          <button class=\"af-chip\" type=\"button\" aria-pressed=\"{{c.pressed}}\" onClick=\"{{c.pick}}\">{{c.label}}</button>\n        </sc-for>\n      </div>\n      <h1 class=\"af-sr\">أحدث الأفلام والمسلسلات</h1>\n\n      <sc-if value=\"{{empty}}\" hint-placeholder-val=\"{{ false }}\">\n        <section aria-live=\"polite\" style=\"display: flex; flex-direction: column; align-items: center; text-align: center; gap: 14px; padding: 64px 16px 96px\">\n          <div class=\"af-charslot\" style=\"width: 168px; height: 168px\">شخصية قسم المشاهدة</div>\n          <h2 class=\"af-h2\" style=\"font-size: var(--t-h3); font-weight: 400\">لم نجد فيلمًا أو مسلسلًا بهذا العنوان</h2>\n          <p class=\"af-muted\" style=\"max-width: 46ch\">جرّب كلمة أقصر، أو تصفّح الأعمال حسب النوع.</p>\n          <button class=\"af-btn af-btn--primary\" type=\"button\" onClick=\"{{clearSearch}}\">مسح البحث</button>\n        </section>\n      </sc-if>\n\n      <div class=\"af-grid\">\n        <sc-for list=\"{{films}}\" as=\"f\" hint-placeholder-count=\"12\">\n          <a class=\"af-card\" href=\"Film.dc.html\">\n            <div class=\"af-thumb\">\n              <img src=\"{{f.img}}\" alt=\"\" loading=\"lazy\">\n              <sc-if value=\"{{f.series}}\" hint-placeholder-val=\"{{ false }}\">\n                <span class=\"af-stamp\" style=\"top: 10px; inset-inline-start: 10px\">مسلسل</span>\n                <span class=\"af-stamp\" style=\"bottom: 10px; inset-inline-end: 10px\"><span class=\"af-num\">{{f.eps}}</span> حلقات</span>\n              </sc-if>\n              <sc-if value=\"{{f.isFilm}}\" hint-placeholder-val=\"{{ true }}\">\n                <span class=\"af-stamp\" style=\"bottom: 10px; inset-inline-end: 10px\"><span class=\"af-num\">{{f.mins}}</span> د</span>\n              </sc-if>\n            </div>\n            <div style=\"display: flex; gap: 12px; align-items: flex-start\">\n              <span class=\"af-avatar\" aria-hidden=\"true\">{{f.initial}}</span>\n              <div style=\"min-width: 0; display: flex; flex-direction: column; gap: 2px\">\n                <h2 class=\"af-clamp-2\" style=\"font-size: var(--t-body); font-weight: 500; line-height: var(--lh-snug)\">{{f.title}}</h2>\n                <span class=\"af-muted\" style=\"font-size: var(--t-caption)\">{{f.owner}}</span>\n                <span class=\"af-faint\" style=\"font-size: var(--t-caption); display: flex; align-items: center; gap: 6px\">\n                  <svg class=\"af-ic af-ic--fill\" viewBox=\"0 0 24 24\" aria-hidden=\"true\" style=\"width: 14px; height: 14px; color: var(--accent-text)\"><path d=\"M12 2.8l2.8 5.9 6.4.8-4.7 4.5 1.2 6.4L12 17.3l-5.7 3.1 1.2-6.4-4.7-4.5 6.4-.8z\"></path></svg>\n                  <span class=\"af-num\" style=\"color: var(--text-2)\">{{f.rating}}</span>\n                  <span aria-hidden=\"true\">·</span>\n                  <span class=\"af-num\">{{f.year}}</span>\n                  <span class=\"af-badge\">{{f.age}}</span>\n                </span>\n              </div>\n            </div>\n          </a>\n        </sc-for>\n      </div>\n    </main>\n  </div>\n</div>", {"appearance": "ink", "query": ""}, function (DCLogic) {
class Component extends DCLogic {
  constructor(props) {
    super(props);
    this.state = { chip: 'all', q: props.query || '', look: null };
  }
  renderVals() {
    var B = '/_blob/';
    var FILMS = [
      { title: 'ظل النخلة', owner: 'سارة الحربي', initial: 'س', img: B + '2f999812587fe1601654b810f383bf70', mins: 14, age: 'PG12', rating: '4.6', year: 2026, genre: 'drama' },
      { title: 'صوت الرمل', owner: 'نورة القحطاني', initial: 'ن', img: B + '1ba8b01816a4f792ea76a18703486b60', mins: 22, age: 'G', rating: '4.8', year: 2026, genre: 'doc' },
      { title: 'زحمة', owner: 'مازن الغامدي', initial: 'م', img: B + '17c89ea0564355191101b75b896fe742', eps: 6, series: true, age: 'PG', rating: '3.8', year: 2026, genre: 'comedy' },
      { title: 'الغرفة 203', owner: 'عبدالرحمن الزهراني', initial: 'ع', img: B + 'b8bbf9f4b242c0d0d4947bb22c3daaf0', mins: 9, age: 'R15', rating: '4.1', year: 2026, genre: 'horror' },
      { title: 'خيوط', owner: 'ريم الشهري', initial: 'ر', img: B + 'dd9edd3e8c8a7e52b6828ec3893a3230', mins: 7, age: 'G', rating: '4.7', year: 2025, genre: 'animation' },
      { title: 'آخر حافلة إلى أبها', owner: 'فيصل العتيبي', initial: 'ف', img: B + 'ce79b60bb5a5faa2f6cafeafb44de162', mins: 18, age: 'PG', rating: '4.2', year: 2025, genre: 'drama' },
      { title: 'نافذة على جدة', owner: 'تركي المالكي', initial: 'ت', img: B + '754ddb69d8257db932b14e0f8f7d1b14', mins: 25, age: 'G', rating: '4.6', year: 2025, genre: 'doc' },
      { title: 'بيت جدتي', owner: 'سارة الحربي', initial: 'س', img: B + 'e3f628972feae717088a4e09350b8910', eps: 4, series: true, age: 'PG', rating: '4.5', year: 2026, genre: 'drama' },
      { title: 'مدار', owner: 'سارة الحربي', initial: 'س', img: B + 'fee6cb8f8709bf3add0ec847eb4460fa', mins: 16, age: 'PG12', rating: '4.4', year: 2026, genre: 'scifi' },
      { title: 'مقهى الساعة الثالثة', owner: 'مازن الغامدي', initial: 'م', img: B + '80f9e5928b95c267fc43040afdab8a88', mins: 11, age: 'PG', rating: '3.9', year: 2025, genre: 'drama' },
      { title: 'حارس المنارة', owner: 'تركي المالكي', initial: 'ت', img: B + 'bfac86e4640781029e37c63744b43c34', mins: 15, age: 'PG12', rating: '4.0', year: 2026, genre: 'drama' },
      { title: 'رسالة لم تُرسل', owner: 'سارة الحربي', initial: 'س', img: B + '0dcfac8edcbda58d26f25da1f0d1a27a', mins: 12, age: 'PG', rating: '4.3', year: 2025, genre: 'drama' }
    ];
    var CHIPS = [
      { id: 'all', label: 'الكل' }, { id: 'series', label: 'مسلسلات' }, { id: 'drama', label: 'دراما' },
      { id: 'comedy', label: 'كوميديا' }, { id: 'doc', label: 'وثائقي' }, { id: 'horror', label: 'رعب' },
      { id: 'scifi', label: 'خيال علمي' }, { id: 'animation', label: 'تحريك' }
    ];
    var self = this;
    var chip = this.state.chip;
    var q = (this.state.q || '').trim();
    var films = FILMS.filter(function (f) {
      var byChip = chip === 'all' || (chip === 'series' ? !!f.series : f.genre === chip);
      return byChip && (!q || f.title.indexOf(q) !== -1);
    }).map(function (f) { return Object.assign({}, f, { series: !!f.series, isFilm: !f.series }); });
    var appearance = this.state.look || this.props.appearance || 'ink';
    return {
      appearance: appearance,
      toggleLook: function () { self.setState({ look: appearance === 'ink' ? 'paper' : 'ink' }); },
      chips: CHIPS.map(function (c) {
        return { label: c.label, pressed: c.id === chip ? 'true' : 'false', pick: function () { self.setState({ chip: c.id }); } };
      }),
      films: films,
      empty: films.length === 0,
      q: this.state.q,
      onSearch: function (e) { self.setState({ q: e.target.value }); },
      clearSearch: function () { self.setState({ q: '', chip: 'all' }); }
    };
  }
}
return Component;
}, "أفلامي: الرئيسية");

AF.define("NewCall", "<div class=\"af af-page\" dir=\"rtl\" lang=\"ar\" data-appearance=\"{{appearance}}\" data-section=\"casting\" style=\"font-family: var(--font); color: var(--text); background: var(--canvas)\">\n  <div class=\"af-atmosphere\" aria-hidden=\"true\"></div>\n  <dc-import name=\"TopBar\" appearance=\"{{appearance}}\" section=\"casting\" toggle=\"{{toggleLook}}\" hint-size=\"100%,66px\"></dc-import>\n  <div class=\"af-body\">\n    <dc-import name=\"SideNav\" appearance=\"{{appearance}}\" section=\"casting\" active=\"projects\" hint-size=\"248px,640px\"></dc-import>\n    <main class=\"af-main\">\n      <dc-import name=\"ProjectHead\" appearance=\"{{appearance}}\" tab=\"casting\" hint-size=\"100%,180px\"></dc-import>\n      <div class=\"af-stack\" style=\"gap: 4px\">\n        <p class=\"af-eyebrow\">الكاستنق</p>\n        <h2 class=\"af-title\" style=\"font-size: var(--t-h3)\">إعلان كاستنق جديد</h2>\n      </div>\n      <div class=\"af-cols\">\n        <form class=\"af-panel af-col-main\" onSubmit=\"{{noSubmit}}\" style=\"gap: 20px; max-width: 760px\">\n          <div class=\"af-grid-2\">\n            <div class=\"af-field\">\n              <label class=\"af-label\" for=\"role\">الدور في الفيلم</label>\n              <select class=\"af-select\" id=\"role\" onChange=\"{{pickRole}}\">\n                <sc-for list=\"{{roles}}\" as=\"r\" hint-placeholder-count=\"6\"><option value=\"{{r}}\">{{r}}</option></sc-for>\n              </select>\n            </div>\n            <sc-if value=\"{{isActor}}\" hint-placeholder-val=\"{{ true }}\">\n              <div class=\"af-field\"><label class=\"af-label\" for=\"ch\">اسم الشخصية</label><input class=\"af-input\" id=\"ch\" type=\"text\" value=\"{{character}}\" onChange=\"{{setChar}}\"></div>\n            </sc-if>\n          </div>\n          <div class=\"af-field\">\n            <div class=\"af-spread\"><label class=\"af-label\" for=\"desc\">وصف الدور وما تحتاجه</label>\n              <button class=\"af-btn af-btn--ghost af-btn--sm\" type=\"button\" onClick=\"{{draft}}\">\n                <svg class=\"af-ic af-ic--sm\" viewBox=\"0 0 24 24\" aria-hidden=\"true\"><path d=\"M12 3l1.8 4.7L18.5 9.5l-4.7 1.8L12 16l-1.8-4.7L5.5 9.5l4.7-1.8z\"></path></svg>{{draftLabel}}\n              </button>\n            </div>\n            <textarea class=\"af-textarea\" id=\"desc\" value=\"{{desc}}\" onChange=\"{{setDesc}}\" placeholder=\"من الشخصية، وكم يوم تصوير، وأين، وهل العمل مدفوع.\" style=\"min-height: 168px\"></textarea>\n            <span class=\"af-help\">المسودة من السيناريو بالذكاء الاصطناعي، وتظهر هنا لتعدّلها قبل النشر. لا يُنشر شيء دون موافقتك.</span>\n          </div>\n          <div class=\"af-grid-2\">\n            <div class=\"af-field\"><label class=\"af-label\" for=\"dl\">آخر موعد للتقديم</label><input class=\"af-input\" id=\"dl\" type=\"date\" value=\"2026-12-08\" dir=\"ltr\"><span class=\"af-help\">يُغلق الإعلان تلقائيًا بعده، ويمكنك إغلاقه قبل ذلك.</span></div>\n          </div>\n          <div class=\"af-line\" style=\"border-top: 1px solid var(--line); padding-top: 18px\">\n            <a class=\"af-btn af-btn--primary\" href=\"CallPublic.dc.html\">نشر الإعلان</a>\n            <a class=\"af-btn af-btn--ghost\" href=\"Applications.dc.html\">إلغاء</a>\n          </div>\n        </form>\n\n        <aside class=\"af-col-side\" style=\"max-width: 420px\">\n          <section class=\"af-panel\" aria-labelledby=\"h-prev\">\n            <p class=\"af-faint af-micro\">معاينة الصفحة العامة</p>\n            <div class=\"af-stack\" style=\"gap: 8px; padding: 18px; border-radius: var(--r-md); background: var(--surface-2)\">\n              <span class=\"af-eyebrow\">ظل النخلة · فيلم قصير</span>\n              <h3 id=\"h-prev\" style=\"font-size: var(--t-title); font-weight: 500\">{{previewTitle}}</h3>\n              <p class=\"af-muted af-small af-clamp-3\">{{desc}}</p>\n              <p class=\"af-faint af-micro\">آخر موعد <span class=\"af-num\">8</span> ديسمبر</p>\n            </div>\n            <div class=\"af-stack\" style=\"gap: 6px\">\n              <span class=\"af-label\">رابط عام للمشاركة</span>\n              <div class=\"af-file\" style=\"padding: 10px 12px\"><span class=\"af-num af-small\" dir=\"ltr\" style=\"flex: 1\">aflami.app/c/7Kp2</span><button class=\"af-btn af-btn--sm\" type=\"button\">نسخ</button></div>\n              <span class=\"af-help\">شاركه في إنستغرام ولينكدإن. لا تظهر في الصفحة العامة أي معلومة عن السيناريو.</span>\n            </div>\n          </section>\n          <section class=\"af-panel\" style=\"gap: 8px\">\n            <h3 class=\"af-h3\">من يرى الطلبات؟</h3>\n            <p class=\"af-muted af-small\">المالك والمديرون فقط. صور المتقدمين ورسائلهم لا تظهر لبقية الفريق.</p>\n          </section>\n        </aside>\n      </div>\n    </main>\n  </div>\n</div>", {"appearance": "ink"}, function (DCLogic) {
class Component extends DCLogic {
  constructor(props) {
    super(props);
    this.state = { look: null, role: 'ممثل', character: 'أم مريم', desc: '', drafted: false };
  }
  renderVals() {
    var self = this, s = this.state;
    var appearance = s.look || this.props.appearance || 'ink';
    var DRAFT = 'نبحث عن ممثلة في الخمسينات لدور «أم مريم»: امرأة هادئة تخفي حزنها خلف تفاصيل البيت. الدور في ثلاثة مشاهد، ويومان من التصوير في الأحساء أول يناير. نرحب بالمبتدئات. أرسلي رسالة قصيرة عن نفسك ورابطًا لعمل سابق إن وُجد.';
    var isActor = s.role === 'ممثل';
    return {
      appearance: appearance,
      toggleLook: function () { self.setState({ look: appearance === 'ink' ? 'paper' : 'ink' }); },
      roles: ['ممثل', 'مصمم أزياء', 'فنان مكياج', 'مصور', 'فني إضاءة', 'مساعد مخرج', 'مدير اختيار الممثلين'],
      pickRole: function (e) { self.setState({ role: e.target.value }); },
      isActor: isActor,
      character: s.character,
      setChar: function (e) { self.setState({ character: e.target.value }); },
      desc: s.desc,
      setDesc: function (e) { self.setState({ desc: e.target.value }); },
      draftLabel: s.drafted ? 'مسودة أخرى' : 'مسودة من السيناريو',
      draft: function () { self.setState({ desc: DRAFT, drafted: true }); },
      previewTitle: isActor ? ('تمثيل · دور «' + (s.character || '…') + '»') : s.role,
      noSubmit: function (e) { e.preventDefault(); }
    };
  }
}
return Component;
}, "أفلامي: إعلان كاستنق جديد");

AF.define("NewProject", "<div class=\"af af-page\" dir=\"rtl\" lang=\"ar\" data-appearance=\"{{appearance}}\" data-section=\"projects\" style=\"font-family: var(--font); color: var(--text); background: var(--canvas)\">\n  <div class=\"af-atmosphere\" aria-hidden=\"true\"></div>\n  <dc-import name=\"TopBar\" appearance=\"{{appearance}}\" section=\"projects\" toggle=\"{{toggleLook}}\" hint-size=\"100%,66px\"></dc-import>\n  <div class=\"af-body\">\n    <dc-import name=\"SideNav\" appearance=\"{{appearance}}\" section=\"projects\" active=\"projects\" hint-size=\"248px,640px\"></dc-import>\n    <main class=\"af-main\">\n      <div class=\"af-stack\" style=\"gap: 6px\">\n        <nav aria-label=\"مسار الصفحة\" class=\"af-faint af-small\"><a href=\"Projects.dc.html\">مشاريعي</a> <span aria-hidden=\"true\">/</span> مشروع جديد</nav>\n        <h1 class=\"af-title\">مشروع جديد</h1>\n      </div>\n      <div class=\"af-cols\">\n        <form class=\"af-panel af-col-main\" onSubmit=\"{{noSubmit}}\" style=\"gap: 22px; max-width: 760px\">\n          <fieldset class=\"af-field\">\n            <legend class=\"af-label\" style=\"margin-bottom: 8px\">نوع العمل</legend>\n            <div class=\"af-grid-2\">\n              <sc-for list=\"{{kinds}}\" as=\"k\" hint-placeholder-count=\"2\">\n                <label class=\"af-choice\" data-on=\"{{k.on}}\">\n                  <input type=\"radio\" name=\"kind\" checked=\"{{k.checked}}\" onChange=\"{{k.pick}}\">\n                  <span class=\"af-stack\" style=\"gap: 2px\"><span style=\"font-weight: 500\">{{k.label}}</span><span class=\"af-muted af-small\">{{k.desc}}</span></span>\n                </label>\n              </sc-for>\n            </div>\n          </fieldset>\n\n          <div class=\"af-field\"><label class=\"af-label\" for=\"t\">عنوان المشروع</label><input class=\"af-input\" id=\"t\" type=\"text\" value=\"ظل النخلة\"></div>\n          <div class=\"af-field\">\n            <label class=\"af-label\" for=\"i\">الفكرة <small>(سطران أو ثلاثة)</small></label>\n            <textarea class=\"af-textarea\" id=\"i\" style=\"min-height: 104px\">تعود مريم إلى قريتها في الأحساء لتبيع بيت العائلة، لكن ظل النخلة التي زرعها والدها يقودها كل عصر إلى باب غرفته المغلقة.</textarea>\n            <span class=\"af-help\">يراها أعضاء الفريق فقط. الملخص العام تكتبه لاحقًا في صفحة الفيلم.</span>\n          </div>\n          <div class=\"af-grid-2\">\n            <div class=\"af-field\"><label class=\"af-label\" for=\"g\">النوع</label><select class=\"af-select\" id=\"g\"><option>دراما</option><option>كوميديا</option><option>وثائقي</option><option>رعب</option><option>خيال علمي</option><option>تحريك</option></select></div>\n            <div class=\"af-field\"><label class=\"af-label\" for=\"l\">اللغة</label><select class=\"af-select\" id=\"l\"><option>العربية</option><option>الإنجليزية</option><option>أخرى</option></select></div>\n          </div>\n\n          <div class=\"af-field\">\n            <span class=\"af-label\">السيناريو <small>(يمكن إضافته لاحقًا)</small></span>\n            <sc-if value=\"{{hasFile}}\" hint-placeholder-val=\"{{ true }}\">\n              <div class=\"af-file\">\n                <span class=\"af-filetag\">PDF</span>\n                <span class=\"af-stack\" style=\"gap: 2px; flex: 1; min-width: 0\"><span style=\"font-weight: 500\" dir=\"auto\">ظل_النخلة_المسودة_الأولى.pdf</span><span class=\"af-faint af-micro\">تم الرفع · <span class=\"af-num\">1.9</span> ميغابايت</span></span>\n                <button class=\"af-iconbtn\" type=\"button\" aria-label=\"إزالة الملف\" onClick=\"{{removeFile}}\"><svg class=\"af-ic af-ic--sm\" viewBox=\"0 0 24 24\" aria-hidden=\"true\"><path d=\"M6 6l12 12M18 6 6 18\"></path></svg></button>\n              </div>\n            </sc-if>\n            <sc-if value=\"{{noFile}}\" hint-placeholder-val=\"{{ false }}\">\n              <label class=\"af-drop\" style=\"cursor: pointer\">\n                <span class=\"af-filetag\"><svg class=\"af-ic\" viewBox=\"0 0 24 24\" aria-hidden=\"true\"><path d=\"M12 16V4M7 9l5-5 5 5M4 20h16\"></path></svg></span>\n                <span class=\"af-stack\" style=\"gap: 2px\"><span style=\"font-weight: 500\">اسحب الملف هنا أو اختره من جهازك</span><span class=\"af-faint af-micro\">PDF أو Word أو Pages أو TXT، حتى <span class=\"af-num\">10</span> ميغابايت</span></span>\n                <input type=\"file\" class=\"af-sr\" onChange=\"{{addFile}}\">\n              </label>\n            </sc-if>\n            <span class=\"af-help\">السيناريو لأعضاء الفريق فقط، ولا يظهر في أي صفحة عامة. نحتفظ بأحدث نسخة.</span>\n          </div>\n\n          <div class=\"af-ai\" style=\"gap: 10px\">\n            <div class=\"af-line\" style=\"gap: 8px\"><svg class=\"af-ic\" viewBox=\"0 0 24 24\" aria-hidden=\"true\" style=\"color: var(--accent-text)\"><path d=\"M12 3l1.8 4.7L18.5 9.5l-4.7 1.8L12 16l-1.8-4.7L5.5 9.5l4.7-1.8zM19 15l.8 2.2L22 18l-2.2.8L19 21l-.8-2.2L16 18l2.2-.8z\"></path></svg><span class=\"af-h3\">مسودات بالذكاء الاصطناعي من السيناريو</span></div>\n            <label class=\"af-check\"><input type=\"checkbox\" checked=\"{{consent}}\" onChange=\"{{toggleConsent}}\"><span>أوافق على إرسال السيناريو إلى نموذج الذكاء الاصطناعي ليقترح الأدوار وإعلانات الكاستنق والمهام. لا يُعتمد أي اقتراح قبل أن أراجعه.</span></label>\n            <span class=\"af-help\">يُرسل من خادم أفلامي فقط، ولا يُستخدم لتدريب النموذج. يمكنك سحب الموافقة متى شئت.</span>\n          </div>\n\n          <div class=\"af-line\" style=\"padding-top: 4px; border-top: 1px solid var(--line); padding-block-start: 18px\">\n            <a class=\"af-btn af-btn--primary\" href=\"Overview.dc.html\">إنشاء المشروع</a>\n            <a class=\"af-btn af-btn--ghost\" href=\"Projects.dc.html\">إلغاء</a>\n          </div>\n        </form>\n\n        <aside class=\"af-col-side\" style=\"max-width: 400px\">\n          <section class=\"af-panel\" aria-labelledby=\"h-next\">\n            <h2 class=\"af-h2\" id=\"h-next\">بعد الإنشاء</h2>\n            <ol class=\"af-stack\" style=\"gap: 14px\">\n              <sc-for list=\"{{steps}}\" as=\"s\" hint-placeholder-count=\"5\">\n                <li class=\"af-line\" style=\"align-items: flex-start; gap: 12px; flex-wrap: nowrap\">\n                  <span class=\"af-tabdot\" data-section=\"{{s.key}}\" aria-hidden=\"true\" style=\"width: 10px; height: 10px; margin-top: 8px\"></span>\n                  <span class=\"af-stack\" style=\"gap: 0\"><span style=\"font-weight: 500\">{{s.title}}</span><span class=\"af-muted af-small\">{{s.text}}</span></span>\n                </li>\n              </sc-for>\n            </ol>\n          </section>\n        </aside>\n      </div>\n    </main>\n  </div>\n</div>", {"appearance": "ink"}, function (DCLogic) {
class Component extends DCLogic {
  constructor(props) {
    super(props);
    this.state = { kind: 'film', file: true, consent: false, look: null };
  }
  renderVals() {
    var self = this, s = this.state;
    var appearance = s.look || this.props.appearance || 'ink';
    var K = [
      { id: 'film', label: 'فيلم قصير', desc: 'عمل واحد بصفحة فيلم واحدة.' },
      { id: 'series', label: 'مسلسل', desc: 'حلقات تضيفها واحدة بعد أخرى، لكل حلقة رابطها.' }
    ];
    return {
      appearance: appearance,
      toggleLook: function () { self.setState({ look: appearance === 'ink' ? 'paper' : 'ink' }); },
      kinds: K.map(function (k) { return { label: k.label, desc: k.desc, checked: s.kind === k.id, on: s.kind === k.id ? 'true' : 'false', pick: function () { self.setState({ kind: k.id }); } }; }),
      hasFile: s.file, noFile: !s.file,
      removeFile: function () { self.setState({ file: false }); },
      addFile: function () { self.setState({ file: true }); },
      consent: s.consent,
      toggleConsent: function () { self.setState({ consent: !s.consent }); },
      noSubmit: function (e) { e.preventDefault(); },
      steps: [
        { key: 'projects', title: 'تصبح مالك المشروع', text: 'ويبدأ المشروع مسودة لا يراها أحد خارج الفريق.' },
        { key: 'projects', title: 'تضيف فريقك', text: 'تدعو من تعرفهم، وتختار لكل شخص أدواره في الفيلم.' },
        { key: 'casting', title: 'تنشر إعلانات الكاستنق', text: 'لكل إعلان رابط عام تشاركه، وتراجع الطلبات.' },
        { key: 'tasks', title: 'توزّع المهام', text: 'لكل مهمة صاحب وموعد، وتتابع التقدم.' },
        { key: 'film', title: 'تعتمد الكريدت وتنشر صفحة الفيلم', text: 'بعد إضافة رابط يوتيوب.' }
      ]
    };
  }
}
return Component;
}, "أفلامي: مشروع جديد");

AF.define("NewTask", "<dc-import name=\"Tasks\" panel=\"new\" hint-size=\"100%,1400px\"></dc-import>", {}, function (DCLogic) {
class Component extends DCLogic {
  renderVals() { return {}; }
}
return Component;
}, "أفلامي: مهمة جديدة");

AF.define("Notifications", "<div class=\"af af-page\" dir=\"rtl\" lang=\"ar\" data-appearance=\"{{appearance}}\" data-section=\"main\" style=\"font-family: var(--font); color: var(--text); background: var(--canvas)\">\n  <div class=\"af-atmosphere\" aria-hidden=\"true\"></div>\n  <dc-import name=\"TopBar\" appearance=\"{{appearance}}\" section=\"main\" toggle=\"{{toggleLook}}\" hint-size=\"100%,66px\"></dc-import>\n  <div class=\"af-body\">\n    <dc-import name=\"SideNav\" appearance=\"{{appearance}}\" section=\"main\" active=\"notifications\" hint-size=\"248px,640px\"></dc-import>\n    <main class=\"af-main\" style=\"max-width: 980px\">\n      <div class=\"af-spread\" style=\"align-items: flex-end\">\n        <div class=\"af-stack\" style=\"gap: 6px\"><p class=\"af-eyebrow\">أفلامي</p><h1 class=\"af-title\">الإشعارات</h1></div>\n        <button class=\"af-btn af-btn--ghost af-btn--sm\" type=\"button\" onClick=\"{{readAll}}\">تعليم الكل كمقروء</button>\n      </div>\n      <div role=\"tablist\" aria-label=\"عرض الإشعارات\" class=\"af-tabs\">\n        <button class=\"af-tab\" type=\"button\" role=\"tab\" aria-selected=\"{{allSel}}\" onClick=\"{{showAll}}\">الكل</button>\n        <button class=\"af-tab\" type=\"button\" role=\"tab\" aria-selected=\"{{unreadSel}}\" onClick=\"{{showUnread}}\">غير المقروءة <span class=\"af-num af-faint\">{{unreadCount}}</span></button>\n      </div>\n      <sc-if value=\"{{empty}}\" hint-placeholder-val=\"{{ false }}\">\n        <div class=\"af-panel\" style=\"align-items: center; text-align: center; padding: 48px\">\n          <div class=\"af-charslot\" style=\"width: 120px; height: 120px\">شخصية أفلامي</div>\n          <p class=\"af-muted\">قرأت كل شيء. سنخبرك هنا بكل ما يحتاجك.</p>\n        </div>\n      </sc-if>\n      <ul class=\"af-panel\" style=\"padding-block: 6px; gap: 0\">\n        <sc-for list=\"{{items}}\" as=\"n\" hint-placeholder-count=\"6\">\n          <li class=\"af-row\" style=\"align-items: flex-start; gap: 14px\">\n            <span style=\"position: relative; flex: none\">\n              <span class=\"af-avatar\" aria-hidden=\"true\">{{n.initial}}</span>\n              <span class=\"af-tabdot\" data-section=\"{{n.section}}\" aria-hidden=\"true\" style=\"position: absolute; bottom: -1px; inset-inline-start: -1px; width: 12px; height: 12px; box-shadow: 0 0 0 2px var(--surface)\"></span>\n            </span>\n            <div class=\"af-stack\" style=\"gap: 6px; flex: 1; min-width: 0\">\n              <p style=\"font-weight: {{n.weight}}\">{{n.text}}</p>\n              <span class=\"af-faint af-micro\">{{n.kind}} · {{n.when}}</span>\n              <sc-if value=\"{{n.isInvite}}\" hint-placeholder-val=\"{{ false }}\">\n                <sc-if value=\"{{invitePending}}\" hint-placeholder-val=\"{{ true }}\">\n                  <div class=\"af-line\" style=\"gap: 8px\"><button class=\"af-btn af-btn--primary af-btn--sm\" type=\"button\" onClick=\"{{acceptInvite}}\">قبول الدعوة</button><button class=\"af-btn af-btn--ghost af-btn--sm\" type=\"button\" onClick=\"{{declineInvite}}\">اعتذار</button></div>\n                </sc-if>\n                <sc-if value=\"{{inviteDone}}\" hint-placeholder-val=\"{{ false }}\"><span class=\"af-state\" role=\"status\">{{inviteResult}}</span></sc-if>\n              </sc-if>\n              <sc-if value=\"{{n.hasLink}}\" hint-placeholder-val=\"{{ false }}\"><a class=\"af-link\" href=\"{{n.href}}\" style=\"min-height: 0; align-self: flex-start\">{{n.linkLabel}}</a></sc-if>\n            </div>\n            <sc-if value=\"{{n.unread}}\" hint-placeholder-val=\"{{ false }}\"><span aria-label=\"غير مقروء\" role=\"img\" style=\"width: 9px; height: 9px; border-radius: 50%; background: var(--brand); margin-top: 10px; flex: none\"></span></sc-if>\n          </li>\n        </sc-for>\n      </ul>\n    </main>\n  </div>\n</div>", {"appearance": "ink"}, function (DCLogic) {
class Component extends DCLogic {
  constructor(props) { super(props); this.state = { look: null, tab: 'all', read: {}, invite: 'pending' }; }
  renderVals() {
    var self = this, s = this.state;
    var appearance = s.look || this.props.appearance || 'ink';
    var N = [
      { id: 'n1', initial: 'خ', section: 'projects', kind: 'دعوة', when: 'قبل ساعتين', text: 'خالد السبيعي يدعوك إلى فريق «قافلة الملح» بدور كاتب سيناريو.', invite: true, unread: true },
      { id: 'n2', initial: 'أ', section: 'casting', kind: 'طلب جديد', when: 'قبل 3 ساعات', text: 'أسماء الغامدي تقدمت لإعلان «تمثيل: دور أم مريم» في «ظل النخلة».', unread: true, href: 'Applications.dc.html', link: 'مراجعة الطلب' },
      { id: 'n3', initial: 'ي', section: 'projects', kind: 'إعلان للفريق', when: 'قبل يومين', text: 'يوسف العمري: «قراءة السيناريو مع الممثلين» الخميس الساعة 4 عصرًا.', unread: true, href: 'Overview.dc.html', link: 'فتح المشروع' },
      { id: 'n4', initial: 'ف', section: 'casting', kind: 'نتيجة طلب', when: 'قبل 3 أيام', text: 'قُبل طلبك في «آخر حافلة إلى أبها» بدور كاتب سيناريو. أصبحت عضوًا في الفريق.', href: 'Projects.dc.html', link: 'إلى مشاريعي' },
      { id: 'n5', initial: 'خ', section: 'tasks', kind: 'مهمة جديدة', when: 'قبل 4 أيام', text: 'خالد السبيعي أسند إليك مهمة «مراجعة قائمة اللقطات مع مدير التصوير»، موعدها 26 نوفمبر.', href: 'Tasks.dc.html', link: 'فتح المهمة' },
      { id: 'n6', initial: 'م', section: 'casting', kind: 'نتيجة طلب', when: 'قبل أسبوع', text: 'اعتذر فريق «مقهى الساعة الثالثة» عن طلبك لدور «زبون الصباح». نتمنى لك حظًا أوفر.' }
    ];
    function isUnread(n) { return n.unread && !s.read[n.id]; }
    var list = N.filter(function (n) { return s.tab === 'all' || isUnread(n); });
    return {
      appearance: appearance,
      toggleLook: function () { self.setState({ look: appearance === 'ink' ? 'paper' : 'ink' }); },
      allSel: s.tab === 'all' ? 'true' : 'false', unreadSel: s.tab === 'unread' ? 'true' : 'false',
      showAll: function () { self.setState({ tab: 'all' }); },
      showUnread: function () { self.setState({ tab: 'unread' }); },
      unreadCount: N.filter(isUnread).length,
      readAll: function () { var r = {}; N.forEach(function (n) { r[n.id] = true; }); self.setState({ read: r }); },
      empty: list.length === 0,
      items: list.map(function (n) {
        return { initial: n.initial, section: n.section, kind: n.kind, when: n.when, text: n.text, isInvite: !!n.invite, unread: isUnread(n), weight: isUnread(n) ? '500' : '400', hasLink: !!n.href, href: n.href || '#', linkLabel: n.link || '' };
      }),
      invitePending: s.invite === 'pending',
      inviteDone: s.invite !== 'pending',
      inviteResult: s.invite === 'joined' ? 'انضممت إلى «قافلة الملح»' : 'اعتذرت عن الدعوة',
      acceptInvite: function () { var r = Object.assign({}, s.read, { n1: true }); self.setState({ invite: 'joined', read: r }); },
      declineInvite: function () { var r = Object.assign({}, s.read, { n1: true }); self.setState({ invite: 'declined', read: r }); }
    };
  }
}
return Component;
}, "أفلامي: الإشعارات");

AF.define("Overview", "<div class=\"af af-page\" dir=\"rtl\" lang=\"ar\" data-appearance=\"{{appearance}}\" data-section=\"projects\" style=\"font-family: var(--font); color: var(--text); background: var(--canvas)\">\n  <div class=\"af-atmosphere\" aria-hidden=\"true\"></div>\n  <dc-import name=\"TopBar\" appearance=\"{{appearance}}\" section=\"projects\" toggle=\"{{toggleLook}}\" hint-size=\"100%,66px\"></dc-import>\n  <div class=\"af-body\">\n    <dc-import name=\"SideNav\" appearance=\"{{appearance}}\" section=\"projects\" active=\"projects\" hint-size=\"248px,640px\"></dc-import>\n    <main class=\"af-main\">\n      <dc-import name=\"ProjectHead\" appearance=\"{{appearance}}\" tab=\"overview\" hint-size=\"100%,180px\"></dc-import>\n      <div class=\"af-cols\">\n        <div class=\"af-col-main\">\n          <section class=\"af-panel\" aria-labelledby=\"h-idea\">\n            <div class=\"af-spread\"><h2 class=\"af-h2\" id=\"h-idea\">الفكرة</h2><button class=\"af-link\" type=\"button\">تعديل</button></div>\n            <p class=\"af-muted\" style=\"line-height: var(--lh-prose)\">تعود مريم إلى قريتها في الأحساء لتبيع بيت العائلة، لكن ظل النخلة التي زرعها والدها يقودها كل عصر إلى باب غرفته المغلقة.</p>\n            <p class=\"af-faint af-small\">دراما · العربية · فيلم قصير</p>\n          </section>\n\n          <section class=\"af-ai\" aria-labelledby=\"h-ai\">\n            <div class=\"af-spread\">\n              <div class=\"af-line\" style=\"gap: 8px\"><svg class=\"af-ic\" viewBox=\"0 0 24 24\" aria-hidden=\"true\" style=\"color: var(--accent-text)\"><path d=\"M12 3l1.8 4.7L18.5 9.5l-4.7 1.8L12 16l-1.8-4.7L5.5 9.5l4.7-1.8zM19 15l.8 2.2L22 18l-2.2.8L19 21l-.8-2.2L16 18l2.2-.8z\"></path></svg><h2 class=\"af-h2\" id=\"h-ai\">مسودات من السيناريو</h2></div>\n              <span class=\"af-faint af-micro\">بالذكاء الاصطناعي · بموافقة المالك</span>\n            </div>\n            <p class=\"af-muted af-small\">قرأ النموذج السيناريو واقترح ما يلي. لا يُنشأ شيء قبل أن تعتمده، وكل قرار يُسجَّل في سجل النشاط.</p>\n            <div class=\"af-list\">\n              <sc-for list=\"{{drafts}}\" as=\"d\" hint-placeholder-count=\"3\">\n                <div class=\"af-row\" style=\"align-items: flex-start\">\n                  <span class=\"af-tabdot\" data-section=\"{{d.section}}\" aria-hidden=\"true\" style=\"margin-top: 9px\"></span>\n                  <div class=\"af-stack\" style=\"gap: 4px; flex: 1; min-width: 0\">\n                    <span class=\"af-faint af-micro\">{{d.kind}}</span>\n                    <span style=\"font-weight: 500\">{{d.title}}</span>\n                    <span class=\"af-muted af-small\">{{d.text}}</span>\n                  </div>\n                  <sc-if value=\"{{d.open}}\" hint-placeholder-val=\"{{ true }}\">\n                    <div class=\"af-line\" style=\"gap: 6px; flex: none\">\n                      <button class=\"af-btn af-btn--primary af-btn--sm\" type=\"button\" onClick=\"{{d.approve}}\">اعتماد</button>\n                      <button class=\"af-btn af-btn--sm\" type=\"button\">تعديل</button>\n                      <button class=\"af-btn af-btn--ghost af-btn--sm\" type=\"button\" onClick=\"{{d.reject}}\">رفض</button>\n                    </div>\n                  </sc-if>\n                  <sc-if value=\"{{d.decided}}\" hint-placeholder-val=\"{{ false }}\"><span class=\"af-state\" role=\"status\">{{d.result}}</span></sc-if>\n                </div>\n              </sc-for>\n            </div>\n          </section>\n\n          <section class=\"af-panel\" aria-labelledby=\"h-script\">\n            <div class=\"af-spread\"><h2 class=\"af-h2\" id=\"h-script\">السيناريو</h2><span class=\"af-faint af-micro\">لأعضاء الفريق فقط</span></div>\n            <div class=\"af-file\">\n              <span class=\"af-filetag\">PDF</span>\n              <span class=\"af-stack\" style=\"gap: 2px; flex: 1; min-width: 0\"><span style=\"font-weight: 500\" dir=\"auto\">ظل_النخلة_المسودة_الثالثة.pdf</span><span class=\"af-faint af-micro\"><span class=\"af-num\">2.4</span> ميغابايت · رفعه يوسف العمري في <span class=\"af-num\">20</span> نوفمبر</span></span>\n              <button class=\"af-btn af-btn--sm\" type=\"button\">فتح</button>\n              <button class=\"af-btn af-btn--primary af-btn--sm\" type=\"button\">رفع نسخة جديدة</button>\n            </div>\n            <p class=\"af-help\">النسخة الجديدة تحل محل القديمة. يرفعها المالك أو المدير أو كاتب السيناريو.</p>\n          </section>\n\n          <section class=\"af-panel\" aria-labelledby=\"h-ann\">\n            <div class=\"af-spread\"><h2 class=\"af-h2\" id=\"h-ann\">الإعلانات للفريق</h2><button class=\"af-btn af-btn--sm\" type=\"button\" onClick=\"{{toggleAnn}}\">إعلان جديد</button></div>\n            <sc-if value=\"{{annOpen}}\" hint-placeholder-val=\"{{ false }}\">\n              <form class=\"af-stack\" onSubmit=\"{{noSubmit}}\" style=\"padding: 16px; border-radius: var(--r-md); background: var(--surface-2)\">\n                <div class=\"af-field\"><label class=\"af-label\" for=\"at\">العنوان</label><input class=\"af-input\" id=\"at\" type=\"text\" placeholder=\"مثال: تغيير موعد التصوير\" style=\"background: var(--surface)\"></div>\n                <div class=\"af-field\"><label class=\"af-label\" for=\"ab\">النص</label><textarea class=\"af-textarea\" id=\"ab\" style=\"min-height: 88px; background: var(--surface)\"></textarea></div>\n                <div class=\"af-line\"><button class=\"af-btn af-btn--primary af-btn--sm\" type=\"submit\">إرسال للفريق</button><span class=\"af-help\">يصل إشعار لكل أعضاء الفريق.</span></div>\n              </form>\n            </sc-if>\n            <div class=\"af-list\">\n              <article class=\"af-row\" style=\"flex-direction: column; align-items: stretch; gap: 4px\">\n                <h3 class=\"af-h3\">قراءة السيناريو مع الممثلين</h3>\n                <p class=\"af-muted af-small\">نلتقي الخميس الساعة 4 عصرًا في نادي السينما بالجامعة. أحضروا النسخة الثالثة.</p>\n                <p class=\"af-faint af-micro\">يوسف العمري · قبل يومين</p>\n              </article>\n              <article class=\"af-row\" style=\"flex-direction: column; align-items: stretch; gap: 4px\">\n                <h3 class=\"af-h3\">موقع التصوير</h3>\n                <p class=\"af-muted af-small\">اتفقنا على بيت الطين في المطيرفي، والتصوير أول أسبوعين من يناير.</p>\n                <p class=\"af-faint af-micro\">سارة الحربي · قبل 5 أيام</p>\n              </article>\n            </div>\n          </section>\n        </div>\n\n        <aside class=\"af-col-side\">\n          <section class=\"af-panel\" aria-labelledby=\"h-ready\" data-section=\"film\">\n            <div class=\"af-spread\"><h2 class=\"af-h2\" id=\"h-ready\">قبل النشر</h2><span class=\"af-num af-faint af-small\">2 / 4</span></div>\n            <span class=\"af-progress\"><span style=\"width: 50%\"></span></span>\n            <ul class=\"af-stack\" style=\"gap: 10px\">\n              <li class=\"af-line\" style=\"flex-wrap: nowrap\"><svg class=\"af-ic af-ic--sm\" viewBox=\"0 0 24 24\" aria-hidden=\"true\"><circle cx=\"12\" cy=\"12\" r=\"9\" fill=\"currentColor\"></circle><path d=\"m8 12 3 3 5-6\" style=\"stroke: var(--surface); stroke-width: 2.4\"></path></svg><span>الفريق مكتمل: <span class=\"af-num\">12</span> عضوًا</span></li>\n              <li class=\"af-line\" style=\"flex-wrap: nowrap\"><svg class=\"af-ic af-ic--sm\" viewBox=\"0 0 24 24\" aria-hidden=\"true\"><circle cx=\"12\" cy=\"12\" r=\"9\" fill=\"currentColor\"></circle><path d=\"m8 12 3 3 5-6\" style=\"stroke: var(--surface); stroke-width: 2.4\"></path></svg><span>رابط يوتيوب مضاف ويعمل</span></li>\n              <li class=\"af-line af-muted\" style=\"flex-wrap: nowrap\"><svg class=\"af-ic af-ic--sm\" viewBox=\"0 0 24 24\" aria-hidden=\"true\"><circle cx=\"12\" cy=\"12\" r=\"8\"></circle></svg><span>الكريدت: <span class=\"af-num\">9</span> من <span class=\"af-num\">13</span> معتمدة</span></li>\n              <li class=\"af-line af-muted\" style=\"flex-wrap: nowrap\"><svg class=\"af-ic af-ic--sm\" viewBox=\"0 0 24 24\" aria-hidden=\"true\"><circle cx=\"12\" cy=\"12\" r=\"8\"></circle></svg><span>ملخص الفيلم والتفاصيل</span></li>\n            </ul>\n            <a class=\"af-btn af-btn--primary\" href=\"FilmSettings.dc.html\">إكمال صفحة الفيلم</a>\n          </section>\n\n          <section class=\"af-panel\" aria-label=\"بالأرقام\" style=\"padding: 18px\">\n            <div style=\"display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 10px\">\n              <a href=\"Applications.dc.html\" data-section=\"casting\" class=\"af-stack\" style=\"gap: 2px; padding: 12px; border-radius: var(--r-md); background: var(--surface-2)\"><span class=\"af-num\" style=\"font-size: var(--t-h3); color: var(--accent-text)\">8</span><span class=\"af-faint af-micro\">طلبات تنتظر قرارك</span></a>\n              <a href=\"Applications.dc.html\" data-section=\"casting\" class=\"af-stack\" style=\"gap: 2px; padding: 12px; border-radius: var(--r-md); background: var(--surface-2)\"><span class=\"af-num\" style=\"font-size: var(--t-h3); color: var(--accent-text)\">2</span><span class=\"af-faint af-micro\">إعلانا كاستنق مفتوحان</span></a>\n              <a href=\"Tasks.dc.html\" data-section=\"tasks\" class=\"af-stack\" style=\"gap: 2px; padding: 12px; border-radius: var(--r-md); background: var(--surface-2)\"><span class=\"af-num\" style=\"font-size: var(--t-h3); color: var(--accent-text)\">1</span><span class=\"af-faint af-micro\">مهمة متأخرة</span></a>\n            </div>\n          </section>\n\n          <section class=\"af-panel\" aria-labelledby=\"h-act\">\n            <div class=\"af-spread\"><h2 class=\"af-h2\" id=\"h-act\">آخر النشاط</h2><a class=\"af-link\" href=\"Activity.dc.html\">السجل كاملًا</a></div>\n            <ul class=\"af-list\">\n              <li class=\"af-row\" style=\"padding-block: 10px\"><span class=\"af-avatar\" aria-hidden=\"true\" style=\"width: 30px; height: 30px\">س</span><span class=\"af-small\" style=\"flex: 1\">سارة الحربي قبلت <strong style=\"font-weight: 500\">هند الأحمدي</strong> بدور مريم</span><span class=\"af-faint af-micro\">اليوم</span></li>\n              <li class=\"af-row\" style=\"padding-block: 10px\"><span class=\"af-avatar\" aria-hidden=\"true\" style=\"width: 30px; height: 30px\">س</span><span class=\"af-small\" style=\"flex: 1\">سارة الحربي جعلت <strong style=\"font-weight: 500\">يوسف العمري</strong> مديرًا</span><span class=\"af-faint af-micro\">أمس</span></li>\n              <li class=\"af-row\" style=\"padding-block: 10px\"><span class=\"af-avatar\" aria-hidden=\"true\" style=\"width: 30px; height: 30px\">ي</span><span class=\"af-small\" style=\"flex: 1\">يوسف العمري رفع نسخة جديدة من السيناريو</span><span class=\"af-faint af-micro\"><span class=\"af-num\">20</span> نوفمبر</span></li>\n            </ul>\n          </section>\n        </aside>\n      </div>\n    </main>\n  </div>\n</div>", {"appearance": "ink"}, function (DCLogic) {
class Component extends DCLogic {
  constructor(props) {
    super(props);
    this.state = { look: null, ann: false, dec: {} };
  }
  renderVals() {
    var self = this, s = this.state;
    var appearance = s.look || this.props.appearance || 'ink';
    var D = [
      { id: 'a', section: 'casting', kind: 'إعلان كاستنق مقترح', title: 'ممثلة بدور «أم مريم»، في الخمسينات', text: 'تظهر في مشاهد البيت الثلاثة الأولى. الموعد النهائي المقترح بعد أسبوعين.' },
      { id: 'b', section: 'tasks', kind: 'مهمة مقترحة', title: 'تجهيز إكسسوارات غرفة الأب', text: 'الساعة القديمة والمذياع وصندوق الرسائل، كما وردت في المشهد 7. لمصمم الإنتاج.' },
      { id: 'c', section: 'film', kind: 'وصف مقترح لصفحة الفيلم', title: 'ملخص في ثلاثة أسطر', text: 'امرأة تعود لتبيع بيت أبيها، فيقودها ظل نخلة إلى باب لم يُفتح منذ رحيله.' }
    ];
    return {
      appearance: appearance,
      toggleLook: function () { self.setState({ look: appearance === 'ink' ? 'paper' : 'ink' }); },
      annOpen: s.ann,
      toggleAnn: function () { self.setState({ ann: !s.ann }); },
      noSubmit: function (e) { e.preventDefault(); self.setState({ ann: false }); },
      drafts: D.map(function (d) {
        var r = s.dec[d.id];
        function set(v) { var n = Object.assign({}, s.dec); n[d.id] = v; self.setState({ dec: n }); }
        return Object.assign({}, d, {
          open: !r, decided: !!r, result: r === 'ok' ? 'اعتُمد وأُضيف' : 'رُفض',
          approve: function () { set('ok'); }, reject: function () { set('no'); }
        });
      })
    };
  }
}
return Component;
}, "أفلامي: ظل النخلة، نظرة عامة");

AF.define("Profile", "<div class=\"af af-page\" dir=\"rtl\" lang=\"ar\" data-appearance=\"{{appearance}}\" data-section=\"profile\" style=\"font-family: var(--font); color: var(--text); background: var(--canvas)\">\n  <div class=\"af-atmosphere\" aria-hidden=\"true\"></div>\n  <dc-import name=\"TopBar\" appearance=\"{{appearance}}\" section=\"profile\" toggle=\"{{toggleLook}}\" hint-size=\"100%,66px\"></dc-import>\n  <div class=\"af-body\">\n    <dc-import name=\"SideNav\" appearance=\"{{appearance}}\" section=\"profile\" active=\"none\" hint-size=\"248px,640px\"></dc-import>\n    <main class=\"af-main\">\n      <section class=\"af-panel\" aria-labelledby=\"h-name\" style=\"position: relative; padding: 32px; gap: 18px; overflow: hidden\">\n        <div class=\"af-charslot\" style=\"position: absolute; top: 24px; inset-inline-end: 28px; width: 132px; height: 132px\">شخصية الملف الشخصي</div>\n        <div class=\"af-line\" style=\"gap: 20px; flex-wrap: nowrap; align-items: center; max-width: 760px\">\n          <span class=\"af-avatar\" aria-hidden=\"true\" style=\"width: 88px; height: 88px; font-size: 2rem; box-shadow: 0 0 0 3px var(--canvas), 0 0 0 5px var(--accent-mark)\">س</span>\n          <div class=\"af-stack\" style=\"gap: 8px\">\n            <p class=\"af-eyebrow\">صانعة أفلام · الأحساء</p>\n            <h1 class=\"af-title\" id=\"h-name\">سارة الحربي</h1>\n            <div class=\"af-line\" style=\"gap: 6px\"><span class=\"af-tag\">مخرج</span><span class=\"af-tag\">كاتب سيناريو</span></div>\n          </div>\n        </div>\n        <p class=\"af-muted\" style=\"max-width: 62ch; line-height: var(--lh-prose)\">أصنع أفلامًا قصيرة عن البيوت والذاكرة، وأحب العمل مع ممثلين يقفون أمام الكاميرا لأول مرة.</p>\n        <div class=\"af-spread\">\n          <div class=\"af-line af-small\" style=\"gap: 20px\">\n            <span><span class=\"af-num\" style=\"font-size: var(--t-title)\">4</span> <span class=\"af-faint\">أعمال منشورة</span></span>\n            <span><span class=\"af-num\" style=\"font-size: var(--t-title); color: var(--accent-text)\">★ 4.4</span> <span class=\"af-faint\">متوسط التقييم</span></span>\n            <span><span class=\"af-num\" style=\"font-size: var(--t-title)\">7</span> <span class=\"af-faint\">كريدت</span></span>\n          </div>\n          <div class=\"af-line\">\n            <a class=\"af-btn af-btn--primary\" href=\"Team.dc.html\">دعوة إلى مشروع</a>\n            <button class=\"af-btn af-btn--ghost\" type=\"button\">مشاركة الملف</button>\n          </div>\n        </div>\n      </section>\n\n      <div role=\"tablist\" aria-label=\"محتوى الملف\" class=\"af-tabs\">\n        <button class=\"af-tab\" type=\"button\" role=\"tab\" aria-selected=\"{{worksSel}}\" onClick=\"{{showWorks}}\">الأعمال</button>\n        <button class=\"af-tab\" type=\"button\" role=\"tab\" aria-selected=\"{{creditsSel}}\" onClick=\"{{showCredits}}\">الكريدت</button>\n      </div>\n\n      <sc-if value=\"{{isWorks}}\" hint-placeholder-val=\"{{ true }}\">\n        <div class=\"af-grid\" role=\"tabpanel\">\n          <sc-for list=\"{{works}}\" as=\"w\" hint-placeholder-count=\"4\">\n            <a class=\"af-card\" href=\"Film.dc.html\">\n              <div class=\"af-thumb\"><img src=\"{{w.img}}\" alt=\"\"><span class=\"af-stamp\" style=\"bottom: 10px; inset-inline-end: 10px\">{{w.stamp}}</span></div>\n              <div class=\"af-stack\" style=\"gap: 2px\">\n                <h2 style=\"font-size: var(--t-body); font-weight: 500\">{{w.title}}</h2>\n                <span class=\"af-muted af-small\">{{w.role}}</span>\n                <span class=\"af-faint af-small\"><span class=\"af-num\">{{w.year}}</span> · ★ <span class=\"af-num\">{{w.rating}}</span></span>\n              </div>\n            </a>\n          </sc-for>\n        </div>\n      </sc-if>\n\n      <sc-if value=\"{{isCredits}}\" hint-placeholder-val=\"{{ false }}\">\n        <div class=\"af-cols\" role=\"tabpanel\">\n          <sc-for list=\"{{credits}}\" as=\"g\" hint-placeholder-count=\"2\">\n            <section class=\"af-panel\" style=\"flex: 1 1 360px; gap: 4px\">\n              <h2 class=\"af-h3\">{{g.role}}</h2>\n              <ul class=\"af-list\">\n                <sc-for list=\"{{g.films}}\" as=\"f\" hint-placeholder-count=\"3\">\n                  <li class=\"af-row\" style=\"padding-block: 10px\"><a href=\"Film.dc.html\" style=\"flex: 1; font-weight: 500\">{{f.title}}</a><span class=\"af-faint af-small\">{{f.note}}</span><span class=\"af-num af-faint af-small\">{{f.year}}</span></li>\n                </sc-for>\n              </ul>\n            </section>\n          </sc-for>\n        </div>\n      </sc-if>\n    </main>\n  </div>\n</div>", {"appearance": "ink"}, function (DCLogic) {
class Component extends DCLogic {
  constructor(props) { super(props); this.state = { look: null, tab: 'works' }; }
  renderVals() {
    var self = this, s = this.state;
    var appearance = s.look || this.props.appearance || 'ink';
    var B = '/_blob/';
    return {
      appearance: appearance,
      toggleLook: function () { self.setState({ look: appearance === 'ink' ? 'paper' : 'ink' }); },
      isWorks: s.tab === 'works', isCredits: s.tab === 'credits',
      worksSel: s.tab === 'works' ? 'true' : 'false', creditsSel: s.tab === 'credits' ? 'true' : 'false',
      showWorks: function () { self.setState({ tab: 'works' }); },
      showCredits: function () { self.setState({ tab: 'credits' }); },
      works: [
        { title: 'ظل النخلة', role: 'إخراج وسيناريو', year: 2026, rating: '4.6', stamp: '14 د', img: B + '2f999812587fe1601654b810f383bf70' },
        { title: 'بيت جدتي', role: 'إخراج · مسلسل', year: 2026, rating: '4.5', stamp: '4 حلقات', img: B + 'e3f628972feae717088a4e09350b8910' },
        { title: 'مدار', role: 'إخراج', year: 2026, rating: '4.4', stamp: '16 د', img: B + 'fee6cb8f8709bf3add0ec847eb4460fa' },
        { title: 'رسالة لم تُرسل', role: 'إخراج وسيناريو', year: 2025, rating: '4.3', stamp: '12 د', img: B + '0dcfac8edcbda58d26f25da1f0d1a27a' }
      ],
      credits: [
        { role: 'إخراج', films: [{ title: 'ظل النخلة', note: '', year: 2026 }, { title: 'بيت جدتي', note: 'مسلسل', year: 2026 }, { title: 'مدار', note: '', year: 2026 }, { title: 'رسالة لم تُرسل', note: '', year: 2025 }] },
        { role: 'سيناريو', films: [{ title: 'ظل النخلة', note: 'مع يوسف العمري', year: 2026 }, { title: 'رسالة لم تُرسل', note: '', year: 2025 }, { title: 'آخر حافلة إلى أبها', note: 'في فريق فيصل العتيبي', year: 2025 }] }
      ]
    };
  }
}
return Component;
}, "أفلامي: سارة الحربي");

AF.define("ProjectHead", "<div class=\"af\" dir=\"rtl\" lang=\"ar\" data-appearance=\"{{appearance}}\" data-section=\"{{section}}\" style=\"background: transparent; font-family: var(--font); color: var(--text); display: flex; flex-direction: column; gap: 14px\">\n  <nav aria-label=\"مسار الصفحة\" class=\"af-faint af-small\"><a href=\"Projects.dc.html\">مشاريعي</a> <span aria-hidden=\"true\">/</span> <span>ظل النخلة</span></nav>\n  <div class=\"af-spread\" style=\"align-items: flex-end\">\n    <div class=\"af-stack\" style=\"gap: 8px\">\n      <div class=\"af-line\">\n        <h1 class=\"af-title\">ظل النخلة</h1>\n        <span class=\"af-state\"><svg viewBox=\"0 0 24 24\" aria-hidden=\"true\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-dasharray=\"3 3\"><circle cx=\"12\" cy=\"12\" r=\"8\"></circle></svg>مسودة</span>\n        <span class=\"af-state\">فيلم قصير · دراما</span>\n      </div>\n      <p class=\"af-muted af-small\">صلاحيتك: <strong style=\"font-weight: 500; color: var(--text)\">مالك</strong> · <span class=\"af-num\">12</span> عضوًا · أُنشئ في <span class=\"af-num\">3</span> نوفمبر</p>\n    </div>\n    <div class=\"af-line\">\n      <a class=\"af-btn af-btn--ghost af-btn--sm\" href=\"FilmSettings.dc.html\">\n        <svg class=\"af-ic af-ic--sm\" viewBox=\"0 0 24 24\" aria-hidden=\"true\"><path d=\"M3 12s3.5-6 9-6 9 6 9 6-3.5 6-9 6-9-6-9-6z\"></path><circle cx=\"12\" cy=\"12\" r=\"2.5\"></circle></svg>معاينة صفحة الفيلم\n      </a>\n      <button class=\"af-btn af-btn--ghost af-btn--sm\" type=\"button\">تعديل التفاصيل</button>\n    </div>\n  </div>\n  <nav aria-label=\"أقسام المشروع\" class=\"af-tabs\">\n    <sc-for list=\"{{tabs}}\" as=\"t\" hint-placeholder-count=\"7\">\n      <a class=\"af-tab\" href=\"{{t.href}}\" aria-current=\"{{t.cur}}\"><span class=\"af-tabdot\" data-section=\"{{t.section}}\" aria-hidden=\"true\"></span>{{t.label}}</a>\n    </sc-for>\n  </nav>\n</div>", {"appearance": "ink", "tab": "overview"}, function (DCLogic) {
class Component extends DCLogic {
  renderVals() {
    var tab = this.props.tab || 'overview';
    var TABS = [
      ['overview', 'نظرة عامة', 'Overview.dc.html', 'projects'],
      ['team', 'الفريق', 'Team.dc.html', 'projects'],
      ['casting', 'الكاستنق', 'Applications.dc.html', 'casting'],
      ['tasks', 'المهام', 'Tasks.dc.html', 'tasks'],
      ['credits', 'الكريدت', 'Credits.dc.html', 'film'],
      ['film', 'صفحة الفيلم', 'FilmSettings.dc.html', 'film'],
      ['activity', 'سجل النشاط', 'Activity.dc.html', 'film']
    ];
    var section = 'projects';
    var tabs = TABS.map(function (t) {
      if (t[0] === tab) { section = t[3]; }
      return { label: t[1], href: t[2], section: t[3], cur: t[0] === tab ? 'page' : 'false' };
    });
    return { appearance: this.props.appearance || 'ink', section: section, tabs: tabs };
  }
}
return Component;
}, "أفلامي: رأس المشروع");

AF.define("Projects", "<div class=\"af af-page\" dir=\"rtl\" lang=\"ar\" data-appearance=\"{{appearance}}\" data-section=\"projects\" style=\"font-family: var(--font); color: var(--text); background: var(--canvas)\">\n  <div class=\"af-atmosphere\" aria-hidden=\"true\"></div>\n  <dc-import name=\"TopBar\" appearance=\"{{appearance}}\" section=\"projects\" toggle=\"{{toggleLook}}\" hint-size=\"100%,66px\"></dc-import>\n  <div class=\"af-body\">\n    <dc-import name=\"SideNav\" appearance=\"{{appearance}}\" section=\"projects\" active=\"projects\" hint-size=\"248px,640px\"></dc-import>\n    <main class=\"af-main\">\n      <div class=\"af-spread\" style=\"align-items: flex-end\">\n        <div class=\"af-stack\" style=\"gap: 6px\">\n          <p class=\"af-eyebrow\">لصنّاع الأفلام</p>\n          <h1 class=\"af-title\">مشاريعي</h1>\n          <p class=\"af-muted af-small\">المشاريع التي تملكها أو أنت عضو في فريقها.</p>\n        </div>\n        <a class=\"af-btn af-btn--primary\" href=\"NewProject.dc.html\">\n          <svg class=\"af-ic\" viewBox=\"0 0 24 24\" aria-hidden=\"true\"><path d=\"M12 5v14M5 12h14\"></path></svg>مشروع جديد\n        </a>\n      </div>\n\n      <sc-if value=\"{{showInvite}}\" hint-placeholder-val=\"{{ true }}\">\n        <section class=\"af-banner\" aria-label=\"دعوة بانتظار ردك\">\n          <span class=\"af-avatar\" aria-hidden=\"true\">خ</span>\n          <p style=\"flex: 1 1 360px\">\n            <strong style=\"font-weight: 600\">دعوة بانتظار ردك:</strong>\n            خالد السبيعي يدعوك إلى فريق «قافلة الملح» بدور <strong style=\"font-weight: 500\">كاتب سيناريو</strong>.\n            <span class=\"af-faint af-small\">قبل يومين</span>\n          </p>\n          <sc-if value=\"{{pending}}\" hint-placeholder-val=\"{{ true }}\">\n            <div class=\"af-line\">\n              <button class=\"af-btn af-btn--primary af-btn--sm\" type=\"button\" onClick=\"{{accept}}\">قبول الدعوة</button>\n              <button class=\"af-btn af-btn--ghost af-btn--sm\" type=\"button\" onClick=\"{{decline}}\">اعتذار</button>\n            </div>\n          </sc-if>\n          <sc-if value=\"{{joined}}\" hint-placeholder-val=\"{{ false }}\">\n            <span class=\"af-state af-state--on\" role=\"status\"><svg viewBox=\"0 0 24 24\" aria-hidden=\"true\"><circle cx=\"12\" cy=\"12\" r=\"9\" fill=\"currentColor\"></circle><path d=\"m8 12 3 3 5-6\" style=\"fill: none; stroke: var(--surface); stroke-width: 2.4\" stroke-linecap=\"round\" stroke-linejoin=\"round\"></path></svg>انضممت إلى الفريق</span>\n          </sc-if>\n        </section>\n      </sc-if>\n\n      <div role=\"group\" aria-label=\"تصفية المشاريع\" class=\"af-line\">\n        <sc-for list=\"{{filters}}\" as=\"c\" hint-placeholder-count=\"4\">\n          <button class=\"af-chip\" type=\"button\" aria-pressed=\"{{c.pressed}}\" onClick=\"{{c.pick}}\">{{c.label}} <span class=\"af-num af-faint\">{{c.n}}</span></button>\n        </sc-for>\n      </div>\n\n      <div style=\"display: grid; grid-template-columns: repeat(auto-fill, minmax(300px, 1fr)); gap: 20px\">\n        <sc-for list=\"{{projects}}\" as=\"p\" hint-placeholder-count=\"5\">\n          <a href=\"{{p.href}}\" class=\"af-panel\" style=\"padding: 0; gap: 0; overflow: hidden; transition: border-color var(--fast) var(--ease)\">\n            <div class=\"af-thumb\" style=\"border-radius: 0\">\n              <sc-if value=\"{{p.hasImg}}\" hint-placeholder-val=\"{{ false }}\"><img src=\"{{p.img}}\" alt=\"\"></sc-if>\n              <sc-if value=\"{{p.noImg}}\" hint-placeholder-val=\"{{ true }}\">\n                <div style=\"position: absolute; inset: 0; display: grid; place-items: center; background: var(--accent-tint)\">\n                  <span class=\"af-stack\" style=\"align-items: center; gap: 6px; color: var(--accent-text)\">\n                    <svg class=\"af-ic\" viewBox=\"0 0 24 24\" aria-hidden=\"true\" style=\"width: 32px; height: 32px; stroke-width: 1.5\"><rect x=\"3\" y=\"4\" width=\"18\" height=\"16\" rx=\"2\"></rect><path d=\"M7 4v16M17 4v16M3 9h4M3 15h4M17 9h4M17 15h4\"></path></svg>\n                    <span class=\"af-small\">بلا فيديو بعد</span>\n                  </span>\n                </div>\n              </sc-if>\n              <span class=\"af-stamp\" style=\"top: 10px; inset-inline-start: 10px\">{{p.kind}}</span>\n            </div>\n            <div style=\"padding: 18px 20px 20px; display: flex; flex-direction: column; gap: 10px\">\n              <div class=\"af-spread\"><h2 class=\"af-h2\">{{p.title}}</h2><span class=\"af-state\">{{p.status}}</span></div>\n              <p class=\"af-muted af-small\">صلاحيتك: <strong style=\"font-weight: 500; color: var(--text)\">{{p.level}}</strong> · دورك: {{p.roles}}</p>\n              <p class=\"af-faint af-small\">{{p.meta}}</p>\n              <sc-if value=\"{{p.isDraft}}\" hint-placeholder-val=\"{{ false }}\">\n                <div class=\"af-stack\" style=\"gap: 6px\">\n                  <span class=\"af-faint af-micro\">المهام المنجزة <span class=\"af-num\">{{p.done}}</span> من <span class=\"af-num\">{{p.total}}</span></span>\n                  <span class=\"af-progress\"><span style=\"width: {{p.pct}}\"></span></span>\n                </div>\n              </sc-if>\n            </div>\n          </a>\n        </sc-for>\n        <a href=\"NewProject.dc.html\" style=\"display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 10px; min-height: 300px; border-radius: var(--r-lg); border: 1.5px dashed var(--accent-line); color: var(--accent-text)\">\n          <svg class=\"af-ic\" viewBox=\"0 0 24 24\" aria-hidden=\"true\" style=\"width: 28px; height: 28px\"><path d=\"M12 5v14M5 12h14\"></path></svg>\n          <span style=\"font-weight: 500\">ابدأ مشروعًا جديدًا</span>\n          <span class=\"af-faint af-small\">عنوان وفكرة، والسيناريو متى ما جهز</span>\n        </a>\n      </div>\n    </main>\n  </div>\n</div>", {"appearance": "ink"}, function (DCLogic) {
class Component extends DCLogic {
  constructor(props) {
    super(props);
    this.state = { filter: 'all', invite: 'pending', look: null };
  }
  renderVals() {
    var self = this, s = this.state;
    var B = '/_blob/';
    var P = [
      { title: 'ظل النخلة', kind: 'فيلم قصير', status: 'مسودة', level: 'مالك', roles: 'مخرج · كاتب سيناريو', meta: '12 عضوًا · إعلانا كاستنق مفتوحان', done: 7, total: 12, mine: true, href: 'Overview.dc.html' },
      { title: 'بيت جدتي', kind: 'مسلسل', status: 'منشور', level: 'مالك', roles: 'مخرج', meta: '4 حلقات · ★ 4.5 من 28 تقييمًا', img: B + 'e3f628972feae717088a4e09350b8910', mine: true, href: 'Film.dc.html' },
      { title: 'رسالة لم تُرسل', kind: 'فيلم قصير', status: 'منشور', level: 'مالك', roles: 'مخرج · كاتب سيناريو', meta: '7 أعضاء · ★ 4.3 من 14 تقييمًا', img: B + '0dcfac8edcbda58d26f25da1f0d1a27a', mine: true, href: 'Film.dc.html' },
      { title: 'آخر حافلة إلى أبها', kind: 'فيلم قصير', status: 'منشور', level: 'مدير', roles: 'كاتب سيناريو', meta: 'مالكه فيصل العتيبي · ★ 4.2', img: B + 'ce79b60bb5a5faa2f6cafeafb44de162', mine: false, href: 'Film.dc.html' },
      { title: 'مدار', kind: 'فيلم قصير', status: 'منشور', level: 'مالك', roles: 'مخرج', meta: '9 أعضاء · ★ 4.4 من 19 تقييمًا', img: B + 'fee6cb8f8709bf3add0ec847eb4460fa', mine: true, href: 'Film.dc.html' }
    ];
    var F = [['all', 'الكل'], ['mine', 'أملكها'], ['member', 'عضو فيها'], ['draft', 'مسودات']];
    function keep(p, f) { return f === 'all' || (f === 'mine' && p.mine) || (f === 'member' && !p.mine) || (f === 'draft' && p.status === 'مسودة'); }
    var appearance = s.look || this.props.appearance || 'ink';
    return {
      appearance: appearance,
      toggleLook: function () { self.setState({ look: appearance === 'ink' ? 'paper' : 'ink' }); },
      showInvite: s.invite !== 'declined',
      pending: s.invite === 'pending',
      joined: s.invite === 'joined',
      accept: function () { self.setState({ invite: 'joined' }); },
      decline: function () { self.setState({ invite: 'declined' }); },
      filters: F.map(function (f) {
        return { label: f[1], n: P.filter(function (p) { return keep(p, f[0]); }).length, pressed: s.filter === f[0] ? 'true' : 'false', pick: function () { self.setState({ filter: f[0] }); } };
      }),
      projects: P.filter(function (p) { return keep(p, s.filter); }).map(function (p) {
        return Object.assign({}, p, { hasImg: !!p.img, noImg: !p.img, isDraft: p.status === 'مسودة', pct: p.total ? Math.round(p.done / p.total * 100) + '%' : '0%' });
      })
    };
  }
}
return Component;
}, "أفلامي: مشاريعي");

AF.define("Settings", "<div class=\"af af-page\" dir=\"rtl\" lang=\"ar\" data-appearance=\"{{appearance}}\" data-section=\"main\" style=\"font-family: var(--font); color: var(--text); background: var(--canvas)\">\n  <div class=\"af-atmosphere\" aria-hidden=\"true\"></div>\n  <dc-import name=\"TopBar\" appearance=\"{{appearance}}\" section=\"main\" toggle=\"{{toggleLook}}\" hint-size=\"100%,66px\"></dc-import>\n  <div class=\"af-body\">\n    <dc-import name=\"SideNav\" appearance=\"{{appearance}}\" section=\"main\" active=\"settings\" hint-size=\"248px,640px\"></dc-import>\n    <main class=\"af-main\" style=\"max-width: 900px\">\n      <div class=\"af-stack\" style=\"gap: 6px\"><p class=\"af-eyebrow\">أفلامي</p><h1 class=\"af-title\">الإعدادات</h1></div>\n\n      <section class=\"af-panel\" aria-labelledby=\"h-acc\">\n        <h2 class=\"af-h2\" id=\"h-acc\">الحساب</h2>\n        <div class=\"af-grid-2\">\n          <div class=\"af-field\"><label class=\"af-label\" for=\"nm\">الاسم</label><input class=\"af-input\" id=\"nm\" type=\"text\" value=\"سارة الحربي\"><span class=\"af-help\">يظهر في الفرق وفي الكريدت.</span></div>\n          <div class=\"af-field\"><span class=\"af-label\">البريد الإلكتروني</span><span class=\"af-input\" dir=\"ltr\" style=\"display: flex; align-items: center; color: var(--text-2)\">sara.h@example.com</span><span class=\"af-help\">لا يظهر لأي مستخدم آخر.</span></div>\n        </div>\n        <div class=\"af-spread\" style=\"padding: 14px 16px; border-radius: var(--r-md); background: var(--surface-2)\">\n          <span class=\"af-stack\" style=\"gap: 2px\"><span style=\"font-weight: 500\">نوع الحساب: صانع أفلام</span><span class=\"af-faint af-small\">تنشئ مشاريع، وتتقدم للإعلانات، وتقيّم الأفلام.</span></span>\n          <span class=\"af-state af-state--on\">مفعّل</span>\n        </div>\n        <div><button class=\"af-btn af-btn--primary af-btn--sm\" type=\"button\">حفظ</button></div>\n      </section>\n\n      <section class=\"af-panel\" aria-labelledby=\"h-pw\">\n        <h2 class=\"af-h2\" id=\"h-pw\">كلمة المرور</h2>\n        <p class=\"af-muted af-small\">نطلب كلمتك الحالية لأن الاسترجاع بالبريد غير متاح في النسخة الأولى.</p>\n        <div class=\"af-grid-2\">\n          <div class=\"af-field\"><label class=\"af-label\" for=\"p0\">الحالية</label><input class=\"af-input\" id=\"p0\" type=\"password\" autocomplete=\"current-password\"></div>\n          <div class=\"af-field\"><label class=\"af-label\" for=\"p1\">الجديدة</label><input class=\"af-input\" id=\"p1\" type=\"password\" autocomplete=\"new-password\"><span class=\"af-help\">8 أحرف على الأقل.</span></div>\n        </div>\n        <div><button class=\"af-btn af-btn--sm\" type=\"button\">تغيير كلمة المرور</button></div>\n      </section>\n\n      <section class=\"af-panel\" aria-labelledby=\"h-look\">\n        <h2 class=\"af-h2\" id=\"h-look\">اللغة والمظهر</h2>\n        <p class=\"af-muted af-small\">يُحفظان في حسابك، فتجد أفلامي كما اخترتها على أي جهاز. اللغة تغيّر الواجهة فقط؛ أسماء الأفلام والفرق تبقى كما كتبها أصحابها.</p>\n        <fieldset class=\"af-field\">\n          <legend class=\"af-label\" style=\"margin-bottom: 8px\">اللغة</legend>\n          <div class=\"af-grid-2\">\n            <sc-for list=\"{{langs}}\" as=\"o\" hint-placeholder-count=\"2\">\n              <label class=\"af-choice\" data-on=\"{{o.on}}\"><input type=\"radio\" name=\"lang\" checked=\"{{o.checked}}\" onChange=\"{{o.pick}}\"><span lang=\"{{o.code}}\" style=\"font-weight: 500\">{{o.label}}</span></label>\n            </sc-for>\n          </div>\n        </fieldset>\n        <fieldset class=\"af-field\">\n          <legend class=\"af-label\" style=\"margin-bottom: 8px\">المظهر</legend>\n          <div class=\"af-grid-2\">\n            <sc-for list=\"{{looks}}\" as=\"o\" hint-placeholder-count=\"2\">\n              <label class=\"af-choice\" data-on=\"{{o.on}}\"><input type=\"radio\" name=\"look\" checked=\"{{o.checked}}\" onChange=\"{{o.pick}}\"><span class=\"af-stack\" style=\"gap: 2px\"><span style=\"font-weight: 500\">{{o.label}}</span><span class=\"af-faint af-small\">{{o.desc}}</span></span></label>\n            </sc-for>\n          </div>\n        </fieldset>\n      </section>\n\n      <section class=\"af-panel\" aria-labelledby=\"h-ai\">\n        <h2 class=\"af-h2\" id=\"h-ai\">الذكاء الاصطناعي</h2>\n        <div class=\"af-spread\" style=\"flex-wrap: nowrap; align-items: flex-start\">\n          <span class=\"af-stack\" style=\"gap: 4px\"><span style=\"font-weight: 500\">مسودات من السيناريو</span><span class=\"af-muted af-small\">في مشاريعك، يقترح النموذج الأدوار وإعلانات الكاستنق والمهام ووصف الفيلم. لا يُعتمد شيء دون موافقتك، ولا يُرسل السيناريو إلا بإذن مالك المشروع.</span></span>\n          <button class=\"af-switch\" type=\"button\" role=\"switch\" aria-checked=\"{{aiStr}}\" aria-label=\"مسودات من السيناريو\" onClick=\"{{toggleAi}}\"></button>\n        </div>\n      </section>\n\n      <div class=\"af-spread\"><button class=\"af-btn af-btn--ghost\" type=\"button\">تسجيل الخروج</button><span class=\"af-faint af-micro\"><a href=\"#terms\">شروط الاستخدام</a> · <a href=\"#privacy\">الخصوصية</a> · <a href=\"#help\">المساعدة</a></span></div>\n    </main>\n  </div>\n</div>", {"appearance": "ink"}, function (DCLogic) {
class Component extends DCLogic {
  constructor(props) { super(props); this.state = { look: null, lang: 'ar', ai: true }; }
  renderVals() {
    var self = this, s = this.state;
    var appearance = s.look || this.props.appearance || 'ink';
    return {
      appearance: appearance,
      toggleLook: function () { self.setState({ look: appearance === 'ink' ? 'paper' : 'ink' }); },
      langs: [['ar', 'العربية'], ['en', 'English']].map(function (o) { return { code: o[0], label: o[1], checked: s.lang === o[0], on: s.lang === o[0] ? 'true' : 'false', pick: function () { self.setState({ lang: o[0] }); } }; }),
      looks: [['ink', 'داكن', 'الافتراضي، مريح للمشاهدة'], ['paper', 'فاتح', 'للعمل في النهار']].map(function (o) { return { label: o[1], desc: o[2], checked: appearance === o[0], on: appearance === o[0] ? 'true' : 'false', pick: function () { self.setState({ look: o[0] }); } }; }),
      aiStr: s.ai ? 'true' : 'false',
      toggleAi: function () { self.setState({ ai: !s.ai }); }
    };
  }
}
return Component;
}, "أفلامي: الإعدادات");

AF.define("SideNav", "<div class=\"af\" dir=\"rtl\" lang=\"ar\" data-appearance=\"{{appearance}}\" data-section=\"{{section}}\" style=\"background: transparent; font-family: var(--font); color: var(--text)\">\n  <nav aria-label=\"القائمة الرئيسية\" style=\"width: 248px; padding: 12px; display: flex; flex-direction: column; gap: 2px\">\n    <sc-for list=\"{{top}}\" as=\"n\" hint-placeholder-count=\"2\">\n      <a class=\"af-nav-item\" href=\"{{n.href}}\" aria-current=\"{{n.cur}}\">\n        <svg class=\"af-ic\" viewBox=\"0 0 24 24\" aria-hidden=\"true\"><path d=\"{{n.icon}}\"></path></svg>\n        <span>{{n.label}}</span>\n      </a>\n    </sc-for>\n    <div class=\"af-sep\" role=\"separator\"></div>\n    <p class=\"af-faint\" style=\"font-size: var(--t-micro); font-weight: 500; padding: 4px 14px 6px\">لصنّاع الأفلام</p>\n    <sc-for list=\"{{maker}}\" as=\"n\" hint-placeholder-count=\"3\">\n      <a class=\"af-nav-item\" href=\"{{n.href}}\" aria-current=\"{{n.cur}}\">\n        <svg class=\"af-ic\" viewBox=\"0 0 24 24\" aria-hidden=\"true\"><path d=\"{{n.icon}}\"></path></svg>\n        <span>{{n.label}}</span>\n      </a>\n    </sc-for>\n    <div class=\"af-sep\" role=\"separator\"></div>\n    <sc-for list=\"{{account}}\" as=\"n\" hint-placeholder-count=\"2\">\n      <a class=\"af-nav-item\" href=\"{{n.href}}\" aria-current=\"{{n.cur}}\">\n        <svg class=\"af-ic\" viewBox=\"0 0 24 24\" aria-hidden=\"true\"><path d=\"{{n.icon}}\"></path></svg>\n        <span>{{n.label}}</span>\n        <sc-if value=\"{{n.hasCount}}\" hint-placeholder-val=\"{{ false }}\"><span class=\"af-count af-num\">{{n.count}}</span></sc-if>\n      </a>\n    </sc-for>\n    <p class=\"af-faint\" style=\"font-size: var(--t-micro); padding: 20px 14px 0; display: flex; flex-wrap: wrap; gap: 4px 12px\">\n      <a href=\"#help\">المساعدة</a><a href=\"#terms\">شروط الاستخدام</a><a href=\"#privacy\">الخصوصية</a>\n    </p>\n  </nav>\n</div>", {"appearance": "ink", "section": "main", "active": "home"}, function (DCLogic) {
class Component extends DCLogic {
  renderVals() {
    var active = this.props.active || 'home';
    function item(id, label, href, icon, count) {
      return { label: label, href: href, icon: icon, cur: id === active ? 'page' : 'false', hasCount: !!count, count: count || '' };
    }
    return {
      appearance: this.props.appearance || 'ink',
      section: this.props.section || 'main',
      top: [
        item('home', 'الرئيسية', 'Main.dc.html', 'M3 10a2 2 0 0 1 .7-1.5l7-6a2 2 0 0 1 2.6 0l7 6A2 2 0 0 1 21 10v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2zM15 21v-8a1 1 0 0 0-1-1h-4a1 1 0 0 0-1 1v8'),
        item('library', 'مكتبتي', '#library', 'm19 21-7-4-7 4V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v16z')
      ],
      maker: [
        item('projects', 'مشاريعي', 'Projects.dc.html', 'M20 20a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2h-7.9a2 2 0 0 1-1.7-.9L9.6 3.9A2 2 0 0 0 7.9 3H4a2 2 0 0 0-2 2v13a2 2 0 0 0 2 2Z'),
        item('casting', 'إعلانات الكاستنق', 'CallPublic.dc.html', 'm3 11 18-5v12L3 14v-3zM11.6 16.8a3 3 0 1 1-5.8-1.6'),
        item('applications', 'طلباتي', '#applications', 'M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7ZM14 2v4a2 2 0 0 0 2 2h4M16 13H8M16 17H8M10 9H8')
      ],
      account: [
        item('notifications', 'الإشعارات', 'Notifications.dc.html', 'M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9M10.3 21a1.94 1.94 0 0 0 3.4 0', '3'),
        item('settings', 'الإعدادات', 'Settings.dc.html', 'M21 4h-7M10 4H3M21 12h-9M8 12H3M21 20h-5M12 20H3M14 2v4M8 10v4M16 18v4')
      ]
    };
  }
}
return Component;
}, "أفلامي: القائمة الجانبية");

AF.define("SignIn", "<div class=\"af af-page\" dir=\"rtl\" lang=\"ar\" data-appearance=\"{{appearance}}\" data-section=\"main\" style=\"font-family: var(--font); color: var(--text); background: var(--canvas)\">\n  <div class=\"af-atmosphere\" aria-hidden=\"true\"></div>\n  <header class=\"af-glass\" style=\"position: relative; z-index: 2; display: flex; align-items: center; justify-content: space-between; height: 64px; padding-inline: 20px\">\n    <a class=\"af-logo\" href=\"Main.dc.html\" aria-label=\"أفلامي، الرئيسية\"><span class=\"af-rec\" aria-hidden=\"true\"></span><span>أفلامي</span></a>\n    <div class=\"af-line\" style=\"gap: 4px\">\n      <a class=\"af-btn af-btn--ghost af-btn--sm\" href=\"Main.dc.html\">تصفّح الأفلام دون حساب</a>\n      <button class=\"af-iconbtn\" type=\"button\" lang=\"en\" aria-label=\"English\" style=\"font-size: var(--t-caption); font-weight: 600\">EN</button>\n      <button class=\"af-iconbtn\" type=\"button\" aria-label=\"{{lookLabel}}\" onClick=\"{{toggleLook}}\">\n        <svg class=\"af-ic\" viewBox=\"0 0 24 24\" aria-hidden=\"true\"><path d=\"{{lookIcon}}\"></path></svg>\n      </button>\n    </div>\n  </header>\n  <span class=\"af-merge\" aria-hidden=\"true\" style=\"position: relative; z-index: 2\"></span>\n\n  <main style=\"position: relative; z-index: 1; max-width: 1180px; margin-inline: auto; padding: 48px var(--gutter) 72px; display: flex; flex-wrap: wrap; gap: 32px; align-items: stretch\">\n    <section class=\"af-panel\" aria-label=\"الحساب\" style=\"flex: 1 1 440px; min-width: 0; padding: 0; gap: 0; overflow: hidden\">\n      <div role=\"tablist\" aria-label=\"الدخول أو إنشاء حساب\" class=\"af-tabs\" style=\"padding-inline: 28px; gap: 32px\">\n        <button class=\"af-tab\" type=\"button\" role=\"tab\" aria-selected=\"{{signupSel}}\" onClick=\"{{showSignup}}\">إنشاء حساب</button>\n        <button class=\"af-tab\" type=\"button\" role=\"tab\" aria-selected=\"{{signinSel}}\" onClick=\"{{showSignin}}\">تسجيل الدخول</button>\n      </div>\n\n      <sc-if value=\"{{isSignup}}\" hint-placeholder-val=\"{{ true }}\">\n        <form role=\"tabpanel\" onSubmit=\"{{noSubmit}}\" style=\"padding: 28px; display: flex; flex-direction: column; gap: 18px\">\n          <div class=\"af-field\"><label class=\"af-label\" for=\"n\">الاسم</label><input class=\"af-input\" id=\"n\" type=\"text\" autocomplete=\"name\" placeholder=\"الاسم كما يظهر في الكريدت\"></div>\n          <div class=\"af-field\"><label class=\"af-label\" for=\"e\">البريد الإلكتروني</label><input class=\"af-input\" id=\"e\" type=\"email\" dir=\"ltr\" autocomplete=\"email\" placeholder=\"name@example.com\"></div>\n          <div class=\"af-field\"><label class=\"af-label\" for=\"p\">كلمة المرور</label><input class=\"af-input\" id=\"p\" type=\"password\" autocomplete=\"new-password\"><span class=\"af-help\">8 أحرف على الأقل. لا يوجد استرجاع بالبريد في النسخة الأولى، فاحفظها جيدًا.</span></div>\n          <label class=\"af-check\"><input type=\"checkbox\" checked=\"{{agree}}\" onChange=\"{{toggleAgree}}\"><span>قرأت <a class=\"af-link\" href=\"#terms\" style=\"min-height: 0\">شروط الاستخدام</a> و<a class=\"af-link\" href=\"#privacy\" style=\"min-height: 0\">سياسة الخصوصية</a> وأوافق عليهما</span></label>\n          <a class=\"af-btn af-btn--primary\" href=\"AccountType.dc.html\" aria-disabled=\"{{notAgreed}}\" style=\"height: 48px\">التالي: نوع الحساب</a>\n          <p class=\"af-help\">الخطوة 1 من 2. في الخطوة التالية تختار: صانع أفلام أو مشاهد.</p>\n        </form>\n      </sc-if>\n\n      <sc-if value=\"{{isSignin}}\" hint-placeholder-val=\"{{ false }}\">\n        <form role=\"tabpanel\" onSubmit=\"{{tryIn}}\" style=\"padding: 28px; display: flex; flex-direction: column; gap: 18px\">\n          <sc-if value=\"{{err}}\" hint-placeholder-val=\"{{ false }}\">\n            <p class=\"af-error\" role=\"alert\" style=\"padding: 12px 14px; border-radius: var(--r-sm); background: color-mix(in srgb, var(--danger) 10%, var(--surface-2)); font-size: var(--t-caption)\">\n              <svg class=\"af-ic af-ic--sm\" viewBox=\"0 0 24 24\" aria-hidden=\"true\"><circle cx=\"12\" cy=\"12\" r=\"9\"></circle><path d=\"M12 8v5M12 16h.01\"></path></svg>\n              البريد الإلكتروني أو كلمة المرور غير صحيحة. تأكد منهما وحاول مرة أخرى.\n            </p>\n          </sc-if>\n          <div class=\"af-field\"><label class=\"af-label\" for=\"se\">البريد الإلكتروني</label><input class=\"af-input\" id=\"se\" type=\"email\" dir=\"ltr\" autocomplete=\"email\" placeholder=\"name@example.com\"></div>\n          <div class=\"af-field\"><label class=\"af-label\" for=\"sp\">كلمة المرور</label><input class=\"af-input\" id=\"sp\" type=\"password\" autocomplete=\"current-password\" aria-invalid=\"{{errStr}}\"></div>\n          <button class=\"af-btn af-btn--primary\" type=\"submit\" style=\"height: 48px\">دخول</button>\n          <p class=\"af-help\">نسيت كلمة المرور؟ تواصل مع فريق أفلامي، فالاستعادة بالبريد غير متاحة في النسخة الأولى.</p>\n        </form>\n      </sc-if>\n    </section>\n\n    <aside style=\"flex: 1 1 440px; min-width: 0; position: relative; display: flex; flex-direction: column; justify-content: flex-end; gap: 22px; padding: 40px; border-radius: var(--r-lg); border: 1px solid var(--line); background: var(--surface); overflow: hidden\">\n      <div class=\"af-charslot\" style=\"position: absolute; top: 36px; inset-inline-end: 36px; width: 150px; height: 150px\">شخصية أفلامي</div>\n      <p class=\"af-eyebrow\">أفلامي</p>\n      <h1 class=\"af-h1\" style=\"font-size: clamp(2rem, 1.6rem + 1.6vw, 2.75rem)\">من الفكرة إلى صفحة الفيلم، في مكان واحد</h1>\n      <p class=\"af-muted\" style=\"font-size: var(--t-lead); max-width: 44ch\">أنشئ مشروعك، كوّن فريقك بإعلانات الكاستنق والدعوات، وزّع المهام، ثم انشر صفحة الفيلم وفيها اسم كل من عمل عليه.</p>\n      <ol style=\"display: flex; flex-direction: column; gap: 10px\">\n        <sc-for list=\"{{steps}}\" as=\"s\" hint-placeholder-count=\"4\">\n          <li class=\"af-line\" style=\"gap: 12px\"><span class=\"af-tabdot\" data-section=\"{{s.key}}\" aria-hidden=\"true\" style=\"width: 10px; height: 10px\"></span><span>{{s.label}}</span></li>\n        </sc-for>\n      </ol>\n    </aside>\n  </main>\n</div>", {"appearance": "ink"}, function (DCLogic) {
class Component extends DCLogic {
  constructor(props) {
    super(props);
    this.state = { tab: 'signup', agree: false, err: false, look: null };
  }
  renderVals() {
    var self = this, s = this.state;
    var appearance = s.look || this.props.appearance || 'ink';
    return {
      appearance: appearance,
      lookLabel: appearance === 'ink' ? 'المظهر الفاتح' : 'المظهر الداكن',
      lookIcon: appearance === 'ink' ? 'M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4M16 12a4 4 0 1 1-8 0 4 4 0 0 1 8 0' : 'M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z',
      toggleLook: function () { self.setState({ look: appearance === 'ink' ? 'paper' : 'ink' }); },
      isSignup: s.tab === 'signup',
      isSignin: s.tab === 'signin',
      signupSel: s.tab === 'signup' ? 'true' : 'false',
      signinSel: s.tab === 'signin' ? 'true' : 'false',
      showSignup: function () { self.setState({ tab: 'signup' }); },
      showSignin: function () { self.setState({ tab: 'signin' }); },
      agree: s.agree,
      notAgreed: s.agree ? 'false' : 'true',
      toggleAgree: function () { self.setState({ agree: !s.agree }); },
      err: s.err,
      errStr: s.err ? 'true' : 'false',
      tryIn: function (e) { e.preventDefault(); self.setState({ err: true }); },
      noSubmit: function (e) { e.preventDefault(); },
      steps: [
        { key: 'projects', label: 'المشروع والسيناريو' },
        { key: 'casting', label: 'الكاستنق والفريق' },
        { key: 'tasks', label: 'المهام حتى آخر لقطة' },
        { key: 'film', label: 'الكريدت ونشر صفحة الفيلم' }
      ]
    };
  }
}
return Component;
}, "أفلامي: الدخول وإنشاء حساب");

AF.define("Tasks", "<div class=\"af af-page\" dir=\"rtl\" lang=\"ar\" data-appearance=\"{{appearance}}\" data-section=\"tasks\" style=\"font-family: var(--font); color: var(--text); background: var(--canvas)\">\n  <div class=\"af-atmosphere\" aria-hidden=\"true\"></div>\n  <dc-import name=\"TopBar\" appearance=\"{{appearance}}\" section=\"tasks\" toggle=\"{{toggleLook}}\" hint-size=\"100%,66px\"></dc-import>\n  <div class=\"af-body\">\n    <dc-import name=\"SideNav\" appearance=\"{{appearance}}\" section=\"tasks\" active=\"projects\" hint-size=\"248px,640px\"></dc-import>\n    <main class=\"af-main\">\n      <dc-import name=\"ProjectHead\" appearance=\"{{appearance}}\" tab=\"tasks\" hint-size=\"100%,180px\"></dc-import>\n      <div class=\"af-spread\">\n        <div class=\"af-line\">\n          <sc-for list=\"{{filters}}\" as=\"f\" hint-placeholder-count=\"3\">\n            <button class=\"af-chip\" type=\"button\" aria-pressed=\"{{f.pressed}}\" onClick=\"{{f.pick}}\">{{f.label}} <span class=\"af-num af-faint\">{{f.n}}</span></button>\n          </sc-for>\n        </div>\n        <div class=\"af-line\">\n          <span class=\"af-faint af-small\">المنجزة <span class=\"af-num\">{{doneCount}}</span> من <span class=\"af-num\">{{total}}</span></span>\n          <span class=\"af-progress\" style=\"width: 160px\"><span style=\"width: {{pct}}\"></span></span>\n          <button class=\"af-btn af-btn--primary\" type=\"button\" onClick=\"{{openPanel}}\"><svg class=\"af-ic\" viewBox=\"0 0 24 24\" aria-hidden=\"true\"><path d=\"M12 5v14M5 12h14\"></path></svg>مهمة جديدة</button>\n        </div>\n      </div>\n\n      <div class=\"af-cols\">\n        <div class=\"af-col-main\">\n          <sc-for list=\"{{groups}}\" as=\"g\" hint-placeholder-count=\"3\">\n            <section class=\"af-panel\" style=\"gap: 6px; padding-block: 18px\">\n              <div class=\"af-spread\"><h2 class=\"af-h3\">{{g.label}} <span class=\"af-num af-faint\">{{g.n}}</span></h2></div>\n              <ul class=\"af-list\">\n                <sc-for list=\"{{g.items}}\" as=\"t\" hint-placeholder-count=\"3\">\n                  <li class=\"af-row\" style=\"align-items: flex-start\">\n                    <button class=\"af-iconbtn\" type=\"button\" aria-label=\"{{t.moveLabel}}\" onClick=\"{{t.move}}\" style=\"width: 32px; height: 32px; color: {{t.glyphColor}}\">\n                      <svg class=\"af-ic\" viewBox=\"0 0 24 24\" aria-hidden=\"true\"><circle cx=\"12\" cy=\"12\" r=\"8\"></circle><path d=\"{{t.glyph}}\" style=\"fill: currentColor; stroke: none\"></path></svg>\n                    </button>\n                    <div class=\"af-stack\" style=\"gap: 6px; flex: 1; min-width: 0\">\n                      <span style=\"font-weight: 500; text-decoration: {{t.strike}}\">{{t.title}}</span>\n                      <div class=\"af-line af-small\" style=\"gap: 8px\">\n                        <span class=\"af-avatar\" aria-hidden=\"true\" style=\"width: 24px; height: 24px; font-size: var(--t-micro)\">{{t.initial}}</span>\n                        <span class=\"af-muted\">{{t.owner}}</span>\n                        <span class=\"af-tag\">{{t.role}}</span>\n                        <sc-if value=\"{{t.hasFiles}}\" hint-placeholder-val=\"{{ false }}\"><span class=\"af-faint af-micro\"><svg class=\"af-ic af-ic--sm\" viewBox=\"0 0 24 24\" aria-hidden=\"true\" style=\"vertical-align: -3px\"><path d=\"m21 11-8.6 8.6a5 5 0 0 1-7-7l8.6-8.6a3.3 3.3 0 0 1 4.7 4.7l-8.6 8.6a1.7 1.7 0 0 1-2.4-2.4l7.9-7.9\"></path></svg> <span class=\"af-num\">{{t.files}}</span></span></sc-if>\n                      </div>\n                    </div>\n                    <div class=\"af-stack\" style=\"gap: 6px; align-items: flex-end; flex: none\">\n                      <sc-if value=\"{{t.late}}\" hint-placeholder-val=\"{{ false }}\"><span class=\"af-state af-state--danger\"><svg viewBox=\"0 0 24 24\" aria-hidden=\"true\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linejoin=\"round\"><path d=\"M12 4 3 19h18L12 4z\"></path><path d=\"M12 10v4M12 16.5h.01\"></path></svg>متأخرة يومين</span></sc-if>\n                      <span class=\"af-faint af-micro\">{{t.due}}</span>\n                      <sc-if value=\"{{t.isDone}}\" hint-placeholder-val=\"{{ false }}\"><button class=\"af-link\" type=\"button\" onClick=\"{{t.reopen}}\" style=\"min-height: 0\">إعادة فتح</button></sc-if>\n                    </div>\n                  </li>\n                </sc-for>\n              </ul>\n              <sc-if value=\"{{g.hasMore}}\" hint-placeholder-val=\"{{ false }}\"><button class=\"af-link\" type=\"button\">عرض {{g.more}} مهام أخرى منجزة</button></sc-if>\n            </section>\n          </sc-for>\n        </div>\n\n        <sc-if value=\"{{panel}}\" hint-placeholder-val=\"{{ false }}\">\n          <aside class=\"af-col-side\" style=\"max-width: 420px\">\n            <form class=\"af-panel\" aria-labelledby=\"h-new\" onSubmit=\"{{addTask}}\" style=\"gap: 16px; box-shadow: var(--shadow-md)\">\n              <div class=\"af-spread\"><h2 class=\"af-h2\" id=\"h-new\">مهمة جديدة</h2><button class=\"af-iconbtn\" type=\"button\" aria-label=\"إغلاق\" onClick=\"{{closePanel}}\"><svg class=\"af-ic af-ic--sm\" viewBox=\"0 0 24 24\" aria-hidden=\"true\"><path d=\"M6 6l12 12M18 6 6 18\"></path></svg></button></div>\n              <div class=\"af-field\"><label class=\"af-label\" for=\"tt\">العنوان</label><input class=\"af-input\" id=\"tt\" type=\"text\" value=\"تجهيز إكسسوارات غرفة الأب\"></div>\n              <div class=\"af-field\"><label class=\"af-label\" for=\"td\">الوصف <small>(اختياري)</small></label><textarea class=\"af-textarea\" id=\"td\" style=\"min-height: 96px\">الساعة القديمة والمذياع وصندوق الرسائل، كما في المشهد 7.</textarea></div>\n              <div class=\"af-field\">\n                <label class=\"af-label\" for=\"tr\">صاحب المهمة</label>\n                <select class=\"af-select\" id=\"tr\" onChange=\"{{pickRole}}\" aria-describedby=\"tr-help\">\n                  <sc-for list=\"{{roleOptions}}\" as=\"o\" hint-placeholder-count=\"5\"><option value=\"{{o.value}}\">{{o.label}}</option></sc-for>\n                </select>\n                <label class=\"af-sr\" for=\"tm\">العضو</label>\n                <select class=\"af-select\" id=\"tm\">\n                  <sc-for list=\"{{memberOptions}}\" as=\"o\" hint-placeholder-count=\"3\"><option>{{o}}</option></sc-for>\n                </select>\n                <span class=\"af-help\" id=\"tr-help\">اختر الدور أولًا لتظهر أسماء من يحملونه فقط. يمكن ترك المهمة بلا صاحب الآن.</span>\n              </div>\n              <div class=\"af-field\"><label class=\"af-label\" for=\"tdl\">الموعد</label><input class=\"af-input\" id=\"tdl\" type=\"date\" value=\"2026-12-04\" dir=\"ltr\"></div>\n              <div class=\"af-field\">\n                <span class=\"af-label\">مرفقات <small>(صور، ملفات، روابط)</small></span>\n                <div class=\"af-line\" style=\"gap: 8px\"><button class=\"af-btn af-btn--sm\" type=\"button\">إرفاق ملف</button><button class=\"af-btn af-btn--sm\" type=\"button\">إضافة رابط</button></div>\n                <span class=\"af-help\">حتى <span class=\"af-num\">10</span> ميغابايت للملف.</span>\n              </div>\n              <div class=\"af-line\" style=\"border-top: 1px solid var(--line); padding-top: 16px\">\n                <button class=\"af-btn af-btn--primary\" type=\"submit\">إضافة المهمة</button>\n                <button class=\"af-btn af-btn--ghost\" type=\"button\" onClick=\"{{closePanel}}\">إلغاء</button>\n              </div>\n            </form>\n          </aside>\n        </sc-if>\n      </div>\n    </main>\n  </div>\n</div>", {"appearance": "ink", "panel": "closed"}, function (DCLogic) {
class Component extends DCLogic {
  constructor(props) {
    super(props);
    this.state = {
      look: null, filter: 'all', panel: props.panel === 'new', role: 'مصمم إنتاج',
      st: { t1: 'todo', t2: 'todo', t3: 'todo', t8: 'todo', t4: 'doing', t5: 'doing', t6: 'done', t7: 'done', t9: 'done' }
    };
  }
  renderVals() {
    var self = this, s = this.state;
    var appearance = s.look || this.props.appearance || 'ink';
    var T = [
      { id: 't8', title: 'مراجعة قائمة اللقطات مع مدير التصوير', owner: 'سارة الحربي', initial: 'س', role: 'مخرج', due: 'الموعد 26 نوفمبر', mine: true },
      { id: 't1', title: 'تجهيز قائمة اللقطات للمشهد 4', owner: 'عمر باوزير', initial: 'ع', role: 'مدير تصوير', due: 'الموعد 28 نوفمبر', files: 1 },
      { id: 't2', title: 'حجز بيت الطين الثاني للتصوير', owner: 'خالد السبيعي', initial: 'خ', role: 'منتج', due: 'الموعد 30 نوفمبر' },
      { id: 't3', title: 'تجربة أزياء مريم', owner: 'لمى الدوسري', initial: 'ل', role: 'مصمم إنتاج', due: 'الموعد 2 ديسمبر' },
      { id: 't4', title: 'مونتاج النسخة الأولى', owner: 'أحمد الحازمي', initial: 'أ', role: 'مونتير', due: 'كان الموعد 22 نوفمبر', late: true, files: 3 },
      { id: 't5', title: 'تأليف موسيقى الافتتاحية', owner: 'دانة الفيفي', initial: 'د', role: 'مؤلف موسيقي', due: 'الموعد 3 ديسمبر', files: 2 },
      { id: 't6', title: 'قراءة السيناريو مع الممثلين', owner: 'يوسف العمري', initial: 'ي', role: 'كاتب سيناريو', due: 'أُنجزت 19 نوفمبر' },
      { id: 't7', title: 'تسجيل أصوات الحي', owner: 'فهد القرني', initial: 'ف', role: 'مهندس صوت', due: 'أُنجزت 17 نوفمبر', files: 4 },
      { id: 't9', title: 'تصميم غرفة الأب', owner: 'لمى الدوسري', initial: 'ل', role: 'مصمم إنتاج', due: 'أُنجزت 15 نوفمبر', files: 6 }
    ];
    var NEXT = { todo: 'doing', doing: 'done', done: 'done' };
    var GLYPH = { todo: '', doing: 'M12 4a8 8 0 0 1 0 16z', done: 'M12 4a8 8 0 1 1 0 16 8 8 0 0 1 0-16z' };
    function set(id, v) { var n = Object.assign({}, s.st); n[id] = v; self.setState({ st: n }); }
    function keep(t) { return s.filter === 'all' || (s.filter === 'mine' && t.mine) || (s.filter === 'late' && t.late && s.st[t.id] !== 'done'); }
    function rows(state) {
      return T.filter(function (t) { return s.st[t.id] === state && keep(t); }).map(function (t) {
        var st = s.st[t.id];
        return {
          title: t.title, owner: t.owner, initial: t.initial, role: t.role, due: t.due, hasFiles: !!t.files, files: t.files || 0,
          late: !!t.late && st !== 'done', isDone: st === 'done', strike: st === 'done' ? 'line-through' : 'none',
          glyph: GLYPH[st], glyphColor: st === 'todo' ? 'var(--text-3)' : 'var(--accent-text)',
          moveLabel: st === 'todo' ? 'انقلها إلى قيد التنفيذ' : (st === 'doing' ? 'انقلها إلى منجزة' : 'منجزة'),
          move: function () { set(t.id, NEXT[st]); },
          reopen: function () { set(t.id, 'doing'); }
        };
      });
    }
    var doneCount = T.filter(function (t) { return s.st[t.id] === 'done'; }).length + 4;
    var total = T.length + 4;
    var ROLE_MEMBERS = { 'مصمم إنتاج': ['لمى الدوسري'], 'مدير تصوير': ['عمر باوزير'], 'ممثل': ['هند الأحمدي', 'ماجد الشمري', 'جود العنزي'], 'مونتير': ['أحمد الحازمي'], 'منتج': ['خالد السبيعي'], 'all': ['سارة الحربي', 'يوسف العمري', 'خالد السبيعي', 'لمى الدوسري', 'عمر باوزير'] };
    var F = [['all', 'كل المهام'], ['mine', 'مهامي'], ['late', 'المتأخرة']];
    return {
      appearance: appearance,
      toggleLook: function () { self.setState({ look: appearance === 'ink' ? 'paper' : 'ink' }); },
      filters: F.map(function (f) {
        return { label: f[1], n: T.filter(function (t) { return f[0] === 'all' || (f[0] === 'mine' && t.mine) || (f[0] === 'late' && t.late && s.st[t.id] !== 'done'); }).length, pressed: s.filter === f[0] ? 'true' : 'false', pick: function () { self.setState({ filter: f[0] }); } };
      }),
      doneCount: doneCount, total: total, pct: Math.round(doneCount / total * 100) + '%',
      groups: [
        { label: 'للتنفيذ', items: rows('todo'), hasMore: false, more: 0 },
        { label: 'قيد التنفيذ', items: rows('doing'), hasMore: false, more: 0 },
        { label: 'منجزة', items: rows('done'), hasMore: s.filter === 'all', more: 4 }
      ].map(function (g) { return Object.assign(g, { n: g.items.length + (g.hasMore ? g.more : 0) }); }),
      panel: s.panel,
      openPanel: function () { self.setState({ panel: true }); },
      closePanel: function () { self.setState({ panel: false }); },
      addTask: function (e) { e.preventDefault(); self.setState({ panel: false }); },
      roleOptions: [{ value: 'مصمم إنتاج', label: 'مصمم إنتاج' }, { value: 'مدير تصوير', label: 'مدير تصوير' }, { value: 'ممثل', label: 'ممثل' }, { value: 'مونتير', label: 'مونتير' }, { value: 'منتج', label: 'منتج' }, { value: 'all', label: 'أي دور' }],
      pickRole: function (e) { self.setState({ role: e.target.value }); },
      memberOptions: ROLE_MEMBERS[s.role] || []
    };
  }
}
return Component;
}, "أفلامي: ظل النخلة، المهام");

AF.define("Team", "<div class=\"af af-page\" dir=\"rtl\" lang=\"ar\" data-appearance=\"{{appearance}}\" data-section=\"projects\" style=\"font-family: var(--font); color: var(--text); background: var(--canvas)\">\n  <div class=\"af-atmosphere\" aria-hidden=\"true\"></div>\n  <dc-import name=\"TopBar\" appearance=\"{{appearance}}\" section=\"projects\" toggle=\"{{toggleLook}}\" hint-size=\"100%,66px\"></dc-import>\n  <div class=\"af-body\">\n    <dc-import name=\"SideNav\" appearance=\"{{appearance}}\" section=\"projects\" active=\"projects\" hint-size=\"248px,640px\"></dc-import>\n    <main class=\"af-main\">\n      <dc-import name=\"ProjectHead\" appearance=\"{{appearance}}\" tab=\"team\" hint-size=\"100%,180px\"></dc-import>\n      <div class=\"af-cols\">\n        <section class=\"af-panel af-col-main\" aria-labelledby=\"h-team\">\n          <div class=\"af-spread\">\n            <div class=\"af-line\"><h2 class=\"af-h2\" id=\"h-team\">أعضاء الفريق</h2><span class=\"af-num af-faint\">{{count}}</span></div>\n            <div class=\"af-line\">\n              <label class=\"af-sr\" for=\"rf\">تصفية حسب الدور في الفيلم</label>\n              <select class=\"af-select\" id=\"rf\" onChange=\"{{pickRole}}\" style=\"width: 220px; min-height: 40px; padding-block: 6px\">\n                <sc-for list=\"{{roleOptions}}\" as=\"o\" hint-placeholder-count=\"6\"><option value=\"{{o.value}}\">{{o.label}}</option></sc-for>\n              </select>\n            </div>\n          </div>\n          <div class=\"af-list\">\n            <sc-for list=\"{{members}}\" as=\"m\" hint-placeholder-count=\"8\">\n              <div class=\"af-row\" style=\"align-items: flex-start\">\n                <span class=\"af-avatar\" aria-hidden=\"true\">{{m.initial}}</span>\n                <div class=\"af-stack\" style=\"gap: 6px; flex: 1; min-width: 0\">\n                  <div class=\"af-line\" style=\"gap: 8px\">\n                    <a href=\"Profile.dc.html\" style=\"font-weight: 500\">{{m.name}}</a>\n                    <span class=\"af-state\" data-level=\"{{m.level}}\">{{m.levelLabel}}</span>\n                    <span class=\"af-faint af-micro\">{{m.via}}</span>\n                  </div>\n                  <div class=\"af-line\" style=\"gap: 6px\">\n                    <sc-for list=\"{{m.roles}}\" as=\"r\" hint-placeholder-count=\"1\"><span class=\"af-tag\">{{r}}</span></sc-for>\n                    <sc-if value=\"{{m.hasChar}}\" hint-placeholder-val=\"{{ false }}\"><span class=\"af-faint af-small\">بدور «{{m.char}}»</span></sc-if>\n                  </div>\n                </div>\n                <sc-if value=\"{{m.canManage}}\" hint-placeholder-val=\"{{ false }}\">\n                  <div class=\"af-line\" style=\"gap: 6px; flex: none\">\n                    <button class=\"af-btn af-btn--ghost af-btn--sm\" type=\"button\" onClick=\"{{m.toggleManager}}\">{{m.managerAction}}</button>\n                    <button class=\"af-btn af-btn--sm\" type=\"button\">الأدوار</button>\n                  </div>\n                </sc-if>\n              </div>\n            </sc-for>\n          </div>\n        </section>\n\n        <aside class=\"af-col-side\">\n          <section class=\"af-panel\" aria-labelledby=\"h-inv\">\n            <h2 class=\"af-h2\" id=\"h-inv\">دعوة شخص تعرفه</h2>\n            <p class=\"af-muted af-small\">لمن لديه حساب في أفلامي. تصله الدعوة في الإشعارات، ولا ينضم حتى يقبلها.</p>\n            <form class=\"af-stack\" style=\"gap: 14px\" onSubmit=\"{{sendInvite}}\">\n              <div class=\"af-field\">\n                <label class=\"af-label\" for=\"who\">الشخص</label>\n                <input class=\"af-input\" id=\"who\" type=\"search\" value=\"ريما\" placeholder=\"الاسم أو البريد الإلكتروني\">\n                <div class=\"af-list\" role=\"listbox\" aria-label=\"نتائج البحث\" style=\"border: 1px solid var(--line-strong); border-radius: var(--r-sm); background: var(--surface-2); padding-inline: 12px\">\n                  <div class=\"af-row\" role=\"option\" aria-selected=\"true\" style=\"padding-block: 10px\"><span class=\"af-avatar\" aria-hidden=\"true\" style=\"width: 30px; height: 30px\">ر</span><span class=\"af-stack\" style=\"gap: 0\"><span style=\"font-weight: 500\">ريما القرني</span><span class=\"af-faint af-micro\">مصمم أزياء · فنان مكياج</span></span></div>\n                  <div class=\"af-row\" role=\"option\" aria-selected=\"false\" style=\"padding-block: 10px\"><span class=\"af-avatar\" aria-hidden=\"true\" style=\"width: 30px; height: 30px\">ر</span><span class=\"af-stack\" style=\"gap: 0\"><span style=\"font-weight: 500\">ريماس العنزي</span><span class=\"af-faint af-micro\">ممثل</span></span></div>\n                </div>\n              </div>\n              <div class=\"af-field\"><label class=\"af-label\" for=\"ir\">الدور في الفيلم</label><select class=\"af-select\" id=\"ir\"><option>مصمم أزياء</option><option>فنان مكياج</option><option>ممثل</option><option>مصور</option></select><span class=\"af-help\">يمكن إضافة أدوار أخرى بعد انضمامه.</span></div>\n              <button class=\"af-btn af-btn--primary\" type=\"submit\">إرسال الدعوة</button>\n              <sc-if value=\"{{sent}}\" hint-placeholder-val=\"{{ false }}\"><span class=\"af-ok\" role=\"status\">أُرسلت الدعوة إلى ريما القرني.</span></sc-if>\n            </form>\n          </section>\n\n          <section class=\"af-panel\" aria-labelledby=\"h-pend\">\n            <h2 class=\"af-h2\" id=\"h-pend\">دعوات بانتظار الرد</h2>\n            <ul class=\"af-list\">\n              <sc-for list=\"{{pending}}\" as=\"p\" hint-placeholder-count=\"2\">\n                <li class=\"af-row\"><span class=\"af-avatar\" aria-hidden=\"true\" style=\"width: 30px; height: 30px\">{{p.initial}}</span><span class=\"af-stack\" style=\"gap: 0; flex: 1\"><span style=\"font-weight: 500\">{{p.name}}</span><span class=\"af-faint af-micro\">{{p.role}} · {{p.when}}</span></span><button class=\"af-link\" type=\"button\">إلغاء</button></li>\n              </sc-for>\n            </ul>\n          </section>\n        </aside>\n      </div>\n    </main>\n  </div>\n</div>", {"appearance": "ink"}, function (DCLogic) {
class Component extends DCLogic {
  constructor(props) {
    super(props);
    this.state = { look: null, role: 'all', managers: { y: true, k: true }, sent: false };
  }
  renderVals() {
    var self = this, s = this.state;
    var appearance = s.look || this.props.appearance || 'ink';
    var M = [
      { id: 's', name: 'سارة الحربي', initial: 'س', owner: true, roles: ['مخرج', 'كاتب سيناريو'], via: 'أنشأت المشروع' },
      { id: 'y', name: 'يوسف العمري', initial: 'ي', roles: ['كاتب سيناريو'], via: 'بدعوة' },
      { id: 'k', name: 'خالد السبيعي', initial: 'خ', roles: ['منتج', 'مدير إنتاج'], via: 'بدعوة' },
      { id: 'h', name: 'هند الأحمدي', initial: 'ه', roles: ['ممثل'], char: 'مريم', via: 'من الكاستنق' },
      { id: 'm', name: 'ماجد الشمري', initial: 'م', roles: ['ممثل'], char: 'أبو سالم', via: 'من الكاستنق' },
      { id: 'j', name: 'جود العنزي', initial: 'ج', roles: ['ممثل'], char: 'مريم في طفولتها', via: 'من الكاستنق' },
      { id: 'o', name: 'عمر باوزير', initial: 'ع', roles: ['مدير تصوير'], via: 'بدعوة' },
      { id: 'a', name: 'أحمد الحازمي', initial: 'أ', roles: ['مونتير', 'مصحح ألوان'], via: 'بدعوة' },
      { id: 'd', name: 'دانة الفيفي', initial: 'د', roles: ['مؤلف موسيقي'], via: 'من الكاستنق' },
      { id: 'l', name: 'لمى الدوسري', initial: 'ل', roles: ['مصمم إنتاج'], via: 'بدعوة' },
      { id: 'f', name: 'فهد القرني', initial: 'ف', roles: ['مهندس صوت'], via: 'بدعوة' },
      { id: 'b', name: 'بدر الرشيدي', initial: 'ب', roles: ['مصمم صوت'], via: 'بدعوة' }
    ];
    var ROLES = ['مخرج', 'كاتب سيناريو', 'منتج', 'ممثل', 'مدير تصوير', 'مونتير', 'مؤلف موسيقي', 'مصمم إنتاج', 'مصحح ألوان', 'مهندس صوت', 'مصمم صوت', 'مدير إنتاج'];
    var list = M.filter(function (m) { return s.role === 'all' || m.roles.indexOf(s.role) !== -1; });
    return {
      appearance: appearance,
      toggleLook: function () { self.setState({ look: appearance === 'ink' ? 'paper' : 'ink' }); },
      count: list.length,
      roleOptions: [{ value: 'all', label: 'كل الأدوار' }].concat(ROLES.map(function (r) { return { value: r, label: r }; })),
      pickRole: function (e) { self.setState({ role: e.target.value }); },
      members: list.map(function (m) {
        var isMgr = !!s.managers[m.id];
        return {
          name: m.name, initial: m.initial, roles: m.roles, via: m.via, hasChar: !!m.char, char: m.char || '',
          level: m.owner ? 'owner' : (isMgr ? 'manager' : 'member'),
          levelLabel: m.owner ? 'مالك' : (isMgr ? 'مدير' : 'عضو'),
          canManage: !m.owner,
          managerAction: isMgr ? 'إلغاء الإدارة' : 'جعله مديرًا',
          toggleManager: function () { var n = Object.assign({}, s.managers); n[m.id] = !isMgr; self.setState({ managers: n }); }
        };
      }),
      pending: [
        { name: 'ريم الشهري', initial: 'ر', role: 'مصمم أزياء', when: 'أُرسلت قبل 3 أيام' },
        { name: 'نايف الحربي', initial: 'ن', role: 'مصور', when: 'أُرسلت أمس' }
      ],
      sent: s.sent,
      sendInvite: function (e) { e.preventDefault(); self.setState({ sent: true }); }
    };
  }
}
return Component;
}, "أفلامي: ظل النخلة، الفريق");

AF.define("Theme", "<div class=\"af af-page\" dir=\"ltr\" lang=\"en\" data-appearance=\"ink\" data-section=\"main\" style=\"font-family: var(--font); color: var(--text); background: var(--canvas)\">\n  <div class=\"af-atmosphere\" aria-hidden=\"true\"></div>\n  <div style=\"position: relative; max-width: 1376px; margin-inline: auto; padding: 64px var(--gutter) 88px; display: flex; flex-direction: column; gap: 56px\">\n\n    <header style=\"display: flex; flex-direction: column; gap: 14px; max-width: 800px\">\n      <p class=\"af-eyebrow\">Aflami · colours</p>\n      <h1 class=\"af-h1\">Red, and a colour for every section</h1>\n      <p class=\"af-muted\" style=\"font-size: var(--t-lead)\">Red is Aflami's own colour, in dark and light. Each section has one rainbow colour chosen for what that colour means, and on entering a section its colour merges with the red: red stays by the logo and flows into the section's colour across the top of the page.</p>\n    </header>\n\n    <section aria-labelledby=\"h-seven\" style=\"display: flex; flex-direction: column; gap: 20px\">\n      <h2 class=\"af-h2\" id=\"h-seven\">Seven colours, in rainbow order</h2>\n      <div style=\"display: grid; grid-template-columns: repeat(auto-fill, minmax(300px, 1fr)); gap: 16px\">\n        <sc-for list=\"{{colours}}\" as=\"c\" hint-placeholder-count=\"7\">\n          <article data-section=\"{{c.key}}\" style=\"display: flex; flex-direction: column; gap: 12px; padding: 20px; border: 1px solid var(--line); border-radius: var(--r-lg); background: var(--surface)\">\n            <div style=\"display: flex; align-items: flex-start; justify-content: space-between; gap: 12px\">\n              <div class=\"af-stack\" style=\"gap: 6px\">\n                <div class=\"af-line\" style=\"gap: 12px\">\n                  <span aria-hidden=\"true\" style=\"width: 28px; height: 28px; border-radius: 50%; background: var(--accent); box-shadow: var(--accent-glow)\"></span>\n                  <h3 style=\"font-size: var(--t-h3); font-weight: 400\">{{c.en}}</h3>\n                  <span lang=\"ar\" class=\"af-muted\">{{c.ar}}</span>\n                </div>\n                <p class=\"af-eyebrow\">{{c.meaning}}</p>\n              </div>\n              <div class=\"af-charslot\" style=\"width: 84px; height: 84px; padding: 8px\">Character, drawn by Anas</div>\n            </div>\n            <p style=\"font-size: var(--t-lead); line-height: var(--lh-snug)\">{{c.section}}</p>\n            <p class=\"af-faint af-small\" style=\"flex: 1\">{{c.screens}}</p>\n            <span class=\"af-merge\" aria-hidden=\"true\" style=\"border-radius: 2px; height: 6px\"></span>\n            <div class=\"af-spread\">\n              <span class=\"af-slate af-faint\" style=\"letter-spacing: .06em\">{{c.hex}}</span>\n              <span style=\"display: flex; gap: 6px\">\n                <span class=\"af\" data-appearance=\"ink\" data-section=\"{{c.key}}\" style=\"padding: 4px; border-radius: var(--r-pill); border: 1px solid var(--line-strong)\"><span class=\"af-btn af-btn--primary\" lang=\"ar\" style=\"height: 26px; padding-inline: 10px; font-size: var(--t-micro)\">حفظ</span></span>\n                <span class=\"af\" data-appearance=\"paper\" data-section=\"{{c.key}}\" style=\"padding: 4px; border-radius: var(--r-pill); border: 1px solid var(--line-strong)\"><span class=\"af-btn af-btn--primary\" lang=\"ar\" style=\"height: 26px; padding-inline: 10px; font-size: var(--t-micro)\">حفظ</span></span>\n              </span>\n            </div>\n          </article>\n        </sc-for>\n      </div>\n    </section>\n\n    <section aria-labelledby=\"h-merge\" style=\"display: flex; flex-direction: column; gap: 20px\">\n      <div class=\"af-stack\" style=\"gap: 6px; max-width: 900px\">\n        <h2 class=\"af-h2\" id=\"h-merge\">How a section merges with red</h2>\n        <p class=\"af-muted af-small\">Red stays on the logo side and flows into the section's colour, in the wash at the top and in the line under the bar. The two colours sit side by side and are never mixed into one: red mixed with yellow is orange (the tasks colour) and red mixed with blue is violet (the profile colour), so mixing would blur the sections together.</p>\n      </div>\n      <div style=\"display: grid; grid-template-columns: repeat(auto-fit, minmax(420px, 1fr)); gap: 16px\">\n        <sc-for list=\"{{samples}}\" as=\"s\" hint-placeholder-count=\"6\">\n          <div class=\"af\" dir=\"rtl\" lang=\"ar\" data-appearance=\"{{s.look}}\" data-section=\"{{s.key}}\" style=\"position: relative; overflow: hidden; border-radius: var(--r-lg); border: 1px solid var(--line-strong); background: var(--canvas)\">\n            <div class=\"af-atmosphere\" aria-hidden=\"true\" style=\"height: 200px\"></div>\n            <div class=\"af-glass\" style=\"position: relative; display: flex; align-items: center; justify-content: space-between; height: 48px; padding-inline: 16px\">\n              <span class=\"af-logo\" style=\"font-size: var(--t-lead); height: auto\"><span class=\"af-rec\" aria-hidden=\"true\"></span>أفلامي</span>\n              <span class=\"af-avatar\" style=\"width: 28px; height: 28px\">س</span>\n            </div>\n            <span class=\"af-merge\" aria-hidden=\"true\" style=\"position: relative\"></span>\n            <div style=\"position: relative; padding: 20px 20px 22px; display: flex; flex-direction: column; gap: 10px\">\n              <p class=\"af-eyebrow\">{{s.eyebrow}}</p>\n              <p style=\"font-size: var(--t-title); font-weight: 500\">{{s.title}}</p>\n              <div class=\"af-line\">\n                <span class=\"af-btn af-btn--primary af-btn--sm\">{{s.action}}</span>\n                <span class=\"af-btn af-btn--sm\">إلغاء</span>\n              </div>\n            </div>\n          </div>\n        </sc-for>\n      </div>\n    </section>\n\n    <section aria-labelledby=\"h-rules\" style=\"display: flex; flex-direction: column; gap: 14px\">\n      <h2 class=\"af-h2\" id=\"h-rules\">Where each colour goes</h2>\n      <div style=\"display: grid; grid-template-columns: repeat(auto-fit, minmax(300px, 1fr)); gap: 12px\">\n        <div class=\"af-panel\" style=\"gap: 8px\"><p class=\"af-h3\">Red, always</p><p class=\"af-muted af-small\">The logo, the start of the wash, the start of the line under the bar, the unread dot, and the main button on Aflami's own screens: sign in, notifications and settings.</p></div>\n        <div class=\"af-panel\" style=\"gap: 8px\"><p class=\"af-h3\">The section's colour</p><p class=\"af-muted af-small\">The active menu item and tab, the small label above a title, the main button, progress bars, focus rings and the section's character.</p></div>\n        <div class=\"af-panel\" style=\"gap: 8px\"><p class=\"af-h3\">Everything else stays grey</p><p class=\"af-muted af-small\">Surfaces, text, lines, lists of people and film cards. States such as draft, shortlisted or done are a grey shape and a word.</p></div>\n        <div class=\"af-panel\" style=\"gap: 8px\"><p class=\"af-h3\">Problems</p><p class=\"af-muted af-small\">Because red is Aflami's own colour, an error is always an icon and a sentence, never red alone.</p></div>\n        <div class=\"af-panel\" style=\"gap: 8px\"><p class=\"af-h3\">Inside a project</p><p class=\"af-muted af-small\">Each tab carries a small dot of its section's colour, and the page takes that colour when the tab opens: overview and team green, casting blue, tasks orange, credits, film page and log indigo.</p></div>\n        <div class=\"af-panel\" style=\"gap: 8px\"><p class=\"af-h3\">Dark and light</p><p class=\"af-muted af-small\">A colour never changes between the two. Only the tones that carry text and button labels do, so every pair passes 4.5:1; orange and yellow keep a bright button with a dark label.</p></div>\n      </div>\n    </section>\n  </div>\n</div>", {}, function (DCLogic) {
class Component extends DCLogic {
  renderVals() {
    var colours = [
      { key: 'main', en: 'Red', ar: 'أحمر', meaning: 'Passion · courage · vitality', section: 'Aflami itself, the main colour', screens: 'Logo and top bar everywhere; sign in and sign up, notifications and invitations, account settings', hex: '#f5453c' },
      { key: 'tasks', en: 'Orange', ar: 'برتقالي', meaning: 'Enthusiasm · energy · endurance', section: 'Tasks', screens: 'The tasks list, a new task, moving work from to do to done', hex: '#ff8a1f' },
      { key: 'viewer', en: 'Yellow', ar: 'أصفر', meaning: 'Joy · cheerfulness · optimism', section: 'Viewers and visitors', screens: 'Home, the public film page, the library', hex: '#ffc933' },
      { key: 'projects', en: 'Green', ar: 'أخضر', meaning: 'Growth · renewal · balance', section: 'Projects', screens: 'My projects, a new project, the overview and script, the team and invitations', hex: '#34c77b' },
      { key: 'casting', en: 'Blue', ar: 'أزرق', meaning: 'Trust · calm · communication', section: 'Casting', screens: 'A new casting call, the public call, applying, reviewing applications', hex: '#2f95f0' },
      { key: 'film', en: 'Indigo', ar: 'نيلي', meaning: 'Wisdom · intuition · reflection', section: 'Finishing the film', screens: 'Reviewing the credits, the film page settings and publishing, the activity log', hex: '#6b74e8' },
      { key: 'profile', en: 'Violet', ar: 'بنفسجي', meaning: 'Creativity · imagination', section: 'A creator’s profile', screens: 'The profile page: films, film roles and past credits', hex: '#a560f0' }
    ];
    var samples = [
      { key: 'viewer', look: 'ink', eyebrow: 'المشاهدة', title: 'ظل النخلة', action: 'تشغيل الفيلم' },
      { key: 'casting', look: 'ink', eyebrow: 'الكاستنق', title: 'ممثلة بدور «أم مريم»', action: 'قدّم الآن' },
      { key: 'tasks', look: 'ink', eyebrow: 'المهام', title: 'مونتاج النسخة الأولى', action: 'إلى قيد التنفيذ' },
      { key: 'projects', look: 'paper', eyebrow: 'مشاريعي', title: 'مشروع جديد', action: 'إنشاء المشروع' },
      { key: 'film', look: 'paper', eyebrow: 'صفحة الفيلم', title: 'جاهز للنشر', action: 'نشر صفحة الفيلم' },
      { key: 'profile', look: 'paper', eyebrow: 'الملف الشخصي', title: 'سارة الحربي', action: 'دعوة إلى مشروع' }
    ];
    return { colours: colours, samples: samples };
  }
}
return Component;
}, "Aflami colours");

AF.define("TopBar", "<div class=\"af\" dir=\"rtl\" lang=\"ar\" data-appearance=\"{{appearance}}\" data-section=\"{{section}}\" style=\"position: relative; z-index: 2; background: transparent; font-family: var(--font); color: var(--text)\">\n  <header class=\"af-glass\" style=\"display: flex; align-items: center; gap: 16px; height: 64px; padding-inline: 12px 20px\">\n    <div style=\"display: flex; align-items: center; gap: 4px; flex: none\">\n      <button class=\"af-iconbtn\" type=\"button\" aria-label=\"القائمة\">\n        <svg class=\"af-ic\" viewBox=\"0 0 24 24\" aria-hidden=\"true\"><path d=\"M4 6h16M4 12h16M4 18h16\"></path></svg>\n      </button>\n      <a class=\"af-logo\" href=\"Main.dc.html\" aria-label=\"أفلامي، الرئيسية\"><span class=\"af-rec\" aria-hidden=\"true\"></span><span>أفلامي</span></a>\n    </div>\n    <form role=\"search\" class=\"af-search\" onSubmit=\"{{noSubmit}}\" style=\"flex: 1 1 auto; max-width: 620px; margin-inline: auto\">\n      <label for=\"tq\" class=\"af-sr\">ابحث بعنوان الفيلم أو المسلسل</label>\n      <input id=\"tq\" type=\"search\" placeholder=\"ابحث بعنوان الفيلم أو المسلسل\" value=\"{{q}}\" onChange=\"{{onSearch}}\">\n      <button type=\"submit\" aria-label=\"بحث\">\n        <svg class=\"af-ic\" viewBox=\"0 0 24 24\" aria-hidden=\"true\"><circle cx=\"11\" cy=\"11\" r=\"7\"></circle><path d=\"m20 20-3.6-3.6\"></path></svg>\n      </button>\n    </form>\n    <div style=\"display: flex; align-items: center; gap: 4px; flex: none\">\n      <button class=\"af-iconbtn\" type=\"button\" lang=\"en\" aria-label=\"English\" style=\"font-size: var(--t-caption); font-weight: 600\">EN</button>\n      <button class=\"af-iconbtn\" type=\"button\" aria-label=\"{{lookLabel}}\" onClick=\"{{toggle}}\">\n        <sc-if value=\"{{isInk}}\" hint-placeholder-val=\"{{ true }}\">\n          <svg class=\"af-ic\" viewBox=\"0 0 24 24\" aria-hidden=\"true\"><circle cx=\"12\" cy=\"12\" r=\"4\"></circle><path d=\"M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4\"></path></svg>\n        </sc-if>\n        <sc-if value=\"{{isPaper}}\" hint-placeholder-val=\"{{ false }}\">\n          <svg class=\"af-ic\" viewBox=\"0 0 24 24\" aria-hidden=\"true\"><path d=\"M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z\"></path></svg>\n        </sc-if>\n      </button>\n      <a class=\"af-iconbtn\" href=\"Notifications.dc.html\" aria-label=\"الإشعارات، 3 جديدة\">\n        <svg class=\"af-ic\" viewBox=\"0 0 24 24\" aria-hidden=\"true\"><path d=\"M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9\"></path><path d=\"M10.3 21a1.94 1.94 0 0 0 3.4 0\"></path></svg>\n        <span class=\"af-dot\" aria-hidden=\"true\"></span>\n      </a>\n      <a class=\"af-avatar\" href=\"Profile.dc.html\" aria-label=\"ملفي الشخصي\" style=\"margin-inline-start: 6px\">س</a>\n    </div>\n  </header>\n  <span class=\"af-merge\" aria-hidden=\"true\"></span>\n</div>", {"appearance": "ink", "section": "main"}, function (DCLogic) {
class Component extends DCLogic {
  renderVals() {
    var appearance = this.props.appearance || 'ink';
    return {
      appearance: appearance,
      section: this.props.section || 'main',
      isInk: appearance === 'ink',
      isPaper: appearance === 'paper',
      lookLabel: appearance === 'ink' ? 'المظهر الفاتح' : 'المظهر الداكن',
      toggle: this.props.toggle,
      q: this.props.q,
      onSearch: this.props.onSearch,
      noSubmit: function (e) { e.preventDefault(); }
    };
  }
}
return Component;
}, "أفلامي: الشريط العلوي");
