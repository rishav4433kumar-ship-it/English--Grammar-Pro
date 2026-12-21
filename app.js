const STORAGE_KEY = "grammar_pro_v3";

const TOPIC_DEFS = {
  pos: "<strong>Parts of Speech (शब्द-भेद):</strong> अंग्रेज़ी के सभी शब्दों को उनके काम के आधार पर 8 भागों में बाँटा गया है। नीचे <strong>Noun</strong> और उसके प्रकारों के साथ सभी 8 भाग दिए गए हैं।",
  tense: "<strong>Tense (काल):</strong> क्रिया के होने के समय को Tense कहते हैं। यहाँ <strong>Future Tense</strong> के सभी भागों (Indefinite, Continuous, Perfect, Perfect Continuous) के स्ट्रक्चर और उदाहरण दिए गए हैं।"
};

const CURRICULUM = {
  pos: [
    {
      id: "noun",
      en: "Noun",
      hi: "संज्ञा",
      total: 5,
      color: "#0f4c5c",
      def: "किसी व्यक्ति, स्थान, वस्तु, समूह या भाव के नाम को Noun कहते हैं।",
      kinds: [
        { name: "Proper Noun (व्यक्तिवाचक)", desc: "खास नाम जैसे Ram, Patna, Ganga." },
        { name: "Common Noun (जातिवाचक)", desc: "एक ही वर्ग के सभी नाम जैसे boy, city, river." },
        { name: "Collective Noun (समूहवाचक)", desc: "समूह का नाम जैसे team, class, army." },
        { name: "Material Noun (द्रव्यवाचक)", desc: "पदार्थ/धातु जैसे milk, gold, water." },
        { name: "Abstract Noun (भाववाचक)", desc: "भाव/गुण जैसे honesty, bravery, love." }
      ],
      structures: ["Affirmative: Subject + is/am/are/was/were + Noun.", "Question: Wh-word / Verb + Subject + Noun?"],
      ex: [
        "Ram lives in Patna. (राम पटना में रहता है।)",
        "The team won the match. (टीम ने मैच जीता।)",
        "Honesty is the best policy. (ईमानदारी सबसे अच्छी नीति है।)"
      ]
    },
    {
      id: "pronoun",
      en: "Pronoun",
      hi: "सर्वनाम",
      total: 11,
      color: "#1f5e6e",
      def: "Noun के स्थान पर आने वाले शब्द को Pronoun कहते हैं।",
      kinds: [
        { name: "Personal Pronoun", desc: "I, we, you, he, she, it, they." },
        { name: "Reflexive Pronoun", desc: "myself, himself, themselves." },
        { name: "Demonstrative Pronoun", desc: "this, that, these, those." }
      ],
      structures: ["Pronoun + Verb + Object."],
      ex: ["She is reading a book.", "They are playing outside."]
    },
    {
      id: "adjective",
      en: "Adjective",
      hi: "विशेषण",
      total: 10,
      color: "#2b6cb0",
      def: "Noun या Pronoun की विशेषता बताने वाले शब्द।",
      kinds: [
        { name: "Quality", desc: "honest, brave, tall." },
        { name: "Quantity / Number", desc: "some, much, two, first." }
      ],
      structures: ["Adjective + Noun (honest boy)."],
      ex: ["He is an honest boy.", "This mango is sweet."]
    },
    {
      id: "verb",
      en: "Verb",
      hi: "क्रिया",
      total: 5,
      color: "#0f766e",
      def: "किसी काम या अवस्था को बताने वाले शब्द।",
      kinds: [
        { name: "Main Verb", desc: "go, eat, write, play." },
        { name: "Helping Verb", desc: "is, am, are, will, shall, have." }
      ],
      structures: ["Subject + Helping Verb + Main Verb."],
      ex: ["Birds fly in the sky.", "I write notes daily."]
    },
    {
      id: "adverb",
      en: "Adverb",
      hi: "क्रिया-विशेषण",
      total: 10,
      color: "#6d28d9",
      def: "Verb, Adjective या दूसरे Adverb की विशेषता बताने वाले शब्द।",
      kinds: [
        { name: "Manner", desc: "fast, slowly, carefully." },
        { name: "Time / Place", desc: "today, tomorrow, here, there." }
      ],
      structures: ["Subject + Verb + Adverb."],
      ex: ["He runs very fast.", "She came early."]
    },
    {
      id: "preposition",
      en: "Preposition",
      hi: "संबंधबोधक",
      total: 4,
      color: "#b45309",
      def: "Noun/Pronoun का वाक्य के दूसरे शब्दों से संबंध बताने वाले शब्द।",
      kinds: [{ name: "Place / Time", desc: "in, on, at, under, to, from." }],
      structures: ["Preposition + Noun/Pronoun."],
      ex: ["The book is on the table.", "We go to school."]
    },
    {
      id: "conjunction",
      en: "Conjunction",
      hi: "समुच्चयबोधक",
      total: 3,
      color: "#be123c",
      def: "शब्दों या वाक्यों को जोड़ने वाले शब्द।",
      kinds: [{ name: "Coordinating / Subordinating", desc: "and, but, or, because." }],
      structures: ["Clause 1 + Conjunction + Clause 2."],
      ex: ["Ram and Shyam are friends.", "Work hard or you will fail."]
    },
    {
      id: "interjection",
      en: "Interjection",
      hi: "विस्मयादिबोधक",
      total: 6,
      color: "#0369a1",
      def: "अचानक भाव दिखाने वाले शब्द।",
      kinds: [{ name: "Joy / Sorrow / Surprise", desc: "Hurrah!, Alas!, Bravo!, Oh!" }],
      structures: ["Interjection! + Sentence."],
      ex: ["Hurrah! We won the match.", "Alas! He failed."]
    }
  ],
  tense: [
    {
      id: "future-indefinite",
      en: "Future Indefinite Tense",
      hi: "सामान्य भविष्य काल",
      total: 12,
      color: "#0f4c5c",
      def: "आने वाले समय में होने वाली सामान्य क्रिया। पहचान: गा, गे, गी।",
      kinds: [
        { name: "Affirmative", desc: "Subject + will/shall + V1 + Object." },
        { name: "Negative", desc: "Subject + will/shall + not + V1 + Object." },
        { name: "Interrogative", desc: "Will/Shall + Subject + V1 + Object?" }
      ],
      structures: [
        "Aff: Sub + will/shall + V1 + Obj",
        "Neg: Sub + will/shall + not + V1 + Obj",
        "Int: Will/Shall + Sub + V1 + Obj?"
      ],
      ex: [
        "I shall go to school tomorrow. (मैं कल स्कूल जाऊँगा।)",
        "He will not play cricket. (वह क्रिकेट नहीं खेलेगा।)",
        "Will they help us? (क्या वे हमारी मदद करेंगे?)"
      ]
    },
    {
      id: "future-continuous",
      en: "Future Continuous Tense",
      hi: "अपूर्ण भविष्य काल",
      total: 12,
      color: "#2563eb",
      def: "भविष्य में किसी समय काम जारी रहेगा। पहचान: रहा होगा, रही होगी, रहे होंगे।",
      kinds: [
        { name: "Affirmative", desc: "Subject + will/shall + be + V1+ing + Object." },
        { name: "Negative", desc: "Subject + will/shall + not + be + V1+ing + Object." },
        { name: "Interrogative", desc: "Will/Shall + Subject + be + V1+ing + Object?" }
      ],
      structures: [
        "Aff: Sub + will/shall + be + V1+ing + Obj",
        "Neg: Sub + will/shall + not + be + V1+ing + Obj",
        "Int: Will/Shall + Sub + be + V1+ing + Obj?"
      ],
      ex: [
        "She will be reading at 5 PM. (वह शाम 5 बजे पढ़ रही होगी।)",
        "We shall not be sleeping. (हम सो नहीं रहे होंगे।)",
        "Will he be driving? (क्या वह गाड़ी चला रहा होगा?)"
      ]
    },
    {
      id: "future-perfect",
      en: "Future Perfect Tense",
      hi: "पूर्ण भविष्य काल",
      total: 12,
      color: "#059669",
      def: "भविष्य में किसी समय तक काम पूरा हो चुका होगा। पहचान: चुका होगा, चुकी होगी।",
      kinds: [
        { name: "Affirmative", desc: "Subject + will/shall + have + V3 + Object." },
        { name: "Negative", desc: "Subject + will/shall + not + have + V3 + Object." },
        { name: "Interrogative", desc: "Will/Shall + Subject + have + V3 + Object?" }
      ],
      structures: [
        "Aff: Sub + will/shall + have + V3 + Obj",
        "Neg: Sub + will/shall + not + have + V3 + Obj",
        "Int: Will/Shall + Sub + have + V3 + Obj?"
      ],
      ex: [
        "They will have finished the work. (वे काम पूरा कर चुके होंगे।)",
        "I shall not have reached. (मैं पहुँचा नहीं हूँगा।)",
        "Will she have cooked food? (क्या वह खाना बना चुकी होगी?)"
      ]
    },
    {
      id: "future-perfect-continuous",
      en: "Future Perfect Continuous Tense",
      hi: "पूर्ण अपूर्ण भविष्य काल",
      total: 12,
      color: "#d97706",
      def: "भविष्य में किसी समय से काम लगातार जारी रहेगा। पहचान: से रहा होगा + समय।",
      kinds: [
        { name: "Affirmative", desc: "Subject + will/shall + have been + V1+ing + since/for + time." },
        { name: "Negative", desc: "Subject + will/shall + not + have been + V1+ing + since/for + time." },
        { name: "Interrogative", desc: "Will/Shall + Subject + have been + V1+ing + since/for + time?" }
      ],
      structures: [
        "Aff: Sub + will/shall + have been + V1+ing + for/since + time",
        "Neg: Sub + will/shall + not + have been + V1+ing + for/since + time",
        "Int: Will/Shall + Sub + have been + V1+ing + for/since + time?"
      ],
      ex: [
        "He will have been studying for two hours. (वह दो घंटे से पढ़ रहा होगा।)",
        "We shall not have been waiting since morning. (हम सुबह से इंतज़ार नहीं कर रहे होंगे।)",
        "Will they have been practicing? (क्या वे अभ्यास कर रहे होंगे?)"
      ]
    }
  ]
};

