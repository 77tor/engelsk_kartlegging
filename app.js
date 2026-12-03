// === 1. FIREBASE KONFIGURASJON ===
const firebaseConfig = {
  apiKey: "AIzaSyA1CvUwB7FcDYcvOhFW35BAyi04Ewwb-pQ",
  authDomain: "np5-26-eng.firebaseapp.com",
  projectId: "np5-26-eng",
  storageBucket: "np5-26-eng.firebasestorage.app",
  messagingSenderId: "556748188532",
  appId: "1:556748188532:web:b814f1c3ea8ebbbd2d9a21",
  measurementId: "G-76MKET5NN3"
};

let db = null;
try {
  if (window.firebase) {
    firebase.initializeApp(firebaseConfig);
    db = firebase.firestore();
  }
} catch (err) {
  console.warn("Feil ved oppstart av Firebase:", err);
}

// === 2. ROLLESTYRING & AKTIV BRUKER ===
let userRole = null; // "student" eller "teacher"
let currentStudent = null;
let activeTasks = TASKS;

// Oppgavebanker per prøveår
const EXAM_BANKS = {
  "26": typeof TASKS !== "undefined" ? TASKS : [],
  "25": typeof TASKS_25 !== "undefined" ? TASKS_25 : []
};

function buildTasksFromPlan(plan, infoPrefix = "26", customTitle = null) {
  const bank = EXAM_BANKS[infoPrefix] || EXAM_BANKS["26"];
  const startInfo = bank.find(t => t.id.startsWith("info-1"));
  const endListenInfo = bank.find(t => t.id.startsWith("info-end-listening"));
  const startReadInfo = bank.find(t => t.id.startsWith("info-start-reading"));
  const endReadInfo = bank.find(t => t.id.startsWith("info-end-reading"));

  const listeningTasks = [];
  const readingTasks = [];
  let displayNum = 0;

  plan.forEach(item => {
    const sourceBank = EXAM_BANKS[item.exam] || [];
    const found = sourceBank.find(t => t.type !== "info" && t.number === item.number);
    if (!found) return;
    displayNum++;
    const cloned = {
      ...found,
      examSource: item.exam,
      originalNumber: found.number,
      taskKey: `${item.exam}:${found.number}`,
      number: displayNum
    };
    if (found.number <= 15) listeningTasks.push(cloned);
    else readingTasks.push(cloned);
  });

  const result = [];
  if (startInfo) {
    result.push({
      ...startInfo,
      title: customTitle || startInfo.title
    });
  }
  result.push(...listeningTasks);
  if (endListenInfo && listeningTasks.length > 0) result.push({ ...endListenInfo });
  if (startReadInfo && readingTasks.length > 0) result.push({ ...startReadInfo });
  result.push(...readingTasks);
  if (endReadInfo) result.push({ ...endReadInfo });
  return result;
}

function buildTasksForGrade(grade, mode = "grade") {
  if (mode === "exam-26") {
    return EXAM_BANKS["26"].map(t =>
      t.type === "info" ? { ...t } : { ...t, examSource: "26", originalNumber: t.number, taskKey: `26:${t.number}` }
    );
  }
  if (mode === "exam-25") {
    return EXAM_BANKS["25"].map(t =>
      t.type === "info" ? { ...t } : { ...t, examSource: "25", originalNumber: t.number, taskKey: `25:${t.number}` }
    );
  }
  const plan = GRADE_TASK_PLANS[grade] || GRADE_TASK_PLANS["7. trinn"];
  const title = grade ? `Kartleggingsprøve i engelsk – ${grade}` : "Kartleggingsprøve i engelsk";
  return buildTasksFromPlan(plan, "26", title);
}


function getCurrentSchoolPeriod(date = new Date()) {
  const year = date.getFullYear();
  const month = date.getMonth() + 1;
  return month >= 8 ? `Høsten ${year}` : `Våren ${year}`;
}

function generateSchoolPeriods(now = new Date()) {
  const startYear = 2026; // Første periode er Høsten 2026
  const currentYear = now.getFullYear();
  const currentMonth = now.getMonth() + 1; // 1 = januar, 8 = august

  const periods = [];
  for (let y = startYear; y <= currentYear; y++) {
    // Våren (fra 1. januar), hopper over Våren 2026
    if (y > startYear) {
      periods.push(`Våren ${y}`);
    }
    // Høsten (fra 1. august)
    if (y < currentYear || currentMonth >= 8) {
      periods.push(`Høsten ${y}`);
    }
  }
  return periods;
}

// Tolker prøvekode på formatet H265A, V276C osv.
function parseExamCode(rawCode) {
  const code = (rawCode || "").trim().toUpperCase();
  const match = code.match(/^([HV])(\d{2})([4-7])([A-ZÆØÅ])$/);
  if (!match) return null;

  const [, semesterCode, yearShort, gradeDigit, classLetter] = match;
  return {
    code,
    semester: semesterCode === "H" ? "Høst" : "Vår",
    year: `20${yearShort}`,
    termLabel: `${semesterCode}${yearShort}`, // F.eks. "H26"
    grade: `${gradeDigit}. trinn`,
    className: classLetter
  };
}

// === 3. TILSTAND FOR PRØVEN ===
let currentIndex = 0;
let debugCoords = false;
let showAnswerArea = false;
let selectedOrderCardId = null;
let selectedDragItemId = null;

const userAnswers = {};
const playCounts = {};
let activeAudio = null;

// DOM-elementer
const taskContainer = document.getElementById("task-container");
const paginationList = document.getElementById("pagination-list");
const prevBtn = document.getElementById("prev-btn");
const nextBtn = document.getElementById("next-btn");
const overviewBtn = document.getElementById("overview-btn");
const overviewModal = document.getElementById("overview-modal");
const closeOverview = document.getElementById("close-overview");
const overviewGrid = document.getElementById("overview-grid");
const finishTestBtn = document.getElementById("finish-test-btn");
const totalTasksCount = document.getElementById("total-tasks-count");
const debugCoordBtn = document.getElementById("debug-coord-btn");

// === 4. LYDAVSPILLER (UDIR-STIL) ===
function stopActiveAudio() {
  if (activeAudio) {
    activeAudio.pause();
    activeAudio.currentTime = 0;
    activeAudio = null;
  }
}

function createAudioPlayer(label, src, audioKey, maxPlays = null) {
  const wrapper = document.createElement("div");
  wrapper.className = "audio-block";

  if (label) {
    const lbl = document.createElement("label");
    lbl.textContent = label;
    wrapper.appendChild(lbl);
  }

  const player = document.createElement("div");
  player.className = "udir-player";

  const playBtn = document.createElement("button");
  playBtn.className = "play-btn";
  playBtn.innerHTML = "&#9654;";
  playBtn.setAttribute("aria-label", `Spill av ${label || "lyd"}`);

  let counterEl = null;
  if (maxPlays !== null) {
    counterEl = document.createElement("div");
    counterEl.className = "play-counter";
    const used = playCounts[audioKey] || 0;
    counterEl.textContent = `SPILL AV: ${used} / ${maxPlays}`;
  }

  const progressArea = document.createElement("div");
  progressArea.className = "progress-area";
  const progressFill = document.createElement("div");
  progressFill.className = "progress-fill";
  progressArea.appendChild(progressFill);

  const volumeArea = document.createElement("div");
  volumeArea.className = "volume-area";
  volumeArea.innerHTML = `
    <svg width="16" height="16" viewBox="0 0 24 24" fill="#6aa5d8">
      <path d="M3 9v6h4l5 5V4L7 9H3zm13.5 3c0-1.77-1.02-3.29-2.5-4.03v8.05c1.48-.73 2.5-2.25 2.5-4.02z"/>
    </svg>
    <input type="range" class="volume-slider" min="0" max="1" step="0.05" value="1" aria-label="Volum">
  `;

  player.appendChild(playBtn);
  if (counterEl) player.appendChild(counterEl);
  player.appendChild(progressArea);
  player.appendChild(volumeArea);
  wrapper.appendChild(player);

  const audio = new Audio(src);
  const slider = volumeArea.querySelector(".volume-slider");
  slider.addEventListener("input", () => {
    audio.volume = slider.value;
  });

  if (maxPlays !== null && (playCounts[audioKey] || 0) >= maxPlays) {
    playBtn.disabled = true;
  }

  playBtn.addEventListener("click", () => {
    if (!audio.paused) {
      audio.pause();
      playBtn.innerHTML = "&#9654;";
      return;
    }

    if (audio.currentTime === 0 && maxPlays !== null) {
      const currentUsed = playCounts[audioKey] || 0;
      if (currentUsed >= maxPlays) {
        playBtn.disabled = true;
        return;
      }
      playCounts[audioKey] = currentUsed + 1;
      if (counterEl) counterEl.textContent = `SPILL AV: ${playCounts[audioKey]} / ${maxPlays}`;
    }

    stopActiveAudio();
    activeAudio = audio;
    audio.play().catch(() => {
      alert(`Fant ikke lydfilen: ${src}\nLegg lydfilen i mappen "audio/" med dette filnavnet.`);
    });
    playBtn.innerHTML = "&#10074;&#10074;";
  });

  audio.addEventListener("timeupdate", () => {
    if (audio.duration) {
      progressFill.style.width = `${(audio.currentTime / audio.duration) * 100}%`;
    }
  });

  audio.addEventListener("ended", () => {
    playBtn.innerHTML = "&#9654;";
    progressFill.style.width = "0%";
    audio.currentTime = 0;
    activeAudio = null;
    if (maxPlays !== null && (playCounts[audioKey] || 0) >= maxPlays) {
      playBtn.disabled = true;
    }
  });

  return wrapper;
}

