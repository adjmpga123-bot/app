const LESSONS = {
  Python: [
    { q: "リストの末尾に要素を追加するメソッドは？", code: "nums = [1, 2, 3]\nnums.____(4)", choices: ["append", "push", "add", "insert_end"], ans: 0, tip: "Pythonのlistは append() で末尾に追加します。" },
    { q: "f文字列で変数を埋め込む書き方は？", code: "name = 'Ken'\nmsg = ____'Hello {name}'", choices: ["f", "$", "`", "r"], ans: 0, tip: "文字列の前に f を付けると {式} が展開されます。" },
    { q: "辞書のキーを安全に取得するメソッドは？", code: "d = {'a': 1}\nval = d.____('b', 0)", choices: ["get", "fetch", "find", "at"], ans: 0, tip: "get(key, default) はキーがなくても例外になりません。" },
    { q: "リスト内包表記で偶数だけ抽出する書き方は？", code: "evens = [x for x in range(6) ____ x % 2 == 0]", choices: ["if", "when", "where", "filter"], ans: 0, tip: "内包表記の条件絞り込みは末尾に if 条件 と書きます。" },
    { q: "ファイルを開いて自動で閉じる構文は？", code: "____ open('memo.txt', encoding='utf-8') as f:\n    text = f.read()", choices: ["with", "using", "try", "auto"], ans: 0, tip: "with文を使うと処理後に自動で close() されます。" }
  ],
  HTML: [
    { q: "見出しのうち最も重要度が高いタグは？", code: "____タイトル____", choices: ["<h1> / </h1>", "<head> / </head>", "<title> / </title>", "<h0> / </h0>"], ans: 0, tip: "<h1> がページ最上位の見出しです。" },
    { q: "リンクを作成する要素はどれ？", code: "<____ href='https://example.com'>公式</a>", choices: ["a", "link", "url", "nav"], ans: 0, tip: "ハイパーリンクは <a> タグを使います。" },
    { q: "入力欄を作るフォーム要素は？", code: "<____ type='email' required>", choices: ["input", "field", "text", "box"], ans: 0, tip: "フォーム部品の基本は <input> です。" },
    { q: "画像を表示するとき代替テキストを指定する属性は？", code: "<img src='cat.png' ____='眠る猫'>", choices: ["alt", "title", "label", "caption"], ans: 0, tip: "alt属性は読み上げ対応や画像欠損時の表示に必須です。" },
    { q: "ページの主要コンテンツを囲むセマンティックタグは？", code: "<body>\n  <header>...</header>\n  <____>...</____>\n</body>", choices: ["main", "div", "body2", "center"], ans: 0, tip: "主要な中身は <main> で囲むと構造が明確になります。" }
  ],
  CSS: [
    { q: "要素を横並びにするレイアウト指定は？", code: ".row {\n  display: ____;\n}", choices: ["flex", "block", "inline-table", "flow"], ans: 0, tip: "Flexbox（display: flex）で柔軟に横並びできます。" },
    { q: "角を丸くするプロパティは？", code: ".card {\n  ____: 16px;\n}", choices: ["border-radius", "corner-size", "round", "outline-radius"], ans: 0, tip: "border-radius で角丸を指定します。" },
    { q: "内側余白を指定するプロパティは？", code: ".box {\n  ____: 12px 20px;\n}", choices: ["padding", "margin", "gap", "inset"], ans: 0, tip: "padding は枠線内の余白、margin は外の余白です。" },
    { q: "FlexboxやGridで要素同士のすき間を指定するのは？", code: ".grid {\n  display: grid;\n  ____: 12px;\n}", choices: ["gap", "space", "margin-all", "gutter"], ans: 0, tip: "gap を使うと子要素どうしの間隔を一括で整えられます。" },
    { q: "カスタム変数 --main を参照する書き方は？", code: "a {\n  color: ____;\n}", choices: ["var(--main)", "$main", "get(--main)", "@main"], ans: 0, tip: "CSS変数は var(--名前) で呼び出します。" }
  ],
  JavaScript: [
    { q: "再代入できない定数を宣言するキーワードは？", code: "____ API_URL = '/v1';", choices: ["const", "let", "var", "final"], ans: 0, tip: "基本は const を使い、再代入が必要なら let を使います。" },
    { q: "厳密等価（型も含めて比較）の演算子は？", code: "if (value ____ 0) {}", choices: ["===", "==", "=", "!="], ans: 0, tip: "=== は暗黙の型変換をせず比較します。" },
    { q: "配列の各要素を変換して新配列を作るのは？", code: "const doubled = arr.____(x => x * 2);", choices: ["map", "forEach", "some", "reduceRight"], ans: 0, tip: "map() は変換後の新しい配列を返します。" },
    { q: "Promiseの結果を待つキーワードは？", code: "async function load() {\n  const res = ____ fetch('/api');\n}", choices: ["await", "wait", "yield", "defer"], ans: 0, tip: "async関数の中で await を使うと非同期処理を読みやすく書けます。" },
    { q: "nullまたはundefinedのときだけ右側の値を返す演算子は？", code: "const name = input ____ 'ゲスト';", choices: ["??", "||", "&&", "?:"], ans: 0, tip: "??（Null合体演算子）は 0 や '' を誤って上書きしません。" }
  ],
  TypeScript: [
    { q: "関数の引数に型を付ける書き方は？", code: "function add(a____ b: number): number {\n  return a + b;\n}", choices: [": number,", " as number,", "= number,", "? number,"], ans: 0, tip: "パラメータ名の後ろに : 型 を書きます。" },
    { q: "オブジェクトの型定義に使える構文は？", code: "____ User {\n  id: number;\n  name: string;\n}", choices: ["interface", "struct", "schema", "record"], ans: 0, tip: "interface または type でオブジェクト型を定義できます。" },
    { q: "Union型（文字列または数値）の表現は？", code: "let id: ____ = 'abc';", choices: ["string | number", "string & number", "string, number", "either<string, number>"], ans: 0, tip: "| でUnion型を表します。" },
    { q: "省略可能なプロパティにする記号は？", code: "type Profile = {\n  name: string;\n  bio____: string;\n};", choices: ["?", "!", "*", "~"], ans: 0, tip: "プロパティ名の後ろに ? を付けるとオプショナルになります。" },
    { q: "あらゆる型を安全に受け取る（絞り込みが必要）型は？", code: "let data: ____ = JSON.parse(raw);", choices: ["unknown", "any", "never", "void"], ans: 0, tip: "anyと違い、unknownは型チェックしてから使うので安全です。" }
  ],
  Ruby: [
    { q: "配列の各要素を回す代表的なメソッドは？", code: "[1, 2, 3].____ { |n| puts n }", choices: ["each", "forEach", "map_all", "loop"], ans: 0, tip: "Rubyでは each とブロックの組み合わせが定番です。" },
    { q: "シンボル（不変の識別子）の書き方は？", code: "status = ____", choices: [":ready", "$ready", "@ready", "#ready"], ans: 0, tip: "コロン始まりの :ready がシンボルです。" },
    { q: "メソッドの戻り値としてよく使われるのは？", code: "def greet(name)\n  ____\nend", choices: ["\"Hi, #{name}\"", "return! name", "echo name", "out name"], ans: 0, tip: "Rubyは最後に評価された式が自動的に戻り値になります。" },
    { q: "文字列の中に変数を埋め込む記法は？", code: "name = 'Ren'\nputs \"Hello, ____!\"", choices: ["#{name}", "${name}", "{name}", "%(name)"], ans: 0, tip: "ダブルクォート文字列内で #{式} を使います。" },
    { q: "配列を条件で絞り込むメソッドは？", code: "[1, 2, 3, 4].____ { |n| n.even? }", choices: ["select", "where", "pick", "match"], ans: 0, tip: "select（別名 filter）で条件に合う要素だけ残せます。" }
  ],
  PHP: [
    { q: "変数の先頭に付ける記号は？", code: "____greeting = 'Hello';", choices: ["$", "@", "%", "&"], ans: 0, tip: "PHPの変数は必ず $ で始まります。" },
    { q: "連想配列を作る書き方は？", code: "$user = ____'name' => 'Aoi', 'role' => 'admin'];", choices: ["[", "(", "{", "<"], ans: 0, tip: "現代のPHPでは短縮配列構文 [...] を使います。" },
    { q: "文字列を連結する演算子は？", code: "$full = $first ____ $last;", choices: [".", "+", "&", "::"], ans: 0, tip: "PHPの文字列連結はドット（.）です。" },
    { q: "配列の要素数を取得する組み込み関数は？", code: "$len = ____($items);", choices: ["count", "length", "size", "len"], ans: 0, tip: "配列の長さは count($array) で取得します。" },
    { q: "オブジェクトのプロパティやメソッドへアクセスする記号は？", code: "$user____getName();", choices: ["->", ".", "::", "=>"], ans: 0, tip: "インスタンスの呼び出しはアロー演算子 -> を使います。" }
  ]
};

