// 八百万図鑑 データ変換（旧形式 → JSON）。一度きりの移行用。main の最新に合わせて何度でも作り直せる。
//
// 旧形式：src/data/entries.js（E）・entries-extra.js（補足）・numbers.js（図鑑番号）と
//         src/js/core.js の「data」区画の定数（RJP・MNOTE など）
// 新形式：src/data/entries/<id>.json（1件1ファイル）と src/data/shared.json（共有の一覧・注記・辞書）
//
// 使い方：node scripts/convert_entries.mjs [--check]
//   --check … 書き出さず、変換結果が旧形式と同じになるかだけ確かめる
// 旧形式のファイルが無い（移行済み）場合は何もしない。
import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';
import assert from 'node:assert/strict';

const ROOT = path.resolve(path.dirname(new URL(import.meta.url).pathname.replace(/^\/([A-Za-z]:)/, '$1')), '..');
const rd = p => fs.readFileSync(path.join(ROOT, p), 'utf8');
const CHECK = process.argv.includes('--check');

if (!fs.existsSync(path.join(ROOT, 'src/data/entries.js'))) {
  console.log('src/data/entries.js がありません（移行済み）。何もしません。');
  process.exit(0);
}

// ---- core.js の data 区画（/* ---------- data ---------- */ 〜 const U= の前）
const core = rd('src/js/core.js');
const a = core.indexOf('/* ---------- data ---------- */'), b = core.indexOf('\nconst U=');
if (a < 0 || b < 0) throw new Error('core.js の data 区画が見つかりません');
const coreData = core.slice(a, b + 1);
const coreNames = [...coreData.matchAll(/^const ([A-Za-z0-9_]+)=/gm)].map(m => m[1]);

// ---- entries-extra.js：1〜4行目は E への追記（変換時に各項目へ反映）、5行目以降は辞書と en/sh の計算
const extra = rd('src/data/entries-extra.js').split('\n');
const patchLines = [], dictSrc = [];
for (const l of extra) {
  if (!l.trim()) continue;
  if (/^const (SYM|PROF|LIGHT|SHADOW)=/.test(l)) dictSrc.push(l);
  else if (l.startsWith(';(()=>{const KM=')) dictSrc.push(l.slice(';(()=>{'.length));
  else if (l.startsWith(' for(const e of E){const x=X[e.id]')) { /* en/sh の計算（実行時に js/data.js で行う） */ }
  else if (l.startsWith(';(()=>{')) patchLines.push(l);
  else throw new Error('entries-extra.js に想定外の行があります：' + l.slice(0, 80));
}
const dictNames = ['SYM', 'PROF', 'LIGHT', 'SHADOW', 'KM', 'X'];

// ---- numbers.js：NOMAP だけ取り出す
const nums = rd('src/data/numbers.js');
const nomapLine = nums.split('\n').find(l => l.startsWith('const NOMAP='));

// ---- 評価
const mythArgs = new Map(); // myth() の出力 → 引数
const ctx = { console };
vm.createContext(ctx);
const run = (code, name) => vm.runInContext(code, ctx, { filename: name });
run(`const myth=a=>{const s=\`<div class="myth">\${a.map(([h,p])=>\`<div><h3>\${h}</h3><p>\${p}</p></div>\`).join("")}</div>\`;__mythArgs.set(s,JSON.parse(JSON.stringify(a)));return s};`, 'myth');
ctx.__mythArgs = mythArgs;
const exportNames = names => `;globalThis.__out={${names.join(',')}};`;
run(coreData + rd('src/data/entries.js') + '\n' + patchLines.join('\n') + '\n' + dictSrc.join('\n') + '\n' + nomapLine +
  exportNames([...coreNames, 'E', ...dictNames, 'NOMAP']), 'legacy');
const O = ctx.__out;
const E = O.E;

// ---- 共有定数への参照に置き換える
const byRef = new Map();      // オブジェクト（配列）→ 名前
const byStr = new Map();      // 文字列定数 → 名前
for (const n of coreNames) {
  const v = O[n];
  if (v && typeof v === 'object') byRef.set(v, n);
  else if (typeof v === 'string' && v.length >= 10) { if (!byStr.has(v)) byStr.set(v, n); }
}
const enc = (v, top = false) => {
  if (v && typeof v === 'object') {
    if (!top && byRef.has(v)) return { $ref: byRef.get(v) };
    if (Array.isArray(v)) return v.map(x => enc(x));
    return Object.fromEntries(Object.entries(v).map(([k, x]) => [k, enc(x)]));
  }
  if (typeof v === 'string') {
    if (!top && byStr.has(v)) return { $ref: byStr.get(v) };
    if (mythArgs.has(v)) return { $myth: mythArgs.get(v) };
  }
  return v;
};

