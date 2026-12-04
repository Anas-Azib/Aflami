/* Aflami basic front end: a small runtime that renders the screen designs.
   Each screen (screens.js) is a template plus a Component class with renderVals() and setState().
   Templates use {{path}} values, <sc-for list as>, <sc-if value> and <dc-import name ...props>.
   Pages are routed by the address: index.html#/Team opens the team page. */
(function () {
  "use strict";
  var defs = {}, cache = new Map(), page = null, root = null, rendering = false, queued = false;
  var START = "SignIn";
  // One appearance for every page: light ("paper") by default, which reads better on a projector.
  // The sun/moon button switches it everywhere; index.html?look=ink starts in the dark appearance.
  var look = (/[?&]look=(ink|paper)\b/.exec(location.search) || [])[1] || remembered() || "paper";
  function remembered() { try { return localStorage.getItem("aflami-look"); } catch (e) { return null; } }
  function remember(v) { try { localStorage.setItem("aflami-look", v); } catch (e) { /* private window */ } }
  var SHARED = { TopBar: 1, SideNav: 1, ProjectHead: 1 };
  var BOOL = { disabled: 1, checked: 1, selected: 1, hidden: 1, readonly: 1, required: 1, open: 1, multiple: 1, novalidate: 1, autofocus: 1 };
  var ONE = /^\s*\{\{\s*([^}]+?)\s*\}\}\s*$/;
  var ANY = /\{\{\s*([^}]+?)\s*\}\}/g;

  function DCLogic(props) { this.props = props || {}; this.state = {}; }
  DCLogic.prototype.setState = function (patch) {
    var p = typeof patch === "function" ? patch(this.state, this.props) : patch;
    this.state = Object.assign({}, this.state, p || {});
    if (p && (p.look === "ink" || p.look === "paper")) { look = p.look; remember(look); }
    refresh();
  };
  DCLogic.prototype.renderVals = function () { return {}; };

  function lookup(path, scope) {
    if (path === "true") return true;
    if (path === "false") return false;
    if (path === "null") return null;
    if (/^-?\d+(\.\d+)?$/.test(path)) return Number(path);
    if (/^'.*'$|^".*"$/.test(path)) return path.slice(1, -1);
    var v = scope, parts = path.split(".");
    for (var i = 0; i < parts.length; i++) { if (v == null) return undefined; v = v[parts[i]]; }
    return v;
  }
  function text(s, scope) {
    return s.replace(ANY, function (_, p) { var v = lookup(p, scope); return v == null || v === false ? "" : String(v); });
  }
  function value(s, scope) { var m = ONE.exec(s); return m ? lookup(m[1], scope) : text(s, scope); }
  function camel(n) { return n.replace(/-([a-z])/g, function (_, c) { return c.toUpperCase(); }); }
  function route(href) {
    var m = /^(?:\.\/)?([A-Za-z0-9]+)\.dc\.html(#.*)?$/.exec(href);
    return m ? "#/" + m[1] : href;
  }
  function blob(src) {
    var m = /^\/_blob\/([0-9a-f]{32})$/.exec(src);
    return m ? "img/" + m[1] + ".jpg" : src;
  }

  function attrs(el, scope) {
    var list = Array.prototype.slice.call(el.attributes);
    for (var i = 0; i < list.length; i++) {
      var n = list[i].name, v = list[i].value;
      if (n.indexOf("hint-") === 0) { el.removeAttribute(n); continue; }
      if (n.indexOf("on") === 0) {
        el.removeAttribute(n);
        var fn = ONE.test(v) ? value(v, scope) : null;
        if (typeof fn === "function") bind(el, n.slice(2), fn);
        continue;
      }
      var r = v.indexOf("{{") >= 0 ? value(v, scope) : v;
      if (n === "data-af-d") { el.removeAttribute(n); if (r) el.setAttribute("d", String(r)); continue; }
      if (n === "href" && typeof r === "string") r = route(r);
      if (n === "src" && typeof r === "string") r = blob(r);
      if (BOOL[n]) {
        if (r === false || r == null || r === "false") el.removeAttribute(n); else el.setAttribute(n, "");
        if (n === "checked") el.checked = !(r === false || r == null || r === "false");
        if (n === "selected") el.selected = !(r === false || r == null || r === "false");
        continue;
      }
      if (r == null || (r === false && n.indexOf("aria-") !== 0 && n.indexOf("data-") !== 0)) { el.removeAttribute(n); continue; }
      if (r !== v) el.setAttribute(n, String(r));
      if (n === "value" && el.localName === "select") el.__value = String(r);
    }
  }
  // Handlers live on the element (el.__h); one listener per event type on the app root calls them.
  // So a re-render can update the page in place without losing a click that is under way.
  function bind(el, ev, fn) { (el.__h || (el.__h = {}))[ev] = fn; }
  function dispatch(e) {
    for (var el = e.target; el && el !== root; el = el.parentNode) {
      var fn = el.__h && el.__h[e.type];
      if (fn) { if (e.type === "submit") e.preventDefault(); fn(e); if (e.cancelBubble) break; }
    }
  }

  // Update the page in place: same elements, new attributes, text and handlers.
  function same(a, b) { return a.nodeType === b.nodeType && a.nodeName === b.nodeName && (a.id || "") === (b.id || ""); }
  function morph(a, b) {
    if (a.nodeType !== 1) { if (a.nodeValue !== b.nodeValue) a.nodeValue = b.nodeValue; return; }
    Array.prototype.slice.call(a.attributes).forEach(function (x) { if (!b.hasAttribute(x.name)) a.removeAttribute(x.name); });
    Array.prototype.forEach.call(b.attributes, function (x) { if (a.getAttribute(x.name) !== x.value) a.setAttribute(x.name, x.value); });
    a.__h = b.__h;
    var controlled = !!(b.__h && (b.__h.change || b.__h.input));
    var keep = a.dataset && a.dataset.typed && !controlled;
    if (a.localName === "input" && !keep) {
      if (a.type === "checkbox" || a.type === "radio") a.checked = b.hasAttribute("checked");
      else if (a.value !== (b.getAttribute("value") || "")) a.value = b.getAttribute("value") || "";
    }
    if (a.localName === "textarea" && !keep) a.value = b.value;
    if (a.localName === "template") return;
    kids(a, b);
    if (a.localName === "select" && b.__value != null && !keep) a.value = b.__value;
  }
  function kids(a, b) {
    var x = a.firstChild, y = b.firstChild;
    while (y) {
      var ny = y.nextSibling;
      if (!x) a.appendChild(y);
      else if (same(x, y)) { morph(x, y); x = x.nextSibling; }
      else { var nx = x.nextSibling; a.replaceChild(y, x); x = nx; }
      y = ny;
    }
    while (x) { var n = x.nextSibling; a.removeChild(x); x = n; }
  }

  function walk(parent, scope, key, ctr) {
    var child = parent.firstChild;
    while (child) {
      var next = child.nextSibling;
      if (child.nodeType === 3) {
        if (child.nodeValue.indexOf("{{") >= 0) child.nodeValue = text(child.nodeValue, scope);
      } else if (child.nodeType === 1) {
        var tag = child.localName;
        if (tag === "template" && child.hasAttribute("data-sc-for")) tag = "sc-for";
        else if (tag === "template" && child.hasAttribute("data-sc-if")) tag = "sc-if";
        if (tag === "sc-for") {
          var list = value(child.getAttribute("list") || "", scope) || [], as = child.getAttribute("as") || "item";
          var body = child.content || child, doc = body.ownerDocument; // inert: no image loads before {{}} is filled
          var out = doc.createDocumentFragment();
          Array.prototype.forEach.call(list, function (item, i) {
            var c = doc.createDocumentFragment();
            Array.prototype.forEach.call(body.childNodes, function (n) { c.appendChild(n.cloneNode(true)); });
            var sc = Object.create(scope); sc[as] = item; sc[as + "Index"] = i;
            walk(c, sc, key + "/" + as + i, ctr);
            out.appendChild(c);
          });
          parent.replaceChild(out, child);
        } else if (tag === "sc-if") {
          var ok = value(child.getAttribute("value") || "", scope);
          if (ok && ok !== "false") {
            var src = child.content || child, f = src.ownerDocument.createDocumentFragment();
            while (src.firstChild) f.appendChild(src.firstChild);
            walk(f, scope, key, ctr);
            parent.replaceChild(f, child);
          } else parent.removeChild(child);
        } else if (tag === "dc-import") {
          var props = {}, name = child.getAttribute("name");
          Array.prototype.forEach.call(child.attributes, function (a) {
            if (a.name === "name" || a.name.indexOf("hint-") === 0) return;
            props[camel(a.name)] = value(a.value, scope);
          });
          parent.replaceChild(render(name, props, key + ">" + name + (ctr.n++)), child);
        } else {
          attrs(child, scope);
          walk(child.localName === "template" ? child.content : child, scope, key, ctr);
          if (child.__value != null) child.value = child.__value;
        }
      }
      child = next;
    }
  }

  function render(name, props, key) {
    var d = defs[name];
    if (!d) { var miss = document.createElement("div"); miss.textContent = "Missing screen: " + name; return miss; }
    var full = Object.assign({}, d.defaults, { appearance: look }, props); // the chosen appearance, unless a screen sets its own
    var inst = cache.get(key);
    if (!inst || inst.__name !== name) { inst = new d.Cls(full); inst.__name = name; cache.set(key, inst); }
    else inst.props = full;
    var vals;
    try { vals = inst.renderVals() || {}; } catch (e) { console.error(name, e); vals = {}; }
    var t = document.createElement("template");
    t.innerHTML = d.tpl;
    walk(t.content, vals, key, { n: 0 });
    return t.content;
  }

  function refresh(fresh) {
    if (rendering) { queued = true; return; }
    rendering = true;
    var next = document.createElement("div");
    next.appendChild(render(page, { appearance: look }, page));
    if (fresh) root.replaceChildren.apply(root, Array.prototype.slice.call(next.childNodes));
    else kids(root, next);
    if (root.firstElementChild) document.body.style.background = getComputedStyle(root.firstElementChild).backgroundColor;
    rendering = false;
    if (queued) { queued = false; refresh(); }
  }

  function current() {
    var m = /^#\/([A-Za-z0-9]+)/.exec(location.hash);
    return m && defs[m[1]] && !SHARED[m[1]] ? m[1] : null;
  }
  function go() {
    var r = current();
    if (!r) { if (!page) location.replace("#/" + START); return; }
    if (r !== page) { cache.clear(); page = r; document.title = defs[r].title || "Aflami"; refresh(true); window.scrollTo(0, 0); }
  }

  window.AF = {
    define: function (name, tpl, defaults, factory, title) {
      // An SVG path whose d is a {{value}} is renamed until it is filled, so the browser never sees an empty path.
      tpl = tpl.replace(/(\s)d="\{\{/g, '$1data-af-d="{{');
      // <sc-for> and <sc-if> become <template> elements, which the browser keeps in place inside tables and selects.
      tpl = tpl.replace(/<sc-(for|if)\b/g, "<template data-sc-$1").replace(/<\/sc-(for|if)>/g, "</template>");
      defs[name] = { tpl: tpl, defaults: defaults, Cls: factory(DCLogic), title: title };
    },
    start: function (el) {
      root = el;
      ["input", "change"].forEach(function (t) { root.addEventListener(t, function (e) { if (e.target && e.target.dataset) e.target.dataset.typed = "1"; }, true); });
      ["click", "change", "input", "submit"].forEach(function (t) { root.addEventListener(t, dispatch); });
      window.addEventListener("hashchange", go);
      go();
    },
    screens: function () { return Object.keys(defs).filter(function (n) { return !SHARED[n]; }); },
  };
})();