const EXTERNAL_SOURCES = {
  Python: "./data/python.json",
  HTML: "./data/html.json",
  CSS: "./data/css.json",
  JavaScript: "./data/javascript.json",
  TypeScript: "./data/typescript.json",
  Ruby: "./data/ruby.json",
  PHP: "./data/php.json"
};

const GUIDES = {
  Python: [
    { title: "変数とf文字列", desc: "型宣言は不要。文字列の前に f を付けると変数をそのまま埋め込める。", code: "name = 'Aoi'\nscore = 92\nprint(f'{name}: {score}点')" },
    { title: "リストと辞書", desc: "list は append() で追加、dict は get() を使うとキー欠損でも落ちない。", code: "nums = [1, 2]\nnums.append(3)\nuser = {'name': 'Ken'}\nprint(user.get('age', '未登録'))" },
    { title: "内包表記とwith文", desc: "短い変換・絞り込みは内包表記、ファイル操作は with open() が定番。", code: "evens = [x for x in range(6) if x % 2 == 0]\nwith open('a.txt', encoding='utf-8') as f:\n    data = f.read()" }
  ],
  HTML: [
    { title: "見出しと構造タグ", desc: "<h1> を最上位にし、<header> / <main> / <footer> で意味ごとに分ける。", code: "<main>\n  <h1>見出し</h1>\n  <section><p>本文</p></section>\n</main>" },
    { title: "リンクと画像", desc: "<a> に href、<img> には必ず代替テキスト alt を指定する。", code: "<a href='https://example.com'>公式サイト</a>\n<img src='logo.png' alt='アプリロゴ'>" },
    { title: "フォームの基本", desc: "type 属性と required を使うだけでブラウザ標準の入力チェックが効く。", code: "<form>\n  <input type='email' required placeholder='mail@example.com'>\n  <button type='submit'>送信</button>\n</form>" }
  ],
  CSS: [
    { title: "Flexboxで整列", desc: "横並び・中央寄せ・余白調整は display: flex と gap が一番手軽。", code: ".row {\n  display: flex;\n  align-items: center;\n  gap: 12px;\n}" },
    { title: "余白と角丸", desc: "padding は枠線の内側、margin は外側の余白。border-radius で角丸。", code: ".card {\n  padding: 16px;\n  margin-bottom: 12px;\n  border-radius: 14px;\n}" },
    { title: "CSS変数", desc: ":root に色などをまとめておくとテーマ変更やダークモード対応が楽。", code: ":root { --accent: #5eead4; }\n.btn { background: var(--accent); }" }
  ],
  JavaScript: [
    { title: "const / let と ===", desc: "再代入しない値は const。比較は型まで見る === を徹底するとバグが減る。", code: "const max = 10;\nlet count = 0;\nif (count === 0) count++;" },
    { title: "map / filter", desc: "元の配列を壊さずに変換（map）・絞り込み（filter）した新配列を作る。", code: "const nums = [1, 2, 3, 4];\nconst res = nums.filter(n => n > 1).map(n => n * 2);" },
    { title: "async / await と ??", desc: "非同期処理は await でスッキリ書ける。null/undefined対策は ??。", code: "const res = await fetch('/api');\nconst name = res.name ?? 'ゲスト';" }
  ],
  TypeScript: [
    { title: "型注釈とUnion型", desc: "変数・引数・戻り値に : 型 を書く。複数候補は | でつなぐ。", code: "let id: string | number = 1;\nfunction add(a: number, b: number): number {\n  return a + b;\n}" },
    { title: "interface / type", desc: "オブジェクトの形を定義。省略してよい項目には ? を付ける。", code: "interface User {\n  id: number;\n  name: string;\n  bio?: string;\n}" },
    { title: "unknown で安全に", desc: "中身が不明な値は any より unknown を使い、typeof 等で絞り込む。", code: "function show(v: unknown) {\n  if (typeof v === 'string') console.log(v.toUpperCase());\n}" }
  ],
  Ruby: [
    { title: "シンボルと文字列展開", desc: "キーや状態名には :ok のようなシンボル、埋め込みは #{変数}。", code: "status = :ready\nname = 'Ren'\nputs \"#{name}: #{status}\"" },
    { title: "each / select / map", desc: "繰り返しは each、絞り込みは select、変換は map とブロック {}。", code: "nums = [1, 2, 3, 4]\nevens = nums.select { |n| n.even? }" },
    { title: "暗黙の戻り値", desc: "メソッドは最後に評価された値がそのまま返るため return を省略しがち。", code: "def greet(name)\n  \"Hi, #{name}!\"\nend" }
  ],
  PHP: [
    { title: "変数と文字列連結", desc: "変数は必ず $ から始まる。文字列どうしは + ではなく . でつなぐ。", code: "$first = 'Taro';\n$full = $first . ' Yamada';\necho $full;" },
    { title: "連想配列とcount", desc: "キー => 値 で連想配列を作り、要素数は count() で調べる。", code: "$user = ['name' => 'Aoi', 'role' => 'admin'];\necho count($user);" },
    { title: "オブジェクト操作", desc: "インスタンスのプロパティやメソッド呼び出しには -> を使う。", code: "$name = $userObj->getName();" }
  ]
};

