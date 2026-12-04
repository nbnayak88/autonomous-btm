const query = document.getElementById('query');
const count = document.getElementById('count');
const categories = [...document.querySelectorAll('[data-category]')];
const filters = [...document.querySelectorAll('[data-filter]')];
const total = categories.reduce((sum, category) => sum + category.querySelectorAll('details').length, 0);
let selected = '';

function refresh() {
  const tokens = query.value.toLowerCase().trim().split(/\s+/).filter(Boolean);
  let visible = 0;
  for (const category of categories) {
    let matches = 0;
    for (const detail of category.querySelectorAll('details')) {
      const searchable = detail.textContent.toLowerCase();
      detail.hidden = Boolean(selected && selected !== category.dataset.category) ||
        !tokens.every(token => searchable.includes(token));
      if (!detail.hidden) matches++;
    }
    category.hidden = matches === 0;
    visible += matches;
  }
  count.textContent = visible ? visible + ' of ' + total + ' questions' : 'No matching questions.';
  for (const filter of filters) {
    filter.setAttribute('aria-pressed', String(filter.dataset.filter === selected));
  }
}

function openAnswer() {
  const target = document.getElementById(location.hash.slice(1));
  if (!target || target.tagName !== 'DETAILS') return;
  if (target.hidden) {
    selected = '';
    query.value = '';
    refresh();
  }
  target.open = true;
  target.scrollIntoView();
}

query.addEventListener('input', refresh);
for (const filter of filters) {
  filter.addEventListener('click', () => {
    selected = filter.dataset.filter;
    refresh();
  });
}
window.addEventListener('hashchange', openAnswer);
document.getElementById('controls').hidden = false;
refresh();
openAnswer();
