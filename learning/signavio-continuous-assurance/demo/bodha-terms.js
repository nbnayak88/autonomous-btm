const bodhaSources = {
 analysis:["SAP Help · Custom Process Analysis","https://help.sap.com/docs/signavio-process-intelligence/user-guide/custom-process-analysis"],
 data:["SAP Help · Data extraction","https://help.sap.com/docs/signavio-process-intelligence/user-guide/extracting-data-from-source-systems"],
 model:["SAP Help · Case-based pipelines","https://help.sap.com/docs/signavio-process-intelligence/onboarding-and-data-integration-guide/data-configuration-in-case-based-pipelines"],
 object:["SAP Help · Case scope output","https://help.sap.com/docs/signavio-process-intelligence/onboarding-and-data-integration-guide/case-scope-run-outcome"],
 signal:["SAP Help · SIGNAL","https://help.sap.com/docs/signavio-process-intelligence/signal-guide/intro"],
 match:["SAP Help · Matching expressions","https://help.sap.com/docs/signavio-process-intelligence/signal-guide/matching-expressions"],
 workflow:["SAP Help · Analysis Workflows","https://help.sap.com/docs/signavio-process-intelligence/user-guide/5747c5f96dab10148cfcc70dfc2ca89e.html"],
 access:["SAP Help · Analysis configuration settings","https://help.sap.com/docs/signavio-process-intelligence/user-guide/process-settings"]
};
const bodhaProcessNames = {
 "AU-01":"P2P / Purchase-to-Pay",
 "AU-02":"R2R / Record-to-Report",
 "AU-03":"O2C / Order-to-Cash",
 "AU-04":"H2R / Hire-to-Retire",
 "AU-05":"P2D / Plan-to-Deliver",
 "AU-06":"ESG / Environmental, Social and Governance",
 "AU-07":"CX / Customer Experience",
 "AU-08":"ITSM / IT Service Management",
 "AU-09":"MDM / Master Data Management"
};
const bodhaCases = {
 "AU-01":["purchase order item PO-402/10","Goods Receipt Posted","vendor or purchasing organization","PO → receipt → invoice → payment","vendor V-204","purchase order, receipt, invoice and payment","Three-way match|Compare PO, goods receipt and invoice before an in-scope payment.|Check that quantities and amounts reconcile for PO-402/10.;Split orders|Multiple related orders that may bypass an approval threshold.|Review orders for the same vendor and requirement together."],
 "AU-02":["journal JE-204","Journal Posted","company code or account","create → approve → post → reconcile","company code C3","journal, approval history and close calendar","Period close|The cutoff and activities for finalizing a reporting period.|Compare the journal posting date and actual entry time.;Reversal|An offsetting posting that corrects or cancels an original journal.|Verify the original and reversal document references."],
 "AU-03":["sales order item SO-312/20","Goods Issued","sales organization or customer segment","order → credit check → delivery → billing → cash","key account segment","sales order, credit hold, delivery and invoice","Credit hold|A restriction on fulfillment pending credit review or authorized release.|Compare hold, release and goods-issue timestamps.;Cash application|Matching incoming customer receipts to receivables.|Track the time from receipt to invoice clearing."],
 "AU-04":["employment EMP-X104 in payroll run REG-2026-12A","Payroll Calculated","payroll area or employment type","approve exit → replicate termination → calculate payroll → review result","payroll area IN-P1","Employee Central, replication monitor, Employee Central Payroll and Finance","EC|SAP SuccessFactors Employee Central holds the approved employment action and effective end date in this case.|Compare the approved exit with the timestamp and result of replication.;ECP|SAP SuccessFactors Employee Central Payroll calculates employee results from payroll-relevant master data.|Check whether the current result contains regular pay for service after exit.;P2P replication|Point-to-point replication transfers payroll-relevant employee changes to payroll in the illustrated setup.|Check the termination message ID and acknowledgement. Here P2P means point-to-point, whereas Procurement uses it for purchase-to-pay.;Effective end date|The employment date boundary used to evaluate post-exit earnings coverage.|A payroll run after 30 November is a candidate for review. Check the earning service dates and final-pay approval.;Retroactive pay / final settlement|Pay calculated after exit that may be authorized for earlier service or final entitlements.|Record authorized payments as approved exceptions when evidence supports that outcome.;Bank-file release|The payment handoff that determines whether a hold or an authorized recovery path is appropriate.|Pending file: request review with the authorized owner. Released file: follow Finance recovery."],
 "AU-05":["supply order SUP-321","Inventory Adjusted","plant or material group","plan → order → receive → move → deliver","plant P2","material document, stock count, approval and delivery","Goods movement|A recorded receipt, issue, transfer or adjustment of stock.|Trace a manual adjustment to its movement document and approval.;Reschedule|A change to the planned date of an order or operation.|Count repeated planned-date changes for SUP-321."],
 "AU-06":["metric EM-102 for its reporting period","Metric Approved","site or metric category","capture → validate → approve → aggregate → report","site S4","source measurement, metric version and reporting approval","Data lineage|Traceability from a reported figure to its inputs and transformations.|Link reported emissions to the measurement and the approved calculation.;Restatement|A documented revision to a previously approved or reported figure.|Check why a figure changed and who approved the revision."],
 "AU-07":["complaint CX-340","Customer Contacted","queue or channel","receive → triage → resolve → contact → close","digital service queue","complaint timeline, contact record and approval","SLA / service-level agreement|An agreed service target, such as time to resolve a complaint.|Compare elapsed business time with the applicable policy for CX-340.;Reopening|Returning a resolved or closed case to active handling.|Count repeat reopenings and review whether earlier fixes held."],
 "AU-08":["production change CHG-218","Deployed to Production","service or change category","request → approve → test → deploy → close","emergency change category","change ticket, approval, deployment and access log","Emergency change|A change handled under an expedited procedure with its own approvals and review.|Check the approved emergency path and post-implementation review.;Privileged access|Elevated system rights that require controls and periodic review.|Compare active access with leaver dates and approval evidence."],
 "AU-09":["vendor master change MD-279","Bank Details Updated","master-data object type or company code","request → review → approve → update → first use","vendor master records","master change log, approval and first transaction","Golden record|The governed master record selected as the authoritative representation.|Review suspected duplicates before merging or retaining vendor records.;Sensitive change|A master-data change with heightened review requirements.|Verify independent approval of changed bank details before first payment."]
};
// Shared definitions use a case-specific example from the selected audit process.
const bodhaShared = [
 ["Case","Process model","case id|case grain","A single process instance at the scope chosen for analysis. The case ID links its events.","Follow {case} through its recorded activities.","model"],
 ["Case ID","Process model","identifier|case key","The stable key used to group event rows into a process case.","Use the agreed key for {case}, including all components needed for uniqueness.","model"],
 ["Event","Process model","event row|event instance","A recorded occurrence of an activity, linked to its case and time.","“{event}” is an event when it has a case link and timestamp.","model"],
 ["Activity","Process model","task|step|event name","The business-action label shared by comparable events.","Name a recorded step consistently, for example “{event}.”","model"],
 ["Timestamp","Process model","event time|utc","The recorded time of an event. Define which business time and zone it represents.","Order events for {case} by their approved source timestamps.","model"],
 ["Event log","Process model","log|process data","The ordered event data used to reconstruct cases, including case keys, activity names, timestamps and optional attributes.","Combine {sources} to build the timeline.","model"],
 ["Case attribute","Process model","dimension|case-level","Information that describes a whole case.","Use {dimension} to group the cases on the dashboard.","model"],
 ["Event attribute","Process model","event-level","Information recorded for a single event, such as its source or actor.","Attach the source document reference to “{event}.”","model"],
 ["Custom attribute","Process model","calculated attribute|event count|duration attribute","A derived attribute added for analysis without rewriting the original event log.","Derive a count of validation or exception events for {case}.","access"],
 ["Business object","Process model","case based object","A business entity used to organize data and transformations for analysis.","Begin with the object that defines {case}.","model"],
 ["Case-based pipeline","Data integration","case centric","A pipeline that transforms source records into a case-based event log.","Create the case-level sequence {path}.","model"],
 ["Object-based pipeline","Data integration","object centric|ocpm","A pipeline that models events and several related business objects so multiple process perspectives can be derived.","Preserve links across {sources} before selecting the analysis viewpoint.","object"],
 ["Process semantic view","Data integration","semantic view|case scope|leading object","A view over object-based process data that selects objects and relationships to produce an analysis perspective and case scope.","Choose the object and scope that represent {case}.","object"],
 ["Connection","Data integration","connector|credentials|extractor","The configuration that defines where a pipeline reads source data and how it connects.","Use an approved source or staging connection for {sources}.","data"],
 ["Data pipeline","Data integration","etl|extract transform load","The configuration and jobs that extract, transform and load process data.","Reconcile {sources} before publishing the case log.","model"],
 ["Extraction","Data integration","extract|source dataset","Reading the necessary source data into the analysis pipeline.","Extract the required keys, timestamps and evidence links from {sources}.","data"],
 ["Initial load","Data integration","full load|backfill","The first extraction of the agreed baseline or historical period.","Load enough history to reconstruct {case} and the events before it.","data"],
 ["Delta load","Data integration","incremental load|watermark|pagination","A recurring extraction of changed or new data since a defined source checkpoint.","Capture late updates for {case} and reconcile the resulting event versions.","data"],
 ["Data view","Data integration","staging|transformation|sql","A reusable data preparation view that can standardize or combine source records.","Use an intermediate view to align keys from {sources}.","model"],
 ["Event collector","Data integration","collector|transformation rules","A case-based pipeline component with rules that transform source rows into events.","Emit “{event}” with the case key and an approved timestamp.","model"],
 ["Data gap","Data integration","freshness|missing source|late feed","A missing, stale or unlinked source that limits what the control can conclude.","Investigate incomplete inputs from {sources} before accepting a zero exception count.","data"],
 ["Process discovery","Analysis","process mining|process map|directly follows|dfg","Reconstructing observed paths from event data. A directly-follows graph links an activity to the activity immediately after it.","Inspect the observed route around “{event}” and check rare branches on the variant list.","analysis"],
 ["Variant","Analysis","variants|execution path|sequence","A distinct ordered sequence of activities taken by a group of cases.","Use {path} as an illustrative sequence, then compare the variants shown on screen.","analysis"],
 ["Cycle time","Analysis","throughput time|duration|lead time","Elapsed time between two defined boundaries of a case or path.","Measure the agreed start-to-finish time for {case}.","analysis"],
 ["Bottleneck","Analysis","wait time|delay","A step or handoff where waiting or limited capacity slows the flow.","Compare elapsed time before and after “{event}” across case groups.","analysis"],
 ["Rework","Analysis","loop|return arc|repeat activity","A repeated or revisited activity in the same case.","Look for repeat occurrences in {case} before interpreting visits as unique cases.","analysis"],
 ["Conformance","Controls","target model|process conformance","How observed behavior aligns with the expected model or specified conditions.","Compare observed paths with the approved route around “{event}.”","analysis"],
 ["Deviation","Controls","exception path|nonconforming","An observed mismatch with an approved path or a rule. Its significance depends on evidence and context.","Review whether {exception} represents a finding, an approved exception or incomplete data.","analysis"],
 ["Control test","Controls","audit rule|rule library|flag|exception rate","A rule applied to an eligible population to flag cases that need review.","The featured rule checks for {exception}. Deduplicate case IDs when reporting cases flagged by any rule.","analysis"],
 ["Segregation of duties","Controls","sod|four eyes|maker checker","Assigning incompatible actions to separate authorized people or roles.","Check the recorded preparer and approver for {case} where independent approval is required.","analysis"],
 ["Root cause analysis","Analysis","rca|driver|correlation|lift","Investigating why a pattern occurs using supporting evidence. Lift here is a group’s deviation share divided by its population share.","Compare {segment} with its share of all cases, then check source evidence before assigning a cause.","analysis"],
 ["Customizable dashboard","Analysis","dashboard|process analysis|investigation","A configurable analysis screen that combines measures, views and filters for a process.","Build a control view for {exception}, including the count and case drill-down.","analysis"],
 ["Widget","Analysis","chart|histogram|box plot|scatter plot|table","A dashboard component that displays a value, chart, table or process view.","Use a case table for {exception} and a duration chart to compare groups.","analysis"],
 ["KPI","Analysis","metric|measure|threshold|benchmark","A performance measure defined by its population, calculation and reporting window.","Compare time around “{event}” to a defined internal target, using a like-for-like basis.","analysis"],
 ["Filter and drill-down","Analysis","filter|drill down|segment","Narrow analysis to a subgroup, then inspect the individual cases and events behind the result.","Filter by {dimension}, then inspect the evidence for {case}.","analysis"],
 ["Insight","Analysis","insight capture|live insights","A recorded finding for sharing or follow-up. Live Insights can surface supported widget information in process models.","Capture evidence for {exception} and link the improvement decision.","analysis"],
 ["SIGNAL","Query and workflow","sap signavio analytics language|this_process|select","The Process Intelligence query language used for process-aware analysis and metrics.","Query cases that meet the configured condition for {exception}.","signal"],
 ["COUNT / SUM / AVG / MIN","Query and workflow","aggregate|count|sum|avg|min","Aggregate functions for counting non-null values, totaling numeric values, calculating averages or finding a minimum. Use the correct grain and denominator.","Count cases and summarize numeric measures at the agreed grain for {case}.","signal"],
 ["MATCHES","Query and workflow","sequence query|pattern","A SIGNAL expression for recognizing ordered event-level patterns within a case.","Look for the ordered sequence around “{event}.”","match"],
 ["FLATTEN","Query and workflow","nested events|event rows","A SIGNAL operation that expands nested data into rows for row-level analysis. MATCHES requires case event sequences.","Use a row-level view to inspect event records for {case}.","match"],
 ["Analysis configuration","Query and workflow","custom process analysis|settings","The configuration that connects process data to analysis features, settings and access.","Set up a scoped analysis configuration for {case}.","access"],
 ["Analysis workflow","Query and workflow","workflow|alert|action|notification|event mesh|cloud integration","A configured query and one or more actions that respond to the result. Destinations depend on the tenant and integration setup.","Route {exception} to its owner with a case reference and evidence link.","workflow"],
 ["Roles and access","Governance","viewer|editor|manager|rbac|idp|oauth","Permissions and authentication that govern who can view, change or manage data and analysis.","Grant review access for {case} only to approved roles and restrict source credentials.","access"],
 ["Pseudonymization","Governance","masked identifier|personal data|privacy","Replacing identifying values with stable substitutes while protecting any re-identification information.","Present a masked case reference for {case} and restrict underlying evidence.","data"],
 ["BPMN","Process model","business process model and notation|swimlane|gateway|pool","A notation for modeling a process, including activities, events, decisions and participant handoffs.","Compare the modeled handoffs for {path} with the observed event order.","analysis"]
];

