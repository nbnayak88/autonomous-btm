const payrollSources = {
  sources: ["SAP Help · Extract source data","https://help.sap.com/docs/signavio-process-intelligence/user-guide/extracting-data-from-source-systems"],
  connections: ["SAP Help · Data connections","https://help.sap.com/docs/signavio-process-intelligence/onboarding-and-data-integration-guide/management-of-customizable-data-connections"],
  initial: ["SAP Help · Initial load","https://help.sap.com/docs/signavio-process-intelligence/onboarding-and-data-integration-guide/running-initial-load-extraction"],
  model: ["SAP Help · Case-based pipelines","https://help.sap.com/docs/signavio-process-intelligence/onboarding-and-data-integration-guide/data-configuration-in-case-based-pipelines"],
  collectors: ["SAP Help · Event collectors","https://help.sap.com/docs/signavio-process-intelligence/user-guide/creating-event-collector-and-defining-transformation-rules"],
  config: ["SAP Help · Create an analysis configuration","https://help.sap.com/docs/signavio-process-intelligence/user-guide/create-analysis-configuration"],
  link: ["SAP Help · Link analysis to pipeline","https://help.sap.com/docs/signavio-process-intelligence/onboarding-and-data-integration-guide/linking-analysis-configuration"],
  access: ["SAP Help · Analysis configuration settings","https://help.sap.com/docs/signavio-process-intelligence/user-guide/process-settings"],
  analysis: ["SAP Help · Custom process analysis","https://help.sap.com/docs/signavio-process-intelligence/user-guide/custom-process-analysis"],
  signal: ["SAP Help · SIGNAL syntax","https://help.sap.com/docs/signavio-process-intelligence/signal-guide/syntax"],
  matches: ["SAP Help · SIGNAL matching expressions","https://help.sap.com/docs/signavio-process-intelligence/signal-guide/matching-expressions"],
  workflow: ["SAP Help · Analysis workflows","https://help.sap.com/docs/signavio-process-intelligence/user-guide/5747c5f96dab10148cfcc70dfc2ca89e.html"],
  run: ["SAP Help · Manually run a pipeline","https://help.sap.com/docs/signavio-process-intelligence/user-guide/run-complete-data-pipeline"]
};

