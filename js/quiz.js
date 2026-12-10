/* =========================================================
   Clear Lines — Check It First activities
   ========================================================= */

const ACTIVITIES = [
  {
    title: 'Spot the fake announcement',
    stimulus: `
      <span class="practice-tag">Practice example: this is not a real announcement</span>
      <div class="article">
        <h3>UTM announces new AI assignment rule</h3>
        <p>Starting next semester, every UTM student must submit an AI verification certificate with each assignment. Students who do not will automatically lose 10% of their marks.</p>
      </div>`,
    questions: [
      {
        type: 'multi',
        title: 'What makes this article suspicious?',
        hint: 'Select all that apply, then check your answer.',
        options: [
          { t: 'There is no link to an official UTM announcement', correct: true },
          { t: 'It gives a specific penalty without showing evidence', correct: true },
          { t: 'The writing sounds professional', correct: false,
            fb: 'Sounding professional doesn’t make something true. Anyone, or any AI, can write in a professional tone.' },
          { t: 'It makes a major claim without a verifiable source', correct: true }
        ],
        good: 'Exactly. A big claim, a specific penalty and no official source are all warning signs.',
        bad: 'The three warning signs are the missing official link, the penalty with no evidence, and the claim with no verifiable source.'
      },
      {
        type: 'single',
        title: 'What’s the best first step to check this claim?',
        options: [
          { t: 'Look for the policy on an official UTM website', correct: true },
          { t: 'Ask in your course group chat', fb: 'Friends might not know either, and rumours spread fast in group chats.' },
          { t: 'Ask ChatGPT if it’s true', fb: 'AI tools can repeat or invent claims. They aren’t an official source.' },
          { t: 'Trust it because the penalty is so specific', fb: 'Specific details can make a claim sound real, but they don’t prove it.' }
        ],
        good: 'Yes! Official policies are published on UTM or U of T websites. If you can’t find it, ask the relevant university office.',
        bad: 'The best first step is the official UTM website. If you can’t find it there, ask the relevant university office.'
      }
    ]
  },
  {
    title: 'Check the source',
    stimulus: `
      <span class="practice-tag">Practice example: this source is made up</span>
      <div class="ai-bubble">
        <div class="ai-avatar">AI</div>
        <div class="ai-text">
          <p class="ai-label">AI answer</p>
          According to Patel and Moore (2022) in the <em>Journal of Campus Technology</em>, 64% of university students rely on AI for every assignment.
        </div>
      </div>`,
    questions: [
      {
        type: 'single',
        title: 'What should you do before using this in your paper?',
        options: [
          { t: 'Search for the article in UTM Library search or Google Scholar', correct: true },
          { t: 'Cite it, because it has an author and a year', fb: 'AI can invent authors, years and journal names that look completely real.' },
          { t: 'Ask ChatGPT whether the article is real', fb: 'The same tool that made the claim can confirm a fake source. Check it yourself.' },
          { t: 'Change the number so it sounds less extreme', fb: 'Changing the number doesn’t fix a source you haven’t checked.' }
        ],
        good: 'Right! AI tools can invent articles and authors that look real. Always find the real source before citing it.',
        bad: 'Search for the article in UTM Library search or Google Scholar first. AI can invent sources that look real.'
      },
      {
        type: 'single',
        title: 'You search and can’t find the article anywhere. What does that mean?',
        options: [
          { t: 'It may be made up, so don’t cite it', correct: true },
          { t: 'It’s probably real, just hard to find', fb: 'Real published articles show up in library databases or Google Scholar.' },
          { t: 'You can cite it if you add “according to AI”', fb: 'Adding a label doesn’t make an unchecked source okay to use.' }
        ],
        good: 'Yes. If a source can’t be found, treat it as possibly made up and leave it out.',
        bad: 'If you can’t find it anywhere, it may be made up. Don’t cite it.'
      }
    ]
  },
  {
    title: 'Spot the wrong number',
    stimulus: `
      <span class="practice-tag">Practice example</span>
      <div class="versus">
        <div class="box box-original">
          <p class="box-label">Original reading</p>
          <p>In a survey of 200 students, <strong>41%</strong> said they used AI <strong>weekly</strong> to help them study.</p>
        </div>
        <div class="box box-ai">
          <p class="box-label">AI summary</p>
          <p>Most students, about <strong>80%</strong>, use AI <strong>every day</strong> to study.</p>
        </div>
      </div>`,
    questions: [
      {
        type: 'single',
        title: 'What’s wrong with the AI summary?',
        options: [
          { t: 'It changed the number and how often students use AI', correct: true },
          { t: 'Nothing, it matches the reading', fb: 'Look again at the number and the time words, weekly and every day.' },
          { t: 'It got the number of students wrong', fb: 'The summary doesn’t mention the 200 students at all. Look at the percentage.' },
          { t: 'It’s too short', fb: 'Short summaries are fine. The problem is what it changed.' }
        ],
        good: 'Good catch! The reading says 41% weekly. The summary says 80% daily. AI summaries can change numbers and details.',
        bad: 'The reading says 41% weekly, but the summary says 80% every day. AI summaries can change numbers and details.'
      },
      {
        type: 'single',
        title: 'What should you use in your assignment?',
        options: [
          { t: 'The numbers from the original reading', correct: true },
          { t: 'The AI summary, because it’s clearer', fb: 'Clear but wrong is still wrong. Use the original.' },
          { t: 'Whichever number sounds more convincing', fb: 'Use what the source actually says, not what sounds better.' }
        ],
        good: 'Yes. Always take numbers and quotes from the original source.',
        bad: 'Use the numbers from the original reading. That’s what your source actually says.'
      }
    ]
  },
  {
    title: 'Which category is it?',
    intro: 'Pick the category that usually fits each situation.',
    scenarios: [
      { t: 'Asking AI to make flashcards from your own notes', answer: 'allowed', task: 'practice-questions',
        fb: 'Making study tools from your own notes is usually allowed. Nothing AI makes is handed in.' },
      { t: 'Asking AI to suggest a general structure for your essay', answer: 'disclosure', task: 'outline',
        fb: 'An outline is usually allowed with disclosure. Your arguments and evidence still need to be yours.' },
      { t: 'Pasting your paragraph into ChatGPT and asking it to rewrite it so it sounds better', answer: 'not', task: 'writing-paragraphs',
        fb: 'Rewriting your paragraph is usually not allowed, because AI would be doing the writing you’re graded on.' },
      { t: 'Using Grammarly to fix spelling in your essay', answer: 'disclosure', task: 'grammar',
        fb: 'Grammarly counts as AI. Fixing spelling is usually fine, but many courses want you to say you used it.' }
    ]
  }
];