const LANGS = Object.keys(LESSONS);
const STORAGE_KEY = "CODEDECK_PWA_V1";

let state = {
  mode: "quiz",
  lang: "Python",
  qIndex: 0,
  reviewIndex: 0,
  xp: 0,
  streak: 0,
  solved: Object.fromEntries(LANGS.map(l => [l, []])),
  mistakes: []
};

let currentQuestion = null;

function normalizeExternalQuestion(raw) {
  if (!raw || typeof raw !== "object") return null;
  if (Array.isArray(raw.choices) && typeof raw.ans === "number") {
    return {
      q: raw.q ?? raw.question ?? "",
      code: raw.code ?? "",
      choices: raw.choices,
      ans: raw.ans,
      tip: raw.tip ?? raw.explanation ?? ""
    };
  }
  if (Array.isArray(raw.options) && typeof raw.answer === "number") {
    return {
      q: raw.question ?? "",
      code: raw.code ?? "",
      choices: raw.options,
      ans: raw.answer,
      tip: raw.explanation ?? ""
    };
  }
  return null;
}

function showLoadError(msg) {
  console.error("[CodeDeck]", msg);
  let el = document.getElementById("load-error-banner");
  if (!el) {
    el = document.createElement("div");
    el.id = "load-error-banner";
    el.style.cssText = "margin:12px 0;padding:10px 12px;border-radius:10px;background:rgba(239,68,68,.18);color:#fecaca;font-size:12px;";
    const grid = document.getElementById("progress-grid");
    if (grid && grid.parentNode) grid.parentNode.insertBefore(el, grid);
  }
  el.textContent = msg;
}

