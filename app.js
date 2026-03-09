// ESL SPARK ENGINE v1.2.0
// ============================================================
// Utilities
// ============================================================

function normalize(str) {
  return String(str)
    .trim()
    .toLowerCase()
    .replace(/[.,!?'"`]/g, "")
    .replace(/\s+/g, " ")
    .trim();
}

function isCorrect(userInput, acceptedAnswers) {
  const normalized = normalize(userInput);
  return acceptedAnswers.some((answer) => normalize(answer) === normalized);
}

function isPartial(userInput, correctAnswer) {
  const user = normalize(userInput);
  const correct = normalize(correctAnswer);
  return user.length > 0 && ((user.includes(correct) || correct.includes(user)) && user !== correct);
}

function shuffleArray(arr) {
  const copy = [...arr];
  for (let index = copy.length - 1; index > 0; index -= 1) {
    const swapIndex = Math.floor(Math.random() * (index + 1));
    [copy[index], copy[swapIndex]] = [copy[swapIndex], copy[index]];
  }
  return copy;
}

function createTimer() {
  let start = null;
  return {
    begin() {
      start = performance.now();
    },
    elapsed() {
      return start ? Math.round(performance.now() - start) : 0;
    },
    reset() {
      start = null;
    }
  };
}

function fireAttempt(element, detail) {
  element.dispatchEvent(new CustomEvent("esl:attempt", {
    bubbles: true,
    detail: {
      activity_id: detail.activity_id,
      item_id: detail.item_id,
      activity_type: detail.activity_type,
      renderer: detail.renderer,
      cefr: detail.cefr,
      difficulty: detail.difficulty,
      feedback_mode: detail.feedback_mode,
      is_correct: detail.is_correct,
      is_partial: detail.is_partial || false,
      attempt_number: detail.attempt_number,
      score: detail.score,
      max_score: detail.max_score,
      time_on_item_ms: detail.time_on_item_ms || 0
    }
  }));
}

function createAttemptTracker(config) {
  const attempts = new Map();
  return {
    record(itemId) {
      const count = (attempts.get(itemId) || 0) + 1;
      attempts.set(itemId, count);
      return count;
    },
    get(itemId) {
      return attempts.get(itemId) || 0;
    },
    isExhausted(itemId) {
      if (config.attempts_max === null) {
        return false;
      }
      return this.get(itemId) >= config.attempts_max;
    },
    shouldShowHint(itemId) {
      return Boolean(config.hint &&
        config.hint.trigger === "after_first_wrong_attempt" &&
        this.get(itemId) >= 1);
    },
    reset() {
      attempts.clear();
    }
  };
}

function createSessionState(activities) {
  const state = new Map();
  activities.forEach((activity) => {
    state.set(activity.id, {
      score: 0,
      max_score: activity.max_score,
      completed: false
    });
  });

  return {
    update(activityId, score, maxScore) {
      state.set(activityId, {
        score,
        max_score: maxScore,
        completed: score >= maxScore * 0.6
      });
      this.refreshProgressBar();
      this.refreshFinalResult();
    },
    get(activityId) {
      return state.get(activityId);
    },
    getTotalScore() {
      let score = 0;
      let max = 0;
      state.forEach((entry) => {
        score += entry.score;
        max += entry.max_score;
      });
      return { score, max };
    },
    isAllCompleted() {
      return [...state.values()].every((entry) => entry.completed);
    },
    refreshProgressBar() {
      document.querySelectorAll(".progress-dot").forEach((dot) => {
        const activityId = dot.dataset.activity;
        const entry = state.get(activityId);
        dot.classList.toggle("completed", Boolean(entry && entry.completed));
      });
    },
    refreshFinalResult() {
      const finalResult = document.getElementById("final-result");
      const scoreDisplay = document.getElementById("score-display");
      const motivationMsg = document.getElementById("motivation-msg");
      const totals = this.getTotalScore();
      scoreDisplay.textContent = `${totals.score} / ${totals.max}`;
      motivationMsg.textContent = getMotivationMessage(totals.score, totals.max, 17, "A1");
      finalResult.classList.toggle("hidden", !this.isAllCompleted());
    }
  };
}

function renderMedia(container, media) {
  if (!media) {
    return;
  }
  const figure = document.createElement("figure");
  figure.className = "esl-media-block";
  const img = document.createElement("img");
  img.src = media.src;
  img.alt = media.alt;
  img.className = "esl-media-img";
  figure.appendChild(img);
  if (media.caption) {
    const caption = document.createElement("figcaption");
    caption.className = "esl-media-caption";
    caption.textContent = media.caption;
    figure.appendChild(caption);
  }
  container.prepend(figure);
}

function createElement(tag, className, text) {
  const element = document.createElement(tag);
  if (className) {
    element.className = className;
  }
  if (text !== undefined) {
    element.textContent = text;
  }
  return element;
}

function buildActivityFrame(container, config) {
  const card = createElement("article", "activity-card");
  const header = createElement("header", "activity-header");
  const title = createElement("h2", "", config.title);
  const intro = createElement("p", "activity-help", config.instructions);
  const meta = createElement("div", "activity-meta");

  [
    `CEFR ${config.cefr}`,
    config.stage,
    config.feedback_mode.replace(/_/g, " "),
    `${config.max_score} items`
  ].forEach((label) => {
    meta.appendChild(createElement("span", "meta-pill", label));
  });

  const score = createElement("p", "activity-score");
  const scoreStrong = createElement("strong", "", `0 / ${config.max_score}`);
  score.append("Progress: ");
  score.appendChild(scoreStrong);

  const status = createElement("p", "activity-status", "Ready to start.");

  header.appendChild(title);
  header.appendChild(intro);
  header.appendChild(meta);
  header.appendChild(score);
  header.appendChild(status);
  card.appendChild(header);
  container.appendChild(card);

  return { card, scoreStrong, status };
}

function updateActivityScore(config, score, scoreNode) {
  scoreNode.textContent = `${score} / ${config.max_score}`;
  sessionState.update(config.id, score, config.max_score);
}

function getMotivationMessage(score, maxScore, age, cefr) {
  const percentage = maxScore === 0 ? 0 : Math.round((score / maxScore) * 100);
  const youthMode = age <= 17;
  if (percentage === 100) {
    return youthMode || cefr === "A1" ? "Perfect! Excellent work!" : "Flawless work.";
  }
  if (percentage >= 80) {
    return youthMode || cefr === "A1" ? "Great job! Almost perfect!" : "Great job. Just a little more review.";
  }
  if (percentage >= 60) {
    return youthMode || cefr === "A1" ? "Good effort! Review and try again." : "Good progress. Review the tricky ones.";
  }
  return youthMode || cefr === "A1" ? "Keep practicing! You will get there." : "Keep practicing and use the hints.";
}

function goToTab(activityId) {
  document.querySelectorAll(".tab-content").forEach((panel) => {
    panel.classList.toggle("active", panel.id === activityId);
  });
  document.querySelectorAll(".tab-btn").forEach((button) => {
    const isActive = button.dataset.tab === activityId;
    button.classList.toggle("active", isActive);
    button.setAttribute("aria-selected", isActive ? "true" : "false");
  });
}

function goToNextActivity(activityId) {
  const index = activities.findIndex((activity) => activity.id === activityId);
  if (index === -1) {
    return;
  }
  const next = activities[index + 1];
  if (next) {
    goToTab(next.id);
  } else {
    sessionState.refreshFinalResult();
    document.getElementById("final-result").scrollIntoView({ behavior: "smooth", block: "start" });
  }
}

function showExhaustedAnswer(answerNode, answerText) {
  answerNode.textContent = `Answer: ${answerText}`;
  answerNode.classList.remove("hidden");
}

function clearNode(node) {
  while (node.firstChild) {
    node.removeChild(node.firstChild);
  }
}

let sessionState = null;
let bootController = null;


// ============================================================
// Renderers
// ============================================================

// CoT - quiz - Exam Preparation Listening / Reading
// 1. OBJETIVO: apoiar listening e reading objetivos com feedback claro e progresso visivel.
// 2. DOM: article.activity-card, .audio-notice, .quiz-question, .quiz-option, .hint-btn, .show-answer-btn, .esl-reset-btn, .esl-next-btn.
// 3. EVENTOS: click em opcoes, click em Check por item, click em Reset, click em Next, click em Hint, click em Show Answer.
// 4. EDGE CASES: sem selecao, tentativas esgotadas, audio ausente, mobile, reset total.
// 5. TOKENS + EVENT: usa tokens --esl-* e dispara esl:attempt por questao.
function renderQuiz(container, config) {
  if (container._abortController) {
    container._abortController.abort();
  }
  const controller = new AbortController();
  container._abortController = controller;
  const signal = controller.signal;
  clearNode(container);

  const { card, scoreStrong, status } = buildActivityFrame(container, config);
  renderMedia(card, config.media);
  const tracker = createAttemptTracker(config);
  const timers = new Map();
  const correctItems = new Set();
  const selectedAnswers = new Map();

  config.items.forEach((item) => {
    const timer = createTimer();
    timer.begin();
    timers.set(item.id, timer);
  });

  if (config.audio && config.audio.mode === "teacher-controlled") {
    const audioNotice = createElement("div", "audio-notice");
    const intro = createElement("p", "", "This activity requires audio. The teacher controls playback.");
    const grid = createElement("div", "audio-notice-grid");
    config.audio.sources.forEach((source) => {
      const btn = createElement("button", "audio-placeholder-btn", source.label);
      btn.disabled = true;
      btn.setAttribute("aria-label", `${source.label}. Audio controlled by teacher.`);
      grid.appendChild(btn);
    });
    audioNotice.appendChild(intro);
    audioNotice.appendChild(grid);
    card.appendChild(audioNotice);
  }

  function buildAudioPlayerBlock(source) {
    const audioBlock = createElement("div", "audio-player-block");
    const intro = createElement("p", "", source.intro || config.audio.intro || "Use the audio controls before answering.");
    const audioEl = document.createElement("audio");
    audioEl.preload = "none";
    audioEl.src = source.src;
    audioEl.setAttribute("aria-label", source.label || config.audio.label || "Activity audio");

    const controlRow = createElement("div", "audio-control-row");
    const playBtn = createElement("button", "esl-btn esl-btn-primary", "Play");
    const pauseBtn = createElement("button", "esl-btn esl-btn-secondary", "Pause");
    const statusText = createElement("p", "audio-player-status", "Audio ready.");

    playBtn.setAttribute("aria-label", "Play activity audio");
    pauseBtn.setAttribute("aria-label", "Pause activity audio");

    playBtn.addEventListener("click", async () => {
      try {
        await audioEl.play();
        statusText.textContent = "Audio playing.";
      } catch (error) {
        statusText.textContent = "Audio could not start. Check the local file.";
      }
    }, { signal });

    pauseBtn.addEventListener("click", () => {
      audioEl.pause();
      statusText.textContent = "Audio paused.";
    }, { signal });

    audioEl.addEventListener("ended", () => {
      statusText.textContent = "Audio finished. You can play it again.";
    }, { signal });

    audioEl.addEventListener("error", () => {
      statusText.textContent = "Audio file not found or blocked by the browser.";
    }, { signal });

    controlRow.appendChild(playBtn);
    controlRow.appendChild(pauseBtn);
    audioBlock.appendChild(intro);
    audioBlock.appendChild(audioEl);
    audioBlock.appendChild(controlRow);
    audioBlock.appendChild(statusText);
    return audioBlock;
  }

  if (config.audio && config.audio.mode === "self-playback" && config.audio.src) {
    card.appendChild(buildAudioPlayerBlock(config.audio));
  }

  if (config.passage) {
    const passageCard = createElement("article", "passage-card");
    const heading = createElement("h3", "", config.passage.title);
    const text = createElement("p", "", config.passage.text);
    passageCard.appendChild(heading);
    passageCard.appendChild(text);
    card.appendChild(passageCard);
  }

  let currentGroup = "";
  config.items.forEach((item, index) => {
    if (item.group && item.group !== currentGroup) {
      currentGroup = item.group;
      card.appendChild(createElement("h3", "question-group-title", currentGroup));
      if (config.audio && config.audio.mode === "self-playback" && Array.isArray(config.audio.sources)) {
        const source = config.audio.sources.find((entry) => entry.group === currentGroup);
        if (source) {
          card.appendChild(buildAudioPlayerBlock(source));
        }
      }
    }

    const questionCard = createElement("article", "quiz-question");
    const prompt = createElement("p", "quiz-text", `${index + 1}. ${item.question}`);
    const optionsWrap = createElement("div", "quiz-options");
    const footer = createElement("div", "quiz-question-footer");
    const checkBtn = createElement("button", "esl-btn esl-btn-primary", "Check");
    const hintWrap = createElement("div", "hint-wrap");
    const hintBtn = createElement("button", "hint-btn hidden", "Hint");
    const hintText = createElement("p", "hint-text hidden", item.hint ? item.hint.text : "");
    const showAnswerBtn = createElement("button", "show-answer-btn hidden", "Show Answer");
    const answerReveal = createElement("p", "answer-reveal hidden");
    const itemStatus = createElement("p", "checkpoint-message", "Choose an answer and check.");

    checkBtn.setAttribute("aria-label", `Check question ${index + 1}`);
    hintBtn.setAttribute("aria-label", `Show hint for question ${index + 1}`);
    showAnswerBtn.setAttribute("aria-label", `Show answer for question ${index + 1}`);

    let selection = item.answer_mode === "multiple" ? [] : null;

    item.choices.forEach((choice, choiceIndex) => {
      const optionBtn = createElement("button", "quiz-option");
      optionBtn.type = "button";
      optionBtn.dataset.index = String(choiceIndex);
      optionBtn.dataset.itemId = item.id;
      optionBtn.textContent = `${String.fromCharCode(97 + choiceIndex)}. ${choice}`;
      optionBtn.setAttribute("role", item.answer_mode === "multiple" ? "checkbox" : "radio");
      optionBtn.setAttribute("aria-label", `Question ${index + 1}, option ${choiceIndex + 1}`);

      optionBtn.addEventListener("click", () => {
        if (correctItems.has(item.id)) {
          return;
        }
        if (item.answer_mode === "multiple") {
          const current = new Set(selection);
          if (current.has(choiceIndex)) {
            current.delete(choiceIndex);
            optionBtn.classList.remove("selected");
          } else {
            current.add(choiceIndex);
            optionBtn.classList.add("selected");
          }
          selection = [...current];
        } else {
          selection = choiceIndex;
          optionsWrap.querySelectorAll(".quiz-option").forEach((option) => option.classList.remove("selected"));
          optionBtn.classList.add("selected");
        }
        selectedAnswers.set(item.id, selection);
        itemStatus.textContent = "Selection ready. Click Check.";
      }, { signal });

      optionsWrap.appendChild(optionBtn);
    });

    checkBtn.addEventListener("click", () => {
      const chosen = selectedAnswers.get(item.id);
      const hasSelection = item.answer_mode === "multiple" ? Array.isArray(chosen) && chosen.length > 0 : Number.isInteger(chosen);
      if (!hasSelection) {
        itemStatus.textContent = "Please select an answer.";
        return;
      }

      const attemptNumber = tracker.record(item.id);
      const timer = timers.get(item.id);
      const optionButtons = [...optionsWrap.querySelectorAll(".quiz-option")];
      const isCorrectAnswer = item.answer_mode === "multiple"
        ? item.answer_indices.length === chosen.length && item.answer_indices.every((answerIndex) => chosen.includes(answerIndex))
        : item.answer_index === chosen;

      optionButtons.forEach((button, optionIndex) => {
        button.classList.remove("state-correct", "state-incorrect", "state-partial");
        const isChosen = item.answer_mode === "multiple" ? chosen.includes(optionIndex) : chosen === optionIndex;
        if (!isChosen) {
          return;
        }
        button.classList.add(isCorrectAnswer ? "state-correct" : "state-incorrect");
      });

      if (isCorrectAnswer) {
        correctItems.add(item.id);
        questionCard.classList.add("locked");
        optionButtons.forEach((button) => {
          button.disabled = true;
        });
        checkBtn.disabled = true;
        itemStatus.textContent = "Correct.";
      } else {
        itemStatus.textContent = "Try again.";
        if (item.hint && tracker.get(item.id) >= 1) {
          hintBtn.classList.remove("hidden");
        }
        if (tracker.isExhausted(item.id)) {
          showAnswerBtn.classList.remove("hidden");
        }
      }

      const score = correctItems.size;
      updateActivityScore(config, score, scoreStrong);
      fireAttempt(container, {
        activity_id: config.id,
        item_id: item.id,
        activity_type: config.activity_type,
        renderer: config.renderer,
        cefr: config.cefr,
        difficulty: config.difficulty,
        feedback_mode: config.feedback_mode,
        is_correct: isCorrectAnswer,
        is_partial: false,
        attempt_number: attemptNumber,
        score,
        max_score: config.max_score,
        time_on_item_ms: timer.elapsed()
      });
    }, { signal });

    hintBtn.addEventListener("click", () => {
      hintText.classList.remove("hidden");
    }, { signal });

    showAnswerBtn.addEventListener("click", () => {
      const answerText = item.answer_mode === "multiple"
        ? item.answer_indices.map((answerIndex) => item.choices[answerIndex]).join(", ")
        : item.choices[item.answer_index];
      showExhaustedAnswer(answerReveal, answerText);
    }, { signal });

    hintWrap.appendChild(hintBtn);
    hintWrap.appendChild(hintText);
    footer.appendChild(checkBtn);
    footer.appendChild(hintWrap);
    footer.appendChild(showAnswerBtn);
    footer.appendChild(answerReveal);
    footer.appendChild(itemStatus);

    questionCard.appendChild(prompt);
    questionCard.appendChild(optionsWrap);
    questionCard.appendChild(footer);
    card.appendChild(questionCard);
  });

  const actions = createElement("div", "activity-footer");
  const resetBtn = createElement("button", "esl-btn esl-btn-secondary", "Reset");
  const nextBtn = createElement("button", "esl-btn esl-btn-primary", "Next");
  resetBtn.setAttribute("aria-label", `Reset ${config.title}`);
  nextBtn.setAttribute("aria-label", `Go to next activity after ${config.title}`);
  actions.appendChild(resetBtn);
  actions.appendChild(nextBtn);
  card.appendChild(actions);

  resetBtn.addEventListener("click", () => {
    controller.abort();
    renderQuiz(container, config);
  }, { signal });

  nextBtn.addEventListener("click", () => {
    goToNextActivity(config.id);
  }, { signal });
}

// CoT - gap_fill - Accuracy Practice
// 1. OBJETIVO: praticar a, an e no article com correcao automatica e feedback por lote.
// 2. DOM: .gap-fill-container, .gap-row, label, input.gap-input, .esl-check-btn, .esl-reset-btn, .show-answer-btn.
// 3. EVENTOS: click em Check, click em Reset, input/focus, click em Show Answer, click em Next.
// 4. EDGE CASES: input vazio, resposta "-", normalizacao, partial para spelling aproximado, reset.
// 5. TOKENS + EVENT: usa estados globais e dispara esl:attempt no check global.
function renderGapFill(container, config) {
  if (container._abortController) {
    container._abortController.abort();
  }
  const controller = new AbortController();
  container._abortController = controller;
  const signal = controller.signal;
  clearNode(container);

  const { card, scoreStrong, status } = buildActivityFrame(container, config);
  renderMedia(card, config.media);
  const tracker = createAttemptTracker(config);

  const grid = createElement("div", "gap-grid");
  const inputs = [];

  config.items.forEach((item, index) => {
    const row = createElement("article", "gap-row");
    const line = createElement("div", "gap-line");
    const label = createElement("label", "gap-row-label", `Blank ${index + 1}`);
    label.htmlFor = `${config.id}-${item.id}`;
    const context = createElement("p", "gap-context", item.context);
    const input = createElement("input", "gap-input");
    input.type = "text";
    input.id = `${config.id}-${item.id}`;
    input.dataset.blankId = item.id;
    input.dataset.answer = item.answer;
    input.setAttribute("aria-label", `Fill in blank ${index + 1}`);
    input.size = Math.max(...item.accepted_answers.map((answer) => answer.length)) + 2;

    line.appendChild(label);
    line.appendChild(context);
    line.appendChild(input);
    row.appendChild(line);
    grid.appendChild(row);
    inputs.push(input);
  });

  const actions = createElement("div", "activity-footer");
  const checkBtn = createElement("button", "esl-btn esl-btn-primary", "Check");
  const resetBtn = createElement("button", "esl-btn esl-btn-secondary", "Reset");
  const showAnswerBtn = createElement("button", "show-answer-btn hidden", "Show Answer");
  const nextBtn = createElement("button", "esl-btn esl-btn-primary", "Next");
  const answerReveal = createElement("p", "answer-reveal hidden");
  actions.appendChild(checkBtn);
  actions.appendChild(resetBtn);
  actions.appendChild(showAnswerBtn);
  actions.appendChild(nextBtn);

  card.appendChild(grid);
  card.appendChild(answerReveal);
  card.appendChild(actions);

  checkBtn.addEventListener("click", () => {
    if (inputs.some((input) => !input.value.trim())) {
      status.textContent = "Please type an answer for all blanks.";
      return;
    }

    const attemptNumber = tracker.record("check-1");
    let score = 0;
    let hasPartial = false;

    inputs.forEach((input, index) => {
      input.classList.remove("state-correct", "state-incorrect", "state-partial");
      const item = config.items[index];
      const value = input.value;
      if (isCorrect(value, item.accepted_answers)) {
        score += 1;
        input.classList.add("state-correct");
      } else if (isPartial(value, item.answer)) {
        hasPartial = true;
        input.classList.add("state-partial");
      } else {
        input.classList.add("state-incorrect");
      }
    });

    status.textContent = score === config.max_score ? "Excellent. All blanks are correct." : `You got ${score} of ${config.max_score} correct.`;
    updateActivityScore(config, score, scoreStrong);

    if (tracker.isExhausted("check-1") && score < config.max_score) {
      showAnswerBtn.classList.remove("hidden");
    }

    fireAttempt(container, {
      activity_id: config.id,
      item_id: "check-1",
      activity_type: config.activity_type,
      renderer: config.renderer,
      cefr: config.cefr,
      difficulty: config.difficulty,
      feedback_mode: config.feedback_mode,
      is_correct: score === config.max_score,
      is_partial: hasPartial || (score > 0 && score < config.max_score),
      attempt_number: attemptNumber,
      score,
      max_score: config.max_score,
      time_on_item_ms: 0
    });
  }, { signal });

  showAnswerBtn.addEventListener("click", () => {
    const answerText = config.items.map((item, index) => `${index + 1}. ${item.answer}`).join(" | ");
    showExhaustedAnswer(answerReveal, answerText);
  }, { signal });

  resetBtn.addEventListener("click", () => {
    controller.abort();
    renderGapFill(container, config);
  }, { signal });

  nextBtn.addEventListener("click", () => {
    goToNextActivity(config.id);
  }, { signal });
}

// CoT - scramble - Question Formulation
// 1. OBJETIVO: reconstruir perguntas completas em simple present com foco na ordem das palavras.
// 2. DOM: .scramble-card, .token-pool, .build-row, .build-token, Check/Reset/Show Answer/Next.
// 3. EVENTOS: click em token do pool, drag/drop para reordenar, double click para devolver ao banco, click em Check, Reset, Show Answer, Next.
// 4. EDGE CASES: linha incompleta, reorder mobile, tentativas esgotadas, validacao global, reset.
// 5. TOKENS + EVENT: usa tokens visuais, feedback progressive_reveal e dispara esl:attempt no check global.
function renderScramble(container, config) {
  if (container._abortController) {
    container._abortController.abort();
  }
  const controller = new AbortController();
  container._abortController = controller;
  const signal = controller.signal;
  clearNode(container);

  const { card, scoreStrong, status } = buildActivityFrame(container, config);
  renderMedia(card, config.media);
  const tracker = createAttemptTracker(config);
  const itemState = new Map();

  const grid = createElement("div", "scramble-grid");

  function renderSentenceCard(item) {
    const sentenceCard = createElement("article", "scramble-card");
    const target = createElement("p", "scramble-target", item.label);
    const helper = createElement("p", "activity-help", "Click a word to add it. Drag words to reorder. Double-click a word to send it back.");
    const pool = createElement("div", "token-pool");
    const build = createElement("div", "build-row");
    const rowStatus = createElement("p", "checkpoint-message", "Build the sentence, then check.");

    const state = {
      pool: config.shuffle ? shuffleArray(item.words) : [...item.words],
      build: [],
      dragIndex: null
    };
    itemState.set(item.id, state);

    function refreshRow() {
      clearNode(pool);
      clearNode(build);

      build.addEventListener("dragover", (event) => {
        event.preventDefault();
        build.classList.add("drag-over");
      }, { signal });

      build.addEventListener("dragleave", () => {
        build.classList.remove("drag-over");
      }, { signal });

      build.addEventListener("drop", (event) => {
        event.preventDefault();
        build.classList.remove("drag-over");
        if (state.dragIndex === null) {
          return;
        }
        const [moved] = state.build.splice(state.dragIndex, 1);
        state.build.push(moved);
        state.dragIndex = null;
        refreshRow();
      }, { signal });

      state.pool.forEach((word, poolIndex) => {
        const token = createElement("button", "token-btn", word);
        token.type = "button";
        token.setAttribute("aria-label", `Add ${word} to the sentence`);
        token.addEventListener("click", () => {
          state.build.push(word);
          state.pool.splice(poolIndex, 1);
          refreshRow();
        }, { signal });
        pool.appendChild(token);
      });

      state.build.forEach((word, buildIndex) => {
        const tokenWrap = createElement("button", "build-token");
        tokenWrap.type = "button";
        tokenWrap.draggable = true;
        tokenWrap.textContent = word;
        tokenWrap.setAttribute("aria-label", `${word}. Drag to move or double click to remove.`);

        tokenWrap.addEventListener("dblclick", () => {
          const [removed] = state.build.splice(buildIndex, 1);
          state.pool.push(removed);
          refreshRow();
        }, { signal });

        tokenWrap.addEventListener("dragstart", (event) => {
          state.dragIndex = buildIndex;
          tokenWrap.classList.add("dragging");
          if (event.dataTransfer) {
            event.dataTransfer.effectAllowed = "move";
            event.dataTransfer.setData("text/plain", String(buildIndex));
          }
        }, { signal });

        tokenWrap.addEventListener("dragend", () => {
          state.dragIndex = null;
          tokenWrap.classList.remove("dragging");
          build.classList.remove("drag-over");
        }, { signal });

        tokenWrap.addEventListener("dragover", (event) => {
          event.preventDefault();
          tokenWrap.classList.add("drag-over");
        }, { signal });

        tokenWrap.addEventListener("dragleave", () => {
          tokenWrap.classList.remove("drag-over");
        }, { signal });

        tokenWrap.addEventListener("drop", (event) => {
          event.preventDefault();
          tokenWrap.classList.remove("drag-over");
          if (state.dragIndex === null || state.dragIndex === buildIndex) {
            return;
          }
          const [moved] = state.build.splice(state.dragIndex, 1);
          let insertIndex = buildIndex;
          if (state.dragIndex < buildIndex) {
            insertIndex -= 1;
          }
          state.build.splice(insertIndex, 0, moved);
          state.dragIndex = null;
          refreshRow();
        }, { signal });

        build.appendChild(tokenWrap);
      });
    }

    refreshRow();

    sentenceCard.appendChild(target);
    sentenceCard.appendChild(helper);
    sentenceCard.appendChild(pool);
    sentenceCard.appendChild(build);
    sentenceCard.appendChild(rowStatus);
    grid.appendChild(sentenceCard);

    return { sentenceCard, rowStatus };
  }

  const rowRefs = config.items.map((item) => renderSentenceCard(item));
  card.appendChild(grid);

  const actions = createElement("div", "activity-footer");
  const checkBtn = createElement("button", "esl-btn esl-btn-primary", "Check");
  const resetBtn = createElement("button", "esl-btn esl-btn-secondary", "Reset");
  const showAnswerBtn = createElement("button", "show-answer-btn hidden", "Show Answer");
  const nextBtn = createElement("button", "esl-btn esl-btn-primary", "Next");
  const answerReveal = createElement("p", "answer-reveal hidden");
  actions.appendChild(checkBtn);
  actions.appendChild(resetBtn);
  actions.appendChild(showAnswerBtn);
  actions.appendChild(nextBtn);
  card.appendChild(answerReveal);
  card.appendChild(actions);

  checkBtn.addEventListener("click", () => {
    const incomplete = config.items.some((item) => itemState.get(item.id).build.length !== item.words.length);
    if (incomplete) {
      status.textContent = "Finish every sentence before checking.";
      return;
    }

    const attemptNumber = tracker.record("check-1");
    let score = 0;

    config.items.forEach((item, index) => {
      const builtSentence = itemState.get(item.id).build.join(" ");
      const acceptedAnswers = item.accepted_answers || [item.target_sentence];
      const isLineCorrect = acceptedAnswers.some((answer) => normalize(builtSentence) === normalize(answer));
      rowRefs[index].sentenceCard.classList.remove("state-correct", "state-incorrect");
      rowRefs[index].sentenceCard.classList.add(isLineCorrect ? "state-correct" : "state-incorrect");
      rowRefs[index].rowStatus.textContent = isLineCorrect ? "Correct order." : "Check the word order.";
      if (isLineCorrect) {
        score += 1;
      }
    });

    status.textContent = score === config.max_score ? "All questions are correct." : `${score} of ${config.max_score} questions are correct.`;
    updateActivityScore(config, score, scoreStrong);

    if (tracker.isExhausted("check-1") && score < config.max_score) {
      showAnswerBtn.classList.remove("hidden");
    }

    fireAttempt(container, {
      activity_id: config.id,
      item_id: "check-1",
      activity_type: config.activity_type,
      renderer: config.renderer,
      cefr: config.cefr,
      difficulty: config.difficulty,
      feedback_mode: config.feedback_mode,
      is_correct: score === config.max_score,
      is_partial: false,
      attempt_number: attemptNumber,
      score,
      max_score: config.max_score,
      time_on_item_ms: 0
    });
  }, { signal });

  showAnswerBtn.addEventListener("click", () => {
    const answerText = config.items.map((item) => (item.accepted_answers || [item.target_sentence])[0]).join(" | ");
    showExhaustedAnswer(answerReveal, answerText);
  }, { signal });

  resetBtn.addEventListener("click", () => {
    controller.abort();
    renderScramble(container, config);
  }, { signal });

  nextBtn.addEventListener("click", () => {
    goToNextActivity(config.id);
  }, { signal });
}

// CoT - short_answer - Speaking Support / Writing Support
// 1. OBJETIVO: oferecer scaffold e autoavaliacao para speaking e writing sem correcao binaria forte.
// 2. DOM: .prompt-card, textarea.prompt-input, .word-counter, .model-box, .checklist-box, Check/Show model/Reset/Next.
// 3. EVENTOS: input, click em Check, click em Show model, click em Reset, click em Next.
// 4. EDGE CASES: campo vazio, contagem minima de palavras, modelo oculto/visivel, score por completude.
// 5. TOKENS + EVENT: usa estados globais e dispara esl:attempt por prompt submetido.
function renderShortAnswer(container, config) {
  if (container._abortController) {
    container._abortController.abort();
  }
  const controller = new AbortController();
  container._abortController = controller;
  const signal = controller.signal;
  clearNode(container);

  const { card, scoreStrong, status } = buildActivityFrame(container, config);
  renderMedia(card, config.media);
  const tracker = createAttemptTracker(config);

  const grid = createElement("div", "prompt-grid");
  const promptRefs = [];

  config.items.forEach((item, index) => {
    const promptCard = createElement("article", "prompt-card");
    const stem = createElement("label", "prompt-stem", `${index + 1}. ${item.question}`);
    const textarea = createElement("textarea", "prompt-input");
    textarea.rows = item.rows || 3;
    textarea.id = `${config.id}-${item.id}`;
    textarea.dataset.promptId = item.id;
    textarea.placeholder = item.placeholder;
    textarea.setAttribute("aria-label", item.question);
    stem.htmlFor = textarea.id;
    const counter = createElement("p", "word-counter", `0 / ${item.min_words} words`);

    textarea.addEventListener("input", () => {
      const wordCount = textarea.value.trim() ? textarea.value.trim().split(/\s+/).length : 0;
      counter.textContent = `${wordCount} / ${item.min_words} words`;
    }, { signal });

    promptCard.appendChild(stem);
    promptCard.appendChild(textarea);
    promptCard.appendChild(counter);
    grid.appendChild(promptCard);
    promptRefs.push({ item, promptCard, textarea, counter });
  });

  const modelBox = createElement("section", "model-box hidden");
  const modelTitle = createElement("h3", "", "Model support");
  const modelIntro = createElement("p", "", config.model_support.intro);
  const modelList = createElement("ul", "model-lines");
  config.model_support.lines.forEach((line) => {
    modelList.appendChild(createElement("li", "", line));
  });
  modelBox.appendChild(modelTitle);
  modelBox.appendChild(modelIntro);
  modelBox.appendChild(modelList);

  const checklistBox = createElement("section", "checklist-box");
  const checklistTitle = createElement("h3", "", "Self-check");
  const checklistList = createElement("ul", "checklist-list");
  config.checklist.forEach((item) => {
    checklistList.appendChild(createElement("li", "", item));
  });
  checklistBox.appendChild(checklistTitle);
  checklistBox.appendChild(checklistList);

  const actions = createElement("div", "activity-footer");
  const checkBtn = createElement("button", "esl-btn esl-btn-primary", "Check");
  const modelBtn = createElement("button", "esl-btn esl-btn-secondary", "Show model");
  const resetBtn = createElement("button", "esl-btn esl-btn-secondary", "Reset");
  const nextBtn = createElement("button", "esl-btn esl-btn-primary", "Next");
  actions.appendChild(checkBtn);
  actions.appendChild(modelBtn);
  actions.appendChild(resetBtn);
  actions.appendChild(nextBtn);

  card.appendChild(grid);
  card.appendChild(modelBox);
  card.appendChild(checklistBox);
  card.appendChild(actions);

  checkBtn.addEventListener("click", () => {
    if (promptRefs.some((ref) => !ref.textarea.value.trim())) {
      status.textContent = "Please answer every prompt before checking.";
      return;
    }

    let score = 0;

    promptRefs.forEach((ref) => {
      const wordCount = ref.textarea.value.trim().split(/\s+/).length;
      const attemptNumber = tracker.record(ref.item.id);
      const meetsGoal = wordCount >= ref.item.min_words;
      const isPartialAnswer = wordCount > 0 && wordCount < ref.item.min_words;

      ref.promptCard.classList.remove("state-correct", "state-incorrect", "state-partial");
      if (meetsGoal) {
        ref.promptCard.classList.add("state-correct");
        score += 1;
      } else if (isPartialAnswer) {
        ref.promptCard.classList.add("state-partial");
      } else {
        ref.promptCard.classList.add("state-incorrect");
      }

      fireAttempt(container, {
        activity_id: config.id,
        item_id: ref.item.id,
        activity_type: config.activity_type,
        renderer: config.renderer,
        cefr: config.cefr,
        difficulty: config.difficulty,
        feedback_mode: config.feedback_mode,
        is_correct: meetsGoal,
        is_partial: isPartialAnswer,
        attempt_number: attemptNumber,
        score,
        max_score: config.max_score,
        time_on_item_ms: 0
      });
    });

    status.textContent = score === config.max_score
      ? "Great. Your answers are ready for self-check."
      : `Completed ${score} of ${config.max_score} prompt goals. Use the model and checklist.`;
    updateActivityScore(config, score, scoreStrong);
  }, { signal });

  modelBtn.addEventListener("click", () => {
    modelBox.classList.toggle("hidden");
    modelBtn.textContent = modelBox.classList.contains("hidden") ? "Show model" : "Hide model";
  }, { signal });

  resetBtn.addEventListener("click", () => {
    controller.abort();
    renderShortAnswer(container, config);
  }, { signal });

  nextBtn.addEventListener("click", () => {
    goToNextActivity(config.id);
  }, { signal });
}


// ============================================================
// Activity configs
// ============================================================

const activities = [
  {
    id: "act-1",
    activity_type: "quiz",
    renderer: "renderQuiz",
    title: "Activity 1 - Exam Preparation Listening",
    instructions: "Listen with your teacher and check one answer for each question.",
    stage: "Engage",
    cefr: "A1",
    idade_aluno: 17,
    difficulty: 2,
    feedback_mode: "instant_check",
    attempts_max: 2,
    shuffle: false,
    hint: null,
    media: null,
    audio: {
      mode: "self-playback",
      intro: "Use the audio controls before answering.",
      sources: [
        {
          group: "Part A",
          src: "audio/audio_1.mp3",
          label: "Part A audio",
          intro: "Play or pause the audio for Part A here."
        },
        {
          group: "Part B",
          src: "audio/audio_2.mp3",
          label: "Part B audio",
          intro: "Play or pause the audio for Part B here."
        }
      ]
    },
    scaffold_steps: null,
    max_score: 12,
    points_label: "12 items",
    items: [
      { id: "q1", group: "Part A", question: "Where is the woman shopping?", answer_mode: "single", choices: ["In a grocery store.", "Online.", "In a jewelry store.", "In a shopping mall."], answer_index: 2, hint: null },
      { id: "q2", group: "Part A", question: "Where are these people?", answer_mode: "single", choices: ["In a candy store.", "At home.", "In a coffee shop.", "In a grocery store."], answer_index: 3, hint: null },
      { id: "q3", group: "Part A", question: "What can you buy at Enrique's thrift store?", answer_mode: "single", choices: ["Jewelry, sweaters, coffee.", "Electronics, junk food, and furniture.", "Clothes, toys, and books.", "Clothes, furniture, and books."], answer_index: 3, hint: null },
      { id: "q4", group: "Part A", question: "Why doesn't the man want to go shopping?", answer_mode: "single", choices: ["He doesn't have any money.", "He's tired.", "He doesn't need any shoes.", "It isn't the weekend."], answer_index: 1, hint: null },
      { id: "q5", group: "Part A", question: "Where are the people going?", answer_mode: "single", choices: ["To the candy store.", "Home.", "To the shopping mall.", "To the grocery store."], answer_index: 0, hint: null },
      { id: "q6", group: "Part A", question: "What does the man need?", answer_mode: "single", choices: ["Tomatoes, milk, and lettuce.", "Bread and cheese.", "Milk and ice cream.", "Carrots, lettuce, and cheese."], answer_index: 0, hint: null },
      { id: "q7", group: "Part B", question: "What kind of laptop does the woman need?", answer_mode: "single", choices: ["An expensive one.", "A good one.", "An old one.", "An average one."], answer_index: 1, hint: null },
      { id: "q8", group: "Part B", question: "Who has an electronics store?", answer_mode: "single", choices: ["Hugo.", "Hugo's father.", "Hugo's brother.", "Hugo's uncle."], answer_index: 3, hint: null },
      { id: "q9", group: "Part B", question: "When are they going to the store?", answer_mode: "single", choices: ["Right now.", "Tomorrow.", "Later.", "This weekend."], answer_index: 1, hint: null },
      { id: "q10", group: "Part B", question: "What does the man like?", answer_mode: "single", choices: ["The woman's tablet.", "The woman's shoes.", "The woman's coat.", "The woman's phone."], answer_index: 2, hint: null },
      { id: "q11", group: "Part B", question: "Where did the woman get the coat?", answer_mode: "single", choices: ["At a thrift store.", "Online.", "At a shopping mall.", "From a friend."], answer_index: 0, hint: null },
      { id: "q12", group: "Part B", question: "What does the woman say about the coat?", answer_mode: "single", choices: ["It's new.", "It's old.", "It's nice.", "It's ugly."], answer_index: 1, hint: null }
    ]
  },
  {
    id: "act-2",
    activity_type: "quiz",
    renderer: "renderQuiz",
    title: "Activity 2 - Exam Preparation Reading",
    instructions: "Read the text and check one answer for each question.",
    stage: "Study",
    cefr: "A1",
    idade_aluno: 17,
    difficulty: 2,
    feedback_mode: "instant_check",
    attempts_max: 2,
    shuffle: false,
    hint: null,
    media: null,
    audio: null,
    scaffold_steps: null,
    max_score: 5,
    points_label: "5 items",
    passage: {
      title: "Online Shopping",
      text: "Why do I shop online? Hi, I'm Angela. I'm a student, and I also have a job, so I don't have a lot of time. I can still go shopping, though... online! You can shop online any time you want to, even at night. That's my favorite time! When I shop online, I can look at new clothes, and I can see their prices in different online stores. That way, I can be sure that I'm getting the best price. For me, there's only one problem with online shopping: I can't see my friends and have a cup of coffee at the mall!"
    },
    items: [
      { id: "q1", question: "Where does Angela usually go shopping?", answer_mode: "single", choices: ["At a shopping mall.", "Online.", "At thrift stores.", "At a coffee shop."], answer_index: 1, hint: null },
      { id: "q2", question: "Why does Angela have very little time for shopping?", answer_mode: "single", choices: ["Because she spends too much time with her friends.", "Because she spends too much time online.", "Because she has school and work.", "Because she likes to see new clothes."], answer_index: 2, hint: null },
      { id: "q3", question: "When is Angela's favorite time to shop?", answer_mode: "single", choices: ["At night.", "In the morning.", "In the afternoon.", "Any time."], answer_index: 0, hint: null },
      { id: "q4", question: "Why does Angela look at different online stores?", answer_mode: "single", choices: ["Because it's fun.", "Because she sees a lot of clothes.", "Because she wants to get the best price.", "Because she spends time with her friends."], answer_index: 2, hint: null },
      { id: "q5", question: "What is one problem with online shopping, for Angela?", answer_mode: "single", choices: ["It's very expensive.", "She buys too many clothes.", "She has a cup of coffee.", "She doesn't see her friends."], answer_index: 3, hint: null }
    ]
  },
  {
    id: "act-3",
    activity_type: "gap_fill",
    renderer: "renderGapFill",
    title: "Activity 3 - Accuracy Practice",
    instructions: "Type a, an, or - for each blank. Then click Check.",
    stage: "Study",
    cefr: "A1",
    idade_aluno: 17,
    difficulty: 1,
    feedback_mode: "submit_check",
    attempts_max: 3,
    shuffle: false,
    hint: null,
    media: null,
    audio: null,
    scaffold_steps: null,
    max_score: 6,
    points_label: "6 items",
    items: [
      { id: "blank-1", context: "We need ___________ bread.", answer: "-", accepted_answers: ["-", "no article", "no article needed"] },
      { id: "blank-2", context: "Do you want ___________ apple?", answer: "an", accepted_answers: ["an"] },
      { id: "blank-3", context: "I like ___________ cheese on my hamburger.", answer: "-", accepted_answers: ["-", "no article", "no article needed"] },
      { id: "blank-4", context: "Let's put ___________ carrot in the salad.", answer: "a", accepted_answers: ["a"] },
      { id: "blank-5", context: "___________ banana is my favorite snack.", answer: "a", accepted_answers: ["a"] },
      { id: "blank-6", context: "Luis doesn't drink ___________ milk.", answer: "-", accepted_answers: ["-", "no article", "no article needed"] }
    ]
  },
  {
    id: "act-4",
    activity_type: "scramble",
    renderer: "renderScramble",
    title: "Activity 4 - Question Formulation",
    instructions: "Build each question with the word buttons. Use arrows to move words left or right.",
    stage: "Study",
    cefr: "A1",
    idade_aluno: 17,
    difficulty: 2,
    feedback_mode: "progressive_reveal",
    attempts_max: 3,
    shuffle: true,
    hint: null,
    media: null,
    audio: null,
    scaffold_steps: null,
    max_score: 6,
    points_label: "6 items",
    items: [
      { id: "scr-1", label: "Question 1", target_sentence: "What is your favorite food?", accepted_answers: ["What is your favorite food?"], words: ["favorite", "your", "what", "food", "is", "?"] },
      { id: "scr-2", label: "Question 2", target_sentence: "Do you like any vegetables?", accepted_answers: ["Do you like any vegetables?"], words: ["like", "do", "any", "you", "vegetables", "?"] },
      { id: "scr-3", label: "Question 3", target_sentence: "Do you eat a lot of junk food?", accepted_answers: ["Do you eat a lot of junk food?"], words: ["you", "eat", "a", "lot", "junk", "food", "do", "of", "?"] },
      { id: "scr-4", label: "Question 4", target_sentence: "Do you eat cake on your birthday?", accepted_answers: ["Do you eat cake on your birthday?"], words: ["birthday", "eat", "cake", "your", "do", "you", "on", "?"] },
      { id: "scr-5", label: "Question 5", target_sentence: "Do you buy much organic food?", accepted_answers: ["Do you buy much organic food?"], words: ["buy", "much", "do", "food", "organic", "you", "?"] },
      { id: "scr-6", label: "Question 6", target_sentence: "What's on your shopping list?", accepted_answers: ["What's on your shopping list?"], words: ["shopping", "what's", "your", "list", "on", "?"] }
    ]
  },
  {
    id: "act-5",
    activity_type: "short_answer",
    renderer: "renderShortAnswer",
    title: "Activity 5 - Speaking Support",
    instructions: "Plan your speaking. Fill each prompt, then compare with the model and checklist.",
    stage: "Activate",
    cefr: "A1",
    idade_aluno: 17,
    difficulty: 2,
    feedback_mode: "self_check",
    attempts_max: 2,
    shuffle: false,
    hint: null,
    media: null,
    audio: null,
    scaffold_steps: { step1: "modeled", step2: "guided", step3: "independent" },
    max_score: 4,
    points_label: "4 prompts",
    checklist: [
      "I named my dish.",
      "I said what I need to buy.",
      "I said what I already have.",
      "I gave a reason."
    ],
    model_support: {
      intro: "Use the original model to prepare your own answer.",
      lines: [
        "I want to make a salad.",
        "We need lettuce and tomatoes.",
        "We have carrots, so we don't need those.",
        "What do you want to make?"
      ]
    },
    items: [
      { id: "sa-1", question: "What dish do you want to make?", placeholder: "I want to make...", min_words: 3, rows: 2 },
      { id: "sa-2", question: "What ingredients do you need to buy?", placeholder: "We need...", min_words: 3, rows: 2 },
      { id: "sa-3", question: "What ingredients do you already have?", placeholder: "We have...", min_words: 3, rows: 2 },
      { id: "sa-4", question: "Why do you want to make this dish?", placeholder: "I want to make it because...", min_words: 4, rows: 2 }
    ]
  },
  {
    id: "act-6",
    activity_type: "short_answer",
    renderer: "renderShortAnswer",
    title: "Activity 6 - Writing Support",
    instructions: "Answer the planning prompts and build your paragraph. Then compare with the writing frame.",
    stage: "Activate",
    cefr: "A1",
    idade_aluno: 17,
    difficulty: 2,
    feedback_mode: "self_check",
    attempts_max: 2,
    shuffle: false,
    hint: null,
    media: null,
    audio: null,
    scaffold_steps: { step1: "modeled", step2: "guided", step3: "independent" },
    max_score: 5,
    points_label: "5 prompts",
    checklist: [
      "I named the store.",
      "I said if it is online.",
      "I gave two reasons.",
      "I said how often I shop there."
    ],
    model_support: {
      intro: "Use this writing frame for support. It is not the only correct answer.",
      lines: [
        "The name of the store is ...",
        "It is / is not online.",
        "I like shopping there because ... and ...",
        "I shop there ...",
        "Put your answers together to make one short paragraph."
      ]
    },
    items: [
      { id: "sa-1", question: "What is the name of the store?", placeholder: "The name of the store is...", min_words: 3, rows: 2 },
      { id: "sa-2", question: "Is the store online?", placeholder: "It is online / It is not online...", min_words: 3, rows: 2 },
      { id: "sa-3", question: "Why do you like shopping there? Give reason 1.", placeholder: "I like shopping there because...", min_words: 4, rows: 2 },
      { id: "sa-4", question: "Why do you like shopping there? Give reason 2.", placeholder: "Another reason is...", min_words: 4, rows: 2 },
      { id: "sa-5", question: "Write your final paragraph.", placeholder: "Write your full paragraph here...", min_words: 15, rows: 5 }
    ]
  }
];


// ============================================================
// Boot
// ============================================================

const rendererMap = {
  renderQuiz,
  renderGapFill,
  renderScramble,
  renderShortAnswer
};

function renderAllActivities() {
  activities.forEach((config) => {
    const host = document.querySelector(`.activity-shell[data-activity-id="${config.id}"]`);
    if (!host) {
      return;
    }
    const renderer = rendererMap[config.renderer];
    if (typeof renderer === "function") {
      renderer(host, config);
    }
  });
}

function boot() {
  if (bootController) {
    bootController.abort();
  }
  bootController = new AbortController();
  const signal = bootController.signal;
  sessionState = createSessionState(activities);
  sessionState.refreshProgressBar();
  sessionState.refreshFinalResult();

  document.querySelectorAll(".tab-btn").forEach((button) => {
    button.addEventListener("click", () => {
      goToTab(button.dataset.tab);
    }, { signal });
  });

  const retryBtn = document.getElementById("retry-btn");
  retryBtn.addEventListener("click", () => {
    window.location.reload();
  }, { signal });

  document.addEventListener("esl:attempt", (event) => {
    console.log("esl:attempt", event.detail);
  }, { signal });

  renderAllActivities();
  goToTab("act-1");
}

const startupController = new AbortController();

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", boot, {
    once: true,
    signal: startupController.signal
  });
} else {
  boot();
  startupController.abort();
}