// === 5. SJEKK OM OPPGAVE ER BESVART ===
function isTaskAnswered(task) {
  const ans = userAnswers[task.id];
  if (ans === undefined || ans === null) return false;

  if (task.type === "multi-text-choice") {
    return task.questions.every(q => ans[q.id] !== undefined);
  }
  if (task.type === "image-order") {
    return Array.isArray(ans) && ans.every(item => item !== null);
  }
  if (task.type === "table-match") {
    return Array.isArray(ans) && ans.length > 0;
  }
  if (task.type === "cloze-dropdown") {
    const blanks = task.segments.filter(s => typeof s === "object");
    return blanks.every(b => ans[b.id] !== undefined && ans[b.id] !== "");
  }
  if (task.type === "cloze-text-input") {
    const blanks = task.paragraphs.flat().filter(s => typeof s === "object");
    return blanks.every(b => ans[b.id] && ans[b.id].trim().length > 0);
  }
  return true;
}


function openTeacherSubmitCodeModal({ isIncomplete = false, closeOverviewAfter = false } = {}) {
  const existing = document.getElementById("teacher-code-modal");
  if (existing) existing.remove();

  const overlay = document.createElement("div");
  overlay.id = "teacher-code-modal";
  overlay.style.cssText = "position:fixed;inset:0;background:rgba(0,0,0,0.55);display:flex;align-items:center;justify-content:center;z-index:3000;padding:16px;";

  const title = isIncomplete ? "Lever uferdig prøve (lærerkode)" : "Godkjenn og lever prøve";
  const desc = isIncomplete
    ? "Prøven har ubesvarte oppgaver. Lærer må taste inn koden for å levere uferdig prøve."
    : "Lærer må taste inn koden for å godkjenne og levere prøven.";

  overlay.innerHTML = `
    <div class="modal-content" style="background:#fff;border-radius:12px;padding:24px;width:100%;max-width:420px;text-align:center;box-shadow:0 10px 30px rgba(0,0,0,0.25);">
      <div class="modal-header" style="display:flex;align-items:center;justify-content:space-between;margin-bottom:8px;">
        <h3 style="margin:0;font-size:18px;color:#1f2428;">${title}</h3>
        <button type="button" class="close-btn" id="close-teacher-code-modal" style="background:none;border:none;font-size:22px;cursor:pointer;color:#57606a;line-height:1;">&times;</button>
      </div>
      <p style="font-size:14.5px;color:#57606a;margin:8px 0 16px;line-height:1.45;">${desc}</p>
      <input type="password" id="teacher-modal-code-input" inputmode="numeric" maxlength="6" placeholder="Tast inn lærerkode..." autocomplete="off"
        style="width:100%;box-sizing:border-box;height:44px;text-align:center;font-size:18px;font-weight:700;letter-spacing:3px;border:1.5px solid #0066cc;border-radius:8px;margin-bottom:10px;" />
      <div id="teacher-modal-code-error" class="portal-error-msg hidden" style="margin-bottom:10px;"></div>
      <div style="display:flex;gap:10px;justify-content:center;margin-top:6px;">
        <button type="button" id="cancel-teacher-code-btn" class="portal-btn secondary" style="flex:1;">Avbryt</button>
        <button type="button" id="confirm-teacher-code-btn" class="portal-btn primary" style="flex:1;">Lever prøve</button>
      </div>
    </div>
  `;

  document.body.appendChild(overlay);

  const input = overlay.querySelector("#teacher-modal-code-input");
  const errorEl = overlay.querySelector("#teacher-modal-code-error");
  const closeModal = () => overlay.remove();

  overlay.querySelector("#close-teacher-code-modal").addEventListener("click", closeModal);
  overlay.querySelector("#cancel-teacher-code-btn").addEventListener("click", closeModal);

  const verifyAndSubmit = () => {
    if ((input.value || "").trim() === TEACHER_SUBMIT_CODE) {
      closeModal();
      if (closeOverviewAfter && typeof overviewModal !== "undefined") {
        overviewModal.classList.add("hidden");
      }
      showResults();
    } else {
      errorEl.textContent = "Feil lærerkode. Prøv igjen.";
      errorEl.classList.remove("hidden");
      input.value = "";
      input.focus();
    }
  };

  overlay.querySelector("#confirm-teacher-code-btn").addEventListener("click", verifyAndSubmit);
  input.addEventListener("keydown", (e) => {
    if (e.key === "Enter") {
      e.preventDefault();
      verifyAndSubmit();
    } else if (e.key === "Escape") {
      closeModal();
    }
  });

  setTimeout(() => input.focus(), 30);
}

function buildFinalOverviewPanel(container, { allowClose = false } = {}) {
  const questionTasks = activeTasks
    .map((task, idx) => ({ task, idx }))
    .filter(({ task }) => task.type !== "info");

  const unanswered = questionTasks.filter(({ task }) => !isTaskAnswered(task));
  const allAnswered = unanswered.length === 0;

  const wrapper = document.createElement("div");
  wrapper.className = "final-overview-card";

  // Tittel + evt. lukkeknapp (kun i pop-up underveis)
  const header = document.createElement("div");
  header.className = "final-overview-header";
  header.innerHTML = `<h2>Oversikt over oppgaver</h2>`;
  if (allowClose) {
    const closeBtn = document.createElement("button");
    closeBtn.type = "button";
    closeBtn.className = "close-btn";
    closeBtn.innerHTML = "&times;";
    closeBtn.addEventListener("click", () => overviewModal.classList.add("hidden"));
    header.appendChild(closeBtn);
  }
  wrapper.appendChild(header);

  // Rutenett med alle oppgavene
  const grid = document.createElement("div");
  grid.className = "overview-grid";
  questionTasks.forEach(({ task, idx }) => {
    const answered = isTaskAnswered(task);
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = `overview-item ${answered ? "answered" : ""}`;
    btn.textContent = task.number;
    btn.title = answered ? `Oppgave ${task.number}: Besvart` : `Oppgave ${task.number}: Ikke besvart`;
    btn.addEventListener("click", () => {
      if (allowClose) overviewModal.classList.add("hidden");
      currentIndex = idx;
      renderTask(currentIndex);
      renderPagination();
    });
    grid.appendChild(btn);
  });
  wrapper.appendChild(grid);

  // Forklaring på farger
  const legend = document.createElement("div");
  legend.className = "final-overview-legend";
  legend.innerHTML = `
    <span><i class="legend-box answered"></i> Besvart (${questionTasks.length - unanswered.length} av ${questionTasks.length})</span>
    <span><i class="legend-box"></i> Ikke besvart (${unanswered.length})</span>
  `;
  wrapper.appendChild(legend);

  // Status og lærerkontroll
  const statusBox = document.createElement("div");
  statusBox.className = "final-submit-box";

  if (userRole === "teacher") {
    statusBox.innerHTML = `
      <p class="final-info-ok">Lærervisning: Du kan forhåndsvise resultatet direkte.</p>
      <button type="button" id="teacher-direct-submit-btn" class="portal-btn primary">Vis resultatoversikt</button>
    `;
    wrapper.appendChild(statusBox);
    container.appendChild(wrapper);
    statusBox.querySelector("#teacher-direct-submit-btn").addEventListener("click", showResults);
    return;
  }

  if (!allAnswered) {
    const missingList = unanswered.map(u => u.task.number).join(", ");
    statusBox.classList.add("locked");
    statusBox.innerHTML = `
      <p class="final-warn-title">Du kan ikke levere prøven ennå</p>
      <p class="final-warn-text">Du må svare på alle oppgavene før du kan levere. Klikk på de hvite tallene over for å gå til oppgavene som mangler (<strong>oppgave ${missingList}</strong>).</p>
    `;
    wrapper.appendChild(statusBox);

    // Diskret knapp nederst til høyre for lærer som vil levere uferdig prøve
    const subtleRow = document.createElement("div");
    subtleRow.className = "subtle-incomplete-row";
    subtleRow.innerHTML = `<button type="button" class="subtle-incomplete-btn">Lever uferdig prøve</button>`;
    wrapper.appendChild(subtleRow);
    container.appendChild(wrapper);

    subtleRow.querySelector(".subtle-incomplete-btn").addEventListener("click", () => {
      openTeacherSubmitCodeModal({ isIncomplete: true, closeOverviewAfter: allowClose });
    });
  } else {
    statusBox.classList.add("ready");
    statusBox.innerHTML = `
      <p class="final-ready-title">Alle oppgavene er besvart!</p>
      <p class="final-ready-text">Rekk opp hånden. <strong>En lærer må se over skjermen din</strong> før dere trykker på knappen under for å levere prøven.</p>
      <button type="button" id="open-teacher-submit-btn" class="portal-btn primary">Lever prøve</button>
    `;
    wrapper.appendChild(statusBox);
    container.appendChild(wrapper);

    statusBox.querySelector("#open-teacher-submit-btn").addEventListener("click", () => {
      openTeacherSubmitCodeModal({ isIncomplete: false, closeOverviewAfter: allowClose });
    });
  }
}

