/* ============================================================
   Technic Compo — PDF d'impression en CMJN (23 déc. 2026)
   Reprend le PDF vectoriel sorti de jsPDF (RVB, non compressé) et convertit
   toutes ses couleurs : aplats, traits, dégradés, photos.
   - conversion sRVB → CMJN FOGRA39 (table fogra39-17.bin, encrage maxi 300 %) ;
   - gris neutres et noirs : encre noire seule, noir de texte à 100 % ;
   - travaux à 1 ou 2 encres : chaque encre devient un ton direct nommé, donc
     une seule plaque par encre ;
   - traits de coupe en couleur de repérage : présents sur toutes les plaques ;
   - photos réenregistrées en JPEG CMJN.
   ============================================================ */
const BASE = new URL('./', import.meta.url).href, N = 17;
let lutP = null;
const table = () => lutP || (lutP = fetch(BASE + 'fogra39-17.bin').then(r => { if (!r.ok) throw new Error('table CMJN introuvable'); return r.arrayBuffer(); }).then(b => new Uint8Array(b)));

/* r, v, b de 0 à 255 → c, m, j, n de 0 à 255, écrits dans out à partir de o */
function conv(L, r, g, b, out, o, photo) {
  const mx = Math.max(r, g, b), mn = Math.min(r, g, b);
  if (!photo && mx - mn <= 7) { const v = (r + g + b) / 3; out[o] = out[o+1] = out[o+2] = 0; out[o+3] = v <= 46 ? 255 : v >= 253 ? 0 : 255 - v; return; }
  const k = (N - 1) / 255, x = r * k, y = g * k, z = b * k, i = Math.min(N - 2, x | 0), j = Math.min(N - 2, y | 0), l = Math.min(N - 2, z | 0), u = x - i, v = y - j, w = z - l;
  const p = ((i * N + j) * N + l) * 4, dx = N * N * 4, dy = N * 4, dz = 4; let s = 0;
  for (let c = 0; c < 4; c++) {
    const q = p + c, a0 = L[q] + (L[q+dz] - L[q]) * w, a1 = L[q+dy] + (L[q+dy+dz] - L[q+dy]) * w, b0 = L[q+dx] + (L[q+dx+dz] - L[q+dx]) * w, b1 = L[q+dx+dy] + (L[q+dx+dy+dz] - L[q+dx+dy]) * w;
    const e0 = a0 + (a1 - a0) * v, e1 = b0 + (b1 - b0) * v; s += out[o+c] = e0 + (e1 - e0) * u;
  }
  if (s > 765) { const n = out[o+3], f = (765 - n) / (s - n); out[o] *= f; out[o+1] *= f; out[o+2] *= f; }
}
const T4 = [0, 0, 0, 0];
const aplat = (L, c) => { conv(L, ...c, T4, 0); return T4.map(v => v < 6 ? 0 : v > 249 ? 1 : +(v / 255).toFixed(3)); };