const STORAGE_KEY = "grammar_pro_v3";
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
  started: false,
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

function showApp(started) {
  state.started = started;
  document.getElementById("splashScreen").classList.toggle("hidden", started);
  document.getElementById("appMain").classList.toggle("hidden", !started);
  if (started) renderHome();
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

      document.getElementById("lessonParts").innerHTML = (item.kinds || [])
        .map(k => `<div class="sub-card"><strong>${k.name}</strong><div class="muted-sm">${k.desc}</div></div>`)
        .join("");

      document.getElementById("lessonStructures").innerHTML = (item.structures || [])
        .map(s => `<div class="struct-row"><strong>Structure:</strong> ${s}</div>`)
        .join("");

      document.getElementById("lessonExamples").innerHTML = (item.ex || [])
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
  const opts = [q.hi, "संज्ञा", "भविष्यकाल"].filter((v, i, a) => a.indexOf(v) === i);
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

document.getElementById("startBtn").addEventListener("click", () => showApp(true));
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
document.getElementById("speakBtn").addEventListener("click", () => {
  const item = CURRICULUM[state.activeGroup][state.activeIdx];
  if ("speechSynthesis" in window) {
    const utter = new SpeechSynthesisUtterance(`${item.en}. ${item.ex[0] || ""}`);
    utter.lang = "en-US";
    window.speechSynthesis.cancel();
    window.speechSynthesis.speak(utter);
  }
});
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
showApp(false);
