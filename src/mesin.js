/* ---------- keadaan dan perhitungan ---------- */
const $ = s => document.querySelector(s), esc = s => String(s ?? '').replace(/[&<>"']/g, c => '&#' + c.charCodeAt(0) + ';'), sum = a => a.reduce((x, y) => x + y, 0);
const nf = n => Number(n).toLocaleString('id-ID', { maximumFractionDigits: 1 }), KEY = 'selisik-v2';
const FRESH = () => ({ as: 'maya', st: {}, put: {}, off: {}, tr: {}, tambah: [], kait: {}, isi: {}, pg: {}, ed: {}, lap: [], star: {}, fo: {}, fold: FOLDER.map((n, i) => ({ id: 'f' + i, n })), lipat: [], hps: [], ana: {}, tutup: 0, cat: {}, bts: {}, hak: HAK.map(h => [...h[2]]), log: [], sk: null });
let S; try { S = { ...FRESH(), ...JSON.parse(localStorage.getItem(KEY) || '{}') }; } catch { S = FRESH(); } if (!org[S.as]) S.as = 'maya';
const save = () => { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch { } };
const PN0 = () => ['tindak', 'sumber'], U = { pn: PN0(), rw: {}, bf: '', star: 0, mn: 0, laci: 0, ub: '', kt: '', pq: '', ac: '', alat: 0, q: '', bq: '', bs: '', bd: '', nd: '', tg: 'saya', nq: '', nj: '', nc: '', nb: null };
const RI = Object.keys(PERAN), me = () => org[S.as], boleh = k => !!S.hak[HAK.findIndex(h => h[0] === k)][RI.indexOf(me().role)], dis = k => boleh(k) ? '' : `disabled title="Peran ${PERAN[me().role]} tidak bisa ini"`;
const kapan = d => d < 1 / 24 ? 'baru saja' : d < 1 ? Math.max(1, Math.round(d * 24)) + ' jam lalu' : d < 1.5 ? 'kemarin' : d < 60 ? Math.round(d) + ' hari lalu' : Math.round(d / 30) + ' bulan lalu', tgl = t => new Date(t).toLocaleDateString('id-ID', { day: 'numeric', month: 'long', year: 'numeric' });
const log = (a, t, l = '') => { S.log.unshift({ at: Date.now(), a, t, w: S.as, l }); S.log.length = Math.min(S.log.length, 300); save(); };
const umurB = b => b.at ? (Date.now() - b.at) / DAY : b.days;

const semuaL = () => [...S.lap, ...LAPORAN].filter(l => !S.hps.includes(l.id)), cariL = id => semuaL().find(l => l.id === id), stL = l => S.st[l.id] || l.st, putL = l => S.put[l.id] === 0 ? null : S.put[l.id] || l.putus || null, foL = l => { const f = S.fo[l.id] ?? 'f' + l.fo; return S.fold.some(x => x.id === f) ? f : S.fold[0].id; }, pgG = (l, k) => S.pg[l.id + '.' + k] ?? l.gap[k][1];
const semuaB = () => [...S.tambah, ...BUKTI], cariB = id => semuaB().find(b => b.id === id);
/* laporan rahasia hanya untuk analis dan pimpinan; unit usaha melihat laporan perusahaannya dan yang memberinya tugas */
const lihat = l => me().role === 'pengelola' ? !l.rahasia : me().role !== 'unit' || (!l.rahasia && (l.co === me().c || l.gap.some((g, k) => pgG(l, k) === S.as)));
const lps = () => semuaL().filter(lihat);
/* temuan setelah ditambah bukti baru dan suntingan */
const temuan = l => l.tm.map(([t, a, r], n) => { const e = S.ed[l.id + '.' + n]; return { n, t: e?.t || t, a: e?.a || a, ref: [...r, ...(S.kait[l.id] || []).filter(k => k[0] === n).map(k => k[1])] }; });
const idR = r => r.replace('!', ''), buktiL = l => [...new Set([...temuan(l).flatMap(t => t.ref.map(idR)), ...(l.hip || []).flatMap(h => [...h[1], ...h[2]]), ...(l.lain || [])])].map(cariB).filter(Boolean);
const dipakai = b => semuaL().filter(l => buktiL(l).includes(b)), bks = () => semuaB().filter(b => { const L = dipakai(b); return (!L.length && me().role !== 'unit') || b.w === S.as || L.some(lihat); });
const mati = (l, id) => (S.off[l.id] || []).includes(id);
/* keyakinan: mutu sumber x kesegaran. Sumber yang sama hanya dihitung penuh sekali. Bukti yang bertentangan mengurangi. */
const pcy = s => S.tr[s] ?? sb[s].tr, segar = d => d <= 30 ? 1 : d <= 90 ? .85 : d <= 180 ? .6 : .4, bobot = b => pcy(b.s) / 5 * segar(umurB(b)), CUKUP = 1.9;
const jml = L => { const seen = {}; return sum(L.sort((a, b) => bobot(b) - bobot(a)).map(b => { const w = bobot(b) * (seen[b.s] ? .35 : 1); seen[b.s] = 1; return w; })); };
const yakin = (l, t, tanpa = '') => { const on = t.ref.filter(r => idR(r) !== tanpa && !mati(l, idR(r)) && cariB(idR(r))), P = on.filter(r => r[0] !== '!').map(cariB), K = on.filter(r => r[0] === '!').map(r => cariB(idR(r))), s = jml(P), a = jml(K), v = s ? s / (s + a) * Math.min(1, s / CUKUP) : 0; return { v, P, K, src: new Set(P.map(b => b.s)).size, lv: v >= .7 ? 2 : v >= .4 ? 1 : 0 }; };
const LV = [['Rendah', 'red'], ['Sedang', 'orange'], ['Tinggi', 'green']];
const sebabY = y => !y.P.length ? 'Belum ada bukti yang mendukung.' : `${y.P.length} bukti dari ${y.src} sumber${y.K.length ? `, ${y.K.length} bertentangan` : ''}.${y.lv < 2 ? ' ' + (y.src < 2 ? 'Butuh sumber kedua yang berbeda.' : y.K.length ? 'Periksa dulu yang bertentangan.' : 'Butuh sumber yang lebih kuat.') : ''}`;
/* saran bersandar pada satu temuan. Kalau temuan itu goyah, saran pindah ke pilihan yang hati-hati. */
const saran = (l, tanpa) => { const t = temuan(l)[l.sandar]; if (!t) return { v: l.hati, y: { v: 0, P: [], K: [], src: 0, lv: 0 } }; const y = yakin(l, t, tanpa); return { v: y.lv ? l.rek : l.hati, y, t }; };
const rapuh = l => { const s = saran(l); return l.rek === l.hati || s.v !== l.rek ? [] : s.y.P.filter(b => saran(l, b.id).v !== s.v); };
/* penjelasan diuji dengan yang membantah, bukan yang mendukung */
const uji = l => (l.hip || []).map(([n, p, k], i) => { const f = L => L.map(cariB).filter(b => b && !mati(l, b.id)); const P = f(p), K = f(k); return { n, i, P, K, p: jml([...P]), k: jml([...K]) }; }).sort((a, b) => (a.k - a.p * .5) - (b.k - b.p * .5));
const pihakL = l => [...new Set(buktiL(l).flatMap(b => b.ph))].map(p => ph[p]).filter(Boolean), sambung = l => lps().filter(x => x !== l).map(x => ({ l: x, p: pihakL(x).filter(p => p.k !== 'kita' && pihakL(l).includes(p)) })).filter(x => x.p.length);
const relasi = l => { const B = new Set((l ? buktiL(l) : bks()).map(b => b.id)), P = l && new Set(pihakL(l).map(p => p.id)); return RELASI.filter(r => B.has(r.bk) || (l && P.has(r.a) && P.has(r.b) && ph[r.a].k !== 'kita' && bks().some(b => b.id === r.bk))); };
/* satu alamat, rekening, atau orang yang menghubungkan dua perusahaan luar */
const tersembunyi = R => PIHAK.filter(p => ['alamat', 'rekening', 'orang'].includes(p.k)).map(p => ({ p, L: [...new Set(R.filter(r => r.a === p.id || r.b === p.id).map(r => r.a === p.id ? r.b : r.a))].map(x => ph[x]).filter(x => x.k === 'luar'), bk: [...new Set(R.filter(r => r.a === p.id || r.b === p.id).map(r => r.bk))] })).filter(x => x.L.length > 1);
const indi = () => lps().flatMap(l => (l.ind || []).map(([n, sat, bt, ar, H], k) => { const b = S.bts[l.id + '.' + k] ?? bt, v = H.at(-1), p = H.at(-2); return { l, k, n, sat, b, ar, H, v, lewat: ar === 'atas' ? v > b : v < b, buruk: ar === 'atas' ? v > p : v < p }; })), lewatL = l => indi().filter(i => i.l.id === l.id && i.lewat);
const ulangi = l => stL(l) === 'putus' && lewatL(l).length > 0;
const tugas = () => lps().flatMap(l => l.gap.map((g, k) => ({ l, k, t: g[0], w: pgG(l, k), due: g[2] - (l.at ? (Date.now() - l.at) / DAY : 0), isi: S.isi[l.id + '.' + k] })));
const siapP = l => { const s = saran(l), G = l.gap.filter((g, k) => !S.isi[l.id + '.' + k]).length; return [[s.y.lv > 0, `Keyakinan ${LV[s.y.lv][0].toLowerCase()} pada temuan utama`], [!rapuh(l).length, rapuh(l).length ? `Saran bertumpu pada satu bukti: ${rapuh(l)[0].t}` : 'Saran tidak bertumpu pada satu bukti'], [!G, G ? `${G} hal belum diketahui` : 'Semua pertanyaan terjawab']]; };

/* ---------- pertanyaan baru: kenali jenis, perusahaan, dan bukti yang sudah ada ---------- */
const BUANG = /^(yang|dengan|untuk|dari|pada|kapan|kenapa|mengapa|bagaimana|siapa|adalah|akan|sudah|belum|tentang|mana|paling|perusahaan|apakah|kita|kami|harus|perlukah|layakkah|seberapa|berapa|kalau|terjadi|bekerja|sama|makin|lama|aman|baru|dampak|pelajaran|pilih|waktu)$/;
const katak = q => q.toLowerCase().replace(/[^a-z0-9 ]/g, ' ').split(/\s+/).filter(w => w.length > 3 && !BUANG.test(w));
const kenal = q => { const l = q.toLowerCase(), W = katak(q), r = JENIS.map(j => [j.id, (l.match(new RegExp(j.re, 'g')) || []).length * (j.id === 'ajar' ? 2 : 1)]).sort((a, b) => b[1] - a[1]), P = PIHAK.filter(p => l.includes(p.n.toLowerCase()) || (p.k === 'luar' && p.n.toLowerCase().split(' ').slice(0, 2).join(' ') && l.includes(p.n.toLowerCase().split(' ').slice(0, 2).join(' ')))), c = P.find(p => p.k === 'kita')?.id || CO.find(c => l.includes(c.n.toLowerCase()))?.id;
  const B = bks().map(b => { const h = (b.t + ' ' + b.f).toLowerCase(), n = b.ph.map(p => ph[p].n).join(' ').toLowerCase(); return [b, sum(W.map(w => (h.includes(w) ? 1.5 : 0) + (n.includes(w) ? .5 : 0))) + sum(b.ph.filter(p => P.some(x => x.id === p && x.k !== 'kita')).map(() => 3))]; }).filter(x => x[1] >= 1.5).sort((a, b) => b[1] - a[1] || bobot(b[0]) - bobot(a[0])).slice(0, 8).map(x => x[0]);
  const co1 = c || me().c || B.flatMap(b => b.ph).find(p => ph[p].k === 'kita') || 'retail', mirip = lps().map(x => [x, W.filter(w => katak(x.q).includes(w)).length / Math.max(1, W.length)]).sort((a, b) => b[1] - a[1])[0];
  return { j: r[0][1] ? r[0][0] : 'sebab', c: co1, B, P, mirip: mirip && mirip[1] >= .6 && W.length > 1 ? mirip[0] : null }; };
const susunL = (q, j, c, B) => { const G = {}; B.forEach(b => (G[b.sd] ||= []).push(b)); const tm = Object.entries(G).map(([s, L]) => { L.sort((a, b) => bobot(b) - bobot(a)); return [L[0].f, `Dari sudut ${SUDUT[s].toLowerCase()}. Tulis artinya bagi keputusan ini.`, L.map(b => b.id)]; }).sort((a, b) => b[2].length - a[2].length);
  const punya = new Set(B.map(b => b.s)), kurang = jn[j].sb.filter(s => !punya.has(s)); return { id: 'l' + Date.now(), q, j, co: c, fo: 0, by: S.as, at: Date.now(), umur: 0, st: 'draf', nilai: '', batas: 14, inti: B.length ? 'Draf otomatis. Tulis jawabannya dalam satu kalimat setelah membaca buktinya.' : 'Belum ada bukti. Mulai dari daftar yang belum diketahui.', tm: tm.length ? tm : [['Belum ada temuan.', 'Tambahkan bukti dulu.', []]], pil: [['Lanjutkan', 'Tulis untung dan ruginya'], ['Tunda sampai buktinya cukup', 'Tidak ada risiko baru, tetapi butuh waktu'], ['Tidak dilanjutkan', 'Tulis apa yang hilang']], rek: 0, sandar: 0, hati: 1, gap: (kurang.length ? kurang : [jn[j].sb[0]]).map((s, n) => [kurang.length ? `Apa kata ${sb[s].n.toLowerCase()}?` : `Adakah pembanding dari ${sb[s].n.toLowerCase()}?`, '', 5 + n * 2, '', s]), ind: [], baru: 1 }; };