/* ---------- JPEG à 4 composantes (YCCK, chrominance réduite de moitié) ---------- */
const ZZ = [0,1,8,16,9,2,3,10,17,24,32,25,18,11,4,5,12,19,26,33,40,48,41,34,27,20,13,6,7,14,21,28,35,42,49,56,57,50,43,36,29,22,15,23,30,37,44,51,58,59,52,45,38,31,39,46,53,60,61,54,47,55,62,63];
const QL = [16,11,10,16,24,40,51,61,12,12,14,19,26,58,60,55,14,13,16,24,40,57,69,56,14,17,22,29,51,87,80,62,18,22,37,56,68,109,103,77,24,35,55,64,81,104,113,92,49,64,78,87,103,121,120,101,72,92,95,98,112,100,103,99];
const QC = [17,18,24,47,99,99,99,99,18,21,26,66,99,99,99,99,24,26,56,99,99,99,99,99,47,66,99,99,99,99,99,99].concat(Array(32).fill(99));
const H = {
  dl:[[0,1,5,1,1,1,1,1,1,0,0,0,0,0,0,0],[0,1,2,3,4,5,6,7,8,9,10,11]], dc:[[0,3,1,1,1,1,1,1,1,1,1,0,0,0,0,0],[0,1,2,3,4,5,6,7,8,9,10,11]],
  al:[[0,2,1,3,3,2,4,3,5,5,4,4,0,0,1,125],[1,2,3,0,4,17,5,18,33,49,65,6,19,81,97,7,34,113,20,50,129,145,161,8,35,66,177,193,21,82,209,240,36,51,98,114,130,9,10,22,23,24,25,26,37,38,39,40,41,42,52,53,54,55,56,57,58,67,68,69,70,71,72,73,74,83,84,85,86,87,88,89,90,99,100,101,102,103,104,105,106,115,116,117,118,119,120,121,122,131,132,133,134,135,136,137,138,146,147,148,149,150,151,152,153,154,162,163,164,165,166,167,168,169,170,178,179,180,181,182,183,184,185,186,194,195,196,197,198,199,200,201,202,210,211,212,213,214,215,216,217,218,225,226,227,228,229,230,231,232,233,234,241,242,243,244,245,246,247,248,249,250]],
  ac:[[0,2,1,2,4,4,3,4,7,5,4,4,0,1,2,119],[0,1,2,3,17,4,5,33,49,6,18,65,81,7,97,113,19,34,50,129,8,20,66,145,161,177,193,9,35,51,82,240,21,98,114,209,10,22,36,52,225,37,241,23,24,25,26,38,39,40,41,42,53,54,55,56,57,58,67,68,69,70,71,72,73,74,83,84,85,86,87,88,89,90,99,100,101,102,103,104,105,106,115,116,117,118,119,120,121,122,130,131,132,133,134,135,136,137,138,146,147,148,149,150,151,152,153,154,162,163,164,165,166,167,168,169,170,178,179,180,181,182,183,184,185,186,194,195,196,197,198,199,200,201,202,210,211,212,213,214,215,216,217,218,226,227,228,229,230,231,232,233,234,242,243,244,245,246,247,248,249,250]]};
