import { skills, listening, reading, writing, speaking } from './content.js';
import { setupPlacement } from './placement.js';

// Standard IELTS A/G dates and registration deadlines from the BC 2027 Q1 notice.
const exams = [
  ['01-05', '01-02'], ['01-06', '01-03'], ['01-07', '01-04'], ['01-08', '01-05'],
  ['01-09', '01-06'], ['01-10', '01-07'], ['01-12', '01-09'], ['01-13', '01-10'],
  ['01-14', '01-11'], ['01-15', '01-12'], ['01-16', '01-13'], ['01-17', '01-14'],
  ['01-19', '01-16'], ['01-20', '01-17'], ['01-21', '01-18'], ['01-22', '01-19'],
  ['01-23', '01-20'],
];

const dates = document.querySelector('#dates');
const january = document.querySelector('#january');
const januaryDates = document.querySelector('#january-dates');
const shanghaiDay = new Intl.DateTimeFormat('en-CA', {
  year: 'numeric', month: '2-digit', day: '2-digit', timeZone: 'Asia/Shanghai',
});

function formatDate(date) {
  const [, month, day] = date.split('-');
  return `${Number(month)}月${Number(day)}日`;
}

function renderDates() {
  const today = shanghaiDay.format(new Date());
  const upcoming = exams.map(pair => pair.map(day => '2027-' + day))
    .filter(([, deadline]) => deadline >= today);
  dates.innerHTML = upcoming.length ? upcoming.slice(0, 3).map(([day, deadline]) => `
    <div class="date">
      <strong><time datetime="${day}">${formatDate(day)}</time></strong>
      <small><time datetime="${deadline}">${formatDate(deadline)}</time> 截止</small>
    </div>
  `).join('') : '<p class="quiet">查看下方官方入口获取最新考期和青岛余位。</p>';
  january.hidden = upcoming.length <= 3;
  januaryDates.innerHTML = upcoming.slice(3).map(([day, deadline]) => `
    <li><time datetime="${day}">${formatDate(day)}</time>
      <span><time datetime="${deadline}">${formatDate(deadline)}</time> 截止</span></li>
  `).join('');
}

renderDates();
document.addEventListener('visibilitychange', () => {
  if (!document.hidden) renderDates();
});

const storagePrefix = 'alan-ielts/';
const sessionValues = new Map();

function read(key) {
  if (sessionValues.has(key)) return sessionValues.get(key);
  try {
    return localStorage.getItem(storagePrefix + key);
  } catch {
    return null;
  }
}

function save(key, value) {
  sessionValues.set(key, value);
  try {
    localStorage.setItem(storagePrefix + key, value);
  } catch {
    // The current session stays usable if browser storage is unavailable.
  }
}

const planBoxes = [...document.querySelectorAll('[data-plan]')];
const progress = document.querySelector('#progress');
const progressText = document.querySelector('#progress-text');

function updateProgress() {
  progress.value = planBoxes.filter(box => box.checked).length;
  progressText.textContent = `${progress.value} / ${progress.max}`;
}

for (const box of planBoxes) {
  const key = 'plan/' + box.dataset.plan;
  box.checked = read(key) === 'yes';
  box.addEventListener('change', () => {
    save(key, box.checked ? 'yes' : 'no');
    updateProgress();
  });
}
updateProgress();

const modeInputs = [...document.querySelectorAll('[name="mode"]')];
const skillButtons = [...document.querySelectorAll('[data-skill]')];
const workbench = document.querySelector('#workbench');
const lastExercise = new Map();
let mode = read('mode') === 'general' ? 'general' : 'academic';
let skill = 'listening';
let interval;

function getExercises() {
  if (skill === 'listening') return listening;
  if (skill === 'reading') return reading[mode];
  if (skill === 'writing') return writing[mode];
  return speaking;
}

