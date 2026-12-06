// 10주차: 내비게이션 UI와 정보 탐색
const navLinks = document.querySelectorAll(".main-nav a");
const filterButtons = document.querySelectorAll(".filter-button");
let currentFilter = "all";
const menuToggle = document.querySelector("#menu-toggle");
const mainNav = document.querySelector("#main-nav");

// 주소의 hash와 같은 메뉴 하나에만 현재 위치를 표시합니다.
function updateCurrentNav() {
  const currentHash = window.location.hash || navLinks[0].getAttribute("href");

  navLinks.forEach(function (link) {
    const isCurrent = link.getAttribute("href") === currentHash;
    link.classList.toggle("is-current", isCurrent);

    if (isCurrent) {
      link.setAttribute("aria-current", "location");
    } else {
      link.removeAttribute("aria-current");
    }
  });
}

window.addEventListener("hashchange", updateCurrentNav);
updateCurrentNav();

// 누른 필터 버튼 하나만 선택 상태로 바꾸고 목록을 다시 그립니다.
filterButtons.forEach(function (button) {
  button.addEventListener("click", function () {
    currentFilter = button.dataset.filter;

    filterButtons.forEach(function (item) {
      const isActive = item === button;
      item.classList.toggle("is-active", isActive);
      item.setAttribute("aria-pressed", String(isActive));
    });

    renderMyQuestions();
  });
});

// 모바일 메뉴: 열림 상태, 버튼 문구, aria-expanded를 한 번에 바꿉니다.
menuToggle.addEventListener("click", function () {
  const isOpen = mainNav.classList.toggle("is-open");
  menuToggle.textContent = isOpen ? "메뉴 닫기" : "메뉴 열기";
  menuToggle.setAttribute("aria-expanded", String(isOpen));
});

// 메뉴를 고르면 이동은 그대로 하고 모바일 메뉴는 닫습니다.
navLinks.forEach(function (link) {
  link.addEventListener("click", function () {
    mainNav.classList.remove("is-open");
    menuToggle.textContent = "메뉴 열기";
    menuToggle.setAttribute("aria-expanded", "false");
  });
});

// 사전 신청: 저장 여부와 결과를 알림 설정과 같은 방식으로 바꿉니다.
const subscribeTitle = "사전 신청";
let isSubscribed = false;

const subscribeForm = document.querySelector("#subscribeForm");
const subscribeMessage = document.querySelector("#subscribeMessage");
const subscribeButton = document.querySelector("#subscribeButton");
const emailInput = document.querySelector("#email");

function makeSubscribeMessage(subscribed, email) {
  if (subscribed === true) {
    return email + "로 신청이 완료되었습니다.";
  }
  return "3월 정식 공개 전에 먼저 사용해 볼 수 있습니다.";
}

function submitSubscribe(event) {
  event.preventDefault();

  if (emailInput.checkValidity() === false) {
    emailInput.reportValidity();
    return;
  }

  const email = emailInput.value.trim();
  isSubscribed = true;
  subscribeMessage.textContent = makeSubscribeMessage(isSubscribed, email);
  subscribeMessage.classList.add("is-saved");
  subscribeButton.textContent = "신청 완료";
  subscribeButton.disabled = true;
  emailInput.disabled = true;
}

subscribeForm.addEventListener("submit", submitSubscribe);

const themeButton = document.querySelector("#themeButton");
const userNameInput = document.querySelector("#userName");
const userNameCount = document.querySelector("#userNameCount");
const agreeCheck = document.querySelector("#agreeCheck");
const agreeMessage = document.querySelector("#agreeMessage");
const startButton = document.querySelector("#startButton");

function handleThemeClick() {
  const isDark = document.body.classList.toggle("dark");
  themeButton.textContent = isDark
    ? "밝은 테마로 바꾸기"
    : "어두운 테마로 바꾸기";
}

function handleUserNameInput() {
  const currentLength = userNameInput.value.length;
  userNameCount.textContent = currentLength + " / 10";
}

function handleAgreeChange() {
  const agreed = agreeCheck.checked;
  startButton.disabled = !agreed;
  agreeMessage.textContent = agreed
    ? "확인이 완료되었습니다. 물어봇을 시작할 수 있습니다."
    : "안내 확인 후 물어봇을 시작할 수 있습니다.";
  agreeMessage.classList.toggle("is-ready", agreed);
}