const codes = ([n, v]) => { const c = new Uint16Array(256), l = new Uint8Array(256); let k = 0, q = 0; for (let i = 0; i < 16; i++) { for (let j = 0; j < n[i]; j++) { c[v[q]] = k++; l[v[q++]] = i + 1; } k <<= 1; } return {c, l}; };
const COS = new Float32Array(64); for (let u = 0; u < 8; u++) for (let x = 0; x < 8; x++) COS[u * 8 + x] = (u ? .5 : Math.SQRT1_2 / 2) * Math.cos((2 * x + 1) * u * Math.PI / 16);
export function jpegCmjn(cmjn, w, h, qualite = 90) {
  const sc = qualite < 50 ? 5000 / qualite : 200 - 2 * qualite, qt = (Q) => Q.map(v => Math.max(1, Math.min(255, Math.floor((v * sc + 50) / 100)))), ql = qt(QL), qc = qt(QC);
  const hdl = codes(H.dl), hdc = codes(H.dc), hal = codes(H.al), hac = codes(H.ac);
  let out = new Uint8Array(w * h + 65536), n = 0; const oct = (v) => { if (n >= out.length) { const o = new Uint8Array(out.length * 2); o.set(out); out = o; } out[n++] = v; };
  const mot = (v) => { oct(v >> 8); oct(v & 255); }, seg = (m, a) => { oct(255); oct(m); mot(a.length + 2); a.forEach(oct); };
  oct(255); oct(216); seg(0xEE, [65,100,111,98,101,0,100,0,0,0,0,2]);   // marqueur Adobe : YCCK
  seg(0xDB, [0, ...ZZ.map(i => ql[i])]); seg(0xDB, [1, ...ZZ.map(i => qc[i])]);
  seg(0xC0, [8, h >> 8, h & 255, w >> 8, w & 255, 4, 1, 0x22, 0, 2, 0x11, 1, 3, 0x11, 1, 4, 0x22, 0]);
  for (const [id, t] of [[0, H.dl], [16, H.al], [1, H.dc], [17, H.ac]]) seg(0xC4, [id, ...t[0], ...t[1]]);
  seg(0xDA, [4, 1, 0, 2, 0x11, 3, 0x11, 4, 0, 0, 63, 0]);
  /* plans */
  const W2 = Math.ceil(w / 16) * 16, H2 = Math.ceil(h / 16) * 16, Y = new Float32Array(W2 * H2), K = new Float32Array(W2 * H2), cw = W2 / 2, Cb = new Float32Array(cw * H2 / 2), Cr = new Float32Array(cw * H2 / 2);
  for (let y = 0; y < H2; y++) { const sy = Math.min(y, h - 1) * w; for (let x = 0; x < W2; x++) {
    const p = (sy + Math.min(x, w - 1)) * 4, r = 255 - cmjn[p], g = 255 - cmjn[p+1], b = 255 - cmjn[p+2], i = y * W2 + x, j = (y >> 1) * cw + (x >> 1);
    Y[i] = .299 * r + .587 * g + .114 * b - 128; K[i] = cmjn[p+3] - 128; Cb[j] += (-.168736 * r - .331264 * g + .5 * b) / 4; Cr[j] += (.5 * r - .418688 * g - .081312 * b) / 4; } }
  let buf = 0, nb = 0; const bits = (v, l) => { for (let i = l - 1; i >= 0; i--) { buf = buf << 1 | (v >> i & 1); if (++nb === 8) { oct(buf); if (buf === 255) oct(0); buf = 0; nb = 0; } } };
  const tmp = new Float32Array(64), F = new Int32Array(64);
  const bloc = (P, larg, bx, by, q, dc0, hd, ha) => {
    for (let y = 0; y < 8; y++) { const o = (by + y) * larg + bx; for (let u = 0; u < 8; u++) { let s = 0; const c = u * 8; for (let x = 0; x < 8; x++) s += P[o + x] * COS[c + x]; tmp[y * 8 + u] = s; } }
    for (let u = 0; u < 8; u++) for (let v = 0; v < 8; v++) { let s = 0; const c = v * 8; for (let y = 0; y < 8; y++) s += tmp[y * 8 + u] * COS[c + y]; F[v * 8 + u] = Math.round(s / q[v * 8 + u]); }
    const cat = (v) => 32 - Math.clz32(Math.abs(v)), val = (v, l) => v < 0 ? v + (1 << l) - 1 : v;
    const d = F[0] - dc0, l = cat(d); bits(hd.c[l], hd.l[l]); if (l) bits(val(d, l), l);
    let z = 0; for (let i = 1; i < 64; i++) { const v = F[ZZ[i]]; if (!v) { z++; continue; } while (z > 15) { bits(ha.c[240], ha.l[240]); z -= 16; } const c = cat(v), s = z << 4 | c; bits(ha.c[s], ha.l[s]); bits(val(v, c), c); z = 0; }
    if (z) bits(ha.c[0], ha.l[0]); return F[0]; };
  let dy = 0, db = 0, dr = 0, dk = 0;
  for (let y = 0; y < H2; y += 16) for (let x = 0; x < W2; x += 16) {
    for (const [a, b] of [[0,0],[8,0],[0,8],[8,8]]) dy = bloc(Y, W2, x + a, y + b, ql, dy, hdl, hal);
    db = bloc(Cb, cw, x / 2, y / 2, qc, db, hdc, hac); dr = bloc(Cr, cw, x / 2, y / 2, qc, dr, hdc, hac);
    for (const [a, b] of [[0,0],[8,0],[0,8],[8,8]]) dk = bloc(K, W2, x + a, y + b, ql, dk, hdl, hal);
  }
  if (nb) bits((1 << (8 - nb)) - 1, 8 - nb); oct(255); oct(217); return out.slice(0, n);
}