function quizMarkup(task) {
  const source = task.transcript
    ? `<p class="quiet">合成音频。读完题再播放，第一遍结束后可打开听力原文。</p>
       <audio controls preload="none" src="./audio/${task.id}.wav" aria-label="${task.title}听力录音"></audio>`
    : `<div class="passage" lang="en">${task.passage.map(p => `<p>${p}</p>`).join('')}</div>`;
  return `${source}
    <form id="quiz">
      ${task.instruction ? `<p lang="en">${task.instruction}</p>` : ''}
      ${task.questions.map(({ prompt, options }, index) => `
        <fieldset class="question" lang="en">
          <legend id="q-${index}">${index + 1}. ${prompt}</legend>
          ${options ? options.map(option => `<label><input type="radio" name="a${index}" value="${option}">${option}</label>`).join('')
            : `<input type="text" name="a${index}" aria-labelledby="q-${index}" autocomplete="off" spellcheck="false">`}
          <p class="answer" lang="zh-CN" hidden></p>
        </fieldset>`).join('')}
      <div class="actions"><button type="submit" class="button dark">核对答案</button><button type="reset" class="button outline">重做本组</button></div>
      <p class="result" role="status"></p>
    </form>
    ${task.transcript ? `<details><summary>听力原文</summary><div class="passage" lang="en">
      ${task.transcript.map(([speaker, line]) => `<p>${speaker ? `<strong>${speaker}</strong> · ` : ''}${line}</p>`).join('')}
    </div></details>` : ''}`;
}

function normalize(answer) {
  return (answer || '').trim().toLowerCase().replace(/\s+/g, ' ');
}

function setupQuiz(task) {
  const form = workbench.querySelector('#quiz');
  const feedback = [...form.querySelectorAll('.answer')];
  const result = form.querySelector('.result');
  form.addEventListener('submit', event => {
    event.preventDefault();
    const responses = new FormData(form);
    let correctCount = 0;
    task.questions.forEach(({ answers, why }, index) => {
      const answer = normalize(responses.get('a' + index));
      const correct = answers.some(expected => normalize(expected) === answer);
      if (correct) correctCount++;
      const item = feedback[index];
      item.className = 'answer ' + (correct ? 'correct' : 'incorrect');
      item.textContent = `${correct ? '正确' : answer ? '正确答案' : '未作答，答案为'} · ${answers[0]}。 ${why}`;
      item.hidden = false;
    });
    result.textContent = `本组答对 ${correctCount} / ${task.questions.length} 题`;
  });
  form.addEventListener('reset', () => {
    feedback.forEach(item => { item.hidden = true; });
    result.textContent = '';
  });
}

function tableMarkup({ headings, rows }) {
  return `<table lang="en" aria-label="Commuting by mode and year">
    <thead><tr>${headings.map(heading => `<th scope="col">${heading}</th>`).join('')}</tr></thead>
    <tbody>${rows.map(([label, ...values]) => `<tr><th scope="row">${label}</th>${values.map(value => `<td>${value}</td>`).join('')}</tr>`).join('')}</tbody>
  </table>`;
}

function timerMarkup(timers) {
  return `<div class="timer">
    ${timers.map(([label, seconds]) => `<button class="button dark" type="button" data-seconds="${seconds}">${label}</button>`).join('')}
    <button class="button outline" type="button" id="reset-timer" disabled>重置计时</button>
    <output id="timer" role="timer" aria-label="练习剩余时间">尚未开始</output>
    <span id="timer-status" role="status"></span>
  </div>`;
}

function setupTimer() {
  const timer = workbench.querySelector('#timer');
  const status = workbench.querySelector('#timer-status');
  const reset = workbench.querySelector('#reset-timer');
  const buttons = [...workbench.querySelectorAll('[data-seconds]')];

  function cancel() {
    clearInterval(interval);
    buttons.forEach(button => { button.disabled = false; });
  }

  reset.addEventListener('click', () => {
    cancel();
    timer.textContent = '尚未开始';
    status.textContent = '';
    reset.disabled = true;
  });

  for (const button of buttons) {
    button.addEventListener('click', () => {
      const end = Date.now() + Number(button.dataset.seconds) * 1000;
      status.textContent = '';
      buttons.forEach(control => { control.disabled = true; });
      reset.disabled = false;

      function tick() {
        const remaining = Math.max(0, Math.ceil((end - Date.now()) / 1000));
        const minutes = String(Math.floor(remaining / 60)).padStart(2, '0');
        const seconds = String(remaining % 60).padStart(2, '0');
        timer.textContent = minutes + ':' + seconds;
        if (!remaining) {
          cancel();
          status.textContent = '时间到。';
        }
      }

      interval = setInterval(tick, 250);
      tick();
    });
  }
}

