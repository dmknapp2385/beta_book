const profiles = [
  {
    id: "u1",
    name: "Maya Torres",
    accountName: "mayasends",
    height: "5'4\"",
    apeIndex: "+1\"",
    age: "28",
    gender: "Woman",
    isPrivate: false
  },
  {
    id: "u2",
    name: "Chris Vale",
    accountName: "crimpengine",
    height: "5'11\"",
    apeIndex: "+2\"",
    age: "32",
    gender: "Man",
    isPrivate: false
  },
  {
    id: "u3",
    name: "Rowan Lee",
    accountName: "rowanbeta",
    height: "5'8\"",
    apeIndex: "0\"",
    age: "30",
    gender: "Non-binary",
    isPrivate: true
  }
];

const betaEntries = [
  {
    id: "b1",
    ownerId: "u1",
    name: "The Orb",
    grade: "V8",
    location: "Bishop",
    style: "Boulder, steep, power",
    summary: "Bump left hand through the seam, then drive off the right toe for the finishing slap.",
    moves: [
      {
        title: "Left hand bump",
        comment: "Keep hips tight to the wall or the left hand will skid before the good edge."
      },
      {
        title: "Finish move",
        comment: "Reset feet before exploding or the swing gets too wide."
      }
    ],
    image:
      "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='960' height='640' viewBox='0 0 960 640'%3E%3Crect width='960' height='640' fill='%23181d20'/%3E%3Cpath d='M166 576C249 481 308 401 374 320c45-55 97-114 182-188 57-50 124-95 204-136l34 66c-63 30-119 68-169 111-88 77-141 138-191 198-61 74-118 145-194 239Z' fill='%23283135'/%3E%3Cpath d='M617 120c-15 31-12 62 7 91 25 38 73 59 102 94 26 31 29 65 18 102l-57-14c6-20 5-40-8-57-18-25-58-46-86-77-34-38-45-89-23-149Z' fill='%2339454d'/%3E%3Ccircle cx='450' cy='278' r='18' fill='%23ff6b35'/%3E%3Ccircle cx='379' cy='361' r='14' fill='%238fd3ff'/%3E%3Ccircle cx='558' cy='210' r='14' fill='%23ff6b35'/%3E%3C/svg%3E",
    videos: []
  },
  {
    id: "b2",
    ownerId: "u2",
    name: "Drive By Shooting",
    grade: "V10",
    location: "Rocklands",
    style: "Roof, heel hook, tension",
    summary: "Establish the left heel early, stay compact, and release only after the right hand hits the pinch.",
    moves: [
      {
        title: "Heel set",
        comment: "Place the heel lower than expected so it can stay engaged through the swing."
      }
    ],
    image: "",
    videos: []
  },
  {
    id: "b3",
    ownerId: "u3",
    name: "Midnight Lightning",
    grade: "V8",
    location: "Yosemite",
    style: "Boulder, power, compression",
    summary: "Private profile entry that should never show up in public search.",
    moves: [
      {
        title: "Low pull",
        comment: "Drive through both feet before releasing into the first slap."
      }
    ],
    image: "",
    videos: []
  }
];

const state = {
  activeView: "login",
  loggedIn: false,
  currentUserId: "",
  draftMoves: [],
  imageObjectUrl: "",
  draftVideos: [],
  latestSubmission: null,
  backgroundImage: null,
  drawingLines: [],
  stamps: [],
  isDrawing: false,
  currentLine: null,
  toolMode: "draw",
  activeStamp: "RH",
  selectedStampId: null
};

const navTabs = [...document.querySelectorAll(".nav-tab")];
const views = {
  login: document.getElementById("view-login"),
  profile: document.getElementById("view-profile"),
  community: document.getElementById("view-community"),
  "my-beta": document.getElementById("view-my-beta"),
  builder: document.getElementById("view-builder")
};

