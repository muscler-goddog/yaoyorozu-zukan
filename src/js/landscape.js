function paintLandscape() {
  const scene = $("mountains");
  if (!scene) return;
  const dark = document.documentElement.dataset.theme !== "light";
  let w = (scene.width = scene.clientWidth * 2),
    h = (scene.height = scene.clientHeight * 2),
    c = scene.getContext("2d"),
    mobile = w < 1362,
    seed = 711,
    r = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
  let col = (day, night) => (dark ? night : day),
    sky = c.createLinearGradient(0, 0, 0, h);
  sky.addColorStop(0, col("#faf8f1", "#101c2b"));
  sky.addColorStop(0.8, col("#f4e6ce", "#294357"));
  sky.addColorStop(1, col("#dedccc", "#142838"));
  c.fillStyle = sky;
  c.fillRect(0, 0, w, h);
  let sx = w * 0.5,
    sy = h * (mobile ? 0.72 : 0.766),
    radius = h * 0.06;
  c.fillStyle = col("#cf8456", "#f9e5b8");
  c.beginPath();
  c.arc(sx, sy, radius, 0, 7);
  c.fill();
  for (let f of [1.12, 1.2, 1.78, 2.55, 3.39]) {
    c.strokeStyle = col("#ae763c55", "#f8e3a636");
    c.lineWidth = 1.3;
    c.beginPath();
    c.arc(sx, sy, radius * f, 0, 7);
    c.stroke();
  }
  const water = h * 0.84;
  for (let j = 0; j < 7; j++) {
    let base = water + j * h * 0.026,
      amp = h * 0.44 * (1 - j * 0.081),
      phase = r() * 8,
      yvals = [];
    let tint = col(
      ["#e2cfae", "#d6c6a7", "#bbba9e", "#9ea994", "#788f82", "#496961", "#284944"][j],
      ["#405970", "#344c61", "#294359", "#20384d", "#142f44", "#0d2234", "#081825"][j],
    );
    let grad = c.createLinearGradient(0, base - amp * 0.51, 0, base);
    grad.addColorStop(0, tint);
    grad.addColorStop(1, j < 5 ? col("#efe9d9", "#416071") : tint);
    c.fillStyle = grad;
    c.beginPath();
    c.moveTo(0, h);
    for (let x = 0; x <= w; x++) {
      let u = x / w,
        edge = Math.abs(u - 0.5) * 2;
      let a =
        0.78 +
        0.14 * Math.sin(u * 19 + phase) +
        0.065 * Math.sin(u * 53 + j) +
        0.032 * Math.sin(u * 101 + phase) +
        0.02 * Math.sin(x * 0.13) +
        0.009 * Math.sin(x * 0.45);
      let y = base - amp * (0.09 + edge ** 1.22 * a) - r() * 3;
      yvals.push(y);
      c.lineTo(x, y);
    }
    c.lineTo(w, h);
    c.fill();
    if (j >= 3) {
      c.fillStyle = tint;
      for (let x = 0; x < w; x += 2 + Math.floor(r() * 6)) {
        let y = yvals[x],
          height = (0.26 + r() ** 2) * h * 0.008 * (j - 1);
        if (y > h || r() < 0.21) continue;
        c.beginPath();
        c.moveTo(x, y - height);
        for (let side of [1, -1]) {
          for (let i = 0; i < 7; i++) {
            let k = side === 1 ? i : 6 - i;
            c.lineTo(x + side * (k + 1) * height * 0.031, y - height + (k * height) / 6);
            c.lineTo(x + side * k * height * 0.019, y - height + ((k + 0.2) * height) / 6);
          }
        }
        c.fill();
      }
    }
    if (j === 2) {
      c.fillStyle = col("#f5ebd7", "#304d60");
      c.fillRect(0, water, w, h - water);
      for (let i = 0; i < 580; i++) {
        c.fillStyle = r() > 0.5 ? col("#97895e35", "#f2d8ae38") : col("#fff9edaa", "#0b263947");
        c.fillRect(sx + (r() - 0.5) * w * 0.68, water + r() * h * 0.16, r() * w * 0.049, 1 + r() * 2);
      }
    }
  }
  {
    let g = c.createLinearGradient(0, h * 0.24, 0, h * 0.78);
    g.addColorStop(0, col("#faf8f1", "#101c2b"));
    g.addColorStop(1, col("#faf8f100", "#101c2b00"));
    c.fillStyle = g;
    c.fillRect(0, 0, w, h);
  }
  for (let i = 0; i < (w * h) / 29; i++) {
    c.fillStyle = r() > 0.5 ? "#fff9de1c" : "#251c120b";
    c.fillRect(r() * w, r() * h, 1.7, 1.7);
  }
}
let landscapeFrame;
function refreshLandscape() {
  cancelAnimationFrame(landscapeFrame);
  landscapeFrame = requestAnimationFrame(paintLandscape);
}
window.addEventListener("resize", refreshLandscape);
new MutationObserver(refreshLandscape).observe(document.documentElement, {
  attributes: true,
  attributeFilter: ["data-theme"],
});