function writingMarkup(task) {
  return `<p lang="en">${task.prompt}</p>
    ${task.table ? tableMarkup(task.table) : ''}
    <p class="quiet">建议 ${task.minutes} 分钟 · 至少 ${task.words} 个英文单词</p>
    ${timerMarkup([['开始 ' + task.minutes + ' 分钟', task.minutes * 60]])}
    <label class="draft" for="draft">英文作文草稿</label>
    <textarea id="draft" lang="en" aria-describedby="word-count"></textarea>
    <p class="quiet" id="word-count"></p>
    <details><summary>写完后自查</summary><ul>${task.checks.map(item => `<li>${item}</li>`).join('')}</ul></details>`;
}

function setupWriting(task) {
  const draft = workbench.querySelector('#draft');
  const count = workbench.querySelector('#word-count');
  const key = 'draft/' + task.id;
  draft.value = read(key) || '';

  function updateWords() {
    const words = draft.value.match(/[\p{L}\p{N}]+(?:['’-][\p{L}\p{N}]+)*/gu) || [];
    count.textContent = `已写 ${words.length} 词 · 目标至少 ${task.words} 词`;
  }

  draft.addEventListener('input', () => {
    save(key, draft.value);
    updateWords();
  });
  updateWords();
}

function speakingMarkup(task) {
  return `${task.lead ? `<p lang="en">${task.lead}</p>` : ''}
    <ul lang="en">${task.prompts.map(prompt => `<li>${prompt}</li>`).join('')}</ul>
    ${timerMarkup(task.timers)}
    <p class="quiet">${task.tip} 可用手机录音，回听时对照<a class="text-link" href="https://ielts.org/take-a-test/your-results/ielts-scoring-in-detail" target="_blank" rel="noopener">官方评分细则</a>。</p>`;
}

function renderExercise(exercise) {
  clearInterval(interval);
  const taskPanel = workbench.querySelector('.task');
  taskPanel.innerHTML = `
    <p class="kicker">${exercise.category}</p>
    <h3 id="exercise-title">${exercise.title}</h3>
    <div class="exercise-body">${exercise.questions ? quizMarkup(exercise) : skill === 'writing' ? writingMarkup(exercise) : speakingMarkup(exercise)}</div>`;
  if (exercise.questions) {
    setupQuiz(exercise);
  } else {
    setupTimer();
    if (skill === 'writing') setupWriting(exercise);
  }
}

function renderWorkbench() {
  const { name, guide } = skills[skill];
  const tasks = getExercises();
  const scope = tasks[0].id;
  const selected = lastExercise.get(scope) || 0;
  workbench.innerHTML = `
    <p class="kicker">${name}练习</p><p class="quiet">${guide}</p>
    <div class="exercise-nav" aria-label="练习部分">
      ${tasks.map((task, index) => `<button type="button" data-exercise="${index}" aria-controls="task" aria-pressed="${index === selected}">${task.label}</button>`).join('')}
    </div>
    <section class="task" id="task" aria-labelledby="exercise-title"></section>`;
  const buttons = [...workbench.querySelectorAll('[data-exercise]')];
  for (const button of buttons) {
    button.addEventListener('click', () => {
      if (button.getAttribute('aria-pressed') === 'true') return;
      const next = Number(button.dataset.exercise);
      lastExercise.set(scope, next);
      buttons.forEach(item => item.setAttribute('aria-pressed', String(button === item)));
      renderExercise(tasks[next]);
    });
  }
  renderExercise(tasks[selected]);
}

for (const input of modeInputs) {
  input.checked = input.value === mode;
  input.addEventListener('change', () => {
    mode = input.value;
    save('mode', mode);
    if (skill === 'reading' || skill === 'writing') renderWorkbench();
  });
}

for (const button of skillButtons) {
  button.addEventListener('click', () => {
    if (skill === button.dataset.skill) return;
    skill = button.dataset.skill;
    skillButtons.forEach(item => item.setAttribute('aria-pressed', String(button === item)));
    renderWorkbench();
  });
}

renderWorkbench();
setupPlacement({ read, save });