themeButton.addEventListener("click", handleThemeClick);
userNameInput.addEventListener("input", handleUserNameInput);
agreeCheck.addEventListener("change", handleAgreeChange);

// 12주차: 탭 그룹마다 같은 함수로 선택 상태와 키보드 이동을 연결합니다.
function setupTabs(tablist) {
  const tabs = tablist.querySelectorAll('[role="tab"]');

  function activateTab(selectedTab) {
    tabs.forEach(function (tab) {
      const isSelected = tab === selectedTab;
      const panel = document.querySelector(tab.dataset.target);
      tab.classList.toggle("is-active", isSelected);
      tab.setAttribute("aria-selected", String(isSelected));
      tab.tabIndex = isSelected ? 0 : -1;
      panel.classList.toggle("is-active", isSelected);
      panel.hidden = !isSelected;
    });
    selectedTab.focus();
  }

  tabs.forEach(function (tab, index) {
    tab.addEventListener("click", function () {
      activateTab(tab);
    });

    tab.addEventListener("keydown", function (event) {
      let nextIndex = null;
      if (event.key === "ArrowRight") {
        nextIndex = (index + 1) % tabs.length;
      } else if (event.key === "ArrowLeft") {
        nextIndex = (index - 1 + tabs.length) % tabs.length;
      } else if (event.key === "Home") {
        nextIndex = 0;
      } else if (event.key === "End") {
        nextIndex = tabs.length - 1;
      }

      if (nextIndex === null) {
        return;
      }
      event.preventDefault();
      activateTab(tabs[nextIndex]);
    });
  });
}

document.querySelectorAll(".tabs").forEach(setupTabs);

// 7주차 사용자 흐름: 안내 확인 → 질문 작성 → 분야 선택 → 내용 확인 → 접수 완료
// 9주차: 흐름 전체를 하나의 form으로 묶고 입력 상태·검증·제출 결과를 표시합니다.
const askForm = document.querySelector("#askFlow");
const askSteps = document.querySelectorAll(".ask-step");
const askProgress = document.querySelector("#askProgress");
const askName = document.querySelector("#askName");
const askQuestion = document.querySelector("#askQuestion");
const askCategory = document.querySelector("#askCategory");
const askEtcHelp = document.querySelector("#askEtcHelp");
const askEmailCheck = document.querySelector("#askEmailCheck");
const emailField = document.querySelector("#emailField");
const askEmail = document.querySelector("#askEmail");
const askSubmitMessage = document.querySelector("#askSubmitMessage");
const askBack3 = document.querySelector("#askBack3");
const askComplete = document.querySelector("#askComplete");
const askRestart = document.querySelector("#askRestart");
const summaryName = document.querySelector("#summaryName");
const summaryCategory = document.querySelector("#summaryCategory");
const summaryQuestion = document.querySelector("#summaryQuestion");
const summaryReply = document.querySelector("#summaryReply");
const askStepNames = ["질문 작성", "분야 선택", "내용 확인"];
const QUESTION_MIN_LENGTH = 10;
let currentAskStep = 1;

// 13주차: 작성 중 내용 임시 보관
const DRAFT_KEY = "mureobot-ask-draft-v1";
const draftStatus = document.querySelector("#draftStatus");
const draftDiscard = document.querySelector("#draftDiscard");
const draftDiscardHelp = document.querySelector("#draftDiscardHelp");

// 도움말의 처음 문구를 저장해 두었다가, 조건을 충족하지 않으면 다시 보여 줍니다.
document.querySelectorAll(".ask-field .ask-help").forEach(function (help) {
  help.dataset.help = help.textContent;
});

function showAskStep(step, save = true) {
  currentAskStep = step;
  askSteps.forEach(function (item) {
    item.hidden = Number(item.dataset.step) !== step;
  });
  askProgress.textContent = step <= 3
    ? step + " / 3 · " + askStepNames[step - 1]
    : "접수 완료";
  if (save && step <= 3) {
    saveDraft();
  }
}

// 입력 조건: 문제가 있으면 수정 방법을 담은 문장을, 없으면 빈 문자열을 돌려줍니다.
function getNameError() {
  if (askName.value.trim() === "") {
    return "이름을 입력해 주세요.";
  }
  return "";
}

