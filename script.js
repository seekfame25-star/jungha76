const NOTICES = [
  {
    id: 1,
    category: "공지",
    title: "2026년 하반기 대국민 정보시스템 정기 보안점검 안내",
    date: "2026-11-28",
    body: "지원기술과는 대국민 서비스의 안전성을 높이기 위해 12월 중순 야간 시간대(00:00~04:00)에 정기 보안점검을 실시합니다. 점검 시간 중 일부 연계 서비스가 일시 지연될 수 있으니 양해 부탁드립니다."
  },
  {
    id: 2,
    category: "가이드",
    title: "공공 웹·모바일 접근성 표준 점검 가이드라인(v2.4) 배포",
    date: "2026-11-19",
    body: "고령자와 장애인 등 모든 국민이 공공 누리집을 편리하게 이용할 수 있도록 화면 낭독기 호환성, 명도 대비, 키보드 탐색 기준을 담은 최신 가이드라인을 배포합니다."
  },
  {
    id: 3,
    category: "보도",
    title: "지원기술과, AI 기반 민원 안내 실증으로 응답 시간 42% 단축",
    date: "2026-11-05",
    body: "생성형 AI 기반 지능형 검색 및 상담 보조 도구를 시범 도입하여 국민 문의에 대한 초동 안내 시간을 평균 42% 단축했습니다. 향후 전 부서로 단계적 확대를 추진합니다."
  },
  {
    id: 4,
    category: "가이드",
    title: "지자체·유관기관 대상 현장 기술지원 신청 매뉴얼",
    date: "2026-10-22",
    body: "신규 시스템 구축, 클라우드 이전, 장애 원인 분석 등 현장 기술지원이 필요한 기관을 위해 온라인 신청 절차와 사전 준비 서류를 정리했습니다."
  }
];

const FAQS = [
  {
    q: "지원기술과는 어떤 업무를 담당하나요?",
    a: "대국민 정보시스템의 안정적 운영·보안 관리, 유관기관 현장 기술지원 및 컨설팅, 공공 기술 표준화·웹 접근성 품질관리, AI·빅데이터 등 신기술 실증 업무를 담당합니다."
  },
  {
    q: "일반 국민도 기술 문의나 개선 의견을 접수할 수 있나요?",
    a: "네. 포털 하단의 '국민 소통 및 기술지원 문의' 양식을 통해 시스템 이용 불편, 웹 접근성 개선 의견, 기술 관련 질의를 언제든 접수하실 수 있습니다."
  },
  {
    q: "시스템 장애가 발생했을 때 얼마나 빨리 대응하나요?",
    a: "지원기술과는 24시간 상시 관제 체계를 운영하고 있으며, 장애 감지 시 전담 대응반이 평균 15분 이내에 초동 원인 파악 및 복구 절차에 착수합니다."
  },
  {
    q: "유관기관의 현장 기술지원은 어떻게 신청하나요?",
    a: "이용절차 안내에 따라 사전 자료 확인 후 온라인 문의 양식에서 '현장 기술지원·자문 요청'을 선택해 접수하시면 담당자가 배정되어 일정을 안내해 드립니다."
  }
];

// 모바일 메뉴 토글
const menuToggle = document.getElementById("menuToggle");
const mobileNav = document.getElementById("mobileNav");
menuToggle.addEventListener("click", () => {
  const isOpen = !mobileNav.hasAttribute("hidden");
  if (isOpen) {
    mobileNav.setAttribute("hidden", "");
    menuToggle.setAttribute("aria-expanded", "false");
  } else {
    mobileNav.removeAttribute("hidden");
    menuToggle.setAttribute("aria-expanded", "true");
  }
});

mobileNav.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    mobileNav.setAttribute("hidden", "");
    menuToggle.setAttribute("aria-expanded", "false");
  });
});

// 주요업무 탭 필터
const dutyTabs = document.querySelectorAll(".duty-tab");
const dutyCards = document.querySelectorAll(".duty-card");

function filterDuties(category) {
  dutyTabs.forEach((tab) => {
    const active = tab.dataset.duty === category;
    tab.classList.toggle("active", active);
    tab.setAttribute("aria-selected", String(active));
  });

  dutyCards.forEach((card) => {
    const match = category === "all" || card.dataset.category === category;
    card.toggleAttribute("hidden", !match);
  });
}

dutyTabs.forEach((tab) => {
  tab.addEventListener("click", () => filterDuties(tab.dataset.duty));
});

// 알림·자료실 렌더링 및 필터
const noticeList = document.getElementById("noticeList");
const noticePills = document.querySelectorAll(".pill[data-notice]");

