import { sections, vocabulary, reviewWords, versions } from './placement-data.js';
import { frequency } from './placement-frequency.js';

const storageKey = 'placement/v1';
const unknown = 'uncertain';
const dateFormat = new Intl.DateTimeFormat('zh-CN', {
  year: 'numeric', month: 'long', day: 'numeric', timeZone: 'Asia/Shanghai',
});

function score({ version, answers }) {
  return sections.map(section => {
    const questions = versions[version].questions[section.id];
    const mistakes = questions.map((question, index) => ({
      ...question,
      selected: answers[section.id][index],
    })).filter(question => question.selected !== String(question.answer));
    return { ...section, correct: questions.length - mistakes.length, total: questions.length, mistakes };
  });
}

function weakest(scores) {
  return scores.filter(section => section.correct / section.total < 0.75)
    .sort((a, b) => a.correct / a.total - b.correct / b.total);
}

function wordMarkup(word, reason, mastered) {
  const [meaning, example] = vocabulary[word];
  return `<li class="word-card">
    <div class="word-heading"><strong lang="en">${word}</strong><span>${reason}</span></div>
    <p>${meaning}</p>
    <p class="quiet" lang="en">${example}</p>
    <label><input type="checkbox" data-master="${word}" ${mastered ? 'checked' : ''}> 已掌握</label>
  </li>`;
}

function reviewMarkup(result, scores, mastered) {
  const mistakes = new Set(scores.flatMap(section => section.mistakes.map(item => item.word)));
  const focus = weakest(scores);
  const extras = (focus.length ? focus : [sections[1]])
    .flatMap(({ id }) => [...reviewWords[id]].sort((a, b) => (frequency[a] || Infinity) - (frequency[b] || Infinity)));
  const queue = [...new Set([...mistakes, ...result.missed, ...extras])];
  const remaining = queue.filter(word => !mastered.includes(word)).length;
  return `<div class="placement-review">
    <div class="placement-heading"><h3>我的复习词表</h3>
      <p id="review-remaining" role="status">待复习 ${remaining} / ${queue.length} 项</p></div>
    <p class="quiet">优先看本次错题关联词，再补同类词。标记已掌握后，复测时答错的词会重新进入待复习。</p>
    <ul class="word-list">${queue.map(word => wordMarkup(word, mistakes.has(word) ? '本次错题关联' : result.missed.includes(word) ? '上次错题关联' : '同类扩展', mastered.includes(word))).join('')}</ul>
    <p class="quiet">同类扩展按常用程度排序，参考 <a href="https://github.com/skywind3000/ECDICT" target="_blank" rel="noopener">ECDICT 词频</a> · <a href="./ecdict-license.txt">MIT 许可</a></p>
  </div>`;
}

function resultMarkup(result, mastered, draft) {
  const scores = score(result);
  const focus = weakest(scores);
  const correct = scores.reduce((total, section) => total + section.correct, 0);
  const total = scores.reduce((sum, section) => sum + section.total, 0);
  const missed = scores.flatMap(section => section.mistakes.map(item => ({ ...item, section: section.label })));
  return `
    <div class="placement-heading">
      <div><p class="kicker">最近一次 · ${dateFormat.format(new Date(result.completed))}</p>
        <h3 id="placement-view" tabindex="-1">答对 ${correct} / ${total} 题</h3></div>
      <button type="button" class="button outline" data-placement-action="start">${draft ? '继续未完成的复测' : '换一套题复测'}</button>
    </div>
    <p class="quiet">分项得分用于安排复习。写作和口语可在四科练习中继续自查。</p>
    <ul class="placement-scores">${scores.map(section => `
      <li><span>${section.label}</span><strong>${section.correct} / ${section.total}</strong>
        <progress max="${section.total}" value="${section.correct}" aria-label="${section.label}"></progress></li>`).join('')}
    </ul>
    <h3>接下来练什么</h3>
    <ul class="placement-focus">${(focus.length ? focus.slice(0, 2) : [{ label: '开始分科限时', tip: '这次基础表现均衡。接下来做一组官方听读样题，写一篇 Task 2、练一段 Part 2。', skill: 'reading', action: '去四科练习' }]).map(section => `
      <li><strong>${section.label}</strong><p>${section.tip}</p><a class="text-link" href="#practice" data-practice="${section.skill}">${section.action} →</a></li>`).join('')}
    </ul>
    ${missed.length ? `<details>
      <summary>查看 ${missed.length} 道错题或不确定题</summary>
      <ol class="placement-corrections">${missed.map(item => `<li>
        <p class="kicker">${item.section}</p><p lang="en">${item.prompt}</p>
        <p>${item.selected === unknown ? '你的选择 · 不确定' : `你的答案 · ${item.options[Number(item.selected)]}`}</p>
        <p><strong>正确答案 · ${item.options[item.answer]}</strong>。 ${item.why}</p>
      </li>`).join('')}</ol></details>` : ''}
    ${reviewMarkup(result, scores, mastered)}`;
}