function getQuestionError() {
  const question = askQuestion.value.trim();
  if (question === "") {
    return "궁금한 점을 입력해 주세요.";
  }
  if (question.length < QUESTION_MIN_LENGTH) {
    return "궁금한 점을 " + QUESTION_MIN_LENGTH + "자 이상 적어 주세요. 예: 수강신청 정정 기간이 언제예요?";
  }
  return "";
}

function getCategoryError() {
  if (askCategory.value === "") {
    return "질문 분야를 선택해 주세요. 잘 모르겠다면 '기타'를 고르면 됩니다.";
  }
  return "";
}

function getEmailError() {
  // 이메일 칸이 숨겨져(disabled) 있으면 검사하지 않습니다.
  if (askEmail.disabled) {
    return "";
  }
  if (askEmail.value.trim() === "") {
    return "답변 받을 이메일을 입력해 주세요. 이메일로 받지 않으려면 체크를 해제하세요.";
  }
  if (askEmail.validity.typeMismatch) {
    return "이메일 형식을 확인해 주세요. 예: name@example.com";
  }
  return "";
}

function showFieldError(input, message) {
  const field = input.closest(".ask-field");
  input.setAttribute("aria-invalid", "true");
  field.classList.add("is-error");
  setFieldValid(input, false);
  field.querySelector(".field-error").textContent = message;
}

function clearFieldError(input) {
  const field = input.closest(".ask-field");
  input.removeAttribute("aria-invalid");
  field.classList.remove("is-error");
  field.querySelector(".field-error").textContent = "";
}

// 성공 상태는 초록 테두리와 함께 도움말 문구로도 알려 줍니다.
function setFieldValid(input, isValid) {
  const field = input.closest(".ask-field");
  const help = field.querySelector(".field-meta .ask-help");
  field.classList.toggle("is-valid", isValid);
  help.textContent = isValid ? "입력 조건을 충족했습니다." : help.dataset.help;
}

function validateField(input, getError) {
  const message = getError();
  if (message !== "") {
    showFieldError(input, message);
    return false;
  }
  clearFieldError(input);
  return true;
}

// 입력할 때마다 글자 수와 조건 충족 여부를 갱신합니다.
// 오류가 표시된 칸은 현재 값으로 다시 검사해, 올바르게 고치면 오류를 바로 해제합니다.
function updateTextField(input, getError) {
  const count = input.closest(".ask-field").querySelector(".field-count");
  if (count !== null) {
    count.textContent = input.value.length + " / " + input.maxLength + "자";
  }
  if (input.getAttribute("aria-invalid") === "true") {
    validateField(input, getError);
  }
  setFieldValid(input, getError() === "" && input.getAttribute("aria-invalid") !== "true");
}

function focusFirstError() {
  const firstError = askForm.querySelector('[aria-invalid="true"]');
  if (firstError !== null) {
    firstError.focus();
  }
}

function handleStartClick() {
  // 6주차의 안내 확인 조건을 통과한 경우에만 흐름에 들어갑니다.
  if (agreeCheck.checked === false) {
    return;
  }
  // 이미 작성 중이면 단계를 그대로 두고 지금 단계로 이동합니다.
  if (askForm.hidden === false && currentAskStep <= 3) {
    const stepFocus = [askName, askCategory, askComplete];
    askForm.scrollIntoView({ behavior: "smooth", block: "start" });
    stepFocus[currentAskStep - 1].focus();
    return;
  }
  askForm.hidden = false;
  showAskStep(1);
  askForm.scrollIntoView({ behavior: "smooth", block: "start" });
  askName.focus();
}

function validateStep1() {
  const nameOk = validateField(askName, getNameError);
  const questionOk = validateField(askQuestion, getQuestionError);
  return nameOk && questionOk;
}

function validateStep2() {
  const categoryOk = validateField(askCategory, getCategoryError);
  const emailOk = validateField(askEmail, getEmailError);
  return categoryOk && emailOk;
}

function handleAskNext1() {
  if (!validateStep1()) {
    focusFirstError();
    return;
  }
  showAskStep(2);
  askCategory.focus();
}

function handleCategoryChange() {
  askEtcHelp.hidden = askCategory.value !== "기타";
  if (askCategory.getAttribute("aria-invalid") === "true") {
    validateField(askCategory, getCategoryError);
  }
}