const TOTAL_POINTS = 10;
const quiz = { index: 0, score: 0 };

function optionHTML(o, i, type) {
  return `<button type="button" class="option${type === 'multi' ? ' multi' : ''}" data-i="${i}">
    <span class="marker">${icon('check')}</span><span>${o.t}</span></button>`;
}

function questionHTML(q, qi) {
  return `
    <div class="question" data-q="${qi}">
      <p class="question-title">${q.title}</p>
      ${q.hint ? `<p class="question-hint">${q.hint}</p>` : ''}
      <div class="options">${q.options.map((o, i) => optionHTML(o, i, q.type)).join('')}</div>
      ${q.type === 'multi' ? `<button type="button" class="btn btn-teal btn-sm check-btn" disabled>Check answer</button>` : ''}
      <div class="feedback" role="status"></div>
    </div>`;
}

function scenarioHTML(s, si) {
  const choices = ['allowed', 'disclosure', 'not'].map(c =>
    `<button type="button" class="choice cat-${c}" data-c="${c}">${icon(CATEGORIES[c].icon)}${CATEGORIES[c].label}</button>`).join('');
  return `
    <div class="scenario" data-s="${si}">
      <p class="scenario-text">${s.t}</p>
      <div class="choice-row">${choices}</div>
      <div class="feedback" role="status"></div>
    </div>`;
}

