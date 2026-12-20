const STORAGE_KEY = "skill_swap_uqu_state_v1";

const I18N = {
  en: {
    skipToContent: "Skip to main content",
    brandTitle: "Skill Swap",
    brandSub: "Umm Al-Qura · HCI 2011",
    navDiscover: "Discover",
    navRequests: "Requests",
    navSchedule: "My schedule",
    navProfile: "Profile",
    navAuth: "Sign in / Sign up",
    highContrast: "High contrast",
    youTeach: "You teach",
    youWant: "You want",
    kpiPeers: "peers available",
    kpiSkills: "skills on offer",
    kpiCost: "riyals, always",
    statPending: "Awaiting confirmation",
    statConfirmed: "Confirmed sessions",
    statMutual: "Mutual matches",
    statHours: "Exchange hours",
    hesitationTitle: "Need a faster match?",
    hesitationBody: "We detected a pause while browsing. Try clearing extra filters or checking Mutual matches.",
    resetFilters: "Reset filters",
    findPeer: "Find a peer",
    clear: "Clear",
    searchLabel: "Search peers or skills",
    skillCategory: "Skill they teach",
    catAll: "All",
    catTech: "Tech",
    catDesign: "Design",
    catLang: "Languages",
    catCreative: "Creative",
    catAcademic: "Academic",
    catLife: "Life skills",
    fewerFilters: "Fewer filters",
    moreFilters: "More filters",
    freeOn: "Free on",
    anyDay: "Any day",
    sessionMode: "Session format",
    anyMode: "Any format",
    onCampus: "On campus",
    online: "Online",
    mutualOnly: "Mutual matches only",
    peersOnCampus: "Peers on campus",
    mutualMatch: "Mutual match",
    requestSwap: "Request swap",
    requestsTitle: "Swap requests",
    requestsSub: "Manage incoming peer requests and track outgoing swaps awaiting confirmation.",
    received: "Received",
    sent: "Sent",
    accept: "Accept",
    decline: "Decline",
    awaitingConfirmation: "Awaiting confirmation",
    confirmed: "Confirmed",
    declined: "Declined",
    scheduleTitle: "My schedule & slot booking",
    scheduleSub: "Select an available slot with automatic conflict detection and unified booking states.",
    legendAvailable: "Available",
    legendSelected: "Selected",
    legendBooked: "Booked",
    weeklySlots: "Weekly slots",
    bookingSummary: "Booking summary",
    choosePeer: "Peer",
    skillToLearn: "Skill to exchange",
    noSlotSelected: "No slot selected yet.",
    confirmBooking: "Confirm booking",
    upcomingSessions: "Scheduled sessions",
    profileTitle: "Student profile",
    profileSub: "Update your academic details, teaching skills, learning goals, and accessibility settings.",
    fullName: "Full name",
    majorYear: "Major & year",
    teachInputLabel: "Skills you teach (comma-separated)",
    wantInputLabel: "Skills you want to learn (comma-separated)",
    bioLabel: "Short bio",
    saveProfile: "Save profile",
    resetDemo: "Reset sample data",
    signIn: "Sign in",
    signUp: "Create account",
    authTitle: "Umm Al-Qura University Account",
    authSub: "Sign in with your university email or create a new skill-swap profile.",
    universityEmail: "University email",
    password: "Password",
    preferredSlot: "Preferred time slot",
    noteLabel: "Message to peer",
    cancel: "Cancel",
    sendRequest: "Send request",
    conflictError: "Conflict detected: You already have a session booked in this slot."
  },
  ar: {
    skipToContent: "تخطي إلى المحتوى الرئيسي",
    brandTitle: "تبادل المهارات",
    brandSub: "جامعة أم القرى · HCI 2011",
    navDiscover: "اكتشف",
    navRequests: "الطلبات",
    navSchedule: "جدولي",
    navProfile: "الملف الشخصي",
    navAuth: "تسجيل الدخول / إنشاء حساب",
    highContrast: "تباين عالٍ",
    youTeach: "تدرّسين",
    youWant: "تريدين تعلّمه",
    kpiPeers: "زملاء متاحون",
    kpiSkills: "مهارات معروضة",
    kpiCost: "ريال، دائماً",
    statPending: "بانتظار التأكيد",
    statConfirmed: "جلسات مؤكدة",
    statMutual: "تطابقات متبادلة",
    statHours: "ساعات التبادل",
    hesitationTitle: "تحتاجين مطابقة أسرع؟",
    hesitationBody: "لاحظنا توقفاً أثناء التصفح. جرّبي مسح الفلاتر الإضافية أو تفعيل التطابق المتبادل.",
    resetFilters: "إعادة ضبط الفلاتر",
    findPeer: "ابحثي عن زميل",
    clear: "مسح",
    searchLabel: "ابحثي بالاسم أو المهارة",
    skillCategory: "المهارة التي يدرّسها",
    catAll: "الكل",
    catTech: "تقنية",
    catDesign: "تصميم",
    catLang: "لغات",
    catCreative: "إبداع",
    catAcademic: "أكاديمي",
    catLife: "مهارات حياتية",
    fewerFilters: "فلاتر أقل",
    moreFilters: "فلاتر إضافية",
    freeOn: "متاح في",
    anyDay: "أي يوم",
    sessionMode: "نوع الجلسة",
    anyMode: "أي صيغة",
    onCampus: "حضوري في الحرم",
    online: "عن بُعد",
    mutualOnly: "التطابقات المتبادلة فقط",
    peersOnCampus: "الزملاء في الحرم الجامعي",
    mutualMatch: "تطابق متبادل",
    requestSwap: "طلب تبادل",
    requestsTitle: "طلبات التبادل",
    requestsSub: "أديري الطلبات الواردة وتابعي الطلبات المرسلة بانتظار التأكيد.",
    received: "الواردة",
    sent: "المرسلة",
    accept: "قبول",
    decline: "رفض",
    awaitingConfirmation: "بانتظار التأكيد",
    confirmed: "مؤكدة",
    declined: "مرفوضة",
    scheduleTitle: "جدولي وحجز المواعيد",
    scheduleSub: "اختاري موعداً متاحاً مع كشف تلقائي للتعارض وحالة حجز موحّدة.",
    legendAvailable: "متاح",
    legendSelected: "محدد",
    legendBooked: "محجوز",
    weeklySlots: "المواعيد الأسبوعية",
    bookingSummary: "ملخص الحجز",
    choosePeer: "الزميل",
    skillToLearn: "المهارة المراد تبادلها",
    noSlotSelected: "لم يتم اختيار موعد بعد.",
    confirmBooking: "تأكيد الحجز",
    upcomingSessions: "الجلسات المجدولة",
    profileTitle: "الملف الشخصي للطالب",
    profileSub: "حدّثي بياناتك الأكاديمية، مهاراتك، أهداف التعلّم، وإعدادات الوصول.",
    fullName: "الاسم الكامل",
    majorYear: "التخصص والسنة الدراسية",
    teachInputLabel: "المهارات التي تدرّسينها (مفصولة بفاصلة)",
    wantInputLabel: "المهارات التي تريدين تعلّمها (مفصولة بفاصلة)",
    bioLabel: "نبذة مختصرة",
    saveProfile: "حفظ الملف الشخصي",
    resetDemo: "استعادة البيانات التجريبية",
    signIn: "تسجيل الدخول",
    signUp: "إنشاء حساب",
    authTitle: "حساب جامعة أم القرى",
    authSub: "سجّلي الدخول ببريدك الجامعي أو أنشئي ملفاً جديداً لتبادل المهارات.",
    universityEmail: "البريد الجامعي",
    password: "كلمة المرور",
    preferredSlot: "الموعد المفضّل",
    noteLabel: "رسالة للزميل",
    cancel: "إلغاء",
    sendRequest: "إرسال الطلب",
    conflictError: "تنبيه تعارض: لديكِ جلسة محجوزة بالفعل في هذا الموعد."
  }
};