const authNavButton = document.getElementById("authNavButton");
const loginForm = document.getElementById("loginForm");
const usernameInput = document.getElementById("usernameInput");
const passwordInput = document.getElementById("passwordInput");
const loginTitle = document.getElementById("loginTitle");
const loginButton = document.getElementById("loginButton");
const loginMessage = document.getElementById("loginMessage");
const loginCardTitle = document.getElementById("loginCardTitle");

const profileForm = document.getElementById("profileForm");
const profileNameInput = document.getElementById("profileNameInput");
const profileAccountInput = document.getElementById("profileAccountInput");
const profileHeightInput = document.getElementById("profileHeightInput");
const profileApeIndexInput = document.getElementById("profileApeIndexInput");
const profileAgeInput = document.getElementById("profileAgeInput");
const profileGenderInput = document.getElementById("profileGenderInput");
const profilePrivateInput = document.getElementById("profilePrivateInput");
const profileSummaryCard = document.getElementById("profileSummaryCard");

const searchInput = document.getElementById("searchInput");
const resultsList = document.getElementById("resultsList");
const chipButtons = [...document.querySelectorAll(".chip")];
const myBetaList = document.getElementById("myBetaList");
const myBetaInfoCard = document.getElementById("myBetaInfoCard");

const betaForm = document.getElementById("betaForm");
const submissionCard = document.getElementById("submissionCard");
const routeInput = document.getElementById("routeInput");
const gradeInput = document.getElementById("gradeInput");
const locationInput = document.getElementById("locationInput");
const styleInput = document.getElementById("styleInput");
const detailsInput = document.getElementById("detailsInput");
const imageInput = document.getElementById("imageInput");
const videoInput = document.getElementById("videoInput");
const moveTitleInput = document.getElementById("moveTitleInput");
const moveCommentInput = document.getElementById("moveCommentInput");
const addMoveButton = document.getElementById("addMoveButton");
const moveList = document.getElementById("moveList");
const draftVideoList = document.getElementById("draftVideoList");

const brushColor = document.getElementById("brushColor");
const brushSize = document.getElementById("brushSize");
const clearDrawingButton = document.getElementById("clearDrawingButton");
const removeStampButton = document.getElementById("removeStampButton");
const annotationCanvas = document.getElementById("annotationCanvas");
const canvasEmpty = document.getElementById("canvasEmpty");
const context = annotationCanvas.getContext("2d");
const toolModeButtons = [...document.querySelectorAll("[data-tool-mode]")];
const stampButtons = [...document.querySelectorAll("[data-stamp]")];
const stampHelp = document.getElementById("stampHelp");

function escapeHtml(value) {
  return String(value)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
}

function joinMeta(parts) {
  return parts.filter(Boolean).join(" • ");
}

function currentProfile() {
  return profiles.find((profile) => profile.id === state.currentUserId) ?? null;
}

function profileById(id) {
  return profiles.find((profile) => profile.id === id) ?? null;
}

function ensureProfile(accountName) {
  const normalized = accountName.trim().toLowerCase();
  let profile = profiles.find((entry) => entry.accountName.toLowerCase() === normalized);

  if (!profile) {
    profile = {
      id: `u${Date.now()}`,
      name: accountName.trim(),
      accountName: accountName.trim(),
      height: "",
      apeIndex: "",
      age: "",
      gender: "",
      isPrivate: false
    };
    profiles.push(profile);
  }

  return profile;
}

function entryMatches(entry, normalized) {
  if (!normalized) {
    return true;
  }

  const values = [entry.name, entry.grade, entry.location, entry.style, entry.summary];
  const moveValues = entry.moves.flatMap((move) => [move.title, move.comment]);
  return [...values, ...moveValues].some((value) => String(value).toLowerCase().includes(normalized));
}

function visibleCommunityEntries() {
  return betaEntries.filter((entry) => {
    const owner = profileById(entry.ownerId);
    return (
      owner &&
      !owner.isPrivate &&
      owner.id !== state.currentUserId
    );
  });
}

