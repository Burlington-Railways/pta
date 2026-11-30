// Renders the page from data.js. You normally don't need to edit this file.
(function () {
  const $ = (id) => document.getElementById(id);
  const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const address = SITE.server.address;
  const reduce = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  // ---- Night mode ----
  const root = document.documentElement, tbtn = $("theme-toggle");
  let stored = null;
  try { stored = localStorage.getItem("pta-theme"); } catch (e) { /* ignore */ }
  const applyTheme = (t) => { root.dataset.theme = t; tbtn.setAttribute("aria-pressed", String(t === "dark")); };
  applyTheme(stored || (window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light"));
  tbtn.addEventListener("click", () => {
    const next = root.dataset.theme === "dark" ? "light" : "dark";
    applyTheme(next);
    try { localStorage.setItem("pta-theme", next); } catch (e) { /* ignore */ }
  });

  // ---- Notice bar, hero, server strip ----
  if (SITE.notice && SITE.notice.show) {
    $("notice").hidden = false;
    $("notice-text").textContent = SITE.notice.text;
    $("notice-addr").textContent = address;
  }
  $("hero-title").textContent = SITE.hero.headline;
  $("hero-sub").textContent = SITE.hero.sub;
  $("discord-join").href = SITE.discord.invite;
  $("server-address").textContent = address;
  $("server-version").textContent = "Minecraft " + SITE.server.version;

  document.querySelectorAll("[data-copy]").forEach((btn) => {
    const label = btn.textContent;
    const done = () => { btn.textContent = "Copied"; setTimeout(() => { btn.textContent = label; }, 1600); };
    btn.addEventListener("click", () => {
      const fallback = () => {
        const t = document.createElement("textarea");
        t.value = address; t.setAttribute("readonly", ""); t.style.cssText = "position:fixed;opacity:0";
        document.body.appendChild(t); t.select();
        try { document.execCommand("copy"); done(); } catch (e) { /* ignore */ }
        document.body.removeChild(t);
      };
      try { navigator.clipboard.writeText(address).then(done, fallback); } catch (e) { fallback(); }
    });
  });

  // ---- Modes, status board, alerts ----
  const modeById = {};
  SITE.modes.forEach((m) => { modeById[m.id] = m; });
  const bullet = (m, cls) => `<span class="bullet ${cls || ""}" style="--c:${esc(m.color)};--t:${esc(m.textColor || "#fff")}" aria-hidden="true">${esc(m.letter)}</span>`;

  function statusOf(id) {
    let s = "good";
    (SITE.alerts || []).forEach((a) => {
      if (a.mode !== id && a.mode !== "all") return;
      if (a.level === "closure") s = "closure"; else if (a.level === "delay" && s !== "closure") s = "delay";
    });
    return s;
  }
  const stText = { good: "Good service", delay: "Delays", closure: "Suspended" };
  $("board-rows").innerHTML = SITE.modes.map((m) => {
    const s = statusOf(m.id);
    return `<li>${bullet(m)}<span class="b-name">${esc(m.name)}</span><span class="b-st st-${s}"><i></i>${stText[s]}</span></li>`;
  }).join("");

  $("modes-list").innerHTML = SITE.modes.map((m) => `
    <li class="${m.photo ? "has-photo" : ""}">${bullet(m, "big")}
      <div><h3>${esc(m.name)}</h3><p>${esc(m.text)}</p>${m.link ? `<a class="more" href="${esc(m.link)}">${esc(m.linkLabel || "Learn more")}</a>` : ""}</div>
      ${m.photo ? `<img class="mode-photo" src="${esc(m.photo)}" alt="${esc(m.photoAlt || m.name)}" loading="lazy">` : ""}
    </li>`).join("");

  const rank = { closure: 0, delay: 1, info: 2 };
  const alerts = (SITE.alerts || []).slice().sort((a, b) => (rank[a.level] ?? 3) - (rank[b.level] ?? 3));
  const tag = { info: "Notice", delay: "Delay", closure: "Suspended" };
  $("svc-ok").hidden = alerts.length > 0;
  $("alerts-list").innerHTML = alerts.map((a) => {
    const m = modeById[a.mode];
    return `
    <article class="alert" data-level="${esc(a.level || "info")}">
      <span class="al-tag">${esc(tag[a.level] || tag.info)}</span>
      <div class="al-body"><p class="al-mode">${m ? bullet(m, "small") + esc(m.name) : "All services"}</p><h3>${esc(a.title)}</h3><p>${esc(a.text)}</p>${a.date ? `<p class="al-date">${esc(a.date)}</p>` : ""}</div>
    </article>`;
  }).join("");

  // ---- Network map viewer ----
  const mapCfg = SITE.map || {};
  if (mapCfg.image) {
    $("map-empty").hidden = true; $("mapv").hidden = false;
    const img = $("mapv-img"), view = $("mapv-view");
    img.src = mapCfg.image; img.alt = mapCfg.alt || "Network map";
    $("mz-open").href = mapCfg.image;
    let z = 1;
    const setZoom = (nz) => {
      nz = Math.max(1, Math.min(4, nz));
      const cx = (view.scrollLeft + view.clientWidth / 2) / (view.scrollWidth || 1);
      const cy = (view.scrollTop + view.clientHeight / 2) / (view.scrollHeight || 1);
      z = nz; img.style.width = (z * 100) + "%";
      view.scrollLeft = cx * view.scrollWidth - view.clientWidth / 2;
      view.scrollTop = cy * view.scrollHeight - view.clientHeight / 2;
      view.classList.toggle("zoomed", z > 1);
    };
    $("mz-in").addEventListener("click", () => setZoom(z * 1.5));
    $("mz-out").addEventListener("click", () => setZoom(z / 1.5));
    $("mz-fit").addEventListener("click", () => setZoom(1));
    let drag = null;
    view.addEventListener("pointerdown", (e) => { if (e.pointerType !== "mouse" || e.button !== 0) return; drag = { x: e.clientX, y: e.clientY, l: view.scrollLeft, t: view.scrollTop }; view.setPointerCapture(e.pointerId); view.classList.add("grab"); });
    view.addEventListener("pointermove", (e) => { if (!drag) return; view.scrollLeft = drag.l - (e.clientX - drag.x); view.scrollTop = drag.t - (e.clientY - drag.y); });
    const endDrag = () => { drag = null; view.classList.remove("grab"); };
    view.addEventListener("pointerup", endDrag); view.addEventListener("pointercancel", endDrag);
  }

  // ---- Trip planner ----
  const NET = SITE.network || { lines: [] };
  const lineById = {};
  NET.lines.forEach((l) => { lineById[l.id] = l; });
  const lum = (hex) => { const n = parseInt(hex.replace("#", ""), 16); const f = (v) => { v /= 255; return v <= 0.03928 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4); }; return 0.2126 * f(n >> 16) + 0.7152 * f((n >> 8) & 255) + 0.0722 * f(n & 255); };
  const lineBullet = (l, size) => {
    const m = modeById[l.mode] || { letter: "?", color: "#555" };
    const c = l.color || m.color;
    return `<span class="bullet ${size || ""}" style="--c:${esc(c)};--t:${lum(c) > 0.35 ? "#0f1e44" : "#ffffff"}" aria-hidden="true">${esc(l.letter || m.letter)}</span>`;
  };
  const stationSet = new Set();
  const atStation = {};
  NET.lines.forEach((l) => l.stops.forEach((s, i) => { stationSet.add(s); (atStation[s] = atStation[s] || []).push({ line: l.id, idx: i }); }));
  const stationList = Array.from(stationSet).sort();
  $("plan-sample").hidden = !NET.sample;
  if (!NET.lines.length) { $("planner").hidden = true; $("trip").innerHTML = `<p class="empty">The trip planner is coming soon.</p>`; }

  function findStation(text) {
    const t = text.trim().toLowerCase();
    if (!t) return null;
    const exact = stationList.find((s) => s.toLowerCase() === t);
    if (exact) return exact;
    const part = stationList.filter((s) => s.toLowerCase().includes(t));
    return part.length === 1 ? part[0] : null;
  }
  // ---- Stop picker (custom dropdown) ----
  function makeCombo(input, next) {
    const box = input.parentNode, list = box.querySelector(".combo-list"), btn = box.querySelector(".combo-btn");
    let shown = [], active = -1;
    const chips = (s) => {
      const seen = new Set(), out = [];
      (atStation[s] || []).forEach((a) => { const l = lineById[a.line], k = (l.letter || "") + l.color; if (!seen.has(k)) { seen.add(k); out.push(lineBullet(l, "small")); } });
      return out.join("");
    };
    const isOpen = () => !list.hidden;
    const setActive = (i) => {
      active = i;
      Array.from(list.children).forEach((li, n) => li.setAttribute("aria-selected", String(n === i)));
      if (i >= 0 && list.children[i]) { input.setAttribute("aria-activedescendant", list.children[i].id); list.children[i].scrollIntoView({ block: "nearest" }); }
      else input.removeAttribute("aria-activedescendant");
    };
    const close = () => { list.hidden = true; input.setAttribute("aria-expanded", "false"); setActive(-1); };
    const open = (filter) => {
      const q = (filter || "").trim().toLowerCase();
      shown = stationList.filter((s) => !q || s.toLowerCase().includes(q))
        .sort((a, b) => (b.toLowerCase().startsWith(q) - a.toLowerCase().startsWith(q)) || a.localeCompare(b));
      list.innerHTML = shown.length
        ? shown.map((s, n) => `<li role="option" id="${list.id}-${n}" data-i="${n}" aria-selected="false"><span class="co-name">${esc(s)}</span><span class="co-lines">${chips(s)}</span></li>`).join("")
        : `<li class="co-empty" role="presentation">No stops match what you typed.</li>`;
      list.hidden = false; input.setAttribute("aria-expanded", "true"); setActive(q && shown.length ? 0 : -1);
    };
    const choose = (s) => { input.value = s; close(); if (next && !next.value) next.focus(); else input.focus(); };
    input.addEventListener("input", () => open(input.value));
    input.addEventListener("focus", () => open(stationList.includes(input.value) ? "" : input.value));
    input.addEventListener("click", () => { if (!isOpen()) open(stationList.includes(input.value) ? "" : input.value); });
    input.addEventListener("keydown", (e) => {
      if (e.key === "ArrowDown") { e.preventDefault(); if (!isOpen()) open(""); else setActive(Math.min(active + 1, shown.length - 1)); }
      else if (e.key === "ArrowUp") { e.preventDefault(); if (isOpen()) setActive(Math.max(active - 1, 0)); }
      else if (e.key === "Enter" && isOpen() && active >= 0) { e.preventDefault(); choose(shown[active]); }
      else if (e.key === "Escape" && isOpen()) { e.preventDefault(); close(); }
      else if (e.key === "Tab") close();
    });
    list.addEventListener("mousedown", (e) => { e.preventDefault(); const li = e.target.closest("li[data-i]"); if (li) choose(shown[+li.dataset.i]); });
    btn.addEventListener("mousedown", (e) => { e.preventDefault(); if (isOpen()) close(); else { input.focus(); open(""); } });
    input.addEventListener("blur", close);
  }
  makeCombo($("plan-from"), $("plan-to"));
  makeCombo($("plan-to"), null);

  const CHANGE_COST = 4;
  function route(from, to) {
    const key = (s, l) => s + "|" + l;
    const dist = {}, prev = {}, open = [];
    (atStation[from] || []).forEach((a) => { dist[key(from, a.line)] = 0; open.push({ s: from, l: a.line, d: 0 }); });
    const done = {};
    let end = null;
    while (open.length) {
      open.sort((a, b) => a.d - b.d);
      const cur = open.shift(), k = key(cur.s, cur.l);
      if (done[k]) continue; done[k] = true;
      if (cur.s === to) { end = cur; break; }
      const line = lineById[cur.l], i = line.stops.indexOf(cur.s);
      const relax = (s, l, cost) => { const nk = key(s, l); if (done[nk]) return; const nd = cur.d + cost; if (dist[nk] === undefined || nd < dist[nk]) { dist[nk] = nd; prev[nk] = k; open.push({ s, l, d: nd }); } };
      if (i > 0) relax(line.stops[i - 1], cur.l, 1);
      if (i < line.stops.length - 1) relax(line.stops[i + 1], cur.l, 1);
      (atStation[cur.s] || []).forEach((a) => { if (a.line !== cur.l) relax(cur.s, a.line, CHANGE_COST); });
    }
    if (!end) return null;
    const path = []; let k = key(end.s, end.l);
    while (k) { const p = k.split("|"); path.unshift({ s: p[0], l: p[1] }); k = prev[k]; }
    const legs = [];
    path.forEach((p) => {
      const last = legs[legs.length - 1];
      if (last && last.line === p.l) { last.to = p.s; last.stops += 1; }
      else legs.push({ line: p.l, from: p.s, to: p.s, stops: 0 });
    });
    return legs.filter((l) => l.stops > 0);
  }
  function showTrip(from, to) {
    const out = $("trip");
    if (from === to) { out.innerHTML = `<p class="trip-msg">You're already there. Pick two different stops.</p>`; return; }
    const legs = route(from, to);
    if (!legs) { out.innerHTML = `<p class="trip-msg">We couldn't find a route between those stops. They may not be connected yet.</p>`; return; }
    const total = legs.reduce((n, l) => n + l.stops, 0);
    const changes = legs.length - 1;
    const items = legs.map((leg, i) => {
      const line = lineById[leg.line];
      const a = line.stops.indexOf(leg.from), b = line.stops.indexOf(leg.to);
      const toward = b > a ? line.stops[line.stops.length - 1] : line.stops[0];
      const change = i > 0 ? `<li class="chg"><span>Change at <strong>${esc(leg.from)}</strong></span></li>` : "";
      return `${change}<li class="leg">${lineBullet(line)}<div><h3>${esc(line.name)} <span class="toward">toward ${esc(toward)}</span></h3><p>${esc(leg.from)} to ${esc(leg.to)}, ${leg.stops} ${leg.stops === 1 ? "stop" : "stops"}</p></div></li>`;
    }).join("");
    out.innerHTML = `<p class="trip-sum"><strong>${esc(from)}</strong> to <strong>${esc(to)}</strong>: ${total} ${total === 1 ? "stop" : "stops"}, ${changes === 0 ? "no changes" : changes === 1 ? "1 change" : changes + " changes"}</p><ol class="legs">${items}</ol>`;
  }
  $("planner").addEventListener("submit", (e) => {
    e.preventDefault();
    const f = findStation($("plan-from").value), t = findStation($("plan-to").value);
    if (!f || !t) { $("trip").innerHTML = `<p class="trip-msg">We couldn't find ${!f && !t ? "either stop" : !f ? "the starting stop" : "the destination"}. Pick a stop from the list.</p>`; return; }
    $("plan-from").value = f; $("plan-to").value = t;
    showTrip(f, t);
  });
  $("plan-swap").addEventListener("click", () => { const a = $("plan-from").value; $("plan-from").value = $("plan-to").value; $("plan-to").value = a; });

  // ---- Regional rail ----
  $("regional-name").textContent = SITE.regional.name;
  $("regional-text").innerHTML = SITE.regional.text.map((p) => `<p>${esc(p)}</p>`).join("");
  $("fleet-list").innerHTML = SITE.regional.fleet.map((f) => `
    <article><div><h3>${esc(f.name)}</h3><p class="role">${esc(f.role)}</p></div><p>${esc(f.description)}</p></article>`).join("");

  // ---- Ride, news, gallery, rules, about, team, jobs ----
  $("ride-steps").innerHTML = SITE.ride.map((s) => `<li>${s}</li>`).join("");
  $("news-list").innerHTML = SITE.news.map((n) => `
    <li class="${n.highlight ? "hl" : ""}"><span class="when">${esc(n.date)}</span>
    <div><h3>${esc(n.title)}${n.highlight ? '<span class="pill">New</span>' : ""}</h3><p>${esc(n.text)}</p></div></li>`).join("");
  $("gallery-list").innerHTML = SITE.gallery.length
    ? SITE.gallery.map((g) => `<figure class="shot"><a href="${esc(g.src)}" target="_blank" rel="noopener"><img src="${esc(g.src)}" alt="${esc(g.caption || "Pacificana screenshot")}" loading="lazy"></a>${g.caption ? `<figcaption>${esc(g.caption)}</figcaption>` : ""}</figure>`).join("")
    : `<p class="empty">Screenshots are coming soon.</p>`;
  $("rules-list").innerHTML = SITE.rules.map((r) => `<li>${esc(r)}</li>`).join("");
  $("about-text").innerHTML = SITE.about.map((p) => `<p>${esc(p)}</p>`).join("");
  $("facts").innerHTML = Object.entries(SITE.facts).map(([k, v]) => `<div><dt>${esc(k)}</dt><dd>${esc(v)}</dd></div>`).join("");
  if (SITE.team.length) {
    $("team").hidden = false; $("nav-team").hidden = false;
    $("team-list").innerHTML = SITE.team.map((m) => `<li><strong>${esc(m.name)}</strong><span>${esc(m.role)}</span></li>`).join("");
  }
  $("jobs-intro").textContent = SITE.jobs.intro;
  $("jobs-apply").href = SITE.jobs.applyUrl;
  $("jobs-list").innerHTML = SITE.jobs.positions.map((j) => `<li><h3>${esc(j.title)}</h3><p>${esc(j.description)}</p></li>`).join("");

  // ---- Live status ----
  function setStatus(kind, text) { $("status").className = "status " + kind; $("status-text").textContent = text; }
  try {
    fetch("https://api.mcsrvstat.us/3/" + encodeURIComponent(address)).then((r) => r.json()).then((d) => {
      if (d && d.online) setStatus("online", "Online" + (d.players && typeof d.players.online === "number" ? ", " + d.players.online + " playing" : ""));
      else if (d && d.online === false) setStatus("offline", "Offline");
      else setStatus("unknown", "Status unavailable");
    }).catch(() => setStatus("unknown", "Status unavailable"));
  } catch (e) { setStatus("unknown", "Status unavailable"); }
  try {
    fetch("https://discord.com/api/v10/invites/" + encodeURIComponent(SITE.discord.code) + "?with_counts=true").then((r) => r.json()).then((d) => {
      if (d && d.approximate_member_count) $("discord-counts").textContent = `${d.approximate_presence_count || 0} online, ${d.approximate_member_count} members in the Discord`;
    }).catch(() => {});
  } catch (e) { /* ignore */ }

  // ---- Train rolls in when the regional rail banner scrolls into view ----
  const shore = document.querySelector(".shore");
  if (shore && !reduce && "IntersectionObserver" in window) {
    shore.classList.add("wait");
    new IntersectionObserver((es, io) => es.forEach((e) => { if (e.isIntersecting) { shore.classList.add("go"); io.disconnect(); } }), { threshold: 0.35 }).observe(shore);
  }

  // ---- Current section in nav ----
  const links = Array.from(document.querySelectorAll(".nav a"));
  const byId = {}; links.forEach((a) => { byId[a.getAttribute("href").slice(1)] = a; });
  if ("IntersectionObserver" in window) {
    const io = new IntersectionObserver((es) => es.forEach((e) => {
      if (!e.isIntersecting) return;
      links.forEach((a) => a.removeAttribute("aria-current"));
      const a = byId[e.target.id];
      if (a) {
        a.setAttribute("aria-current", "true");
        const nav = a.parentNode;
        if (nav.scrollWidth > nav.clientWidth) { try { nav.scrollTo({ left: a.offsetLeft - 60, behavior: "smooth" }); } catch (x) { /* ignore */ } }
      }
    }), { rootMargin: "-30% 0px -60% 0px" });
    Object.keys(byId).forEach((id) => { const el = $(id); if (el) io.observe(el); });
  }
})();