const DEFAULT_STATE = {
  lang: "en",
  highContrast: false,
  activeRoute: "discover",
  reqTab: "received",
  authMode: "login",
  user: {
    name: "Elaf Mohammed",
    major: "AI & Computer Science · Year 2",
    email: "s446017076@uqu.edu.sa",
    signedIn: true,
    teach: ["Python", "Figma & UI design"],
    want: ["Public speaking", "Photography", "Statistics"],
    bio: "CS & AI student interested in accessible interfaces, data analysis, and peer learning."
  },
  peers: [
    {
      id: "p1",
      name: "Reem Alharbi",
      initials: "RA",
      major: "Design & Art · Year 3",
      category: "Design",
      rating: 4.9,
      swaps: 23,
      teach: ["Photography", "Arabic calligraphy"],
      want: ["Figma & UI design", "IELTS English"],
      days: ["Sun", "Mon", "Tue", "Wed", "Thu"],
      mode: "On campus"
    },
    {
      id: "p2",
      name: "Nouf Alshehri",
      initials: "NA",
      major: "Medicine · Year 5",
      category: "Academic",
      rating: 4.9,
      swaps: 18,
      teach: ["IELTS English", "Statistics"],
      want: ["Excel & data", "Figma & UI design"],
      days: ["Sun", "Wed", "Thu"],
      mode: "Online"
    },
    {
      id: "p3",
      name: "Sara Alqahtani",
      initials: "SA",
      major: "Media & Communication · Year 4",
      category: "Life skills",
      rating: 4.8,
      swaps: 15,
      teach: ["Public speaking", "Storytelling"],
      want: ["Python", "Data visualization"],
      days: ["Mon", "Tue", "Thu"],
      mode: "On campus"
    },
    {
      id: "p4",
      name: "Dana Alzahrani",
      initials: "DZ",
      major: "Software Engineering · Year 3",
      category: "Tech",
      rating: 4.7,
      swaps: 12,
      teach: ["SQL & Databases", "Git workflows"],
      want: ["Photography", "Public speaking"],
      days: ["Tue", "Wed", "Thu"],
      mode: "Online"
    }
  ],
  slots: [
    "Sun 10:00 AM", "Sun 1:00 PM", "Mon 11:00 AM", "Mon 4:00 PM",
    "Tue 10:00 AM", "Tue 2:00 PM", "Wed 12:00 PM", "Thu 3:00 PM"
  ],
  selectedSlot: null,
  bookedSlots: ["Tue 2:00 PM"],
  sessions: [
    {
      id: "s1",
      peerName: "Nouf Alshehri",
      slot: "Tue 2:00 PM",
      skill: "Statistics ↔ Figma & UI design",
      status: "confirmed",
      hours: 1
    }
  ],
  requests: [
    {
      id: "r1",
      direction: "received",
      peerName: "Hassan Bukhari",
      major: "Computers & Info. Systems",
      skill: "Web development ↔ Python",
      slot: "Tue 1:00 PM",
      status: "awaiting"
    },
    {
      id: "r2",
      direction: "received",
      peerName: "Maha Alghamdi",
      major: "Business Administration",
      skill: "Excel ↔ Figma & UI design",
      slot: "Thu 3:00 PM",
      status: "awaiting"
    },
    {
      id: "r3",
      direction: "sent",
      peerName: "Reem Alharbi",
      major: "Design & Art",
      skill: "Photography ↔ Figma & UI design",
      slot: "Mon 11:00 AM",
      status: "awaiting"
    }
  ],
  filters: {
    search: "",
    category: "All",
    day: "Any",
    mode: "Any",
    mutualOnly: false
  }
};