// 체크 여부에 따라 이메일 칸의 표시와 입력 가능 상태를 함께 바꿉니다.
// 숨긴 칸은 disabled로 바꿔 제출값(FormData)에서도 빠지게 합니다.
function setEmailFieldOpen(isOpen) {
  emailField.hidden = !isOpen;
  askEmail.disabled = !isOpen;
  askEmailCheck.setAttribute("aria-expanded", String(isOpen));
  if (!isOpen) {
    clearFieldError(askEmail);
  }
}

function handleEmailCheckChange() {
  setEmailFieldOpen(askEmailCheck.checked);
  if (askEmailCheck.checked) {
    askEmail.focus();
  }
}

function handleAskNext2() {
  if (!validateStep2()) {
    focusFirstError();
    return;
  }

  updateSummary();
  setSubmitState("idle");
  showAskStep(3);
  askComplete.focus();
}

function updateSummary() {
  summaryName.textContent = askName.value.trim();
  summaryCategory.textContent = askCategory.value;
  summaryQuestion.textContent = askQuestion.value.trim();
  summaryReply.textContent = askEmailCheck.checked
    ? "화면에서 확인 + 이메일(" + askEmail.value.trim() + ")"
    : "화면에서 확인";
}

const submitMessages = {
  idle: "",
  loading: "질문을 보내고 있습니다. 잠시만 기다려 주세요.",
  error: "질문을 저장하지 못했습니다. 입력한 내용은 그대로 남아 있으니 '다시 보내기'를 눌러 주세요.",
};

// 저장 중에는 버튼을 잠가 중복 제출을 막고, 결과 문구와 버튼 문구를 함께 바꿉니다.
function setSubmitState(state) {
  const isLoading = state === "loading";
  askForm.setAttribute("aria-busy", String(isLoading));
  askComplete.disabled = isLoading;
  askBack3.disabled = isLoading;
  draftDiscard.disabled = isLoading;
  if (isLoading) {
    askComplete.textContent = "보내는 중…";
  } else if (state === "error") {
    askComplete.textContent = "다시 보내기";
  } else {
    askComplete.textContent = "질문 보내기";
  }
  askSubmitMessage.textContent = submitMessages[state];
  askSubmitMessage.classList.toggle("is-loading", isLoading);
  askSubmitMessage.classList.toggle("is-error", state === "error");
}

// 버튼 클릭과 Enter가 모두 이 submit 이벤트로 들어옵니다.
function handleAskSubmit(event) {
  event.preventDefault();

  // 1·2단계에서 Enter를 누르면 다음 단계 버튼과 같게 처리합니다.
  if (currentAskStep === 1) {
    handleAskNext1();
    return;
  }
  if (currentAskStep === 2) {
    handleAskNext2();
    return;
  }
  if (currentAskStep !== 3 || askComplete.disabled) {
    return;
  }

  // 최종 검사: 오류가 있으면 그 단계를 다시 열고 첫 오류 칸으로 초점을 옮깁니다.
  if (!validateStep1()) {
    showAskStep(1);
    focusFirstError();
    return;
  }
  if (!validateStep2()) {
    showAskStep(2);
    focusFirstError();
    return;
  }

  const data = new FormData(askForm);
  setSubmitState("loading");
  saveMyQuestion(data);
}

function handleAskRestart() {
  clearDraft();
  askForm.reset();
  [askName, askQuestion, askCategory, askEmail].forEach(clearFieldError);
  updateTextField(askName, getNameError);
  updateTextField(askQuestion, getQuestionError);
  setFieldValid(askEmail, false);
  setEmailFieldOpen(false);
  askEtcHelp.hidden = true;
  summaryName.textContent = "";
  summaryCategory.textContent = "";
  summaryQuestion.textContent = "";
  summaryReply.textContent = "";
  setSubmitState("idle");
  showAskStep(1);
  askName.focus();
}

