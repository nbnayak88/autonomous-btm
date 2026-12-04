const presenterCases = {
 "AU-01": {
  test:"BRL-01", stakes:"a payment can leave before receipt has been evidenced",
  sources:"Join purchase orders, goods receipts, invoices and payments with stable document keys. Include change history for controls on bank details and approvals.",
  watch:"requisition, order approval, goods receipt, invoice and payment",
  exception:"payment without a matching goods receipt",
  rule:"Look for a posted payment with no matching goods receipt in the joined record.",
  evidence:"Check the PO item, receipt or reversal, invoice, and payment document. Ask whether receipt was late, missing, reversed, or joined to the wrong line.",
  owner:"the procure-to-pay owner and Accounts Payable",
  action:"Require a valid receipt or approved exception before releasing an in-scope payment."
 },
 "AU-02": {
  test:"AT-FI-1", stakes:"a journal can reach the ledger without independent approval",
  sources:"Join the general ledger and journal header to review and posting change logs. Bring in the close calendar where the rule depends on a deadline.",
  watch:"journal creation, approval, posting, reconciliation and close",
  exception:"a journal posted by its own approver",
  rule:"Compare the normalized poster and approver identities for the same journal.",
  evidence:"Check the journal header, approval history and timestamp. Confirm how service users, substitutions and delegated approvals were mapped.",
  owner:"the Record-to-Report control owner",
  action:"Require an independent reviewer before posting in-scope manual journals."
 },
 "AU-03": {
  test:"AT-OC-1", stakes:"goods can ship while a customer is still on credit hold",
  sources:"Correlate sales order, credit hold and release, delivery, billing and receivables records at the relevant order or item grain.",
  watch:"order, credit check, delivery, billing and cash receipt",
  exception:"delivery during a credit hold",
  rule:"Check whether goods issue occurred after a credit hold started and before a recorded release.",
  evidence:"Compare the hold and release history with the goods-issue timestamp. Validate partial delivery, authorized overrides, and the time zone before deciding.",
  owner:"the Order-to-Cash owner and Credit Management",
  action:"Require a recorded credit release or a documented approval before goods issue."
 },
 "AU-04": {
  test:"AT-HR-1", stakes:"a delayed termination sync can leave a former employee eligible for regular payroll",
  sources:"Join approved Employee Central exits to replication status, Employee Central Payroll results and Finance posting or payment status. Match the employment and run keys and check feed freshness.",
  watch:"requisition, approval, hire, payroll and exit",
  exception:"a payroll result after exit",
  rule:"Use the demo’s pay-after-exit path as a screening signal. Check earnings coverage and authorization before treating a result as a discrepancy.",
  evidence:"Compare effective exit, replication acknowledgement, current ECP result and bank-file status. Distinguish regular pay for post-exit service from approved final or retroactive pay.",
  owner:"Payroll Control, with Integration and Finance",
  action:"Validate replication at the payroll cutoff and route unresolved regular-pay exceptions to an authorized reviewer before bank release."
 },
 "AU-05": {
  test:"AT-SC-1", stakes:"a stock adjustment can write off inventory without independent review",
  sources:"Join demand, order, receipt, production, inventory movement and delivery events. Include approval evidence for stock adjustments.",
  watch:"planning, order, receipt, production, goods movement and delivery",
  exception:"a stock adjustment with no second approval",
  rule:"Check in-scope adjustments above the control threshold for a recorded second approver.",
  evidence:"Validate the material document, reason code, approval and count sheet. Confirm stock movement type, reversals and whether the amount meets policy.",
  owner:"Inventory Control and the plant process owner",
  action:"Require a second approval for in-scope adjustments and reconcile exceptions by plant."
 },
 "AU-06": {
  test:"AT-ES-1", stakes:"an emissions or safety metric can change after it was signed off",
  sources:"Link the reported metric to meter, supplier or declaration evidence, validation and approval history. Keep the reporting period and version explicit.",
  watch:"capture, validation, approval, aggregation and reporting",
  exception:"a metric edited after approval",
  rule:"Compare the approval timestamp with the later edit on the same metric. Check whether the revised value was reapproved.",
  evidence:"Trace the prior and revised versions to source evidence and approval history. Check whether a formal restatement was authorized.",
  owner:"the sustainability reporting owner and data steward",
  action:"Require review of changed metrics before they flow into the published report."
 },
 "AU-07": {
  test:"AT-CX-1", stakes:"a good monthly average can hide complaints that miss their service target",
  sources:"Join service desk or CRM case events, customer contact and refund approvals. Carry each case’s priority, SLA policy and channel.",
  watch:"receipt, triage, resolution, customer contact and close",
  exception:"a complaint past its service target",
  rule:"Compare complaint elapsed time with the applicable SLA. In operational use, apply the agreed business-hours and pause rules.",
  evidence:"Confirm intake and resolution times, approved pauses, priority changes and reopening history before calling a breach.",
  owner:"the Customer Service process owner",
  action:"Escalate approaching SLA breaches to the queue owner with time left and a clear next action."
 },
 "AU-08": {
  test:"AT-IT-1", stakes:"a change can reach production before approval",
  sources:"Connect IT service-management tickets to test, deployment and approval timestamps. Join identity and leaver evidence for separate access controls.",
  watch:"request, approval, test, release, access review and close",
  exception:"a deployment before a recorded approval",
  rule:"Compare the deployment timestamp with the linked approval time. Review emergency changes against the approved emergency process.",
  evidence:"Match the change ticket and deployment identifier. Confirm environment, approval timestamp, and any valid emergency authorization.",
  owner:"Change Management and the service owner",
  action:"Gate production deployment on recorded approval and route emergency exceptions for post-implementation review."
 },
 "AU-09": {
  test:"AT-MD-1", stakes:"a supplier payment can follow a sensitive bank-detail change before review",
  sources:"Link vendor change history, approval logs and first payment. Include effective dates and stable partner identifiers, with bank details masked for presentation.",
  watch:"request, review, approval, update and first use",
  exception:"a payment soon after a vendor bank change",
  rule:"Find a payment within the configured window after a vendor bank change. A timing match is a review trigger.",
  evidence:"Check the change log, independent verification and payment batch. Confirm the effective date and whether the payment used the changed details.",
  owner:"the master-data steward and Accounts Payable",
  action:"Add independent verification before a sensitive bank change can be used in payment."
 }
};

