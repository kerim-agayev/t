// Period-art collage on aged paper (HTML). Board is 1920x1080 virtual px; view [cx, cy, zoom] moves over it.
// Item: { id, img, x, y, w, rot, cap, credit } | { id, quote, src, x, y, w, rot } | { id, note, x, y, w, cls }
//   op: drop-in 0..1, hl: marker highlight 0..1 for <mark> spans, tag: 'LEGEND' | 'RECONSTRUCTION' stamp.
const CSS = `
#paper{position:fixed;inset:0;overflow:hidden;display:none;background:#cbb489}
#paper .bd{position:absolute;left:0;top:0;width:1920px;height:1080px;transform-origin:0 0}
#paper .bg{position:absolute;left:-400px;top:-300px;width:2720px;height:1680px}
#paper .it{position:absolute;transform-origin:50% 50%;box-sizing:border-box}
#paper .ph{background:#f3ead6;padding:14px 14px 10px;box-shadow:0 10px 30px rgba(40,20,5,.35),0 2px 4px rgba(40,20,5,.3)}
#paper .ph img{display:block;width:100%}
#paper .ph .c{font:24px Fell;color:#2a1c10;margin-top:8px;line-height:1.15}
#paper .ph .cr{font:500 14px Oswald;letter-spacing:.08em;color:#6a5640;margin-top:4px;text-transform:uppercase}
#paper .tape{position:absolute;width:120px;height:34px;background:rgba(240,226,180,.75);top:-16px;left:50%;margin-left:-60px;transform:rotate(-4deg);box-shadow:0 1px 2px rgba(0,0,0,.15)}
#paper .q{background:#f6eedb;padding:34px 40px 26px;font:40px/1.3 Fell;color:#22160c;box-shadow:0 10px 30px rgba(40,20,5,.3)}
#paper .q .s{font:500 19px Oswald;letter-spacing:.12em;color:#8a3a1a;margin-top:18px;text-transform:uppercase}
#paper mark{background:linear-gradient(#e8b04a,#e8b04a) no-repeat 0 85%;background-size:0% 45%;color:inherit;padding:0 2px}
#paper .n{text-align:center;font:500 46px Oswald;letter-spacing:.14em;color:#22160c;text-transform:uppercase}
#paper .n i{display:block;font:40px Fell;letter-spacing:0;text-transform:none;color:#5a3a1a;font-style:normal}
#paper .big{font:96px Fell;color:#22160c;letter-spacing:0}
#paper .stamp{position:absolute;right:-14px;top:-30px;font:600 28px Oswald;letter-spacing:.16em;color:#9a2a1a;border:3px solid #9a2a1a;padding:4px 12px;transform:rotate(6deg);background:rgba(246,238,219,.85)}
`;

export function paperLayer() {
  const st = document.createElement('style'); st.textContent = CSS; document.head.appendChild(st);
  const root = document.createElement('div'); root.id = 'paper';
  const bd = document.createElement('div'); bd.className = 'bd'; root.appendChild(bd);
  // aged paper background: noise + stains, drawn once
  const c = document.createElement('canvas'); c.width = 1360; c.height = 840; const g = c.getContext('2d');
  const r = g.createRadialGradient(680, 420, 100, 680, 420, 900); r.addColorStop(0, '#e2cfa4'); r.addColorStop(0.7, '#c9ad7c'); r.addColorStop(1, '#8a6a40');
  g.fillStyle = r; g.fillRect(0, 0, 1360, 840);
  for (let i = 0; i < 9000; i++) { g.fillStyle = `rgba(${90 + (i % 50)},${60 + (i % 30)},30,${0.02 + (i % 5) * 0.01})`; g.fillRect((i * 7919) % 1360, (i * 104729) % 840, 1 + (i % 3), 1 + (i % 2)); }
  for (let i = 0; i < 18; i++) { g.strokeStyle = `rgba(110,70,30,${0.05 + (i % 3) * 0.03})`; g.lineWidth = 2; g.beginPath(); g.arc((i * 337) % 1360, (i * 211) % 840, 30 + (i * 13) % 80, 0, 7); g.stroke(); }
  const bg = document.createElement('img'); bg.className = 'bg'; bg.src = c.toDataURL('image/jpeg', 0.9); bd.appendChild(bg);
  document.body.insertBefore(root, document.getElementById('ui'));
  const els = new Map();
  const make = (it) => {
    const d = document.createElement('div'); d.className = 'it';
    if (it.img) d.innerHTML = `<div class="ph"><img src="${it.img}">${it.cap ? `<div class="c">${it.cap}</div>` : ''}${it.credit ? `<div class="cr">${it.credit}</div>` : ''}</div><div class="tape"></div>`;
    else if (it.quote) d.innerHTML = `<div class="q">${it.quote}${it.src ? `<div class="s">${it.src}</div>` : ''}</div>`;
    else d.innerHTML = `<div class="n ${it.cls || ''}">${it.note}</div>`;
    if (it.tag) d.insertAdjacentHTML('beforeend', `<div class="stamp">${it.tag}</div>`);
    bd.appendChild(d); return d;
  };
  return {
    show(on) { root.style.display = on ? 'block' : 'none'; },
    render({ view = [960, 540, 1], items = [] }) {
      const W = innerWidth, H = innerHeight, k = Math.min(W / 1920, H / 1080) * view[2];
      bd.style.transform = `translate(${W / 2 - view[0] * k}px,${H / 2 - view[1] * k}px) scale(${k})`;
      const used = new Set();
      for (const it of items) {
        const key = it.id + '|' + (it.img || it.quote || it.note);
        used.add(key);
        let d = els.get(key); if (!d) { d = make(it); els.set(key, d); }
        const op = Math.max(0, Math.min(1, it.op ?? 1));
        d.style.display = op > 0 ? 'block' : 'none';
        d.style.left = it.x + 'px'; d.style.top = it.y + 'px'; d.style.width = (it.w || 600) + 'px';
        d.style.opacity = op;
        d.style.transform = `translate(-50%,-50%) translateY(${(1 - op) * -30}px) rotate(${it.rot || 0}deg) scale(${1 + (1 - op) * 0.06})`;
        d.querySelectorAll('mark').forEach((m) => { m.style.backgroundSize = `${Math.round((it.hl ?? 0) * 100)}% 45%`; });
      }
      for (const [key, d] of els) if (!used.has(key)) d.style.display = 'none';
    },
  };
}