let state = loadState();
let modalPeerId = null;
let hesitationTimer = null;

function loadState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return structuredClone(DEFAULT_STATE);
    return { ...structuredClone(DEFAULT_STATE), ...JSON.parse(raw) };
  } catch {
    return structuredClone(DEFAULT_STATE);
  }
}

function saveState() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
}

function t(key) {
  return I18N[state.lang]?.[key] ?? I18N.en[key] ?? key;
}

function announce(msg) {
  const el = document.getElementById("live-region");
  if (el) el.textContent = msg;
}

function toast(msg) {
  const container = document.getElementById("toast-container");
  const item = document.createElement("div");
  item.className = "toast";
  item.textContent = msg;
  container.appendChild(item);
  setTimeout(() => item.remove(), 3200);
}

function isMutualMatch(peer) {
  const teachesWanted = peer.teach.some((s) =>
    state.user.want.some((w) => w.toLowerCase() === s.toLowerCase())
  );
  const wantsTaught = peer.want.some((s) =>
    state.user.teach.some((u) => u.toLowerCase() === s.toLowerCase())
  );
  return teachesWanted || wantsTaught;
}

function applyLocaleAndTheme() {
  const isAr = state.lang === "ar";
  document.documentElement.lang = isAr ? "ar" : "en";
  document.documentElement.dir = isAr ? "rtl" : "ltr";
  document.getElementById("lang-label").textContent = isAr ? "English" : "العربية";

  document.body.classList.toggle("high-contrast", Boolean(state.highContrast));
  const hcBtn = document.getElementById("hc-toggle-btn");
  hcBtn.setAttribute("aria-pressed", String(Boolean(state.highContrast)));

  document.querySelectorAll("[data-i18n]").forEach((el) => {
    const key = el.getAttribute("data-i18n");
    el.textContent = t(key);
  });

  const disclosureBody = document.getElementById("disclosure-body");
  const isCollapsed = disclosureBody.classList.contains("collapsed");
  document.getElementById("disclosure-toggle").firstElementChild.textContent =
    isCollapsed ? t("moreFilters") : t("fewerFilters");
}

