(() => {
  "use strict";

  const STORAGE_KEY = "hsk2_studio_state_v1";
  const TODAY = () => new Date().toISOString().slice(0, 10);

  function addDays(dateStr, days) {
    const d = new Date(dateStr + "T00:00:00");
    d.setDate(d.getDate() + days);
    return d.toISOString().slice(0, 10);
  }

  function escapeHtml(str) {
    return String(str ?? "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function shuffle(arr) {
    const a = arr.slice();
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  }

  function defaultFolders() {
    return [
      {
        id: "f_hsk1",
        name: "HSK 1",
        icon: "📘",
        description: "15 bài · 330 từ vựng có hình ảnh minh họa.",
        writing: [
          {
            id: "w_h1_1",
            promptVi: "Xin chào cô Vương, em là học sinh mới.",
            hint: "王老师, 学生",
            answerCn: "王老师你好，我是新学生。",
            answerPy: "Wáng lǎoshī nǐ hǎo, wǒ shì xīn xuéshēng.",
            note: "Lời chào đặt trước hoặc sau tên gọi đều lịch sự."
          },
          {
            id: "w_h1_2",
            promptVi: "Hôm nay tôi đi siêu thị mua táo.",
            hint: "今天, 超市, 买苹果",
            answerCn: "今天我去超市买苹果。",
            answerPy: "Jīntiān wǒ qù chāoshì mǎi píngguǒ.",
            note: "Cấu trúc: Thời gian + Chủ ngữ + 去 + Địa điểm + Hành động."
          }
        ],
        reading: [
          {
            id: "r_h1_1",
            title: "Giới thiệu bản thân — Bài đọc ngắn",
            textCn: "你好！我叫李文，是中国人。我是大学生，今年二十岁。我家有四口人：爸爸、妈妈、姐姐和我。我喜欢学中文，也喜欢看电影。",
            textPy: "Nǐ hǎo! Wǒ jiào Lǐ Wén, shì Zhōngguó rén. Wǒ shì dàxuéshēng, jīnnián èrshí suì. Wǒ jiā yǒu sì kǒu rén: bàba, māma, jiějie hé wǒ. Wǒ xǐhuan xué Zhōngwén, yě xǐhuan kàn diànyǐng.",
            textVi: "Xin chào! Tôi tên là Lý Văn, là người Trung Quốc. Tôi là sinh viên đại học, năm nay 20 tuổi. Nhà tôi có 4 người: bố, mẹ, chị gái và tôi. Tôi thích học tiếng Trung, cũng thích xem phim."
          }
        ],
        listening: [
          {
            id: "l_h1_1",
            title: "Hỏi giá hoa quả",
            textCn: "请问，苹果多少钱一斤？苹果三块五一斤。我买两斤苹果。",
            textPy: "Qǐngwèn, píngguǒ duōshao qián yì jīn? Píngguǒ sān kuài wǔ yì jīn. Wǒ mǎi liǎng jīn píngguǒ.",
            textVi: "Xin hỏi, táo bao nhiêu tiền một cân? Táo 3 tệ 5 một cân. Tôi mua hai cân táo."
          }
        ]
      },
      {
        id: "f_hsk2",
        name: "HSK 2",
        icon: "📗",
        description: "Từ vựng, viết câu, bài đọc và bài nghe HSK 2.",
        writing: [
          {
            id: "w_h2_1",
            promptVi: "Nhà tôi cách trường học rất gần.",
            hint: "我家, 离, 很近",
            answerCn: "我家离学校很近。",
            answerPy: "Wǒ jiā lí xuéxiào hěn jìn.",
            note: "Mẫu câu vàng HSK 2: A + 离 + B + 很近/很远."
          },
          {
            id: "w_h2_2",
            promptVi: "Bộ quần áo này rẻ hơn bộ kia một chút.",
            hint: "这件衣服, 比, 便宜一点儿",
            answerCn: "这件衣服比那件便宜一点儿。",
            answerPy: "Zhè jiàn yīfu bǐ nà jiàn piányi yìdiǎnr.",
            note: "Trong câu so sánh 比 không dùng 很 trước tính từ."
          }
        ],
        reading: [
          {
            id: "r_h2_1",
            title: "Kế hoạch cuối tuần",
            textCn: "明天是星期六，我准备和朋友去北京旅游。我们早上七点起床，坐公共汽车去机场。希望明天天气很好，不下雨。",
            textPy: "Míngtiān shì Xīngqīliù, wǒ zhǔnbèi hé péngyou qù Běijīng lǚyóu. Wǒmen zǎoshang qī diǎn qǐchuáng, zuò gōnggòng qìchē qù jīchǎng. Xīwàng míngtiān tiānqì hěn hǎo, bú xiàyǔ.",
            textVi: "Ngày mai là thứ Bảy, tôi chuẩn bị đi du lịch Bắc Kinh cùng bạn. Chúng tôi thức dậy lúc 7 giờ sáng, đi xe buýt ra sân bay. Hy vọng ngày mai thời tiết đẹp, không mưa."
          }
        ],
        listening: [
          {
            id: "l_h2_1",
            title: "Hỏi thăm sức khỏe",
            textCn: "你今天怎么没来上班？我生病了，去医院看了医生。别忘了吃药，好好休息一下吧。",
            textPy: "Nǐ jīntiān zěnme méi lái shàngbān? Wǒ shēngbìng le, qù yīyuàn kàn le yīshēng. Bié wàng le chī yào, hǎohāo xiūxi yíxià ba.",
            textVi: "Hôm nay sao bạn không đi làm? Tôi bị ốm rồi, đã đi bệnh viện khám bác sĩ. Đừng quên uống thuốc, nghỉ ngơi cho khỏe nhé."
          }
        ]
      },
      {
        id: "f_hsk3",
        name: "HSK 3",
        icon: "📙",
        description: "Thư mục sẵn sàng để bạn thêm flashcard, bài viết, đọc và nghe HSK 3.",
        writing: [],
        reading: [],
        listening: []
      },
      {
        id: "f_hsk4",
        name: "HSK 4",
        icon: "📕",
        description: "Thư mục sẵn sàng để bạn thêm tài liệu HSK 4.",
        writing: [],
        reading: [],
        listening: []
      },
      {
        id: "f_hsk5",
        name: "HSK 5",
        icon: "📒",
        description: "Thư mục từ vựng, bài đọc, bài nghe và đề thi HSK 5.",
        writing: [],
        reading: [],
        listening: []
      },
      {
        id: "f_hsk6",
        name: "HSK 6",
        icon: "📓",
        description: "Thư mục từ vựng, bài đọc, bài nghe và đề thi HSK 6.",
        writing: [],
        reading: [],
        listening: []
      },
      {
        id: "f_exam",
        name: "Đề thi",
        icon: "📝",
        description: "Lưu bộ từ hay sai, đề thi thử và bài nghe luyện thi.",
        writing: [],
        reading: [],
        listening: []
      }
    ];
  }

  function inferDeckFolderId(deckId) {
    if (String(deckId).startsWith("hsk1_")) return "f_hsk1";
    if (["daily", "travel", "shopping", "health"].includes(deckId)) return "f_hsk2";
    return "f_hsk2";
  }

  function buildInitialState() {
    const today = TODAY();
    const hsk1Decks = Array.isArray(window.HSK1_DECKS)
      ? window.HSK1_DECKS.map((d) => ({ ...d, folderId: "f_hsk1" }))
      : [];
    const hsk1Cards = Array.isArray(window.HSK1_CARDS)
      ? window.HSK1_CARDS.map((c) => ({
          ...c,
          reps: 0,
          interval: 0,
          ease: 2.5,
          dueDate: today
        }))
      : [];
    const hsk2Decks = Array.isArray(window.HSK2_DECKS)
      ? window.HSK2_DECKS.map((d) => ({ ...d, folderId: "f_hsk2" }))
      : [];
    const hsk2Cards = Array.isArray(window.HSK2_CARDS)
      ? window.HSK2_CARDS.map((c) => ({
          ...c,
          reps: 0,
          interval: 0,
          ease: 2.5,
          dueDate: today
        }))
      : [];
    return {
      folders: defaultFolders(),
      decks: [
        ...window.HSK2_SAMPLE_DECKS.map((d) => ({ ...d, folderId: "f_hsk2" })),
        ...hsk2Decks,
        ...hsk1Decks
      ],
      cards: [
        ...window.HSK2_SAMPLE_CARDS.map((c) => ({
          ...c,
          reps: 0,
          interval: 0,
          ease: 2.5,
          dueDate: today
        })),
        ...hsk2Cards,
        ...hsk1Cards
      ],
      quizHistory: [],
      chatHistory: [
        {
          role: "bot",
          time: nowTime(),
          mode: "sample",
          text:
            "Xin chào! Tôi là Gia sư HSK 2 của bạn.\n\n" +
            "Hiện tại bạn đang ở Chế độ mẫu (offline) — bạn vẫn có thể:\n" +
            "• Hỏi nhanh ngữ pháp: 比, 就 và 才, 离, 过, câu chữ 把...\n" +
            "• Gõ bất kỳ từ nào có trong bộ Flashcard để tra nghĩa & ví dụ.\n" +
            "• Bấm các gợi ý bên trên để luyện hội thoại hoặc dịch câu.\n\n" +
            "Khi muốn trò chuyện tự do với AI và đọc ảnh/PDF sách giáo khoa, hãy mở mục Cài đặt & API Key ở góc trái dưới nhé!"
        }
      ],
      settings: {
        provider: "openrouter",
        apiKey: "",
        model: "openrouter/free",
        ollamaUrl: "http://localhost:11434",
        ttsRate: 0.9
      }
    };
  }

  function nowTime() {
    const d = new Date();
    return d.toLocaleTimeString("vi-VN", { hour: "2-digit", minute: "2-digit" });
  }

  function mergeBundledDecks(st) {
    const today = TODAY();
    let changed = false;

    // Ensure folders array exists and starter folders are present
    if (!Array.isArray(st.folders) || !st.folders.length) {
      st.folders = defaultFolders();
      changed = true;
    } else {
      const folderIds = new Set(st.folders.map((f) => f.id));
      for (const df of defaultFolders()) {
        if (!folderIds.has(df.id)) {
          st.folders.push(df);
          changed = true;
        }
      }
      for (const f of st.folders) {
        if (!Array.isArray(f.writing)) { f.writing = []; changed = true; }
        if (!Array.isArray(f.reading)) { f.reading = []; changed = true; }
        if (!Array.isArray(f.listening)) { f.listening = []; changed = true; }
      }
    }

    // One-time cleanup: remove old starter HSK 2 sample cards/decks (keeps folder HSK 2 & all HSK 1/user cards)
    st.meta = st.meta || {};
    if (!st.meta.clearedHsk2SampleV1) {
      const sampleDeckIds = new Set(["daily", "travel", "shopping", "health"]);
      const beforeDecks = st.decks.length;
      const beforeCards = st.cards.length;
      st.decks = st.decks.filter((d) => !sampleDeckIds.has(d.id));
      st.cards = st.cards.filter((c) => !sampleDeckIds.has(c.deckId) && !/^c([1-9]|[12][0-9]|3[0-2])$/.test(c.id));
      st.meta.clearedHsk2SampleV1 = true;
      if (st.decks.length !== beforeDecks || st.cards.length !== beforeCards || true) {
        changed = true;
      }
    }

    // Ensure every deck has a valid folderId
    const validFolderIds = new Set(st.folders.map((f) => f.id));
    for (const d of st.decks) {
      if (!d.folderId || !validFolderIds.has(d.folderId)) {
        d.folderId = inferDeckFolderId(d.id);
        changed = true;
      }
    }

    const existingDeckIds = new Set(st.decks.map((d) => d.id));
    const existingCardMap = new Map(st.cards.map((c) => [c.id, c]));

    // Merge HSK 1 & HSK 2 bundled decks/cards/listening without losing progress
    const mergeGroups = [
      { decks: window.HSK1_DECKS || [], cards: window.HSK1_CARDS || [], folderId: "f_hsk1" },
      { decks: window.HSK2_DECKS || [], cards: window.HSK2_CARDS || [], folderId: "f_hsk2" }
    ];
    for (const grp of mergeGroups) {
      for (const d of grp.decks) {
        if (!existingDeckIds.has(d.id)) {
          st.decks.push({ ...structuredClone(d), folderId: grp.folderId });
          existingDeckIds.add(d.id);
          changed = true;
        } else {
          const existingD = st.decks.find((x) => x.id === d.id);
          if (existingD && d.audio && existingD.audio !== d.audio) {
            existingD.audio = d.audio;
            changed = true;
          }
        }
      }
      for (const c of grp.cards) {
        const prev = existingCardMap.get(c.id);
        if (!prev) {
          st.cards.push({
            ...c,
            reps: 0,
            interval: 0,
            ease: 2.5,
            dueDate: today
          });
          changed = true;
        } else {
          if (c.image && prev.image !== c.image) { prev.image = c.image; changed = true; }
          if (c.audio && prev.audio !== c.audio) { prev.audio = c.audio; changed = true; }
          if (c.lessonAudio && prev.lessonAudio !== c.lessonAudio) { prev.lessonAudio = c.lessonAudio; changed = true; }
          if (c.examplePy && prev.examplePy !== c.examplePy) { prev.examplePy = c.examplePy; changed = true; }
          if (c.note && prev.note !== c.note) { prev.note = c.note; changed = true; }
        }
      }
    }

    // Merge HSK 1, HSK 2, HSK 3 writing/translation sentences into their folders
    const writingBundles = [
      { folderId: "f_hsk1", list: window.HSK1_WRITING },
      { folderId: "f_hsk2", list: window.HSK2_WRITING },
      { folderId: "f_hsk3", list: window.HSK3_WRITING }
    ];
    for (const bundle of writingBundles) {
      const items = Array.isArray(bundle.list) ? bundle.list : [];
      if (!items.length) continue;
      const folder = st.folders.find((f) => f.id === bundle.folderId);
      if (!folder) continue;
      folder.writing = Array.isArray(folder.writing) ? folder.writing : [];
      const existingWMap = new Map(folder.writing.map((x) => [x.id, x]));
      for (const wi of items) {
        const prevW = existingWMap.get(wi.id);
        if (!prevW) {
          folder.writing.push(structuredClone(wi));
          changed = true;
        } else if (wi.answerPy && !prevW.answerPy) {
          prevW.answerPy = wi.answerPy;
          changed = true;
        }
      }
    }

    // Merge HSK 2 chapter listening tracks into f_hsk2.listening
    const hsk2Listening = Array.isArray(window.HSK2_LISTENING) ? window.HSK2_LISTENING : [];
    if (hsk2Listening.length) {
      const f2 = st.folders.find((f) => f.id === "f_hsk2");
      if (f2) {
        f2.listening = Array.isArray(f2.listening) ? f2.listening : [];
        const existingListenIds = new Set(f2.listening.map((x) => x.id));
        for (const li of hsk2Listening) {
          if (!existingListenIds.has(li.id)) {
            f2.listening.push(structuredClone(li));
            changed = true;
          }
        }
      }
    }
    if (changed) {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(st));
    }
    return st;
  }

  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return buildInitialState();
      const parsed = JSON.parse(raw);
      if (!parsed.decks || !parsed.cards) return buildInitialState();
      const merged = {
        ...buildInitialState(),
        ...parsed,
        settings: {
          ...buildInitialState().settings,
          ...(parsed.settings || {})
        }
      };
      return mergeBundledDecks(merged);
    } catch {
      return buildInitialState();
    }
  }

  let state = loadState();
  function saveState() {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  }

  // Runtime UI state
  let currentView = "dashboard";
  let currentFolderId = null;
  let currentSkillTab = "flashcard";
  let writingPage = 1;
  const WRITING_PAGE_SIZE = 20;
  let editingFolderId = null;
  let ankiTempImageData = "";
  let fcQueue = [];
  let fcIndex = 0;
  let currentMp3 = null;
  let importedPreview = [];
  let lastUploadedFile = null;
  let cancelExtractRequested = false;
  let cancelAiQuizRequested = false;
  let activeQuiz = null; // { questions, index, score, answers, sourceLabel }

  // DOM helpers
  const $ = (sel) => document.querySelector(sel);
  const $$ = (sel) => Array.from(document.querySelectorAll(sel));

  function stopCardMp3() {
    if (currentMp3) {
      currentMp3.pause();
      currentMp3.currentTime = 0;
      currentMp3 = null;
    }
    const mp3Btn = $("#fc-mp3-btn");
    if (mp3Btn) mp3Btn.textContent = "♫ Audio bài khóa";
  }

  function toggleCardMp3(path) {
    if (!path) return;
    const mp3Btn = $("#fc-mp3-btn");
    if (currentMp3 && !currentMp3.paused) {
      stopCardMp3();
      return;
    }
    stopCardMp3();
    window.speechSynthesis?.cancel();
    currentMp3 = new Audio(path);
    if (mp3Btn) mp3Btn.textContent = "⏹ Dừng audio";
    currentMp3.addEventListener("ended", () => {
      if (mp3Btn) mp3Btn.textContent = "♫ Audio bài khóa";
      currentMp3 = null;
    });
    currentMp3.addEventListener("error", () => {
      if (mp3Btn) mp3Btn.textContent = "♫ Lỗi tải MP3";
      currentMp3 = null;
    });
    currentMp3.play().catch(() => {
      if (mp3Btn) mp3Btn.textContent = "♫ Audio bài khóa";
    });
  }

  // ---------- TTS (Web Speech API) ----------
  function speakChinese(text, rateOverride = null) {
    if (!text) return;
    if (!("speechSynthesis" in window)) {
      alert("Trình duyệt này chưa hỗ trợ đọc phát âm tự động (Web Speech API).");
      return;
    }
    window.speechSynthesis.cancel();
    const utter = new SpeechSynthesisUtterance(text);
    utter.lang = "zh-CN";
    utter.rate = rateOverride || Number(state.settings.ttsRate) || 0.9;
    const voices = window.speechSynthesis.getVoices();
    const zhVoice = voices.find((v) => v.lang && v.lang.toLowerCase().startsWith("zh"));
    if (zhVoice) utter.voice = zhVoice;
    window.speechSynthesis.speak(utter);
  }

  // ---------- AI Providers (OpenRouter, Groq, Ollama, Gemini) ----------
  const OPENROUTER_MODEL_OPTIONS = [
    { id: "openrouter/free", label: "Free — Tự chọn model free đang hoạt động", paid: false },
    { id: "meta-llama/llama-3.3-70b-instruct:free", label: "Llama 3.3 70B (Free)", paid: false },
    { id: "google/gemma-3-27b-it:free", label: "Gemma 3 27B (Free)", paid: false },
    { id: "deepseek/deepseek-chat-v3-0324:free", label: "DeepSeek V3 (Free)", paid: false },
    { id: "qwen/qwen3-235b-a22b:free", label: "Qwen 3 235B (Free)", paid: false },
    { id: "anthropic/claude-sonnet-5.6", label: "Claude Sonnet mới nhất (Paid)", paid: true },
    { id: "openai/gpt-6.2-sol", label: "ChatGPT mới nhất (Paid)", paid: true },
    { id: "google/gemini-4-neon", label: "Gemini mới nhất (Paid)", paid: true },
    { id: "moonshotai/kimi-k3.2-flash", label: "MoonshotAI Kimi 3.2 Flash (Paid)", paid: true }
  ];

  function isPaidOpenRouterModel(modelId) {
    const clean = String(modelId || "").trim().toLowerCase();
    if (!clean) return false;
    const hit = OPENROUTER_MODEL_OPTIONS.find((o) => o.id.toLowerCase() === clean);
    if (hit) return hit.paid;
    if (clean === "openrouter/free" || clean.endsWith(":free")) return false;
    return /\bpaid\b/.test(clean) || /^anthropic\/|^openai\/|^moonshotai\//.test(clean);
  }

  function updatePaidNotice() {
    const provider = $("#api-provider-select")?.value || state.settings.provider;
    const model = $("#api-model-input")?.value.trim() || "";
    const notice = $("#paid-model-notice");
    if (!notice) return;
    notice.hidden = !(provider === "openrouter" && isPaidOpenRouterModel(model));
  }

  const PROVIDER_META = {
    openrouter: {
      label: "OpenRouter",
      keyPlaceholder: "sk-or-v1-...",
      keyLabel: "OpenRouter API Key (chỉ lưu trong trình duyệt của bạn)",
      defaultModel: "openrouter/free",
      suggestions: OPENROUTER_MODEL_OPTIONS.map((o) => o.id),
      helpHtml:
        `Lấy key miễn phí tại <a href="https://openrouter.ai/keys" target="_blank" rel="noopener">openrouter.ai/keys</a>. ` +
        `Dùng <code>openrouter/free</code> để máy tự chọn model miễn phí đang hoạt động. Các model <strong>(Paid)</strong> cần <a href="https://openrouter.ai/sign-in" target="_blank" rel="noopener">đăng nhập</a> &amp; <a href="https://openrouter.ai/credits" target="_blank" rel="noopener">nạp credits</a>.`
    },
    groq: {
      label: "Groq",
      keyPlaceholder: "gsk_...",
      keyLabel: "Groq API Key (chỉ lưu trong trình duyệt của bạn)",
      defaultModel: "llama-3.3-70b-versatile",
      suggestions: [
        "llama-3.3-70b-versatile",
        "meta-llama/llama-4-scout-17b-16e-instruct",
        "qwen/qwen3-32b",
        "llama-3.1-8b-instant"
      ],
      helpHtml:
        `Lấy key miễn phí tại <a href="https://console.groq.com/keys" target="_blank" rel="noopener">console.groq.com/keys</a>. Dùng <code>meta-llama/llama-4-scout-17b-16e-instruct</code> nếu cần đọc ảnh/PDF scan.`
    },
    ollama: {
      label: "Ollama (Local)",
      keyPlaceholder: "",
      keyLabel: "",
      defaultModel: "gemma4:e4b",
      suggestions: [
        "gemma4:e4b",
        "qwen3.5:9b",
        "qwen2.5:3b",
        "qwen2.5:7b",
        "qwen2.5:14b",
        "llama3.2:3b"
      ],
      helpHtml:
        `Cài <a href="https://ollama.com" target="_blank" rel="noopener">Ollama</a> rồi chạy <code>ollama pull gemma4:e4b</code> hoặc <code>ollama run qwen3.5:9b</code>. ` +
        `Nếu mở trực tiếp file HTML bị lỗi CORS, chạy Ollama với <code>OLLAMA_ORIGINS=*</code>.`
    },
    gemini: {
      label: "Gemini",
      keyPlaceholder: "AIza...",
      keyLabel: "Gemini API Key (chỉ lưu trong trình duyệt của bạn)",
      defaultModel: "gemini-2.5-flash",
      suggestions: ["gemini-2.5-flash", "gemini-2.0-flash"],
      helpHtml:
        `Lấy key tại <a href="https://aistudio.google.com/apikey" target="_blank" rel="noopener">Google AI Studio</a>. Hỗ trợ đọc trực tiếp PDF và ảnh.`
    }
  };

  function isAIConfigured() {
    const provider = state.settings.provider || "openrouter";
    if (provider === "ollama") return Boolean((state.settings.ollamaUrl || "").trim());
    return Boolean((state.settings.apiKey || "").trim());
  }

  function activeProviderLabel() {
    return (PROVIDER_META[state.settings.provider] || PROVIDER_META.openrouter).label;
  }

  async function callAI({ textPrompt, parts = null, systemInstruction = "", jsonMode = false }) {
    const provider = state.settings.provider || "openrouter";
    const meta = PROVIDER_META[provider] || PROVIDER_META.openrouter;
    const model = (state.settings.model || meta.defaultModel).trim();

    if (provider === "gemini") {
      const key = (state.settings.apiKey || "").trim();
      if (!key) throw new Error("Chưa nhập Gemini API Key.");
      const url = `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(model)}:generateContent?key=${encodeURIComponent(key)}`;
      const body = {
        contents: [{ role: "user", parts: parts || [{ text: textPrompt }] }],
        generationConfig: { temperature: 0.4 }
      };
      if (systemInstruction) body.systemInstruction = { parts: [{ text: systemInstruction }] };
      if (jsonMode) body.generationConfig.responseMimeType = "application/json";

      const res = await fetch(url, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(body)
      });
      if (!res.ok) {
        let detail = "";
        try { detail = (await res.json())?.error?.message || ""; } catch { detail = await res.text(); }
        throw new Error(`Lỗi Gemini API (${res.status}): ${detail || "Không gọi được API."}`);
      }
      const data = await res.json();
      const text = data?.candidates?.[0]?.content?.parts?.[0]?.text || "";
      if (!text) throw new Error("AI không trả về nội dung.");
      return text;
    }

    // OpenAI-compatible: OpenRouter, Groq, Ollama
    let endpoint = "";
    const headers = { "Content-Type": "application/json" };

    if (provider === "openrouter") {
      const key = (state.settings.apiKey || "").trim();
      if (!key) throw new Error("Chưa nhập OpenRouter API Key.");
      endpoint = "https://openrouter.ai/api/v1/chat/completions";
      headers["Authorization"] = `Bearer ${key}`;
      headers["X-Title"] = "HSK 2 Studio";
    } else if (provider === "groq") {
      const key = (state.settings.apiKey || "").trim();
      if (!key) throw new Error("Chưa nhập Groq API Key.");
      endpoint = "https://api.groq.com/openai/v1/chat/completions";
      headers["Authorization"] = `Bearer ${key}`;
    } else if (provider === "ollama") {
      const base = (state.settings.ollamaUrl || "http://localhost:11434").trim().replace(/\/+$/, "");
      endpoint = `${base}/v1/chat/completions`;
    }

    const messages = [];
    if (systemInstruction) messages.push({ role: "system", content: systemInstruction });
    if (parts) {
      // Allow OpenRouter vision if an inline image is passed
      const content = parts.map((p) => {
        if (p.inline_data) {
          return {
            type: "image_url",
            image_url: { url: `data:${p.inline_data.mime_type};base64,${p.inline_data.data}` }
          };
        }
        return { type: "text", text: p.text || "" };
      });
      messages.push({ role: "user", content });
    } else {
      messages.push({ role: "user", content: textPrompt });
    }

    const body = {
      model,
      messages,
      temperature: 0.4
    };
    if (jsonMode && provider === "groq") {
      body.response_format = { type: "json_object" };
    }

    let res;
    try {
      res = await fetch(endpoint, {
        method: "POST",
        headers,
        body: JSON.stringify(body)
      });
    } catch (err) {
      if (provider === "ollama") {
        throw new Error(`Không kết nối được Ollama tại ${endpoint}. Hãy kiểm tra Ollama đang chạy và có bật OLLAMA_ORIGINS=*.`);
      }
      throw new Error(`Lỗi mạng khi gọi ${meta.label}: ${err.message}`);
    }

    if (!res.ok) {
      let detail = "";
      try {
        const j = await res.json();
        detail = j?.error?.message || j?.message || JSON.stringify(j);
      } catch {
        detail = await res.text();
      }
      throw new Error(`Lỗi ${meta.label} (${res.status}): ${detail || "Không gọi được API."}`);
    }

    const data = await res.json();
    const content = data?.choices?.[0]?.message?.content;
    const text = Array.isArray(content)
      ? content.map((c) => c.text || "").join("")
      : String(content || "");
    if (!text.trim()) throw new Error(`${meta.label} không trả về nội dung.`);
    return text;
  }

  function extractJsonArray(raw) {
    const cleaned = String(raw || "")
      .replace(/<think>[\s\S]*?<\/think>/gi, "")
      .replace(/^```json\s*/i, "")
      .replace(/^```\s*/i, "")
      .replace(/```$/i, "")
      .trim();
    try {
      const parsed = JSON.parse(cleaned);
      if (Array.isArray(parsed)) return parsed;
      if (parsed && typeof parsed === "object") {
        const firstArr = Object.values(parsed).find((v) => Array.isArray(v));
        if (firstArr) return firstArr;
      }
    } catch {
      const match = cleaned.match(/\[[\s\S]*\]/);
      if (match) return JSON.parse(match[0]);
    }
    throw new Error("AI không trả về mảng JSON hợp lệ. Hãy thử lại hoặc đổi model.");
  }

  // ---------- Navigation ----------
  function switchView(view) {
    currentView = view;
    document.body.classList.toggle("on-tutor-view", view === "tutor");
    $$(".view").forEach((el) => el.classList.toggle("active", el.id === `view-${view}`));
    $$(".nav-item, .mnav-item").forEach((btn) =>
      btn.classList.toggle("active", btn.dataset.view === view)
    );
    if (view === "dashboard") renderDashboard();
    if (view === "folders") {
      if (currentFolderId && state.folders.some((f) => f.id === currentFolderId)) {
        openFolderDetail(currentFolderId);
      } else {
        renderFoldersHome();
      }
    }
    if (view === "grammar") renderGrammar();
    if (view === "vocab") renderVocab();
    if (view === "import") populateFolderSelect();
    if (view === "flashcards") {
      populateDeckSelects();
      rebuildFlashcardQueue();
    }
    if (view === "quiz") {
      populateDeckSelects();
      renderExamLibrary();
    }
    if (view === "tutor") renderChat();
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function updateModeIndicator() {
    const live = isAIConfigured();
    $("#mode-dot").classList.toggle("live", live);
    $("#mode-title").textContent = live ? `${activeProviderLabel()} đã nối` : "Chế độ mẫu";
    $("#mode-desc").textContent = live
      ? `Model: ${state.settings.model || "mặc định"}`
      : "Dùng dữ liệu HSK 2 offline";
  }

  function getDueCards(cards = state.cards) {
    const today = TODAY();
    return cards.filter((c) => !c.dueDate || c.dueDate <= today);
  }

  function getMasteredCards(cards = state.cards) {
    return cards.filter((c) => c.interval >= 3);
  }

  // ---------- Dashboard ----------
  function renderDashboard() {
    const total = state.cards.length;
    const due = getDueCards().length;
    const mastered = getMasteredCards().length;
    const pct = total ? Math.round((mastered / total) * 100) : 0;

    $("#due-badge").textContent = due;
    $("#stat-total-cards").textContent = total;
    $("#stat-total-decks").textContent = `${state.decks.length} bộ thẻ`;
    $("#stat-due-cards").textContent = due;
    $("#stat-mastered-cards").textContent = mastered;
    $("#stat-mastered-pct").textContent = `${pct}% bộ từ`;

    const qCount = state.quizHistory.length;
    $("#stat-quiz-count").textContent = qCount;
    if (qCount > 0) {
      const avg = Math.round(
        state.quizHistory.reduce((s, q) => s + q.percent, 0) / qCount
      );
      $("#stat-quiz-avg").textContent = `Điểm TB: ${avg}%`;
    } else {
      $("#stat-quiz-avg").textContent = "Điểm TB: —";
    }

    // Render folder grid on dashboard
    renderFolderGridInto($("#dashboard-folders"));

    // Decks (show 4 featured decks so dashboard stays clean)
    const deckWrap = $("#dashboard-decks");
    deckWrap.innerHTML = "";
    state.decks.slice(0, 4).forEach((deck) => {
      deckWrap.appendChild(createDeckCardEl(deck));
    });

    // Quiz history
    const histEl = $("#dashboard-quiz-history");
    if (!state.quizHistory.length) {
      histEl.innerHTML = `<p class="empty-hint">Chưa có bài thi nào. Hãy vào mục <strong>Tạo đề thi</strong> để thử một đề 5–10 câu nhé!</p>`;
    } else {
      histEl.innerHTML = state.quizHistory
        .slice(0, 6)
        .map(
          (h) => `
          <div class="history-row">
            <div>
              <strong>${escapeHtml(h.sourceLabel)}</strong>
              <span class="deck-meta"> · ${escapeHtml(h.date)} · ${escapeHtml(h.modeLabel)}</span>
            </div>
            <span class="badge ${h.percent >= 70 ? "jade" : ""}">${h.score}/${h.total} (${h.percent}%)</span>
          </div>`
        )
        .join("");
    }
  }

  function createDeckCardEl(deck, showMove = false) {
    const cards = state.cards.filter((c) => c.deckId === deck.id);
    const dDue = getDueCards(cards).length;
    const dMastered = getMasteredCards(cards).length;
    const dPct = cards.length ? Math.round((dMastered / cards.length) * 100) : 0;

    const folderOpts = state.folders
      .map(
        (f) => `<option value="${escapeHtml(f.id)}" ${f.id === deck.folderId ? "selected" : ""}>${escapeHtml(f.icon || "📁")} ${escapeHtml(f.name)}</option>`
      )
      .join("");

    const el = document.createElement("div");
    el.className = "deck-card";
    el.innerHTML = `
      <div class="deck-top">
        <div>
          <div class="deck-title">${escapeHtml(deck.name)}</div>
          <div class="deck-meta">${cards.length} từ · ${dDue} cần ôn · ${dPct}% thành thạo</div>
        </div>
        ${dDue > 0 ? `<span class="badge">${dDue} đến hạn</span>` : `<span class="badge jade">Xong hôm nay</span>`}
      </div>
      <div class="progress-bar"><div class="progress-fill" style="width:${dPct}%"></div></div>
      <div class="deck-preview-words">
        ${cards.slice(0, 5).map((c) => `<span class="word-chip">${escapeHtml(c.hanzi)}</span>`).join("")}
      </div>
      <div class="deck-actions">
        <button class="btn btn-primary btn-sm" data-study-deck="${escapeHtml(deck.id)}">Ôn Flashcard</button>
        <button class="btn btn-outline btn-sm" data-quiz-deck="${escapeHtml(deck.id)}">Làm đề</button>
        ${deck.audio ? `<button class="btn btn-secondary btn-sm" data-play-deck-mp3="${escapeHtml(deck.audio)}" title="Nghe MP3 cả bài">♫ MP3</button>` : ""}
        ${showMove ? `<button class="btn btn-ghost btn-sm danger-text" data-del-deck="${escapeHtml(deck.id)}" title="Xóa bộ thẻ">🗑</button>` : ""}
      </div>
      ${showMove ? `<div class="deck-move-row"><span>Folder:</span><select class="select compact-select" data-move-deck="${escapeHtml(deck.id)}" aria-label="Chuyển folder">${folderOpts}</select></div>` : ""}
    `;
    el.querySelector("[data-study-deck]").addEventListener("click", () => {
      populateDeckSelects();
      $("#fc-deck-select").value = deck.id;
      $("#fc-only-due").checked = false;
      switchView("flashcards");
      rebuildFlashcardQueue();
    });
    el.querySelector("[data-quiz-deck]").addEventListener("click", () => {
      populateDeckSelects();
      $("#quiz-deck-select").value = deck.id;
      switchView("quiz");
    });
    const deckMp3Btn = el.querySelector("[data-play-deck-mp3]");
    if (deckMp3Btn) {
      deckMp3Btn.addEventListener("click", () => {
        toggleCardMp3(deckMp3Btn.dataset.playDeckMp3);
      });
    }
    const delDeckBtn = el.querySelector("[data-del-deck]");
    if (delDeckBtn) {
      delDeckBtn.addEventListener("click", () => {
        if (!confirm(`Xóa bộ thẻ "${deck.name}" và toàn bộ ${cards.length} thẻ bên trong?`)) return;
        state.decks = state.decks.filter((d) => d.id !== deck.id);
        state.cards = state.cards.filter((c) => c.deckId !== deck.id);
        saveState();
        populateDeckSelects();
        openFolderDetail(currentFolderId, "flashcard");
        $("#due-badge").textContent = getDueCards().length;
      });
    }
    const moveSel = el.querySelector("[data-move-deck]");
    if (moveSel) {
      moveSel.addEventListener("change", () => {
        const targetId = moveSel.value;
        deck.folderId = targetId;
        const idx = state.decks.findIndex((d) => d.id === deck.id);
        if (idx >= 0) state.decks[idx].folderId = targetId;
        saveState();
        openFolderDetail(currentFolderId, "flashcard");
      });
    }
    return el;
  }

  // ---------- Folders & 4-skill workspace ----------
  function populateFolderSelect(selectedId = null) {
    const html = state.folders
      .map((f) => `<option value="${escapeHtml(f.id)}">${escapeHtml(f.icon || "📁")} ${escapeHtml(f.name)}</option>`)
      .join("");
    const sel = $("#import-folder-select");
    if (sel) {
      const prev = selectedId || sel.value || currentFolderId || "f_hsk2";
      sel.innerHTML = html;
      sel.value = state.folders.some((f) => f.id === prev) ? prev : (state.folders[0]?.id || "");
    }
    const bulk = $("#bulk-folder-select");
    if (bulk) {
      const prevB = selectedId || bulk.value || currentFolderId || "f_hsk2";
      bulk.innerHTML = html;
      bulk.value = state.folders.some((f) => f.id === prevB) ? prevB : (state.folders[0]?.id || "");
    }
  }

  function renderFolderGridInto(container) {
    if (!container) return;
    container.innerHTML = "";
    state.folders.forEach((folder) => {
      const fDecks = state.decks.filter((d) => d.folderId === folder.id);
      const fDeckIds = new Set(fDecks.map((d) => d.id));
      const fCardsCount = state.cards.filter((c) => fDeckIds.has(c.deckId)).length;
      const wCount = (folder.writing || []).length;
      const rCount = (folder.reading || []).length;
      const lCount = (folder.listening || []).length;

      const card = document.createElement("div");
      card.className = "folder-card";
      card.innerHTML = `
        <div class="folder-card-top">
          <div class="folder-icon-box">${escapeHtml(folder.icon || "📁")}</div>
          <div>
            <div class="folder-name">${escapeHtml(folder.name)}</div>
            <div class="deck-meta">${fDecks.length} bộ thẻ · ${fCardsCount} từ</div>
          </div>
        </div>
        <p class="folder-desc">${escapeHtml(folder.description || "Flashcard, viết câu, bài đọc & bài nghe riêng.")}</p>
        <div class="folder-pills">
          <span class="mini-pill">▣ ${fCardsCount} thẻ</span>
          <span class="mini-pill">✍ ${wCount} viết</span>
          <span class="mini-pill">📖 ${rCount} đọc</span>
          <span class="mini-pill">🎧 ${lCount} nghe</span>
        </div>
      `;
      card.addEventListener("click", () => {
        currentFolderId = folder.id;
        switchView("folders");
        openFolderDetail(folder.id);
      });
      container.appendChild(card);
    });
  }

  function renderFoldersHome() {
    currentFolderId = null;
    $("#folders-home").hidden = false;
    $("#folder-detail").hidden = true;
    renderFolderGridInto($("#folders-grid"));
  }

  function openFolderDetail(folderId, skillTab = null) {
    const folder = state.folders.find((f) => f.id === folderId);
    if (!folder) {
      renderFoldersHome();
      return;
    }
    currentFolderId = folder.id;
    if (skillTab) currentSkillTab = skillTab;

    $("#folders-home").hidden = true;
    $("#folder-detail").hidden = false;
    $("#folder-detail-title").textContent = `${folder.icon || "📁"} ${folder.name}`;
    $("#folder-detail-desc").textContent = folder.description || "Quản lý riêng Flashcard, Viết câu, Bài đọc và Bài nghe.";

    const fDecks = state.decks.filter((d) => d.folderId === folder.id);
    const fDeckIds = new Set(fDecks.map((d) => d.id));
    const fCardsCount = state.cards.filter((c) => fDeckIds.has(c.deckId)).length;

    $("#tab-count-fc").textContent = fCardsCount;
    $("#tab-count-writing").textContent = (folder.writing || []).length;
    $("#tab-count-reading").textContent = (folder.reading || []).length;
    $("#tab-count-listening").textContent = (folder.listening || []).length;
    const pptxFiles = (window.HSK_PPTX_BY_FOLDER && window.HSK_PPTX_BY_FOLDER[folder.id]) || [];
    if ($("#tab-count-pptx")) $("#tab-count-pptx").textContent = pptxFiles.length;

    // Render decks inside folder
    const deckGrid = $("#folder-decks-grid");
    deckGrid.innerHTML = "";
    if (!fDecks.length) {
      deckGrid.innerHTML = `<div class="card-panel"><p class="empty-hint">Chưa có bộ Flashcard nào trong thư mục <strong>${escapeHtml(folder.name)}</strong>. Bấm <strong>+ Thêm bộ thẻ từ file</strong> để nạp ngay nhé!</p></div>`;
    } else {
      fDecks.forEach((d) => deckGrid.appendChild(createDeckCardEl(d, true)));
    }

    // Render Writing list with filter + pagination
    const allWriting = folder.writing || [];
    const filterBar = $("#writing-filter-bar");
    const pagBar = $("#w-pagination");
    if (filterBar) filterBar.hidden = allWriting.length < 10;

    const dirVal = $("#w-filter-dir")?.value || "all";
    const secVal = $("#w-filter-sec")?.value || "all";
    const filteredWriting = allWriting.filter((item) => {
      if (dirVal !== "all" && (item.direction || "vi_to_cn") !== dirVal) return false;
      if (secVal !== "all" && String(item.section || "") !== secVal) return false;
      return true;
    });

    const totalPages = Math.max(1, Math.ceil(filteredWriting.length / WRITING_PAGE_SIZE));
    if (writingPage > totalPages) writingPage = totalPages;
    if (writingPage < 1) writingPage = 1;
    const startIdx = (writingPage - 1) * WRITING_PAGE_SIZE;
    const pageItems = filteredWriting.slice(startIdx, startIdx + WRITING_PAGE_SIZE);

    if ($("#w-filter-summary")) {
      $("#w-filter-summary").textContent = `${filteredWriting.length} / ${allWriting.length} câu`;
    }
    if (pagBar) {
      pagBar.hidden = filteredWriting.length <= WRITING_PAGE_SIZE;
      $("#w-page-label").textContent = `Trang ${writingPage} / ${totalPages}`;
      const pageInp = $("#w-page-input");
      if (pageInp) {
        pageInp.max = String(totalPages);
        pageInp.value = String(writingPage);
      }
      $("#w-prev-page-btn").disabled = writingPage <= 1;
      $("#w-next-page-btn").disabled = writingPage >= totalPages;
    }

    const wList = $("#folder-writing-list");
    wList.innerHTML = "";
    if (!pageItems.length) {
      wList.innerHTML = `<div class="card-panel"><p class="empty-hint">${allWriting.length ? "Không có câu nào khớp bộ lọc hiện tại." : "Chưa có bài viết câu nào. Bấm <strong>+ Thêm bài viết câu</strong> để tạo bài luyện dịch Việt → Trung!"}</p></div>`;
    } else {
      pageItems.forEach((item, idx) => {
        const isC2V = item.direction === "cn_to_vi";
        const displayNum = startIdx + idx + 1;
        const el = document.createElement("div");
        el.className = "skill-card";
        el.innerHTML = `
          <div class="skill-card-head">
            <div style="flex:1;min-width:0;">
              ${item.sectionLabel ? `<div class="deck-meta" style="margin-bottom:4px;">${escapeHtml(item.sectionLabel)}</div>` : ""}
              <strong>Bài ${displayNum}:</strong> ${escapeHtml(isC2V ? "Dịch câu sau sang tiếng Việt" : item.promptVi)}
              ${isC2V ? `<div class="skill-cn-block" style="margin-top:6px;">${escapeHtml(item.promptCn || item.answerCn)}</div>` : ""}
              ${isC2V && item.promptPy ? `<div class="skill-py-block">${escapeHtml(item.promptPy)}</div>` : ""}
              ${item.hint ? `<div class="deck-meta" style="margin-top:4px;">Gợi ý từ vựng: <code>${escapeHtml(item.hint)}</code></div>` : ""}
            </div>
            <button class="btn btn-ghost btn-sm danger-text" data-del-w="${escapeHtml(item.id)}" title="Xóa">✕</button>
          </div>
          <textarea rows="2" class="w-user-input" placeholder="${isC2V ? "Gõ bản dịch tiếng Việt của bạn..." : "Gõ câu tiếng Trung của bạn vào đây..."}"></textarea>
          <div class="header-actions">
            <button class="btn btn-secondary btn-sm w-toggle-ans" type="button">Xem đáp án mẫu</button>
            <button class="btn btn-outline btn-sm w-speak-ans" type="button">🔊 Nghe câu</button>
            ${isAIConfigured() ? `<button class="btn btn-ghost btn-sm w-ai-check" type="button">✨ AI chấm câu</button>` : ""}
          </div>
          <div class="skill-answer-box w-answer-box" hidden>
            ${isC2V
              ? `<div style="font-weight:700;font-size:15.5px;">${escapeHtml(item.answerVi || "")}</div>`
              : `<div class="skill-cn-block">${escapeHtml(item.answerCn)}</div>${item.answerPy ? `<div class="skill-py-block">${escapeHtml(item.answerPy)}</div>` : ""}`
            }
            ${item.note ? `<div><em>Ghi chú:</em> ${escapeHtml(item.note)}</div>` : ""}
          </div>
          <div class="status-banner w-ai-feedback" hidden></div>
        `;
        el.querySelector(".w-toggle-ans").addEventListener("click", (e) => {
          const box = el.querySelector(".w-answer-box");
          box.hidden = !box.hidden;
          e.currentTarget.textContent = box.hidden ? "Xem đáp án mẫu" : "Ẩn đáp án";
        });
        el.querySelector(".w-speak-ans").addEventListener("click", () => speakChinese(item.answerCn || item.promptCn));
        el.querySelector("[data-del-w]").addEventListener("click", () => {
          folder.writing = folder.writing.filter((x) => x.id !== item.id);
          saveState();
          openFolderDetail(folder.id, "writing");
        });
        const aiBtn = el.querySelector(".w-ai-check");
        if (aiBtn) {
          aiBtn.addEventListener("click", async () => {
            const userAns = el.querySelector(".w-user-input").value.trim();
            const fb = el.querySelector(".w-ai-feedback");
            if (!userAns) {
              fb.hidden = false;
              fb.className = "status-banner warn w-ai-feedback";
              fb.textContent = "Hãy gõ câu trả lời của bạn trước khi nhờ AI chấm nhé.";
              return;
            }
            aiBtn.disabled = true;
            fb.hidden = false;
            fb.className = "status-banner w-ai-feedback";
            fb.textContent = `Đang nhờ ${activeProviderLabel()} chấm câu...`;
            try {
              const prompt = isC2V
                ? `Câu tiếng Trung: "${item.promptCn || item.answerCn}"\nĐáp án tham khảo tiếng Việt: "${item.answerVi}"\nBản dịch của người học: "${userAns}"\nHãy nhận xét ngắn gọn bằng tiếng Việt: đúng/sai nghĩa chưa, gợi ý cách dịch tự nhiên hơn nếu cần.`
                : `Đề bài tiếng Việt: "${item.promptVi}"\nCâu người học viết: "${userAns}"\nHãy nhận xét ngắn gọn bằng tiếng Việt: đúng/sai, sửa lỗi ngữ pháp/từ vựng nếu có, và đưa 1 câu tự nhiên hơn (kèm Pinyin).`;
              const reply = await callAI({ textPrompt: prompt });
              fb.textContent = reply.replace(/<think>[\s\S]*?<\/think>/gi, "").trim();
            } catch (err) {
              fb.className = "status-banner error w-ai-feedback";
              fb.textContent = err.message;
            } finally {
              aiBtn.disabled = false;
            }
          });
        }
        wList.appendChild(el);
      });
    }

    // Render Reading list
    const rList = $("#folder-reading-list");
    rList.innerHTML = "";
    if (!(folder.reading || []).length) {
      rList.innerHTML = `<div class="card-panel"><p class="empty-hint">Chưa có bài đọc nào. Bấm <strong>+ Thêm bài đọc</strong> để lưu đoạn văn luyện đọc!</p></div>`;
    } else {
      folder.reading.forEach((item) => {
        const el = document.createElement("div");
        el.className = "skill-card";
        el.innerHTML = `
          <div class="skill-card-head">
            <h3>${escapeHtml(item.title)}</h3>
            <button class="btn btn-ghost btn-sm danger-text" data-del-r="${escapeHtml(item.id)}" title="Xóa">✕</button>
          </div>
          <div class="skill-cn-block">${escapeHtml(item.textCn)}</div>
          <div class="header-actions">
            <button class="btn btn-outline btn-sm r-speak" type="button">🔊 Nghe đọc</button>
            <button class="btn btn-ghost btn-sm r-speak-slow" type="button">🐢 Chậm</button>
            ${item.textPy ? `<button class="btn btn-secondary btn-sm r-toggle-py" type="button">Hiện Pinyin</button>` : ""}
            ${item.textVi ? `<button class="btn btn-secondary btn-sm r-toggle-vi" type="button">Hiện bản dịch</button>` : ""}
          </div>
          ${item.textPy ? `<div class="skill-py-block r-py" hidden>${escapeHtml(item.textPy)}</div>` : ""}
          ${item.textVi ? `<div class="skill-vi-block r-vi" hidden>${escapeHtml(item.textVi)}</div>` : ""}
        `;
        el.querySelector(".r-speak").addEventListener("click", () => speakChinese(item.textCn));
        el.querySelector(".r-speak-slow").addEventListener("click", () => speakChinese(item.textCn, 0.7));
        const tPy = el.querySelector(".r-toggle-py");
        if (tPy) tPy.addEventListener("click", () => {
          const box = el.querySelector(".r-py");
          box.hidden = !box.hidden;
          tPy.textContent = box.hidden ? "Hiện Pinyin" : "Ẩn Pinyin";
        });
        const tVi = el.querySelector(".r-toggle-vi");
        if (tVi) tVi.addEventListener("click", () => {
          const box = el.querySelector(".r-vi");
          box.hidden = !box.hidden;
          tVi.textContent = box.hidden ? "Hiện bản dịch" : "Ẩn bản dịch";
        });
        el.querySelector("[data-del-r]").addEventListener("click", () => {
          folder.reading = folder.reading.filter((x) => x.id !== item.id);
          saveState();
          openFolderDetail(folder.id);
        });
        rList.appendChild(el);
      });
    }

    // Render Listening list
    const lList = $("#folder-listening-list");
    lList.innerHTML = "";
    if (!(folder.listening || []).length) {
      lList.innerHTML = `<div class="card-panel"><p class="empty-hint">Chưa có bài nghe nào. Bấm <strong>+ Thêm bài nghe</strong> để tạo bài luyện nghe (web tự đọc bằng giọng zh-CN)!</p></div>`;
    } else {
      folder.listening.forEach((item) => {
        const el = document.createElement("div");
        el.className = "skill-card";
        el.innerHTML = `
          <div class="skill-card-head">
            <h3>🎧 ${escapeHtml(item.title)}</h3>
            <button class="btn btn-ghost btn-sm danger-text" data-del-l="${escapeHtml(item.id)}" title="Xóa">✕</button>
          </div>
          ${item.audio ? `<audio class="skill-audio-player" controls preload="none" src="${escapeHtml(item.audio)}"></audio>` : ""}
          <div class="header-actions">
            ${!item.audio ? `<button class="btn btn-primary btn-sm l-play" type="button">▶ Nghe bình thường</button><button class="btn btn-outline btn-sm l-play-slow" type="button">🐢 Nghe chậm</button>` : ""}
            <button class="btn btn-secondary btn-sm l-toggle-script" type="button">Hiện nội dung / Từ vựng</button>
          </div>
          <div class="l-script-box" hidden>
            <div class="skill-cn-block">${escapeHtml(item.textCn)}</div>
            ${item.textPy ? `<div class="skill-py-block" style="margin-top:6px;">${escapeHtml(item.textPy)}</div>` : ""}
            ${item.textVi ? `<div class="skill-vi-block" style="margin-top:8px;">${escapeHtml(item.textVi)}</div>` : ""}
          </div>
        `;
        const pBtn = el.querySelector(".l-play");
        if (pBtn) pBtn.addEventListener("click", () => speakChinese(item.textCn));
        const psBtn = el.querySelector(".l-play-slow");
        if (psBtn) psBtn.addEventListener("click", () => speakChinese(item.textCn, 0.68));
        el.querySelector(".l-toggle-script").addEventListener("click", (e) => {
          const box = el.querySelector(".l-script-box");
          box.hidden = !box.hidden;
          e.currentTarget.textContent = box.hidden ? "Hiện nội dung / Từ vựng" : "Ẩn nội dung";
        });
        el.querySelector("[data-del-l]").addEventListener("click", () => {
          folder.listening = folder.listening.filter((x) => x.id !== item.id);
          saveState();
          openFolderDetail(folder.id);
        });
        lList.appendChild(el);
      });
    }

    // Render PowerPoint Drive list
    const pptxWrap = $("#folder-pptx-list");
    if (pptxWrap) {
      pptxWrap.innerHTML = "";
      if (!pptxFiles.length) {
        pptxWrap.innerHTML = `<div class="card-panel"><p class="empty-hint">Chưa có file PowerPoint nào gắn cho thư mục <strong>${escapeHtml(folder.name)}</strong>.</p></div>`;
      } else {
        pptxFiles.forEach((pf) => {
          const viewUrl = `https://drive.google.com/file/d/${encodeURIComponent(pf.id)}/view`;
          const dlUrl = `https://drive.google.com/uc?export=download&id=${encodeURIComponent(pf.id)}`;
          const el = document.createElement("div");
          el.className = "pptx-card";
          el.innerHTML = `
            <div>
              <div class="pptx-card-title">📊 ${escapeHtml(pf.name)}</div>
              <div class="deck-meta">${escapeHtml(pf.size || "")}</div>
            </div>
            <div class="pptx-card-actions">
              <a class="btn btn-primary btn-sm" href="${escapeHtml(viewUrl)}" target="_blank" rel="noopener">↗ Mở trên Drive</a>
              <a class="btn btn-outline btn-sm" href="${escapeHtml(dlUrl)}" target="_blank" rel="noopener">⬇ Tải về</a>
            </div>
          `;
          pptxWrap.appendChild(el);
        });
      }
    }

    switchSkillTab(currentSkillTab);
  }

  // Deterministic seeded PRNG so each named exam card generates its own repeatable test
  function hashSeedStr(str) {
    let h = 2166136261;
    for (let i = 0; i < str.length; i++) {
      h ^= str.charCodeAt(i);
      h = Math.imul(h, 16777619);
    }
    return h >>> 0;
  }

  function seededShuffle(arr, seed) {
    const a = arr.slice();
    let s = seed || 1;
    const rand = () => {
      s = (s + 0x6d2b79f5) >>> 0;
      let t = Math.imul(s ^ (s >>> 15), 1 | s);
      t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(rand() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  }

  function parseExamMeta(metaStr, level) {
    const minMatch = String(metaStr || "").match(/(\d+)\s*phút/i);
    const qMatch = String(metaStr || "").match(/(\d+)\s*câu/i);
    const defaultMins = level === "HSK 1" ? 35 : level === "HSK 2" ? 50 : level === "HSK 3" ? 80 : 100;
    const defaultQs = level === "HSK 1" ? 40 : level === "HSK 2" ? 60 : level === "HSK 3" ? 70 : 80;
    return {
      minutes: minMatch ? Number(minMatch[1]) : defaultMins,
      count: qMatch ? Number(qMatch[1]) : defaultQs
    };
  }

  function launchInAppExam(ex) {
    const { minutes, count } = parseExamMeta(ex.meta, ex.level);
    const levelFolderMap = {
      "HSK 1": "f_hsk1",
      "HSK 2": "f_hsk2",
      "HSK 3": "f_hsk3",
      "HSK 4": "f_hsk4",
      "HSK 5": "f_hsk5",
      "HSK 6": "f_hsk6"
    };
    const targetFolderId = levelFolderMap[ex.level];
    const levelDeckIds = new Set(
      state.decks.filter((d) => d.folderId === targetFolderId).map((d) => d.id)
    );
    let pool = state.cards.filter((c) => levelDeckIds.has(c.deckId));
    if (pool.length < 4) pool = state.cards.slice();

    const seed = hashSeedStr(`${ex.level}|${ex.title}`);
    const distractorPool = state.cards.length >= 4 ? state.cards : pool;
    const picked = [];
    let round = 0;
    while (picked.length < count) {
      picked.push(...seededShuffle(pool, seed + round * 997));
      round += 1;
    }
    const chosen = picked.slice(0, count);
    const listenCount = Math.floor(count / 2);
    const listenQs = chosen
      .slice(0, listenCount)
      .map((c, i) => buildSingleQuizQuestion(c, i % 2 === 0 ? "listen_word" : "listen_sentence", distractorPool));
    const readModes = ["hanzi_to_meaning", "cloze", "hanzi_to_pinyin", "meaning_to_hanzi"];
    const readQs = chosen.slice(listenCount).map((c, i) => {
      let rm = readModes[i % readModes.length];
      if (rm === "cloze" && !(c.exampleCn && c.exampleCn.includes(c.hanzi))) rm = "hanzi_to_meaning";
      return buildSingleQuizQuestion(c, rm, distractorPool);
    });

    const questions = [...listenQs, ...readQs];
    s4PendingQuiz = {
      questions,
      sourceLabel: ex.title,
      modeLabel: `${count} câu · ${minutes} phút`,
      timeLimitMin: minutes
    };
    $("#quiz-config").hidden = true;
    const libPanel = $("#exam-library-panel");
    if (libPanel) libPanel.hidden = true;
    $("#quiz-result").hidden = true;
    $("#s4-audio-check").hidden = false;
    playRandomBigbangIntro();
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function openPdfViewer(ex) {
    const modal = $("#pdf-viewer-modal");
    const frame = $("#pdf-viewer-frame");
    const title = $("#pdf-viewer-title");
    const ext = $("#pdf-viewer-ext-link");
    const audioWrap = $("#pdf-viewer-audio-wrap");
    const audio = $("#pdf-viewer-audio");
    if (!modal || !frame) return;
    title.textContent = ex.title;
    frame.src = ex.pdf;
    ext.href = ex.pdf;
    if (ex.audio) {
      audio.src = ex.audio;
      audioWrap.hidden = false;
    } else {
      audio.pause();
      audio.removeAttribute("src");
      audioWrap.hidden = true;
    }
    modal.hidden = false;
  }

  function closePdfViewer() {
    const modal = $("#pdf-viewer-modal");
    const frame = $("#pdf-viewer-frame");
    const audio = $("#pdf-viewer-audio");
    if (audio) { audio.pause(); }
    if (frame) { frame.src = "about:blank"; }
    if (modal) modal.hidden = true;
  }

  let currentExamLevel = "HSK 2";
  function renderExamLibrary() {
    const wrap = $("#exam-library-list");
    if (!wrap) return;
    const byLevel = window.HSK_EXAMS_BY_LEVEL || {};
    const items = byLevel[currentExamLevel] || [];
    wrap.innerHTML = "";

    if (!items.length) {
      wrap.innerHTML = `<div class="card-panel" style="grid-column:1/-1;"><p class="empty-hint">Chưa có đề thi cho <strong>${escapeHtml(currentExamLevel)}</strong>.</p></div>`;
      return;
    }

    items.forEach((ex) => {
      const card = document.createElement("div");
      card.className = "pptx-card";
      if (ex.study4Url && !ex.pdf) {
        const { minutes, count } = parseExamMeta(ex.meta, ex.level);
        const hasOwnDeck = (ex.level === "HSK 1" || ex.level === "HSK 2");
        card.innerHTML = `
          <div>
            <div class="pptx-card-title">📝 ${escapeHtml(ex.title)}</div>
            <div class="deck-meta">${minutes} phút · ${count} câu (${Math.floor(count / 2)} Nghe + ${count - Math.floor(count / 2)} Đọc)${hasOwnDeck ? " · Dùng kho từ " + escapeHtml(ex.level) : " · Tổng hợp từ vựng sẵn có"}</div>
          </div>
          <div class="pptx-card-actions">
            <button type="button" class="btn btn-primary btn-sm s4-open-local-exam">▶ Làm đề ngay trên web</button>
          </div>
        `;
        card.querySelector(".s4-open-local-exam").addEventListener("click", () => launchInAppExam(ex));
      } else {
        card.innerHTML = `
          <div>
            <div class="pptx-card-title">📝 ${escapeHtml(ex.title)}</div>
            <div class="deck-meta">${ex.pdf ? "Đã tải sẵn PDF đề + đáp án" : "Chưa có PDF"} · ${ex.audio ? "Có file nghe MP3" : "Không có MP3"}</div>
          </div>
          ${ex.audio ? `<audio class="skill-audio-player" controls preload="none" src="${escapeHtml(ex.audio)}"></audio>` : ""}
          <div class="pptx-card-actions">
            ${ex.pdf ? `<button type="button" class="btn btn-primary btn-sm s4-open-pdf-modal">📄 Xem PDF trên web</button>` : ""}
            <button type="button" class="btn btn-secondary btn-sm s4-open-local-exam">▶ Làm đề trắc nghiệm</button>
          </div>
        `;
        const pdfBtn = card.querySelector(".s4-open-pdf-modal");
        if (pdfBtn) pdfBtn.addEventListener("click", () => openPdfViewer(ex));
        card.querySelector(".s4-open-local-exam").addEventListener("click", () => launchInAppExam({
          ...ex,
          meta: "50 phút · 60 câu hỏi"
        }));
      }
      wrap.appendChild(card);
    });
  }

  let currentVocabLevel = "all";
  let vocabPage = 1;
  const VOCAB_PAGE_SIZE = 20;
  let extraVocabItems = null; // loaded from IndexedDB/localStorage if user imported 312-page PDF

  function highlightHanziHtml(sentence, hanzi) {
    const safeS = escapeHtml(sentence || "");
    const hz = (hanzi || "").trim();
    if (!hz || !sentence || !sentence.includes(hz)) return safeS;
    const safeHz = escapeHtml(hz);
    return safeS.split(safeHz).join(`<mark class="vocab-hl">${safeHz}</mark>`);
  }

  function splitLeakedViAndEn(rawVi, rawEn, hz) {
    let vi = (rawVi || "").replace(/\s+/g, " ").trim();
    let en = (rawEn || "").replace(/\s+/g, " ").trim();
    let leakedCn = "";
    let leakedVi = "";

    // Detect Chinese sentence accidentally merged into the Vietnamese meaning column
    const cnMatch = vi.match(/([\u4e00-\u9fff][^\n]*?[。！？!?])/);
    if (cnMatch) {
      const idx = cnMatch.index;
      const before = vi.slice(0, idx).trim();
      leakedCn = cnMatch[1].trim();
      leakedVi = vi.slice(idx + cnMatch[1].length).trim();
      vi = before;
    } else if (/[\u4e00-\u9fff]/.test(vi)) {
      const idx = vi.search(/[\u4e00-\u9fff]/);
      const before = vi.slice(0, idx).trim();
      const after = vi.slice(idx).trim();
      const mLatin = after.match(/^([\u4e00-\u9fff，。！？、；：（）“”‘’\s]+)(.*)$/);
      if (mLatin) {
        leakedCn = mLatin[1].trim();
        leakedVi = (mLatin[2] || "").trim();
      }
      vi = before;
    }

    // If Vietnamese text accidentally spilled into the end of `en` (e.g. "Spare parts linh")
    if (en) {
      const vnDiacritic = /[àáạảãâầấậẩẫăằắặẳẵèéẹẻẽêềếệểễìíịỉĩòóọỏõôồốộổỗơờớợởỡùúụủũưừứựửữỳýỵỷỹđ]/i;
      const parts = en.split(/\s+/);
      let spillStart = -1;
      for (let i = 0; i < parts.length; i++) {
        if (vnDiacritic.test(parts[i])) { spillStart = i; break; }
      }
      if (spillStart > 0) {
        const spilled = parts.slice(spillStart).join(" ");
        en = parts.slice(0, spillStart).join(" ").trim();
        if (!vi) vi = spilled;
      } else if (!vi && parts.length > 2 && /^[a-z]/.test(parts[parts.length - 1])) {
        const last = parts[parts.length - 1];
        if (!/^(to|of|in|on|at|for|with|by|and|or|the|a|an|up|out|off|as|is|be)$/i.test(last)) {
          // Trailing lowercase word from Vietnamese meaning when `vi` became empty
          if (leakedVi && leakedVi.length > 6) {
            vi = last;
            en = parts.slice(0, -1).join(" ").trim();
          }
        }
      }
    }

    // Clean leftover punctuation/spaces on vi
    vi = vi.replace(/^[\s\-–—·.,;:]+|[\s\-–—·.,;:]+$/g, "").trim();
    en = en.replace(/^[\s\-–—·.,;:()]+|[\s\-–—·.,;:()]+$/g, "").trim();

    // If vi is still empty after removing leaked CN, show a clean short fallback
    if (!vi && leakedVi) {
      vi = leakedVi;
      leakedVi = "";
    }
    if (!vi && hz) vi = en || hz;

    return { vi, en, leakedCn, leakedVi };
  }

  function normalizeVocab30Item(w) {
    if (!w) return w;
    const hz = (w.hanzi || "").trim();
    const py = (w.pinyin || "").trim();
    const { vi, en, leakedCn, leakedVi } = splitLeakedViAndEn(w.vi, w.en, hz);
    const shortVi = ((vi.split(/[;,/]/)[0] || vi).replace(/[\u4e00-\u9fff]+/g, "").trim() || en || hz);

    const rawExs = Array.isArray(w.examples) ? w.examples : [];
    const exs = [];
    const seenCn = new Set();

    const pushEx = (cn, exPy, exVi) => {
      const c = (cn || "").replace(/\s+/g, " ").trim();
      if (!c || seenCn.has(c)) return;
      let cleanVi = (exVi || "").replace(/\s+/g, " ").trim();
      // Remove leaked Chinese sentence embedded inside template string
      if (/^Hôm nay chúng ta học từ/i.test(cleanVi) && /[\u4e00-\u9fff]/.test(cleanVi)) {
        cleanVi = `Hôm nay chúng ta học từ “${shortVi}”.`;
      } else if (/^Bạn biết dùng từ/i.test(cleanVi) && /[\u4e00-\u9fff]/.test(cleanVi)) {
        cleanVi = `Bạn biết dùng từ “${shortVi}” để đặt câu không?`;
      } else if (/^Xin hãy đọc lại/i.test(cleanVi) && /[\u4e00-\u9fff]/.test(cleanVi)) {
        cleanVi = `Xin hãy đọc lại một lần từ “${shortVi}”.`;
      } else if (/[\u4e00-\u9fff]/.test(cleanVi)) {
        cleanVi = cleanVi.replace(/[\u4e00-\u9fff，。！？、；：（）“”‘’]+/g, "").replace(/\s+/g, " ").trim() || shortVi;
      }
      seenCn.add(c);
      exs.push({
        cn: c,
        py: (exPy || "").replace(/\s+/g, " ").trim(),
        vi: cleanVi
      });
    };

    if (leakedCn) {
      pushEx(leakedCn, "", leakedVi || shortVi);
    }
    rawExs.forEach((ex) => {
      if (ex && ex.cn) pushEx(ex.cn, ex.py, ex.vi);
    });

    if (exs.length < 3) {
      pushEx(`我们今天学习“${hz}”。`, `Wǒmen jīntiān xuéxí “${py}”.`, `Hôm nay chúng ta học từ “${shortVi}”.`);
    }
    if (exs.length < 3) {
      pushEx(`你会用“${hz}”造句吗？`, `Nǐ huì yòng “${py}” zàojù ma?`, `Bạn biết dùng từ “${shortVi}” để đặt câu không?`);
    }
    if (exs.length < 3) {
      pushEx(`请再读一遍“${hz}”。`, `Qǐng zài dú yí biàn “${py}”.`, `Xin hãy đọc lại một lần từ “${shortVi}”.`);
    }

    return {
      ...w,
      hanzi: hz,
      pinyin: py,
      vi,
      en,
      examples: exs.slice(0, 3)
    };
  }

  function getAllVocab30() {
    const base = Array.isArray(window.HSK_VOCAB_30) ? window.HSK_VOCAB_30 : [];
    if (extraVocabItems && extraVocabItems.length) return extraVocabItems;
    try {
      const saved = localStorage.getItem("hsk_vocab30_pdf_v1");
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed) && parsed.length) {
          extraVocabItems = parsed.map(normalizeVocab30Item);
          return extraVocabItems;
        }
      }
    } catch {}
    return base.map(normalizeVocab30Item);
  }

  function renderVocab() {
    const list = $("#vocab-list");
    if (!list) return;
    const all = getAllVocab30();
    const q = ($("#vocab-search-input")?.value || "").trim().toLowerCase();

    const filtered = all.filter((w) => {
      if (currentVocabLevel !== "all" && w.level !== currentVocabLevel) return false;
      if (q) {
        const hay = `${w.hanzi} ${w.pinyin} ${w.vi} ${w.en || ""} ${(w.examples || []).map((e) => e.cn + " " + e.py + " " + e.vi).join(" ")}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });

    const totalPages = Math.max(1, Math.ceil(filtered.length / VOCAB_PAGE_SIZE));
    if (vocabPage > totalPages) vocabPage = totalPages;
    if (vocabPage < 1) vocabPage = 1;
    const startIdx = (vocabPage - 1) * VOCAB_PAGE_SIZE;
    const pageItems = filtered.slice(startIdx, startIdx + VOCAB_PAGE_SIZE);

    const counts = { "HSK 1": 0, "HSK 2": 0, "HSK 3": 0, "HSK 4": 0, "HSK 5": 0 };
    all.forEach((w) => { if (counts[w.level] !== undefined) counts[w.level] += 1; });
    $$("#vocab-level-chips .chip").forEach((ch) => {
      const lv = ch.dataset.vlevel;
      ch.textContent = lv === "all" ? `Tất cả (${all.length})` : `${lv} (${counts[lv] || 0})`;
    });

    const sumEl = $("#vocab-count-summary");
    if (sumEl) sumEl.textContent = `Hiển thị ${pageItems.length} / ${filtered.length} từ (${currentVocabLevel === "all" ? "HSK 1–5" : currentVocabLevel})`;

    const pag = $("#v-pagination");
    if (pag) {
      pag.hidden = filtered.length <= VOCAB_PAGE_SIZE;
      $("#v-page-label").textContent = `Trang ${vocabPage} / ${totalPages}`;
      const pInp = $("#v-page-input");
      if (pInp) {
        pInp.max = String(totalPages);
        pInp.value = String(vocabPage);
      }
      $("#v-prev-page-btn").disabled = vocabPage <= 1;
      $("#v-next-page-btn").disabled = vocabPage >= totalPages;
    }

    list.innerHTML = "";
    if (!pageItems.length) {
      list.innerHTML = `<div class="card-panel" style="grid-column:1/-1;"><p class="empty-hint">Chưa có từ vựng khớp bộ lọc <strong>${escapeHtml(currentVocabLevel)}</strong>. Bạn có thể bấm <strong>📄 Nạp PDF HSK 1–5 (312 trang)</strong> ở góc phải trên để nhập toàn bộ từ HSK 1–5 ngay trên trình duyệt!</p></div>`;
      return;
    }

    pageItems.forEach((w) => {
      const card = document.createElement("div");
      card.className = "vocab-card";
      const exs = Array.isArray(w.examples) ? w.examples.slice(0, 3) : [];
      card.innerHTML = `
        <div class="vocab-card-head">
          <div class="vocab-head-main">
            <div class="vocab-hanzi">${escapeHtml(w.hanzi)}</div>
            <div class="vocab-pinyin">${escapeHtml(w.pinyin || "")}</div>
          </div>
          <div class="vocab-head-side">
            <span class="badge vocab-badge">${escapeHtml(w.level)}${w.stt ? ` · #${w.stt}` : ""}</span>
            <button type="button" class="btn btn-outline btn-sm" data-v-speak="${escapeHtml(w.hanzi)}">🔊 Đọc</button>
          </div>
        </div>
        <div class="vocab-meaning-box">
          <div class="vocab-meaning">${escapeHtml(w.vi || "")}</div>
          ${w.en ? `<div class="vocab-en">EN: ${escapeHtml(w.en)}</div>` : ""}
        </div>
        <div class="vocab-examples">
          ${exs
            .map(
              (ex, i) => `
              <div class="vocab-ex-row">
                <span class="vocab-ex-num">${i + 1}</span>
                <div class="vocab-ex-body">
                  <div class="vocab-ex-cn">${highlightHanziHtml(ex.cn, w.hanzi)}</div>
                  ${ex.py ? `<div class="vocab-ex-py">${escapeHtml(ex.py)}</div>` : ""}
                  ${ex.vi ? `<div class="vocab-ex-vi">${escapeHtml(ex.vi)}</div>` : ""}
                </div>
                <button type="button" class="btn btn-ghost btn-sm vocab-ex-speak" data-v-speak="${escapeHtml(ex.cn)}" title="Nghe câu">🔊</button>
              </div>`
            )
            .join("")}
        </div>
        <div class="vocab-card-actions">
          <button type="button" class="btn btn-secondary btn-sm" data-v-add-fc="1">+ Thêm vào Flashcard</button>
          <button type="button" class="btn btn-outline btn-sm" data-v-ask-ai="1">✦ AI đặt thêm ví dụ</button>
        </div>
      `;
      card.querySelectorAll("[data-v-speak]").forEach((btn) =>
        btn.addEventListener("click", () => speakChinese(btn.dataset.vSpeak))
      );
      card.querySelector("[data-v-ask-ai]")?.addEventListener("click", () => {
        document.body.classList.add("right-ai-open");
        handleTutorSend(
          `Cho tôi 3 câu ví dụ thực tế khác với từ "${w.hanzi}" (${w.pinyin} — ${w.vi}), trình độ ${w.level}. Mỗi câu ghi đủ: Tiếng Trung + Pinyin La tinh + Nghĩa tiếng Việt.`
        );
      });
      card.querySelector("[data-v-add-fc]")?.addEventListener("click", () => {
        const fid = { "HSK 1": "f_hsk1", "HSK 2": "f_hsk2", "HSK 3": "f_hsk3", "HSK 4": "f_hsk4", "HSK 5": "f_hsk5" }[w.level] || "f_hsk2";
        const deckName = `${w.level} · Từ vựng 3.0`;
        let deck = state.decks.find((d) => d.folderId === fid && d.name === deckName);
        if (!deck) {
          deck = { id: `v3deck_${fid}`, folderId: fid, name: deckName, description: `Từ vựng 3.0 ${w.level}` };
          state.decks.unshift(deck);
        }
        const ex0 = exs[0] || {};
        state.cards.push({
          id: `v3c_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`,
          deckId: deck.id,
          hanzi: w.hanzi,
          pinyin: w.pinyin,
          meaningVi: w.vi,
          pos: w.pos || "từ vựng",
          exampleCn: ex0.cn || "",
          examplePy: ex0.py || "",
          exampleVi: ex0.vi || "",
          note: exs[1] ? `Ví dụ khác: ${exs[1].cn} (${exs[1].py} — ${exs[1].vi})` : "",
          reps: 0,
          interval: 0,
          ease: 2.5,
          dueDate: TODAY()
        });
        saveState();
        populateDeckSelects();
        $("#due-badge").textContent = getDueCards().length;
        const btn = card.querySelector("[data-v-add-fc]");
        if (btn) { btn.textContent = "✓ Đã thêm"; btn.disabled = true; }
      });
      list.appendChild(card);
    });
  }

  async function importVocab30FromPdf(file) {
    if (!file) return;
    if (typeof pdfjsLib === "undefined") {
      showStatus("#vocab-import-status", "Không tải được thư viện pdf.js. Hãy kiểm tra kết nối mạng.", "error");
      return;
    }
    pdfjsLib.GlobalWorkerOptions.workerSrc = "https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.worker.min.js";
    showStatus("#vocab-import-status", `⏳ Đang đọc "${file.name}" bằng pdf.js...`, "ok");

    try {
      const buf = await file.arrayBuffer();
      const pdf = await pdfjsLib.getDocument({ data: buf }).promise;
      const total = pdf.numPages;
      const parsed = [];
      let curLevel = "HSK 1";

      for (let p = 1; p <= total; p++) {
        if (p % 15 === 0 || p === total) {
          showStatus("#vocab-import-status", `⏳ Đang tách trang ${p} / ${total} (${parsed.length} từ)...`, "ok");
        }
        const page = await pdf.getPage(p);
        const content = await page.getTextContent();
        const items = content.items
          .filter((it) => it.str && it.str.trim())
          .map((it) => ({
            x: it.transform[4],
            y: it.transform[5],
            s: it.str.trim()
          }));

        const topText = items.filter((i) => i.y > 620).map((i) => i.s).join(" ").toUpperCase();
        for (const lv of ["HSK 1", "HSK 2", "HSK 3", "HSK 4", "HSK 5"]) {
          if (topText.includes(lv)) curLevel = lv;
        }

        const stts = items
          .filter((i) => i.x < 68 && /^\d{1,4}$/.test(i.s))
          .sort((a, b) => b.y - a.y);
        if (!stts.length) continue;

        // Detect dynamic column bounds from header row when available
        let cBounds = [58, 140, 222, 315, 405];
        const hdrItems = items.filter((i) => i.y > stts[0].y + 8 && i.y < stts[0].y + 70);
        const findHdrX = (re) => hdrItems.find((i) => re.test(i.s))?.x;
        const xHz = findHdrX(/Từ|Chữ Hán|Hanzi/i);
        const xPy = findHdrX(/Pinyin|Phiên âm/i);
        const xEn = findHdrX(/Anh|English/i);
        const xVi = findHdrX(/Việt|Nghĩa/i);
        const xEx = findHdrX(/Ví dụ|Example/i);
        if (xHz && xPy && xEn && xVi && xEx) {
          cBounds = [xHz - 6, xPy - 6, xEn - 6, xVi - 6, xEx - 6];
        }

        for (let i = 0; i < stts.length; i++) {
          const sy = stts[i].y;
          const yHi = i > 0 ? (stts[i - 1].y + sy) / 2 : sy + 24;
          const yLo = i + 1 < stts.length ? (sy + stts[i + 1].y) / 2 : -999;
          const row = items.filter((it) => it.y > yLo && it.y <= yHi).sort((a, b) => Math.abs(a.y - b.y) > 5 ? b.y - a.y : a.x - b.x);
          const cols = ["", "", "", "", "", ""];
          row.forEach((it) => {
            if (it.x < cBounds[0]) cols[0] += it.s + " ";
            else if (it.x < cBounds[1]) cols[1] += it.s;
            else if (it.x < cBounds[2]) cols[2] += it.s + " ";
            else if (it.x < cBounds[3]) cols[3] += it.s + " ";
            else if (it.x < cBounds[4]) cols[4] += it.s + " ";
            else cols[5] += it.s + " ";
          });
          const hz = cols[1].replace(/\s+/g, " ").trim();
          const py = cols[2].replace(/\s+/g, " ").trim();
          const en = cols[3].replace(/\s+/g, " ").trim();
          const vi = cols[4].replace(/\s+/g, " ").trim();
          if (!hz || !/[\u4e00-\u9fff]/.test(hz)) continue;

          const exRaw = cols[5].replace(/\s+/g, " ").trim();
          const parts = exRaw.split(/\s*[–—]\s*/);
          const exVi = (parts[1] || "").trim();
          const left = (parts[0] || "").trim();
          const m = left.match(/([A-Za-zāáǎàēéěèīíǐìōóǒòūúǔùǖǘǚǜ].*)$/);
          const exCn = m ? left.slice(0, m.index).trim() : left;
          const exPy = m ? m[1].trim() : py;

          const rawItem = {
            id: `vp_${parsed.length + 1}`,
            stt: Number(stts[i].s),
            level: curLevel,
            hanzi: hz,
            pinyin: py,
            en,
            vi,
            examples: exCn ? [{ cn: exCn, py: exPy, vi: exVi }] : []
          };
          parsed.push(normalizeVocab30Item(rawItem));
        }
      }

      if (!parsed.length) throw new Error("Không tìm thấy bảng từ vựng trong file PDF này.");
      extraVocabItems = parsed;
      try {
        localStorage.setItem("hsk_vocab30_pdf_v1", JSON.stringify(parsed));
      } catch {
        // Fallback if localStorage quota exceeded — stays active in current session
      }
      vocabPage = 1;
      currentVocabLevel = "all";
      $$("#vocab-level-chips .chip").forEach((c) => c.classList.toggle("active", c.dataset.vlevel === "all"));
      renderVocab();
      showStatus("#vocab-import-status", `✓ Đã nạp thành công ${parsed.length} từ vựng (HSK 1–5) từ ${total} trang PDF — mỗi từ đủ 3 câu ví dụ (Trung · Pinyin · Việt)!`, "ok");
    } catch (err) {
      showStatus("#vocab-import-status", `Lỗi đọc PDF: ${err.message}`, "error");
    }
  }

  let currentGrammarLevel = "all";
  function renderGrammar() {
    const list = $("#grammar-list");
    if (!list) return;
    const all = Array.isArray(window.HSK_GRAMMAR) ? window.HSK_GRAMMAR : [];
    const q = ($("#grammar-search-input")?.value || "").trim().toLowerCase();

    const filtered = all.filter((g) => {
      if (currentGrammarLevel !== "all" && g.level !== currentGrammarLevel) return false;
      if (q) {
        const hay = `${g.code || ""} ${g.titleCn || ""} ${g.title} ${g.pattern} ${g.explainCn || ""} ${g.explain} ${g.examples.map((e) => e.cn + " " + e.py + " " + e.vi).join(" ")} ${(g.tips || []).join(" ")}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });

    list.innerHTML = "";
    if (!filtered.length) {
      list.innerHTML = `<div class="card-panel"><p class="empty-hint">Không tìm thấy cấu trúc ngữ pháp phù hợp.</p></div>`;
      return;
    }

    filtered.forEach((g) => {
      const card = document.createElement("div");
      card.className = "grammar-card book-style";
      const tipsHtml = Array.isArray(g.tips) && g.tips.length
        ? `<div class="grammar-tips-box">
             <div class="grammar-sec-label tip">💡 小提示 · Gợi ý &amp; lỗi thường gặp</div>
             <ul>${g.tips.map((t) => `<li>${escapeHtml(t)}</li>`).join("")}</ul>
           </div>`
        : "";
      card.innerHTML = `
        <div class="grammar-card-head">
          <div>
            ${g.code ? `<span class="badge soft" style="margin-bottom:6px;display:inline-block;">${escapeHtml(g.code)}</span>` : ""}
            ${g.titleCn ? `<div class="grammar-title-cn">${escapeHtml(g.titleCn)}</div>` : ""}
            <h2 style="font-size:17px;margin:2px 0 0;">${escapeHtml(g.title)}</h2>
          </div>
          <span class="badge">${escapeHtml(g.level)} · ${g.examples.length} ví dụ</span>
        </div>
        <div class="grammar-sec-label">◎ 基本意义及用法 · Ngữ nghĩa cơ bản &amp; cách dùng</div>
        ${g.explainCn ? `<div class="grammar-explain-cn">${escapeHtml(g.explainCn)}</div>` : ""}
        <p class="grammar-explain" style="margin-top:2px;">${escapeHtml(g.explain)}</p>
        <div class="grammar-sec-label">◎ 结构特点 · Đặc điểm cấu trúc</div>
        <div class="grammar-pattern">${escapeHtml(g.pattern)}</div>
        <div class="grammar-sec-label">◎ 典型例句 · Câu ví dụ (Trung · Pinyin · Việt)</div>
        <div class="grammar-examples">
          ${g.examples
            .map(
              (ex, i) => `
              <div class="grammar-ex-row">
                <div style="flex:1;min-width:0;">
                  <div class="grammar-ex-cn">${i + 1}. ${escapeHtml(ex.cn)}</div>
                  <div class="grammar-ex-py">${escapeHtml(ex.py)}</div>
                  <div class="grammar-ex-vi">${escapeHtml(ex.vi)}</div>
                </div>
                <button class="btn btn-ghost btn-sm" type="button" data-g-speak="${escapeHtml(ex.cn)}" title="Nghe phát âm">🔊</button>
              </div>`
            )
            .join("")}
        </div>
        ${tipsHtml}
        <div style="margin-top:12px;display:flex;justify-content:flex-end;">
          <button class="btn btn-outline btn-sm" type="button" data-g-ask-ai="1">✦ Nhờ AI giảng thêm điểm này</button>
        </div>
      `;
      card.querySelector("[data-g-ask-ai]")?.addEventListener("click", () => {
        document.body.classList.add("right-ai-open");
        handleTutorSend(
          `Giảng chi tiết điểm ngữ pháp "${g.titleCn || g.title}" (${g.level}, ${g.code || ""}): công thức, lỗi người Việt hay sai, và cho thêm 3 câu hội thoại ngắn kèm Pinyin La tinh + nghĩa tiếng Việt.`
        );
      });
      card.querySelectorAll("[data-g-speak]").forEach((btn) =>
        btn.addEventListener("click", () => speakChinese(btn.dataset.gSpeak))
      );
      list.appendChild(card);
    });
  }

  function switchSkillTab(skill) {
    currentSkillTab = skill;
    $$(".skill-tab").forEach((b) => b.classList.toggle("active", b.dataset.skill === skill));
    $$(".skill-panel").forEach((p) => p.classList.toggle("active", p.id === `skill-panel-${skill}`));
  }

  function openFolderModal(folderToEdit = null) {
    editingFolderId = folderToEdit ? folderToEdit.id : null;
    $("#folder-modal-title").textContent = folderToEdit ? "Đổi tên thư mục" : "Tạo thư mục mới";
    $("#save-folder-modal-btn").textContent = folderToEdit ? "Lưu thay đổi" : "Tạo thư mục";
    $("#folder-name-input").value = folderToEdit ? folderToEdit.name : "";
    $("#folder-desc-input").value = folderToEdit ? (folderToEdit.description || "") : "";
    const chosenIcon = folderToEdit ? (folderToEdit.icon || "📘") : "📘";
    $$("#folder-icon-picker .icon-choice").forEach((b) =>
      b.classList.toggle("active", b.dataset.icon === chosenIcon)
    );
    $("#folder-modal").hidden = false;
    setTimeout(() => $("#folder-name-input").focus(), 50);
  }

  function closeFolderModal() {
    $("#folder-modal").hidden = true;
    editingFolderId = null;
  }

  function populateDeckSelects() {
    const fcSel = $("#fc-deck-select");
    const qSel = $("#quiz-deck-select");
    const prevFc = fcSel.value || "all";
    const prevQ = qSel.value || "all";

    const opts = [
      `<option value="all">Tất cả bộ thẻ (${state.cards.length} từ)</option>`,
      ...state.decks.map((d) => {
        const count = state.cards.filter((c) => c.deckId === d.id).length;
        return `<option value="${escapeHtml(d.id)}">${escapeHtml(d.name)} (${count} từ)</option>`;
      })
    ].join("");

    fcSel.innerHTML = opts;
    qSel.innerHTML = opts;

    fcSel.value = [...fcSel.options].some((o) => o.value === prevFc) ? prevFc : "all";
    qSel.value = [...qSel.options].some((o) => o.value === prevQ) ? prevQ : "all";
  }

  // ---------- Flashcards ----------
  function rebuildFlashcardQueue() {
    const deckId = $("#fc-deck-select").value || "all";
    const onlyDue = $("#fc-only-due").checked;
    let pool = deckId === "all" ? state.cards.slice() : state.cards.filter((c) => c.deckId === deckId);
    if (onlyDue) pool = getDueCards(pool);
    fcQueue = pool;
    fcIndex = 0;
    renderCurrentFlashcard();
  }

  function renderCurrentFlashcard() {
    const cardEl = $("#flashcard");
    const emptyEl = $("#fc-empty");
    const ratingBar = $("#fc-rating-bar");
    stopCardMp3();
    cardEl.classList.remove("flipped");

    if (!fcQueue.length) {
      cardEl.hidden = true;
      ratingBar.hidden = true;
      emptyEl.hidden = false;
      $("#fc-counter").textContent = "0 / 0";
      $("#fc-progress-fill").style.width = "100%";
      return;
    }

    cardEl.hidden = false;
    ratingBar.hidden = false;
    emptyEl.hidden = true;

    if (fcIndex >= fcQueue.length) fcIndex = 0;
    if (fcIndex < 0) fcIndex = fcQueue.length - 1;

    const c = fcQueue[fcIndex];
    const deck = state.decks.find((d) => d.id === c.deckId);

    $("#fc-pos").textContent = c.pos || "Từ vựng";
    $("#fc-deck-label").textContent = deck ? deck.name : "HSK 2";

    const imgWrap = $("#fc-img-wrap");
    const imgEl = $("#fc-image");
    if (c.image) {
      imgEl.src = c.image;
      imgEl.alt = `${c.hanzi} — ${c.meaningVi}`;
      imgWrap.hidden = false;
    } else {
      imgEl.removeAttribute("src");
      imgWrap.hidden = true;
    }

    $("#fc-hanzi").textContent = c.hanzi;
    $("#fc-pinyin").textContent = c.pinyin;
    $("#fc-pinyin").classList.toggle("hidden-text", !$("#fc-show-pinyin").checked);

    const mp3Btn = $("#fc-mp3-btn");
    if (mp3Btn) {
      mp3Btn.hidden = !c.audio;
      mp3Btn.textContent = "♫ Audio bài khóa";
    }

    $("#fc-hanzi-back").textContent = `${c.hanzi} · ${c.pinyin}`;
    $("#fc-meaning").textContent = c.meaningVi;
    $("#fc-example-cn").textContent = c.exampleCn || "—";
    $("#fc-example-py").textContent = c.examplePy || "";
    $("#fc-example-vi").textContent = c.exampleVi || "";
    $("#fc-note").innerHTML = `<strong>Ghi chú:</strong> ${escapeHtml(c.note || "Chưa có ghi chú ngữ pháp cho từ này.")}`;

    const pct = Math.round(((fcIndex + 1) / fcQueue.length) * 100);
    $("#fc-progress-fill").style.width = `${pct}%`;
    $("#fc-counter").textContent = `${fcIndex + 1} / ${fcQueue.length}`;
  }

  function deleteCurrentFlashcard() {
    if (!fcQueue.length) return;
    const card = fcQueue[fcIndex];
    if (!confirm(`Xóa flashcard "${card.hanzi}" (${card.meaningVi})?`)) return;

    state.cards = state.cards.filter((c) => c.id !== card.id);
    fcQueue.splice(fcIndex, 1);
    if (fcIndex >= fcQueue.length) fcIndex = Math.max(0, fcQueue.length - 1);

    saveState();
    populateDeckSelects();
    renderCurrentFlashcard();
    $("#due-badge").textContent = getDueCards().length;
  }

  function populateAnkiDeckSuggestions(folderId) {
    const dl = $("#anki-deck-suggestions");
    if (!dl) return;
    const decksInFolder = state.decks.filter((d) => d.folderId === folderId);
    dl.innerHTML = decksInFolder.map((d) => `<option value="${escapeHtml(d.name)}"></option>`).join("");
  }

  function openAnkiModal(defaultFolderId = null, defaultDeckName = "") {
    const fid = defaultFolderId || currentFolderId || (state.folders.some((f) => f.id === "f_hsk2") ? "f_hsk2" : state.folders[0]?.id || "");
    const fSel = $("#anki-folder-select");
    fSel.innerHTML = state.folders
      .map((f) => `<option value="${escapeHtml(f.id)}">${escapeHtml(f.icon || "📁")} ${escapeHtml(f.name)}</option>`)
      .join("");
    fSel.value = state.folders.some((f) => f.id === fid) ? fid : (state.folders[0]?.id || "");
    populateAnkiDeckSuggestions(fSel.value);

    $("#anki-deck-input").value = defaultDeckName || "";
    $("#anki-hanzi-input").value = "";
    $("#anki-pinyin-input").value = "";
    $("#anki-meaning-input").value = "";
    $("#anki-pos-input").value = "";
    $("#anki-ex-cn-input").value = "";
    $("#anki-ex-py-input").value = "";
    $("#anki-ex-vi-input").value = "";
    $("#anki-note-input").value = "";
    $("#anki-img-file").value = "";
    ankiTempImageData = "";
    $("#anki-img-preview-row").hidden = true;
    $("#anki-modal-status").hidden = true;
    $("#anki-card-modal").hidden = false;
    setTimeout(() => ($("#anki-deck-input").value ? $("#anki-hanzi-input") : $("#anki-deck-input")).focus(), 50);
  }

  function closeAnkiModal() {
    $("#anki-card-modal").hidden = true;
    ankiTempImageData = "";
  }

  function rateCurrentCard(rating) {
    if (!fcQueue.length) return;
    const card = fcQueue[fcIndex];
    const today = TODAY();

    // Simplified SM-2 update
    let { reps = 0, interval = 0, ease = 2.5 } = card;
    if (rating === 1) {
      reps = 0;
      interval = 0;
      ease = Math.max(1.3, ease - 0.2);
    } else if (rating === 2) {
      reps = Math.max(1, reps);
      interval = 1;
      ease = Math.max(1.3, ease - 0.12);
    } else if (rating === 3) {
      reps += 1;
      interval = reps === 1 ? 3 : Math.round(Math.max(3, interval) * ease);
    } else if (rating === 4) {
      reps += 1;
      interval = reps === 1 ? 7 : Math.round(Math.max(5, interval) * ease * 1.25);
      ease += 0.15;
    }

    card.reps = reps;
    card.interval = interval;
    card.ease = Number(ease.toFixed(2));
    card.dueDate = interval === 0 ? today : addDays(today, interval);

    // Sync back to master state
    const idx = state.cards.findIndex((c) => c.id === card.id);
    if (idx >= 0) state.cards[idx] = card;
    saveState();

    // Move queue
    if (rating === 1 && fcQueue.length > 1) {
      // Push card to end of current session
      const [moved] = fcQueue.splice(fcIndex, 1);
      fcQueue.push(moved);
    } else if ($("#fc-only-due").checked && rating >= 2) {
      fcQueue.splice(fcIndex, 1);
    } else {
      fcIndex = (fcIndex + 1) % fcQueue.length;
    }

    renderCurrentFlashcard();
    $("#due-badge").textContent = getDueCards().length;
  }

  // ---------- Import file -> Flashcards ----------
  function showStatus(id, msg, type = "ok") {
    const el = $(id);
    el.hidden = false;
    el.className = "status-banner" + (type === "warn" ? " warn" : type === "error" ? " error" : "");
    el.textContent = msg;
  }

  function resolveFolderIdByName(nameOrId, fallbackId) {
    if (!nameOrId) return fallbackId;
    const raw = String(nameOrId).trim().toLowerCase();
    const byId = state.folders.find((f) => f.id.toLowerCase() === raw);
    if (byId) return byId.id;
    const byExact = state.folders.find((f) => f.name.trim().toLowerCase() === raw);
    if (byExact) return byExact.id;
    const byPartial = state.folders.find(
      (f) => raw.includes(f.name.trim().toLowerCase()) || f.name.trim().toLowerCase().includes(raw)
    );
    return byPartial ? byPartial.id : fallbackId;
  }

  function defaultImportFolderId() {
    return $("#import-folder-select")?.value || currentFolderId || "f_hsk2";
  }

  function parseStructuredText(text) {
    const trimmed = text.trim();
    if (!trimmed) return [];
    const fallbackFolderId = defaultImportFolderId();
    const fallbackDeck = $("#import-deck-name")?.value.trim() || "";

    // Try JSON array first
    if (trimmed.startsWith("[")) {
      try {
        const arr = JSON.parse(trimmed);
        if (Array.isArray(arr)) {
          return arr
            .map((item) => ({
              hanzi: (item.hanzi || item.word || item.cn || "").trim(),
              pinyin: (item.pinyin || "").trim(),
              meaningVi: (item.meaningVi || item.meaning_vi || item.meaning || item.vi || "").trim(),
              pos: (item.pos || item.partOfSpeech || "từ vựng").trim(),
              exampleCn: (item.exampleCn || item.example_cn || "").trim(),
              examplePy: (item.examplePy || item.example_py || "").trim(),
              exampleVi: (item.exampleVi || item.example_vi || "").trim(),
              note: (item.note || item.grammar_note || "").trim(),
              deckName: (item.deckName || item.deck_name || item.lesson || fallbackDeck || "").trim(),
              folderId: resolveFolderIdByName(item.folderId || item.folderName || item.folder || "", fallbackFolderId)
            }))
            .filter((x) => x.hanzi && x.meaningVi);
        }
      } catch {
        // Fallback to line parser
      }
    }

    const lines = trimmed.split(/\r?\n/).map((l) => l.trim()).filter(Boolean);
    const out = [];
    for (const line of lines) {
      // Skip CSV header
      if (/^hanzi[,|\t]/i.test(line)) continue;
      let parts = [];
      if (line.includes("|")) parts = line.split("|");
      else if (line.includes("\t")) parts = line.split("\t");
      else if (line.includes(",")) parts = line.split(",");
      else if (line.includes(" - ")) parts = line.split(" - ");
      else continue;

      parts = parts.map((p) => p.trim().replace(/^"|"$/g, ""));
      if (parts.length < 2) continue;

      if (parts.length === 2) {
        out.push({
          hanzi: parts[0], pinyin: "", meaningVi: parts[1], pos: "từ vựng",
          exampleCn: "", examplePy: "", exampleVi: "", note: "",
          deckName: fallbackDeck, folderId: fallbackFolderId
        });
      } else {
        out.push({
          hanzi: parts[0],
          pinyin: parts[1],
          meaningVi: parts[2],
          pos: "từ vựng",
          exampleCn: parts[3] || "",
          examplePy: parts[4] || "",
          exampleVi: parts[5] || "",
          note: "",
          deckName: parts[6] || fallbackDeck,
          folderId: resolveFolderIdByName(parts[7] || "", fallbackFolderId)
        });
      }
    }
    return out.filter((x) => x.hanzi);
  }

  function updatePreviewRouteSummary() {
    const el = $("#preview-route-summary");
    if (!el) return;
    if (!importedPreview.length) {
      el.textContent = "Có thể chọn folder và tên bộ thẻ riêng cho từng từ.";
      return;
    }
    const counts = new Map();
    const decksByFolder = new Map();
    const fallbackDeck = $("#import-deck-name")?.value.trim() || "Bộ thẻ mới";
    importedPreview.forEach((c) => {
      const fid = c.folderId || defaultImportFolderId();
      const dname = (c.deckName || fallbackDeck).trim();
      counts.set(fid, (counts.get(fid) || 0) + 1);
      if (!decksByFolder.has(fid)) decksByFolder.set(fid, new Set());
      decksByFolder.get(fid).add(dname);
    });
    const parts = [];
    counts.forEach((cnt, fid) => {
      const f = state.folders.find((x) => x.id === fid);
      const dCount = decksByFolder.get(fid).size;
      parts.push(`${f ? f.name : "Folder"} (${dCount} bộ · ${cnt} thẻ)`);
    });
    el.textContent = `Sẽ lưu vào: ${parts.join(" · ")}`;
  }

  function renderImportPreview() {
    const list = $("#import-preview-list");
    $("#preview-count").textContent = importedPreview.length;
    $("#save-imported-btn").disabled = importedPreview.length === 0;
    const bulkBar = $("#preview-bulk-bar");
    if (bulkBar) bulkBar.hidden = importedPreview.length === 0;
    updatePreviewRouteSummary();

    if (!importedPreview.length) {
      list.innerHTML = `<p class="empty-hint">Chưa có dữ liệu xem trước. Hãy tải file PDF/TXT/CSV hoặc bấm <strong>"Nạp thử file mẫu HSK 2"</strong> ở góc phải trên để trải nghiệm ngay!</p>`;
      return;
    }

    const fallbackFolderId = defaultImportFolderId();
    const fallbackDeck = $("#import-deck-name")?.value.trim() || "";

    list.innerHTML = importedPreview
      .map((c, i) => {
        const fid = c.folderId || fallbackFolderId;
        const folderOpts = state.folders
          .map(
            (f) => `<option value="${escapeHtml(f.id)}" ${f.id === fid ? "selected" : ""}>${escapeHtml(f.icon || "📁")} ${escapeHtml(f.name)}</option>`
          )
          .join("");
        return `
        <div class="preview-item">
          <div class="preview-item-top">
            <div style="flex:1;min-width:0;">
              <div>
                <span class="hanzi">${escapeHtml(c.hanzi)}</span>
                <span class="py">${escapeHtml(c.pinyin)}</span>
                ${c.pos ? `<span class="pos-tag">${escapeHtml(c.pos)}</span>` : ""}
              </div>
              <div class="vi">${escapeHtml(c.meaningVi)}</div>
              ${c.exampleCn ? `<div class="ex">${escapeHtml(c.exampleCn)}${c.examplePy ? ` · ${escapeHtml(c.examplePy)}` : ""}${c.exampleVi ? ` — ${escapeHtml(c.exampleVi)}` : ""}</div>` : ""}
              ${c.note ? `<div class="note-line">💡 ${escapeHtml(c.note)}</div>` : ""}
            </div>
            <button class="btn btn-ghost btn-sm danger-text" data-del-preview="${i}" title="Xóa thẻ này">✕</button>
          </div>
          <div class="preview-route-row">
            <select class="select compact-select" data-preview-folder="${i}" aria-label="Chọn folder cho thẻ">${folderOpts}</select>
            <input type="text" class="input" data-preview-deck="${i}" value="${escapeHtml(c.deckName || fallbackDeck)}" placeholder="Tên bộ thẻ (vd: Bài 01)" />
          </div>
        </div>`;
      })
      .join("");

    list.querySelectorAll("[data-del-preview]").forEach((btn) => {
      btn.addEventListener("click", () => {
        importedPreview.splice(Number(btn.dataset.delPreview), 1);
        renderImportPreview();
      });
    });
    list.querySelectorAll("[data-preview-folder]").forEach((sel) => {
      sel.addEventListener("change", () => {
        const idx = Number(sel.dataset.previewFolder);
        importedPreview[idx].folderId = sel.value;
        updatePreviewRouteSummary();
      });
    });
    list.querySelectorAll("[data-preview-deck]").forEach((inp) => {
      inp.addEventListener("input", () => {
        const idx = Number(inp.dataset.previewDeck);
        importedPreview[idx].deckName = inp.value;
        updatePreviewRouteSummary();
      });
    });
  }

  function fileToBase64(file) {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onload = () => {
        const res = String(reader.result || "");
        const comma = res.indexOf(",");
        resolve(comma >= 0 ? res.slice(comma + 1) : res);
      };
      reader.onerror = reject;
      reader.readAsDataURL(file);
    });
  }

  async function extractPdfContent(file) {
    if (!window.pdfjsLib) {
      throw new Error("Chưa tải được thư viện đọc PDF (PDF.js). Hãy kiểm tra kết nối mạng rồi bấm F5.");
    }
    window.pdfjsLib.GlobalWorkerOptions.workerSrc =
      "https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.worker.min.js";

    const arrayBuffer = await file.arrayBuffer();
    const pdf = await window.pdfjsLib.getDocument({ data: arrayBuffer }).promise;
    const totalPages = pdf.numPages;
    const maxTextPages = Math.min(totalPages, 200);
    const chunks = [];

    for (let p = 1; p <= maxTextPages; p++) {
      const page = await pdf.getPage(p);
      const tc = await page.getTextContent();
      const line = tc.items.map((it) => it.str).join(" ").replace(/\s+/g, " ").trim();
      if (line) chunks.push(`[Trang ${p}] ${line}`);
    }

    const fullText = chunks.join("\n");
    if (fullText.length >= 20) {
      return { type: "text", text: fullText, totalPages };
    }

    // Fallback for scanned / image-only PDF: render up to 4 pages as JPEG images
    const maxImgPages = Math.min(totalPages, 4);
    const images = [];
    for (let p = 1; p <= maxImgPages; p++) {
      const page = await pdf.getPage(p);
      const viewport = page.getViewport({ scale: 1.5 });
      const canvas = document.createElement("canvas");
      canvas.width = viewport.width;
      canvas.height = viewport.height;
      const ctx = canvas.getContext("2d");
      await page.render({ canvasContext: ctx, viewport }).promise;
      const dataUrl = canvas.toDataURL("image/jpeg", 0.85);
      images.push(dataUrl.split(",")[1]);
    }
    return { type: "images", images, totalPages };
  }

  function isLikelyVisionModel(provider, model) {
    if (provider === "gemini") return true;
    const m = (model || "").toLowerCase();
    return (
      m.includes("vision") ||
      m.includes("gemma-3") ||
      m.includes("llama-4") ||
      m.includes("llava") ||
      m.includes("qwen2.5-vl") ||
      m.includes("gpt-4o") ||
      m.includes("claude") ||
      m.includes("gemini")
    );
  }

  function splitTextIntoBatches(text, chunkSize = 4500) {
    const clean = String(text || "").trim();
    if (!clean) return [];
    if (clean.length <= chunkSize) return [clean];
    const batches = [];
    let pos = 0;
    while (pos < clean.length) {
      let end = Math.min(pos + chunkSize, clean.length);
      if (end < clean.length) {
        const nl = clean.lastIndexOf("\n", end);
        if (nl > pos + chunkSize * 0.5) end = nl;
        else {
          const sp = clean.lastIndexOf(" ", end);
          if (sp > pos + chunkSize * 0.5) end = sp;
        }
      }
      const slice = clean.slice(pos, end).trim();
      if (slice) batches.push(slice);
      pos = end;
    }
    return batches;
  }

  function buildExtractPrompt({ defaultDeck, defaultFolderName, folderNames, autoSplit, batchLimit }) {
    const splitRule = autoSplit
      ? `- Nếu tài liệu có nhiều bài học hoặc chủ đề, đặt "deckName" theo từng bài (ví dụ: "Bài 01 — Chào hỏi", "Bài 02 — Mua sắm"). Nếu chỉ có 1 bài, đặt "${defaultDeck}".\n`
      : `- Đặt "deckName" là "${defaultDeck}".\n`;

    return (
      `Bạn là biên tập viên sổ tay từ vựng tiếng Trung (HSK 1–4) chuyên nghiệp cho người Việt.\n` +
      `Hãy trích xuất tối đa ${batchLimit} từ vựng quan trọng nhất từ đoạn tài liệu này (KHÔNG bỏ sót từ khóa chính) và CHỈ trả về MẢNG JSON hợp lệ (không thêm markdown hay giải thích ngoài JSON).\n` +
      `Quy tắc chuẩn hóa:\n` +
      `- "hanzi": chữ Hán giản thể.\n` +
      `- "pinyin": có đầy đủ dấu thanh chuẩn (ví dụ: zhǔnbèi, không dùng số).\n` +
      `- "meaningVi": nghĩa tiếng Việt ngắn gọn, tự nhiên.\n` +
      `- "pos": viết tắt chuẩn tiếng Việt (dt., dt. riêng, đgt., đtnn., tt., đt., phó., trợ., giới., liên., lượng., sl., số., cụm từ).\n` +
      `- "exampleCn": 1 câu ví dụ thực tế ngắn gọn bằng tiếng Trung.\n` +
      `- "examplePy": Pinyin của câu ví dụ.\n` +
      `- "exampleVi": nghĩa tiếng Việt của câu ví dụ.\n` +
      `- "note": 1 ghi chú ngắn về cách dùng/ngữ pháp/lượng từ bằng tiếng Việt (hoặc "" nếu không cần).\n` +
      splitRule +
      `- "folderName": chọn 1 tên phù hợp nhất trong danh sách thư mục hiện có [${folderNames}]. Nếu không chắc, dùng "${defaultFolderName}".\n` +
      `Mẫu JSON: [{"hanzi":"准备","pinyin":"zhǔnbèi","meaningVi":"chuẩn bị","pos":"đgt.","exampleCn":"我准备去中国旅游。","examplePy":"Wǒ zhǔnbèi qù Zhōngguó lǚyóu.","exampleVi":"Tôi chuẩn bị đi du lịch Trung Quốc.","note":"Thường đứng trước động từ khác.","deckName":"${defaultDeck}","folderName":"${defaultFolderName}"}]`
    );
  }

  async function extractWithAI(parts, label) {
    const pName = activeProviderLabel();
    const autoSplit = Boolean($("#import-auto-split")?.checked);
    const maxTotal = Math.min(1000, Math.max(10, Number($("#import-max-words")?.value || 1000)));
    const folderNames = state.folders.map((f) => f.name).join(", ");
    const defaultFolderName =
      state.folders.find((f) => f.id === defaultImportFolderId())?.name || "HSK 2";
    const defaultDeck = $("#import-deck-name")?.value.trim() || label.replace(/\.[^.]+$/, "");

    const stopBtn = $("#stop-extract-btn");
    const parseBtn = $("#parse-btn");
    cancelExtractRequested = false;
    if (stopBtn) stopBtn.hidden = false;
    if (parseBtn) parseBtn.disabled = true;

    const isTextOnly = parts.every((p) => !p.inline_data);
    const textBatches = isTextOnly
      ? splitTextIntoBatches(parts.map((p) => p.text || "").join("\n"), 4500)
      : [];

    const collected = [];
    const seenKeys = new Set();
    let lastError = null;

    const appendUnique = (cards) => {
      let added = 0;
      for (const c of cards) {
        if (collected.length >= maxTotal) break;
        const key = `${c.hanzi.trim()}::${c.meaningVi.trim().toLowerCase()}`;
        if (seenKeys.has(key)) continue;
        seenKeys.add(key);
        collected.push(c);
        added += 1;
      }
      return added;
    };

    try {
      if (!isTextOnly) {
        // Vision / native PDF single call
        const batchLimit = Math.min(maxTotal, 60);
        showStatus("#import-status", `Đang gửi "${label}" tới ${pName} để trích xuất tối đa ${batchLimit} flashcard...`, "ok");
        const prompt = buildExtractPrompt({ defaultDeck, defaultFolderName, folderNames, autoSplit, batchLimit });
        const raw = await callAI({ parts: [...parts, { text: prompt }], jsonMode: true });
        const arr = extractJsonArray(raw);
        appendUnique(parseStructuredText(JSON.stringify(arr)));
      } else {
        // Chunked batch extraction up to 1,000 cards
        const totalBatches = textBatches.length;
        for (let i = 0; i < totalBatches; i++) {
          if (cancelExtractRequested || collected.length >= maxTotal) break;
          const remaining = maxTotal - collected.length;
          const batchLimit = Math.min(50, remaining);

          showStatus(
            "#import-status",
            `⏳ Đang xử lý phần ${i + 1}/${totalBatches} bằng ${pName}… đã tách ${collected.length} / tối đa ${maxTotal} thẻ.`,
            "ok"
          );

          const prompt = buildExtractPrompt({ defaultDeck, defaultFolderName, folderNames, autoSplit, batchLimit });
          try {
            const raw = await callAI({
              parts: [{ text: `Đoạn ${i + 1}/${totalBatches} từ "${label}":\n${textBatches[i]}` }, { text: prompt }],
              jsonMode: true
            });
            const arr = extractJsonArray(raw);
            appendUnique(parseStructuredText(JSON.stringify(arr)));
            // Live update preview as each batch finishes!
            importedPreview = collected.slice();
            renderImportPreview();
          } catch (err) {
            lastError = err;
            if (collected.length > 0) break;
            throw err;
          }

          if (i < totalBatches - 1 && !cancelExtractRequested && collected.length < maxTotal) {
            await new Promise((r) => setTimeout(r, 600));
          }
        }
      }

      if (!collected.length) throw new Error("AI không tách được từ vựng nào từ tài liệu này.");
      importedPreview = collected;
      renderImportPreview();

      const uniqueDecks = new Set(collected.map((c) => c.deckName || defaultDeck));
      if (lastError) {
        showStatus(
          "#import-status",
          `⚠ Đã giữ lại ${collected.length} thẻ (${uniqueDecks.size} bộ) trước khi gặp giới hạn/lỗi ở đoạn sau: ${lastError.message}. Bạn vẫn có thể bấm "Lưu vào các folder" ngay!`,
          "warn"
        );
      } else if (cancelExtractRequested) {
        showStatus(
          "#import-status",
          `⏹ Đã dừng theo yêu cầu. Giữ lại ${collected.length} thẻ (${uniqueDecks.size} bộ) — sẵn sàng lưu vào các folder!`,
          "warn"
        );
      } else {
        showStatus(
          "#import-status",
          `✓ ${pName} đã tách đẹp ${collected.length} flashcard vào ${uniqueDecks.size} bộ thẻ! Hãy kiểm tra/chỉnh folder rồi bấm "Lưu vào các folder".`,
          "ok"
        );
      }
    } finally {
      if (stopBtn) stopBtn.hidden = true;
      if (parseBtn) parseBtn.disabled = false;
      cancelExtractRequested = false;
    }
  }

  async function handleFileUpload(file) {
    if (!file) return;
    lastUploadedFile = file;
    const ext = (file.name.split(".").pop() || "").toLowerCase();
    const defaultName = file.name.replace(/\.[^.]+$/, "");
    if (!$("#import-deck-name").value.trim()) {
      $("#import-deck-name").value = defaultName;
    }

    if (["txt", "csv", "json"].includes(ext)) {
      const text = await file.text();
      $("#paste-input").value = text;
      const cards = parseStructuredText(text);
      if (cards.length) {
        importedPreview = cards;
        renderImportPreview();
        showStatus("#import-status", `Đã tách ${cards.length} thẻ từ file "${file.name}" (offline).`, "ok");
      } else if (isAIConfigured()) {
        try {
          await extractWithAI([{ text: `Nội dung file:\n${text.slice(0, 120000)}` }], file.name);
        } catch (err) {
          showStatus("#import-status", err.message, "error");
        }
      } else {
        showStatus(
          "#import-status",
          `File "${file.name}" không theo định dạng cột "hán tự | pinyin | nghĩa". Hãy chỉnh theo mẫu hoặc kết nối AI trong mục Cài đặt.`,
          "warn"
        );
      }
      return;
    }

    if (ext === "pdf") {
      const provider = state.settings.provider || "openrouter";
      const model = state.settings.model || "";

      // Gemini handles native PDF bytes directly (best for scanned PDFs too)
      if (provider === "gemini" && isAIConfigured()) {
        try {
          const b64 = await fileToBase64(file);
          await extractWithAI([{ inline_data: { mime_type: "application/pdf", data: b64 } }], file.name);
        } catch (err) {
          showStatus("#import-status", err.message, "error");
        }
        return;
      }

      // Extract text client-side via PDF.js (works with Groq, OpenRouter, Ollama & offline!)
      showStatus("#import-status", `Đang đọc file PDF "${file.name}" ngay trên trình duyệt...`, "ok");
      try {
        const result = await extractPdfContent(file);

        if (result.type === "text") {
          $("#paste-input").value = result.text;
          const offlineCards = parseStructuredText(result.text);
          if (offlineCards.length >= 3 && !isAIConfigured()) {
            importedPreview = offlineCards;
            renderImportPreview();
            showStatus("#import-status", `Đã tách ${offlineCards.length} thẻ từ PDF "${file.name}" (${result.totalPages} trang, offline).`, "ok");
          } else if (isAIConfigured()) {
            await extractWithAI(
              [{ text: `Nội dung trích xuất từ PDF "${file.name}" (${result.totalPages} trang):\n${result.text.slice(0, 120000)}` }],
              file.name
            );
          } else {
            showStatus(
              "#import-status",
              `Đã trích xuất chữ từ ${result.totalPages} trang PDF vào ô văn bản! Hãy kết nối Groq/OpenRouter/Ollama trong Cài đặt rồi bấm "Phân tích & Tạo thẻ" để AI tách flashcard.`,
              "warn"
            );
          }
          return;
        }

        // Scanned / image-only PDF
        if (!isAIConfigured()) {
          showStatus(
            "#import-status",
            `PDF "${file.name}" là dạng ảnh/scan (không có chữ copy được). Hãy kết nối AI hỗ trợ vision trong Cài đặt hoặc gửi file vào khung chat để tôi nhập giúp!`,
            "warn"
          );
          return;
        }
        if (!isLikelyVisionModel(provider, model)) {
          showStatus(
            "#import-status",
            `PDF "${file.name}" không có chữ copy được (dạng ảnh scan), còn model "${model}" trên ${activeProviderLabel()} chỉ đọc chữ. Hãy đổi sang model có vision (vd: Groq: meta-llama/llama-4-scout-17b-16e-instruct hoặc OpenRouter: google/gemma-3-27b-it:free) rồi bấm "Phân tích & Tạo thẻ" lại!`,
            "warn"
          );
          return;
        }
        const imgParts = result.images.map((data) => ({
          inline_data: { mime_type: "image/jpeg", data }
        }));
        await extractWithAI(imgParts, `${file.name} (${imgParts.length} trang đầu)`);
      } catch (err) {
        showStatus("#import-status", err.message, "error");
      }
      return;
    }

    if (["png", "jpg", "jpeg", "webp"].includes(ext)) {
      if (!isAIConfigured()) {
        showStatus(
          "#import-status",
          `Để AI đọc ảnh "${file.name}", hãy kết nối AI trong mục Cài đặt.`,
          "warn"
        );
        return;
      }
      const provider = state.settings.provider || "openrouter";
      const model = state.settings.model || "";
      if (!isLikelyVisionModel(provider, model)) {
        showStatus(
          "#import-status",
          `Model "${model}" trên ${activeProviderLabel()} không hỗ trợ đọc ảnh. Hãy đổi sang model có vision (vd: Groq: meta-llama/llama-4-scout-17b-16e-instruct hoặc OpenRouter: google/gemma-3-27b-it:free).`,
          "warn"
        );
        return;
      }
      try {
        const b64 = await fileToBase64(file);
        const mimeType = file.type || `image/${ext === "jpg" ? "jpeg" : ext}`;
        await extractWithAI([{ inline_data: { mime_type: mimeType, data: b64 } }], file.name);
      } catch (err) {
        showStatus("#import-status", err.message, "error");
      }
      return;
    }

    showStatus("#import-status", "Định dạng file chưa được hỗ trợ.", "error");
  }

  function saveImportedDeck() {
    if (!importedPreview.length) return;
    const fallbackFolderId = defaultImportFolderId();
    const fallbackDeckName = $("#import-deck-name").value.trim() || `Bộ thẻ mới (${new Date().toLocaleDateString("vi-VN")})`;
    const today = TODAY();

    // Group cards by (folderId, deckName)
    const groups = new Map();
    importedPreview.forEach((c) => {
      const fid = c.folderId && state.folders.some((f) => f.id === c.folderId) ? c.folderId : fallbackFolderId;
      const dname = (c.deckName || fallbackDeckName).trim() || fallbackDeckName;
      const key = `${fid}::${dname.toLowerCase()}`;
      if (!groups.has(key)) groups.set(key, { folderId: fid, deckName: dname, cards: [] });
      groups.get(key).cards.push(c);
    });

    let totalSaved = 0;
    const summaryParts = [];
    let deckCounter = 0;

    groups.forEach(({ folderId, deckName, cards }) => {
      // Reuse existing deck with same name inside same folder, else create new
      let deck = state.decks.find(
        (d) => d.folderId === folderId && d.name.trim().toLowerCase() === deckName.toLowerCase()
      );
      if (!deck) {
        deckCounter += 1;
        deck = {
          id: `deck_${Date.now()}_${deckCounter}`,
          folderId,
          name: deckName,
          description: `Nhập từ file · ${cards.length} từ vựng.`
        };
        state.decks.unshift(deck);
      }

      cards.forEach((c, i) => {
        state.cards.push({
          id: `${deck.id}_c${Date.now()}_${i}`,
          deckId: deck.id,
          hanzi: c.hanzi,
          pinyin: c.pinyin,
          meaningVi: c.meaningVi,
          pos: c.pos || "từ vựng",
          exampleCn: c.exampleCn || "",
          examplePy: c.examplePy || "",
          exampleVi: c.exampleVi || "",
          note: c.note || "",
          image: c.image || "",
          reps: 0,
          interval: 0,
          ease: 2.5,
          dueDate: today
        });
        totalSaved += 1;
      });

      const folder = state.folders.find((f) => f.id === folderId);
      summaryParts.push(`${folder ? folder.name : "Folder"} → "${deckName}" (${cards.length} thẻ)`);
    });

    saveState();
    populateDeckSelects();
    renderDashboard();

    importedPreview = [];
    lastUploadedFile = null;
    renderImportPreview();
    $("#paste-input").value = "";
    $("#import-deck-name").value = "";
    showStatus("#import-status", `✓ Đã lưu ${totalSaved} thẻ: ${summaryParts.join(" · ")}`, "ok");
  }

  // ---------- Quiz Generator ----------
  const MODE_LABELS = {
    hsk_full: "Chuẩn HSK (Nghe + Đọc)",
    listening_only: "Chỉ Bài nghe",
    reading_only: "Chỉ Bài đọc",
    mixed: "Trộn nhiều dạng",
    hanzi_to_meaning: "Hán tự → Nghĩa",
    hanzi_to_pinyin: "Hán tự → Pinyin",
    meaning_to_hanzi: "Nghĩa → Hán tự",
    cloze: "Điền từ vào câu"
  };

  function buildSingleQuizQuestion(card, qMode, distractorPool) {
    const others = shuffle(distractorPool.filter((x) => x.id !== card.id)).slice(0, 3);
    if (qMode === "listen_word") {
      const opts = shuffle([card, ...others]);
      return {
        section: "listening",
        typeLabel: "Nghe từ vựng và chọn nghĩa tiếng Việt đúng",
        prompt: "🎧 Bấm nghe để trả lời",
        sub: "Chữ Hán sẽ hiện sau khi bạn chọn đáp án",
        speak: card.hanzi,
        image: "",
        options: opts.map((o) => o.meaningVi),
        answerIndex: opts.findIndex((o) => o.id === card.id),
        explanation: `${card.hanzi} (${card.pinyin}) nghĩa là "${card.meaningVi}". ${card.exampleCn ? `Ví dụ: ${card.exampleCn} (${card.examplePy || ""}) — ${card.exampleVi || ""}` : ""}`
      };
    }
    if (qMode === "listen_sentence") {
      const sentence = card.exampleCn || card.hanzi;
      const opts = shuffle([card, ...others]);
      return {
        section: "listening",
        typeLabel: "Nghe câu tiếng Trung và chọn từ khóa xuất hiện trong câu",
        prompt: "🎧 Nghe câu ví dụ",
        sub: "Có thể bấm 'Nghe chậm' nếu cần",
        speak: sentence,
        image: "",
        options: opts.map((o) => `${o.meaningVi} (${o.pinyin})`),
        answerIndex: opts.findIndex((o) => o.id === card.id),
        explanation: `Câu vừa nghe: ${sentence} (${card.examplePy || ""}). Từ khóa: ${card.hanzi} (${card.pinyin}) = "${card.meaningVi}".`
      };
    }
    if (qMode === "hanzi_to_meaning") {
      const opts = shuffle([card, ...others]);
      return {
        section: "reading",
        typeLabel: "Đọc và chọn nghĩa tiếng Việt đúng",
        prompt: card.hanzi,
        sub: card.pinyin,
        speak: card.hanzi,
        image: card.image || "",
        options: opts.map((o) => o.meaningVi),
        answerIndex: opts.findIndex((o) => o.id === card.id),
        explanation: `${card.hanzi} (${card.pinyin}) nghĩa là "${card.meaningVi}". ${card.exampleCn ? `Ví dụ: ${card.exampleCn} (${card.examplePy || ""}) ${card.exampleVi ? `— ${card.exampleVi}` : ""}` : ""}`
      };
    }
    if (qMode === "hanzi_to_pinyin") {
      const opts = shuffle([card, ...others]);
      return {
        section: "reading",
        typeLabel: "Đọc và chọn phiên âm Pinyin La tinh đúng",
        prompt: card.hanzi,
        sub: card.meaningVi,
        speak: card.hanzi,
        image: card.image || "",
        options: opts.map((o) => o.pinyin || o.hanzi),
        answerIndex: opts.findIndex((o) => o.id === card.id),
        explanation: `${card.hanzi} đọc là ${card.pinyin}, nghĩa là "${card.meaningVi}".`
      };
    }
    if (qMode === "meaning_to_hanzi") {
      const opts = shuffle([card, ...others]);
      return {
        section: "reading",
        typeLabel: "Chọn chữ Hán đúng cho nghĩa tiếng Việt",
        prompt: card.meaningVi,
        sub: card.pos || "",
        speak: card.hanzi,
        image: "",
        options: opts.map((o) => o.hanzi),
        answerIndex: opts.findIndex((o) => o.id === card.id),
        explanation: `"${card.meaningVi}" trong tiếng Trung là ${card.hanzi} (${card.pinyin}).`
      };
    }
    // cloze
    const blanked = (card.exampleCn || "").includes(card.hanzi)
      ? card.exampleCn.replace(card.hanzi, "______")
      : `请选出 "${card.meaningVi}" 的汉字`;
    const opts = shuffle([card, ...others]);
    return {
      section: "reading",
      typeLabel: "Đọc câu và chọn từ thích hợp điền vào chỗ trống",
      prompt: blanked,
      sub: card.exampleVi || "",
      speak: card.exampleCn || card.hanzi,
      image: "",
      options: opts.map((o) => `${o.hanzi} (${o.pinyin})`),
      answerIndex: opts.findIndex((o) => o.id === card.id),
      explanation: `Câu đúng: ${card.exampleCn || card.hanzi} (${card.examplePy || ""}) — "${card.exampleVi || card.meaningVi}".`
    };
  }

  function makeOfflineQuiz(deckId, count, mode) {
    let pool = deckId === "all" ? state.cards.slice() : state.cards.filter((c) => c.deckId === deckId);
    if (pool.length < 4) pool = state.cards.slice();
    const distractorPool = state.cards.length >= 4 ? state.cards : pool;

    // Helper to pick N cards (cycling shuffled copies if selected deck is smaller than N)
    const pickCards = (n) => {
      const picked = [];
      while (picked.length < n) {
        picked.push(...shuffle(pool));
      }
      return picked.slice(0, n);
    };

    if (mode === "hsk_full") {
      const listenCount = Math.floor(count / 2); // 30 for 60
      const readCount = count - listenCount;     // 30 for 60
      const chosen = pickCards(count);
      const listenCards = chosen.slice(0, listenCount);
      const readCards = chosen.slice(listenCount);

      const listenQs = listenCards.map((c, i) =>
        buildSingleQuizQuestion(c, i % 2 === 0 ? "listen_word" : "listen_sentence", distractorPool)
      );
      const readModes = ["hanzi_to_meaning", "cloze", "hanzi_to_pinyin"];
      const readQs = readCards.map((c, i) => {
        let rm = readModes[i % readModes.length];
        if (rm === "cloze" && !(c.exampleCn && c.exampleCn.includes(c.hanzi))) rm = "meaning_to_hanzi";
        return buildSingleQuizQuestion(c, rm, distractorPool);
      });
      return [...listenQs, ...readQs];
    }

    if (mode === "listening_only") {
      return pickCards(count).map((c, i) =>
        buildSingleQuizQuestion(c, i % 2 === 0 ? "listen_word" : "listen_sentence", distractorPool)
      );
    }

    if (mode === "reading_only") {
      const readModes = ["hanzi_to_meaning", "cloze", "hanzi_to_pinyin", "meaning_to_hanzi"];
      return pickCards(count).map((c, i) => {
        let rm = readModes[i % readModes.length];
        if (rm === "cloze" && !(c.exampleCn && c.exampleCn.includes(c.hanzi))) rm = "hanzi_to_meaning";
        return buildSingleQuizQuestion(c, rm, distractorPool);
      });
    }

    return pickCards(count).map((c) => {
      let qm = mode;
      if (qm === "cloze" && !(c.exampleCn && c.exampleCn.includes(c.hanzi))) qm = "hanzi_to_meaning";
      return buildSingleQuizQuestion(c, qm, distractorPool);
    });
  }

  async function makeAIQuiz(deckId, count, mode, onProgress = null) {
    let pool = deckId === "all" ? state.cards.slice() : state.cards.filter((c) => c.deckId === deckId);
    if (pool.length < 4) pool = state.cards.slice();

    // Build section plan (10 questions per batch so free-tier APIs never truncate JSON)
    const BATCH_SIZE = 10;
    const plan = [];
    if (mode === "hsk_full") {
      const listenTotal = Math.floor(count / 2);
      const readTotal = count - listenTotal;
      for (let rem = listenTotal; rem > 0; rem -= BATCH_SIZE) {
        plan.push({ section: "listening", size: Math.min(BATCH_SIZE, rem) });
      }
      for (let rem = readTotal; rem > 0; rem -= BATCH_SIZE) {
        plan.push({ section: "reading", size: Math.min(BATCH_SIZE, rem) });
      }
    } else if (mode === "listening_only") {
      for (let rem = count; rem > 0; rem -= BATCH_SIZE) {
        plan.push({ section: "listening", size: Math.min(BATCH_SIZE, rem) });
      }
    } else {
      for (let rem = count; rem > 0; rem -= BATCH_SIZE) {
        plan.push({ section: "reading", size: Math.min(BATCH_SIZE, rem) });
      }
    }

    const collected = [];
    let lastError = null;
    const totalBatches = plan.length;

    for (let i = 0; i < totalBatches; i++) {
      if (cancelAiQuizRequested) break;
      const step = plan[i];
      const isListen = step.section === "listening";
      const vocabSample = shuffle(pool)
        .slice(0, 18)
        .map((c) => `${c.hanzi} (${c.pinyin}: ${c.meaningVi})`)
        .join("; ");

      if (onProgress) {
        onProgress({
          batchIdx: i + 1,
          totalBatches,
          section: step.section,
          done: collected.length,
          total: count
        });
      }

      const prompt = isListen
        ? `Hãy tạo đúng ${step.size} câu trắc nghiệm PHẦN NGHE tiếng Trung (HSK 1–2) dựa trên từ vựng: ${vocabSample}.\n` +
          `Yêu cầu: "speak" chứa câu/từ tiếng Trung để đọc thành tiếng; "prompt" ghi "🎧 Nghe và chọn đáp án đúng" (KHÔNG để lộ chữ Hán trong prompt/sub); "options" gồm 4 lựa chọn tiếng Việt (hoặc Pinyin); "explanation" giải thích đầy đủ Hán tự + Pinyin La tinh + nghĩa tiếng Việt.\n` +
          `CHỈ trả về MẢNG JSON hợp lệ:\n` +
          `[{ "section": "listening", "typeLabel": "Nghe và chọn đáp án đúng", "prompt": "🎧 Nghe và chọn đáp án đúng", "sub": "", "speak": "...", "options": ["A", "B", "C", "D"], "answerIndex": 0, "explanation": "..." }]`
        : `Hãy tạo đúng ${step.size} câu trắc nghiệm PHẦN ĐỌC tiếng Trung (HSK 1–2) dựa trên từ vựng: ${vocabSample}.\n` +
          `Trộn các dạng: điền từ vào câu, chọn nghĩa đúng, chọn Pinyin La tinh đúng. Mọi giải thích đều phải kèm Hán tự + Pinyin La tinh + nghĩa tiếng Việt.\n` +
          `CHỈ trả về MẢNG JSON hợp lệ:\n` +
          `[{ "section": "reading", "typeLabel": "...", "prompt": "...", "sub": "", "speak": "...", "options": ["A", "B", "C", "D"], "answerIndex": 0, "explanation": "..." }]`;

      try {
        const raw = await callAI({ textPrompt: prompt, jsonMode: true });
        const arr = extractJsonArray(raw);
        for (const item of arr) {
          if (collected.length >= count) break;
          if (!item || !Array.isArray(item.options) || item.options.length < 2) continue;
          collected.push({
            ...item,
            section: item.section || step.section,
            answerIndex: Number.isInteger(item.answerIndex) ? item.answerIndex : 0
          });
        }
        if (onProgress) {
          onProgress({
            batchIdx: i + 1,
            totalBatches,
            section: step.section,
            done: collected.length,
            total: count
          });
        }
      } catch (err) {
        lastError = err;
        if (collected.length > 0) break;
        throw err;
      }

      if (i < totalBatches - 1 && !cancelAiQuizRequested) {
        await new Promise((r) => setTimeout(r, 400));
      }
    }

    if (!collected.length) throw new Error("AI không sinh được câu hỏi hợp lệ.");
    return { questions: collected, lastError, cancelled: cancelAiQuizRequested };
  }

  // ---------- BIGBANG Random Exam Intro Playlist (Audio-only, no MV box) ----------
  const BIGBANG_INTRO_TRACKS = [
    { title: "BANG BANG BANG (뱅뱅뱅)", ytId: "2ips2mM7Zqw", local: "music/01_bang_bang_bang.mp3" },
    { title: "LOSER", ytId: "1CtEXLzZbmo", local: "music/02_loser.mp3" },
    { title: "MONSTER", ytId: "btDd9rOlc2k", local: "music/03_monster.mp3" },
    { title: "FANTASTIC BABY", ytId: "AAbokV76tkU", local: "music/04_fantastic_baby.mp3" },
    { title: "HARU HARU (하루하루)", ytId: "MzCbEdtNbJ0", local: "music/05_haru_haru.mp3" },
    { title: "BAE BAE", ytId: "TKD03uPVD-Q", local: "music/06_bae_bae.mp3" },
    { title: "FXXK IT (에라 모르겠다)", ytId: "iIPH8LFYFRk", local: "music/07_fxxk_it.mp3" },
    { title: "LAST DANCE", ytId: "--zku6TB5NY", local: "music/08_last_dance.mp3" },
    { title: "IF YOU", ytId: "v2E_v7V1V_I", local: "music/09_if_you.mp3" },
    { title: "LIES (거짓말)", ytId: "2Cv3phvP8Ro", local: "music/10_lies.mp3" }
  ];
  let userBgmTracks = []; // Tracks picked directly from user's computer ({ title, url })
  let lastBigbangIdx = -1;

  function playRandomBigbangIntro() {
    const activePool = userBgmTracks.length ? userBgmTracks : BIGBANG_INTRO_TRACKS;
    let idx = Math.floor(Math.random() * activePool.length);
    if (activePool.length > 1 && idx === lastBigbangIdx) {
      idx = (idx + 1) % activePool.length;
    }
    lastBigbangIdx = idx;
    const track = activePool[idx];
    const titleEl = $("#s4-bgm-title");
    const linkEl = $("#s4-bgm-yt-link");
    const audioEl = $("#s4-bgm-audio");
    const hintEl = $("#s4-bgm-hint");

    if (titleEl) titleEl.textContent = userBgmTracks.length ? track.title : `BIGBANG — ${track.title}`;
    if (linkEl) {
      if (track.ytId) {
        linkEl.href = `https://www.youtube.com/watch?v=${track.ytId}`;
        linkEl.hidden = false;
      } else {
        linkEl.hidden = true;
      }
    }
    if (audioEl) {
      const src = track.url || track.local;
      audioEl.src = src;
      audioEl.volume = Math.min(1, Math.max(0.1, s4AudioVolume));
      audioEl.hidden = false;
      audioEl.onerror = () => {
        audioEl.hidden = true;
        if (hintEl) {
          hintEl.hidden = false;
          hintEl.innerHTML = `Chưa thấy file <code>${escapeHtml(track.local || "")}</code> trên máy. Bấm <strong>📁 Chọn nhạc MP3</strong> để nạp nhạc nền của bạn (phát trực tiếp, không hiện MV)!`;
        }
      };
      audioEl.oncanplay = () => {
        if (hintEl) hintEl.hidden = true;
        audioEl.hidden = false;
      };
      audioEl.onplay = () => {
        const tb = $("#s4-audio-test-btn");
        if (tb) tb.textContent = "⏸";
      };
      audioEl.onpause = () => {
        const tb = $("#s4-audio-test-btn");
        if (tb) tb.textContent = "▶";
      };
      audioEl.play().catch(() => {
        const tb = $("#s4-audio-test-btn");
        if (tb) tb.textContent = "▶";
      });
    }
  }

  function stopBigbangIntro() {
    const audioEl = $("#s4-bgm-audio");
    if (audioEl) {
      audioEl.pause();
      audioEl.currentTime = 0;
    }
  }

  // ---------- STUDY4-style Exam Runner State ----------
  let s4PendingQuiz = null; // { questions, sourceLabel, modeLabel, timeLimitMin }
  let s4TimerId = null;
  let s4SecondsLeft = 0;
  let s4ShowPinyin = true;
  let s4AudioAnimId = null;
  let s4AudioVolume = 1;
  let s4SetupMode = "practice";

  function stopS4Timer() {
    if (s4TimerId) {
      clearInterval(s4TimerId);
      s4TimerId = null;
    }
    if (s4AudioAnimId) {
      clearInterval(s4AudioAnimId);
      s4AudioAnimId = null;
    }
  }

  function formatMmSs(totalSec) {
    const s = Math.max(0, Math.floor(totalSec));
    const mm = String(Math.floor(s / 60)).padStart(2, "0");
    const ss = String(s % 60).padStart(2, "0");
    return `${mm}:${ss}`;
  }

  function speakS4(text, rate = null) {
    if (!text || !("speechSynthesis" in window)) return;
    window.speechSynthesis.cancel();
    const u = new SpeechSynthesisUtterance(text);
    u.lang = "zh-CN";
    u.rate = rate || Number($("#s4-speed-select")?.value || state.settings.ttsRate || 0.95);
    u.volume = s4AudioVolume;
    const seekFill = $("#s4-seek-fill");
    const timeEl = $("#s4-audio-time");
    const playBtn = $("#s4-play-btn");
    if (playBtn) playBtn.textContent = "⏸";
    if (s4AudioAnimId) clearInterval(s4AudioAnimId);
    const estMs = Math.max(1800, text.length * 420);
    const start = Date.now();
    s4AudioAnimId = setInterval(() => {
      const elapsed = Date.now() - start;
      const pct = Math.min(100, (elapsed / estMs) * 100);
      if (seekFill) seekFill.style.width = `${pct}%`;
      if (timeEl) timeEl.textContent = `0:${String(Math.floor(elapsed / 1000)).padStart(2, "0")}`;
      if (pct >= 100) {
        clearInterval(s4AudioAnimId);
        s4AudioAnimId = null;
      }
    }, 100);
    u.onend = () => {
      if (playBtn) playBtn.textContent = "▶";
      if (seekFill) seekFill.style.width = "100%";
      if (s4AudioAnimId) {
        clearInterval(s4AudioAnimId);
        s4AudioAnimId = null;
      }
    };
    window.speechSynthesis.speak(u);
  }

  function syncS4SetupCounts() {
    const total = Number($("#quiz-count-select")?.value || 60);
    const listen = Math.floor(total / 2);
    const read = total - listen;
    const lEl = $("#s4-listen-count");
    const rEl = $("#s4-read-count");
    if (lEl) lEl.textContent = listen;
    if (rEl) rEl.textContent = read;
  }

  function openS4AudioCheck(questions, sourceLabel, modeLabel) {
    const timeLimitMin = Number($("#quiz-time-select")?.value || 0);
    s4PendingQuiz = { questions, sourceLabel, modeLabel, timeLimitMin };
    const hasListen = questions.some((q) => q.section === "listening");
    if (!hasListen) {
      launchS4Exam();
      return;
    }
    $("#quiz-config").hidden = true;
    const libPanel = $("#exam-library-panel");
    if (libPanel) libPanel.hidden = true;
    $("#quiz-result").hidden = true;
    $("#s4-audio-check").hidden = false;
    playRandomBigbangIntro();
  }

  function launchS4Exam() {
    stopBigbangIntro();
    if (!s4PendingQuiz) return;
    const { questions, sourceLabel, modeLabel, timeLimitMin } = s4PendingQuiz;
    s4PendingQuiz = null;

    activeQuiz = {
      questions,
      index: 0,
      score: 0,
      userAnswers: new Array(questions.length).fill(null),
      flagged: new Array(questions.length).fill(false),
      answers: [],
      sourceLabel,
      modeLabel
    };

    $("#s4-audio-check").hidden = true;
    $("#quiz-config").hidden = true;
    const libPanel = $("#exam-library-panel");
    if (libPanel) libPanel.hidden = true;
    $("#quiz-result").hidden = true;
    $("#quiz-active").hidden = true;

    const overlay = $("#s4-exam-overlay");
    overlay.hidden = false;
    overlay.classList.toggle("hide-pinyin", !s4ShowPinyin);
    $("#s4-exam-title").textContent = `${sourceLabel} · ${modeLabel}`;

    stopS4Timer();
    const timerEl = $("#s4-timer");
    if (timeLimitMin > 0) {
      s4SecondsLeft = timeLimitMin * 60;
      timerEl.textContent = formatMmSs(s4SecondsLeft);
      s4TimerId = setInterval(() => {
        s4SecondsLeft -= 1;
        timerEl.textContent = formatMmSs(s4SecondsLeft);
        if (s4SecondsLeft <= 0) {
          stopS4Timer();
          submitS4Exam();
        }
      }, 1000);
    } else {
      timerEl.textContent = "∞";
    }

    renderS4Sidebar();
    renderS4Question();
  }

  function renderS4Sidebar() {
    const sb = $("#s4-sidebar");
    if (!sb || !activeQuiz) return;
    const listenIdxs = [];
    const readIdxs = [];
    activeQuiz.questions.forEach((q, i) => {
      if (q.section === "listening") listenIdxs.push(i);
      else readIdxs.push(i);
    });

    const renderGroup = (title, idxs) => {
      if (!idxs.length) return "";
      const rows = idxs
        .map((i) => {
          const isActive = i === activeQuiz.index;
          const isAns = activeQuiz.userAnswers[i] !== null;
          const isFlag = activeQuiz.flagged[i];
          return `
            <div class="s4-sb-q-item ${isActive ? "active" : ""}" data-s4-goto="${i}">
              <span class="s4-sb-dot ${isAns ? "answered" : ""}"></span>
              <span>${i + 1}</span>
              <button type="button" class="s4-sb-star ${isFlag ? "flagged" : ""}" data-s4-flag="${i}" title="Đánh dấu câu">${isFlag ? "★" : "☆"}</button>
            </div>`;
        })
        .join("");
      return `<div class="s4-sb-sec-title">${title} (${idxs.length})</div><div class="s4-sb-q-list">${rows}</div>`;
    };

    sb.innerHTML = renderGroup("听力 · Nghe", listenIdxs) + renderGroup("阅读 · Đọc", readIdxs);
    sb.querySelectorAll("[data-s4-goto]").forEach((el) => {
      el.addEventListener("click", (e) => {
        if (e.target.closest("[data-s4-flag]")) return;
        activeQuiz.index = Number(el.dataset.s4Goto);
        renderS4Sidebar();
        renderS4Question();
      });
    });
    sb.querySelectorAll("[data-s4-flag]").forEach((btn) => {
      btn.addEventListener("click", (e) => {
        e.stopPropagation();
        const idx = Number(btn.dataset.s4Flag);
        activeQuiz.flagged[idx] = !activeQuiz.flagged[idx];
        renderS4Sidebar();
        renderS4Question();
      });
    });
  }

  function formatPromptWithRuby(prompt, sub) {
    const hasCjk = /[\u4e00-\u9fff]/.test(prompt || "");
    const hasLatin = sub && /[a-zA-Zāáǎàēéěèīíǐìōóǒòūúǔùǖǘǚǜ]/.test(sub);
    if (hasCjk && hasLatin && !sub.includes(" ")) {
      return `<ruby>${escapeHtml(prompt)}<rt>${escapeHtml(sub)}</rt></ruby>`;
    }
    return escapeHtml(prompt);
  }

  function renderS4Question() {
    if (!activeQuiz) return;
    const i = activeQuiz.index;
    const q = activeQuiz.questions[i];
    const total = activeQuiz.questions.length;
    const isListen = q.section === "listening";
    const answeredCount = activeQuiz.userAnswers.filter((x) => x !== null).length;

    $("#s4-active-section").textContent = isListen ? "听力" : "阅读";
    $("#s4-q-num").textContent = String(i + 1);
    $("#s4-q-part-label").textContent = q.typeLabel || (isListen ? "Nghe và chọn đáp án đúng" : "Đọc và chọn đáp án đúng");
    $("#s4-audio-bar").hidden = !q.speak;
    $("#s4-tool-audio").hidden = !q.speak;
    $("#s4-tool-bookmark").textContent = activeQuiz.flagged[i] ? "★" : "☆";
    $("#s4-tool-bookmark").classList.toggle("active", activeQuiz.flagged[i]);
    $("#s4-seek-fill").style.width = "0%";
    $("#s4-audio-time").textContent = "0:00";
    $("#s4-play-btn").textContent = "▶";

    $("#s4-progress-line").style.width = `${Math.round((answeredCount / total) * 100)}%`;
    $("#s4-answered-summary").textContent = `Đã làm: ${answeredCount} / ${total}`;

    const imgWrap = $("#s4-q-img-wrap");
    const imgEl = $("#s4-q-img");
    if (q.image) {
      imgEl.src = q.image;
      imgWrap.hidden = false;
    } else {
      imgEl.removeAttribute("src");
      imgWrap.hidden = true;
    }

    const promptEl = $("#s4-q-prompt");
    const subEl = $("#s4-q-sub");
    if (isListen) {
      promptEl.textContent = q.prompt || "🎧 Nghe và chọn đáp án đúng";
      subEl.textContent = q.sub || "Bấm nút cam ▶ để nghe lại bất cứ lúc nào.";
    } else {
      promptEl.innerHTML = formatPromptWithRuby(q.prompt, q.sub);
      subEl.textContent = (q.sub && /[\u4e00-\u9fff]/.test(q.prompt || "") && !q.sub.includes(" "))
        ? ""
        : (q.sub || "");
    }

    const letters = ["A", "B", "C", "D"];
    const selected = activeQuiz.userAnswers[i];
    const optWrap = $("#s4-options-list");
    optWrap.innerHTML = q.options
      .map(
        (opt, idx) => `
        <button type="button" class="s4-opt-card ${selected === idx ? "selected" : ""}" data-s4-opt="${idx}">
          <span class="s4-opt-radio"></span>
          <span class="s4-opt-letter">${letters[idx] || idx + 1}.</span>
          <span class="s4-opt-text">${escapeHtml(opt)}</span>
        </button>`
      )
      .join("");

    optWrap.querySelectorAll("[data-s4-opt]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const chosen = Number(btn.dataset.s4Opt);
        activeQuiz.userAnswers[i] = chosen;
        renderS4Sidebar();
        renderS4Question();
      });
    });

    $("#s4-explanation").hidden = true;
    $("#s4-prev-btn").disabled = i === 0;
    const nextBtn = $("#s4-next-btn");
    nextBtn.textContent = i === total - 1 ? "Nộp bài ›" : "Câu sau ›";
  }

  function submitS4Exam() {
    if (!activeQuiz) return;
    stopS4Timer();
    if ("speechSynthesis" in window) window.speechSynthesis.cancel();

    let score = 0;
    activeQuiz.answers = activeQuiz.questions.map((q, i) => {
      const selectedIdx = activeQuiz.userAnswers[i];
      const correct = selectedIdx === q.answerIndex;
      if (correct) score += 1;
      return {
        q,
        selectedIdx: selectedIdx === null ? -1 : selectedIdx,
        correct
      };
    });
    activeQuiz.score = score;
    $("#s4-exam-overlay").hidden = true;
    finishQuiz();
  }

  function startQuiz(questions, sourceLabel, modeLabel) {
    openS4AudioCheck(questions, sourceLabel, modeLabel);
  }

  function renderQuizQuestion() {
    const q = activeQuiz.questions[activeQuiz.index];
    const total = activeQuiz.questions.length;
    const isListen = q.section === "listening";

    const secBadge = $("#quiz-section-badge");
    if (secBadge) {
      secBadge.textContent = isListen ? "🎧 PHẦN NGHE" : "📖 PHẦN ĐỌC";
      secBadge.className = isListen ? "badge" : "badge jade";
    }

    $("#quiz-progress-label").textContent = `Câu ${activeQuiz.index + 1} / ${total}`;
    $("#quiz-score-live").textContent = `Đúng: ${activeQuiz.score}`;
    $("#quiz-progress-fill").style.width = `${Math.round((activeQuiz.index / total) * 100)}%`;

    $("#quiz-q-type").textContent = q.typeLabel;
    const qImgWrap = $("#quiz-img-wrap");
    const qImg = $("#quiz-image");
    if (q.image) {
      qImg.src = q.image;
      qImgWrap.hidden = false;
    } else {
      qImg.removeAttribute("src");
      qImgWrap.hidden = true;
    }
    $("#quiz-q-main").textContent = q.prompt;
    $("#quiz-q-sub").textContent = q.sub || "";
    $("#quiz-speak-btn").hidden = !q.speak;
    if ($("#quiz-speak-slow-btn")) $("#quiz-speak-slow-btn").hidden = !q.speak;
    $("#quiz-explanation").hidden = true;
    $("#quiz-next-btn").disabled = true;
    $("#quiz-next-btn").textContent = activeQuiz.index === total - 1 ? "Xem kết quả" : "Câu tiếp theo →";

    if (isListen && q.speak) {
      setTimeout(() => speakChinese(q.speak), 150);
    }

    const letters = ["A", "B", "C", "D"];
    const wrap = $("#quiz-options");
    wrap.innerHTML = q.options
      .map(
        (opt, i) => `
        <button class="quiz-opt" data-opt-idx="${i}" type="button">
          <span class="opt-letter">${letters[i] || i + 1}</span>
          <span>${escapeHtml(opt)}</span>
        </button>`
      )
      .join("");

    wrap.querySelectorAll(".quiz-opt").forEach((btn) => {
      btn.addEventListener("click", () => selectQuizOption(Number(btn.dataset.optIdx)));
    });
  }

  function selectQuizOption(selectedIdx) {
    const q = activeQuiz.questions[activeQuiz.index];
    const correct = selectedIdx === q.answerIndex;
    if (correct) activeQuiz.score += 1;
    activeQuiz.answers.push({ q, selectedIdx, correct });

    $$("#quiz-options .quiz-opt").forEach((btn, i) => {
      btn.disabled = true;
      if (i === q.answerIndex) btn.classList.add("correct");
      else if (i === selectedIdx && !correct) btn.classList.add("wrong");
    });

    $("#quiz-score-live").textContent = `Đúng: ${activeQuiz.score}`;
    const exp = $("#quiz-explanation");
    exp.hidden = false;
    exp.innerHTML = `<strong>${correct ? "✓ Chính xác!" : "✗ Chưa đúng."}</strong> ${escapeHtml(q.explanation || "")}`;
    $("#quiz-next-btn").disabled = false;
  }

  function finishQuiz() {
    const total = activeQuiz.questions.length;
    const score = activeQuiz.score;
    const percent = Math.round((score / total) * 100);

    state.quizHistory.unshift({
      sourceLabel: activeQuiz.sourceLabel,
      modeLabel: activeQuiz.modeLabel,
      score,
      total,
      percent,
      date: new Date().toLocaleDateString("vi-VN")
    });
    state.quizHistory = state.quizHistory.slice(0, 20);
    saveState();

    $("#quiz-active").hidden = true;
    $("#quiz-result").hidden = false;
    $("#result-score").textContent = `${score} / ${total}`;
    $("#result-title").textContent =
      percent >= 90 ? "Xuất sắc! Rất vững HSK" : percent >= 70 ? "Làm tốt lắm!" : "Cố thêm chút nữa nhé!";
    $("#result-subtitle").textContent = `Bạn trả lời đúng ${percent}% câu hỏi (${activeQuiz.sourceLabel}).`;

    const bdEl = $("#result-breakdown");
    if (bdEl) {
      const listenAns = activeQuiz.answers.filter((a) => a.q.section === "listening");
      const readAns = activeQuiz.answers.filter((a) => a.q.section !== "listening");
      const listenOk = listenAns.filter((a) => a.correct).length;
      const readOk = readAns.filter((a) => a.correct).length;
      bdEl.innerHTML =
        (listenAns.length ? `<span class="badge">🎧 Bài nghe: ${listenOk} / ${listenAns.length}</span>` : "") +
        (readAns.length ? `<span class="badge jade">📖 Bài đọc: ${readOk} / ${readAns.length}</span>` : "");
    }

    const wrong = activeQuiz.answers.filter((a) => !a.correct);
    const retryBtn = $("#quiz-retry-wrong-btn");
    retryBtn.hidden = wrong.length === 0;
    retryBtn.onclick = () => {
      startQuiz(
        wrong.map((w) => w.q),
        "Ôn lại câu sai",
        "Sửa lỗi"
      );
    };

    $("#result-review-list").innerHTML = activeQuiz.answers
      .map(
        (a, i) => `
        <div class="review-item ${a.correct ? "ok" : "bad"}">
          <strong>Câu ${i + 1}:</strong> ${escapeHtml(a.q.prompt)}<br/>
          <span>Bạn chọn: <strong>${escapeHtml(a.selectedIdx >= 0 ? a.q.options[a.selectedIdx] : "Chưa chọn")}</strong> · Đáp án đúng: <strong>${escapeHtml(a.q.options[a.q.answerIndex])}</strong></span>
        </div>`
      )
      .join("");
  }

  // ---------- AI Tutor ----------
  let pendingChatAttachments = []; // { id, kind: "image"|"file", name, mimeType, base64, dataUrl, textContent, sizeLabel }

  function formatFileSize(bytes) {
    if (!bytes && bytes !== 0) return "";
    if (bytes < 1024) return `${bytes} B`;
    if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
    return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
  }

  function renderChatAttachments() {
    const bars = [$("#chat-attachments-bar"), $("#right-ai-attachments-bar")].filter(Boolean);
    const hasItems = pendingChatAttachments.length > 0;
    const html = pendingChatAttachments
      .map(
        (att) => `
        <span class="chat-att-chip" title="${escapeHtml(att.name)}">
          ${att.kind === "image" ? `<img src="${att.dataUrl}" alt="${escapeHtml(att.name)}" />` : `<span>📄</span>`}
          <span class="chat-att-name">${escapeHtml(att.name)}</span>
          <button type="button" class="chat-att-remove" data-remove-att="${att.id}" title="Bỏ đính kèm">✕</button>
        </span>`
      )
      .join("");
    bars.forEach((bar) => {
      bar.hidden = !hasItems;
      bar.innerHTML = hasItems ? html : "";
      bar.querySelectorAll("[data-remove-att]").forEach((btn) => {
        btn.addEventListener("click", () => {
          pendingChatAttachments = pendingChatAttachments.filter((x) => x.id !== btn.dataset.removeAtt);
          renderChatAttachments();
        });
      });
    });
  }

  function compressImageToDataUrl(file, maxDim = 1400, quality = 0.82) {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onerror = () => reject(new Error("Không đọc được file ảnh."));
      reader.onload = () => {
        const img = new Image();
        img.onerror = () => resolve({ dataUrl: reader.result, mimeType: file.type || "image/jpeg" });
        img.onload = () => {
          let w = img.naturalWidth || img.width;
          let h = img.naturalHeight || img.height;
          if (w > maxDim || h > maxDim) {
            const scale = maxDim / Math.max(w, h);
            w = Math.round(w * scale);
            h = Math.round(h * scale);
          }
          const canvas = document.createElement("canvas");
          canvas.width = w;
          canvas.height = h;
          const ctx = canvas.getContext("2d");
          ctx.drawImage(img, 0, 0, w, h);
          const outMime = file.type === "image/png" && w * h < 400000 ? "image/png" : "image/jpeg";
          resolve({ dataUrl: canvas.toDataURL(outMime, quality), mimeType: outMime });
        };
        img.src = reader.result;
      };
      reader.readAsDataURL(file);
    });
  }

  async function extractPdfTextForChat(file, maxPages = 25, maxChars = 18000) {
    if (typeof pdfjsLib === "undefined") {
      throw new Error("Không tải được thư viện pdf.js để đọc PDF.");
    }
    pdfjsLib.GlobalWorkerOptions.workerSrc = "https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.worker.min.js";
    const buf = await file.arrayBuffer();
    const pdf = await pdfjsLib.getDocument({ data: buf }).promise;
    const pages = Math.min(pdf.numPages, maxPages);
    let out = "";
    for (let p = 1; p <= pages; p++) {
      const page = await pdf.getPage(p);
      const tc = await page.getTextContent();
      const line = tc.items.map((it) => it.str || "").join(" ").replace(/\s+/g, " ").trim();
      if (line) out += `\n[Trang ${p}] ${line}`;
      if (out.length >= maxChars) break;
    }
    return out.slice(0, maxChars).trim();
  }

  async function addChatFiles(fileList) {
    const files = Array.from(fileList || []);
    if (!files.length) return;
    for (const file of files) {
      if (pendingChatAttachments.length >= 4) break;
      const id = `att_${Date.now()}_${Math.random().toString(36).slice(2, 7)}`;
      try {
        if ((file.type || "").startsWith("image/") || /\.(png|jpe?g|webp|gif)$/i.test(file.name)) {
          const { dataUrl, mimeType } = await compressImageToDataUrl(file);
          const base64 = dataUrl.split(",")[1] || "";
          pendingChatAttachments.push({
            id,
            kind: "image",
            name: file.name || "anh-dan.png",
            mimeType,
            dataUrl,
            base64,
            sizeLabel: formatFileSize(file.size)
          });
        } else if (/\.pdf$/i.test(file.name) || file.type === "application/pdf") {
          const textContent = await extractPdfTextForChat(file);
          pendingChatAttachments.push({
            id,
            kind: "file",
            name: file.name,
            mimeType: "application/pdf",
            textContent: textContent || "(PDF dạng ảnh scan không có text — hãy chụp ảnh trang cần hỏi rồi gửi kèm.)",
            sizeLabel: formatFileSize(file.size)
          });
        } else {
          const rawText = await file.text();
          pendingChatAttachments.push({
            id,
            kind: "file",
            name: file.name,
            mimeType: file.type || "text/plain",
            textContent: rawText.slice(0, 18000),
            sizeLabel: formatFileSize(file.size)
          });
        }
      } catch (err) {
        state.chatHistory.push({
          role: "bot",
          time: nowTime(),
          mode: "sample",
          text: `Không đọc được file "${file.name}": ${err.message}`
        });
        renderChat();
      }
    }
    renderChatAttachments();
  }

  function renderChat() {
    const html = state.chatHistory
      .map((m) => {
        const atts = Array.isArray(m.attachments) ? m.attachments : [];
        const attHtml = atts.length
          ? `<div class="msg-attachments">${atts
              .map((a) =>
                a.kind === "image" && a.dataUrl
                  ? `<img class="msg-att-img" src="${a.dataUrl}" alt="${escapeHtml(a.name || "ảnh")}" />`
                  : `<span class="msg-att-file">${a.kind === "image" ? "🖼" : "📄"} ${escapeHtml(a.name || "file")}</span>`
              )
              .join("")}</div>`
          : "";
        return `<div class="msg ${m.role}"><div class="msg-meta"><span>${m.role === "user" ? "Bạn" : m.mode === "ai" ? escapeHtml(m.providerLabel || "AI Gia sư") : "Gia sư HSK 2 (Mẫu)"}</span><span>· ${escapeHtml(m.time || "")}</span></div>${attHtml}<div class="msg-body">${escapeHtml(m.text)}</div></div>`;
      })
      .join("");
    const box = $("#chat-messages");
    if (box) {
      box.innerHTML = html;
      box.scrollTop = box.scrollHeight;
    }
    const rBox = $("#right-ai-messages");
    if (rBox) {
      rBox.innerHTML = html;
      rBox.scrollTop = rBox.scrollHeight;
    }
    const rLabel = $("#right-ai-provider-label");
    if (rLabel) {
      rLabel.textContent = isAIConfigured()
        ? `${activeProviderLabel()} · ${state.settings.model || ""}`
        : "Chế độ mẫu (Offline)";
    }
  }

  function buildOfflineTutorReply(userText) {
    const q = userText.toLowerCase();

    // 1. Look up any matching vocabulary word in user's decks
    const found = state.cards.find(
      (c) => userText.includes(c.hanzi) || q.includes(c.pinyin.toLowerCase().replace(/[^a-z]/g, "")) && c.pinyin.length > 3
    );
    if (found && !q.includes("比") && !q.includes("就") && !q.includes("离")) {
      return (
        `Mình tìm thấy từ này trong bộ Flashcard của bạn:\n\n` +
        `• Chữ Hán: ${found.hanzi}\n` +
        `• Pinyin: ${found.pinyin}\n` +
        `• Nghĩa: ${found.meaningVi} (${found.pos || "Từ vựng"})\n` +
        (found.exampleCn ? `• Ví dụ: ${found.exampleCn}\n  ${found.examplePy}\n  → ${found.exampleVi}\n` : "") +
        (found.note ? `• Ghi chú: ${found.note}` : "")
      );
    }

    if (q.includes("比")) {
      return (
        `Cấu trúc so sánh với 比 (bǐ) — ngữ pháp trọng tâm HSK 2:\n\n` +
        `Mẫu câu khẳng định:\n` +
        `A + 比 + B + Tính từ\n` +
        `→ 今天比昨天冷。(Jīntiān bǐ zuótiān lěng.) Hôm nay lạnh hơn hôm qua.\n\n` +
        `Lưu ý quan trọng:\n` +
        `1. KHÔNG dùng 很 trước tính từ trong câu 比 (sai: A 比 B 很贵).\n` +
        `2. Muốn nói "hơn một chút" thêm 一点儿 sau tính từ: 这件比那件便宜一点儿。\n` +
        `3. Dạng phủ định dùng 没有: 我没有他高。(Tôi không cao bằng anh ấy.)`
      );
    }

    if (q.includes("就") || q.includes("才")) {
      return (
        `Phân biệt 就 (jiù) và 才 (cái) siêu dễ nhớ:\n\n` +
        `• 就 (jiù): Hành động xảy ra SỚM, nhanh, thuận lợi hơn dự kiến.\n` +
        `  他六点就起床了。(Tā liù diǎn jiù qǐchuáng le.) Mới 6 giờ anh ấy đã dậy rồi.\n\n` +
        `• 才 (cái): Hành động xảy ra MUỘN, lâu, khó khăn hơn dự kiến.\n` +
        `  他十点才来。(Tā shí diǎn cái lái.) Tới tận 10 giờ anh ấy mới đến.\n\n` +
        `Mẹo: 就 hay đi với 了 ở cuối câu; 才 thường KHÔNG có 了.`
      );
    }

    if (q.includes("离")) {
      return (
        `Cách dùng 离 (lí) nói khoảng cách trong HSK 2:\n\n` +
        `Công thức: A + 离 + B + 很近 / 很远 / [khoảng cách]\n\n` +
        `Ví dụ:\n` +
        `• 我家离学校很近。(Wǒ jiā lí xuéxiào hěn jìn.) Nhà tôi cách trường rất gần.\n` +
        `• 机场离这儿远吗？(Jīchǎng lí zhèr yuǎn ma?) Sân bay cách đây có xa không?`
      );
    }

    if (q.includes("hội thoại") || q.includes("gọi món")) {
      return (
        `Hội thoại HSK 2 — Chủ đề gọi món ăn:\n\n` +
        `A: 你想吃什么？\n   (Nǐ xiǎng chī shénme?)\n   Bạn muốn ăn gì?\n\n` +
        `B: 我想吃一碗牛肉面条。\n   (Wǒ xiǎng chī yì wǎn niúròu miàntiáo.)\n   Tôi muốn ăn một bát mì bò.\n\n` +
        `A: 要喝咖啡吗？\n   (Yào hē kāfēi ma?)\n   Có muốn uống cà phê không?\n\n` +
        `B: 好，这儿的咖啡很好喝。\n   (Hǎo, zhèr de kāfēi hěn hǎohē.)\n   Được, cà phê ở đây ngon lắm.`
      );
    }

    if (q.includes("dịch")) {
      return (
        `Thử dịch 3 câu HSK 2 này nhé (bạn gõ câu trả lời hoặc nối API Key để AI chấm chi tiết):\n\n` +
        `1. Nhà tôi cách sân bay rất xa.\n` +
        `   Gợi ý: 离, 机场, 很远\n` +
        `2. Bộ quần áo này hơi đắt, tôi muốn mua chiếc rẻ hơn.\n` +
        `   Gợi ý: 这件, 有点儿贵, 便宜\n` +
        `3. Anh ấy bị ốm rồi, hy vọng ngày mai khỏe hơn.\n` +
        `   Gợi ý: 生病, 希望, 身体`
      );
    }

    return (
      `Mình đã nhận được câu hỏi: "${userText}".\n\n` +
      `Ở Chế độ mẫu (offline), mình hỗ trợ tốt nhất các chủ đề: cấu trúc 比, phân biệt 就/才, cách dùng 离, hội thoại gọi món, luyện dịch câu, và tra cứu trực tiếp các từ có trong bộ Flashcard của bạn.\n\n` +
      `👉 Để AI trả lời tự do mọi câu hỏi, sửa lỗi câu tiếng Trung chi tiết và đọc PDF/ảnh giáo trình, bạn hãy mở "Cài đặt & API Key" và dán Gemini API Key nhé!`
    );
  }

  async function handleTutorSend(text) {
    const attachments = pendingChatAttachments.slice();
    const raw = (text || "").trim();
    if (!raw && !attachments.length) return;
    const clean = raw || (attachments.some((a) => a.kind === "image")
      ? "Hãy phân tích, dịch và giải thích nội dung tiếng Trung trong ảnh này (kèm Pinyin La tinh có dấu và nghĩa tiếng Việt)."
      : "Hãy tóm tắt và giải thích nội dung file này (mọi từ/câu tiếng Trung kèm Pinyin La tinh và nghĩa tiếng Việt).");

    const savedAtts = attachments.map((a) => ({
      kind: a.kind,
      name: a.name,
      dataUrl: a.kind === "image" && a.dataUrl && a.dataUrl.length < 450000 ? a.dataUrl : undefined
    }));
    state.chatHistory.push({
      role: "user",
      time: nowTime(),
      text: clean,
      attachments: savedAtts.length ? savedAtts : undefined
    });
    pendingChatAttachments = [];
    renderChatAttachments();
    try { saveState(); } catch {}
    renderChat();
    $("#chat-input").value = "";
    if ($("#right-ai-input")) $("#right-ai-input").value = "";

    const liveAI = isAIConfigured();
    if (!liveAI) {
      const reply = attachments.length
        ? `Bạn đã đính kèm ${attachments.length} tệp (${attachments.map((a) => a.name).join(", ")}), nhưng hiện đang ở Chế độ mẫu (Offline).\n\n👉 Để AI đọc ảnh và phân tích file PDF/TXT trực tiếp, hãy mở "Cài đặt & API Key" và kết nối OpenRouter, Gemini hoặc Ollama (model hỗ trợ ảnh).`
        : buildOfflineTutorReply(clean);
      state.chatHistory.push({ role: "bot", time: nowTime(), mode: "sample", text: reply });
      saveState();
      renderChat();
      return;
    }

    const pLabel = `${activeProviderLabel()} Gia sư`;
    $("#chat-send-btn").disabled = true;
    if ($("#right-ai-send-btn")) $("#right-ai-send-btn").disabled = true;
    state.chatHistory.push({ role: "bot", time: nowTime(), mode: "ai", providerLabel: pLabel, text: "Đang suy nghĩ..." });
    renderChat();

    try {
      const vocabSample = state.cards
        .slice(0, 25)
        .map((c) => `${c.hanzi}(${c.pinyin}:${c.meaningVi})`)
        .join(", ");
      const systemInstruction =
        `Bạn là gia sư tiếng Trung HSK 1–4 thân thiện, giải thích bằng tiếng Việt ngắn gọn, dễ hiểu.\n` +
        `QUY TẮC BẮT BUỘC: MỌI từ hoặc câu tiếng Trung bạn viết ra ĐỀU PHẢI đi kèm phiên âm Pinyin La tinh (có đủ dấu thanh, vd: zhǔnbèi) VÀ nghĩa tiếng Việt.\n` +
        `Từ vựng người học đang ôn: ${vocabSample}.`;

      let composedText = clean;
      const fileBlocks = attachments
        .filter((a) => a.kind === "file" && a.textContent)
        .map((a) => `\n\n--- NỘI DUNG FILE: ${a.name} ---\n${a.textContent}`);
      if (fileBlocks.length) composedText += fileBlocks.join("");

      const imgAtts = attachments.filter((a) => a.kind === "image" && a.base64);
      const parts = imgAtts.length
        ? [
            { text: composedText },
            ...imgAtts.map((img) => ({
              inline_data: { mime_type: img.mimeType || "image/jpeg", data: img.base64 }
            }))
          ]
        : null;

      const reply = await callAI({
        textPrompt: composedText,
        parts,
        systemInstruction
      });
      state.chatHistory[state.chatHistory.length - 1] = {
        role: "bot",
        time: nowTime(),
        mode: "ai",
        providerLabel: pLabel,
        text: reply.replace(/<think>[\s\S]*?<\/think>/gi, "").trim()
      };
    } catch (err) {
      state.chatHistory[state.chatHistory.length - 1] = {
        role: "bot",
        time: nowTime(),
        mode: "sample",
        text: `Không gọi được ${activeProviderLabel()}: ${err.message}`
      };
    } finally {
      $("#chat-send-btn").disabled = false;
      if ($("#right-ai-send-btn")) $("#right-ai-send-btn").disabled = false;
      try { saveState(); } catch {}
      renderChat();
    }
  }

  // ---------- Settings modal ----------
  function syncProviderUI(provider, resetModel = false) {
    const meta = PROVIDER_META[provider] || PROVIDER_META.openrouter;
    const isOllama = provider === "ollama";

    $("#api-key-group").hidden = isOllama;
    $("#ollama-url-group").hidden = !isOllama;
    if (!isOllama) {
      $("#api-key-label").textContent = meta.keyLabel;
      $("#api-key-input").placeholder = meta.keyPlaceholder;
    }

    const dl = $("#api-model-suggestions");
    if (provider === "openrouter") {
      dl.innerHTML = OPENROUTER_MODEL_OPTIONS
        .map((o) => `<option value="${escapeHtml(o.id)}">${escapeHtml(o.label)}</option>`)
        .join("");
    } else {
      dl.innerHTML = meta.suggestions.map((m) => `<option value="${escapeHtml(m)}"></option>`).join("");
    }

    const chipWrap = $("#or-model-chips");
    if (chipWrap) {
      if (provider === "openrouter") {
        chipWrap.hidden = false;
        chipWrap.innerHTML = OPENROUTER_MODEL_OPTIONS
          .map((o) => `<button type="button" class="chip" data-or-model="${escapeHtml(o.id)}" data-or-paid="${o.paid ? "1" : "0"}">${escapeHtml(o.label)}</button>`)
          .join("");
        chipWrap.querySelectorAll("[data-or-model]").forEach((btn) => {
          btn.addEventListener("click", () => {
            const id = btn.dataset.orModel;
            const paid = btn.dataset.orPaid === "1";
            $("#api-model-input").value = id;
            updatePaidNotice();
            if (paid) {
              window.open("https://openrouter.ai/credits", "_blank", "noopener");
            }
          });
        });
      } else {
        chipWrap.hidden = true;
        chipWrap.innerHTML = "";
      }
    }

    if (resetModel) {
      $("#api-model-input").value = meta.defaultModel;
    }
    $("#provider-help-text").innerHTML = meta.helpHtml;
    updatePaidNotice();
  }

  function openSettings() {
    const provider = state.settings.provider || "openrouter";
    $("#api-provider-select").value = provider;
    $("#api-key-input").value = state.settings.apiKey || "";
    $("#api-key-input").type = "password";
    $("#toggle-key-vis-btn").textContent = "Hiện";
    $("#ollama-url-input").value = state.settings.ollamaUrl || "http://localhost:11434";
    $("#api-model-input").value = state.settings.model || PROVIDER_META[provider].defaultModel;
    $("#tts-rate-select").value = String(state.settings.ttsRate || 0.9);
    syncProviderUI(provider, false);
    $("#settings-status").hidden = true;
    $("#settings-modal").hidden = false;
  }

  function closeSettings() {
    $("#settings-modal").hidden = true;
  }

  function applySettingsFromForm() {
    const provider = $("#api-provider-select").value;
    state.settings.provider = provider;
    state.settings.apiKey = $("#api-key-input").value.trim();
    state.settings.ollamaUrl = $("#ollama-url-input").value.trim() || "http://localhost:11434";
    state.settings.model = $("#api-model-input").value.trim() || PROVIDER_META[provider].defaultModel;
    state.settings.ttsRate = Number($("#tts-rate-select").value);
    saveState();
    updateModeIndicator();
  }

  // ---------- Wire Events ----------
  function init() {
    updateModeIndicator();
    populateDeckSelects();
    populateFolderSelect();
    renderDashboard();

    // Folders & 4-skill tabs
    $("#new-folder-btn").addEventListener("click", () => openFolderModal(null));
    $("#dash-new-folder-btn").addEventListener("click", () => openFolderModal(null));
    $("#folder-back-btn").addEventListener("click", renderFoldersHome);
    $("#folder-rename-btn").addEventListener("click", () => {
      const f = state.folders.find((x) => x.id === currentFolderId);
      if (f) openFolderModal(f);
    });
    $("#folder-delete-btn").addEventListener("click", () => {
      const f = state.folders.find((x) => x.id === currentFolderId);
      if (!f) return;
      if (state.folders.length <= 1) {
        alert("Cần giữ lại ít nhất 1 thư mục.");
        return;
      }
      if (!confirm(`Xóa thư mục "${f.name}"? (Các bộ Flashcard bên trong sẽ được giữ lại và chuyển sang thư mục đầu tiên.)`)) return;
      const fallback = state.folders.find((x) => x.id !== f.id);
      state.decks.forEach((d) => {
        if (d.folderId === f.id) d.folderId = fallback.id;
      });
      state.folders = state.folders.filter((x) => x.id !== f.id);
      saveState();
      populateFolderSelect();
      renderFoldersHome();
    });
    $("#folder-import-btn").addEventListener("click", () => {
      populateFolderSelect(currentFolderId);
      switchView("import");
    });
    $("#folder-add-card-btn").addEventListener("click", () => openAnkiModal(currentFolderId));
    $("#fc-add-card-btn").addEventListener("click", () => {
      const selDeckId = $("#fc-deck-select").value;
      const deck = state.decks.find((d) => d.id === selDeckId);
      openAnkiModal(deck ? deck.folderId : null, deck ? deck.name : "");
    });
    $("#fc-delete-card-btn").addEventListener("click", (e) => {
      e.stopPropagation();
      deleteCurrentFlashcard();
    });
    $("#fc-delete-card-back-btn").addEventListener("click", (e) => {
      e.stopPropagation();
      deleteCurrentFlashcard();
    });

    // Anki-style Create Card Modal
    $("#close-anki-modal-btn").addEventListener("click", closeAnkiModal);
    $("#cancel-anki-modal-btn").addEventListener("click", closeAnkiModal);
    $("#anki-card-modal").addEventListener("click", (e) => {
      if (e.target.id === "anki-card-modal") closeAnkiModal();
    });
    $("#anki-folder-select").addEventListener("change", (e) => {
      populateAnkiDeckSuggestions(e.target.value);
    });
    $("#anki-img-file").addEventListener("change", async (e) => {
      const file = e.target.files[0];
      if (!file) return;
      const reader = new FileReader();
      reader.onload = () => {
        ankiTempImageData = String(reader.result || "");
        $("#anki-img-preview").src = ankiTempImageData;
        $("#anki-img-preview-row").hidden = false;
      };
      reader.readAsDataURL(file);
    });
    $("#anki-img-clear-btn").addEventListener("click", () => {
      ankiTempImageData = "";
      $("#anki-img-file").value = "";
      $("#anki-img-preview-row").hidden = true;
    });
    $("#anki-card-form").addEventListener("submit", (e) => {
      e.preventDefault();
      const saveMode = e.submitter?.dataset?.saveMode || "close";
      const folderId = $("#anki-folder-select").value;
      const deckName = $("#anki-deck-input").value.trim();
      const hanzi = $("#anki-hanzi-input").value.trim();
      const meaningVi = $("#anki-meaning-input").value.trim();
      if (!deckName || !hanzi || !meaningVi) return;

      let deck = state.decks.find(
        (d) => d.folderId === folderId && d.name.trim().toLowerCase() === deckName.toLowerCase()
      );
      if (!deck) {
        deck = {
          id: "deck_" + Date.now(),
          folderId,
          name: deckName,
          description: "Bộ thẻ tự tạo kiểu Anki."
        };
        state.decks.unshift(deck);
      }

      const newCard = {
        id: `${deck.id}_c${Date.now()}`,
        deckId: deck.id,
        hanzi,
        pinyin: $("#anki-pinyin-input").value.trim(),
        meaningVi,
        pos: $("#anki-pos-input").value.trim() || "từ vựng",
        exampleCn: $("#anki-ex-cn-input").value.trim(),
        examplePy: $("#anki-ex-py-input").value.trim(),
        exampleVi: $("#anki-ex-vi-input").value.trim(),
        note: $("#anki-note-input").value.trim(),
        image: ankiTempImageData || "",
        reps: 0,
        interval: 0,
        ease: 2.5,
        dueDate: TODAY()
      };
      state.cards.push(newCard);
      saveState();
      populateDeckSelects();
      populateAnkiDeckSuggestions(folderId);
      $("#due-badge").textContent = getDueCards().length;
      if (currentView === "folders" && currentFolderId) openFolderDetail(currentFolderId, "flashcard");
      if (currentView === "flashcards") {
        $("#fc-deck-select").value = deck.id;
        rebuildFlashcardQueue();
      }
      if (currentView === "dashboard") renderDashboard();

      if (saveMode === "add-more") {
        $("#anki-hanzi-input").value = "";
        $("#anki-pinyin-input").value = "";
        $("#anki-meaning-input").value = "";
        $("#anki-pos-input").value = "";
        $("#anki-ex-cn-input").value = "";
        $("#anki-ex-py-input").value = "";
        $("#anki-ex-vi-input").value = "";
        $("#anki-note-input").value = "";
        $("#anki-img-file").value = "";
        ankiTempImageData = "";
        $("#anki-img-preview-row").hidden = true;
        showStatus("#anki-modal-status", `✓ Đã thêm thẻ "${hanzi}" vào "${deckName}". Mời nhập thẻ tiếp theo!`, "ok");
        $("#anki-hanzi-input").focus();
      } else {
        closeAnkiModal();
      }
    });

    $$(".skill-tab").forEach((btn) =>
      btn.addEventListener("click", () => switchSkillTab(btn.dataset.skill))
    );

    // Exam library level chips (HSK 1 / HSK 2 / HSK 3 / HSK 4)
    $$("#exam-level-chips .chip").forEach((chip) => {
      chip.addEventListener("click", () => {
        currentExamLevel = chip.dataset.elevel;
        $$("#exam-level-chips .chip").forEach((c) => c.classList.toggle("active", c === chip));
        renderExamLibrary();
      });
    });

    // Grammar level filter & search
    $$("#grammar-level-chips .chip").forEach((chip) => {
      chip.addEventListener("click", () => {
        currentGrammarLevel = chip.dataset.glevel;
        $$("#grammar-level-chips .chip").forEach((c) => c.classList.toggle("active", c === chip));
        renderGrammar();
      });
    });
    $("#grammar-search-input")?.addEventListener("input", renderGrammar);

    // Vocabulary 3.0 view events
    $$("#vocab-level-chips .chip").forEach((chip) => {
      chip.addEventListener("click", () => {
        currentVocabLevel = chip.dataset.vlevel;
        vocabPage = 1;
        $$("#vocab-level-chips .chip").forEach((c) => c.classList.toggle("active", c === chip));
        renderVocab();
      });
    });
    $("#vocab-search-input")?.addEventListener("input", () => {
      vocabPage = 1;
      renderVocab();
    });
    $("#v-prev-page-btn")?.addEventListener("click", () => {
      if (vocabPage > 1) { vocabPage -= 1; renderVocab(); window.scrollTo({ top: 0, behavior: "smooth" }); }
    });
    $("#v-next-page-btn")?.addEventListener("click", () => {
      vocabPage += 1; renderVocab(); window.scrollTo({ top: 0, behavior: "smooth" });
    });
    const jumpVocabPage = () => {
      const inp = $("#v-page-input");
      if (!inp) return;
      const t = Math.floor(Number(inp.value));
      if (!Number.isFinite(t) || t < 1) return;
      vocabPage = Math.min(Number(inp.max) || 9999, Math.max(1, t));
      renderVocab();
      window.scrollTo({ top: 0, behavior: "smooth" });
    };
    $("#v-jump-page-btn")?.addEventListener("click", jumpVocabPage);
    $("#v-page-input")?.addEventListener("keydown", (e) => {
      if (e.key === "Enter") { e.preventDefault(); jumpVocabPage(); }
    });
    $("#vocab-import-pdf-btn")?.addEventListener("click", () => $("#vocab-pdf-input")?.click());
    $("#vocab-pdf-input")?.addEventListener("change", (e) => {
      const f = e.target.files[0];
      if (f) importVocab30FromPdf(f);
      e.target.value = "";
    });

    // Folder modal
    $("#close-folder-modal-btn").addEventListener("click", closeFolderModal);
    $("#cancel-folder-modal-btn").addEventListener("click", closeFolderModal);
    $("#folder-modal").addEventListener("click", (e) => {
      if (e.target.id === "folder-modal") closeFolderModal();
    });
    $$("#folder-icon-picker .icon-choice").forEach((btn) =>
      btn.addEventListener("click", () => {
        $$("#folder-icon-picker .icon-choice").forEach((b) => b.classList.remove("active"));
        btn.classList.add("active");
      })
    );
    $("#folder-modal-form").addEventListener("submit", (e) => {
      e.preventDefault();
      const name = $("#folder-name-input").value.trim();
      if (!name) return;
      const desc = $("#folder-desc-input").value.trim();
      const icon = $("#folder-icon-picker .icon-choice.active")?.dataset.icon || "📘";
      if (editingFolderId) {
        const f = state.folders.find((x) => x.id === editingFolderId);
        if (f) {
          f.name = name;
          f.icon = icon;
          f.description = desc;
        }
        saveState();
        populateFolderSelect();
        closeFolderModal();
        if (currentView === "folders" && currentFolderId === editingFolderId) openFolderDetail(editingFolderId);
        else renderDashboard();
      } else {
        const newFolder = {
          id: "f_" + Date.now(),
          name,
          icon,
          description: desc || "Flashcard, viết câu, bài đọc và bài nghe riêng.",
          writing: [],
          reading: [],
          listening: []
        };
        state.folders.push(newFolder);
        saveState();
        populateFolderSelect(newFolder.id);
        closeFolderModal();
        currentFolderId = newFolder.id;
        switchView("folders");
        openFolderDetail(newFolder.id, "flashcard");
      }
    });

    // Writing filter & pagination
    $("#w-filter-dir").addEventListener("change", () => {
      writingPage = 1;
      if (currentFolderId) openFolderDetail(currentFolderId, "writing");
    });
    $("#w-filter-sec").addEventListener("change", () => {
      writingPage = 1;
      if (currentFolderId) openFolderDetail(currentFolderId, "writing");
    });
    $("#w-prev-page-btn").addEventListener("click", () => {
      if (writingPage > 1) {
        writingPage -= 1;
        if (currentFolderId) openFolderDetail(currentFolderId, "writing");
        window.scrollTo({ top: 0, behavior: "smooth" });
      }
    });
    $("#w-next-page-btn").addEventListener("click", () => {
      writingPage += 1;
      if (currentFolderId) openFolderDetail(currentFolderId, "writing");
      window.scrollTo({ top: 0, behavior: "smooth" });
    });
    const jumpToWritingPage = () => {
      const inp = $("#w-page-input");
      if (!inp) return;
      const target = Math.floor(Number(inp.value));
      if (!Number.isFinite(target) || target < 1) return;
      const maxP = Number(inp.max) || 9999;
      writingPage = Math.min(maxP, Math.max(1, target));
      if (currentFolderId) openFolderDetail(currentFolderId, "writing");
      window.scrollTo({ top: 0, behavior: "smooth" });
    };
    $("#w-jump-page-btn")?.addEventListener("click", jumpToWritingPage);
    $("#w-page-input")?.addEventListener("keydown", (e) => {
      if (e.key === "Enter") {
        e.preventDefault();
        jumpToWritingPage();
      }
    });

    // Inline add forms: Writing
    $("#toggle-add-writing-btn").addEventListener("click", () => {
      $("#add-writing-form").hidden = !$("#add-writing-form").hidden;
    });
    $("#cancel-add-writing-btn").addEventListener("click", () => {
      $("#add-writing-form").hidden = true;
    });
    $("#add-writing-form").addEventListener("submit", (e) => {
      e.preventDefault();
      const folder = state.folders.find((f) => f.id === currentFolderId);
      if (!folder) return;
      folder.writing.unshift({
        id: "w_" + Date.now(),
        promptVi: $("#w-prompt").value.trim(),
        hint: $("#w-hint").value.trim(),
        answerCn: $("#w-answer-cn").value.trim(),
        answerPy: $("#w-answer-py").value.trim(),
        note: $("#w-note").value.trim()
      });
      saveState();
      e.target.reset();
      e.target.hidden = true;
      openFolderDetail(folder.id, "writing");
    });

    // Inline add forms: Reading
    $("#toggle-add-reading-btn").addEventListener("click", () => {
      $("#add-reading-form").hidden = !$("#add-reading-form").hidden;
    });
    $("#cancel-add-reading-btn").addEventListener("click", () => {
      $("#add-reading-form").hidden = true;
    });
    $("#add-reading-form").addEventListener("submit", (e) => {
      e.preventDefault();
      const folder = state.folders.find((f) => f.id === currentFolderId);
      if (!folder) return;
      folder.reading.unshift({
        id: "r_" + Date.now(),
        title: $("#r-title").value.trim(),
        textCn: $("#r-text-cn").value.trim(),
        textPy: $("#r-text-py").value.trim(),
        textVi: $("#r-text-vi").value.trim()
      });
      saveState();
      e.target.reset();
      e.target.hidden = true;
      openFolderDetail(folder.id, "reading");
    });

    // Inline add forms: Listening
    $("#toggle-add-listening-btn").addEventListener("click", () => {
      $("#add-listening-form").hidden = !$("#add-listening-form").hidden;
    });
    $("#cancel-add-listening-btn").addEventListener("click", () => {
      $("#add-listening-form").hidden = true;
    });
    $("#add-listening-form").addEventListener("submit", (e) => {
      e.preventDefault();
      const folder = state.folders.find((f) => f.id === currentFolderId);
      if (!folder) return;
      folder.listening.unshift({
        id: "l_" + Date.now(),
        title: $("#l-title").value.trim(),
        textCn: $("#l-text-cn").value.trim(),
        textPy: $("#l-text-py").value.trim(),
        textVi: $("#l-text-vi").value.trim()
      });
      saveState();
      e.target.reset();
      e.target.hidden = true;
      openFolderDetail(folder.id, "listening");
    });

    // Navigation
    $$("[data-view]").forEach((btn) =>
      btn.addEventListener("click", () => switchView(btn.dataset.view))
    );
    $$("[data-goto]").forEach((btn) =>
      btn.addEventListener("click", () => switchView(btn.dataset.goto))
    );

    // Settings
    $("#open-settings-btn").addEventListener("click", openSettings);
    $("#mobile-settings-btn").addEventListener("click", openSettings);
    $("#close-settings-btn").addEventListener("click", closeSettings);
    $("#settings-modal").addEventListener("click", (e) => {
      if (e.target.id === "settings-modal") closeSettings();
    });
    $("#api-provider-select").addEventListener("change", () => {
      syncProviderUI($("#api-provider-select").value, true);
      $("#settings-status").hidden = true;
    });
    $("#api-model-input")?.addEventListener("input", updatePaidNotice);
    $("#toggle-key-vis-btn").addEventListener("click", () => {
      const inp = $("#api-key-input");
      const show = inp.type === "password";
      inp.type = show ? "text" : "password";
      $("#toggle-key-vis-btn").textContent = show ? "Ẩn" : "Hiện";
    });
    $("#test-api-btn").addEventListener("click", async () => {
      applySettingsFromForm();
      if (!isAIConfigured()) {
        showStatus("#settings-status", "Hãy nhập API Key (hoặc địa chỉ Ollama) trước khi kiểm tra.", "warn");
        return;
      }
      $("#test-api-btn").disabled = true;
      showStatus("#settings-status", `Đang kiểm tra kết nối tới ${activeProviderLabel()}...`, "ok");
      try {
        const reply = await callAI({ textPrompt: "Trả lời ngắn gọn: OK" });
        showStatus("#settings-status", `✓ Kết nối ${activeProviderLabel()} thành công! (${reply.slice(0, 40)})`, "ok");
      } catch (err) {
        showStatus("#settings-status", err.message, "error");
      } finally {
        $("#test-api-btn").disabled = false;
      }
    });
    $("#save-settings-btn").addEventListener("click", () => {
      applySettingsFromForm();
      showStatus(
        "#settings-status",
        isAIConfigured()
          ? `Đã lưu cài đặt ${activeProviderLabel()} (${state.settings.model})! Bạn có thể bấm "Kiểm tra" hoặc dùng ngay AI Gia sư / Tạo đề AI.`
          : "Đã lưu cài đặt. Đang dùng Chế độ mẫu (offline).",
        "ok"
      );
    });
    $("#clear-key-btn").addEventListener("click", () => {
      $("#api-key-input").value = "";
      state.settings.apiKey = "";
      if (state.settings.provider === "ollama") state.settings.provider = "openrouter";
      saveState();
      updateModeIndicator();
      showStatus("#settings-status", "Đã xóa API Key, quay về Chế độ mẫu (offline).", "warn");
    });
    $("#reset-data-btn").addEventListener("click", () => {
      if (!confirm("Khôi phục toàn bộ bộ thẻ, lịch sử thi và chat về dữ liệu mẫu ban đầu?")) return;
      const keepKey = state.settings.apiKey;
      state = buildInitialState();
      state.settings.apiKey = keepKey;
      saveState();
      populateDeckSelects();
      renderDashboard();
      rebuildFlashcardQueue();
      renderChat();
      closeSettings();
    });

    // Flashcards
    $("#flashcard").addEventListener("click", (e) => {
      if (e.target.closest("button")) return;
      $("#flashcard").classList.toggle("flipped");
    });
    $("#fc-deck-select").addEventListener("change", rebuildFlashcardQueue);
    $("#fc-only-due").addEventListener("change", rebuildFlashcardQueue);
    $("#fc-show-pinyin").addEventListener("change", () => {
      $("#fc-pinyin").classList.toggle("hidden-text", !$("#fc-show-pinyin").checked);
    });
    $("#fc-speak-btn").addEventListener("click", (e) => {
      e.stopPropagation();
      if (fcQueue[fcIndex]) speakChinese(fcQueue[fcIndex].hanzi);
    });
    $("#fc-speak-slow-btn").addEventListener("click", (e) => {
      e.stopPropagation();
      if (fcQueue[fcIndex]) speakChinese(fcQueue[fcIndex].hanzi, 0.65);
    });
    $("#fc-mp3-btn").addEventListener("click", (e) => {
      e.stopPropagation();
      if (fcQueue[fcIndex]?.audio) toggleCardMp3(fcQueue[fcIndex].audio);
    });
    $("#fc-speak-back-btn").addEventListener("click", (e) => {
      e.stopPropagation();
      if (fcQueue[fcIndex]) speakChinese(fcQueue[fcIndex].exampleCn || fcQueue[fcIndex].hanzi);
    });
    $$("#fc-rating-bar [data-rate]").forEach((btn) =>
      btn.addEventListener("click", () => rateCurrentCard(Number(btn.dataset.rate)))
    );
    $("#fc-prev-btn").addEventListener("click", () => {
      fcIndex -= 1;
      renderCurrentFlashcard();
    });
    $("#fc-next-btn").addEventListener("click", () => {
      fcIndex += 1;
      renderCurrentFlashcard();
    });
    $("#fc-shuffle-btn").addEventListener("click", () => {
      fcQueue = shuffle(fcQueue);
      fcIndex = 0;
      renderCurrentFlashcard();
    });
    $("#fc-review-all-btn").addEventListener("click", () => {
      $("#fc-only-due").checked = false;
      rebuildFlashcardQueue();
    });

    // Keyboard shortcuts on Flashcard view
    document.addEventListener("keydown", (e) => {
      if (currentView !== "flashcards" || !$("#settings-modal").hidden) return;
      if (["INPUT", "TEXTAREA", "SELECT"].includes(document.activeElement.tagName)) return;
      if (e.code === "Space") {
        e.preventDefault();
        $("#flashcard").classList.toggle("flipped");
      } else if (["1", "2", "3", "4"].includes(e.key)) {
        rateCurrentCard(Number(e.key));
      } else if (e.key === "ArrowRight") {
        fcIndex += 1;
        renderCurrentFlashcard();
      } else if (e.key === "ArrowLeft") {
        fcIndex -= 1;
        renderCurrentFlashcard();
      }
    });

    // Import
    const dz = $("#dropzone");
    const fileInput = $("#file-input");
    $("#pick-file-btn").addEventListener("click", (e) => {
      e.stopPropagation();
      fileInput.click();
    });
    dz.addEventListener("click", () => fileInput.click());
    dz.addEventListener("dragover", (e) => {
      e.preventDefault();
      dz.classList.add("dragover");
    });
    dz.addEventListener("dragleave", () => dz.classList.remove("dragover"));
    dz.addEventListener("drop", (e) => {
      e.preventDefault();
      dz.classList.remove("dragover");
      if (e.dataTransfer.files[0]) handleFileUpload(e.dataTransfer.files[0]);
    });
    fileInput.addEventListener("change", () => {
      if (fileInput.files[0]) handleFileUpload(fileInput.files[0]);
      fileInput.value = "";
    });
    $("#load-demo-file-btn").addEventListener("click", () => {
      $("#paste-input").value = window.HSK2_DEMO_IMPORT_TEXT;
      $("#import-deck-name").value = "Bài mẫu — Đồ vật & Công sở";
      importedPreview = parseStructuredText(window.HSK2_DEMO_IMPORT_TEXT);
      renderImportPreview();
      showStatus("#import-status", `Đã nạp thử 6 từ HSK 2 mẫu! Bấm "Lưu bộ thẻ" bên phải để thêm vào kho Flashcard & Tạo đề.`, "ok");
    });
    $("#parse-btn").addEventListener("click", async () => {
      const txt = $("#paste-input").value.trim();
      if (!txt) {
        if (lastUploadedFile) {
          await handleFileUpload(lastUploadedFile);
          return;
        }
        showStatus("#import-status", "Bạn hãy tải file hoặc dán nội dung từ vựng trước nhé.", "warn");
        return;
      }
      const parsed = parseStructuredText(txt);
      if (parsed.length) {
        importedPreview = parsed;
        renderImportPreview();
        showStatus("#import-status", `Đã tách thành công ${parsed.length} thẻ từ văn bản!`, "ok");
      } else if (isAIConfigured()) {
        try {
          await extractWithAI([{ text: txt }], "Văn bản đã dán");
        } catch (err) {
          showStatus("#import-status", err.message, "error");
        }
      } else {
        showStatus(
          "#import-status",
          "Chưa tách được theo định dạng cột (hán tự | pinyin | nghĩa). Bạn có thể bấm \"Nạp thử file mẫu HSK 2\" hoặc kết nối OpenRouter/Groq/Ollama trong Cài đặt.",
          "warn"
        );
      }
    });
    $("#save-imported-btn").addEventListener("click", saveImportedDeck);
    $("#stop-extract-btn").addEventListener("click", () => {
      cancelExtractRequested = true;
    });
    $("#apply-bulk-folder-btn").addEventListener("click", () => {
      const targetFid = $("#bulk-folder-select").value;
      if (!targetFid || !importedPreview.length) return;
      importedPreview.forEach((c) => { c.folderId = targetFid; });
      renderImportPreview();
    });
    $("#import-deck-name").addEventListener("input", () => {
      if (importedPreview.length) updatePreviewRouteSummary();
    });

    // Quiz
    $("#start-quiz-btn").addEventListener("click", () => {
      $("#quiz-status").hidden = true;
      const deckId = $("#quiz-deck-select").value;
      const count = Number($("#quiz-count-select").value);
      const mode = $("#quiz-mode-select").value;
      const deck = state.decks.find((d) => d.id === deckId);
      const label = deck ? deck.name : "Tất cả bộ thẻ";
      const qs = makeOfflineQuiz(deckId, count, mode);
      startQuiz(qs, label, MODE_LABELS[mode] || mode);
    });
    $("#stop-ai-quiz-btn").addEventListener("click", () => {
      cancelAiQuizRequested = true;
    });
    $("#start-ai-quiz-btn").addEventListener("click", async () => {
      if (!isAIConfigured()) {
        showStatus(
          "#quiz-status",
          "Chức năng \"Tạo đề nâng cao bằng AI\" cần kết nối OpenRouter, Groq, Ollama hoặc Gemini (trong mục Cài đặt). Hiện tại bạn hãy bấm \"Tạo đề 60 câu ngay (Offline)\" để thử ngay nhé!",
          "warn"
        );
        return;
      }
      const deckId = $("#quiz-deck-select").value;
      const count = Number($("#quiz-count-select").value);
      const mode = $("#quiz-mode-select").value;
      const deck = state.decks.find((d) => d.id === deckId);
      const label = deck ? deck.name : "Tất cả bộ thẻ";

      const progWrap = $("#quiz-gen-progress");
      const progLabel = $("#quiz-gen-label");
      const progStats = $("#quiz-gen-stats");
      const progFill = $("#quiz-gen-fill");
      const stopBtn = $("#stop-ai-quiz-btn");
      const aiBtn = $("#start-ai-quiz-btn");
      const offBtn = $("#start-quiz-btn");

      cancelAiQuizRequested = false;
      progWrap.hidden = false;
      stopBtn.hidden = false;
      aiBtn.disabled = true;
      offBtn.disabled = true;
      $("#quiz-status").hidden = true;
      progFill.style.width = "0%";

      const startedAt = Date.now();
      let latestDone = 0;
      const updateTimerText = () => {
        const elapsed = Math.max(0.1, (Date.now() - startedAt) / 1000);
        const speed = latestDone / elapsed;
        progStats.textContent = `${elapsed.toFixed(1)}s · ${latestDone}/${count} câu · ${speed.toFixed(2)} câu/giây`;
      };
      updateTimerText();
      const timer = setInterval(updateTimerText, 400);

      try {
        const { questions, lastError, cancelled } = await makeAIQuiz(deckId, count, mode, (p) => {
          latestDone = p.done;
          const pct = Math.min(100, Math.round((p.done / p.total) * 100));
          const secName = p.section === "listening" ? "🎧 Bài nghe" : "📖 Bài đọc";
          progLabel.textContent = `Đợt ${p.batchIdx}/${p.totalBatches} (${secName}) · Đang biên soạn bằng ${activeProviderLabel()}...`;
          progFill.style.width = `${Math.max(4, pct)}%`;
          updateTimerText();
        });

        clearInterval(timer);
        const totalElapsed = ((Date.now() - startedAt) / 1000).toFixed(1);
        const finalSpeed = (questions.length / Math.max(0.1, Number(totalElapsed))).toFixed(2);

        if (lastError) {
          showStatus("#quiz-status", `⚠ Đã tạo được ${questions.length} câu trong ${totalElapsed}s (${finalSpeed} câu/giây) trước khi gặp lỗi: ${lastError.message}`, "warn");
        } else if (cancelled) {
          showStatus("#quiz-status", `⏹ Đã dừng sau ${totalElapsed}s — vào làm ngay ${questions.length} câu đã tạo (${finalSpeed} câu/giây)!`, "warn");
        } else {
          $("#quiz-status").hidden = true;
        }
        startQuiz(questions, label, `AI (${questions.length} câu · ${totalElapsed}s)`);
      } catch (err) {
        clearInterval(timer);
        showStatus("#quiz-status", err.message, "error");
      } finally {
        clearInterval(timer);
        progWrap.hidden = true;
        stopBtn.hidden = true;
        aiBtn.disabled = false;
        offBtn.disabled = false;
        cancelAiQuizRequested = false;
      }
    });
    $("#quiz-count-select").addEventListener("change", () => {
      syncS4SetupCounts();
    });
    syncS4SetupCounts();

    // STUDY4 Setup Tabs
    $$(".s4-tab").forEach((tab) => {
      tab.addEventListener("click", () => {
        s4SetupMode = tab.dataset.s4mode;
        $$(".s4-tab").forEach((t) => t.classList.toggle("active", t === tab));
        const body = $("#s4-panel-config");
        const lib = $("#exam-library-panel");
        if (s4SetupMode === "library") {
          body.hidden = true;
          if (lib) lib.hidden = false;
        } else {
          body.hidden = false;
          if (lib) lib.hidden = false;
          const isFull = s4SetupMode === "full";
          $("#s4-check-listening").checked = true;
          $("#s4-check-reading").checked = true;
          if (isFull) {
            $("#quiz-count-select").value = "60";
            $("#quiz-mode-select").value = "hsk_full";
            $("#quiz-time-select").value = "50";
            $("#start-quiz-btn").textContent = "BẮT ĐẦU FULL TEST";
          } else {
            $("#start-quiz-btn").textContent = "LUYỆN TẬP";
          }
          syncS4SetupCounts();
        }
      });
    });

    const syncPartChecks = () => {
      const l = $("#s4-check-listening").checked;
      const r = $("#s4-check-reading").checked;
      if (l && r) $("#quiz-mode-select").value = "hsk_full";
      else if (l && !r) $("#quiz-mode-select").value = "listening_only";
      else if (!l && r) $("#quiz-mode-select").value = "reading_only";
    };
    $("#s4-check-listening")?.addEventListener("change", syncPartChecks);
    $("#s4-check-reading")?.addEventListener("change", syncPartChecks);

    // Pre-test Audio Check (synced with BIGBANG intro audio!)
    $("#s4-volume-slider")?.addEventListener("input", (e) => {
      const v = Number(e.target.value);
      s4AudioVolume = v / 100;
      $("#s4-volume-pct").textContent = `${v}%`;
      const audioEl = $("#s4-bgm-audio");
      if (audioEl) audioEl.volume = s4AudioVolume;
    });
    $("#s4-audio-test-btn")?.addEventListener("click", () => {
      const audioEl = $("#s4-bgm-audio");
      if (audioEl && audioEl.src) {
        if (audioEl.paused) {
          audioEl.volume = s4AudioVolume;
          audioEl.play().catch(() => {});
        } else {
          audioEl.pause();
        }
        return;
      }
      playRandomBigbangIntro();
    });
    $("#s4-audio-start-btn")?.addEventListener("click", launchS4Exam);
    $("#s4-bgm-shuffle-btn")?.addEventListener("click", playRandomBigbangIntro);
    $("#s4-bgm-stop-btn")?.addEventListener("click", stopBigbangIntro);
    $("#s4-bgm-pick-btn")?.addEventListener("click", () => {
      $("#s4-bgm-file-input")?.click();
    });
    $("#s4-bgm-file-input")?.addEventListener("change", (e) => {
      const files = Array.from(e.target.files || []);
      if (!files.length) return;
      userBgmTracks.forEach((t) => { if (t.url) URL.revokeObjectURL(t.url); });
      userBgmTracks = files.map((f) => ({
        title: f.name.replace(/\.[^.]+$/, ""),
        url: URL.createObjectURL(f)
      }));
      lastBigbangIdx = -1;
      playRandomBigbangIntro();
      e.target.value = "";
    });

    // Full-screen STUDY4 Runner Controls
    $("#s4-exit-btn")?.addEventListener("click", () => {
      if (!confirm("Thoát bài thi hiện tại? Tiến độ làm bài sẽ không được lưu.")) return;
      stopS4Timer();
      if ("speechSynthesis" in window) window.speechSynthesis.cancel();
      activeQuiz = null;
      $("#s4-exam-overlay").hidden = true;
      $("#quiz-config").hidden = false;
      if ($("#exam-library-panel")) $("#exam-library-panel").hidden = false;
    });
    $("#s4-submit-btn")?.addEventListener("click", () => {
      if (!activeQuiz) return;
      const unans = activeQuiz.userAnswers.filter((x) => x === null).length;
      const msg = unans > 0
        ? `Còn ${unans} câu chưa chọn đáp án. Bạn vẫn muốn nộp bài ngay?`
        : "Nộp bài và xem kết quả ngay?";
      if (!confirm(msg)) return;
      submitS4Exam();
    });
    $("#s4-play-btn")?.addEventListener("click", () => {
      if (activeQuiz) speakS4(activeQuiz.questions[activeQuiz.index].speak);
    });
    $("#s4-tool-audio")?.addEventListener("click", () => {
      if (activeQuiz) speakS4(activeQuiz.questions[activeQuiz.index].speak);
    });
    $("#s4-tool-pinyin")?.addEventListener("click", (e) => {
      s4ShowPinyin = !s4ShowPinyin;
      $("#s4-exam-overlay").classList.toggle("hide-pinyin", !s4ShowPinyin);
      e.currentTarget.classList.toggle("active", s4ShowPinyin);
    });
    $("#s4-tool-bookmark")?.addEventListener("click", () => {
      if (!activeQuiz) return;
      activeQuiz.flagged[activeQuiz.index] = !activeQuiz.flagged[activeQuiz.index];
      renderS4Sidebar();
      renderS4Question();
    });
    $("#s4-prev-btn")?.addEventListener("click", () => {
      if (!activeQuiz || activeQuiz.index <= 0) return;
      activeQuiz.index -= 1;
      renderS4Sidebar();
      renderS4Question();
    });
    $("#s4-next-btn")?.addEventListener("click", () => {
      if (!activeQuiz) return;
      if (activeQuiz.index >= activeQuiz.questions.length - 1) {
        submitS4Exam();
      } else {
        activeQuiz.index += 1;
        renderS4Sidebar();
        renderS4Question();
      }
    });
    $("#s4-toggle-sidebar-btn")?.addEventListener("click", () => {
      $("#s4-sidebar").classList.toggle("collapsed");
    });

    // In-app PDF viewer modal
    $("#close-pdf-viewer-btn")?.addEventListener("click", closePdfViewer);
    $("#pdf-viewer-modal")?.addEventListener("click", (e) => {
      if (e.target.id === "pdf-viewer-modal") closePdfViewer();
    });
    $("#quiz-speak-btn").addEventListener("click", () => {
      if (activeQuiz) speakChinese(activeQuiz.questions[activeQuiz.index].speak);
    });
    $("#quiz-speak-slow-btn").addEventListener("click", () => {
      if (activeQuiz) speakChinese(activeQuiz.questions[activeQuiz.index].speak, 0.65);
    });
    $("#quiz-next-btn").addEventListener("click", () => {
      if (!activeQuiz) return;
      if (activeQuiz.index >= activeQuiz.questions.length - 1) finishQuiz();
      else {
        activeQuiz.index += 1;
        renderQuizQuestion();
      }
    });
    $("#quiz-quit-btn").addEventListener("click", () => {
      activeQuiz = null;
      $("#quiz-active").hidden = true;
      $("#quiz-config").hidden = false;
      if ($("#exam-library-panel")) $("#exam-library-panel").hidden = false;
    });
    $("#quiz-new-btn").addEventListener("click", () => {
      activeQuiz = null;
      $("#quiz-result").hidden = true;
      $("#quiz-config").hidden = false;
      if ($("#exam-library-panel")) $("#exam-library-panel").hidden = false;
    });

    // Tutor
    $("#chat-form").addEventListener("submit", (e) => {
      e.preventDefault();
      handleTutorSend($("#chat-input").value);
    });
    $("#chat-attach-btn")?.addEventListener("click", () => $("#chat-file-input")?.click());
    $("#chat-file-input")?.addEventListener("change", (e) => {
      addChatFiles(e.target.files);
      e.target.value = "";
    });
    $("#chat-input")?.addEventListener("paste", (e) => {
      const files = Array.from(e.clipboardData?.files || []);
      if (files.length) {
        e.preventDefault();
        addChatFiles(files);
      }
    });
    $$("#quick-prompts .chip").forEach((chip) =>
      chip.addEventListener("click", () => handleTutorSend(chip.dataset.prompt))
    );
    $("#tutor-clear-btn").addEventListener("click", () => {
      state.chatHistory = [buildInitialState().chatHistory[0]];
      pendingChatAttachments = [];
      renderChatAttachments();
      saveState();
      renderChat();
    });

    // Right-side Docked AI Tutor Panel (open by default on desktop)
    if (window.innerWidth >= 1100) {
      document.body.classList.add("right-ai-open");
    }
    renderChat();
    $("#right-ai-fab")?.addEventListener("click", () => {
      document.body.classList.add("right-ai-open");
      renderChat();
      $("#right-ai-input")?.focus();
    });
    $("#right-ai-close-btn")?.addEventListener("click", () => {
      document.body.classList.remove("right-ai-open");
    });
    $("#right-ai-clear-btn")?.addEventListener("click", () => {
      state.chatHistory = [buildInitialState().chatHistory[0]];
      pendingChatAttachments = [];
      renderChatAttachments();
      saveState();
      renderChat();
    });
    $("#right-ai-attach-btn")?.addEventListener("click", () => $("#right-ai-file-input")?.click());
    $("#right-ai-file-input")?.addEventListener("change", (e) => {
      addChatFiles(e.target.files);
      e.target.value = "";
    });
    $("#right-ai-input")?.addEventListener("paste", (e) => {
      const files = Array.from(e.clipboardData?.files || []);
      if (files.length) {
        e.preventDefault();
        addChatFiles(files);
      }
    });
    $("#right-ai-form")?.addEventListener("submit", (e) => {
      e.preventDefault();
      handleTutorSend($("#right-ai-input").value);
    });
    $("#right-ai-ask-card-btn")?.addEventListener("click", () => {
      const card = fcQueue && fcQueue[fcIndex];
      if (currentView === "flashcards" && card) {
        handleTutorSend(
          `Giải thích chi tiết từ "${card.hanzi}" (${card.pinyin} — ${card.meaningVi}): cách dùng, 3 câu ví dụ kèm Pinyin La tinh và nghĩa tiếng Việt, các cụm từ hay đi kèm.`
        );
      } else {
        handleTutorSend("Gợi ý cách học và nhớ nhanh từ vựng HSK hôm nay kèm ví dụ Pinyin La tinh và nghĩa tiếng Việt.");
      }
    });
    $$(".right-ai-quick [data-rprompt]").forEach((chip) => {
      chip.addEventListener("click", () => handleTutorSend(chip.dataset.rprompt));
    });
  }

  document.addEventListener("DOMContentLoaded", init);
})();