function testMarkup(draft) {
  const section = sections[draft.step];
  const version = versions[draft.version];
  const answers = draft.answers[section.id];
  return `
    <div class="placement-heading">
      <div><p class="kicker">第 ${draft.step + 1} / ${sections.length} 部分</p>
        <h3 id="placement-view" tabindex="-1">${section.label}</h3></div>
      <button type="button" class="placement-link" data-placement-action="close">暂时退出</button>
    </div>
    <progress class="placement-stage" value="${draft.step + 1}" max="${sections.length}" aria-label="基础测试当前部分"></progress>
    <p class="quiet">${section.instruction}</p>
    ${section.id === 'reading' ? `<p class="passage" lang="en">${version.reading}</p>` : ''}
    ${section.id === 'listening' ? `<audio class="placement-audio" controls preload="none" src="./audio/placement-${draft.version + 1}.wav" aria-label="基础测试听力录音"></audio>
      <a class="text-link" href="./audio/placement-${draft.version + 1}.wav" target="_blank" rel="noopener">单独打开音频 ↗</a>` : ''}
    <form id="placement-form">
      ${version.questions[section.id].map(({ prompt, options }, index) => `
        <fieldset class="question placement-question">
          <legend lang="en">${index + 1}. ${prompt}</legend>
          ${[...options, '不确定'].map((option, optionIndex) => {
            const value = optionIndex < options.length ? String(optionIndex) : unknown;
            return `<label><input type="radio" name="${index}" value="${value}" ${answers[index] === value ? 'checked' : ''} required>${option}</label>`;
          }).join('')}
        </fieldset>`).join('')}
      <div class="actions">
        ${draft.step ? '<button type="button" class="button outline" data-placement-action="back">上一部分</button>' : ''}
        <button type="submit" class="button dark">${draft.step === sections.length - 1 ? '提交并更新复习计划' : '下一部分'}</button>
      </div>
    </form>`;
}

export function setupPlacement({ read, save }) {
  const panel = document.querySelector('#placement-panel');
  const planFocus = document.querySelector('#plan-focus');
  const home = document.querySelector('#placement-home');
  const state = { draft: null, result: null, mastered: [] };
  try {
    Object.assign(state, JSON.parse(read(storageKey) || 'null'));
  } catch {
    // An unreadable saved session should not prevent a fresh diagnostic.
  }
  let testing = Boolean(state.draft && !state.draft.paused);

  function persist() {
    save(storageKey, JSON.stringify(state));
  }

  function render(focus = false) {
    if (state.result) {
      const priorities = weakest(score(state.result)).slice(0, 2).map(item => item.label).join('、');
      planFocus.textContent = priorities
        ? `根据最近一次测试，先补${priorities}，再按每周安排练四科。`
        : '最近一次基础测试各项表现均衡。接下来做限时练习，记录每科用时和错因。';
    }
    const label = testing || state.draft ? '继续基础测试' : state.result ? '查看基础测试结果' : '先做基础测试';
    home.firstChild.textContent = label + ' ';
    panel.innerHTML = testing ? testMarkup(state.draft)
      : (state.result ? resultMarkup(state.result, state.mastered, state.draft) : `
        <div class="placement-heading">
          <div><h3 id="placement-view" tabindex="-1">从 CET-4 基础摸底开始</h3>
            <p class="quiet">覆盖日常词汇、学术表达、语法与衔接、短文阅读和听力信息。答不准可以选「不确定」。</p></div>
          <button type="button" class="button dark" data-placement-action="start">${state.draft ? '继续未完成的测试' : '开始测试'}</button>
        </div>`);
    if (focus) {
      const heading = panel.querySelector('#placement-view');
      heading.focus({ preventScroll: true });
      panel.scrollIntoView({ block: 'start' });
    }
  }

  function start() {
    state.draft ??= {
      version: state.result ? (state.result.version + 1) % versions.length : 0,
      step: 0,
      answers: Object.fromEntries(sections.map(section => [section.id, []])),
    };
    state.draft.paused = false;
    testing = true;
  }

  function finish() {
    const { version, answers } = state.draft;
    const result = { version, answers, completed: new Date().toISOString() };
    const mistakes = new Set(score(result).flatMap(section => section.mistakes.map(item => item.word)));
    const tested = new Set(Object.values(versions[version].questions).flat().map(item => item.word));
    result.missed = [...new Set([...mistakes, ...(state.result?.missed || []).filter(word => !tested.has(word))])];
    state.mastered = state.mastered.filter(word => !mistakes.has(word));
    state.result = result;
    state.draft = null;
    testing = false;
  }

  panel.addEventListener('click', event => {
    const action = event.target.closest('[data-placement-action]')?.dataset.placementAction;
    if (action === 'start') {
      start();
    } else if (action === 'back') {
      state.draft.step--;
    } else if (action === 'close') {
      state.draft.paused = true;
      testing = false;
    } else {
      const practice = event.target.closest('[data-practice]')?.dataset.practice;
      if (practice) {
        document.querySelector(`[data-skill="${practice}"]`).click();
        if (practice === 'listening') document.querySelector('#workbench [data-exercise="0"]').click();
      }
      return;
    }
    persist();
    render(true);
  });

  panel.addEventListener('change', event => {
    const input = event.target;
    if (input.name && input.form?.id === 'placement-form') {
      const section = sections[state.draft.step];
      state.draft.answers[section.id][Number(input.name)] = input.value;
    } else if (input.dataset.master) {
      const mastered = new Set(state.mastered);
      if (input.checked) mastered.add(input.dataset.master);
      else mastered.delete(input.dataset.master);
      state.mastered = [...mastered];
      const boxes = [...panel.querySelectorAll('[data-master]')];
      panel.querySelector('#review-remaining').textContent = `待复习 ${boxes.filter(box => !box.checked).length} / ${boxes.length} 项`;
    } else {
      return;
    }
    persist();
  });

  panel.addEventListener('submit', event => {
    event.preventDefault();
    const section = sections[state.draft.step];
    state.draft.answers[section.id] = [...new FormData(event.target).values()];
    if (state.draft.step === sections.length - 1) finish();
    else state.draft.step++;
    persist();
    render(true);
  });

  render();
}