function setRoute(route) {
  state.activeRoute = route;
  saveState();

  document.querySelectorAll(".nav-btn").forEach((btn) => {
    btn.classList.toggle("active", btn.dataset.route === route);
  });
  document.querySelectorAll(".view").forEach((view) => {
    view.classList.toggle("active", view.id === `view-${route}`);
  });
  announce(route);
}

function renderKPIs() {
  const teachChips = document.getElementById("header-teach-chips");
  const wantChips = document.getElementById("header-want-chips");
  teachChips.innerHTML = state.user.teach.map((s) => `<span class="chip">${escapeHtml(s)}</span>`).join("");
  wantChips.innerHTML = state.user.want.map((s) => `<span class="chip">${escapeHtml(s)}</span>`).join("");

  const allSkills = new Set();
  state.peers.forEach((p) => p.teach.forEach((s) => allSkills.add(s)));

  document.getElementById("kpi-peers").textContent = String(state.peers.length);
  document.getElementById("kpi-skills").textContent = String(allSkills.size);

  const pendingCount = state.requests.filter((r) => r.status === "awaiting").length;
  const confirmedCount = state.sessions.length;
  const mutualCount = state.peers.filter(isMutualMatch).length;
  const totalHours = state.sessions.reduce((acc, s) => acc + (s.hours || 1), 0);

  document.getElementById("dash-pending-count").textContent = String(pendingCount);
  document.getElementById("dash-confirmed-count").textContent = String(confirmedCount);
  document.getElementById("dash-mutual-count").textContent = String(mutualCount);
  document.getElementById("dash-hours-count").textContent = `${totalHours}h`;

  const incomingPending = state.requests.filter((r) => r.direction === "received" && r.status === "awaiting").length;
  document.getElementById("requests-badge").textContent = String(incomingPending);
}