function myEntries() {
  return betaEntries.filter((entry) => entry.ownerId === state.currentUserId);
}

function renderEntryCard(entry, options = {}) {
  const owner = profileById(entry.ownerId);
  const metaLine = joinMeta([entry.grade, entry.location, entry.style]);
  const ownerLine = owner ? joinMeta([owner.name, `@${owner.accountName}`]) : "";
  const summary = entry.summary || "No sequence summary added yet.";

  const imageMarkup = entry.image
    ? `<img class="result-image" src="${entry.image}" alt="Annotated beta for ${escapeHtml(entry.name)}" />`
    : `<div class="move-note"><strong>No photo yet</strong><span>No annotated wall image was uploaded for this beta card.</span></div>`;

  const moveMarkup = entry.moves.length
    ? entry.moves
        .map(
          (move) => `
            <article class="move-note">
              <strong>${escapeHtml(move.title)}</strong>
              <span>${escapeHtml(move.comment)}</span>
            </article>
          `
        )
        .join("")
    : `<article class="move-note"><strong>No move notes</strong><span>This climb only has a summary right now.</span></article>`;

  const videoMarkup = entry.videos.length
    ? `
      <div class="video-list">
        ${entry.videos
          .map(
            (video) => `
              <article class="video-card">
                <video controls preload="metadata" src="${video.url}"></video>
                <p class="video-meta">${escapeHtml(video.name)}</p>
              </article>
            `
          )
          .join("")}
      </div>
    `
    : `<p class="video-meta">No video attached.</p>`;

  const ownerMarkup = options.showOwner && ownerLine
    ? `<p class="meta-line">${escapeHtml(ownerLine)}</p>`
    : "";

  return `
    <article class="result-card">
      ${ownerMarkup}
      <p class="meta-line">${escapeHtml(metaLine || "Beta entry")}</p>
      <h4>${escapeHtml(entry.name)}</h4>
      <p class="result-summary">${escapeHtml(summary)}</p>
      <div class="result-layout">
        <div>${imageMarkup}</div>
        <div class="move-note-list">${moveMarkup}</div>
      </div>
      <div class="video-block">
        <p class="meta-line">Videos</p>
        ${videoMarkup}
      </div>
    </article>
  `;
}

function setView(view) {
  const gatedViews = ["profile", "community", "my-beta", "builder"];
  if (!state.loggedIn && gatedViews.includes(view)) {
    view = "login";
  }

  state.activeView = view;

  Object.entries(views).forEach(([key, element]) => {
    element.classList.toggle("is-hidden", key !== view);
  });

  navTabs.forEach((tab) => {
    const tabView = tab.dataset.view;
    const active = tabView === "login" ? (!state.loggedIn && view === "login") : tabView === view;
    tab.classList.toggle("is-active", active);
  });
}

function renderAuth() {
  const profile = currentProfile();

  authNavButton.textContent = state.loggedIn ? "Logout" : "Login";
  loginTitle.textContent = state.loggedIn ? `Logged in as @${profile.accountName}` : "Log in to access beta";
  loginButton.textContent = state.loggedIn ? "Log out" : "Log in";
  loginCardTitle.textContent = state.loggedIn ? "You are signed in" : "Profile and beta tools are member-only";
  loginMessage.textContent = state.loggedIn
    ? "Use Profile to control privacy, My Beta to review your cards, and Community Beta to search shared beta from others."
    : "Log in to manage your profile, keep private beta, and search public beta shared by other climbers.";

  usernameInput.disabled = state.loggedIn;
  passwordInput.disabled = state.loggedIn;

  if (state.loggedIn) {
    usernameInput.value = profile.accountName;
    passwordInput.value = "password";
  } else {
    usernameInput.value = "";
    passwordInput.value = "";
  }
}