function activityHTML(a, ai) {
  const body = a.scenarios
    ? `<p class="question-hint">${a.intro}</p>${a.scenarios.map(scenarioHTML).join('')}
       <p class="reminder">These are general examples. Your syllabus always comes first.</p>`
    : a.stimulus + a.questions.map(questionHTML).join('');
  const last = ai === ACTIVITIES.length - 1;
  return `
    <article class="activity" data-a="${ai}">
      <div class="card activity-card">
        <p class="activity-kicker">Activity ${ai + 1} of ${ACTIVITIES.length}</p>
        <h2>${a.title}</h2>
        ${body}
        <div class="activity-nav">
          <button type="button" class="btn btn-teal next-btn" hidden>${last ? 'See my results' : 'Next activity'} ${icon('arrowRight')}</button>
        </div>
      </div>
    </article>`;
}

function setFeedback(el, good, title, text) {
  el.className = 'feedback show ' + (good ? 'good' : 'bad');
  el.innerHTML = `<strong>${title}</strong>${text}`;
}

function updateProgress() {
  const done = Math.min(quiz.index, ACTIVITIES.length);
  document.getElementById('progress-fill').style.width = (done / ACTIVITIES.length * 100) + '%';
  document.getElementById('progress-bar').setAttribute('aria-valuenow', String(done));
  document.getElementById('progress-label').textContent =
    quiz.index < ACTIVITIES.length ? `Activity ${quiz.index + 1} of ${ACTIVITIES.length}` : 'All done!';
  document.getElementById('progress-score').textContent = `Score ${quiz.score} / ${TOTAL_POINTS}`;
}

function checkActivityDone(article) {
  const a = ACTIVITIES[+article.dataset.a];
  const needed = a.scenarios ? a.scenarios.length : a.questions.length;
  const answered = article.querySelectorAll('[data-done="1"]').length;
  if (answered >= needed) article.querySelector('.next-btn').hidden = false;
}

function wireActivity(article) {
  const a = ACTIVITIES[+article.dataset.a];

  if (a.questions) {
    article.querySelectorAll('.question').forEach(qEl => {
      const q = a.questions[+qEl.dataset.q];
      const opts = [...qEl.querySelectorAll('.option')];
      const fb = qEl.querySelector('.feedback');

      if (q.type === 'single') {
        opts.forEach(btn => btn.addEventListener('click', () => {
          const chosen = q.options[+btn.dataset.i];
          opts.forEach((b, i) => {
            b.disabled = true;
            if (q.options[i].correct) b.classList.add('correct');
          });
          if (chosen.correct) {
            quiz.score++;
            setFeedback(fb, true, 'Correct!', q.good);
          } else {
            btn.classList.add('wrong');
            btn.querySelector('.marker').innerHTML = icon('close');
            setFeedback(fb, false, 'Not quite.', chosen.fb ? `${chosen.fb} The best answer is shown in green.` : q.bad);
          }
          qEl.dataset.done = '1';
          updateProgress();
          checkActivityDone(article);
        }));
      } else {
        const checkBtn = qEl.querySelector('.check-btn');
        opts.forEach(btn => btn.addEventListener('click', () => {
          btn.classList.toggle('selected');
          btn.setAttribute('aria-pressed', btn.classList.contains('selected'));
          checkBtn.disabled = !opts.some(b => b.classList.contains('selected'));
        }));
        checkBtn.addEventListener('click', () => {
          let allRight = true;
          const notes = [];
          opts.forEach((b, i) => {
            const o = q.options[i];
            const picked = b.classList.contains('selected');
            b.disabled = true;
            b.classList.remove('selected');
            if (o.correct && picked) b.classList.add('correct');
            else if (o.correct && !picked) { b.classList.add('correct', 'missed'); allRight = false; }
            else if (!o.correct && picked) { b.classList.add('wrong'); b.querySelector('.marker').innerHTML = icon('close'); allRight = false; if (o.fb) notes.push(o.fb); }
          });
          checkBtn.hidden = true;
          if (allRight) {
            quiz.score++;
            setFeedback(fb, true, 'Correct!', q.good);
          } else {
            setFeedback(fb, false, 'Not quite.', `${notes.join(' ')} ${q.bad}`.trim());
          }
          qEl.dataset.done = '1';
          updateProgress();
          checkActivityDone(article);
        });
      }
    });
  }

  if (a.scenarios) {
    article.querySelectorAll('.scenario').forEach(sEl => {
      const s = a.scenarios[+sEl.dataset.s];
      const fb = sEl.querySelector('.feedback');
      const btns = [...sEl.querySelectorAll('.choice')];
      btns.forEach(btn => btn.addEventListener('click', () => {
        btns.forEach(b => { b.disabled = true; });
        btn.classList.add('picked');
        const right = btn.dataset.c === s.answer;
        const link = `<a href="task.html?id=${s.task}">See the full guideline →</a>`;
        if (right) {
          quiz.score++;
          setFeedback(fb, true, 'Correct!', `${s.fb} ${link}`);
        } else {
          setFeedback(fb, false, `Not quite. It’s ${CATEGORIES[s.answer].label}.`, `${s.fb} ${link}`);
        }
        sEl.dataset.done = '1';
        updateProgress();
        checkActivityDone(article);
      }));
    });
  }

  article.querySelector('.next-btn').addEventListener('click', () => {
    quiz.index++;
    showCurrent();
    document.getElementById('quiz').scrollIntoView({ behavior: 'smooth' });
  });
}