startButton.addEventListener("click", handleStartClick);
askForm.addEventListener("submit", handleAskSubmit);
document.querySelector("#askNext1").addEventListener("click", handleAskNext1);
askCategory.addEventListener("change", handleCategoryChange);
askEmailCheck.addEventListener("change", handleEmailCheckChange);
document.querySelector("#askBack2").addEventListener("click", function () {
  showAskStep(1);
  askQuestion.focus();
});
document.querySelector("#askNext2").addEventListener("click", handleAskNext2);
askBack3.addEventListener("click", function () {
  setSubmitState("idle");
  showAskStep(2);
  askCategory.focus();
});
askRestart.addEventListener("click", handleAskRestart);
askName.addEventListener("input", function () {
  updateTextField(askName, getNameError);
});
askQuestion.addEventListener("input", function () {
  updateTextField(askQuestion, getQuestionError);
});
askEmail.addEventListener("input", function () {
  updateTextField(askEmail, getEmailError);
});

// 13주차: 새로고침해도 작성 중인 질문을 이어서 쓸 수 있게 합니다.
function getDraftValues() {
  return {
    name: askName.value,
    question: askQuestion.value,
    category: askCategory.value,
    emailReply: askEmailCheck.checked,
    email: askEmail.value,
    step: currentAskStep,
  };
}

function hasDraftInput(draft) {
  return draft.name.trim() !== ""
    || draft.question.trim() !== ""
    || draft.category !== ""
    || draft.emailReply;
}

function saveDraft() {
  const draft = getDraftValues();
  if (!hasDraftInput(draft)) {
    clearDraft();
    return;
  }

  let message = "작성 내용을 임시 보관했어요.";
  try {
    sessionStorage.setItem(DRAFT_KEY, JSON.stringify(draft));
  } catch (error) {
    message = "작성 내용을 임시 보관하지 못했어요. 새로고침하면 작성 내용이 사라질 수 있어요.";
  }
  if (draftStatus.textContent !== message) {
    draftStatus.textContent = message;
  }
}

function readDraft() {
  try {
    const draft = JSON.parse(sessionStorage.getItem(DRAFT_KEY));
    if (draft === null || typeof draft.name !== "string") {
      return null;
    }
    return draft;
  } catch (error) {
    return null;
  }
}

function clearDraft() {
  try {
    sessionStorage.removeItem(DRAFT_KEY);
  } catch (error) {
    // 저장소를 쓸 수 없으면 지울 내용도 없습니다.
  }
  draftDiscard.hidden = true;
  draftDiscardHelp.hidden = true;
  draftStatus.textContent = "";
}

function restoreDraft() {
  const draft = readDraft();
  if (draft === null) {
    return;
  }

  askName.value = String(draft.name).slice(0, 10);
  askQuestion.value = String(draft.question || "").slice(0, 200);
  const categories = Array.from(askCategory.options).map(function (option) {
    return option.value;
  });
  askCategory.value = categories.includes(draft.category) ? draft.category : "";
  askEmailCheck.checked = draft.emailReply === true;
  setEmailFieldOpen(askEmailCheck.checked);
  askEmail.value = askEmailCheck.checked ? String(draft.email || "") : "";

  updateTextField(askName, getNameError);
  updateTextField(askQuestion, getQuestionError);
  if (askEmailCheck.checked) {
    updateTextField(askEmail, getEmailError);
  } else {
    setFieldValid(askEmail, false);
  }
  askEtcHelp.hidden = askCategory.value !== "기타";

  // 저장된 단계라도 앞 단계 조건을 충족하지 않으면 그 단계부터 다시 씁니다.
  let step = Number.isInteger(draft.step) && draft.step >= 1 && draft.step <= 3 ? draft.step : 1;
  if (step >= 2 && (getNameError() !== "" || getQuestionError() !== "")) {
    step = 1;
  }
  if (step === 3 && (getCategoryError() !== "" || getEmailError() !== "")) {
    step = 2;
  }
  if (step === 3) {
    updateSummary();
  }

  // 14주차: 질문 영역은 안내 확인 뒤에 열리므로 확인 상태도 맞춥니다.
  agreeCheck.checked = true;
  handleAgreeChange();
  askForm.hidden = false;
  showAskStep(step, false);
  draftStatus.textContent = "작성 내용을 불러왔어요. " + step + "단계부터 이어서 작성하세요.";
  draftDiscard.hidden = false;
  draftDiscardHelp.hidden = false;
}

askForm.addEventListener("input", saveDraft);
askForm.addEventListener("change", saveDraft);
draftDiscard.addEventListener("click", function () {
  if (askForm.getAttribute("aria-busy") === "true") {
    return;
  }
  handleAskRestart();
  draftStatus.textContent = "처음부터 입력할 수 있어요.";
});