function renderProfile() {
  const profile = currentProfile();

  if (!profile) {
    profileSummaryCard.innerHTML = `<p class="submission-empty">Log in to create a profile.</p>`;
    return;
  }

  profileNameInput.value = profile.name;
  profileAccountInput.value = profile.accountName;
  profileHeightInput.value = profile.height;
  profileApeIndexInput.value = profile.apeIndex;
  profileAgeInput.value = profile.age;
  profileGenderInput.value = profile.gender;
  profilePrivateInput.checked = profile.isPrivate;

  const stats = joinMeta([
    profile.height && `Height ${profile.height}`,
    profile.apeIndex && `Ape ${profile.apeIndex}`,
    profile.age && `Age ${profile.age}`,
    profile.gender
  ]);

  profileSummaryCard.innerHTML = `
    <p class="meta-line">Visibility</p>
    <h4>${escapeHtml(profile.name || profile.accountName)}</h4>
    <p>${escapeHtml(`@${profile.accountName}`)}</p>
    <p>${escapeHtml(stats || "No extra profile details saved yet.")}</p>
    <p>${profile.isPrivate ? "Your profile is private. Other climbers cannot see your beta in community search." : "Your profile is public. Other climbers can find your beta in community search."}</p>
  `;
}

function renderCommunityResults(term = "") {
  if (!state.loggedIn) {
    resultsList.innerHTML = `
      <article class="result-card">
        <h4>Login required</h4>
        <p>You must be logged in to search climbs from other climbers.</p>
      </article>
    `;
    return;
  }

  const normalized = term.trim().toLowerCase();
  const matches = visibleCommunityEntries().filter((entry) => entryMatches(entry, normalized));

  if (!matches.length) {
    resultsList.innerHTML = `
      <article class="result-card">
        <h4>No public beta matches</h4>
        <p>Try a route name, grade, area, or a movement cue. Private profiles are hidden from search.</p>
      </article>
    `;
    return;
  }

  resultsList.innerHTML = matches.map((entry) => renderEntryCard(entry, { showOwner: true })).join("");
}

function renderMyBeta() {
  if (!state.loggedIn) {
    myBetaInfoCard.innerHTML = `<p class="submission-empty">Log in to view your beta cards.</p>`;
    myBetaList.innerHTML = "";
    return;
  }

  const profile = currentProfile();
  const entries = myEntries();

  myBetaInfoCard.innerHTML = `
    <p class="meta-line">Sharing</p>
    <h4>${profile.isPrivate ? "Your beta is private" : "Your beta is public"}</h4>
    <p>${profile.isPrivate ? "Other climbers cannot see your beta in community search." : "Other climbers can see your beta in community search."}</p>
  `;

  if (!entries.length) {
    myBetaList.innerHTML = `
      <article class="result-card">
        <h4>No beta cards yet</h4>
        <p>Use Build Beta to save your first climb sequence.</p>
      </article>
    `;
    return;
  }

  myBetaList.innerHTML = entries.map((entry) => renderEntryCard(entry)).join("");
}

function renderSubmission() {
  if (!state.latestSubmission) {
    submissionCard.innerHTML = `<p class="submission-empty">No climb beta saved this session yet.</p>`;
    return;
  }

  const { name, grade, location, moveCount, videoCount } = state.latestSubmission;
  const metaLine = joinMeta([grade, location]);
  submissionCard.innerHTML = `
    <p class="meta-line">Saved to your beta log</p>
    <h4>${escapeHtml(name)}</h4>
    <p>${escapeHtml(metaLine || "Saved beta entry")}</p>
    <p>${moveCount} move note${moveCount === 1 ? "" : "s"} and ${videoCount} video${videoCount === 1 ? "" : "s"} attached.</p>
  `;
}

function renderMoveList() {
  if (!state.draftMoves.length) {
    moveList.innerHTML = `<p class="submission-empty">No move notes added yet.</p>`;
    return;
  }

  moveList.innerHTML = state.draftMoves
    .map(
      (move, index) => `
        <article class="move-note">
          <strong>${index + 1}. ${escapeHtml(move.title)}</strong>
          <span>${escapeHtml(move.comment)}</span>
        </article>
      `
    )
    .join("");
}