function resultsHTML() {
  const s = quiz.score;
  const msg = s >= 9 ? 'Great checking habits!' : s >= 6 ? 'Nice work! A few to review.' : 'Good start. Try the guidelines and come back!';
  const r = 78, c = 2 * Math.PI * r;
  return `
    <article class="activity active">
      <div class="card results">
        <div class="score-ring">
          <svg viewBox="0 0 180 180" aria-hidden="true">
            <circle class="track" cx="90" cy="90" r="${r}" fill="none" stroke-width="14"/>
            <circle class="value" cx="90" cy="90" r="${r}" fill="none" stroke-width="14" stroke-linecap="round"
              stroke-dasharray="${c}" stroke-dashoffset="${c}" id="ring-value"/>
          </svg>
          <div class="score-text"><b>${s}/${TOTAL_POINTS}</b><span>correct</span></div>
        </div>
        <h2>You got ${s} out of ${TOTAL_POINTS}!</h2>
        <p>${msg}</p>
        <div class="tips">
          <div class="tip">${icon('search')}Find the original source</div>
          <div class="tip">${icon('hash')}Compare numbers with the reading</div>
          <div class="tip">${icon('fileCheck')}When unsure, check your syllabus</div>
        </div>
        <div class="results-actions">
          <button type="button" class="btn btn-outline-teal" id="retry">${icon('refresh')} Try again</button>
          <a class="btn btn-primary" href="guidelines.html">Go to AI Use Guidelines</a>
        </div>
      </div>
    </article>`;
}

function showCurrent() {
  const wrap = document.getElementById('activities');
  if (quiz.index >= ACTIVITIES.length) {
    wrap.innerHTML = resultsHTML();
    updateProgress();
    const ring = document.getElementById('ring-value');
    const c = 2 * Math.PI * 78;
    requestAnimationFrame(() => {
      ring.style.strokeDashoffset = String(c * (1 - quiz.score / TOTAL_POINTS));
    });
    document.getElementById('retry').addEventListener('click', start);
    return;
  }
  wrap.innerHTML = activityHTML(ACTIVITIES[quiz.index], quiz.index);
  const article = wrap.querySelector('.activity');
  article.classList.add('active');
  wireActivity(article);
  updateProgress();
}

function start() {
  quiz.index = 0;
  quiz.score = 0;
  showCurrent();
  document.getElementById('quiz').scrollIntoView({ behavior: 'smooth' });
}

document.addEventListener('DOMContentLoaded', () => {
  quiz.index = 0;
  quiz.score = 0;
  showCurrent();
});
