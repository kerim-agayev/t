// Ekran katmanı (HTML): yazılar, çizgili etiketler, sağda katman göstergesi, yerleşim denetimi.
// Görüntüye altyazı yazılmaz (kanal kuralı); alt %15 boş kalır, altyazi.srt ayrı yüklenir.
// Her karede baslat(t) → yazi/etiket/katmanlar çağrıları → bitir(). Çağrılmayan öğe gizlenir.
import * as THREE from 'three';

const CSS = `
#ui{position:fixed;inset:0;pointer-events:none;font-family:"Segoe UI",Arial,sans-serif;color:#f6ead8}
#ui .o{position:absolute;box-sizing:border-box}
#ui svg{position:absolute;inset:0;width:100%;height:100%;overflow:visible}
.baslik{font-family:Georgia,"Times New Roman",serif;font-size:6.6vh;line-height:1.14;text-shadow:0 .25vh 1.4vh rgba(0,0,0,.85)}
.orta{font-family:Georgia,serif;font-size:4.7vh;line-height:1.2;text-shadow:0 .25vh 1.4vh rgba(0,0,0,.9)}
.kunye{font-weight:600;font-size:3.1vh;letter-spacing:.2em;color:#ffb55c;text-transform:uppercase;text-shadow:0 .2vh 1vh #000}
.buyuk{font-family:Georgia,serif;font-size:15vh;line-height:1;color:#ffb55c;text-shadow:0 .3vh 2vh rgba(0,0,0,.9)}
.not{font-size:3.4vh;line-height:1.3;text-shadow:0 .2vh 1vh #000}
.kart{font-family:Georgia,serif;font-size:4.2vh;line-height:1.35;padding:1.8vh 2.6vh;background:rgba(18,13,9,.9);border-radius:1vh;border:.22vh solid #6c5638;white-space:nowrap}
.kart b{color:#ffb55c;font-weight:normal}
.kart small{display:block;font-family:"Segoe UI",sans-serif;font-size:2.8vh;color:#cdbb9f;margin-top:.5vh}
.kart.kurgu{border-color:#9fc4e6}
.kart.tahmin{border-style:dashed;border-color:#f2e6c9}
.kart.secili{border-color:#ff8c1f;background:rgba(80,40,8,.92)}
.etiket{font-weight:600;font-size:3.4vh;line-height:1.25;padding:.9vh 1.6vh;background:rgba(18,13,9,.9);border-radius:.8vh;border:.28vh solid #c99a58;white-space:nowrap}
.etiket small{display:block;font-weight:400;font-size:2.5vh;color:#cdbb9f}
.etiket.k1857{border-color:#9fc4e6}
.etiket.kurgu{border-color:#9fc4e6}
.etiket.tahmin{border-style:dashed;border-color:#f2e6c9}
.etiket.cizim{border-color:#8d8378}
.etiket.sicak{border-color:#ff8c1f;box-shadow:0 0 1.6vh rgba(255,140,31,.45)}
.dip{background:rgba(18,13,9,.84);padding:.5vh 1.2vh;border-radius:.6vh}
.kapakyazi{font-family:"Segoe UI Black","Arial Black",Arial,sans-serif;font-weight:900;font-size:15.5vh;line-height:1.02;letter-spacing:-.01em;color:#fff;text-shadow:0 .5vh 0 #000,0 0 3vh #000,0 0 6vh rgba(0,0,0,.9)}
.kapakyazi b{color:#ff9a2e;font-weight:900}
.olcek{background:rgba(18,13,9,.9);border:.22vh solid #6c5638;border-radius:1vh;padding:1.6vh 2.2vh;width:30vw;text-align:left;font-size:2.9vh;line-height:1.25}
.olcek u{display:block;text-decoration:none;color:#cdbb9f;margin:.9vh 0 .4vh}
.olcek b{font-family:Georgia,serif;font-weight:normal;font-size:4.6vh;color:#ffb55c}
.olcek s{display:block;height:2.1vh;border-radius:1vh;background:#2b2118;overflow:hidden;text-decoration:none}
.olcek s i{display:block;height:100%;background:#ff9a2e}
.olcek s.tas i{background:#e6ddcc}
.olcek small{display:block;color:#cdbb9f;font-size:2.3vh;margin-top:1vh}
#karart{position:fixed;inset:0;background:#080503;pointer-events:none;opacity:0}
#goster{position:absolute;right:1.6vw;bottom:16.5vh;display:flex;flex-direction:column;gap:.9vh;align-items:stretch;width:19vw}
#goster div{display:flex;align-items:center;gap:1vh;background:rgba(18,13,9,.9);border-radius:.7vh;padding:.7vh 1.1vh;font-weight:700;font-size:2.4vh;letter-spacing:.05em}
#goster i{width:3.4vh;height:2.5vh;border-radius:.4vh;box-sizing:border-box;flex:none}
#goster small{display:block;font-weight:400;letter-spacing:0;font-size:2.0vh;color:#cdbb9f;white-space:nowrap}
`;