function renderPeers() {
  const { search, category, day, mode, mutualOnly } = state.filters;
  const q = search.trim().toLowerCase();

  const filtered = state.peers.filter((peer) => {
    const matchesCat = category === "All" || peer.category === category;
    const matchesDay = day === "Any" || peer.days.includes(day);
    const matchesMode = mode === "Any" || peer.mode === mode;
    const matchesMutual = !mutualOnly || isMutualMatch(peer);
    const matchesSearch =
      !q ||
      peer.name.toLowerCase().includes(q) ||
      peer.major.toLowerCase().includes(q) ||
      peer.teach.some((s) => s.toLowerCase().includes(q)) ||
      peer.want.some((s) => s.toLowerCase().includes(q));
    return matchesCat && matchesDay && matchesMode && matchesMutual && matchesSearch;
  });

  document.getElementById("peers-count-label").textContent = `${filtered.length} ${t("kpiPeers").split(" ")[0]}`;

  const grid = document.getElementById("peers-grid");
  if (!filtered.length) {
    grid.innerHTML = `<div class="card">${state.lang === "ar" ? "لا توجد نتائج مطابقة للفلاتر الحالية." : "No peers match the active filters."}</div>`;
    return;
  }

  grid.innerHTML = filtered
    .map((peer) => {
      const mutual = isMutualMatch(peer);
      return `
        <article class="peer-card">
          <div class="peer-top">
            <div class="avatar">${escapeHtml(peer.initials)}</div>
            <div>
              <h3 class="peer-name">${escapeHtml(peer.name)}</h3>
              <div class="peer-meta">${escapeHtml(peer.major)} · ★ ${peer.rating} · ${peer.swaps} swaps</div>
            </div>
          </div>
          ${mutual ? `<div class="mutual-pill">⇄ ${t("mutualMatch")}</div>` : ""}
          <div>
            <div class="field-label">${t("youTeach").replace("You teach", "Teaches")}</div>
            <div class="skill-tags">
              ${peer.teach.map((s) => {
                const isHit = state.user.want.some((w) => w.toLowerCase() === s.toLowerCase());
                return `<span class="skill-tag ${isHit ? "match" : ""}">${isHit ? "✓ " : ""}${escapeHtml(s)}</span>`;
              }).join("")}
            </div>
          </div>
          <div>
            <div class="field-label">${t("youWant").replace("You want", "Wants to learn")}</div>
            <div class="skill-tags">
              ${peer.want.map((s) => `<span class="skill-tag">${escapeHtml(s)}</span>`).join("")}
            </div>
          </div>
          <div class="peer-footer">
            <span>${peer.days.join(", ")} · ${escapeHtml(peer.mode)}</span>
            <button type="button" class="btn btn-primary btn-sm open-swap-btn" data-peer-id="${peer.id}">${t("requestSwap")}</button>
          </div>
        </article>
      `;
    })
    .join("");

  grid.querySelectorAll(".open-swap-btn").forEach((btn) => {
    btn.addEventListener("click", () => openSwapModal(btn.dataset.peerId));
  });
}

function renderRequests() {
  const received = state.requests.filter((r) => r.direction === "received");
  const sent = state.requests.filter((r) => r.direction === "sent");
  document.getElementById("received-count").textContent = String(received.length);
  document.getElementById("sent-count").textContent = String(sent.length);

  document.querySelectorAll("[data-req-tab]").forEach((btn) => {
    btn.classList.toggle("active", btn.dataset.reqTab === state.reqTab);
  });

  const list = state.reqTab === "received" ? received : sent;
  const container = document.getElementById("requests-list");
  container.innerHTML = list
    .map((req) => {
      const statusLabel =
        req.status === "confirmed"
          ? t("confirmed")
          : req.status === "declined"
          ? t("declined")
          : t("awaitingConfirmation");
      return `
        <div class="request-item">
          <div>
            <strong>${escapeHtml(req.peerName)}</strong>
            <div class="peer-meta">${escapeHtml(req.major)} · ${escapeHtml(req.skill)} · ${escapeHtml(req.slot)}</div>
          </div>
          <div style="display:flex;gap:8px;align-items:center;">
            <span class="status-pill ${req.status === "confirmed" ? "confirmed" : ""}">${statusLabel}</span>
            ${
              req.direction === "received" && req.status === "awaiting"
                ? `<button type="button" class="btn btn-primary btn-sm" onclick="updateRequestStatus('${req.id}','confirmed')">${t("accept")}</button>
                   <button type="button" class="btn btn-secondary btn-sm" onclick="updateRequestStatus('${req.id}','declined')">${t("decline")}</button>`
                : ""
            }
          </div>
        </div>
      `;
    })
    .join("");
}