function bodhaTerms(domain,C) {
 const [record,event,dimension,path,segment,sources,extras]=bodhaCases[domain];
 const example={case:record,event,dimension,path,segment,sources,exception:presenterCases[domain].exception};
 const shared=bodhaShared.map(([title,group,aliases,answer,sample,source])=>({
  title,group,aliases,answer,example:sample.replace(/\{(\w+)\}/g,(_,key)=>example[key]),source
 }));
 const conformance=shared.find(term=>term.title==="Conformance");
 const approved=C.variants.find(variant=>variant.seq===C.standard && variant.conf)
  || C.variants.find(variant=>variant.conf);
 const deviation=C.variants.find(variant=>!variant.conf);
 if(approved && deviation){
  conformance.example="Approved path: "+pathText(C,approved.seq)+". A deviating path in this demo: "
   +pathText(C,deviation.seq)+". The second path is marked non-conforming against the target model.";
 }
 const local=extras.split(";").map(row=>{
  const [title,answer,example]=row.split("|");
  return {title,group:"Process terms",aliases:"",answer,example};
 });
 const controls=Object.entries(C.T).map(([id,control])=>{
  const detail=TESTS.find(row=>row[0]===id);
  const featured=id===presenterCases[domain].test;
  return {title:id+" · "+control.name,group:"Demo control tests",aliases:id,
   answer:featured?presenterCases[domain].rule:detail?.[3] || "The demo flags cases matching this control condition: "+control.name+".",
   example:fmt(control.hits.length)+" of "+fmt(C.N)+" "+C.unit+" flagged in the synthetic log."};
 });
 const overview={title:bodhaProcessNames[domain],group:"Process terms",aliases:C.name,
  answer:"This audit covers "+C.row[2].toLowerCase()+". Its control question is: "+C.row[3],example:"Follow "+path+". Review the source evidence from "+sources+"."};
 return [overview,...local,...shared,...controls];
}