// 중간고사 새 기능: 내 질문 목록과 접수 취소
// 9주차: 접수한 질문을 브라우저 저장소(localStorage)에 저장합니다.
const myQuestionsMessage = document.querySelector("#myQuestionsMessage");
const myQuestionsEmpty = document.querySelector("#myQuestionsEmpty");
const myQuestionsList = document.querySelector("#myQuestionsList");
const myQuestionsEmptyText = myQuestionsEmpty.querySelector("p");
const myQuestionsEmptyLink = myQuestionsEmpty.querySelector("a");
myQuestionsEmptyText.dataset.text = myQuestionsEmptyText.textContent;
const MY_QUESTIONS_KEY = "mureobot-my-questions";
const SAVE_DELAY = 1000;
const myQuestions = [];
let nextQuestionId = 1;

function storeMyQuestions(items) {
  localStorage.setItem(MY_QUESTIONS_KEY, JSON.stringify(items));
}

function loadMyQuestions() {
  try {
    const saved = JSON.parse(localStorage.getItem(MY_QUESTIONS_KEY)) || [];
    saved.forEach(function (item) {
      myQuestions.push(item);
      nextQuestionId = Math.max(nextQuestionId, item.id + 1);
    });
  } catch (error) {
    // 저장소를 읽을 수 없으면 빈 목록으로 시작합니다.
  }
  renderMyQuestions();
}

function saveMyQuestion(data) {
  // 저장하는 동안의 기다림을 보여 주기 위해 잠시 뒤에 저장합니다.
  setTimeout(function () {
    const item = {
      id: nextQuestionId,
      name: data.get("askName").trim(),
      category: data.get("askCategory"),
      question: data.get("askQuestion").trim(),
      email: data.has("askEmail") ? data.get("askEmail").trim() : "",
      status: "접수됨",
    };

    try {
      storeMyQuestions(myQuestions.concat(item));
    } catch (error) {
      // 실패 조건: 저장 공간이 가득 찼거나 브라우저가 사이트 데이터 저장을 막은 경우
      // 입력값은 그대로 두고 버튼을 다시 활성화해 같은 내용으로 다시 보낼 수 있게 합니다.
      setSubmitState("error");
      askComplete.focus();
      return;
    }

    myQuestions.push(item);
    nextQuestionId += 1;
    myQuestionsMessage.textContent = "질문이 내 질문 목록에 추가되었습니다.";
    clearDraft();
    // 14주차: 저장한 질문이 보이도록 '접수됨' 필터로 바꿉니다.
    currentFilter = "active";
    filterButtons.forEach(function (button) {
      const isActive = button.dataset.filter === "active";
      button.classList.toggle("is-active", isActive);
      button.setAttribute("aria-pressed", String(isActive));
    });
    renderMyQuestions();
    setSubmitState("idle");
    showAskStep(4);
    askRestart.focus();
  }, SAVE_DELAY);
}

// 10주차: 선택한 필터에 맞는 질문만 돌려줍니다.
function getVisibleQuestions() {
  if (currentFilter === "cancelled") {
    return myQuestions.filter(function (item) {
      return item.status === "취소됨";
    });
  }
  if (currentFilter === "active") {
    return myQuestions.filter(function (item) {
      return item.status !== "취소됨";
    });
  }
  return myQuestions;
}

function renderMyQuestions() {
  const visibleQuestions = getVisibleQuestions();
  const isEmpty = visibleQuestions.length === 0;
  const isFiltered = myQuestions.length > 0;
  myQuestionsList.innerHTML = "";
  myQuestionsEmpty.hidden = !isEmpty;
  myQuestionsList.hidden = isEmpty;

  // 전체가 비었으면 처음 안내를, 필터 결과만 비었으면 다른 상태를 고르도록 안내합니다.
  myQuestionsEmptyText.textContent = isFiltered
    ? "선택한 상태의 질문이 없어요. 다른 상태를 선택해 보세요."
    : myQuestionsEmptyText.dataset.text;
  myQuestionsEmptyLink.hidden = isFiltered;

  visibleQuestions.forEach(function (item) {
    myQuestionsList.append(createQuestionCard(item));
  });
}