/* ---------- lecture et écriture du PDF ---------- */
const flux = async (u8, S) => new Uint8Array(await new Response(new Blob([u8]).stream().pipeThrough(S)).arrayBuffer());
const gonfler = (u) => flux(u, new DecompressionStream('deflate'));
const tasser = async (u) => typeof CompressionStream === 'undefined' ? null : flux(u, new CompressionStream('deflate'));
const octets = (s) => { const u = new Uint8Array(s.length); for (let i = 0; i < s.length; i++) u[i] = s.charCodeAt(i) & 255; return u; };
const texte = (u) => { let s = ''; for (let i = 0; i < u.length; i += 32768) s += String.fromCharCode.apply(null, u.subarray(i, i + 32768)); return s; };
const deHexa = (s) => { s = s.replace(/[\s>]/g, ''); const u = new Uint8Array(s.length >> 1); for (let i = 0; i < u.length; i++) u[i] = parseInt(s.substr(i * 2, 2), 16); return u; };
const enHexa = (u) => [...u].map(v => Math.round(v).toString(16).padStart(2, '0')).join('') + '>';
const n0 = (d, k) => { const m = d.match(new RegExp('/' + k + '\\s+(\\d+)(?!\\s+\\d+\\s+R)')); return m ? +m[1] : 0; };
function dePredire(u, w, h, c) {   // filtres PNG
  const l = w * c, o = new Uint8Array(l * h);
  for (let y = 0; y < h; y++) { const t = u[y * (l + 1)], s = y * (l + 1) + 1, d = y * l;
    for (let x = 0; x < l; x++) { const a = x >= c ? o[d + x - c] : 0, b = y ? o[d + x - l] : 0, e = y && x >= c ? o[d + x - l - c] : 0; let p = 0;
      if (t === 1) p = a; else if (t === 2) p = b; else if (t === 3) p = a + b >> 1; else if (t === 4) { const q = a + b - e, A = Math.abs(q - a), B = Math.abs(q - b), C = Math.abs(q - e); p = A <= B && A <= C ? a : B <= C ? b : e; }
      o[d + x] = u[s + x] + p; } }
  return o;
}
async function pixelsImage(d, corps) {   // → {rvb, w, h} ou null si ce n'est pas du RVB
  const w = n0(d, 'Width'), h = n0(d, 'Height'); if (!/\/DeviceRGB/.test(d) || /\/Indexed/.test(d)) return null;
  if (/\/DCTDecode/.test(d)) { const bm = await createImageBitmap(new Blob([corps], {type:'image/jpeg'}), {colorSpaceConversion:'none'}), cv = document.createElement('canvas'); cv.width = w; cv.height = h;
    const x = cv.getContext('2d', {willReadFrequently:true}); x.drawImage(bm, 0, 0, w, h); const p = x.getImageData(0, 0, w, h).data, o = new Uint8Array(w * h * 3); for (let i = 0, j = 0; i < p.length; i += 4) { o[j++] = p[i]; o[j++] = p[i+1]; o[j++] = p[i+2]; } return {rvb:o, w, h, photo:true}; }
  let u = corps; if (/\/ASCIIHexDecode/.test(d)) u = deHexa(texte(u)); if (/\/FlateDecode/.test(d)) u = await gonfler(u);
  const pr = n0(d, 'Predictor'); if (pr >= 10) u = dePredire(u, w, h, 3); return u.length >= w * h * 3 ? {rvb:u, w, h} : null;
}