const KATMAN = {
  kanit: ['EVIDENCE', 'early written account', 'background:linear-gradient(135deg,#e0b878,#8a6430);border:.2vh solid #e0b878'],
  kurgu: ['RECONSTRUCTION', 'our model', 'background:rgba(159,196,230,.28);border:.28vh solid #bfe0ff'],
  kopya: ['REDRAWN', 'after CA f. 812r · not the original', 'background:linear-gradient(135deg,#e8d6b0,#9c7d52);border:.2vh solid #e8d6b0'],
  kaynak: ['SOURCE', 'published text, quoted', 'background:#3a2c20;border:.28vh solid #e0b878'],
  tahmin: ['GUESS', 'estimate or hypothesis', 'border:.28vh dashed #f2e6c9'],
  cizim: ['ILLUSTRATION', 'to explain an idea', 'background:#5d554c;border:.2vh solid #8d8378'],
};

export function arayuz({ camera }) {
  const stil = document.createElement('style');
  stil.textContent = CSS;
  document.head.appendChild(stil);
  const kok = document.createElement('div');
  kok.id = 'ui';
  document.body.appendChild(kok);
  const NS = 'http://www.w3.org/2000/svg';
  const svg = document.createElementNS(NS, 'svg');
  kok.appendChild(svg);
  const goster = document.createElement('div');
  goster.id = 'goster';
  kok.appendChild(goster);
  const denetim = new URLSearchParams(location.search).has('denetim');
  const ogeler = new Map();
  let t = 0, kullanilan = new Set(), cizgiler = [], disarida = [];

  function oge(id, sinif) {
    let o = ogeler.get(id);
    if (!o) {
      const d = document.createElement('div');
      kok.appendChild(d);
      o = { d, icerik: null, sinif: null };
      ogeler.set(id, o);
    }
    if (o.sinif !== sinif) { o.d.className = 'o ' + sinif; o.sinif = sinif; }
    return o;
  }
  const koy = (o, html) => { if (o.icerik !== html) { o.d.innerHTML = html; o.icerik = html; } };

  function yerlestir(o, x, y, hiza, kay = 0) {
    const s = o.d.style;
    s.left = (x * 100) + 'vw';
    s.top = (y * 100) + 'vh';
    const dx = hiza === 'sol' ? '0' : hiza === 'sag' ? '-100%' : '-50%';
    s.transform = `translate(${dx}, calc(-50% + ${kay}vh))`;
    if (s.width !== 'max-content') s.width = 'max-content';
  }

  return {
    baslat(an) { t = an; kullanilan = new Set(); cizgiler = []; disarida = []; },

    /** x,y ekran oranı (0..1). hiza: 'orta' | 'sol' | 'sag' */
    yazi(id, html, { x = 0.5, y = 0.5, sinif = 'not', opak = 1, hiza = 'orta', kay = 0, grup = null, renk = null } = {}) {
      if (opak <= 0.005) return;
      const o = oge(id, sinif);
      koy(o, html);
      yerlestir(o, x, y, hiza, kay);
      o.d.style.textAlign = hiza === 'sol' ? 'left' : hiza === 'sag' ? 'right' : 'center';
      o.d.style.color = renk || '';
      o.d.style.opacity = opak;
      o.d.style.display = '';
      o.grup = grup;
      kullanilan.add(id);
    },

    /** nokta: THREE.Vector3 (dünya). Kutu x,y'de durur, çizgi parçaya gider. */
    etiket(id, ad, nokta, { x, y, katman = 'kanit', opak = 1, alt: altMetin = '', sicak = false } = {}) {
      if (opak <= 0.005) return;
      this.yazi(id, ad + (altMetin ? `<small>${altMetin}</small>` : ''), { x, y, sinif: `etiket ${katman}${sicak ? ' sicak' : ''}`, opak });
      const p = nokta.clone().project(camera);
      cizgiler.push({ id, x: (p.x + 1) / 2 * innerWidth, y: (1 - p.y) / 2 * innerHeight, z: p.z, opak, katman, sicak });
    },

    katmanlar(liste) {
      const iz = liste.join(',');
      if (goster.dataset.iz === iz) return;
      goster.dataset.iz = iz;
      goster.innerHTML = liste.map((k) => { const [ad, acik, stl] = KATMAN[k]; return `<div class="o" data-k="${k}" style="position:static"><i style="${stl}"></i><span>${ad}<small>${acik}</small></span></div>`; }).join('');
    },

    bitir() {
      for (const [id, o] of ogeler) if (!kullanilan.has(id)) o.d.style.display = 'none';
      while (svg.firstChild) svg.firstChild.remove();
      const parcalar = [];
      for (const l of cizgiler) {
        const r = ogeler.get(l.id).d.getBoundingClientRect();
        const cx = r.left + r.width / 2, cy = r.top + r.height / 2;
        let ax = cx, ay = cy;                                  // çizgi kutunun en yakın kenarından çıkar
        if (l.x < r.left) ax = r.left; else if (l.x > r.right) ax = r.right;
        if (l.y < r.top) ay = r.top; else if (l.y > r.bottom) ay = r.bottom;
        if (ax !== cx && ay !== cy) ay = cy;
        const renk = l.sicak ? '#ff8c1f' : l.katman === 'kurgu' || l.katman === 'k1857' ? '#bfe0ff' : l.katman === 'tahmin' ? '#f2e6c9' : l.katman === 'cizim' ? '#b8aea2' : '#e0b070';
        const cz = (kalin, rk, op) => {
          const e = document.createElementNS(NS, 'line');
          for (const [k, v] of Object.entries({ x1: ax, y1: ay, x2: l.x, y2: l.y, stroke: rk, 'stroke-width': kalin * innerHeight / 1080, opacity: op })) e.setAttribute(k, v);
          if (l.katman === 'tahmin') e.setAttribute('stroke-dasharray', `${9 * innerHeight / 1080} ${7 * innerHeight / 1080}`);
          svg.appendChild(e);
        };
        cz(7, '#000', 0.5 * l.opak);
        cz(3, renk, l.opak);
        const n = document.createElementNS(NS, 'circle');
        for (const [k, v] of Object.entries({ cx: l.x, cy: l.y, r: 6.5 * innerHeight / 1080, fill: renk, stroke: '#000', 'stroke-width': 2, opacity: l.opak })) n.setAttribute(k, v);
        svg.appendChild(n);
        parcalar.push({ id: l.id, ax, ay, bx: l.x, by: l.y, opak: l.opak });
        if (l.opak > 0.5 && (l.x < innerWidth * 0.02 || l.x > innerWidth * 0.98 || l.y < innerHeight * 0.02 || l.y > innerHeight * 0.86 || l.z > 1)) disarida.push(l.id);
      }
      if (denetim) denetle(parcalar);
    },
  };

  function denetle(cizgiParca) {
    const W = innerWidth, H = innerHeight, kutular = [];
    const ekle = (id, d, grup) => {
      if (d.style.display === 'none') return;
      if (Number(d.style.opacity || 1) < 0.35) return;
      const r = d.getBoundingClientRect();
      if (r.width) kutular.push({ id, r, grup });
    };
    for (const [id, o] of ogeler) if (kullanilan.has(id)) ekle(id, o.d, o.grup);
    for (const d of goster.children) ekle('goster:' + d.dataset.k, d, 'goster');
    const rapor = (m) => console.error(`YERLESIM t=${t.toFixed(2)} ${m}`);
    for (let i = 0; i < kutular.length; i++) {
      const a = kutular[i];
      if (a.r.left < W * 0.008 || a.r.right > W * 0.992 || a.r.top < H * 0.008) rapor(`kenar: ${a.id}`);
      if (a.r.bottom > H * 0.852) rapor(`alt %15 bölgesinde: ${a.id}`);
      for (let j = i + 1; j < kutular.length; j++) {
        const b = kutular[j];
        if (a.grup && a.grup === b.grup) continue;
        const x = Math.min(a.r.right, b.r.right) - Math.max(a.r.left, b.r.left);
        const y = Math.min(a.r.bottom, b.r.bottom) - Math.max(a.r.top, b.r.top);
        if (x > 3 && y > 3) rapor(`üst üste: ${a.id} / ${b.id}`);
      }
    }
    for (const l of cizgiParca) {
      if (l.opak < 0.35) continue;
      for (const k of kutular) {
        if (k.id === l.id) continue;
        for (let s = 0.03; s < 1; s += 0.02) {
          const x = l.ax + (l.bx - l.ax) * s, y = l.ay + (l.by - l.ay) * s;
          if (x > k.r.left && x < k.r.right && y > k.r.top && y < k.r.bottom) { rapor(`çizgi kutudan geçiyor: ${l.id} → ${k.id}`); break; }
        }
      }
    }
    for (const id of disarida) rapor(`etiket hedefi kadraj dışında: ${id}`);
  }
}