async function loadExternalLessons() {
  const uniqueUrls = [...new Set(Object.values(EXTERNAL_SOURCES))];
  const cache = new Map();

  await Promise.all(
    uniqueUrls.map(async (url) => {
      try {
        const res = await fetch(`${url}?v=${Date.now()}`, { cache: "no-store" });
        if (!res.ok) {
          showLoadError(`JSON読み込み失敗 (${res.status}): ${url}`);
          return;
        }
        const data = await res.json();
        if (!Array.isArray(data)) {
          showLoadError(`JSON形式エラー (配列ではありません): ${url}`);
          return;
        }
        cache.set(url, data.map(normalizeExternalQuestion).filter(Boolean));
      } catch (err) {
        showLoadError(`JSON通信/構文エラー: ${url} (${err.message})`);
      }
    })
  );

  for (const [lang, url] of Object.entries(EXTERNAL_SOURCES)) {
    const items = cache.get(url);
    if (items && items.length > 0 && LESSONS[lang]) {
      const existingPrompts = new Set(LESSONS[lang].map(item => item.q));
      const merged = items.filter(item => !existingPrompts.has(item.q));
      LESSONS[lang] = [...LESSONS[lang], ...merged];
    }
  }
}

function buildShuffledChoices(item) {
  const indexed = item.choices.map((text, idx) => ({ text, isCorrect: idx === item.ans }));
  for (let i = indexed.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [indexed[i], indexed[j]] = [indexed[j], indexed[i]];
  }
  return {
    choices: indexed.map(x => x.text),
    ansIndex: indexed.findIndex(x => x.isCorrect)
  };
}