window.updateRequestStatus = function (id, status) {
  const req = state.requests.find((r) => r.id === id);
  if (!req) return;
  req.status = status;
  if (status === "confirmed") {
    state.bookedSlots.push(req.slot);
    state.sessions.push({
      id: `s_${Date.now()}`,
      peerName: req.peerName,
      slot: req.slot,
      skill: req.skill,
      status: "confirmed",
      hours: 1
    });
  }
  saveState();
  renderAll();
  toast(status === "confirmed" ? t("confirmed") : t("declined"));
};

function renderSchedule() {
  const matrix = document.getElementById("slots-matrix");
  matrix.innerHTML = state.slots
    .map((slot) => {
      const booked = state.bookedSlots.includes(slot);
      const selected = state.selectedSlot === slot;
      return `
        <button type="button"
          class="slot-btn ${booked ? "booked" : ""} ${selected ? "selected" : ""}"
          ${booked ? "disabled" : ""}
          data-slot="${escapeHtml(slot)}">
          ${escapeHtml(slot)}
        </button>
      `;
    })
    .join("");

  matrix.querySelectorAll(".slot-btn:not([disabled])").forEach((btn) => {
    btn.addEventListener("click", () => {
      state.selectedSlot = btn.dataset.slot;
      saveState();
      renderSchedule();
    });
  });

  const peerSelect = document.getElementById("booking-peer-select");
  peerSelect.innerHTML = state.peers.map((p) => `<option value="${escapeHtml(p.name)}">${escapeHtml(p.name)}</option>`).join("");

  const slotBox = document.getElementById("selected-slot-display");
  const conflictEl = document.getElementById("conflict-alert");

  if (!state.selectedSlot) {
    slotBox.textContent = t("noSlotSelected");
    conflictEl.classList.add("hidden");
  } else {
    slotBox.textContent = `${state.selectedSlot} — ${t("awaitingConfirmation")}`;
    const hasConflict = state.bookedSlots.includes(state.selectedSlot);
    conflictEl.textContent = t("conflictError");
    conflictEl.classList.toggle("hidden", !hasConflict);
  }

  const sessionsEl = document.getElementById("sessions-list");
  sessionsEl.innerHTML = state.sessions
    .map(
      (s) => `
      <div class="request-item">
        <div>
          <strong>${escapeHtml(s.peerName)}</strong>
          <div class="peer-meta">${escapeHtml(s.slot)} · ${escapeHtml(s.skill)}</div>
        </div>
        <span class="status-pill confirmed">${t("confirmed")}</span>
      </div>
    `
    )
    .join("");
}

function hydrateProfileForm() {
  document.getElementById("profile-name").value = state.user.name;
  document.getElementById("profile-major").value = state.user.major;
  document.getElementById("profile-teach").value = state.user.teach.join(", ");
  document.getElementById("profile-want").value = state.user.want.join(", ");
  document.getElementById("profile-bio").value = state.user.bio;
}

