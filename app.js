const STORAGE_KEY = "grammar_pro_v2";

const TOPIC_DEFS = {
  pos: "<strong>Parts of Speech (शब्द-भेद):</strong> अंग्रेज़ी के सभी शब्दों को उनके काम के आधार पर 8 भागों में बाँटा गया है — Noun, Pronoun, Adjective, Verb, Adverb, Preposition, Conjunction और Interjection।",
  tense: "<strong>Tense (काल):</strong> क्रिया के होने के समय को Tense कहते हैं — Present (वर्तमान), Past (भूत) और Future (भविष्य)।"
};

const CURRICULUM = {
  pos: [
    { id: "noun", en: "Noun", hi: "संज्ञा", total: 5, color: "#0f4c5c", def: "व्यक्ति, स्थान, वस्तु या भाव का नाम।", ex: ["Ram lives in Patna."] },
    { id: "pronoun", en: "Pronoun", hi: "सर्वनाम", total: 11, color: "#1f5e6e", def: "संज्ञा के स्थान पर आने वाले शब्द।", ex: ["She is reading."] },
    { id: "adjective", en: "Adjective", hi: "विशेषण", total: 10, color: "#2b6cb0", def: "संज्ञा या सर्वनाम की विशेषता बताने वाले शब्द।", ex: ["Honest boy."] },
    { id: "verb", en: "Verb", hi: "क्रिया", total: 5, color: "#0f766e", def: "काम या अवस्था बताने वाले शब्द।", ex: ["Birds fly."] },
    { id: "adverb", en: "Adverb", hi: "क्रिया-विशेषण", total: 10, color: "#6d28d9", def: "क्रिया की रीति, समय या स्थान बताने वाले शब्द।", ex: ["He runs fast."] },
    { id: "preposition", en: "Preposition", hi: "संबंधबोधक", total: 4, color: "#b45309", def: "संज्ञा/सर्वनाम का संबंध बताने वाले शब्द।", ex: ["Book on table."] },
    { id: "conjunction", en: "Conjunction", hi: "समुच्चयबोधक", total: 3, color: "#be123c", def: "शब्दों या वाक्यों को जोड़ने वाले शब्द।", ex: ["Ram and Shyam."] },
    { id: "interjection", en: "Interjection", hi: "विस्मयादिबोधक", total: 6, color: "#0369a1", def: "अचानक भाव दिखाने वाले शब्द।", ex: ["Hurrah! We won."] }
  ],
  tense: [
    { id: "present", en: "Present Tense", hi: "वर्तमान काल", total: 12, color: "#0f4c5c", def: "अभी होने वाली क्रिया या आदत।", ex: ["I go to school."] },
    { id: "past", en: "Past Tense", hi: "भूतकाल", total: 12, color: "#d97706", def: "बीते समय में हुई क्रिया।", ex: ["He went home."] },
    { id: "future", en: "Future Tense", hi: "भविष्यकाल", total: 12, color: "#059669", def: "आने वाले समय में होने वाली क्रिया।", ex: ["They will play."] }
  ]
};

const defaultStore = { theme: "light", xp: 0, completed: {} };
let store = { ...defaultStore };
try {
  const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) || "null");
  if (saved) store = { ...defaultStore, ...saved, completed: saved.completed || {} };
} catch (_) {}

function saveStore() {
  try { localStorage.setItem(STORAGE_KEY, JSON.stringify(store)); } catch (_) {}
}

const state = {
  view: "home",
  homeTopic: "pos",
  progTopic: null,
  activeGroup: "pos",
  activeIdx: 0,
  flashIdx: 0,
  quizIdx: 0
};

function applyTheme() {
  document.documentElement.setAttribute("data-theme", store.theme);
  document.getElementById("themeBtn").textContent = store.theme === "dark" ? "☀️" : "🌙";
  document.getElementById("xpPill").textContent = `⚡ ${store.xp} XP`;
}

function showView(name) {
  state.view = name;
  document.querySelectorAll(".view").forEach(v => v.classList.remove("active"));
  document.getElementById(`view-${name}`).classList.add("active");
  document.querySelectorAll(".nav-btn").forEach(b => b.classList.toggle("active", b.dataset.tab === name));
  document.getElementById("backBtn").classList.toggle("hidden", name !== "lesson");
  if (name === "home") renderHome();
  if (name === "quiz") renderQuiz();
  if (name === "flash") renderFlash();
  if (name === "progress") renderProgress();
}

function renderHome() {
  document.querySelectorAll("#homeTopicBar .topic-btn").forEach(b => {
    b.classList.toggle("active", b.dataset.topic === state.homeTopic);
  });
  document.getElementById("topicDefBox").innerHTML = TOPIC_DEFS[state.homeTopic] || "";

  const list = CURRICULUM[state.homeTopic];
  document.getElementById("homeList").innerHTML = list.map((item, idx) => {
    const done = store.completed[`${state.homeTopic}:${item.id}`] ? "✅" : `${item.total} पाठ`;
    return `<button type="button" class="item-btn" data-idx="${idx}">
      <div><strong>${item.en}</strong> <span class="muted-sm">(${item.hi})</span></div>
      <span>${done}</span>
    </button>`;
  }).join("");

  document.querySelectorAll("#homeList .item-btn").forEach(btn => {
    btn.addEventListener("click", () => {
      state.activeGroup = state.homeTopic;
      state.activeIdx = Number(btn.dataset.idx);
      const item = CURRICULUM[state.activeGroup][state.activeIdx];
      document.getElementById("lessonTitle").textContent = item.en;
      document.getElementById("lessonHi").textContent = item.hi;
      document.getElementById("lessonDef").textContent = item.def;
      document.getElementById("lessonExamples").innerHTML = item.ex
        .map(e => `<div class="card" style="padding:10px;">${e}</div>`)
        .join("");
      showView("lesson");
    });
  });
}

