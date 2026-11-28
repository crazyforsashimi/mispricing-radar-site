/* 错价机会雷达 · 公共部分：数据加载、导航、页头、样式与格式化。样式取自 claude.ai 设计稿。 */
(function () {
  const C = {
    ink: '#15171C', ink2: '#3F4656', mute: '#5B6070', faint: '#8A8F9C', line: '#E3E1DA', line2: '#EEECE6',
    bg: '#F6F5F1', card: '#FFFFFF', soft: '#FAFAF7', blue: '#1F4FD1', blueInk: '#1F3F9E', blueSoft: '#E8EEFC',
    blueLine: '#C3D2F7', warnBg: '#FCEFE3', warnInk: '#8A4307', warnLine: '#F0C9A3', orange: '#B4570A', drain: '#C8650F',
    neu: '#ECEDF1', chip: '#C9CCD4'
  };
  const MONO = "font-family: 'IBM Plex Mono', monospace;";
  const esc = (s) => String(s == null ? '' : s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const nz = (v) => v != null && isFinite(v);
  const minus = (s) => String(s).replace(/-/g, '−');
  const fx = (v, d = 1, sign = false) => nz(v) ? minus((sign && v > 0 ? '+' : '') + v.toFixed(d)) : '—';
  const pc = (v, d = 0, sign = false) => nz(v) ? minus((sign && v > 0 ? '+' : '') + (v * 100).toFixed(d) + '%') : '—';
  const pp = (v, d = 1, sign = false) => nz(v) ? minus((sign && v > 0 ? '+' : '') + v.toFixed(d) + '%') : '—';

  const PAGES = [['index.html', '宏观环境'], ['funnel.html', '筛选漏斗'], ['table.html', '数据表'], ['pool.html', '股票池'], ['backtest.html', '历史回溯']];
  function nav(active) {
    return `<nav aria-label="页面导航" style="display: flex; flex-wrap: wrap; gap: 8px; font-size: 13px;">` +
      PAGES.map(([h, n]) => h === active
        ? `<a href="${h}" aria-current="page" style="text-decoration: none; color: #FFFFFF; background: ${C.ink}; border-radius: 999px; padding: 8px 16px; font-weight: 600;">${n}</a>`
        : `<a href="${h}" style="text-decoration: none; color: ${C.ink2}; border: 1px solid ${C.chip}; border-radius: 999px; padding: 8px 16px; background: #FFFFFF;">${n}</a>`).join('') +
      `</nav>`;
  }
  function header(o, D) {
    return `<header style="display: flex; flex-wrap: wrap; justify-content: space-between; align-items: flex-end; gap: 16px; border-bottom: 2px solid ${C.ink}; padding-bottom: 18px;">
<div style="display: flex; flex-direction: column; gap: 6px;">
<div style="font-size: 12px; letter-spacing: 0.12em; color: ${C.mute}; font-weight: 600;">${o.eyebrow}</div>
${o.titleHtml || `<h1 style="margin: 0; font-size: 34px; font-weight: 700; letter-spacing: -0.01em;">${o.title}</h1>`}
<div style="font-size: 14px; color: ${C.mute};">${o.sub || ''}</div>
</div>
${o.rightHtml || `<div style="display: flex; flex-direction: column; align-items: flex-end; gap: 6px;">
<div style="${MONO} font-size: 22px; font-weight: 600;">${D.intraday || D.asof}</div>
<div style="font-size: 12px; color: ${C.mute};">${D.intraday ? '盘中快照 · 美东时间' : (o.rightSub || '收盘后自动更新')}</div>
</div>`}
</header>`;
  }
  function trial(D) {
    const moves = (D.liveMoves || []);
    const mode = D.intraday
      ? `<div style="display: flex; flex-direction: column; gap: 2px;"><span style="font-weight: 700; color: #1F3F9E;">实时快照 · 价格截至 ${D.intraday} 美东（Massive，约 15 分钟延迟）</span><span>分级是在你的浏览器里临时重算的，只在本设备显示，不改动前瞻记录、不发邮件。${moves.length ? '相对收盘：' + moves.map(esc).join('、') : '相对收盘分级没有变化。'} <a href="#" data-live-clear style="font-weight: 600;">回到收盘数据</a></span></div>`
      : `<div style="display: flex; flex-direction: column; gap: 2px;"><span style="font-weight: 700; color: #15171C;">收盘数据 · ${D.asof}</span><span>每个交易日收盘后自动更新；盘中可以点右边按钮，用最新价重算。</span></div>`;
    const bar = `<div style="background: ${D.intraday ? '#E8EEFC' : '#FFFFFF'}; border: 1px solid ${D.intraday ? '#C3D2F7' : '#E3E1DA'}; border-radius: 8px; padding: 10px 16px; font-size: 13px; line-height: 1.6; color: #3F4656; display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 10px 20px;">
${mode}
<div style="display: flex; align-items: center; gap: 12px; flex-wrap: wrap;">
<span data-live-msg style="font-size: 12px; color: #5B6070;"></span>
<a href="#" data-live-key style="font-size: 12px; color: #5B6070;">API key</a>
<button type="button" data-live-go style="font: inherit; border: none; cursor: pointer; background: #15171C; color: #FFFFFF; border-radius: 999px; padding: 8px 16px; font-weight: 600; white-space: nowrap;">↻ 实时刷新</button>
</div></div>`;
    const t = D.trial ? `<div style="background: ${C.warnBg}; border: 1px solid ${C.warnLine}; color: #6B3608; border-radius: 8px; padding: 10px 16px; font-size: 13px; line-height: 1.6;">试运行：阈值仍在用全池长历史回测确认中，结论仅供研究，不是交易指令。生成于 ${D.generated}。</div>` : '';
    return bar + t;
  }
  function footer(D) {
    return `<div style="font-size: 12px; color: ${C.mute}; line-height: 1.6; border-top: 1px solid ${C.line}; padding-top: 14px;">数据：Massive（行情）· SEC EDGAR（财报）· FRED（宏观）。每个交易日收盘后自动更新。仅供研究，不构成投资建议。</div>`;
  }
  const RANK = { '无信号': 0, '波段': 1, '观察·等赔率': 2, '观察·等恐慌': 3, '候选': 4, '强候选': 5 };
  function tierKind(t) { return t === '强候选' ? 'strong' : t === '候选' ? 'cand' : t.indexOf('观察') === 0 ? 'watch' : t === '波段' ? 'swing' : 'none'; }
  function tierStyle(t, size = 13, pad = '3px 9px') {
    const base = `font-size: ${size}px; font-weight: 700; border-radius: 4px; padding: ${pad}; align-self: flex-start; white-space: nowrap; display: inline-block;`;
    const k = tierKind(t);
    if (k === 'strong') return base + ' background: #1F4FD1; color: #FFFFFF;';
    if (k === 'cand') return base + ' background: #E8EEFC; color: #1F3F9E; border: 1px solid #1F4FD1;';
    if (k === 'watch') return base + ' background: #ECEDF1; color: #3F4656;';
    if (k === 'swing') return base + ' background: #FCEFE3; color: #8A4307;';
    return base + ' background: #FFFFFF; color: #5B6070; border: 1px solid #C9CCD4;';
  }
  const tierLabel = (t) => t.replace('·', ' · ');
  function tag(kind) {
    const base = 'font-size: 12px; font-weight: 600; border-radius: 4px; padding: 2px 8px; align-self: flex-start; white-space: nowrap;';
    if (kind === 'warn') return base + ' background: #FCEFE3; color: #8A4307;';
    if (kind === 'ok') return base + ' background: #E8EEFC; color: #1F3F9E;';
    return base + ' background: #ECEDF1; color: #3F4656;';
  }
  const dossier = (t) => `dossier.html?t=${encodeURIComponent(t)}`;

  /* 悬停读数：给 svg 上的折线加十字线、圆点与浮层。series: [{v, color, name, fmt}] */
  function attachHover(svg, host, dates, series, geo) {
    const NS = 'http://www.w3.org/2000/svg';
    const mk = (tag, a) => { const e = document.createElementNS(NS, tag); for (const k in a) e.setAttribute(k, a[k]); return e; };
    const cross = mk('line', { y1: geo.top, y2: geo.bottom, stroke: '#8A8F9C', 'stroke-width': 1, visibility: 'hidden' });
    svg.appendChild(cross);
    const dots = series.map((s) => { const c = mk('circle', { r: 4, fill: s.color, stroke: '#FFFFFF', 'stroke-width': 2, visibility: 'hidden' }); svg.appendChild(c); return c; });
    const hit = mk('rect', { x: geo.left, y: geo.top, width: geo.right - geo.left, height: geo.bottom - geo.top, fill: 'transparent' });
    svg.appendChild(hit);
    host.style.position = 'relative';
    const tip = document.createElement('div');
    tip.style.cssText = 'position:absolute;pointer-events:none;background:#FFFFFF;border:1px solid #E3E1DA;border-radius:8px;padding:7px 10px;font-size:12px;box-shadow:0 4px 14px rgba(21,23,28,.08);display:none;z-index:3;white-space:nowrap;';
    host.appendChild(tip);
    const n = dates.length;
    const move = (ev) => {
      const r = svg.getBoundingClientRect(), vb = svg.viewBox.baseVal;
      const px = vb.x + (ev.clientX - r.left) * vb.width / r.width;
      const i = Math.max(0, Math.min(n - 1, Math.round((px - geo.left) / (geo.right - geo.left) * (n - 1))));
      const x = geo.x(i);
      cross.setAttribute('x1', x); cross.setAttribute('x2', x); cross.setAttribute('visibility', 'visible');
      tip.textContent = '';
      const d = document.createElement('div'); d.style.color = '#5B6070'; d.style.marginBottom = '3px'; d.textContent = dates[i]; tip.appendChild(d);
      series.forEach((s, k) => {
        const v = s.v[i];
        if (nz(v)) { dots[k].setAttribute('cx', x); dots[k].setAttribute('cy', geo.y(v)); dots[k].setAttribute('visibility', 'visible'); }
        else dots[k].setAttribute('visibility', 'hidden');
        const row = document.createElement('div'); row.style.cssText = 'display:flex;align-items:center;gap:8px;line-height:1.7;';
        const key = document.createElement('span'); key.style.cssText = `display:inline-block;width:14px;border-top:2px ${s.dash ? 'dashed' : 'solid'} ${s.color};`;
        const b = document.createElement('b'); b.style.cssText = "font-family:'IBM Plex Mono',monospace;font-weight:600;"; b.textContent = nz(v) ? s.fmt(v) : '—';
        const nm = document.createElement('span'); nm.style.color = '#5B6070'; nm.textContent = s.name || '';
        row.append(key, b, nm); tip.appendChild(row);
      });
      tip.style.display = 'block';
      const sx = (x - vb.x) * r.width / vb.width, tw = tip.offsetWidth;
      tip.style.left = (sx + 12 + tw > r.width ? sx - 12 - tw : sx + 12) + 'px';
      tip.style.top = '0px';
    };
    hit.addEventListener('pointermove', move); hit.addEventListener('pointerdown', move);
    hit.addEventListener('pointerleave', () => { cross.setAttribute('visibility', 'hidden'); dots.forEach((d) => d.setAttribute('visibility', 'hidden')); tip.style.display = 'none'; });
  }


  /* ---------------- 实时刷新：浏览器直接拉 Massive 快照并按同一套规则重算 ----------------
     API key 只存在本设备浏览器（localStorage 'massive_key'，与旧信号工具共用），不上传、不进仓库。 */
  const LIVE_KEY = 'radar_live_v1', API = 'https://api.polygon.io';
  const getKey = () => (localStorage.getItem('massive_key') || '').trim();
  function keyDialog(onSave) {
    const bg = document.createElement('div');
    bg.style.cssText = 'position:fixed;inset:0;background:rgba(21,23,28,.45);z-index:50;display:flex;align-items:center;justify-content:center;padding:16px;';
    bg.innerHTML = `<div style="background:#FFFFFF;border-radius:12px;padding:22px 24px;max-width:460px;width:100%;font-family:Inter,'Noto Sans SC',sans-serif;color:#15171C;display:flex;flex-direction:column;gap:12px;">
<div style="font-size:16px;font-weight:700;">输入 Massive API key</div>
<div style="font-size:12px;color:#5B6070;line-height:1.6;">仅保存在<b>本设备浏览器</b>（localStorage），不上传、不进仓库；和旧信号工具共用同一个 key。</div>
<input type="password" autocomplete="off" style="font:inherit;font-size:14px;border:1px solid #C9CCD4;border-radius:8px;padding:10px 12px;" placeholder="Massive / Polygon API key">
<div style="display:flex;gap:10px;justify-content:flex-end;">
<button data-x style="font:inherit;border:1px solid #C9CCD4;background:#FFFFFF;border-radius:999px;padding:8px 16px;cursor:pointer;">取消</button>
<button data-ok style="font:inherit;border:none;background:#15171C;color:#FFFFFF;border-radius:999px;padding:8px 16px;font-weight:600;cursor:pointer;">保存</button></div></div>`;
    document.body.appendChild(bg);
    const inp = bg.querySelector('input'); inp.value = getKey(); inp.focus();
    const close = () => bg.remove();
    bg.querySelector('[data-x]').onclick = close;
    bg.onclick = (e) => { if (e.target === bg) close(); };
    const ok = () => { const k = inp.value.trim(); if (!k) return; localStorage.setItem('massive_key', k); close(); onSave && onSave(); };
    bg.querySelector('[data-ok]').onclick = ok;
    inp.onkeydown = (e) => { if (e.key === 'Enter') ok(); };
  }

  function levels(row, cy, T, relax) {
    const h = relax ? T.hyst : { v: 0, dd: 0, rsi: 0, odds: 0 };
    const { pct, dd, rsi, odds } = row;
    const v = !nz(pct) ? NaN : pct <= T.v_ok + h.v ? 2 : pct <= T.v_part + h.v ? 1 : 0;
    const rl = (cy ? T.rsi_cyc : T.rsi_core) + h.rsi;
    const p = !nz(dd) ? 0 : (dd <= T.dd_ok + h.dd && rsi < rl) ? 2 : dd <= T.dd_part + h.dd ? 1 : 0;
    const o = !nz(odds) ? NaN : odds >= T.o_ok - h.odds ? 2 : odds >= T.o_part - h.odds ? 1 : 0;
    return { v, p, o };
  }
  const TIERS = ['无信号', '波段', '观察·等赔率', '观察·等恐慌', '候选', '强候选'];
  function rawTier(row, cy, q, T, relax) {
    const { v, p, o } = levels(row, cy, T, relax);
    if (isNaN(v)) return '无信号';
    let k;
    if (q === '达标' && v === 2 && p === 2 && o === 2) k = 5;
    else if (v >= 1 && p >= 1 && !(o < 1) && !isNaN(o) && !(cy && p < 2)) k = 4;
    else if (v >= 1 && (p === 0 || (cy && p < 2))) k = 3;
    else if (v >= 1 && p >= 1) k = 2;
    else if (p >= 1) k = 1;
    else k = 0;
    if (q !== '达标' && k === 5) k = 4;
    if (q === '缺失' && k > 4) k = 4;
    return TIERS[k];
  }
  function rsiOf(c, n = 14) {
    const a = 1 / n; let up = null, dn = null;
    for (let i = 1; i < c.length; i++) {
      if (!nz(c[i]) || !nz(c[i - 1])) continue;
      const d = c[i] - c[i - 1], g = Math.max(d, 0), l = Math.max(-d, 0);
      if (up === null) { up = g; dn = l; } else { up = (1 - a) * up + a * g; dn = (1 - a) * dn + a * l; }
    }
    return dn === 0 ? 100 : 100 - 100 / (1 + up / dn);
  }
  const STATE = { 2: '达标', 1: '部分', 0: '未达标' };
  function recompute(D, L, prices) {
    const T = D.thresholds, veto = D.macro.veto, moves = [], out = {};
    const spy = L.spy.slice(); if (prices.SPY) { if (prices._replace) spy[spy.length - 1] = prices.SPY; else spy.push(prices.SPY); }
    D.rows.forEach((r) => {
      const lv = L.rows[r.ticker], p = prices[r.ticker];
      if (!lv || !nz(p)) return;
      const replace = prices._replace;
      const c = lv.c.slice(); if (replace) c[c.length - 1] = p; else c.push(p);
      const n = c.length, last = c[n - 1];
      const hi = Math.max(...c.slice(-252).filter(nz)), ma = c.slice(-200).filter(nz);
      const o = { px: last, dd: (last / hi - 1) * 100, rsi: rsiOf(c), ret20: (last / c[n - 21] - 1) * 100,
        ma200: (last / (ma.reduce((x, y) => x + y, 0) / ma.length) - 1) * 100 };
      const r60 = last / c[n - 61] - 1, s60 = spy[spy.length - 1] / spy[spy.length - 61] - 1;
      o.ret60 = r60; o.spy60 = s60; o.excess = nz(lv.beta) ? r60 - lv.beta * s60 : r.excess;
      if (nz(lv.eps)) {
        o.pe = last / lv.eps; o.eps = lv.eps;
        const w = (replace ? lv.pe.slice(0, -1) : lv.pe.slice(1)).filter(nz); w.push(o.pe);
        if (w.length >= 250) {
          o.pct = w.filter((x) => x < o.pe).length / w.length * 100 + w.filter((x) => x === o.pe).length / w.length * 50;
          const s = w.slice().sort((x, y) => x - y), m = s.length;
          o.pe_med = m % 2 ? s[(m - 1) / 2] : (s[m / 2 - 1] + s[m / 2]) / 2;
          const pos = (m - 1) * (r.up_q ?? T.up_q ?? 0.5), lo = Math.floor(pos);
          o.pe_tgt = s[lo] + (s[Math.min(lo + 1, m - 1)] - s[lo]) * (pos - lo);
        } else { o.pct = null; o.pe_med = null; o.pe_tgt = null; }
        o.up = nz(o.pe_tgt) ? o.pe_tgt / o.pe - 1 : null;
        o.odds = nz(o.up) ? o.up / -r.down : null;
      } else { o.pe = r.pe; o.pct = r.pct; o.pe_med = r.pe_med; o.pe_tgt = r.pe_tgt; o.up = r.up; o.odds = r.odds; }
      const row = { ...r, ...o };
      const strict = rawTier(row, r.cyc, r.quality, T, false);
      const official = r.tier;   // 收盘时的正式分级 = 滞后带的“上一档”
      let tier = strict;
      if (RANK[official] >= 4 && RANK[strict] < RANK[official] && RANK[rawTier(row, r.cyc, r.quality, T, true)] >= RANK[official]) tier = official;
      const held = tier !== strict;
      if (veto && RANK[tier] > 0) tier = TIERS[RANK[tier] - 1];
      const lvl = levels(row, r.cyc, T, false);
      Object.assign(o, { tier, strict, held, v2: isNaN(lvl.v) ? '缺失' : STATE[lvl.v], v3: STATE[lvl.p], v5: isNaN(lvl.o) ? '缺失' : STATE[lvl.o] });
      if (tier !== official && (RANK[tier] >= 4 || RANK[official] >= 4)) moves.push(`${r.ticker} ${official}→${tier}`);
      out[r.ticker] = o;
    });
    return { out, moves };
  }
  async function liveRefresh(D) {
    const key = getKey();
    if (!key) { keyDialog(() => liveRefresh(D)); return; }
    const msg = (t) => document.querySelectorAll('[data-live-msg]').forEach((e) => { e.textContent = t; });
    msg('正在获取最新价…');
    try {
      const L = await fetch('live.json?' + D.generated).then((r) => r.json());
      const names = Object.keys(L.rows).concat(['SPY']);
      const prices = {}; let latest = 0;
      for (let i = 0; i < names.length; i += 50) {
        const url = `${API}/v2/snapshot/locale/us/markets/stocks/tickers?tickers=${encodeURIComponent(names.slice(i, i + 50).join(','))}&apiKey=${encodeURIComponent(key)}`;
        const res = await fetch(url);
        if (res.status === 401 || res.status === 403) { msg('API key 无效或无权限'); keyDialog(() => liveRefresh(D)); return; }
        if (!res.ok) throw new Error('HTTP ' + res.status);
        const j = await res.json();
        (j.tickers || []).forEach((x) => {
          const p = (x.min && x.min.c) || (x.day && x.day.c) || (x.lastTrade && x.lastTrade.p);
          if (p) prices[x.ticker] = p;
          if (x.updated) latest = Math.max(latest, x.updated / 1e6);
        });
      }
      if (Object.keys(prices).length < names.length * 0.9) throw new Error(`只拿到 ${Object.keys(prices).length}/${names.length} 只的价格`);
      const et = new Date(latest || Date.now()).toLocaleString('sv-SE', { timeZone: 'America/New_York' }).slice(0, 16);
      prices._replace = et.slice(0, 10) <= L.asof;   // 快照仍是已入库的那个交易日：替换最后一天，而不是新增
      const { out, moves } = recompute(D, L, prices);
      localStorage.setItem(LIVE_KEY, JSON.stringify({ base: D.generated, time: et, rows: out, moves }));
      location.reload();
    } catch (e) { msg('刷新失败：' + e.message); }
  }
  function applyLive(D) {
    try {
      const s = JSON.parse(localStorage.getItem(LIVE_KEY) || 'null');
      if (!s || s.base !== D.generated) return;   // 有了新的收盘数据，旧的实时结果作废
      D.rows.forEach((r) => { if (s.rows[r.ticker]) Object.assign(r, s.rows[r.ticker]); });
      D.intraday = s.time; D.liveMoves = s.moves || [];
    } catch (e) { /* 忽略损坏的缓存 */ }
  }
  function wireLive(D) {
    document.addEventListener('click', (e) => {
      const t = e.target.closest('[data-live-go],[data-live-key],[data-live-clear]');
      if (!t) return;
      e.preventDefault();
      if (t.hasAttribute('data-live-go')) liveRefresh(D);
      else if (t.hasAttribute('data-live-key')) keyDialog();
      else { localStorage.removeItem(LIVE_KEY); location.reload(); }
    });
  }

  function page(active, render) {
    fetch('data.json?' + Date.now()).then((r) => r.json()).then((D) => {
      applyLive(D);
      D.rows.forEach((r) => { r.rank = RANK[r.tier]; });
      const app = document.getElementById('app');
      app.innerHTML = `<div style="font-family: Inter, 'Noto Sans SC', system-ui, sans-serif; color: ${C.ink}; background: ${C.bg}; min-height: 100vh; padding: 32px 32px 64px; box-sizing: border-box;">
<div id="main" style="max-width: 1360px; margin: 0 auto; display: flex; flex-direction: column; gap: 28px;"></div></div>`;
      render(document.getElementById('main'), D);
      wireLive(D);
    }).catch((e) => {
      document.getElementById('app').innerHTML = `<div style="padding:40px;font-family:sans-serif;color:#8A4307;">数据加载失败：${esc(e.message)}</div>`;
    });
  }

  window.R = { recompute, C, MONO, esc, nz, fx, pc, pp, minus, nav, header, trial, footer, RANK, tierStyle, tierLabel, tierKind, tag, dossier, attachHover, page };
})();
