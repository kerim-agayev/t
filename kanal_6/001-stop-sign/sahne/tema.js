// Tema tek dosyada: renk ve yazı değiştirmek için yalnız burası.
// Levha renkleri hikâyenin kendisi olduğu için her temada aynı; vurgu rengi ne kırmızı ne sarı.
export const LEVHA = { kirmizi: '#b51f2a', sari: '#f3b61f', siyah: '#161514', beyaz: '#f8f5ec' };

export const TEMALAR = {
  // A: yol kâğıdı (öneri): sıcak gri kâğıt, mürekkep siyahı, kobalt mavisi vurgu
  a: {
    ad: 'a', zemin: 'zemin_a', ink: '#191a1c', soluk: '#5b574e', kart: '#f4eee0', kartInk: '#191a1c',
    vurgu: '#1f4ed8', vurguInk: '#ffffff', isaret: 'rgba(31,78,216,.24)', serit: '#191a1c', seritInk: '#f4eee0',
    damga: { belge: '#1f4ed8', canlandirma: '#191a1c', populer: '#7b2d91', foto: '#44413a' },
    harita: '#c3b9a4', haritaCizgi: '#f4eee0',
    baslik: { aile: 'ArchivoBlack', kalin: 400, olcek: 1.0 },
    etiket: { aile: 'ArchivoNarrow', kalin: 700 },
    mono: { aile: 'PlexMono', kalin: 700 },
    alinti: { aile: 'SourceSerif', kalin: 600 },
  },
  // B: gece asfaltı: koyu zemin, açık kâğıtlar, camgöbeği vurgu
  b: {
    ad: 'b', zemin: 'zemin_b', ink: '#efe9da', soluk: '#a8a597', kart: '#ece5d3', kartInk: '#17181a',
    vurgu: '#2fc4d6', vurguInk: '#0d1416', isaret: 'rgba(47,196,214,.30)', serit: '#ece5d3', seritInk: '#17181a',
    damga: { belge: '#2fc4d6', canlandirma: '#efe9da', populer: '#e08cf0', foto: '#c9c5b6' },
    harita: '#4a5056', haritaCizgi: '#22262a',
    baslik: { aile: 'Anton', kalin: 400, olcek: 1.12 },
    etiket: { aile: 'Overpass', kalin: 700 },
    mono: { aile: 'SpaceMono', kalin: 700 },
    alinti: { aile: 'SourceSerif', kalin: 600 },
  },
  // C: nane planı: açık yeşil zemin, lacivert yazı, fuşya vurgu
  c: {
    ad: 'c', zemin: 'zemin_c', ink: '#132b40', soluk: '#4d6572', kart: '#fbf8f0', kartInk: '#132b40',
    vurgu: '#c11b76', vurguInk: '#ffffff', isaret: 'rgba(193,27,118,.20)', serit: '#132b40', seritInk: '#fbf8f0',
    damga: { belge: '#c11b76', canlandirma: '#132b40', populer: '#6a35a8', foto: '#3c5361' },
    harita: '#a9c3b9', haritaCizgi: '#fbf8f0',
    baslik: { aile: 'AlfaSlab', kalin: 400, olcek: 0.94 },
    etiket: { aile: 'SourceSerif', kalin: 700 },
    mono: { aile: 'PlexMono', kalin: 700 },
    alinti: { aile: 'SourceSerif', kalin: 600 },
  },
};

export const FONTLAR = [
  ['ArchivoBlack', 'ArchivoBlack.ttf', '400'], ['ArchivoNarrow', 'ArchivoNarrow.ttf', '400 700'],
  ['PlexMono', 'PlexMono-Bold.ttf', '700'], ['PlexMono', 'PlexMono-Medium.ttf', '500'],
  ['SourceSerif', 'SourceSerif.ttf', '200 900'], ['Anton', 'Anton.ttf', '400'], ['SpaceMono', 'SpaceMono-Bold.ttf', '700'],
  ['AlfaSlab', 'AlfaSlab.ttf', '400'], ['Overpass', 'Overpass.ttf', '100 900'], ['MPlus', 'MPLUS1p-Bold.ttf', '700'],
];