// shared.json：core.js の定数と辞書（LIGHT・SHADOW・KM）
const shared = {};
for (const n of coreNames) shared[n] = enc(O[n], true);
for (const n of ['LIGHT', 'SHADOW', 'KM']) shared[n] = O[n];

// ---- 1件1ファイル
const ids = new Set();
for (const e of E) { if (ids.has(e.id)) throw new Error('id 重複：' + e.id); ids.add(e.id); }
for (const id of Object.keys(O.NOMAP)) if (!ids.has(id)) throw new Error('図鑑番号だけあって項目がない id：' + id);
// 項目のない id の辞書データ（今は使われていない）は失わないよう shared.json の UNUSED に残す
for (const n of ['SYM', 'PROF', 'X']) for (const id of Object.keys(O[n])) if (!ids.has(id)) ((shared.UNUSED ||= {})[n] ||= {})[id] = O[n][id];
const files = E.map((e, i) => {
  const r = { no: O.NOMAP[e.id] || '' };
  for (const [k, v] of Object.entries(e)) r[k] = enc(v);
  if (O.X[e.id]) r.energy = O.X[e.id];
  if (O.SYM[e.id] !== undefined) r.sym = O.SYM[e.id];
  if (O.PROF[e.id]) r.prof = O.PROF[e.id];
  return r;
});
const nos = new Map();
for (const f of files) if (f.no) { if (nos.has(f.no)) throw new Error(`図鑑番号重複：${f.no}（${nos.get(f.no)}・${f.id}）`); nos.set(f.no, f.id); }

// ---- 新形式から旧形式を組み立て直して一致を確かめる（js/data.js と同じ手順）
const mythFn = a => `<div class="myth">${a.map(([h, p]) => `<div><h3>${h}</h3><p>${p}</p></div>`).join('')}</div>`;
const S = {};
const R = v => Array.isArray(v) ? v.map(R) : v && typeof v === 'object' ? ('$ref' in v ? S[v.$ref] : '$myth' in v ? mythFn(v.$myth) : Object.fromEntries(Object.entries(v).map(([k, x]) => [k, R(x)]))) : v;
const sharedJ = JSON.parse(JSON.stringify(shared));
for (const n of coreNames) S[n] = R(sharedJ[n]);
for (const n of ['LIGHT', 'SHADOW', 'KM']) assert.deepStrictEqual(sharedJ[n], JSON.parse(JSON.stringify(O[n])));
const back = JSON.parse(JSON.stringify(files)).map(f => { const { no, energy, sym, prof, ...rest } = f; return R(rest); });
assert.deepStrictEqual(JSON.parse(JSON.stringify(back)), JSON.parse(JSON.stringify(E)), '変換結果が旧形式と一致しません');
for (const n of coreNames) assert.deepStrictEqual(JSON.parse(JSON.stringify(S[n])), JSON.parse(JSON.stringify(O[n])), '共有定数が一致しません：' + n);
console.log(`一致を確認：${files.length}件、共有定数 ${coreNames.length}個`);
if (CHECK) process.exit(0);

// ---- 書き出し
const dir = path.join(ROOT, 'src/data/entries');
fs.mkdirSync(dir, { recursive: true });
for (const f of fs.readdirSync(dir)) if (f.endsWith('.json')) fs.unlinkSync(path.join(dir, f));
for (const f of files) fs.writeFileSync(path.join(dir, f.id + '.json'), fmt(f) + '\n');
fs.writeFileSync(path.join(ROOT, 'src/data/shared.json'), fmt(shared) + '\n');
console.log(`書き出し：src/data/entries/ に ${files.length} ファイル、src/data/shared.json`);

// 1段目のキーごとに改行し、値は1行にまとめる（差分が見やすく、ファイルも小さい）
function fmt(o) {
  return '{\n' + Object.entries(o).map(([k, v]) => JSON.stringify(k) + ': ' + JSON.stringify(v)).join(',\n') + '\n}';
}