function renderDraftVideos() {
  if (!state.draftVideos.length) {
    draftVideoList.innerHTML = `<p class="submission-empty">No videos selected yet.</p>`;
    return;
  }

  draftVideoList.innerHTML = state.draftVideos
    .map(
      (video, index) => `
        <article class="move-note">
          <strong>Video ${index + 1}</strong>
          <span>${escapeHtml(video.name)}</span>
        </article>
      `
    )
    .join("");
}

function clearCanvasState() {
  state.backgroundImage = null;
  state.drawingLines = [];
  state.stamps = [];
  state.isDrawing = false;
  state.currentLine = null;
  state.selectedStampId = null;
  canvasEmpty.classList.remove("is-hidden");
  context.clearRect(0, 0, annotationCanvas.width, annotationCanvas.height);
}

function drawLine(line) {
  if (!line.points.length) {
    return;
  }

  context.strokeStyle = line.color;
  context.lineWidth = line.size;
  context.lineCap = "round";
  context.lineJoin = "round";
  context.beginPath();
  context.moveTo(line.points[0].x, line.points[0].y);

  line.points.slice(1).forEach((point) => {
    context.lineTo(point.x, point.y);
  });

  context.stroke();
}

function drawStamp(stamp) {
  context.save();
  context.textAlign = "center";
  context.textBaseline = "middle";
  context.font = "700 24px Segoe UI";
  const isSelected = stamp.id === state.selectedStampId;
  context.fillStyle = isSelected ? "rgba(14, 39, 51, 0.94)" : "rgba(17, 19, 21, 0.88)";
  context.beginPath();
  context.arc(stamp.x, stamp.y, 22, 0, Math.PI * 2);
  context.fill();
  context.lineWidth = isSelected ? 4 : 3;
  context.strokeStyle = isSelected ? "#8fd3ff" : stamp.color;
  context.stroke();
  context.fillStyle = stamp.color;
  context.fillText(stamp.label, stamp.x, stamp.y + 1);
  context.restore();
}

function findStampAtPoint(point) {
  for (let index = state.stamps.length - 1; index >= 0; index -= 1) {
    const stamp = state.stamps[index];
    if (Math.hypot(stamp.x - point.x, stamp.y - point.y) <= 24) {
      return stamp;
    }
  }

  return null;
}

function redrawCanvas() {
  context.clearRect(0, 0, annotationCanvas.width, annotationCanvas.height);

  if (state.backgroundImage) {
    context.drawImage(state.backgroundImage, 0, 0, annotationCanvas.width, annotationCanvas.height);
    canvasEmpty.classList.add("is-hidden");
  } else {
    canvasEmpty.classList.remove("is-hidden");
  }

  state.drawingLines.forEach(drawLine);
  state.stamps.forEach(drawStamp);
  if (state.currentLine) {
    drawLine(state.currentLine);
  }
}

function loadImageToCanvas(file) {
  if (!file) {
    clearCanvasState();
    return;
  }

  if (state.imageObjectUrl) {
    URL.revokeObjectURL(state.imageObjectUrl);
  }

  const objectUrl = URL.createObjectURL(file);
  state.imageObjectUrl = objectUrl;

  const image = new Image();
  image.onload = () => {
    state.backgroundImage = image;
    state.drawingLines = [];
    state.stamps = [];
    redrawCanvas();
  };
  image.src = objectUrl;
}

function getPointFromEvent(event) {
  const rect = annotationCanvas.getBoundingClientRect();
  const scaleX = annotationCanvas.width / rect.width;
  const scaleY = annotationCanvas.height / rect.height;

  return {
    x: (event.clientX - rect.left) * scaleX,
    y: (event.clientY - rect.top) * scaleY
  };
}

