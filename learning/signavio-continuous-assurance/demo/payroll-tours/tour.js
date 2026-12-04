function mountPayrollTour(host, mode, onPosition) {
  const tour = payrollTours[mode];
  const steps = tour.chapters.flatMap((chapter, chapterIndex) =>
    chapter.steps.map((step, stepIndex) => ({...step, chapter, chapterIndex, stepIndex})));
  let position = 0;
  const answers = new Map();
  const labels = tour.chapters.map((chapter, i) => `<option value="${i}">${chapter.title}</option>`).join("");
  host.innerHTML = `
    <section class="payroll-tour" aria-labelledby="payroll-tour-title">
      <div class="tour-hero">
        <div class="tour-hero-grid">
          <div><div class="tour-kicker">SAP Signavio · Payroll Discrepancy</div>
            <h2 id="payroll-tour-title">${tour.title}</h2>
            <p>Powered By The ${tour.lab}</p></div>
          <blockquote class="tour-quote">“Every Payroll Exception Needs A Traceable Decision.”</blockquote>
          <div class="tour-brand"><img src="payroll-tours/successlabs-logo.webp" alt="SuccessLabs Academy" width="76" height="76"><br>Architecting experiences for a better world.</div>
        </div>
        <div class="tour-reading" aria-hidden="true"><span></span></div>
      </div>
      <div class="tour-intro"><p><strong>${tour.goal}</strong><br>${tour.role} · AT-HR-1 · Synthetic training case.</p>
        <button type="button" class="primary" data-action="start">Start Tour</button>
        <a href="#hr-payroll-bpmn" data-route="payroll">Payroll BPMN</a>
      </div>
      <div class="tour-content" hidden>
        <div class="tour-toolbar">
          <label>Chapter <select>${labels}</select></label>
          <span class="tour-count" role="status"></span>
        </div>
        <div class="tour-step"></div>
        <div class="tour-actions tour-step-nav">
          <button type="button" data-action="previous">Previous</button>
          <button type="button" class="primary" data-action="next">Next</button>
        </div>
        <div class="tour-finish" hidden>
          <h3 tabindex="-1">Tour Summary</h3>
          <p>${tour.handoff}</p>
          <div class="tour-actions">
            <button type="button" data-action="restart">Restart Tour</button>
            <button type="button" data-action="review">Review Final Step</button>
            <a href="#hr-payroll-${mode === "build" ? "ops" : "build"}" data-route="${mode === "build" ? "ops" : "build"}">${mode === "build" ? "Open Ops/Run Tour" : "Open BUILD Tour"}</a>
          </div>
        </div>
      </div>
    </section>`;
  const root = host.querySelector(".payroll-tour");
  const content = root.querySelector(".tour-content");
  const view = root.querySelector(".tour-step");
  const finished = root.querySelector(".tour-finish");
  const chapters = root.querySelector("select");
  const previous = root.querySelector('[data-action="previous"]');
  const next = root.querySelector('[data-action="next"]');
  const reading = root.querySelector(".tour-reading span");

  function updateReading() {
    if (!root.isConnected) {
      window.removeEventListener("scroll", updateReading);
      window.removeEventListener("resize", updateReading);
      return;
    }
    const total = document.documentElement.scrollHeight - window.innerHeight;
    reading.style.transform = `scaleX(${total > 0 ? Math.max(0, Math.min(1, window.scrollY / total)) : 0})`;
  }

  function draw(focus = true) {
    const step = steps[position];
    const quiz = step.quiz;
    const answer = answers.get(position);
    chapters.value = step.chapterIndex;
    root.querySelector(".tour-count").textContent =
      `Step ${position+1} of ${steps.length} · Chapter step ${step.stepIndex+1} of ${step.chapter.steps.length}`;
    view.innerHTML = `
      <div class="tour-layout">
        <article class="tour-panel">
          <h3 tabindex="-1">${step.title}</h3>
          <p class="tour-system">${step.system}</p>
          <ol>${step.actions.map(action => `<li>${action}</li>`).join("")}</ol>
          <p class="tour-check"><strong>Verify</strong> · ${step.check}</p>
          <div class="tour-links">${(step.refs || []).map(key => {
            const [label,url] = payrollSources[key];
            return `<a href="${url}" target="_blank" rel="noopener">${label}</a>`;
          }).join("")}</div>
        </article>
        <aside class="tour-panel">
          <div class="tour-data-heading"><img src="post-exit-payroll/sap-logo.svg" alt="SAP"><h4>Practice Workspace</h4></div>
          <dl class="tour-data">${step.rows.map(([key,value]) => `<div><dt>${key}</dt><dd>${value}</dd></div>`).join("")}</dl>
          ${step.query ? `<pre><code>${step.query}</code></pre>` : ""}
          ${quiz ? `<fieldset class="tour-quiz"><legend>Decision Check</legend><p>${quiz.prompt}</p>
            ${quiz.choices.map((choice,i) => `<button type="button" data-choice="${i}" aria-pressed="${answer === i}">${choice}</button>`).join("")}
            <p class="tour-feedback" role="status">${answer === undefined ? "" : answer === quiz.answer ? "Correct. "+quiz.reason : "Try again. Review the evidence and the decision above."}</p></fieldset>` : ""}
        </aside>
      </div>`;
    previous.disabled = position === 0;
    next.textContent = position === steps.length - 1 ? "Finish Tour" : "Next";
    finished.hidden = true;
    onPosition?.(step,position+1,steps.length);
    if (focus) view.querySelector("h3").focus({preventScroll:true});
    requestAnimationFrame(updateReading);
  }

  chapters.addEventListener("change", () => {
    position = steps.findIndex(step => step.chapterIndex === Number(chapters.value));
    draw(false);
  });

  root.addEventListener("click", event => {
    const control = event.target.closest("button[data-action],button[data-choice],a[data-route]");
    if (!control) return;
    if (control.dataset.route) {
      event.preventDefault();
      go(control.dataset.route);
      return;
    }
    if (control.dataset.choice !== undefined) {
      const choice = Number(control.dataset.choice);
      const quiz = steps[position].quiz;
      answers.set(position, choice);
      for (const option of view.querySelectorAll("[data-choice]")) option.setAttribute("aria-pressed", option === control);
      view.querySelector(".tour-feedback").textContent = choice === quiz.answer
        ? "Correct. " + quiz.reason
        : "Try again. Review the evidence and the decision above.";
      return;
    }
    switch (control.dataset.action) {
      case "start":
      case "restart":
        position = 0;
        answers.clear();
        content.hidden = false;
        draw();
        content.scrollIntoView({block:"nearest"});
        return;
      case "previous":
        if (position > 0) position--;
        break;
      case "next":
        if (position === steps.length - 1) {
          finished.hidden = false;
          onPosition?.(null,steps.length,steps.length);
          finished.querySelector("h3").focus();
          requestAnimationFrame(updateReading);
          return;
        }
        position++;
        break;
      case "review":
        break;
    }
    draw();
  });
  window.addEventListener("scroll", updateReading, {passive:true});
  window.addEventListener("resize", updateReading);
  return () => {
    window.removeEventListener("scroll", updateReading);
    window.removeEventListener("resize", updateReading);
  };
}