// 検索には従来の辞書名を使い、入口だけを短くする。
const moodLabels = [
  "心を落ち着けたい",
  "流れを変えたい",
  "一歩踏み出したい",
  "疲れを癒やしたい",
  "良縁を願いたい",
  "ひらめきがほしい",
  "実りを願いたい",
  "安心したい",
  "思いを手放したい",
  "決断したい",
  "自分らしくいたい",
  "新しい始まり",
  "不安を感じる",
  "イライラする",
  "後悔している",
  "少し疲れた",
  "決められない",
  "人と比べてしまう",
  "手放せない",
  "自信が持てない",
  "ひとりで寂しい",
  "人付き合いに疲れた",
  "ついていない",
  "気力が湧かない",
];

// 気持ちごとの読み物。辞書による全件検索とは別に、入口を一つ提案する。
const moodStories = {
  不安を感じる: ["shokannon", "人々の声に耳を傾ける観音菩薩。心配ごとを誰かに聞いてほしいときに。"],
  少し疲れた: ["tsukuyomi", "静かな夜を託された月読命。忙しい一日の終わりに、月の物語を。"],
  ひとりで寂しい: ["jizo", "道端で人々を見守るお地蔵さま。身近にある祈りのかたちをたどります。"],
  決められない: ["athena", "知恵を司るアテナ。いったん立ち止まり、選ぶための視点を変えたいときに。"],
  自信が持てない: ["amaterasu", "岩戸にこもった天照大御神が、周りの神々の助けで再び光を届ける物語です。"],
  手放せない: ["sakura", "満開のあと、風に花びらを預ける桜。移り変わりを見つめたいときに。"],
  心がざわつく: ["hasu", "泥に根を張り、水面に静かに咲く蓮。仏教で大切にされてきた清らかさの象徴です。"],
  先が見えない: [
    "amaterasu",
    "世界が闇に包まれたとき、神々は何をしたのでしょう。天岩戸の神話をひらいてみませんか。",
  ],
  心を落ち着けたい: ["shokannon", "人々の声に静かに耳を傾ける観音菩薩。慈悲の物語に触れてみませんか。"],
  一歩踏み出したい: ["amaterasu", "岩戸の外から聞こえた笑い声が、天照大御神の最初の一歩を誘いました。"],
  流れを変えたい: ["ganesha", "新しいことを始めるときに祈りを捧げる習慣がある、ガネーシャの物語です。"],
  疲れを癒やしたい: ["tsukuyomi", "夜の国を託された月読命。休む時間を大切にしたいときに。"],
  良縁を願いたい: ["okuninushi", "出雲大社に祀られる大国主命は、縁結びの神として親しまれています。"],
  ひらめきがほしい: ["benzaiten", "音楽や芸能の神として親しまれる弁財天。創作のきっかけを探しているときに。"],
  実りを願いたい: ["amaterasu", "伊勢神宮では、その年に収穫した新穀を天照大御神に捧げる神嘗祭が行われます。"],
  安心したい: ["jizo", "道のほとりや村の境に祀られる地蔵菩薩。暮らしのすぐそばにある信仰です。"],
  思いを手放したい: ["sakura", "散りゆく桜に、季節の移ろいを重ねてきた日本の文化をたどります。"],
  決断したい: ["athena", "知恵を司るアテナ。迷いの中で、考える時間を持ちたいときに。"],
  自分らしくいたい: ["hasu", "泥の中から清らかな花を咲かせる蓮。周りに流されずにいたいときに。"],
  新しい始まり: ["ganesha", "物事の始まりに祈りを捧げる、象の頭をもつ神ガネーシャを紹介します。"],
  イライラする: ["hasu", "水面に咲く蓮は、仏教で清らかさの象徴とされています。少し立ち止まりたいときに。"],
  後悔している: ["amaterasu", "岩戸に隠れたあと、再び外へ踏み出す天照大御神の物語です。"],
  人と比べてしまう: ["hasu", "泥の中から花を咲かせる蓮。自分のペースを大切にしたいときに。"],
  人付き合いに疲れた: ["tsukuyomi", "ひとりで静かに過ごしたいときに、夜を託された月読命の物語を。"],
  ついていない: ["ganesha", "障害を取り除くと伝えられるガネーシャ。気持ちを切り替えたいときに。"],
  気力が湧かない: ["jizo", "身近な道ばたで人々を見守るお地蔵さま。少し休みたいときに。"],
};
function currentStory() {
  const label = moodLabels[NAYAMI.findIndex((t) => t.name === gn)];
  return moodStories[label] || [];
}
function moodStory() {
  const [id, why] = currentStory();
  if (!id || !byId[id]) return "";
  if (vdFavMode) {
    if (!vdFavorites.has(id)) return "";
  }
  if (!vdFavMode && (q.trim() || grp !== "すべて" || tab !== "すべて" || gs.length || ga.length)) return "";
  return `<a class="mood-story" href="#${id}"><b>${esc(byId[id].name)}　→</b><span>${esc(why)}</span></a>`;
}