function renderNotices(filter = "all", keyword = "") {
  const q = keyword.trim().toLowerCase();
  const filtered = NOTICES.filter((item) => {
    const catMatch = filter === "all" || item.category === filter;
    const keyMatch =
      !q ||
      item.title.toLowerCase().includes(q) ||
      item.body.toLowerCase().includes(q);
    return catMatch && keyMatch;
  });

  if (filtered.length === 0) {
    noticeList.innerHTML = `<div class="notice-item"><span class="notice-title">검색 조건에 맞는 자료가 없습니다.</span></div>`;
    return;
  }

  noticeList.innerHTML = filtered
    .map(
      (item) => `
      <article class="notice-item" tabindex="0" role="button" data-id="${item.id}">
        <div class="notice-left">
          <span class="notice-tag">${item.category}</span>
          <span class="notice-title">${item.title}</span>
        </div>
        <span class="notice-date">${item.date}</span>
      </article>
    `
    )
    .join("");

  noticeList.querySelectorAll(".notice-item[data-id]").forEach((el) => {
    const open = () => openNoticeModal(Number(el.dataset.id));
    el.addEventListener("click", open);
    el.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        open();
      }
    });
  });
}

noticePills.forEach((pill) => {
  pill.addEventListener("click", () => {
    noticePills.forEach((p) => p.classList.remove("active"));
    pill.classList.add("active");
    renderNotices(pill.dataset.notice, document.getElementById("portalSearchInput").value);
  });
});

// 공지 모달
const noticeModal = document.getElementById("noticeModal");
const modalTag = document.getElementById("modalTag");
const modalTitle = document.getElementById("modalTitle");
const modalDate = document.getElementById("modalDate");
const modalBody = document.getElementById("modalBody");

function openNoticeModal(id) {
  const item = NOTICES.find((n) => n.id === id);
  if (!item) return;
  modalTag.textContent = item.category;
  modalTitle.textContent = item.title;
  modalDate.textContent = `게시일: ${item.date}`;
  modalBody.textContent = item.body;
  noticeModal.removeAttribute("hidden");
}

function closeNoticeModal() {
  noticeModal.setAttribute("hidden", "");
}

document.getElementById("modalClose").addEventListener("click", closeNoticeModal);
document.getElementById("modalConfirm").addEventListener("click", closeNoticeModal);
noticeModal.addEventListener("click", (e) => {
  if (e.target === noticeModal) closeNoticeModal();
});

// FAQ 아코디언
const faqList = document.getElementById("faqList");
faqList.innerHTML = FAQS.map(
  (item, idx) => `
  <div class="faq-item">
    <button type="button" class="faq-q" aria-expanded="false" aria-controls="faq-a-${idx}">
      <span>Q. ${item.q}</span>
      <span aria-hidden="true">+</span>
    </button>
    <div class="faq-a" id="faq-a-${idx}" hidden>${item.a}</div>
  </div>
`
).join("");

faqList.querySelectorAll(".faq-q").forEach((btn) => {
  btn.addEventListener("click", () => {
    const answer = btn.nextElementSibling;
    const expanded = btn.getAttribute("aria-expanded") === "true";
    btn.setAttribute("aria-expanded", String(!expanded));
    btn.querySelector("span:last-child").textContent = expanded ? "+" : "−";
    answer.toggleAttribute("hidden", expanded);
  });
});

// 상단 통합 검색 & 키워드 버튼
const searchForm = document.getElementById("portalSearchForm");
const searchInput = document.getElementById("portalSearchInput");

function runPortalSearch(keyword) {
  const q = keyword.trim();
  renderNotices("all", q);
  noticePills.forEach((p) => p.classList.toggle("active", p.dataset.notice === "all"));

  if (q.includes("시스템") || q.includes("클라우드") || q.includes("보안")) {
    filterDuties("infra");
  } else if (q.includes("기술지원") || q.includes("장애") || q.includes("현장")) {
    filterDuties("field");
  } else if (q.includes("표준") || q.includes("접근성") || q.includes("품질")) {
    filterDuties("standard");
  } else if (q.includes("AI") || q.includes("신기술") || q.includes("빅데이터")) {
    filterDuties("innovation");
  } else {
    filterDuties("all");
  }

  document.getElementById("duties").scrollIntoView({ behavior: "smooth" });
}

searchForm.addEventListener("submit", (e) => {
  e.preventDefault();
  runPortalSearch(searchInput.value);
});

document.querySelectorAll(".tag-btn").forEach((btn) => {
  btn.addEventListener("click", () => {
    searchInput.value = btn.dataset.keyword;
    runPortalSearch(btn.dataset.keyword);
  });
});

// 문의 폼 제출
const contactForm = document.getElementById("contactForm");
const formFeedback = document.getElementById("formFeedback");

contactForm.addEventListener("submit", (e) => {
  e.preventDefault();
  const name = document.getElementById("senderName").value.trim();
  const contact = document.getElementById("senderEmail").value.trim();
  const type = document.getElementById("inquiryType").value;
  const message = document.getElementById("inquiryMessage").value.trim();

  if (!name || !contact || !type || !message) {
    formFeedback.style.color = "#c62828";
    formFeedback.textContent = "필수 항목(*)을 모두 입력해 주세요.";
    return;
  }

  formFeedback.style.color = "#0e7c7b";
  formFeedback.textContent = `${name}님의 '${type}' 문의가 정상적으로 접수되었습니다. (접수번호: ST-${Date.now().toString().slice(-6)})`;
  contactForm.reset();
});

// 초기 렌더링
renderNotices();
