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

  const PAGES = [['index.html', '宏观环境'], ['funnel.html', '筛选漏斗'], ['table.html', '数据表'], ['pool.html', '股票池']];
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
  const WF = 'https://github.com/crazyforsashimi/mispricing-radar/actions/workflows/intraday.yml';
  function trial(D) {
    const mode = D.intraday
      ? `<div style="display: flex; flex-direction: column; gap: 2px;"><span style="font-weight: 700; color: #1F3F9E;">盘中快照 · 价格截至 ${D.intraday} 美东（约 15 分钟延迟）</span><span>分级是临时结果，不改动前瞻记录、不发邮件；收盘后的正式扫描会覆盖。</span></div>`
      : `<div style="display: flex; flex-direction: column; gap: 2px;"><span style="font-weight: 700; color: #15171C;">收盘数据 · ${D.asof}</span><span>每个交易日收盘后自动更新；盘中想看最新价可手动刷新。</span></div>`;
    const bar = `<div style="background: ${D.intraday ? '#E8EEFC' : '#FFFFFF'}; border: 1px solid ${D.intraday ? '#C3D2F7' : '#E3E1DA'}; border-radius: 8px; padding: 10px 16px; font-size: 13px; line-height: 1.6; color: #3F4656; display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 10px 20px;">
${mode}
<div style="display: flex; align-items: center; gap: 12px; flex-wrap: wrap;">
<span style="font-size: 12px; color: #5B6070;">需登录 GitHub，点 Run workflow，约 2 分钟后刷新本页</span>
<a href="${WF}" target="_blank" rel="noopener" style="text-decoration: none; background: #15171C; color: #FFFFFF; border-radius: 999px; padding: 8px 16px; font-weight: 600; white-space: nowrap;">↻ 盘中刷新</a>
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

  function page(active, render) {
    fetch('data.json?' + Date.now()).then((r) => r.json()).then((D) => {
      D.rows.forEach((r) => { r.rank = RANK[r.tier]; });
      const app = document.getElementById('app');
      app.innerHTML = `<div style="font-family: Inter, 'Noto Sans SC', system-ui, sans-serif; color: ${C.ink}; background: ${C.bg}; min-height: 100vh; padding: 32px 32px 64px; box-sizing: border-box;">
<div id="main" style="max-width: 1360px; margin: 0 auto; display: flex; flex-direction: column; gap: 28px;"></div></div>`;
      render(document.getElementById('main'), D);
    }).catch((e) => {
      document.getElementById('app').innerHTML = `<div style="padding:40px;font-family:sans-serif;color:#8A4307;">数据加载失败：${esc(e.message)}</div>`;
    });
  }

  window.R = { C, MONO, esc, nz, fx, pc, pp, minus, nav, header, trial, footer, RANK, tierStyle, tierLabel, tierKind, tag, dossier, attachHover, page };
})();