function hydrateAuthView() {
  const isSignup = state.authMode === "signup";
  document.getElementById("tab-login").classList.toggle("active", !isSignup);
  document.getElementById("tab-signup").classList.toggle("active", isSignup);
  document.getElementById("signup-extra-fields").classList.toggle("hidden", !isSignup);
  document.getElementById("auth-submit-btn").textContent = isSignup ? t("signUp") : t("signIn");

  const statusBox = document.getElementById("auth-status-box");
  statusBox.textContent = state.user.signedIn
    ? `${state.user.name} (${state.user.email})`
    : "";
}

function openSwapModal(peerId) {
  modalPeerId = peerId;
  const peer = state.peers.find((p) => p.id === peerId);
  if (!peer) return;

  document.getElementById("modal-peer-title").textContent = `${t("requestSwap")} · ${peer.name}`;
  const slotSelect = document.getElementById("modal-slot-select");
  slotSelect.innerHTML = state.slots
    .filter((s) => !state.bookedSlots.includes(s))
    .map((s) => `<option value="${escapeHtml(s)}">${escapeHtml(s)}</option>`)
    .join("");

  document.getElementById("swap-modal").showModal();
}

function resetHesitationTimer() {
  clearTimeout(hesitationTimer);
  hesitationTimer = setTimeout(() => {
    if (state.activeRoute === "discover") {
      document.getElementById("hesitation-banner").classList.remove("hidden");
    }
  }, 18000);
}

function escapeHtml(str) {
  return String(str)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
}

function renderAll() {
  applyLocaleAndTheme();
  renderKPIs();
  renderPeers();
  renderRequests();
  renderSchedule();
  hydrateProfileForm();
  hydrateAuthView();
}