const payrollTours = {
  build: {
    title: "BUILD Tour",
    lab: "Implementation Intelligence Lab (IIL)",
    role: "Signavio implementation consultant",
    goal: "Configure And Test A Control For Regular Pay Calculated After An Employee’s Exit.",
    handoff: "The BUILD handoff is a reconciled event log, a tested dashboard and alert workflow, a named payroll approver, and a recovery runbook.",
    chapters: [
      {title:"Define The Control",steps:[
        {title:"Agree On The Payroll Decision",system:"Design workshop · Payroll owner + Finance",actions:[
          "Define AT-HR-1 as a review of regular earnings covering service after the effective end date. Keep the supplied BPMN’s run-date check as a broad candidate test.",
          "Agree who reviews approved final settlements and retroactive pay, who handles missing evidence, and who can authorize a payment hold or release.",
          "Write the handoff in terms of the bank-file cutoff in payroll-area local time. Store event times in UTC alongside the payroll business date and time zone."
        ], rows:[["Case","EMP-X104 · REG-2026-12A"],["Effective end date","30 Nov 2026 · Asia/Kolkata"],["Payroll run","4 Dec 2026 · regular run"],["Expected control","Review regular earnings for Dec service before the cutoff"]],check:"Payroll and Finance sign off on eligibility, exclusions, evidence and the release decision owner."},
        {title:"Map The Source Handoffs",system:"Employee Central → Replication → ECP → S/4HANA → Signavio",actions:[
          "Obtain a controlled Employee Central exit extract with stable worker and employment keys, effective end, approval and last change time.",
          "Collect replication message ID, employment key, event time and status. Align ECP run ID, payroll area, earning classification, service dates and result version.",
          "Use a controlled Finance bridge from ECP posting run to FI document and payment batch. Reconcile posting and release timestamps separately."
        ],rows:[["Employee Central","Effective exit + approval"],["Replication / P2P","Message + replication status"],["Employee Central Payroll","Run + employee result + earnings period"],["S/4HANA / payment process","Posting reference + bank-file status"],["Signavio","Pseudonymized event and case attributes"]],check:"An analyst can trace the selected result from EC approval to the bank-file status using approved references."}
      ]},
      {title:"Connect And Extract",steps:[
        {title:"Create The Connections",system:"Signavio · Data Management · Connections",refs:["connections","sources"],actions:[
          "Set up one approved connection per source or an approved staging connection for consolidated extracts. For the learning tenant, use synthetic CSV files with the same logical columns.",
          "Select available connectors and authentication with the source owner. Use controlled exports from EC, integration monitoring, ECP and Finance where direct access is unavailable.",
          "Test each connection with a minimal extract, then restrict access to the approved technical identity. For on-premise sources, follow the SAP guide for your extractor and its authentication."
        ],rows:[["Learning source","Synthetic CSV or approved staged tables"],["Source access","Read-only technical identity"],["Connection test","One anonymized sample per source"]],check:"All four source sets are accessible and sample rows match source counts and keys."},
        {title:"Set Initial And Delta Loads",system:"Signavio · Data Management · source data set · table configuration",refs:["sources","initial"],actions:[
          "Select only necessary columns, keys and source descriptions. Replace worker identifiers with a stable pseudonym before consumption, with re-identification restricted to authorized HR staff.",
          "Set an initial window that includes the exit and relevant prior and subsequent payroll results. Run the initial extraction and reconcile counts and rejects per source.",
          "Where the connector supports delta filters, use source last-change time and a bounded overlap to catch late updates. Deduplicate by source key and version, retain reversals, and schedule the load before the control query and payment cutoff."
        ],rows:[["Initial window","Nov–Dec payroll periods, including exit history"],["Delta cursor","Source LastChangedAt · UTC"],["Late events","Replay overlap · upsert by key + version"],["Load gate","All required source watermarks current"]],check:"Re-running an overlapping window leaves the same canonical events and surfaces late changes once."}
      ]},
      {title:"Build The Case And Event Log",steps:[
        {title:"Create The Analysis And Case-Based Pipeline",system:"Signavio · Analysis Configuration + Data Management · Data Pipelines",refs:["config","link","model"],actions:[
          "Create the custom analysis configuration Hire-to-Retire Payroll Assurance. In Data Management, create a case-based data pipeline and link it to that configuration with the required Manager role.",
          "In the pipeline, create a business object anchored on the ECP employee result. Build the case ID from the stable pseudonym, payroll area and run ID. Include an employment key in the pseudonym when a worker has multiple employments.",
          "Keep earlier result versions and reversals as versioned events or evidence. Select one current disposition per case. Route unmapped events to a reconciliation queue."
        ],rows:[["c_caseid","EMP-X104|IN-P1|REG-2026-12A"],["Case grain","Employment × payroll area × run"],["Business object","ECP employee result"],["Rehire handling","Effective-dated employment match"]],check:"Case IDs are unique and separations, concurrent employments and rehires are tested."},
        {title:"Create Data Views And Event Collectors",system:"Signavio · case-based pipeline · Business Objects / Event Collectors",refs:["model","collectors"],actions:[
          "Build reusable staging views for effective-dated exits, replication attempts, ECP result versions and Finance batch mapping. Correlate through approved keys and retain source references for evidence.",
          "Author transformation rules for Exit Approved, Exit Replicated or Replication Failed, Payroll Calculated, FI Posted and Bank File Released. Emit the case ID, activity and source event timestamp for each collector.",
          "Use UTC event timestamps and stable ordering for ties. Validate that shared posting or bank-batch events attach through a mapping table without multiplying affected employees or amounts."
        ],rows:[["Collector output","c_caseid · activity · event timestamp"],["Event context","Source system · source key · result version"],["Case context","Exit date · earnings period · batch status"],["Join validation","Cases and monetary totals reconcile"]],check:"One BPMN replay case has the expected sequence and a traceable source reference on every event."},
        {title:"Derive Rule Inputs And Data Quality",system:"Signavio · pipeline transformation + Analysis Configuration settings",refs:["model","access"],actions:[
          "Derive control_status at case level from approved exit, earnings line type and service period, entitlement evidence, source freshness and current result version.",
          "Set REVIEW_REQUIRED for supported regular earnings covering post-exit service. Set APPROVED_EXCEPTION only with documented authorization. Set DATA_GAP for missing or stale required evidence and CLEAR when sufficient evidence shows no discrepancy.",
          "Add custom attributes for failed replication count and exit-to-replication duration where the necessary events exist. Keep unknown durations null and define how cancelled or reversed results are evaluated."
        ],rows:[["REVIEW_REQUIRED","Regular earnings cover post-exit service"],["APPROVED_EXCEPTION","Authorized final or retro payment"],["DATA_GAP","Missing join, stale feed or missing eligibility evidence"],["CLEAR","Sufficient evidence and no exception"]],check:"An approved settlement and a stale source produce different statuses and neither silently disappears."}
      ]},
      {title:"Configure Analysis And Workflow",steps:[
        {title:"Publish The First Event Log",system:"Signavio · Data Management · pipeline run and logs",refs:["link","run"],actions:[
          "Verify the source connections, collectors and linked analysis configuration before a controlled full pipeline run.",
          "Check extraction, transformation and load evidence. Compare source time ranges, counts, rejects, distinct case IDs and totals with scoped source extracts.",
          "Open the case in Process Analysis. Compare the timeline with the existing Payroll BPMN replay and investigate gaps before enabling alerts."
        ],rows:[["Expected case events","Exit Approved → Replication Failed → Payroll Calculated → FI Posted"],["Bank File Released","Absent while the batch is still pending"],["Release gate","Freshness + row-count + join reconciliation passed"]],check:"The event log explains the example with the bank file still pending."},
        {title:"Build The SIGNAL Control",system:"Signavio · Customizable Dashboards · widget query editor",refs:["signal","matches"],actions:[
          "After publishing control_status, use the query below to count distinct review cases at the agreed case grain. Use the matching case attribute in a case list and build a separate DATA_GAP view.",
          "Filter by payroll area and run. Keep currencies separate when totaling exposure and use a consistent case-level amount to prevent inflation from repeated events.",
          "Use MATCHES for sequence checks such as Exit Approved → Replication Failed → Payroll Calculated. Use FLATTEN separately when inspecting event rows rather than combining it with MATCHES."
        ],query:"SELECT COUNT(case_id) AS \"Cases for payroll review\"\nFROM THIS_PROCESS\nWHERE control_status = 'REVIEW_REQUIRED'",rows:[["Query prerequisite","Case attribute control_status is published"],["Counting unit","One employee result case"],["Learning fixture","One review case, one approved exception, one data gap, one clear case"]],check:"The fixture returns one case for payroll review. The run-date candidate check alone would overstate the issue."},
        {title:"Build The Payroll Assurance Dashboard",system:"Signavio · Process Analysis · Customizable Dashboards",refs:["analysis","signal"],actions:[
          "Add KPI values for review cases, evidence gaps, and open review amount by currency. Add a case table with pseudonym, run, status, due time and evidence link.",
          "Add process and variant views to compare failed replication against the synchronized path. Use a histogram for lag and a box plot to compare distributions where meaningful.",
          "Set warning and breach bands against agreed service levels, show last successful load, and validate drill-down. Treat industry benchmarks as optional context only when scope and definition match."
        ],rows:[["Hero measurement","Review cases by payroll run"],["Drill-down","Case → timeline → controlled evidence"],["Freshness","Latest validated load per source"],["Example bands","<30 min · 30–60 min · >60 min replication lag"]],check:"A payroll reviewer can identify the affected run and reach the right evidence without exposing personal details."},
        {title:"Configure Roles And The Alert Workflow",system:"Signavio · Analysis Configuration settings + Analysis Workflows",refs:["access","workflow"],actions:[
          "Assign Manager, Editor and Viewer access at the approved scope and validate identity-provider and integration authentication with administrators. Confirm a Viewer cannot edit the control.",
          "Configure the analysis workflow to evaluate a case-level SIGNAL query after a successful load. Test with a non-production recipient, then route to the approved case manager or email destination.",
          "Pass case ID, run, urgency and a governed evidence link. Deduplicate downstream by control ID plus case ID, update existing incidents, and send data gaps to integration on-call. Keep the actual payroll hold or bank release with its authorized owner."
        ],rows:[["Alert key","AT-HR-1|EMP-X104|IN-P1|REG-2026-12A"],["Payroll review","Payroll Control Lead"],["Feed or join gap","Integration on-call"],["Repeat query","Update existing record"]],check:"A repeated alert updates one ticket and authorized users can open evidence while unauthorized users cannot."}
      ]},
      {title:"Prove The Control And Hand Over",steps:[
        {title:"Run UAT Against Contrasting Cases",system:"Non-production · Signavio + payroll validation worksheet",actions:[
          "Run four fixtures and compare extraction counts, status, workflow routing and source evidence. Also test duplicate delta, rehire, late arrival, reversal and dates around the cutoff.",
          "Verify the expected owner and failure route. Capture the query version, event-log load, expected and actual result and non-production workflow delivery."
        ], rows:[["X104 · failed replication + Dec regular pay","REVIEW_REQUIRED"],["X205 · approved final settlement","APPROVED_EXCEPTION"],["X309 · stale or missing source","DATA_GAP"],["X410 · no post-exit regular pay","CLEAR"]], check:"Payroll, Finance and Integration accept both positive and negative results.", quiz:{prompt:"X205 was paid after exit for an approved final settlement. What should the control show?", choices:["REVIEW_REQUIRED","APPROVED_EXCEPTION","CLEAR with no trace"], answer:1,reason:"Keep the documented entitlement visible for audit and exclude the approved amount from discrepancy exposure."}},
        {title:"Hand Over Before The First Live Run",system:"Release review · Payroll + Finance + Integration + Signavio",actions:[
          "Export or record the pipeline configuration, transformations, queries, dashboard links, permissions, workflow recipients, schedule and source data owners.",
          "Agree support coverage through the cutoff, the incident escalation path, a manual control while feed health is uncertain, and a rollback to a previously approved rule or workflow version.",
          "Hand over the case workbook and confirm the first supported payroll run with named owners and approval checkpoints."
        ],rows:[["Release evidence","Versioned config, UAT results, role and recipient sign-off"],["Run owner","Payroll Control Lead"],["Fallback","Manual scoped reconciliation with approved release decision"],["Next action","Open Ops/Run Tour"]],check:"The operations team can run, investigate and recover the control without the build team."}
      ]}
    ]
  },
  ops: {
    title:"Ops/Run Tour",
    lab:"Operations Optimization Lab",
    role:"Payroll control analyst and on-call team",
    goal:"Investigate A Payroll Discrepancy And Reconcile The Batch Before Closing The Incident.",
    handoff:"The Ops/Run handoff is an approved payment decision, reconciled payroll and Finance evidence, and an owned preventive action.",
    chapters:[
      {title:"Prepare The Shift",steps:[
        {title:"Confirm The Payroll Clock",system:"Payroll operations run calendar + Signavio dashboard",actions:[
          "Confirm the payroll area, run ID, local cutoff, expected ingest completion and both the payroll and payment approvers.",
          "Check current batch state with Finance or Treasury. Log the agreed escalation route and the manual evidence fallback if the feed misses its deadline."
        ],rows:[["Run","IN-P1 · REG-2026-12A"],["Example cutoff","4 Dec 2026 · 16:00 IST (10:30 UTC)"],["Case","EMP-X104 · synthetic regular payroll"],["Accountable owner","Payroll Control Lead"]],check:"An authorized approver and backup are reachable before cutoff."},
        {title:"Verify Data Freshness",system:"Signavio · Data Management · pipeline run logs",refs:["run"],actions:[
          "Confirm EC, replication, ECP and Finance feeds have all passed the run watermark and reconcile accepted and rejected records.",
          "If data is stale or joins are incomplete, record DATA_GAP and escalate. Use the approved manual reconciliation while Integration restores coverage. Treat a zero-count dashboard as inconclusive until feeds are verified."
        ],rows:[["EC / ECP / Finance","Current for run"],["Replication feed","Current, with a failed message for X104"],["Interpretation","Feed health and individual replication outcome are separate"]],check:"All four sources are current, or a named owner has accepted the exception and fallback.", quiz:{prompt:"The dashboard shows zero alerts, but the ECP feed missed its cutoff. What do you do?",choices:["Accept the batch","Mark DATA_GAP and start manual reconciliation","Close the ticket and wait for next cycle"],answer:1,reason:"A zero count with missing payroll data does not establish control coverage."}}
      ]},
      {title:"Triage And Investigate",steps:[
        {title:"Acknowledge The Alert",system:"Case management + Signavio customizable dashboard",refs:["analysis","workflow"],actions:[
          "Assign the ticket to Payroll Control, record the cutoff and filter the case list to the flagged payroll run. Confirm the workflow did not create a duplicate.",
          "Record the pseudonym, alert time, query version and current batch status. Keep names, bank details and payroll-line evidence in the approved access-controlled system."
        ],rows:[["Ticket","PAY-0041 · AT-HR-1"],["Alert received","4 Dec · 14:15 IST"],["Observed payroll amount","INR 42,000 · illustrative gross regular component"],["Bank status","File pending"]],check:"The ticket has an owner, deadline and an evidence link."},
        {title:"Compare The Four Source Records",system:"EC + replication monitor + ECP result + Finance payment monitor",actions:[
          "Confirm the approved exit and effective end in EC, then compare the correlated replication message and acknowledgement.",
          "Verify the latest ECP result, service coverage and earning classification. Confirm the Finance posting reference and bank file status directly with the authorized payment owner."
        ],rows:[["EC","Approved exit · 30 Nov"],["Replication","Message R-104 · failed"],["ECP","4 Dec result · regular pay for Dec service"],["Finance","FI document linked · bank file pending"]],check:"The discrepancy is supported by stale payroll master data and post-exit regular earnings."},
        {title:"Discriminate A Discrepancy From Entitlement",system:"Payroll review + entitlement approval evidence",actions:[
          "Separate regular pay after exit from documented final pay, eligible retroactive amounts and other approved entitlements. Review reversals and recalculation versions.",
          "Record confirmed discrepancy, approved entitlement or data gap. Keep gross payroll exposure separate from net cash and avoid mixing currencies."
        ],rows:[["X104","Confirmed regular-pay discrepancy for review"],["X205","Approved final settlement"],["X309","Data gap requiring independent evidence"],["X410","Clear after evidence review"]],check:"The reason and evidence justify the disposition.",quiz:{prompt:"Does INR 42,000 of gross regular pay prove that INR 42,000 left the bank?",choices:["Yes, gross equals cash","No, verify the latest net payment and bank status","Yes, if an FI document exists"],answer:1,reason:"ECP gross, payroll posting and released or settled bank cash are separate evidence points."}},
        {title:"Validate The Root Cause",system:"Signavio · process variants and root cause analysis + integration monitoring",refs:["analysis"],actions:[
          "Compare the delayed replication path with a synchronized case. Segment by interface, run and payroll area and inspect lag distributions for repeat patterns.",
          "Confirm the failure in the replication monitor with Integration and record the matched message ID and timestamps. Capture the finding as an Insight and link the improvement action where your tenant supports it."
        ],rows:[["Observed sequence","Exit Approved → Replication Failed → Payroll Calculated"],["Technical evidence","Integration owner confirms failure on R-104"],["Finding","ECP consumed pre-termination master data"]],check:"The incident links the suspected process pattern to corroborating source evidence."}
      ]},
      {title:"Contain And Recover",steps:[
        {title:"Choose The Path By Release Status",system:"Payroll Control + Treasury or Finance payment process",actions:[
          "When the batch is pending, request an authorized hold on the affected payment or batch and record acceptance with the cutoff and scope.",
          "When payment is released or settled, open the approved Finance recovery or reversal process, retain the bank evidence and follow payroll communication rules. If release status is unknown, escalate for immediate confirmation."
        ],rows:[["Pending","Request hold through authorized payment owner"],["Released or settled","Start approved recovery or reversal review"],["Unknown","Escalate and confirm before a decision"]],check:"The authorized owner records the decision, scope and timestamp.",quiz:{prompt:"Finance confirms the bank file has already been released. What is the next action?",choices:["Close as prevented","Send a new file immediately","Escalate to authorized Finance recovery and preserve evidence"],answer:2,reason:"A pre-release hold cannot unwind an already released batch. Finance owns the recovery route."}},
        {title:"Correct And Revalidate",system:"EC / integration monitor → ECP → Signavio",refs:["run"],actions:[
          "Have the system owner confirm the effective-dated EC record and retry only the failed replication unit under the approved procedure. Verify the acknowledgements and ECP effective status before recalculation.",
          "Have the authorized payroll operator recalculate or correct the scoped employee result. Preserve the original and the correction, then rerun the data pipeline after source reconciliation.",
          "Evaluate the control again. Ensure the corrected result becomes current, historical evidence stays available, and retries do not reopen duplicate tickets."
        ],rows:[["Replication evidence","R-104 retry acknowledged"],["ECP evidence","Corrected result version replaces active erroneous result"],["Signavio evidence","Latest scoped control run reviewed"]],check:"Payroll and Integration confirm a current corrected result and retained original evidence."},
        {title:"Reconcile Payroll, Posting And Cash",system:"ECP result / posting run + S/4HANA + bank evidence",actions:[
          "Reconcile original and revised earning components, payroll posting or reversal documents, and net payment or bank-file evidence with Finance.",
          "Check unaffected employees and legitimate settlements. Obtain independent approval for a corrected release, or record Finance’s recovery status for an already released payment."
        ],rows:[["Payroll","Expected regular post-exit amount removed"],["Finance","Correction or reversal tied to the original document"],["Cash","Approved corrected file, or recovery tracked with owner"],["Approval","Independent payroll and payment sign-off"]],check:"The reconciliation explains gross, posting and net cash separately."}
      ]},
      {title:"Close And Improve",steps:[
        {title:"Close The Incident With Evidence",system:"Case management · Payroll Control Lead",actions:[
          "Record the disposition, chronology, root cause, sign-offs, and links to the original and corrected evidence. Leave unresolved recovery with the agreed accountable owner and follow-up.",
          "Record detection-to-acknowledgement, time to containment, and whether the discrepancy was detected before release. Apply approved retention and access rules to the exported evidence."
        ],rows:[["PAY-0041","Confirmed discrepancy · corrected before release (exercise outcome)"],["Evidence","EC approval · R-104 logs · ECP versions · FI and bank records"],["Closure gate","Independent reconciliation and documented disposition"]],check:"A reviewer can reconstruct the decision from the incident without unrestricted access to personal data."},
        {title:"Take The Preventive Action Into The Next Run",system:"Operations Optimization Lab · Signavio insights and improvement backlog",refs:["analysis"],actions:[
          "Assign Integration an action for replication ageing and acknowledgement gaps. Assign Payroll an action to review the release checklist against current feed watermarks.",
          "Review the next runs for recurrence, false positives, evidence gaps and pre-release detection. Calculate pre-release detection as confirmed discrepancies detected before release divided by confirmed discrepancies with known release timing.",
          "Review changes in non-production with the BUILD team and verify thresholds against actual operational performance."
        ],rows:[["Owner · Integration","Replication-age alert and queue coverage"],["Owner · Payroll Control","Pay-run release gate review"],["Metrics","Recurrence · data gaps · approved exceptions · pre-release detection"],["Follow-up","Verify during the next payroll cycle"]],check:"Each change has an owner, due date, validation case and review checkpoint."}
      ]}
    ]
  }
};