// === 6. VISNING AV OPPGAVE ===
function renderTask(index) {
  const task = activeTasks[index];
  if (!task) return;
  taskContainer.innerHTML = "";

  prevBtn.disabled = index === 0;
  nextBtn.disabled = index === activeTasks.length - 1;

  // Infoskjerm ("i")
  if (task.type === "info") {
    // Siste "i"-side: vis oppgaveoversikt og lærerkontroll for innlevering
    if (index === activeTasks.length - 1 && task.layout !== "answer-key") {
      buildFinalOverviewPanel(taskContainer, { allowClose: false });
      return;
    }

    if (task.layout === "answer-key") {
      const wrap = document.createElement("div");
      wrap.className = "answer-key-container";
      wrap.innerHTML = `<h2 class="answer-key-title">${task.title || "Answer key"}</h2>`;

      const table = document.createElement("table");
      table.className = "answer-key-table";
      table.innerHTML = `
        <thead>
          <tr>
            <th style="width:65px;">Task</th>
            <th style="width:165px;">Format</th>
            <th>Question/Instruction</th>
            <th style="width:340px;">Answer</th>
          </tr>
        </thead>
      `;

      const tbody = document.createElement("tbody");
      (task.rows || []).forEach(r => {
        const tr = document.createElement("tr");
        if (r.section) {
          tr.className = "section-row";
          tr.innerHTML = `<td></td><td>${r.section}</td><td></td><td></td>`;
        } else {
          tr.innerHTML = `
            <td><strong>${r.task}</strong></td>
            <td>${r.format}</td>
            <td>${r.question}</td>
            <td>${r.answer}</td>
          `;
        }
        tbody.appendChild(tr);
      });

      table.appendChild(tbody);
      wrap.appendChild(table);
      taskContainer.appendChild(wrap);
      return;
    }

    if (task.layout === "clean") {
      const wrap = document.createElement("div");
      wrap.className = "clean-info-screen";

      if (task.instructionAudio) {
        const row = document.createElement("div");
        row.className = "audio-row single";
        row.appendChild(createAudioPlayer("", task.instructionAudio, `${task.id}-instr`, task.maxPlays || null));
        wrap.appendChild(row);
      }

      (task.lines || []).forEach(line => {
        const p = document.createElement("p");
        p.className = "clean-info-line";
        p.textContent = line;
        wrap.appendChild(p);
      });

      taskContainer.appendChild(wrap);
      return;
    }

    const box = document.createElement("div");
    box.className = "info-box";
    box.innerHTML = `<h2>${task.title}</h2><p>${task.text}</p>`;
    taskContainer.appendChild(box);

    if (task.instructionAudio) {
      const row = document.createElement("div");
      row.className = "audio-row single";
      row.style.marginTop = "20px";
      row.appendChild(createAudioPlayer("Instruction", task.instructionAudio, `${task.id}-instr`, null));
      taskContainer.appendChild(row);
    }
    return;
  }

  // Oppgavetekst øverst
  if (task.prompt) {
    const promptEl = document.createElement("p");
    promptEl.className = "prompt-text";
    promptEl.textContent = task.prompt;
    taskContainer.appendChild(promptEl);
  }

  // Lydavspillere
  if (task.questionAudio) {
    const gridAudio = document.createElement("div");
    gridAudio.className = "audio-grid-three";

    if (task.instructionAudio) {
      const instrBlock = createAudioPlayer("Instruction", task.instructionAudio, `${task.id}-instr`, null);
      instrBlock.classList.add("pos-instruction");
      gridAudio.appendChild(instrBlock);
    }

    const qBlock = createAudioPlayer("Question", task.questionAudio, `${task.id}-question`, null);
    qBlock.classList.add("pos-question");
    gridAudio.appendChild(qBlock);

    if (task.listeningAudio) {
      const listenBlock = createAudioPlayer("Listening text", task.listeningAudio, `${task.id}-listen`, task.maxPlays || 2);
      listenBlock.classList.add("pos-listening");
      gridAudio.appendChild(listenBlock);
    }

    taskContainer.appendChild(gridAudio);
  } else if (task.instructionAudio || task.listeningAudio) {
    const audioRow = document.createElement("div");
    audioRow.className = "audio-row";

    if (task.instructionAudio) {
      audioRow.appendChild(createAudioPlayer("Instruction", task.instructionAudio, `${task.id}-instr`, null));
    }
    if (task.listeningAudio) {
      audioRow.appendChild(createAudioPlayer("Listening text", task.listeningAudio, `${task.id}-listen`, task.maxPlays || 2));
    }
    taskContainer.appendChild(audioRow);
  }

// Lesetekst (for lesedelen, oppgave 16+)
  if (task.readingText) {
    const paragraphs = Array.isArray(task.readingText) ? task.readingText : [task.readingText];

    if (task.sideBox || task.sideImage || task.rightTable) {
      const grid = document.createElement("div");
      grid.className = "reading-layout-grid";

      const mainCol = document.createElement("div");
      mainCol.className = "reading-main-col reading-text-box";
      mainCol.style.marginBottom = "0";
      paragraphs.forEach(txt => {
        const p = document.createElement("p");
        p.textContent = txt;
        mainCol.appendChild(p);
      });

      if (task.sideBox && task.sideBox.position === "below-text") {
        const box = document.createElement("div");
        box.className = "reading-side-box bordered";
        task.sideBox.lines.forEach(line => {
          const p = document.createElement("p");
          p.innerHTML = line;
          box.appendChild(p);
        });
        mainCol.appendChild(box);
      }

      grid.appendChild(mainCol);

      if (task.sideBox && task.sideBox.position !== "below-text") {
        const box = document.createElement("div");
        box.className = "reading-side-box";
        task.sideBox.lines.forEach(line => {
          const p = document.createElement("p");
          p.innerHTML = line;
          box.appendChild(p);
        });
        grid.appendChild(box);
      }

      if (task.sideImage) {
        const imgWrap = document.createElement("div");
        imgWrap.className = "reading-side-image";
        imgWrap.innerHTML = `<img src="${task.sideImage}" alt="">`;
        grid.appendChild(imgWrap);
      }

      if (task.rightTable) {
        const tblWrap = document.createElement("div");
        tblWrap.className = "reading-side-image";
        const tbl = document.createElement("table");
        tbl.className = "answer-key-table";
        let html = `<thead><tr>${task.rightTable.headers.map(h => `<th>${h}</th>`).join("")}</tr></thead><tbody>`;
        task.rightTable.rows.forEach(r => {
          html += `<tr><td><strong>${r[0]}</strong></td><td>${r[1]}</td></tr>`;
        });
        html += `</tbody>`;
        tbl.innerHTML = html;
        tblWrap.appendChild(tbl);
        grid.appendChild(tblWrap);
      }

      taskContainer.appendChild(grid);
    } else {
      const readBox = document.createElement("div");
      readBox.className = "reading-text-box";
      paragraphs.forEach(txt => {
        const p = document.createElement("p");
        p.textContent = txt;
        readBox.appendChild(p);
      });
      taskContainer.appendChild(readBox);
    }

    if (task.bottomBoxes && task.bottomBoxes.length) {
      const boxGrid = document.createElement("div");
      boxGrid.style.display = "grid";
      boxGrid.style.gridTemplateColumns = "1fr 1fr";
      boxGrid.style.gap = "16px";
      boxGrid.style.margin = "16px 0";
      task.bottomBoxes.forEach(b => {
        const box = document.createElement("div");
        box.className = "reading-side-box bordered";
        b.lines.forEach(line => {
          const p = document.createElement("p");
          p.innerHTML = line;
          box.appendChild(p);
        });
        boxGrid.appendChild(box);
      });
      taskContainer.appendChild(boxGrid);
    }
  }


  // OPPGAVETYPE 1: Klikk i stort bilde (Hotspot)
  if (task.type === "hotspot") {
    const wrapper = document.createElement("div");
    wrapper.className = "hotspot-wrapper";

    const img = document.createElement("img");
    img.src = task.image;
    img.alt = `Oppgave ${task.number}`;
    wrapper.appendChild(img);

    const saved = userAnswers[task.id];
    if (saved) {
      const marker = document.createElement("div");
      marker.className = "click-marker";
      marker.style.left = `${saved.x}%`;
      marker.style.top = `${saved.y}%`;
      wrapper.appendChild(marker);
    }

    if (showAnswerArea) {
      const areas = task.targetAreas || (task.targetArea ? [task.targetArea] : []);
      areas.forEach(area => {
        const zone = document.createElement("div");
        zone.className = "answer-zone-overlay";
        zone.style.left = `${area.xMin}%`;
        zone.style.top = `${area.yMin}%`;
        zone.style.width = `${area.xMax - area.xMin}%`;
        zone.style.height = `${area.yMax - area.yMin}%`;
        wrapper.appendChild(zone);
      });
    }

    wrapper.addEventListener("click", (e) => {
      const rect = wrapper.getBoundingClientRect();
      const xPct = Math.round(((e.clientX - rect.left) / rect.width) * 1000) / 10;
      const yPct = Math.round(((e.clientY - rect.top) / rect.height) * 1000) / 10;

      if (debugCoords) {
        alert(`Klikk-posisjon:\nX: ${xPct}%\nY: ${yPct}%\n\nBruk f.eks. xMin: ${Math.max(0, Math.floor(xPct - 5))}, xMax: ${Math.min(100, Math.ceil(xPct + 5))}, yMin: ${Math.max(0, Math.floor(yPct - 5))}, yMax: ${Math.min(100, Math.ceil(yPct + 5))}`);
      }

      userAnswers[task.id] = { x: xPct, y: yPct };
      renderTask(index);
      renderPagination();
    });

    taskContainer.appendChild(wrapper);
  }

  // OPPGAVETYPE 2: Velg blant 4 bilder
  if (task.type === "image-choice") {
    if (task.questionText) {
      const qHeading = document.createElement("div");
      qHeading.className = "question-heading";
      qHeading.textContent = task.questionText;
      taskContainer.appendChild(qHeading);
    }

    const grid = document.createElement("div");
    grid.className = "image-choices-grid";

    task.options.forEach(opt => {
      const card = document.createElement("div");
      card.className = "image-choice-card";
      if (userAnswers[task.id] === opt.id) card.classList.add("selected");
      if (showAnswerArea && opt.id === task.correctOption) card.classList.add("answer-highlight");

      const img = document.createElement("img");
      img.src = opt.image;
      img.alt = opt.alt || opt.id;
      card.appendChild(img);

      card.addEventListener("click", () => {
        userAnswers[task.id] = opt.id;
        renderTask(index);
        renderPagination();
      });

      grid.appendChild(card);
    });

    taskContainer.appendChild(grid);
  }

  // OPPGAVETYPE 3: Tekstalternativer (Flervalg)
  if (task.type === "text-choice") {
    if (task.questionText) {
      const qHeading = document.createElement("div");
      qHeading.className = "question-heading";
      qHeading.textContent = task.questionText;
      taskContainer.appendChild(qHeading);
    }

    const list = document.createElement("div");
    list.className = "text-choices-list";

    task.options.forEach(opt => {
      const item = document.createElement("div");
      item.className = "text-choice-item";
      if (userAnswers[task.id] === opt.id) item.classList.add("selected");
      if (showAnswerArea && opt.id === task.correctOption) item.classList.add("answer-highlight");

      item.innerHTML = `<span class="radio-circle"></span><span>${opt.text}</span>`;

      item.addEventListener("click", () => {
        userAnswers[task.id] = opt.id;
        renderTask(index);
        renderPagination();
      });

      list.appendChild(item);
    });

    taskContainer.appendChild(list);
  }

  // OPPGAVETYPE 4: Flere flervalgsspørsmål på samme side
  if (task.type === "multi-text-choice") {
    if (!userAnswers[task.id]) userAnswers[task.id] = {};

    const wrapper = document.createElement("div");
    if (task.columns === 2) wrapper.className = "multi-questions-two-col";

    task.questions.forEach(q => {
      const qBlock = document.createElement("div");
      qBlock.className = "multi-question-block";

      const qHeading = document.createElement("div");
      qHeading.className = "question-heading";
      qHeading.textContent = q.questionText;
      qBlock.appendChild(qHeading);

      const list = document.createElement("div");
      list.className = "text-choices-list";

      q.options.forEach(opt => {
        const item = document.createElement("div");
        item.className = "text-choice-item";
        if (userAnswers[task.id][q.id] === opt.id) item.classList.add("selected");
        if (showAnswerArea && opt.id === q.correctOption) item.classList.add("answer-highlight");

        item.innerHTML = `<span class="radio-circle"></span><span>${opt.text}</span>`;

        item.addEventListener("click", () => {
          userAnswers[task.id][q.id] = opt.id;
          renderTask(index);
          renderPagination();
        });

        list.appendChild(item);
      });

      qBlock.appendChild(list);
      wrapper.appendChild(qBlock);
    });

    taskContainer.appendChild(wrapper);
  }

  // OPPGAVETYPE 5: Rekkefølgeoppgave med bilder
  if (task.type === "image-order") {
    const slotCount = task.correctOrder.length;
    if (!userAnswers[task.id]) {
      userAnswers[task.id] = new Array(slotCount).fill(null);
    }
    const currentSlots = userAnswers[task.id];

    const layout = document.createElement("div");
    layout.className = "order-task-layout";

    if (task.givenPicture) {
      const givenWrap = document.createElement("div");
      givenWrap.className = "given-picture-wrapper";
      givenWrap.innerHTML = `
        <div class="given-picture-label">Given picture:</div>
        <div class="given-picture-box">
          <span>0.</span>
          <img src="${task.givenPicture.image}" alt="Given picture">
        </div>
      `;
      layout.appendChild(givenWrap);
    }

    const pool = document.createElement("div");
    pool.className = "order-pool";

    task.items.forEach(item => {
      const isPlaced = currentSlots.includes(item.id);
      const card = document.createElement("div");
      card.className = "order-card";
      if (isPlaced) card.classList.add("used");
      if (selectedOrderCardId === item.id) card.classList.add("selected-for-move");

      card.draggable = !isPlaced;
      card.innerHTML = `<span class="grip-dots">&#8942;&#8942;</span><img src="${item.image}" alt="${item.alt || item.id}">`;

      card.addEventListener("click", () => {
        if (isPlaced) return;
        selectedOrderCardId = (selectedOrderCardId === item.id) ? null : item.id;
        renderTask(index);
      });

      card.addEventListener("dragstart", (e) => {
        e.dataTransfer.setData("text/plain", item.id);
        selectedOrderCardId = item.id;
      });

      pool.appendChild(card);
    });

    const slotsContainer = document.createElement("div");
    slotsContainer.className = "order-slots-container";

    for (let i = 0; i < slotCount; i++) {
      const row = document.createElement("div");
      row.className = "order-slot-row";

      const num = document.createElement("span");
      num.className = "order-slot-num";
      num.textContent = `${i + 1}.`;
      row.appendChild(num);

      const box = document.createElement("div");
      box.className = "order-slot-box";
      if (showAnswerArea) box.classList.add("correct-slot");

      const placedId = currentSlots[i];
      if (placedId) {
        const placedItem = task.items.find(it => it.id === placedId);
        box.classList.add("filled");
        box.innerHTML = `<span class="grip-dots">&#8942;&#8942;</span><img src="${placedItem.image}" alt="">`;
      } else if (showAnswerArea) {
        const fasitItem = task.items.find(it => it.id === task.correctOrder[i]);
        box.innerHTML = `<span style="color:#155724;font-size:13px;">Fasit: ${fasitItem ? fasitItem.alt || fasitItem.id : ""}</span>`;
      }

      box.addEventListener("click", () => {
        if (selectedOrderCardId) {
          currentSlots[i] = selectedOrderCardId;
          selectedOrderCardId = null;
        } else if (currentSlots[i]) {
          currentSlots[i] = null;
        }
        renderTask(index);
        renderPagination();
      });

      box.addEventListener("dragover", (e) => e.preventDefault());
      box.addEventListener("drop", (e) => {
        e.preventDefault();
        const draggedId = e.dataTransfer.getData("text/plain") || selectedOrderCardId;
        if (draggedId) {
          const oldIdx = currentSlots.indexOf(draggedId);
          if (oldIdx !== -1) currentSlots[oldIdx] = null;
          currentSlots[i] = draggedId;
          selectedOrderCardId = null;
          renderTask(index);
          renderPagination();
        }
      });

      row.appendChild(box);
      slotsContainer.appendChild(row);
    }

    layout.appendChild(pool);
    layout.appendChild(slotsContainer);
    taskContainer.appendChild(layout);
  }

  // OPPGAVETYPE 6: Krysstabell / matrise (maks 1 person per bilde)
  if (task.type === "table-match") {
    const maxSelections = task.maxSelections || 4;
    if (!Array.isArray(userAnswers[task.id])) {
      userAnswers[task.id] = [];
    }
    const selectedCells = userAnswers[task.id];

    if (task.questionText) {
      const qHeading = document.createElement("div");
      qHeading.className = "question-heading";
      qHeading.textContent = task.questionText;
      taskContainer.appendChild(qHeading);
    }

    const banner = document.createElement("div");
    banner.className = "matrix-banner";
    banner.textContent = task.helperText || `Du må lage opptil ${maxSelections} koblinger`;
    taskContainer.appendChild(banner);

    const table = document.createElement("table");
    table.className = "matrix-table";

    const thead = document.createElement("thead");
    const headRow = document.createElement("tr");
    const corner = document.createElement("th");
    corner.className = "empty-corner";
    headRow.appendChild(corner);

    task.columns.forEach(col => {
      const th = document.createElement("th");
      th.textContent = col.label;
      headRow.appendChild(th);
    });
    thead.appendChild(headRow);
    table.appendChild(thead);

    const tbody = document.createElement("tbody");
    task.rows.forEach(row => {
      const tr = document.createElement("tr");

const imgTd = document.createElement("td");
      imgTd.className = "row-img-cell";
      if (row.image) {
        imgTd.innerHTML = `<img src="${row.image}" alt="${row.alt || row.id}">`;
      } else {
        imgTd.textContent = row.label || row.id;
        imgTd.style.fontWeight = "600";
        imgTd.style.padding = "12px 16px";
        imgTd.style.textAlign = "left";
      }
      tr.appendChild(imgTd);

      task.columns.forEach(col => {
        const cellKey = `${row.id}:${col.id}`;
        const td = document.createElement("td");
        td.className = "matrix-cell";

        if (selectedCells.includes(cellKey)) td.classList.add("selected");
        if (showAnswerArea && task.correctPairs.includes(cellKey)) td.classList.add("answer-highlight");

        td.innerHTML = `<span class="radio-circle"></span>`;

        td.addEventListener("click", () => {
          const idx = selectedCells.indexOf(cellKey);
          if (idx !== -1) {
            selectedCells.splice(idx, 1);
          } else {
            const existingRowIdx = selectedCells.findIndex(k => k.startsWith(`${row.id}:`));
            if (existingRowIdx !== -1) {
              selectedCells[existingRowIdx] = cellKey;
            } else if (selectedCells.length < maxSelections) {
              selectedCells.push(cellKey);
            } else {
              alert(`Du kan maksimalt velge ${maxSelections} ruter i tabellen.`);
              return;
            }
          }
          renderTask(index);
          renderPagination();
        });

        tr.appendChild(td);
      });

      tbody.appendChild(tr);
    });

    table.appendChild(tbody);
    taskContainer.appendChild(table);
  }

  // OPPGAVETYPE 7: Velg/dra lite bilde inn i stort bilde
  if (task.type === "drag-to-hotspot") {
    if (task.questionText) {
      const qHeading = document.createElement("div");
      qHeading.className = "question-heading";
      qHeading.textContent = task.questionText;
      taskContainer.appendChild(qHeading);
    }

    const saved = userAnswers[task.id];
    if (!selectedDragItemId && saved) selectedDragItemId = saved.itemId;

    const layout = document.createElement("div");
    layout.className = "drag-hotspot-layout";

    const sidebar = document.createElement("div");
    sidebar.className = "drag-items-sidebar";

    task.items.forEach(it => {
      const box = document.createElement("div");
      box.className = "drag-item-box";
      if (selectedDragItemId === it.id) box.classList.add("selected-item");
      if (showAnswerArea && it.id === task.correctItemId) box.classList.add("answer-highlight");

      box.draggable = true;
      box.innerHTML = `<img src="${it.image}" alt="${it.alt || it.id}">`;

      box.addEventListener("click", () => {
        selectedDragItemId = it.id;
        if (userAnswers[task.id]) userAnswers[task.id].itemId = it.id;
        renderTask(index);
      });

      box.addEventListener("dragstart", (e) => {
        selectedDragItemId = it.id;
        e.dataTransfer.setData("text/plain", it.id);
      });

      sidebar.appendChild(box);
    });

    const wrapper = document.createElement("div");
    wrapper.className = "hotspot-wrapper";

    const img = document.createElement("img");
    img.src = task.image;
    img.alt = `Oppgave ${task.number}`;
    wrapper.appendChild(img);

    if (saved && saved.x !== undefined) {
      const placedItem = task.items.find(it => it.id === saved.itemId);
      if (placedItem) {
        const pin = document.createElement("div");
        pin.className = "placed-item-pin";
        pin.style.left = `${saved.x}%`;
        pin.style.top = `${saved.y}%`;
        pin.innerHTML = `<img src="${placedItem.image}" alt="">`;
        wrapper.appendChild(pin);
      }
    }

    if (showAnswerArea) {
      const areas = task.targetAreas || (task.targetArea ? [task.targetArea] : []);
      areas.forEach(area => {
        const zone = document.createElement("div");
        zone.className = "answer-zone-overlay";
        zone.style.left = `${area.xMin}%`;
        zone.style.top = `${area.yMin}%`;
        zone.style.width = `${area.xMax - area.xMin}%`;
        zone.style.height = `${area.yMax - area.yMin}%`;
        wrapper.appendChild(zone);
      });
    }

    function placeOnImage(clientX, clientY, itemId) {
      const rect = wrapper.getBoundingClientRect();
      const xPct = Math.round(((clientX - rect.left) / rect.width) * 1000) / 10;
      const yPct = Math.round(((clientY - rect.top) / rect.height) * 1000) / 10;

      if (debugCoords) {
        alert(`Klikk-posisjon:\nX: ${xPct}%\nY: ${yPct}%`);
      }
      if (!itemId) {
        alert("Klikk først på ett av bildene til venstre (eller dra det inn i bildet).");
        return;
      }

      userAnswers[task.id] = { itemId, x: xPct, y: yPct };
      renderTask(index);
      renderPagination();
    }

    wrapper.addEventListener("click", (e) => placeOnImage(e.clientX, e.clientY, selectedDragItemId));
    wrapper.addEventListener("dragover", (e) => e.preventDefault());
    wrapper.addEventListener("drop", (e) => {
      e.preventDefault();
      const draggedId = e.dataTransfer.getData("text/plain") || selectedDragItemId;
      placeOnImage(e.clientX, e.clientY, draggedId);
    });

    layout.appendChild(sidebar);
    layout.appendChild(wrapper);
    taskContainer.appendChild(layout);
  }

  // OPPGAVETYPE 8: Tekst med nedtrekkslister
  if (task.type === "cloze-dropdown") {
    if (!userAnswers[task.id]) userAnswers[task.id] = {};

    const p = document.createElement("div");
    p.className = "cloze-paragraph";

    task.segments.forEach(seg => {
      if (typeof seg === "string") {
        p.appendChild(document.createTextNode(seg));
      } else {
        const select = document.createElement("select");
        select.className = "cloze-select";
        const currentVal = userAnswers[task.id][seg.id] || "";
        if (currentVal) select.classList.add("answered");

        const emptyOpt = document.createElement("option");
        emptyOpt.value = "";
        emptyOpt.textContent = "";
        select.appendChild(emptyOpt);

        seg.options.forEach(optText => {
          const opt = document.createElement("option");
          opt.value = optText;
          opt.textContent = optText;
          if (currentVal === optText) opt.selected = true;
          select.appendChild(opt);
        });

        select.addEventListener("change", () => {
          if (select.value) {
            userAnswers[task.id][seg.id] = select.value;
          } else {
            delete userAnswers[task.id][seg.id];
          }
          renderTask(index);
          renderPagination();
        });

        p.appendChild(select);

        if (showAnswerArea) {
          const tag = document.createElement("span");
          tag.className = "cloze-fasit-tag";
          tag.textContent = `Fasit: ${seg.correct}`;
          p.appendChild(tag);
        }
      }
    });

    taskContainer.appendChild(p);
  }

  // OPPGAVETYPE 9: Klikk på riktig navn inne i leseteksten
  if (task.type === "text-highlight-select") {
    if (task.questionText) {
      const qHeading = document.createElement("div");
      qHeading.className = "question-heading";
      qHeading.textContent = task.questionText;
      taskContainer.appendChild(qHeading);
    }

    const banner = document.createElement("div");
    banner.className = "matrix-banner";
    banner.style.maxWidth = "820px";
    banner.style.marginBottom = "20px";
    banner.textContent = userAnswers[task.id]
      ? `Valgt svar: ${userAnswers[task.id]}`
      : (task.helperText || "Du må velge ett svar");
    taskContainer.appendChild(banner);

    const readBox = document.createElement("div");
    readBox.className = "reading-text-box";

    const escapedNames = task.selectableNames
      .slice()
      .sort((a, b) => b.length - a.length)
      .map(n => n.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"));
    const regex = new RegExp(`(${escapedNames.join("|")})`, "g");

    task.paragraphs.forEach(paraText => {
      const p = document.createElement("p");
      const parts = paraText.split(regex);

      parts.forEach(part => {
        if (task.selectableNames.includes(part)) {
          const span = document.createElement("span");
          span.className = "clickable-word";
          span.textContent = part;

          if (userAnswers[task.id] === part) span.classList.add("selected-word");
          if (showAnswerArea && part === task.correctName) span.classList.add("answer-highlight");

          span.addEventListener("click", () => {
            userAnswers[task.id] = (userAnswers[task.id] === part) ? undefined : part;
            renderTask(index);
            renderPagination();
          });

          p.appendChild(span);
        } else {
          p.appendChild(document.createTextNode(part));
        }
      });

      readBox.appendChild(p);
    });

    taskContainer.appendChild(readBox);
  }

  // OPPGAVETYPE 10: Ordbank-tabell + skrivefelt i tekst
  if (task.type === "cloze-text-input") {
    if (!userAnswers[task.id]) userAnswers[task.id] = {};

    if (task.wordBank) {
      const table = document.createElement("table");
      table.className = "word-bank-table";
      const tbody = document.createElement("tbody");

      task.wordBank.forEach(rowWords => {
        const tr = document.createElement("tr");
        rowWords.forEach(word => {
          const td = document.createElement("td");
          td.textContent = word;
          tr.appendChild(td);
        });
        tbody.appendChild(tr);
      });

      table.appendChild(tbody);
      taskContainer.appendChild(table);
    }

    const container = document.createElement("div");
    container.className = "cloze-paragraph";

    task.paragraphs.forEach(segments => {
      const p = document.createElement("p");
      p.style.marginBottom = "14px";

      segments.forEach(seg => {
        if (typeof seg === "string") {
          p.appendChild(document.createTextNode(seg));
        } else {
          const input = document.createElement("input");
          input.type = "text";
          input.className = "cloze-input";
          input.autocomplete = "off";
          input.spellcheck = false;

          const currentVal = userAnswers[task.id][seg.id] || "";
          input.value = currentVal;
          if (currentVal.trim()) input.classList.add("answered");

          input.addEventListener("input", () => {
            const val = input.value;
            if (val.trim()) {
              userAnswers[task.id][seg.id] = val;
              input.classList.add("answered");
            } else {
              delete userAnswers[task.id][seg.id];
              input.classList.remove("answered");
            }
            renderPagination();
          });

          p.appendChild(input);

          if (showAnswerArea) {
            const tag = document.createElement("span");
            tag.className = "cloze-fasit-tag";
            tag.textContent = `Fasit: ${seg.correct}`;
            p.appendChild(tag);
          }
        }
      });

      container.appendChild(p);
    });

    taskContainer.appendChild(container);
  }
}

// === 7. NAVIGASJON & PAGINERING ===
function goToTask(index) {
  if (index < 0 || index >= activeTasks.length) return;
  stopActiveAudio();
  selectedOrderCardId = null;
  selectedDragItemId = null;
  currentIndex = index;
  renderTask(currentIndex);
  renderPagination();
}

function renderPagination() {
  paginationList.innerHTML = "";
  activeTasks.forEach((task, idx) => {
    const dot = document.createElement("button");
    dot.className = "page-dot";

    if (task.type === "info") {
      dot.classList.add("info-dot");
      dot.textContent = "i";
      dot.title = task.title;
    } else {
      dot.textContent = task.number;
      if (isTaskAnswered(task)) dot.classList.add("answered");
    }

    if (idx === currentIndex) dot.classList.add("active");
    dot.addEventListener("click", () => goToTask(idx));
    paginationList.appendChild(dot);
  });
}

function openOverview() {
  const box = overviewModal.firstElementChild;
  if (!box) return;

  const questionTasks = activeTasks
    .map((task, idx) => ({ task, idx }))
    .filter(({ task }) => task.type !== "info");

  const answeredCount = questionTasks.filter(({ task }) => isTaskAnswered(task)).length;

  box.innerHTML = `
    <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:16px;">
      <h2 style="margin:0;font-size:20px;color:#1f2428;">Oversikt over oppgaver</h2>
      <button type="button" id="close-overview-dynamic" style="background:none;border:none;font-size:24px;line-height:1;cursor:pointer;color:#57606a;">&times;</button>
    </div>
    <div id="dynamic-overview-grid" class="overview-grid"></div>
    <div class="final-overview-legend" style="margin-top:16px;margin-bottom:4px;">
      <span><i class="legend-box answered"></i> Besvart (${answeredCount} av ${questionTasks.length})</span>
      <span><i class="legend-box"></i> Ikke besvart (${questionTasks.length - answeredCount})</span>
    </div>
  `;

  const grid = box.querySelector("#dynamic-overview-grid");
  questionTasks.forEach(({ task, idx }) => {
    const answered = isTaskAnswered(task);
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = `overview-item ${answered ? "answered" : ""}`;
    if (idx === currentIndex) btn.style.outline = "2px solid #004080";
    btn.textContent = task.number;
    btn.title = answered ? `Oppgave ${task.number}: Besvart` : `Oppgave ${task.number}: Ikke besvart`;
    btn.addEventListener("click", () => {
      overviewModal.classList.add("hidden");
      goToTask(idx);
    });
    grid.appendChild(btn);
  });

  box.querySelector("#close-overview-dynamic").addEventListener("click", () => {
    overviewModal.classList.add("hidden");
  });

  overviewModal.classList.remove("hidden");
}


// === 8. RESULTATBEREGNING & LAGRING I FIREBASE ===
function showResults() {
  overviewModal.classList.add("hidden");
  stopActiveAudio();

  const resultModal = document.getElementById("result-modal");
  const resultSummary = document.getElementById("result-summary");
  const resultDetails = document.getElementById("result-details");

  let score = 0;
  let total = 0;
  const taskResultList = [];
  resultDetails.innerHTML = "";

  activeTasks.forEach(task => {
    if (task.type === "info") return;

    const ans = userAnswers[task.id];
    let taskScore = 0;
    let taskMax = 1;

    if (task.type === "hotspot") {
      taskMax = 1;
      if (ans) {
        const areas = task.targetAreas || (task.targetArea ? [task.targetArea] : []);
        const hit = areas.some(area =>
          ans.x >= area.xMin && ans.x <= area.xMax && ans.y >= area.yMin && ans.y <= area.yMax
        );
        taskScore = hit ? 1 : 0;
      }
    } else if (task.type === "image-choice" || task.type === "text-choice") {
      taskMax = 1;
      taskScore = ans === task.correctOption ? 1 : 0;
    } else if (task.type === "multi-text-choice") {
      taskMax = task.questions.length;
      if (ans) {
        taskScore = task.questions.filter(q => ans[q.id] === q.correctOption).length;
      }
    } else if (task.type === "image-order") {
      taskMax = task.correctOrder.length;
      if (Array.isArray(ans)) {
        taskScore = task.correctOrder.filter((id, idx) => ans[idx] === id).length;
      }
    } else if (task.type === "table-match") {
      taskMax = task.correctPairs.length;
      if (Array.isArray(ans)) {
        taskScore = task.correctPairs.filter(pair => ans.includes(pair)).length;
      }
    } else if (task.type === "drag-to-hotspot") {
      taskMax = 1;
      if (ans) {
        const areas = task.targetAreas || (task.targetArea ? [task.targetArea] : []);
        const inArea = areas.some(area =>
          ans.x >= area.xMin && ans.x <= area.xMax && ans.y >= area.yMin && ans.y <= area.yMax
        );
        taskScore = (ans.itemId === task.correctItemId && inArea) ? 1 : 0;
      }
    } else if (task.type === "cloze-dropdown") {
      const blanks = task.segments.filter(s => typeof s === "object");
      taskMax = blanks.length;
      if (ans) {
        taskScore = blanks.filter(b => ans[b.id] === b.correct).length;
      }
    } else if (task.type === "text-highlight-select") {
      taskMax = 1;
      taskScore = ans === task.correctName ? 1 : 0;
    } else if (task.type === "cloze-text-input") {
      const blanks = task.paragraphs.flat().filter(s => typeof s === "object");
      taskMax = blanks.length;
      if (ans) {
        taskScore = blanks.filter(b =>
          ans[b.id] && ans[b.id].trim().toLowerCase() === b.correct.toLowerCase()
        ).length;
      }
    }

    score += taskScore;
    total += taskMax;

    const isFullCorrect = taskScore === taskMax;
    const isPartial = taskScore > 0 && taskScore < taskMax;
    const answered = isTaskAnswered(task);

    taskResultList.push({
      number: task.number,
      originalNumber: task.originalNumber || task.number,
      taskKey: task.taskKey || `${task.examSource || "26"}:${task.originalNumber || task.number}`,
      score: taskScore,
      maxScore: taskMax,
      correct: isFullCorrect,
      answered
    });

    const row = document.createElement("div");
    row.className = `result-row ${isFullCorrect ? "correct" : (isPartial ? "partial" : "wrong")}`;

    if (taskMax > 1) {
      row.textContent = `Oppgave ${task.number}: ${taskScore} av ${taskMax} riktige${!answered ? " (ikke besvart)" : ""}`;
    } else {
      row.textContent = `Oppgave ${task.number}: ${isFullCorrect ? "Riktig" : (answered ? "Feil svar" : "Ikke besvart")}`;
    }
    resultDetails.appendChild(row);
  });

// Hvis innlogget som elev: lagre i Firebase og vis kun bekreftelse (ingen poeng/fasit)
  if (userRole === "student" && currentStudent) {
    resultDetails.innerHTML = "";
    resultSummary.innerHTML = "";

    const percentage = total > 0 ? Math.round((score / total) * 100) : 0;
    const payload = {
      examCode: currentStudent.examCode || "",
      period: currentStudent.period,
      grade: currentStudent.grade,
      className: currentStudent.className,
      studentName: currentStudent.name,
      score,
      total,
      percentage,
      taskResults: taskResultList,
      submittedAt: new Date().toISOString()
    };

    const showSubmittedScreen = (statusHtml) => {
      const box = resultModal.firstElementChild;
      if (box) {
        box.innerHTML = `
          <div style="text-align:center;padding:24px 16px;">
            <div style="width:64px;height:64px;border-radius:50%;background:#e6f4ea;color:#155724;font-size:32px;display:inline-flex;align-items:center;justify-content:center;margin-bottom:16px;">✓</div>
            <h2 style="margin:0 0 10px;font-size:22px;color:#1f2428;">Prøven er levert!</h2>
            <p style="font-size:16px;color:#24292f;margin:0 0 8px;">Takk for innsatsen, <strong>${currentStudent.name}</strong>.</p>
            <p style="font-size:15px;color:#57606a;margin:0 0 18px;">Du er nå ferdig og kan lukke denne nettsiden.</p>
            ${statusHtml}
          </div>
        `;
      }
      resultModal.classList.remove("hidden");
    };

    if (db) {
      db.collection("exam_results").add(payload)
        .then(() => {
          showSubmittedScreen(
            `<div style="font-size:13.5px;color:#155724;background:#e6f4ea;padding:10px 14px;border-radius:6px;display:inline-block;">Besvarelsen er registrert (${currentStudent.grade} ${currentStudent.className}).</div>`
          );
        })
        .catch(err => {
          console.error("Feil ved lagring til Firebase:", err);
          showSubmittedScreen(
            `<div style="font-size:13.5px;color:#b42318;background:#fde8e8;padding:10px 14px;border-radius:6px;display:inline-block;">Merk: Kunne ikke koble til databasen. Gi beskjed til lærer før du lukker siden.</div>`
          );
        });
    } else {
      showSubmittedScreen("");
    }
    return;
  }

  // Lærermodus: vis poengsum og detaljert gjennomgang som før
  resultSummary.innerHTML = `<strong>Poengsum: ${score} av ${total} poeng</strong>`;
  resultModal.classList.remove("hidden");
}

// === 9. OPPSTART AV PRØVEN & STARTSIDE ===
function init() {
  const actualTasks = activeTasks.filter(t => t.type !== "info");
  totalTasksCount.textContent = actualTasks.length;

  renderPagination();
  renderTask(currentIndex);

  prevBtn.addEventListener("click", () => {
    if (currentIndex > 0) goToTask(currentIndex - 1);
  });

nextBtn.addEventListener("click", () => {
    if (currentIndex < activeTasks.length - 1) {
      goToTask(currentIndex + 1);
    }
  });

  overviewBtn.addEventListener("click", openOverview);
  if (closeOverview) closeOverview.addEventListener("click", () => overviewModal.classList.add("hidden"));
  if (finishTestBtn) finishTestBtn.addEventListener("click", showResults);

  const showAnswerBtn = document.getElementById("show-answer-btn");

  debugCoordBtn.addEventListener("click", () => {
    debugCoords = !debugCoords;
    debugCoordBtn.textContent = `Koordinat-hjelper: ${debugCoords ? "PÅ" : "AV"}`;
    debugCoordBtn.classList.toggle("active", debugCoords);
  });

  showAnswerBtn.addEventListener("click", () => {
    showAnswerArea = !showAnswerArea;
    showAnswerBtn.textContent = `Vis fasit-område: ${showAnswerArea ? "PÅ" : "AV"}`;
    showAnswerBtn.classList.toggle("active-answer", showAnswerArea);
    renderTask(currentIndex);
  });
}

// === INNLOGGINGSKODER ===
const TEACHER_USERNAME = "Haanes";
const TEACHER_PASSWORD = "Hest1234";
const TEACHER_SUBMIT_CODE = "4635";

function showPortalView(viewId) {
  [
    "portal-role-view",
    "portal-student-view",
    "portal-teacher-login-view",
    "portal-teacher-view",
    "portal-results-view"
  ].forEach(id => {
    const el = document.getElementById(id);
    if (el) el.classList.toggle("hidden", id !== viewId);
  });

  // Nullstill eventuelle feilmeldinger ved visningsbytte
  const sErr = document.getElementById("student-login-error");
  const tErr = document.getElementById("teacher-login-error");
  if (sErr) sErr.classList.add("hidden");
  if (tErr) tErr.classList.add("hidden");
}

function startTestAsStudent(studentInfo) {
  userRole = "student";
  currentStudent = studentInfo;
  activeTasks = buildTasksForGrade(studentInfo.grade, "grade");

  // Nullstill eventuelle tidligere svar
  Object.keys(userAnswers).forEach(k => delete userAnswers[k]);
  Object.keys(playCounts).forEach(k => delete playCounts[k]);

  showAnswerArea = false;
  debugCoords = false;
  const teacherTools = document.getElementById("teacher-tools");
  if (teacherTools) teacherTools.style.display = "none";

  document.getElementById("portal-overlay").classList.add("hidden");
  totalTasksCount.textContent = activeTasks.filter(t => t.type !== "info").length;
  currentIndex = 0;
  renderTask(currentIndex);
  renderPagination();
}

function startTestAsTeacher(mode = "exam-26") {
  userRole = "teacher";
  currentStudent = null;
  activeTasks = buildTasksForGrade(mode, mode);

  const teacherTools = document.getElementById("teacher-tools");
  const examSelect = document.getElementById("teacher-exam-select");
  if (teacherTools) teacherTools.style.display = "";
  if (examSelect) examSelect.value = mode;

  document.getElementById("portal-overlay").classList.add("hidden");
  totalTasksCount.textContent = activeTasks.filter(t => t.type !== "info").length;
  currentIndex = 0;
  renderTask(currentIndex);
  renderPagination();
}



function initPortal() {
  const periodSelect = document.getElementById("student-period");
  const filterPeriodSelect = document.getElementById("filter-period");

  const TEACHER_STORAGE_KEY = "np5_teacher_saved_login";
  const currentPeriod = getCurrentSchoolPeriod();
  const periods = generateSchoolPeriods();

  periods.forEach(p => {
    if (periodSelect) {
      const opt = document.createElement("option");
      opt.value = p;
      opt.textContent = p;
      if (p === currentPeriod) opt.selected = true;
      periodSelect.appendChild(opt);
    }

    if (filterPeriodSelect) {
      const fOpt = document.createElement("option");
      fOpt.value = p;
      fOpt.textContent = p;
      if (p === currentPeriod) fOpt.selected = true;
      filterPeriodSelect.appendChild(fOpt);
    }
  });

  document.getElementById("btn-choose-student").addEventListener("click", () => {
    showPortalView("portal-student-view");
  });

  document.getElementById("btn-choose-teacher").addEventListener("click", () => {
    const savedRaw = localStorage.getItem(TEACHER_STORAGE_KEY);
    if (savedRaw) {
      try {
        const saved = JSON.parse(savedRaw);
        document.getElementById("teacher-username").value = saved.username || "";
        document.getElementById("teacher-password").value = saved.password || "";
        const cb = document.getElementById("teacher-remember-me");
        if (cb) cb.checked = true;
      } catch (e) {
        document.getElementById("teacher-username").value = "";
        document.getElementById("teacher-password").value = "";
      }
    } else {
      document.getElementById("teacher-username").value = "";
      document.getElementById("teacher-password").value = "";
    }
    showPortalView("portal-teacher-login-view");
  });

  document.querySelectorAll(".portal-back-btn").forEach(btn => {
    btn.addEventListener("click", (e) => {
      e.preventDefault();
      const targetView = btn.getAttribute("data-back") || "portal-teacher-view";
      showPortalView(targetView);
    });
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      const classModal = document.getElementById("class-matrix-modal");
      const resultsView = document.getElementById("portal-results-view");
      if (classModal && !classModal.classList.contains("hidden")) {
        classModal.classList.add("hidden");
      } else if (resultsView && !resultsView.classList.contains("hidden")) {
        showPortalView("portal-teacher-view");
      }
    }
  });

  const backToPortalBtn = document.getElementById("back-to-portal-btn");
  if (backToPortalBtn) {
    backToPortalBtn.addEventListener("click", () => {
      stopActiveAudio();
      document.getElementById("portal-overlay").classList.remove("hidden");
      showPortalView("portal-teacher-view");
    });
  }

// Returnerer gyldig kode-prefiks basert på dagens dato:
  // 1. jan – 31. jul => V + år (f.eks. V27)
  // 1. aug – 31. des => H + år (f.eks. H26)
  function getExpectedCodePrefix(date = new Date()) {
    const month = date.getMonth(); // 0 = jan, 6 = jul, 7 = aug, 11 = des
    const yearShort = String(date.getFullYear()).slice(-2);
    const semesterCode = month >= 7 ? "H" : "V";
    return `${semesterCode}${yearShort}`;
  }

  // Tolker prøvekode på formatet H265A, V276C osv. og validerer mot gjeldende tidsrom
  function parseExamCode(rawCode) {
    const code = (rawCode || "").trim().toUpperCase();
    const match = code.match(/^([HV])(\d{2})([4-7])([A-ZÆØÅ])$/);
    if (!match) return null;

    const [, semesterCode, yearShort, gradeDigit, classLetter] = match;
    const expectedPrefix = getExpectedCodePrefix();
    const enteredPrefix = `${semesterCode}${yearShort}`;

    if (enteredPrefix !== expectedPrefix) {
      return {
        invalidPeriod: true,
        expectedPrefix,
        enteredPrefix
      };
    }

    const semester = semesterCode === "H" ? "Høsten" : "Våren";
    const year = `20${yearShort}`;
    return {
      invalidPeriod: false,
      code,
      semester,
      year,
      period: `${semester} ${year}`,
      grade: `${gradeDigit}. trinn`,
      className: classLetter
    };
  }

  // Fyll ut trinn/periode og klasse automatisk mens eleven skriver prøvekoden
  const studentCodeInput = document.getElementById("student-code");
  if (studentCodeInput) {
    studentCodeInput.addEventListener("input", () => {
      const parsed = parseExamCode(studentCodeInput.value);
      const gradeField = document.getElementById("student-grade");
      const classField = document.getElementById("student-class");
      const errorEl = document.getElementById("student-login-error");

      if (parsed && !parsed.invalidPeriod) {
        if (gradeField) gradeField.value = `${parsed.grade} (${parsed.period})`;
        if (classField) classField.value = `Klasse ${parsed.className}`;
        if (errorEl) errorEl.classList.add("hidden");
      } else {
        if (gradeField) gradeField.value = "";
        if (classField) classField.value = "";
        if (parsed && parsed.invalidPeriod && errorEl) {
          errorEl.textContent = `Prøvekoden må starte med ${parsed.expectedPrefix} for dette halvåret (du skrev ${parsed.enteredPrefix}).`;
          errorEl.classList.remove("hidden");
        } else if (errorEl) {
          errorEl.classList.add("hidden");
        }
      }
    });
  }

  // Elevpålogging med prøvekode (f.eks. H265A)
  document.getElementById("student-login-form").addEventListener("submit", (e) => {
    e.preventDefault();
    const errorEl = document.getElementById("student-login-error");
    const parsed = parseExamCode(document.getElementById("student-code").value);
    const name = document.getElementById("student-name").value.trim();

    if (!parsed) {
      const expected = getExpectedCodePrefix();
      errorEl.textContent = `Ugyldig prøvekode. Skriv 5 tegn på formen ${expected}5A (${expected} + trinn 4–7 + klasse).`;
      errorEl.classList.remove("hidden");
      document.getElementById("student-code").focus();
      return;
    }

    if (parsed.invalidPeriod) {
      errorEl.textContent = `Ugyldig tidsrom i koden. Koden må begynne med ${parsed.expectedPrefix} nå.`;
      errorEl.classList.remove("hidden");
      document.getElementById("student-code").focus();
      return;
    }

    if (!name) {
      errorEl.textContent = "Skriv inn navnet ditt.";
      errorEl.classList.remove("hidden");
      document.getElementById("student-name").focus();
      return;
    }

    errorEl.classList.add("hidden");
    const studentInfo = {
      period: parsed.period,
      grade: parsed.grade,
      className: parsed.className,
      examCode: parsed.code,
      name
    };
    startTestAsStudent(studentInfo);
  });

  // Lærerpålogging med brukernavn og passord
  document.getElementById("teacher-login-form").addEventListener("submit", (e) => {
    e.preventDefault();
    const errorEl = document.getElementById("teacher-login-error");
    const enteredUser = document.getElementById("teacher-username").value.trim();
    const enteredPass = document.getElementById("teacher-password").value;
    const rememberMe = document.getElementById("teacher-remember-me")?.checked;

    if (enteredUser.toLowerCase() !== TEACHER_USERNAME.toLowerCase() || enteredPass !== TEACHER_PASSWORD) {
      errorEl.textContent = "Feil brukernavn eller passord.";
      errorEl.classList.remove("hidden");
      document.getElementById("teacher-password").value = "";
      document.getElementById("teacher-password").focus();
      return;
    }

    if (rememberMe) {
      localStorage.setItem(TEACHER_STORAGE_KEY, JSON.stringify({
        username: enteredUser,
        password: enteredPass
      }));
    } else {
      localStorage.removeItem(TEACHER_STORAGE_KEY);
    }

    errorEl.classList.add("hidden");
    showPortalView("portal-teacher-view");
  });

  document.getElementById("btn-teacher-preview").addEventListener("click", () => {
    const portalSelect = document.getElementById("portal-teacher-exam-select");
    const mode = portalSelect ? portalSelect.value : "exam-26";
    startTestAsTeacher(mode);
  });

  const teacherExamSelect = document.getElementById("teacher-exam-select");
  if (teacherExamSelect) {
    teacherExamSelect.addEventListener("change", (e) => {
      const portalSelect = document.getElementById("portal-teacher-exam-select");
      if (portalSelect) portalSelect.value = e.target.value;
      startTestAsTeacher(e.target.value);
    });
  }

  document.getElementById("btn-teacher-results").addEventListener("click", () => {
    showPortalView("portal-results-view");
    loadTeacherResults();
  });

  document.getElementById("btn-refresh-results").addEventListener("click", loadTeacherResults);
  ["filter-period", "filter-grade", "filter-class"].forEach(id => {
    document.getElementById(id).addEventListener("change", renderFilteredResults);
  });
  document.getElementById("filter-student").addEventListener("input", renderFilteredResults);

  // Knapp og lukking for full klassetabell
  const classMatrixBtn = document.getElementById("btn-show-class-matrix");
  if (classMatrixBtn) {
    classMatrixBtn.addEventListener("click", openClassMatrix);
  }
  const closeClassMatrixBtn = document.getElementById("close-class-matrix");
  if (closeClassMatrixBtn) {
    closeClassMatrixBtn.addEventListener("click", () => {
      document.getElementById("class-matrix-modal").classList.add("hidden");
    });
  }
}