function moodPicker(selected) {
  const options = NAYAMI.map((t, i) => ({ ...t, label: moodLabels[i] || t.name }));
  const groups = [
    ["今の気持ち", options.slice(12)],
    ["叶えたい願い", options.slice(0, 12)],
  ];
  return (
    '<div class="need-picker"><div class="need-switch">' +
    groups
      .map(
        ([name], i) =>
          `<button type="button" aria-expanded="false" aria-controls="top-needs-${i}" data-need="${i}">${name}</button>`,
      )
      .join("") +
    "</div>" +
    groups
      .map(
        ([name, a], i) =>
          `<div class="nyb" role="group" aria-label="${name}" id="top-needs-${i}" hidden>${a
            .map(
              (t) =>
                `<button type="button" title="${esc(t.name)}" data-ny="${esc(t.name)}" aria-pressed="${t.name === selected}" style="--nc:${esc(t.col)}">${esc(t.label)}</button>`,
            )
            .join("")}</div>`,
      )
      .join("") +
    "</div>"
  );
}

function categoryColor(e) {
  if (/^#[0-9a-f]{6}$/i.test(e.col)) return e.col;
  return GROUPS.find(([, kinds]) => kinds.includes(kd(e)))?.[3] || "#a37636";
}
function catalogSymbol(e) {
  const glyph = e.fortune ? esc(e.fortune.item.symbol || "札") : letterArt(e);
  return glyph ? `<span aria-hidden="true">${glyph}</span>` : entSym(e);
}
const catalogIntroductions = {
  amaterasu: "天の岩戸から、世界に光を取り戻した太陽の神",
  dainichi: "宇宙そのものを表す、密教の中心仏",
  taho: "宝塔から、法華経の教えを証明した仏",
  tsukuyomi: "夜の国を託された、月の神"
};
function catalogIntroduction(e) {
  const intro = catalogIntroductions[e.id] || e.short || e.fortune?.item.theme || e.fsub;
  return (intro || "").trim().split(/[。\n]/, 1)[0];
}
function catalogCard(e, {favorites=false}={}) {
  if (e.id.startsWith("tarot/")) return tarotPreview(e.fortune.item);
  const subtitle = favorites
    ? `<small>${esc(e.yomi || e.fsub || "")}</small>`
    : `<small class="card-intro"><span>${esc(catalogIntroduction(e))}</span></small>`;
  return `<a class="leaf-card" style="--tone:${categoryColor(e)};--name-length:${Math.max(1,[...e.name].length)}" href="#${esc(e.id)}">${catalogSymbol(e)}<b>${esc(e.name)}</b>${subtitle}</a>`;
}

// 詳細ページを開くとき最初に表示するタブ名（空なら先頭のタブ）。一度使ったら空に戻す。
let pendingChapter = "";
// 既存の詳細情報をそのまま移動し、リンク・イベント・出典を保持する。
// 前へ・次へで移ったとき、開いていた見出し（ご利益など）を引き継ぐ。
let chapterShown = "", chapterCarry = "";
document.addEventListener("click", ev => {
  if (ev.target.closest?.(".entry-steps a[rel]")) chapterCarry = chapterShown;
});
function arrangeEntry(e) {
  const app = $("app");
  const profile = app.querySelector(".facts.prof"),
    book = profile.parentElement;
  book.classList.add("reading-room");
  const menu = document.createElement("div");
  menu.className = "chapter-menu";
  const panels = [];
  const add = (title, node) => {
    if (!node) return;
    const button = document.createElement("button");
    button.textContent = title;
    button.onclick = () => {
      chapterShown = title;
      for (const [key, panel] of panels) {
        panel.hidden = key !== button;
        key.setAttribute("aria-pressed", String(key === button));
      }
    };
    panels.push([button, node]);
    menu.append(button);
  };
  const info = book.querySelector(".dtl");
  if (e.id === "amaterasu" && info) {
    const story = document.createElement("section"),
      shrines = document.createElement("section");
    for (const [heading, body] of e.secs) {
      const dest = /神社|信仰|遷宮/.test(heading) ? shrines : story;
      dest.insertAdjacentHTML("beforeend", `<h2>${esc(heading)}</h2><div>${body}</div>`);
    }
    book.append(story, shrines);
    add("神話", story);
    add("基本情報", profile);
    add("神社・信仰", shrines);
    add("詳細・出典", info);
  } else {
    add("基本情報", profile);
    add("詳細・出典", info);
  }
  add(
    e.kind === "神" || e.kind === "仏" ? "ご利益" : "エネルギー",
    book.querySelector(".gcards")?.parentElement,
  );
  const msg = book.querySelector(".emsg");
  if (msg) {
    msg.classList.add("open");
    msg.querySelector(".emsg-more")?.remove();
    const note = document.createElement("p");
    note.className = "creation-note";
    note.textContent =
      e.id === "amaterasu" ? "神話に着想を得た創作の言葉です。" : "このメッセージは創作です。";
    msg.append(note);
    add("心に寄せて", msg);
  }
  book.prepend(menu);
  // 「今日のご縁」からの遷移は pendingChapter を優先し、それ以外は前後の移動で引き継いだ見出し（chapterCarry）を使う。
  const carry = pendingChapter || chapterCarry;
  pendingChapter = "";
  chapterCarry = "";
  const buttons = [...menu.children];
  const wanted = carry && buttons.find(b => b.textContent === carry);
  (wanted || (carry && buttons.find(b => b.textContent === "基本情報")) || menu.firstElementChild).click();
}

// お気に入りの画廊。図鑑本体のカードと詳細画の指定には影響させない。
function favoriteEntries() {
  const [storyId] = currentStory();
  return E.filter(e => vdFavorites.has(e.id) && (!gn || e.id === storyId || nyOf(e).includes(gn)));
}
function renderCollection() {
  const area = $("collection");
  const entries = favoriteEntries();
  area.hidden = !vdFavMode || isKinshipRoute();
  if (area.hidden) return;
  const row = area.querySelector(".art-row");
  if (!entries.length) {
    row.innerHTML = vdFavorites.size ? '<p>この条件に合うお気に入りはありません。</p>' : '<p>お気に入りはまだありません。</p>';
    return;
  }
  if (row.dataset.need === gn && row.querySelector("a")) return;
  row.dataset.need = gn;
  row.innerHTML = entries.map(e => catalogCard(e, {favorites:true})).join("");
  row.onclick = ev => {
    const link = ev.target.closest("a");
    if (link && !ev.metaKey && !ev.ctrlKey && !ev.shiftKey) galleryTarget = link.hash;
  };
}


// 実際にはみ出す距離に合わせて、紹介文を一定の速さで流す。
function measureCardIntro(event) {
  const card = event.target.closest(".leaf-card");
  const intro = card?.querySelector(".card-intro");
  if (!intro || (event.type === "pointerover" && card.contains(event.relatedTarget))) return;
  const distance = intro.firstElementChild.getBoundingClientRect().width - intro.clientWidth;
  intro.classList.toggle("is-overflowing", distance > 1);
  intro.style.setProperty("--intro-travel", `${-distance}px`);
  intro.style.setProperty("--intro-duration", `${Math.max(.4, distance / 40)}s`);
}
document.addEventListener("pointerover", measureCardIntro);
document.addEventListener("focusin", measureCardIntro);