function startDrawing(event) {
  if (!state.backgroundImage) {
    return;
  }

  if (state.toolMode === "stamp") {
    const point = getPointFromEvent(event);
    const existingStamp = findStampAtPoint(point);

    if (existingStamp) {
      state.selectedStampId = existingStamp.id;
      redrawCanvas();
      renderToolState();
      return;
    }

    const stamp = {
      id: `s${Date.now()}${Math.random().toString(16).slice(2)}`,
      x: point.x,
      y: point.y,
      label: state.activeStamp,
      color: brushColor.value
    };
    state.stamps.push(stamp);
    state.selectedStampId = stamp.id;
    redrawCanvas();
    renderToolState();
    return;
  }

  state.isDrawing = true;
  const point = getPointFromEvent(event);
  state.currentLine = {
    color: brushColor.value,
    size: Number(brushSize.value),
    points: [point]
  };
  redrawCanvas();
}

function continueDrawing(event) {
  if (!state.isDrawing || !state.currentLine) {
    return;
  }

  state.currentLine.points.push(getPointFromEvent(event));
  redrawCanvas();
}

function stopDrawing() {
  if (!state.isDrawing || !state.currentLine) {
    return;
  }

  state.drawingLines.push(state.currentLine);
  state.currentLine = null;
  state.isDrawing = false;
  redrawCanvas();
}

function resetBuilder() {
  betaForm.reset();
  state.draftMoves = [];
  state.draftVideos = [];
  renderMoveList();
  renderDraftVideos();
  clearCanvasState();

  if (state.imageObjectUrl) {
    URL.revokeObjectURL(state.imageObjectUrl);
    state.imageObjectUrl = "";
  }
}

function renderToolState() {
  toolModeButtons.forEach((button) => {
    button.classList.toggle("is-active", button.dataset.toolMode === state.toolMode);
  });

  stampButtons.forEach((button) => {
    button.classList.toggle("is-active", button.dataset.stamp === state.activeStamp);
    button.classList.toggle(
      "is-selected",
      state.selectedStampId !== null && button.dataset.stamp === state.activeStamp
    );
  });

  stampHelp.textContent = state.selectedStampId
    ? "Selected stamp: choose RH, LH, RF, or LF to change it, or remove it if it is in the wrong spot."
    : "Click a stamp on the photo, then choose a new hand or foot label.";

  removeStampButton.disabled = state.selectedStampId === null;
}

navTabs.forEach((tab) => {
  tab.addEventListener("click", () => {
    const targetView = tab.dataset.view;

    if (targetView === "login" && state.loggedIn) {
      state.loggedIn = false;
      state.currentUserId = "";
      state.latestSubmission = null;
      searchInput.value = "";
      renderAuth();
      renderProfile();
      renderCommunityResults();
      renderMyBeta();
      renderSubmission();
      setView("login");
      return;
    }

    setView(targetView);
  });
});

loginForm.addEventListener("submit", (event) => {
  event.preventDefault();

  if (state.loggedIn) {
    state.loggedIn = false;
    state.currentUserId = "";
    renderAuth();
    renderProfile();
    renderCommunityResults();
    renderMyBeta();
    setView("login");
    return;
  }

  const profile = ensureProfile(usernameInput.value.trim() || "climber");
  state.loggedIn = true;
  state.currentUserId = profile.id;
  renderAuth();
  renderProfile();
  renderCommunityResults(searchInput.value);
  renderMyBeta();
  setView("profile");
});

profileForm.addEventListener("submit", (event) => {
  event.preventDefault();

  const profile = currentProfile();
  if (!profile) {
    return;
  }

  profile.name = profileNameInput.value.trim();
  profile.accountName = profileAccountInput.value.trim();
  profile.height = profileHeightInput.value.trim();
  profile.apeIndex = profileApeIndexInput.value.trim();
  profile.age = profileAgeInput.value.trim();
  profile.gender = profileGenderInput.value.trim();
  profile.isPrivate = profilePrivateInput.checked;

  renderAuth();
  renderProfile();
  renderCommunityResults(searchInput.value);
  renderMyBeta();
});

