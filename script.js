// Переключатель «Текстом / Кодом»: выделенные слова перелетают на новое место.
const sheet = document.querySelector('.sheet');
const views = {
  text: sheet.querySelector('[data-view="text"]'),
  code: sheet.querySelector('[data-view="code"]'),
};
const buttons = sheet.querySelectorAll('[data-show]');
const calm = matchMedia('(prefers-reduced-motion: reduce)');

function show(mode) {
  if (sheet.dataset.mode === mode) return;
  const from = views[sheet.dataset.mode];
  const to = views[mode];
  const start = {};
  from.querySelectorAll('[data-k]').forEach((el) => { start[el.dataset.k] = el.getBoundingClientRect(); });

  sheet.dataset.mode = mode;
  from.setAttribute('aria-hidden', 'true');
  to.removeAttribute('aria-hidden');
  buttons.forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.show === mode)));
  if (calm.matches) return;

  to.querySelectorAll('[data-k]').forEach((el, i) => {
    const a = start[el.dataset.k];
    const b = el.getBoundingClientRect();
    el.getAnimations().forEach((anim) => anim.cancel());
    el.animate([
      { transformOrigin: '0 0', transform: `translate(${a.left - b.left}px, ${a.top - b.top}px) scale(${a.height / b.height})` },
      { transformOrigin: '0 0', transform: 'none' },
    ], { duration: 620, delay: i * 35, easing: 'cubic-bezier(.3, .9, .3, 1)', fill: 'backwards' });
  });
}
buttons.forEach((b) => b.addEventListener('click', () => show(b.dataset.show)));

// Работы из projects.js. Пока список пуст, раздел скрыт.
const projects = window.PROJECTS || [];
if (projects.length) {
  const list = document.querySelector('[data-work-list]');
  projects.forEach(({ title, text, link }) => {
    const li = document.createElement('li');
    const h3 = document.createElement('h3');
    const p = document.createElement('p');
    h3.textContent = title;
    p.textContent = text;
    li.append(h3, p);
    if (link) {
      const a = document.createElement('a');
      a.href = link;
      a.target = '_blank';
      a.rel = 'noopener';
      a.textContent = 'Открыть';
      a.setAttribute('aria-label', `Открыть: ${title}`);
      li.append(a);
    }
    list.append(li);
  });
  document.getElementById('work').hidden = false;
  document.querySelector('[data-work-link]').hidden = false;
}