function bindEvents() {
  document.querySelectorAll(".nav-btn").forEach((btn) => {
    btn.addEventListener("click", () => setRoute(btn.dataset.route));
  });

  document.getElementById("lang-toggle-btn").addEventListener("click", () => {
    state.lang = state.lang === "en" ? "ar" : "en";
    saveState();
    renderAll();
  });

  document.getElementById("hc-toggle-btn").addEventListener("click", () => {
    state.highContrast = !state.highContrast;
    saveState();
    renderAll();
  });

  document.getElementById("search-input").addEventListener("input", (e) => {
    state.filters.search = e.target.value;
    renderPeers();
  });

  document.querySelectorAll(".cat-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      document.querySelectorAll(".cat-btn").forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      state.filters.category = btn.dataset.cat;
      renderPeers();
    });
  });

  document.getElementById("disclosure-toggle").addEventListener("click", (e) => {
    const body = document.getElementById("disclosure-body");
    const collapsed = body.classList.toggle("collapsed");
    e.currentTarget.setAttribute("aria-expanded", String(!collapsed));
    document.getElementById("disclosure-icon").textContent = collapsed ? "⌄" : "⌃";
    applyLocaleAndTheme();
  });

  document.getElementById("day-filter").addEventListener("change", (e) => {
    state.filters.day = e.target.value;
    renderPeers();
  });

  document.getElementById("mode-filter").addEventListener("change", (e) => {
    state.filters.mode = e.target.value;
    renderPeers();
  });

  document.getElementById("mutual-only-checkbox").addEventListener("change", (e) => {
    state.filters.mutualOnly = e.target.checked;
    renderPeers();
  });

  const resetFilters = () => {
    state.filters = { search: "", category: "All", day: "Any", mode: "Any", mutualOnly: false };
    document.getElementById("search-input").value = "";
    document.getElementById("day-filter").value = "Any";
    document.getElementById("mode-filter").value = "Any";
    document.getElementById("mutual-only-checkbox").checked = false;
    document.querySelectorAll(".cat-btn").forEach((b) => b.classList.toggle("active", b.dataset.cat === "All"));
    document.getElementById("hesitation-banner").classList.add("hidden");
    renderPeers();
  };

  document.getElementById("clear-filters-btn").addEventListener("click", resetFilters);
  document.getElementById("reset-filters-banner-btn").addEventListener("click", resetFilters);

  document.querySelectorAll("[data-req-tab]").forEach((btn) => {
    btn.addEventListener("click", () => {
      state.reqTab = btn.dataset.reqTab;
      renderRequests();
    });
  });

  document.getElementById("confirm-slot-btn").addEventListener("click", () => {
    if (!state.selectedSlot || state.bookedSlots.includes(state.selectedSlot)) return;
    const peerName = document.getElementById("booking-peer-select").value;
    const skill = document.getElementById("booking-skill-input").value.trim() || "Skill swap";

    state.bookedSlots.push(state.selectedSlot);
    state.requests.unshift({
      id: `r_${Date.now()}`,
      direction: "sent",
      peerName,
      major: "Umm Al-Qura Peer",
      skill,
      slot: state.selectedSlot,
      status: "awaiting"
    });
    state.selectedSlot = null;
    saveState();
    renderAll();
    toast(t("awaitingConfirmation"));
  });

  document.getElementById("profile-form").addEventListener("submit", (e) => {
    e.preventDefault();
    state.user.name = document.getElementById("profile-name").value.trim() || state.user.name;
    state.user.major = document.getElementById("profile-major").value.trim() || state.user.major;
    state.user.teach = document.getElementById("profile-teach").value.split(",").map((s) => s.trim()).filter(Boolean);
    state.user.want = document.getElementById("profile-want").value.split(",").map((s) => s.trim()).filter(Boolean);
    state.user.bio = document.getElementById("profile-bio").value.trim();
    saveState();
    renderAll();
    toast(state.lang === "ar" ? "تم حفظ الملف الشخصي" : "Profile saved");
  });

  document.getElementById("reset-demo-btn").addEventListener("click", () => {
    localStorage.removeItem(STORAGE_KEY);
    state = structuredClone(DEFAULT_STATE);
    renderAll();
    toast(state.lang === "ar" ? "تمت استعادة البيانات" : "Sample data restored");
  });

  document.getElementById("tab-login").addEventListener("click", () => {
    state.authMode = "login";
    hydrateAuthView();
  });

  document.getElementById("tab-signup").addEventListener("click", () => {
    state.authMode = "signup";
    hydrateAuthView();
  });

  document.getElementById("auth-form").addEventListener("submit", (e) => {
    e.preventDefault();
    const email = document.getElementById("auth-email").value.trim();
    if (state.authMode === "signup") {
      const name = document.getElementById("auth-name").value.trim() || "New Student";
      const major = document.getElementById("auth-major").value.trim() || "College of Computing";
      state.user.name = name;
      state.user.major = major;
    }
    state.user.email = email;
    state.user.signedIn = true;
    saveState();
    renderAll();
    setRoute("discover");
    toast(state.lang === "ar" ? "تم تسجيل الدخول بنجاح" : "Signed in successfully");
  });

  const modal = document.getElementById("swap-modal");
  document.getElementById("close-modal-btn").addEventListener("click", () => modal.close());
  document.getElementById("cancel-modal-btn").addEventListener("click", () => modal.close());

  document.getElementById("swap-modal-form").addEventListener("submit", (e) => {
    e.preventDefault();
    const peer = state.peers.find((p) => p.id === modalPeerId);
    if (!peer) return;
    const slot = document.getElementById("modal-slot-select").value || "Sun 10:00 AM";
    state.requests.unshift({
      id: `r_${Date.now()}`,
      direction: "sent",
      peerName: peer.name,
      major: peer.major,
      skill: `${peer.teach[0] || "Peer skill"} ↔ ${state.user.teach[0] || "My skill"}`,
      slot,
      status: "awaiting"
    });
    saveState();
    renderAll();
    modal.close();
    toast(`${peer.name}: ${t("awaitingConfirmation")}`);
  });

  ["pointerdown", "keydown", "scroll"].forEach((evt) => {
    window.addEventListener(evt, resetHesitationTimer, { passive: true });
  });
}

bindEvents();
setRoute(state.activeRoute || "discover");
renderAll();
resetHesitationTimer();