let cachedResults = [];


async function loadTeacherResults() {
  const statusEl = document.getElementById("firebase-status-msg");
  if (!db) {
    statusEl.textContent = "Firebase er ikke tilkoblet.";
    cachedResults = [];
    renderFilteredResults();
    return;
  }

  statusEl.textContent = "Henter resultater fra Firebase...";
  try {
    const snap = await db.collection("exam_results").orderBy("submittedAt", "desc").get();
    cachedResults = snap.docs.map(doc => ({ id: doc.id, ...doc.data() }));
    statusEl.textContent = `Fant ${cachedResults.length} lagrede besvarelser.`;
    renderFilteredResults();
  } catch (err) {
    console.error(err);
    statusEl.textContent = "Feil ved henting av resultater fra Firebase (sjekk Firestore Rules).";
  }
}

function matchesPeriod(recordPeriod, filterPeriod) {
  if (filterPeriod === "ALL") return true;
  if (!recordPeriod) return false;
  const norm = s => s.replace("Høsten", "Høst").replace("Våren", "Vår").trim();
  return norm(recordPeriod) === norm(filterPeriod);
}

function renderFilteredResults() {
  const tbody = document.getElementById("results-admin-tbody");
  tbody.innerHTML = "";

  const fPeriod = document.getElementById("filter-period").value;
  const fGrade = document.getElementById("filter-grade").value;
  const fClass = document.getElementById("filter-class").value;
  const fStudent = document.getElementById("filter-student").value.trim().toLowerCase();

  // Vis "Vis klasseresultater"-knappen når både Periode, Trinn og Klasse er valgt
  const classMatrixBtn = document.getElementById("btn-show-class-matrix");
  if (classMatrixBtn) {
    const hasFullClassSelection = fPeriod !== "ALL" && fGrade !== "ALL" && fClass !== "ALL";
    classMatrixBtn.classList.toggle("hidden", !hasFullClassSelection);
  }

  const filtered = cachedResults.filter(r => {
    if (!matchesPeriod(r.period, fPeriod)) return false;
    if (fGrade !== "ALL" && r.grade !== fGrade) return false;
    if (fClass !== "ALL" && r.className !== fClass) return false;
    if (fStudent && !(r.studentName || "").toLowerCase().includes(fStudent)) return false;
    return true;
  });

  if (filtered.length === 0) {
    tbody.innerHTML = `<tr><td colspan="8" style="text-align:center;color:#57606a;padding:20px;">Ingen resultater matcher valgte filtre.</td></tr>`;
    return;
  }

  filtered.forEach(r => {
    const dateStr = r.submittedAt
      ? new Date(r.submittedAt).toLocaleDateString("nb-NO", { day: "2-digit", month: "2-digit", year: "numeric", hour: "2-digit", minute: "2-digit" })
      : "-";

    const pct = r.percentage ?? (r.total > 0 ? Math.round((r.score / r.total) * 100) : 0);
    const isCritical = pct < 20;

    const tr = document.createElement("tr");
    if (isCritical) tr.classList.add("row-critical");

    tr.innerHTML = `
      <td>${dateStr}</td>
      <td>${r.period || "-"}</td>
      <td>${r.grade || "-"} – ${r.className || "-"}</td>
      <td><strong>${r.studentName || "-"}</strong></td>
      <td>${r.score} / ${r.total}</td>
      <td><strong>${pct}%</strong></td>
      <td>${isCritical ? `<span class="critical-pill">Under 20 %</span>` : `<span class="ok-pill">OK</span>`}</td>
      <td><button class="detail-pill-btn">Vis oppgaver</button></td>
    `;

tr.querySelector(".detail-pill-btn").addEventListener("click", () => {
      const lines = (r.taskResults || []).map(t => {
        if ((t.maxScore || 1) > 1) {
          return `Oppgave ${t.number}: ${t.score ?? (t.correct ? t.maxScore : 0)} av ${t.maxScore} riktige`;
        }
        return `Oppgave ${t.number}: ${t.correct ? "Riktig" : (t.answered ? "Feil" : "Ikke besvart")}`;
      });
      alert(`Detaljer for ${r.studentName} (${r.grade} ${r.className} – ${r.period}):\nPoeng: ${r.score} av ${r.total} (${pct}%)\n\n${lines.join("\n")}`);
    });

    tbody.appendChild(tr);
  });
}