function renderProgress() {
  const allItems = [...CURRICULUM.pos, ...CURRICULUM.tense];
  const doneCount = allItems.filter(it => {
    const grp = CURRICULUM.pos.includes(it) ? "pos" : "tense";
    return Boolean(store.completed[`${grp}:${it.id}`]);
  }).length;
  document.getElementById("progSummary").textContent = `${doneCount} / ${allItems.length} टॉपिक पूरे`;
  document.getElementById("progSub").textContent = `कुल XP: ${store.xp}`;

  document.querySelectorAll("#progTopicBar .topic-btn").forEach(btn => {
    btn.classList.toggle("active", btn.dataset.ptopic === state.progTopic);
  });

  const bars = document.getElementById("progBars");
  if (!state.progTopic) {
    bars.innerHTML = `<div class="muted-sm">ऊपर <strong>Parts of Speech</strong> या <strong>Tense (काल)</strong> पर क्लिक करें।</div>`;
    return;
  }

  bars.innerHTML = CURRICULUM[state.progTopic].map(it => {
    const done = store.completed[`${state.progTopic}:${it.id}`] ? it.total : 0;
    const pct = Math.round((done / it.total) * 100);
    return `<div style="margin-bottom:10px;">
      <div style="display:flex;justify-content:space-between;font-size:13px;font-weight:700;">
        <span>${it.en} (${it.hi})</span><span>${done}/${it.total}</span>
      </div>
      <div class="mini-bar"><div class="mini-fill" style="width:${pct}%;background:${it.color};"></div></div>
    </div>`;
  }).join("");
}

const ALL_CARDS = [...CURRICULUM.pos, ...CURRICULUM.tense];
function renderFlash() {
  const c = ALL_CARDS[state.flashIdx % ALL_CARDS.length];
  document.getElementById("flashFront").textContent = c.en;
  document.getElementById("flashBack").textContent = `${c.hi} — ${c.def}`;
  document.getElementById("flashBack").style.display = "none";
}

function renderQuiz() {
  const q = ALL_CARDS[state.quizIdx % ALL_CARDS.length];
  const opts = [q.hi, "क्रिया", "विशेषण"].filter((v, i, a) => a.indexOf(v) === i);
  document.getElementById("quizBox").innerHTML =
    `<div style="font-weight:800;margin-bottom:6px;">"${q.en}" का हिंदी अर्थ क्या है?</div>` +
    opts.map(o => `<button type="button" class="opt-btn" data-ans="${o}">${o}</button>`).join("");
  document.querySelectorAll("#quizBox .opt-btn").forEach(b => {
    b.addEventListener("click", () => {
      const ok = b.dataset.ans === q.hi;
      if (ok) { store.xp += 5; saveStore(); applyTheme(); }
      b.textContent += ok ? " ✅ (+5 XP)" : ` ❌ (सही: ${q.hi})`;
    });
  });
}

document.querySelectorAll(".nav-btn").forEach(b => b.addEventListener("click", () => showView(b.dataset.tab)));
document.getElementById("backBtn").addEventListener("click", () => showView("home"));
document.getElementById("themeBtn").addEventListener("click", () => {
  store.theme = store.theme === "dark" ? "light" : "dark";
  saveStore();
  applyTheme();
});
document.querySelectorAll("#homeTopicBar .topic-btn").forEach(b => b.addEventListener("click", () => {
  state.homeTopic = b.dataset.topic;
  renderHome();
}));
document.querySelectorAll("#progTopicBar .topic-btn").forEach(b => b.addEventListener("click", () => {
  state.progTopic = state.progTopic === b.dataset.ptopic ? null : b.dataset.ptopic;
  renderProgress();
}));
document.getElementById("markDoneBtn").addEventListener("click", () => {
  const item = CURRICULUM[state.activeGroup][state.activeIdx];
  const key = `${state.activeGroup}:${item.id}`;
  if (!store.completed[key]) { store.completed[key] = true; store.xp += 20; saveStore(); applyTheme(); }
  showView("progress");
});
document.getElementById("flipFlashBtn").addEventListener("click", () => {
  const el = document.getElementById("flashBack");
  el.style.display = el.style.display === "none" ? "block" : "none";
});
document.getElementById("nextFlashBtn").addEventListener("click", () => { state.flashIdx += 1; renderFlash(); });
document.getElementById("nextQuizBtn").addEventListener("click", () => { state.quizIdx += 1; renderQuiz(); });
document.getElementById("resetBtn").addEventListener("click", () => {
  store = { theme: store.theme, xp: 0, completed: {} };
  saveStore();
  applyTheme();
  renderProgress();
});

if ("serviceWorker" in navigator && location.protocol.startsWith("http")) {
  window.addEventListener("load", () => navigator.serviceWorker.register("./sw.js").catch(() => {}));
}

applyTheme();
renderHome();