export async function versCmjn(tampon, {encres = null, titre = ''} = {}) {
  const L = await table(), src = texte(new Uint8Array(tampon)), objets = new Map(); let pos = 0, m; const rx = /(\d+) 0 obj\s*/g, notes = [];
  while ((rx.lastIndex = pos, m = rx.exec(src))) {
    const deb = m.index + m[0].length, fin = src.indexOf('endobj', deb), st = src.indexOf('stream', deb);
    if (st > 0 && st < fin) { const dict = src.slice(deb, st), len = n0(dict, 'Length'); let c = st + 6; if (src[c] === '\r') c++; if (src[c] === '\n') c++; objets.set(+m[1], {d:dict.trim(), c:src.slice(c, c + len)}); pos = src.indexOf('endobj', c + len) + 6; }
    else { objets.set(+m[1], {d:src.slice(deb, fin).trim()}); pos = fin + 6; }
  }
  const trailer = src.slice(src.lastIndexOf('trailer')); let max = Math.max(...objets.keys()); const neuf = (o) => { objets.set(++max, o); return max; };
  /* tons directs */
  const E = (encres || []).map((e, i) => { const x = e.hex.replace('#', ''), c = [0, 2, 4].map(k => parseInt(x.substr(k, 2), 16)); return {...e, rvb:c, inv:c.map(v => 255 - v), cle:'TE' + i}; }), sep = E.length > 0;
  const nomPdf = (s) => '/' + [...new TextEncoder().encode(s)].map(b => (b >= 48 && b <= 57) || (b >= 65 && b <= 90) || (b >= 97 && b <= 122) ? String.fromCharCode(b) : '#' + b.toString(16).padStart(2, '0')).join('');
  const separation = (nom, c1) => neuf({d:`[/Separation ${nom} /DeviceCMYK <</FunctionType 2 /Domain [0 1] /C0 [0 0 0 0] /C1 [${c1.join(' ')}] /N 1>>]`});
  for (const e of E) e.obj = separation(nomPdf(e.nom), aplat(L, e.rvb));
  const rep = separation('/All', [1, 1, 1, 1]);
  const teinte = (c) => { let b = null; for (const e of E) { const q = c.map(v => 255 - v), n2 = e.inv.reduce((a, v) => a + v * v, 0) || 1, t = Math.max(0, Math.min(1, q.reduce((a, v, i) => a + v * e.inv[i], 0) / n2)), r = Math.hypot(...q.map((v, i) => v - t * e.inv[i])); if (!b || r < b.r - .5) b = {e, t:t < .02 ? 0 : t > .97 ? 1 : +t.toFixed(3), r}; }
    if (c[0] === c[1] && c[1] === c[2] && c[0] < 47) return {e:E[0], t:1, r:0}; return b; };
  let horsEncre = false;
  const op = (c, trait) => {
    if (Math.max(...c) <= 3.1 && Math.max(...c) > 0)   // #010203 arrondi par jsPDF
      return trait ? '/TRep CS 1 SCN' : '/TRep cs 1 scn';
    if (sep) { const t = teinte(c); if (t.r > 45) { horsEncre = true; } return trait ? `/${t.e.cle} CS ${t.t} SCN` : `/${t.e.cle} cs ${t.t} scn`; }
    return aplat(L, c).join(' ') + (trait ? ' K' : ' k'); };
  /* objets servant de masque de transparence : à ne pas toucher */
  const masques = new Set(); for (const o of objets.values()) for (const q of o.d.matchAll(/\/SMask\s+(\d+) 0 R/g)) masques.add(+q[1]);
  for (const o of objets.values()) for (const q of o.d.matchAll(/\/G\s+(\d+) 0 R/g)) if (/\/Luminosity/.test(o.d)) masques.add(+q[1]);
  const dansMasque = new Set(masques); for (const id of masques) for (const q of (objets.get(id)?.d || '').matchAll(/(\d+) 0 R/g)) { const o = objets.get(+q[1]); if (o && /\/ShadingType|\/FunctionType|\/PatternType/.test(o.d)) dansMasque.add(+q[1]); }
  const fonctions = new Map();
  /* dégradés */
  for (const [id, o] of [...objets]) if (/\/ShadingType/.test(o.d) && /\/DeviceRGB/.test(o.d) && !dansMasque.has(id)) {
    const f = +(o.d.match(/\/Function\s+(\d+) 0 R/) || [])[1], F = objets.get(f); if (!F || F.c === undefined) { notes.push('dégradé non converti'); continue; }
    if (!fonctions.has(f)) { let u = octets(F.c); if (/\/FlateDecode/.test(F.d)) u = await gonfler(u); if (/\/ASCIIHexDecode/.test(F.d)) u = deHexa(texte(u));
      const n = u.length / 3 | 0, col = (i) => [u[i*3], u[i*3+1], u[i*3+2]]; let r, k, e = null;
      if (sep) { let fonce = 0; for (let i = 0; i < n; i++) if (col(i).reduce((a, v) => a + v) < col(fonce).reduce((a, v) => a + v)) fonce = i; e = teinte(col(fonce)).e; k = 1; r = Array.from({length:n}, (_, i) => 255 * Math.max(0, Math.min(1, col(i).reduce((a, v, j) => a + (255 - v) * e.inv[j], 0) / e.inv.reduce((a, v) => a + v * v, 0)))); }
      else { k = 4; r = new Array(n * 4); for (let i = 0; i < n; i++) conv(L, ...col(i), r, i * 4); }
      const paires = Array(k).fill('0 1').join(' '), hx = enHexa(r);
      F.d = F.d.replace(/\/Range\s*\[[^\]]*\]/, `/Range [${paires}]`).replace(/\/Decode\s*\[[^\]]*\]/, `/Decode [${paires}]`).replace(/\/Filter\s*(\[[^\]]*\]|\/\w+)/, '/Filter /ASCIIHexDecode').replace(/\/DecodeParms\s*\[[^\]]*\]/, '').replace(/\/Length1?\s+\d+/g, ''); F.d = F.d.replace(/>>\s*$/, `/Length ${hx.length}>>`); F.c = hx; F.pret = true; fonctions.set(f, e); }
    const e = fonctions.get(f); o.d = o.d.replace(/\/DeviceRGB/, sep ? `${(e || E[0]).obj} 0 R` : '/DeviceCMYK');
  }
  /* photos et images */
  for (const [id, o] of [...objets]) if (/\/Subtype\s*\/Image/.test(o.d) && !masques.has(id) && o.c !== undefined) {
    const im = await pixelsImage(o.d, octets(o.c)); if (!im) continue; const {rvb, w, h} = im; let corps, cs, filtre;
    if (sep) { corps = new Uint8Array(w * h); const e = E[0], n2 = e.inv.reduce((a, v) => a + v * v, 0); for (let i = 0, j = 0; i < corps.length; i++, j += 3) corps[i] = Math.max(0, Math.min(255, 255 * ((255 - rvb[j]) * e.inv[0] + (255 - rvb[j+1]) * e.inv[1] + (255 - rvb[j+2]) * e.inv[2]) / n2)); cs = `${e.obj} 0 R`; }
    else { corps = new Uint8Array(w * h * 4); let a = -1, b = 0; const t = [0, 0, 0, 0]; for (let i = 0, j = 0; i < corps.length; i += 4, j += 3) { const c = rvb[j] << 16 | rvb[j+1] << 8 | rvb[j+2]; if (c !== a) { conv(L, rvb[j], rvb[j+1], rvb[j+2], t, 0, im.photo); a = c; } corps[i] = t[0]; corps[i+1] = t[1]; corps[i+2] = t[2]; corps[i+3] = t[3]; } cs = '/DeviceCMYK'; }
    if (im.photo && !sep) { corps = jpegCmjn(corps, w, h, 90); filtre = '/DCTDecode'; } else { const z = await tasser(corps); if (z) { corps = z; filtre = '/FlateDecode'; } }
    const sm = (o.d.match(/\/SMask\s+\d+ 0 R/) || [''])[0];
    o.d = `<</Type /XObject /Subtype /Image /Width ${w} /Height ${h} /ColorSpace ${cs} /BitsPerComponent 8${filtre ? ' /Filter ' + filtre : ''}${sm ? ' ' + sm : ''} /Length ${corps.length}>>`; o.c = corps; o.pret = true;
  }
  /* aplats et traits */
  for (const [id, o] of [...objets]) { if (o.c === undefined || o.pret || dansMasque.has(id) || /\/Subtype\s*\/Image|\/FunctionType|\/Subtype\s*\/XML/.test(o.d)) continue; if (/\/Filter/.test(o.d)) continue;
    let s = o.c.replace(/(^|\s)(-?[\d.]+) (-?[\d.]+) (-?[\d.]+) (rg|RG)(?=\s|$)/g, (_, a, r, g, b, t) => a + op([r, g, b].map(v => v * 255), t === 'RG')).replace(/(^|\s)([\d.]+) (g|G)(?=\s|$)/g, (_, a, v, t) => a + op([v * 255, v * 255, v * 255], t === 'G'));
    let c = octets(s); const z = await tasser(c); o.d = o.d.replace(/\/Length\s+\d+/, '').replace(/>>\s*$/, `${z ? '/Filter /FlateDecode ' : ''}/Length ${(z || c).length}>>`); o.c = z || c; o.pret = true;
  }
  /* les masques restent en gris : on les compresse seulement s'ils ne le sont pas */
  for (const o of objets.values()) if (o.c !== undefined && !o.pret && !/\/Filter/.test(o.d)) { const c = octets(o.c), z = await tasser(c); if (z) { o.d = o.d.replace(/\/Length\s+\d+/, '').replace(/>>\s*$/, `/Filter /FlateDecode /Length ${z.length}>>`); o.c = z; } }
  /* ressources : espaces de couleur nommés */
  const cs = `/ColorSpace <</TRep ${rep} 0 R${E.map(e => ` /${e.cle} ${e.obj} 0 R`).join('')}>>`;
  for (const o of objets.values()) if (/\/ProcSet/.test(o.d)) o.d = o.d.replace(/\/ProcSet/, cs + ' /ProcSet');
  for (const o of objets.values()) if (/\/Type\s*\/Catalog/.test(o.d)) o.d = o.d.replace(/>>\s*$/, '\n/OutputIntents [<</Type /OutputIntent /S /GTS_PDFX /OutputConditionIdentifier (FOGRA39) /RegistryName (http://www.color.org) /Info (Coated FOGRA39)>>]\n>>');
  /* écriture */
  const parts = [], offs = []; let len = 0; const add = (x) => { const u = typeof x === 'string' ? octets(x) : x; parts.push(u); len += u.length; };
  add('%PDF-1.6\n%\xba\xdf\xac\xe0\n');
  for (const id of [...objets.keys()].sort((a, b) => a - b)) { const o = objets.get(id); offs[id] = len; add(`${id} 0 obj\n${o.d}\n`); if (o.c !== undefined) { add('stream\n'); add(o.c); add('\nendstream\n'); } add('endobj\n'); }
  const x = len; let t = `xref\n0 ${max + 1}\n0000000000 65535 f \n`; for (let i = 1; i <= max; i++) t += offs[i] === undefined ? '0000000000 65535 f \n' : String(offs[i]).padStart(10, '0') + ' 00000 n \n';
  const ref = (k) => (trailer.match(new RegExp('/' + k + '\\s+\\d+ 0 R')) || [''])[0], ident = (trailer.match(/\/ID\s*\[[^\]]*\]/) || [''])[0];
  add(t + `trailer\n<<\n/Size ${max + 1}\n${ref('Root')}\n${ref('Info')}\n${ident}\n>>\nstartxref\n${x}\n%%EOF\n`);
  const out = new Uint8Array(len); let q = 0; for (const p of parts) { out.set(p, q); q += p.length; }
  if (horsEncre) notes.push('une couleur du dessin ne correspond pas exactement aux encres choisies : elle est rendue avec l’encre la plus proche');
  return {pdf:out.buffer, notes, couleurs:sep ? E.map(e => e.nom).join(' + ') : 'CMJN'};
}