searchInput.addEventListener("input", (event) => {
  renderCommunityResults(event.target.value);
});

chipButtons.forEach((chip) => {
  chip.addEventListener("click", () => {
    searchInput.value = chip.dataset.term;
    renderCommunityResults(chip.dataset.term);
  });
});

toolModeButtons.forEach((button) => {
  button.addEventListener("click", () => {
    state.toolMode = button.dataset.toolMode;
    renderToolState();
  });
});

stampButtons.forEach((button) => {
  button.addEventListener("click", () => {
    state.activeStamp = button.dataset.stamp;
    state.toolMode = "stamp";

    if (state.selectedStampId !== null) {
      const selectedStamp = state.stamps.find((stamp) => stamp.id === state.selectedStampId);
      if (selectedStamp) {
        selectedStamp.label = state.activeStamp;
        selectedStamp.color = brushColor.value;
        redrawCanvas();
      }
    }

    renderToolState();
  });
});

imageInput.addEventListener("change", (event) => {
  loadImageToCanvas(event.target.files[0]);
});

videoInput.addEventListener("change", (event) => {
  state.draftVideos.forEach((video) => URL.revokeObjectURL(video.url));
  state.draftVideos = [...event.target.files].map((file) => ({
    name: file.name,
    url: URL.createObjectURL(file)
  }));
  renderDraftVideos();
});

addMoveButton.addEventListener("click", () => {
  const title = moveTitleInput.value.trim();
  const comment = moveCommentInput.value.trim();

  if (!title || !comment) {
    return;
  }

  state.draftMoves.push({ title, comment });
  moveTitleInput.value = "";
  moveCommentInput.value = "";
  renderMoveList();
});

clearDrawingButton.addEventListener("click", () => {
  state.drawingLines = [];
  state.stamps = [];
  state.currentLine = null;
  state.selectedStampId = null;
  redrawCanvas();
  renderToolState();
});

removeStampButton.addEventListener("click", () => {
  if (state.selectedStampId === null) {
    return;
  }

  state.stamps = state.stamps.filter((stamp) => stamp.id !== state.selectedStampId);
  state.selectedStampId = null;
  redrawCanvas();
  renderToolState();
});

annotationCanvas.addEventListener("pointerdown", startDrawing);
annotationCanvas.addEventListener("pointermove", continueDrawing);
annotationCanvas.addEventListener("pointerup", stopDrawing);
annotationCanvas.addEventListener("pointerleave", stopDrawing);
annotationCanvas.addEventListener("pointercancel", stopDrawing);

betaForm.addEventListener("submit", (event) => {
  event.preventDefault();

  const name = routeInput.value.trim();
  const grade = gradeInput.value.trim();
  const location = locationInput.value.trim();
  const style = styleInput.value.trim();
  const summary = detailsInput.value.trim();
  const image = state.backgroundImage ? annotationCanvas.toDataURL("image/png") : "";
  const moves = state.draftMoves.length
    ? [...state.draftMoves]
    : summary
      ? [
          {
            title: "General sequence",
            comment: summary
          }
        ]
      : [];
  const videos = state.draftVideos.map((video) => ({ ...video }));

  const entry = {
    id: `b${Date.now()}`,
    ownerId: state.currentUserId,
    name,
    grade,
    location,
    style,
    summary,
    image,
    moves,
    videos
  };

  betaEntries.unshift(entry);
  state.latestSubmission = {
    name,
    grade,
    location,
    moveCount: moves.length,
    videoCount: videos.length
  };

  renderSubmission();
  renderCommunityResults(searchInput.value);
  renderMyBeta();
  resetBuilder();
  setView("my-beta");
});

renderAuth();
renderProfile();
renderCommunityResults();
renderMyBeta();
renderMoveList();
renderDraftVideos();
renderSubmission();
renderToolState();
setView("login");