function load() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      state = { ...state, ...parsed };
      if (!Array.isArray(state.mistakes)) state.mistakes = [];
      for (const l of LANGS) {
        if (!Array.isArray(state.solved[l])) state.solved[l] = [];
      }
    }
  } catch (_) {}
}

function save() {
  try { localStorage.setItem(STORAGE_KEY, JSON.stringify(state)); } catch (_) {}
}

function keyMatch(m, lang, idx) { return m.lang === lang && m.idx === idx; }
function setMode(mode) { state.mode = mode; state.reviewIndex = 0; save(); renderAll(); }
function selectLang(lang) { state.lang = lang; state.qIndex = 0; if (state.mode === "review") state.mode = "quiz"; save(); renderAll(); }

function renderTop() {
  document.getElementById("xp").textContent = state.xp;
  document.getElementById("streak").textContent = state.streak;
  document.getElementById("mistake-count").textContent = state.mistakes.length;
  document.getElementById("review-badge").textContent = state.mistakes.length;
  ["quiz", "review", "guide"].forEach(m => document.getElementById(`mode-${m}`).classList.toggle("active", state.mode === m));
  const bar = document.getElementById("lang-bar");
  bar.style.display = state.mode === "review" ? "none" : "flex";
  bar.innerHTML = LANGS.map(l => `<button class="lang-btn ${l === state.lang ? "active" : ""}" type="button" onclick="selectLang('${l}')">${l}</button>`).join("");
}

function renderQuizCard(targetLang, qIdx, posLabel, isReview) {
  const item = LESSONS[targetLang][qIdx];
  const shuffled = buildShuffledChoices(item);
  currentQuestion = {
    lang: targetLang,
    qIdx,
    isReview,
    tip: item.tip,
    choices: shuffled.choices,
    ansIndex: shuffled.ansIndex
  };
  const card = document.getElementById("main-card");
  card.innerHTML = `
    <div class="meta">
      <span class="badge ${isReview ? "review" : ""}">${isReview ? "🔁 復習中" : "📝 通常"} ・ ${targetLang}</span>
      <span>${posLabel}</span>
    </div>
    <p class="prompt">${escapeHtml(item.q)}</p>
    ${item.code ? `<pre>${escapeHtml(item.code)}</pre>` : ""}
    <div class="choices" id="q-choices">
      ${shuffled.choices.map((c, i) => `<button class="choice" type="button" onclick="answer(${i})">${escapeHtml(c)}</button>`).join("")}
    </div>
    <div class="feedback" id="q-feedback"></div>
    <div class="actions">
      <button class="btn ghost" type="button" onclick="resetProgress()">進捗リセット</button>
      <button class="btn" id="next-btn" type="button" onclick="nextQuestion()" disabled>${isReview ? "次の復習へ" : "次の問題へ"}</button>
    </div>
  `;
}

function renderMain() {
  const card = document.getElementById("main-card");
  if (state.mode === "guide") {
    currentQuestion = null;
    const items = GUIDES[state.lang] || [];
    card.innerHTML = `
      <div class="meta"><span class="badge">📘 解説カード ・ ${state.lang}</span><span>${items.length}枚のチートシート</span></div>
      <div class="cheat-grid">
        ${items.map(g => `<div class="cheat-item"><h3>${g.title}</h3><p>${g.desc}</p><pre>${escapeHtml(g.code)}</pre></div>`).join("")}
      </div>
      <div class="actions"><span></span><button class="btn" type="button" onclick="setMode('quiz')">${state.lang} のクイズに挑戦</button></div>
    `;
    return;
  }
  if (state.mode === "review") {
    if (state.mistakes.length === 0) {
      currentQuestion = null;
      card.innerHTML = `<div class="empty-state"><strong>🎉 復習する問題はありません！</strong>間違えた問題が出ると、ここに自動でたまります。</div><div class="actions" style="justify-content:center;"><button class="btn" type="button" onclick="setMode('quiz')">クイズに戻る</button></div>`;
      return;
    }
    const target = state.mistakes[state.reviewIndex % state.mistakes.length];
    renderQuizCard(target.lang, target.idx, `残り ${state.mistakes.length} 問`, true);
    return;
  }
  const list = LESSONS[state.lang];
  const qIdx = state.qIndex % list.length;
  renderQuizCard(state.lang, qIdx, `${qIdx + 1} / ${list.length}`, false);
}