const bodhaQuestionWords=new Set(
 "what which is are a an the does do did means mean in on of for from with without how explain me tell about my works work please define give show provide include describe example examples e g eg sample scenario scenarios practical real simple briefly pls thanks can could you would some one this that it apply applicable using between compare versus vs difference differs and or then".split(" ")
);

function findBodhaTerms(terms,query,group) {
 const normalize=s=>s.toLowerCase().normalize("NFKD").replace(/[’']/g,"").replace(/[^a-z0-9]+/g," ").trim();
 const words=s=>normalize(s).split(" ").filter(w=>w&&!bodhaQuestionWords.has(w)&&w!=="whats");
 const phrase=words(query).join(" ");
 const lookup=words(query);
 return terms.filter(term=>!group || term.group===group).map(term=>{
  if(!normalize(query))return {term,score:1};
  if(!lookup.length)return {term,score:0};
  const title=words(term.title),aliases=words(term.aliases);
  const names=[title.join(" "),...term.aliases.split("|").map(alias=>words(alias).join(" "))].filter(Boolean);
  const includesPhrase=(text,part)=>(" "+text+" ").includes(" "+part+" ");
  const exact=names.indexOf(phrase);
  const named=names.filter(name=>includesPhrase(phrase,name)).reduce((max,name)=>Math.max(max,name.split(" ").length),0);
  const searchable=new Set([...title,...aliases,...words(term.answer)]);
  const score=exact===0?120:exact>0?110:named?60+named:lookup.every(w=>searchable.has(w))
   ?lookup.reduce((sum,w)=>sum+(title.includes(w)?4:aliases.includes(w)?3:1),0)
   :0;
  return {term,score};
 }).filter(row=>row.score).sort((a,b)=>b.score-a.score).map(row=>row.term);
}