// 12주차: 질문 카드 하나를 만듭니다.
function createQuestionCard(item) {
  const isCanceled = item.status === "취소됨";
  const li = document.createElement("li");
  li.className = "my-question-item";
  li.classList.toggle("is-canceled", isCanceled);

  const info = document.createElement("div");
  info.className = "my-question-info";

  const status = document.createElement("span");
  status.className = "my-question-status";
  status.textContent = item.status;

  const category = document.createElement("strong");
  category.textContent = item.category;

  const question = document.createElement("p");
  question.className = "my-question-text";
  question.textContent = item.question;

  const name = document.createElement("p");
  name.className = "my-question-name";
  name.textContent = item.name + "님의 질문";

  info.append(status, category, question, name);

  const actions = document.createElement("div");
  actions.className = "my-question-actions";

  const openButton = document.createElement("button");
  openButton.className = "secondary-button";
  openButton.type = "button";
  openButton.textContent = "내용 보기";
  openButton.setAttribute("aria-label", "'" + item.question + "' 질문 내용 보기");
  openButton.dataset.action = "open";
  openButton.dataset.id = item.id;
  actions.append(openButton);

  // 접수된 질문만 취소할 수 있습니다.
  if (!isCanceled) {
    const cancelButton = document.createElement("button");
    cancelButton.className = "secondary-button";
    cancelButton.type = "button";
    cancelButton.textContent = "접수 취소";
    cancelButton.setAttribute("aria-label", "'" + item.question + "' 질문 접수 취소");
    cancelButton.dataset.action = "cancel";
    cancelButton.dataset.id = item.id;
    actions.append(cancelButton);
  }

  li.append(info, actions);
  return li;
}

// 12주차: 모달 열기·닫기는 공통 함수로 처리합니다.
const questionDialog = document.querySelector("#questionDialog");
let modalOpener = null;

function openModal(dialog, opener) {
  modalOpener = opener;
  dialog.showModal();
  dialog.querySelector("[data-modal-close]").focus();
}

function closeModal(dialog) {
  dialog.close();
}

// Esc로 닫아도 close 이벤트가 생기므로 여기서 초점을 돌려줍니다.
document.querySelectorAll("dialog").forEach(function (dialog) {
  dialog.addEventListener("close", function () {
    if (modalOpener !== null && document.body.contains(modalOpener)) {
      modalOpener.focus();
    }
    modalOpener = null;
  });
});

document.addEventListener("click", function (event) {
  const closeButton = event.target.closest("[data-modal-close]");
  if (closeButton !== null) {
    closeModal(closeButton.closest("dialog"));
  }
});

function showQuestionDetail(item, opener) {
  document.querySelector("#dialogName").textContent = item.name;
  document.querySelector("#dialogCategory").textContent = item.category;
  document.querySelector("#dialogQuestion").textContent = item.question;
  document.querySelector("#dialogReply").textContent = item.email
    ? "화면에서 확인 + 이메일(" + item.email + ")"
    : "화면에서 확인";
  document.querySelector("#dialogStatus").textContent = item.status;
  openModal(questionDialog, opener);
}

function handleMyQuestionsClick(event) {
  const button = event.target.closest("button[data-action]");
  if (button === null) {
    return;
  }

  const item = myQuestions.find(function (question) {
    return question.id === Number(button.dataset.id);
  });
  if (item === undefined) {
    return;
  }

  if (button.dataset.action === "open") {
    showQuestionDetail(item, button);
    return;
  }

  if (button.dataset.action !== "cancel" || item.status !== "접수됨") {
    return;
  }

  const agreed = window.confirm("'" + item.question + "' 질문의 접수를 취소할까요?");
  if (agreed === false) {
    myQuestionsMessage.textContent = "접수를 유지했습니다. 물어봇이 이 질문에 계속 답변을 준비합니다.";
    button.focus();
    return;
  }

  item.status = "취소됨";
  try {
    storeMyQuestions(myQuestions);
  } catch (error) {
    // 저장소에 쓰지 못해도 화면의 상태 변경은 유지합니다.
  }
  myQuestionsMessage.textContent = "질문 접수를 취소했습니다. 다시 궁금해지면 새 질문을 접수할 수 있습니다.";
  renderMyQuestions();
  myQuestionsMessage.focus();
}

myQuestionsList.addEventListener("click", handleMyQuestionsClick);
loadMyQuestions();
restoreDraft();