function presenterScript(domain, step, C, selection) {
 const p=presenterCases[domain], story=STORIES[domain];
 const focus=C.T[p.test];
 const selected=C.T[selection] || focus;
 const selectedId=C.T[selection] ? selection : p.test;
 const total=fmt(C.N);
 const hits=fmt(new Set(Object.values(C.T).flatMap(t=>t.hits)).size);
 const evidence=selectedId===p.test ? p.evidence : `For this control, verify the recorded sequence against source evidence and check whether a policy exception or missing event explains the result. To demonstrate ${p.exception}, switch to ${p.test}.`;
 const scripts={
  story:[
   "Show the old audit approach and the wake-up call. Then point to First full run.",
   `Welcome to OmniVerse Energy, our fictional company. Today's question is what happens when ${p.stakes}. ${story.old}`,
   `${story.wake} In this demo we test the full synthetic log of ${total} ${C.unit}. ${hits} triggered at least one control. Let's see what data makes that possible.`
  ],
  landscape:[
   `Open the ${C.name} card and point to its data sources and test list. Use the Process selector to switch the active audit case.`,
   `For ${C.name}, start with the case identifier and its event timestamps. ${p.sources}`,
   `The card shows ${Object.keys(C.T).length} controls in this demo. Before relying on any result, check case coverage, join quality and data freshness. Now let's replay those cases.`
  ],
  sim:[
   `Use the animated replay to point out ${p.watch}. Select Replay all ${total} now to show final totals, or Reset to run again.`,
   `Watch each token move through the synthetic event log. Green follows the ordinary flow. Pink marks an exception step or a case flagged near the end. A visit is counted every time a token passes an activity.`,
   `Focus on ${p.exception}. The replay runs each case once and ends with ${total} completed. Across all controls, ${hits} unique cases are flagged. Let's turn that replay into an event map.`
  ],
  discover:[
   "Point to the main route, then to a visible detour or return arc. Compare an activity count with a transition count.",
   `The map is derived from recorded events. For this audit, follow ${p.watch}. Thick lines show transitions seen more often. Amber highlights activities exclusive to exception paths, and pink arcs return to an earlier step.`,
   `The map hides low-volume edges to stay readable. To see whether cases took different complete paths, let's open Variants.`
  ],
  variants:[
   "Read down the Path and Target model columns. Compare the standard path with a deviating path and its duration.",
   `Each row is a distinct sequence that cases took. Compare the approved route with an alternative route and read its volume and average duration. In ${C.name}, our question is whether the path helps explain ${p.exception}.`,
   `A frequent path can still deviate from the approved design. Next, we'll look at how the log compares with that design.`
  ],
  conf:[
   "Point to conforming and non-conforming totals, then to the deviating paths and the control tests below.",
   `Here we compare observed execution with the target model. Read the conforming and non-conforming totals as path-level results. A control can still flag a case that followed the approved sequence, for example when the same person played two roles or a threshold was breached.`,
   `Keep ${p.exception} in mind as we move from whole paths to individual control rules.`
  ],
  tests:[
   `Select ${p.test} for the featured control, then point to the count and one masked example record.`,
   `Every rule runs against the full log. The selected test is ${selected.name}. It flags ${fmt(selected.hits.length)} of ${total} ${C.unit}. A case can trigger several rules, so adding test counts can double-count it.`,
   selectedId===p.test ? `${p.rule} Let's investigate what the flagged records have in common.` : `The featured control is ${focus.name}. ${p.rule} Select it before moving to Investigate.`
  ],
  invest:[
   `Confirm the test in the dropdown. Compare a group's share of deviations with its share of the whole log, then use a scripted question if useful.`,
   `For ${selected.name}, look for a group that has a larger share of deviations than its share of cases. The displayed lift measures concentration and helps us decide where to look first. Validate the case evidence before assigning a cause.`,
   `${evidence} Once we have a supported finding, we can route it to an owner.`
  ],
  act:[
   `Select ${p.test}, raise a sample task, enter a reason and choose a disposition. Close only after explaining the evidence you would require.`,
   `I'll raise a demonstration task for ${focus.name}. In operations, the accountable team would be ${p.owner}. The owner reviews the linked evidence and records whether the finding is confirmed, an approved exception, or remediated.`,
   `Here's the evidence I'd check before closure. ${p.evidence} This task is a browser simulation. In a real workflow the decision and supporting evidence need to be retained.`
  ],
  rec:[
   "Find the featured rule in the recommendation table. Explain the displayed affected count and the assumed effort.",
   `Choose one control improvement and name who owns it. For this case, my proposed action is simple. ${p.action}`,
   `The table shows how many historical synthetic deviations each recommendation addresses. Use that count to prioritize a test, then agree on an owner, a success measure and the evidence for the next cycle.`
  ],
  payroll:[
   "Compare As-is and To-be with the scenario selector. Use Next step to pause on the replication handoff, then replay the Assurance scenario.",
   "Follow the termination from Employee Central through the replication queue to Employee Central Payroll. On the delayed route, payroll still reads the active state. Finance can post the result and release the bank file before annual reconciliation finds the leak.",
   "Now switch to the synchronized route. The termination reaches payroll and regular pay is blocked in the model. In the assurance route, Signavio brings the events together and flags the discrepancy before release. Payroll and Finance still own the hold or release decision."
  ],
  build:[
   "Select Start Tour. Use the chapter selector to jump to a configuration step.",
   "I'm taking the role of a Signavio implementation consultant. We'll configure a review control for regular earnings after an employee's exit. We'll connect the data, build the case and event log, and test the SIGNAL query and alert workflow.",
   "Watch for four outcomes in user acceptance testing: review required, approved exception, data gap and clear. The goal is a control the operations team can run and explain."
  ],
  ops:[
   "Select Start Tour. Use the decision checks to ask the audience what they would do.",
   "I'm taking the payroll control analyst's shift. An employee's regular payroll result needs review before the bank file goes out. We'll verify feed freshness first, then compare exit, replication, payroll and Finance evidence.",
   "When we know the release status, we can decide whether to request a hold or start authorized recovery. The run ends when the reconciliation and decision evidence are recorded."
  ]
 };
 return scripts[step];
}