function openClassMatrix() {
  const fPeriod = document.getElementById("filter-period").value;
  const fGrade = document.getElementById("filter-grade").value;
  const fClass = document.getElementById("filter-class").value;

  const classRecords = cachedResults
    .filter(r => matchesPeriod(r.period, fPeriod) && r.grade === fGrade && r.className === fClass)
    .sort((a, b) => (a.studentName || "").localeCompare(b.studentName || "", "nb"));

  const titleEl = document.getElementById("class-matrix-title");
  const summaryEl = document.getElementById("class-matrix-summary");
  const tableEl = document.getElementById("class-matrix-table");

  titleEl.textContent = `Klasseresultater – ${fGrade} ${fClass} (${fPeriod})`;

  if (classRecords.length === 0) {
    summaryEl.textContent = "Ingen registrerte prøver for denne klassen i valgt periode.";
    tableEl.innerHTML = "";
    document.getElementById("class-matrix-modal").classList.remove("hidden");
    return;
  }

  // Hent oppgavene som gjelder for det valgte trinnet (med fortløpende nummer 1, 2, 3...)
  const gradeTasks = buildTasksForGrade(fGrade, "grade").filter(t => t.type !== "info");

  // Regn ut klassesnitt og antall under kritisk grense (< 20 %)
  let sumPct = 0;
  let criticalCount = 0;
  classRecords.forEach(r => {
    const pct = r.percentage ?? (r.total > 0 ? Math.round((r.score / r.total) * 100) : 0);
    sumPct += pct;
    if (pct < 20) criticalCount++;
  });
  const avgPct = Math.round(sumPct / classRecords.length);

  summaryEl.innerHTML = `Antall elever: <strong>${classRecords.length}</strong> &nbsp;|&nbsp; Antall oppgaver: <strong>${gradeTasks.length}</strong> &nbsp;|&nbsp; Klassesnitt: <strong>${avgPct}%</strong> &nbsp;|&nbsp; Under kritisk grense (&lt; 20 %): <strong style="color:${criticalCount > 0 ? "#b42318" : "#155724"};">${criticalCount}</strong>`;

  // Bygg tabellhode med fortløpende oppgavenummer (1, 2, 3...) og kilde i tooltip
  let theadHtml = `<thead><tr><th class="sticky-col">Elev</th>`;
  gradeTasks.forEach(t => {
    const srcLabel = t.examSource === "25" ? "NP5-ENG-25" : "NP5-ENG-26";
    theadHtml += `<th title="Oppgave ${t.number} (${srcLabel} nr. ${t.originalNumber})">${t.number}</th>`;
  });
  theadHtml += `<th>Sum</th><th>Prosent</th><th>Status</th></tr></thead>`;

  // Bygg rader for hver elev (sortert alfabetisk)
  let tbodyHtml = `<tbody>`;
  const taskScoreSums = {};
  const taskMaxSums = {};
  gradeTasks.forEach(t => {
    taskScoreSums[t.taskKey] = 0;
    taskMaxSums[t.taskKey] = 0;
  });

  classRecords.forEach(r => {
    const pct = r.percentage ?? (r.total > 0 ? Math.round((r.score / r.total) * 100) : 0);
    const isCritical = pct < 20;

    // Knytt resultater mot taskKey ("26:nr" / "25:nr"), med fallback for eldre oppføringer
    const resultByKey = {};
    (r.taskResults || []).forEach(tr => {
      const key = tr.taskKey || `26:${tr.originalNumber || tr.number}`;
      resultByKey[key] = {
        score: tr.score ?? (tr.correct ? 1 : 0),
        maxScore: tr.maxScore ?? 1,
        correct: tr.correct
      };
    });

    tbodyHtml += `<tr class="${isCritical ? "row-critical" : ""}">`;
    tbodyHtml += `<td class="sticky-col"><strong>${r.studentName || "-"}</strong></td>`;

    gradeTasks.forEach(t => {
      const res = resultByKey[t.taskKey] || { score: 0, maxScore: 1, correct: false };
      taskScoreSums[t.taskKey] += res.score;
      taskMaxSums[t.taskKey] += res.maxScore;

      const srcLabel = t.examSource === "25" ? "2025" : "2026";
      if (res.maxScore > 1) {
        const isFull = res.score === res.maxScore;
        const isPartial = res.score > 0 && res.score < res.maxScore;
        const badgeClass = isFull ? "correct" : (isPartial ? "partial" : "wrong");
        tbodyHtml += `<td title="${r.studentName} – Oppgave ${t.number} (${srcLabel} nr. ${t.originalNumber}): ${res.score} av ${res.maxScore}"><span class="dot-badge ${badgeClass}">${res.score}/${res.maxScore}</span></td>`;
      } else {
        tbodyHtml += `<td title="${r.studentName} – Oppgave ${t.number} (${srcLabel} nr. ${t.originalNumber}): ${res.correct ? "Riktig" : "Feil"}">${
          res.correct
            ? `<span class="dot-badge correct">✓</span>`
            : `<span class="dot-badge wrong">✕</span>`
        }</td>`;
      }
    });

    tbodyHtml += `<td><strong>${r.score} / ${r.total}</strong></td>`;
    tbodyHtml += `<td><strong>${pct}%</strong></td>`;
    tbodyHtml += `<td>${isCritical ? `<span class="critical-pill">Under 20 %</span>` : `<span class="ok-pill">OK</span>`}</td>`;
    tbodyHtml += `</tr>`;
  });
  tbodyHtml += `</tbody>`;

  // Bunntekst med prosentandel riktige poeng på hver enkelt oppgave i klassen
  let tfootHtml = `<tfoot><tr><td class="sticky-col">Riktig i klassen (%)</td>`;
  gradeTasks.forEach(t => {
    const maxTotal = taskMaxSums[t.taskKey] || classRecords.length;
    const taskPct = maxTotal > 0 ? Math.round((taskScoreSums[t.taskKey] / maxTotal) * 100) : 0;
    tfootHtml += `<td title="Oppgave ${t.number}: ${taskScoreSums[t.taskKey]} av ${maxTotal} mulige poeng i klassen">${taskPct}%</td>`;
  });
  tfootHtml += `<td>-</td><td>${avgPct}%</td><td>-</td></tr></tfoot>`;

  tableEl.innerHTML = theadHtml + tbodyHtml + tfootHtml;
  document.getElementById("class-matrix-modal").classList.remove("hidden");
}

init();
initPortal();