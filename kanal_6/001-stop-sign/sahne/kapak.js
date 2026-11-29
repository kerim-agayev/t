// Kapak (thumbnail) adayları: ?kapak=1|2|3 . 1920x1080 mantıksal koordinat, 1280x720 render.
// Tek odak, en çok üç sözcük, sağ alt köşe (YouTube süre kutusu) boş.
import { G, zemin, serit, belge, cizgi, ok, golgeli, donustur, gren, LEVHA } from './motor.js';
import { levha, yol, MODERN, SARI } from './levha.js';

export const KAPAKLAR = {
  // 1 (öneri): dev sarı levha, tek soru
  1() {
    zemin();
    donustur(540, 545, -5, 1, () => levha(0, 0, 485, { ...SARI, id: 'k1' }));
    serit(['NOT', 'RED?'], 1485, 420, { boy: 220, aci: 3 });
    ok(1450, 760, 1100, 800, 1, { egri: 90, kalin: 24, uc: 62 });
  },
  // 2: yarısı sarı yarısı kırmızı levha
  2() {
    zemin();
    const g = G.g, x = 1420, y = 530, r = 475;
    levha(x, y, r, { ...MODERN, id: 'k2' });
    g.save(); g.beginPath(); g.moveTo(x - r * 1.1, y - r * 1.1); g.lineTo(x + r * 0.22, y - r * 1.1); g.lineTo(x - r * 0.22, y + r * 1.1); g.lineTo(x - r * 1.1, y + r * 1.1); g.closePath(); g.clip();
    levha(x, y, r, { ...SARI, id: 'k2' }); g.restore();
    cizgi(x + r * 0.2, y - r * 0.99, x - r * 0.2, y + r * 0.99, 1, { renk: '#f8f5ec', kalin: 20, titreme: 14 });
    serit(['WHY', 'YELLOW?'], 475, 450, { boy: 160, aci: -4 });
  },
  // 3: 1927 el kitabındaki çizim, sarı sonradan eklendi (kapakta yazılı)
  3() {
    zemin();
    const g = G.g, b = belge('r1927_levha', 560, 570, 960, { aci: -2, kes: [0.24, 0.75] });
    const n = [[640, 635], [940, 635], [1145, 840], [1145, 1130], [928, 1338], [635, 1338], [428, 1130], [432, 840]];
    g.save(); g.translate(560, 570); g.rotate(-2 * Math.PI / 180); g.translate(-560, -570);
    g.globalCompositeOperation = 'multiply'; g.fillStyle = LEVHA.sari; g.beginPath();
    n.forEach(([x, y], i) => (i ? g.lineTo(b.X(x / 1500), b.Y(y / 1942)) : g.moveTo(b.X(x / 1500), b.Y(y / 1942)))); g.closePath(); g.fill(); g.restore();
    serit(['1927:', 'YELLOW'], 1485, 390, { boy: 160, aci: 3, zemin: LEVHA.kirmizi, renk: LEVHA.beyaz });
    serit('COLOR ADDED', 560, 985, { boy: 54, aci: -1 });
  },
};