function mountPresenter(host) {
 host.innerHTML=`
  <button id="present-toggle" type="button" aria-expanded="false" aria-controls="present-panel">Bodha · Audit AI Explainer</button>
  <section id="present-panel" aria-labelledby="present-heading" hidden>
   <div class="present-top"><h2 id="present-heading" tabindex="-1">Bodha · Audit AI Explainer</h2><button id="present-close" type="button">Close</button></div>
   <p id="present-context"></p>
   <div class="present-actions present-modes" aria-label="Bodha views">
    <button type="button" id="present-script-tab" aria-pressed="true">Demo Script</button>
    <button type="button" id="present-terms-tab" aria-pressed="false">Ask a Term</button>
   </div>
   <div id="present-script">
   <p id="present-cue"></p>
   <div id="present-copy" tabindex="0" role="region" aria-label="Read-aloud script"></div>
   <div class="present-actions">
    <button id="present-play" type="button">Auto-scroll</button>
    <button id="present-rewind" type="button">Back to top</button>
    <label>Speed <select id="present-speed"><option value="13">Slow</option><option value="23" selected>Normal</option><option value="36">Fast</option></select></label>
   </div>
   </div>
   <div id="present-terms" hidden>
    <p class="present-hint">Search built-in Process Intelligence explanations and control terms for the selected process.</p>
    <form id="present-search">
     <label for="present-query">Term or question</label>
     <input type="search" id="present-query" placeholder="What is conformance? Give an example.">
     <button type="submit">Explain</button>
    </form>
    <label for="present-topic">Topic</label>
    <select id="present-topic"><option value="">All topics</option></select>
    <div class="present-actions present-quick" aria-label="Sample questions">
     <button type="button" data-bodha-question="What is conformance? Give an example.">Conformance</button>
     <button type="button" data-bodha-question="Explain event log with an example.">Event log</button>
     <button type="button" data-bodha-question="What is a variant? Give an example.">Variant</button>
     <button type="button" id="present-browse">Browse all terms</button>
    </div>
    <p id="present-results-status" role="status"></p>
    <div id="present-results" role="region" aria-label="Terminology answers" tabindex="0"></div>
   </div>
  </section>`;
 const pick=id=>host.querySelector("#present-"+id);
 const toggle=pick("toggle"), panel=pick("panel"), copy=pick("copy"), play=pick("play");
 let frame=null,last=0,offset=0,current="";
 let domain,terms=[];
 const input=pick("query"),topic=pick("topic"),results=pick("results");

 function updateAnswers(openFirst=false){
  const matches=findBodhaTerms(terms,input.value,topic.value);
  const status=pick("results-status");
  status.textContent=matches.length
   ?matches.length+(matches.length===1?" term":" terms")
   :"No built-in answer found. Try a shorter term, clear the topic filter, or browse all terms.";
  results.replaceChildren(...matches.map((term,index)=>{
   const detail=document.createElement("details");
   detail.open=openFirst&&index===0;
   const heading=document.createElement("summary");
   heading.textContent=term.title;
   const answer=document.createElement("p");
   answer.textContent=term.answer;
   const example=document.createElement("p");
   example.textContent="In this process · "+term.example;
   detail.append(heading,answer,example);
   if(term.source){
    const [label,url]=bodhaSources[term.source];
    const link=document.createElement("a");
    link.textContent=label;
    link.href=url;
    link.target="_blank";
    link.rel="noopener";
    detail.append(link);
   }
   return detail;
  }));
  results.scrollTop=0;
 }

 pick("terms").addEventListener("click",event=>{
  const button=event.target.closest("[data-bodha-question],#present-browse");
  if(!button)return;
  topic.value="";
  input.value=button.dataset.bodhaQuestion || "";
  updateAnswers(Boolean(input.value));
 });
 function showMode(ask){
  pause();
  pick("script").hidden=ask;
  pick("terms").hidden=!ask;
  pick("script-tab").setAttribute("aria-pressed",String(!ask));
  pick("terms-tab").setAttribute("aria-pressed",String(ask));
  if(ask)input.focus();
 }
 pick("script-tab").addEventListener("click",()=>showMode(false));
 pick("terms-tab").addEventListener("click",()=>showMode(true));
 pick("search").addEventListener("submit",event=>{event.preventDefault();updateAnswers(true)});
 input.addEventListener("input",()=>updateAnswers(Boolean(input.value.trim())));
 topic.addEventListener("change",()=>updateAnswers(Boolean(input.value.trim())));
 function pause(){
  if(frame!==null)cancelAnimationFrame(frame);
  frame=null;
  play.textContent="Auto-scroll";
 }
 function tick(now){
  const bottom=copy.scrollHeight-copy.clientHeight;
  offset+=Math.min(50,now-last)*Number(pick("speed").value)/1000;
  copy.scrollTop=offset;
  last=now;
  if(offset>=bottom){pause();return}
  frame=requestAnimationFrame(tick);
 }
 function close(){
  pause();
  panel.hidden=true;
  toggle.setAttribute("aria-expanded","false");
  toggle.focus();
 }
 toggle.addEventListener("click",()=>{
  if(!panel.hidden){close();return}
  panel.hidden=false;
  toggle.setAttribute("aria-expanded","true");
  pick("heading").focus();
 });
 pick("close").addEventListener("click",close);
 panel.addEventListener("keydown",event=>{if(event.key==="Escape"){event.preventDefault();close()}});
 play.addEventListener("click",()=>{
  if(frame!==null){pause();return}
  if(copy.scrollTop>=copy.scrollHeight-copy.clientHeight-1)copy.scrollTop=0;
  offset=copy.scrollTop;
  last=performance.now();
  play.textContent="Pause scroll";
  frame=requestAnimationFrame(tick);
 });
 pick("rewind").addEventListener("click",()=>{pause();copy.scrollTop=0});
 return {
  setProcess(id,C){
   if(domain===id)return;
   domain=id;
   terms=bodhaTerms(id,C);
   const selected=topic.value;
   topic.replaceChildren(new Option("All topics",""),
    ...[...new Set(terms.map(term=>term.group))].map(group=>new Option(group,group)));
   if([...topic.options].some(option=>option.value===selected))topic.value=selected;
   updateAnswers(Boolean(input.value.trim()));
  },
  show(title,lines){
   const key=JSON.stringify([title,lines]);
   if(current===key)return;
   current=key;
   pause();
   pick("context").textContent=title;
   pick("cue").textContent="On screen · "+lines[0];
   copy.replaceChildren(...lines.slice(1).map(line=>{
    const p=document.createElement("p");
    p.textContent=line;
    return p;
   }));
   copy.scrollTop=0;
  }
 };
}