function answer(choiceIdx) {
  if (!currentQuestion) return;
  const { lang, qIdx, isReview, tip, choices, ansIndex } = currentQuestion;
  const btns = [...document.querySelectorAll("#q-choices .choice")];
  btns.forEach((b, i) => { b.disabled = true; if (i === ansIndex) b.classList.add("ok"); else if (i === choiceIdx) b.classList.add("ng"); });
  const fb = document.getElementById("q-feedback");
  fb.classList.add("show");
  const correctLabel = choices[ansIndex];
  if (choiceIdx === ansIndex) {
    state.streak += 1;
    const gain = (isReview ? 20 : 15) + Math.min(25, state.streak * 3);
    state.xp += gain;
    if (!state.solved[lang].includes(qIdx)) state.solved[lang].push(qIdx);
    if (isReview) {
      state.mistakes = state.mistakes.filter(m => !keyMatch(m, lang, qIdx));
      fb.innerHTML = `✅ <strong>復習クリア！</strong> +${gain} XP<br>${escapeHtml(tip)}`;
    } else {
      fb.innerHTML = `✅ <strong>正解！</strong> +${gain} XP<br>${escapeHtml(tip)}`;
    }
  } else {
    state.streak = 0;
    if (!state.mistakes.some(m => keyMatch(m, lang, qIdx))) state.mistakes.push({ lang, idx: qIdx });
    fb.innerHTML = `❌ <strong>惜しい！</strong> 正解は <code>${escapeHtml(correctLabel)}</code><br>${escapeHtml(tip)}`;
  }
  document.getElementById("next-btn").disabled = false;
  save(); renderTop(); renderProgress();
}

function nextQuestion() {
  if (state.mode === "review") {
    if (state.mistakes.length > 0) state.reviewIndex = (state.reviewIndex + 1) % state.mistakes.length;
  } else {
    state.qIndex += 1;
  }
  save(); renderMain();
}

function renderProgress() {
  const grid = document.getElementById("progress-grid");
  grid.innerHTML = LANGS.map(l => {
    const done = (state.solved[l] || []).length;
    const total = LESSONS[l].length;
    const miss = state.mistakes.filter(m => m.lang === l).length;
    return `<div class="mini"><strong>${l}</strong>${done} / ${total} クリア${miss > 0 ? `<span class="miss">要復習 ${miss}</span>` : ""}</div>`;
  }).join("");
}

function resetProgress() {
  localStorage.removeItem(STORAGE_KEY);
  state = { mode: "quiz", lang: state.lang, qIndex: 0, reviewIndex: 0, xp: 0, streak: 0, solved: Object.fromEntries(LANGS.map(l => [l, []])), mistakes: [] };
  renderAll();
}

function escapeHtml(str) {
  return String(str).replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll(">", "&gt;");
}

function renderAll() { renderTop(); renderMain(); renderProgress(); }

let deferredPrompt = null;
const installBtn = document.getElementById("install-btn");
window.addEventListener("beforeinstallprompt", (e) => {
  e.preventDefault();
  deferredPrompt = e;
  installBtn.classList.add("show");
});
installBtn.addEventListener("click", async () => {
  if (!deferredPrompt) return;
  deferredPrompt.prompt();
  await deferredPrompt.userChoice;
  deferredPrompt = null;
  installBtn.classList.remove("show");
});

const isIos = /iphone|ipad|ipod/i.test(navigator.userAgent);
const isStandalone = window.matchMedia("(display-mode: standalone)").matches || window.navigator.standalone;
if (isIos && !isStandalone) document.getElementById("ios-tip").classList.add("show");

if ("serviceWorker" in navigator) {
  window.addEventListener("load", () => {
    navigator.serviceWorker.register("./sw.js").catch(() => {});
  });
}

load();
renderAll();
loadExternalLessons().then(() => renderAll());