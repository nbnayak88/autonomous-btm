const byId = id => document.getElementById(id);
const caseCards = byId('cases');
const domainButtons = byId('domains');
const search = byId('search');
const catalog = practiceDomains.flatMap(group => group.cases);
let domain = practiceDomains[0];
let current = domain.cases[0];
const drafts = new Map();
const draftFields = ['artifact', 'reason', 'tests'];

for (const group of practiceDomains) {
  const button = document.createElement('button');
  button.type = 'button';
  button.textContent = group.name + ' · ' + group.cases.length;
  button.dataset.domain = group.domain;
  button.addEventListener('click', () => {
    search.value = '';
    selectCase(group.cases[0]);
    history.replaceState(null, '', '#case-' + current.id);
  });
  domainButtons.append(button);
}

function drawCases() {
  const query = search.value.trim().toLowerCase();
  const matches = domain.cases.filter(item =>
    [item.id, item.title, item.normal, item.exception].some(value => value.toLowerCase().includes(query)));
  byId('count').textContent = matches.length + ' of ' + domain.cases.length + ' cases in ' + domain.name;
  caseCards.replaceChildren();
  for (const item of matches) {
    const link = document.createElement('a');
    link.href = '#case-' + item.id;
    link.textContent = item.title;
    const code = document.createElement('small');
    code.textContent = item.id;
    link.prepend(code);
    if (item === current) link.setAttribute('aria-current', 'true');
    link.addEventListener('click', event => {
      event.preventDefault();
      history.pushState(null, '', link.getAttribute('href'));
      selectCase(item);
      byId('case-title').focus();
      byId('scenario').scrollIntoView();
    });
    caseCards.append(link);
  }
}

function selectCase(item) {
  if (item !== current) {
    drafts.set(current.id, draftFields.map(id => byId(id).value));
    const saved = drafts.get(item.id) ?? [];
    draftFields.forEach((id, index) => { byId(id).value = saved[index] ?? ''; });
    byId('artifact').setCustomValidity('');
  }
  current = item;
  domain = practiceDomains.find(group => group.cases.includes(item));
  for (const button of domainButtons.children) {
    button.setAttribute('aria-pressed', String(button.dataset.domain === domain.domain));
  }
  byId('case-id').textContent = item.id + ' · ' + domain.name;
  byId('case-title').textContent = item.title;
  byId('normal').textContent = item.normal + '.';
  byId('exception').textContent = item.exception + '.';
  byId('case-bpmn').replaceChildren(BPMN.details({
    title:item.title,labels:["Capture baseline record","Check the exception","Review and route the case"],
    evidence:item.normal,rule:item.exception,route:item.response
  }));
  byId('reference').textContent = item.response + '.';
  byId('reference').parentElement.open = false;
  byId('submission-case').textContent = item.id + ' · ' + item.title;
  byId('case-link').href = '#case-' + item.id;
  byId('record').value = 'normal';
  byId('share').hidden = true;
  drawCases();
  drawRecord();
}

function drawRecord() {
  const selected = byId('record').value;
  const facts = {
    normal: current.normal,
    exception: current.exception,
    missing: 'The case arrived without the information needed to determine whether this condition occurred — ' + current.exception.toLowerCase()
  };
  byId('record-detail').textContent = facts[selected] + '.';
  byId('decision').value = '';
  byId('result').textContent = '';
}

function restoreCase() {
  const requested = catalog.find(item => '#case-' + item.id === location.hash);
  if (!requested) return;
  if (requested !== current) search.value = '';
  selectCase(requested);
  byId('scenario').scrollIntoView();
}

search.addEventListener('input', drawCases);
window.addEventListener('hashchange', restoreCase);
byId('record').addEventListener('change', drawRecord);
byId('decision').addEventListener('change', () => { byId('result').textContent = ''; });
byId('run').addEventListener('click', () => {
  const record = byId('record').value;
  const decision = byId('decision').value;
  const result = byId('result');
  const responses = {
    normal: 'Proceed on the standard path. Record the case, rule version and evidence for the outcome.',
    exception: current.response + '. Record the decision owner and how the outcome will be verified.',
    missing: 'Request the missing record from its owner. Keep the case pending and record a follow-up date.'
  };
  if (!decision) {
    result.textContent = 'Choose a decision before running the simulation.';
    return;
  }
  result.textContent = (record === decision ? 'Matches the reference decision. ' : 'Recheck the record before acting. ') + responses[record];
});

byId('submission').addEventListener('input', () => { byId('share').hidden = true; });
byId('submission').addEventListener('submit', event => {
  event.preventDefault();
  const artifact = byId('artifact');
  artifact.setCustomValidity('');
  if (!/^https?:\/\//i.test(artifact.value.trim())) {
    artifact.setCustomValidity('Enter an HTTP or HTTPS build link.');
    artifact.reportValidity();
    return;
  }
  const title = '[Practice Build] ' + current.id + ' · ' + current.title;
  const caseUrl = location.origin + location.pathname + '#case-' + current.id;
  const body = [
    '## Scenario', caseUrl,
    '## Build and evidence', artifact.value.trim(),
    '## Architecture and decision rationale', byId('reason').value.trim(),
    '## Simulation results', byId('tests').value.trim(),
    '## Live review', 'Session and date:', 'Feedback and revision:'
  ].join('\n\n');
  const draft = new URL('https://github.com/nbnayak88/autonomous-btm/issues/new');
  draft.search = new URLSearchParams({title, body}).toString();
  byId('draft').href = draft.href;
  byId('share').hidden = false;
  const file = URL.createObjectURL(new Blob(['# ' + title + '\n\n' + body + '\n'], {type:'text/markdown'}));
  const download = document.createElement('a');
  download.href = file;
  download.download = current.id + '-practice-build.md';
  download.click();
  setTimeout(() => URL.revokeObjectURL(file), 1000);
});
byId('artifact').addEventListener('input', event => event.target.setCustomValidity(''));

selectCase(current);
restoreCase();
