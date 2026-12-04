const practiceDomains = [
  {
    "domain": "HR",
    "name": "Workforce (HR)",
    "cases": [
      {
        "id": "HR-01",
        "title": "Ghost worker on payroll",
        "normal": "Active worker and approved employment records",
        "exception": "Payment instruction for a terminated worker",
        "response": "Hold payment for an unmatched worker and route to Payroll"
      },
      {
        "id": "HR-02",
        "title": "Duplicate employee record",
        "normal": "One person with one approved worker ID",
        "exception": "Second worker ID shares the same verified identity",
        "response": "Quarantine the suspected duplicate for HR review"
      },
      {
        "id": "HR-03",
        "title": "Unapproved pay change",
        "normal": "Compensation change has a dated approval",
        "exception": "Raise is effective before approval",
        "response": "Hold the change and retain both timestamps"
      },
      {
        "id": "HR-04",
        "title": "Missing joiner access",
        "normal": "New joiner has approved access by start day",
        "exception": "Start occurs without a required account",
        "response": "Open a provisioning task with the start date as evidence"
      },
      {
        "id": "HR-05",
        "title": "Late leaver revocation",
        "normal": "Leaver account disabled by cutoff",
        "exception": "Account remains active past cutoff",
        "response": "Revoke through authorized owner and verify closure"
      },
      {
        "id": "HR-06",
        "title": "Overtime exception",
        "normal": "Hours have manager approval before payroll cutoff",
        "exception": "Overtime is submitted without approval",
        "response": "Route to manager before payroll release"
      },
      {
        "id": "HR-07",
        "title": "Invalid leave balance",
        "normal": "Leave request fits eligible balance",
        "exception": "Request exceeds balance after concurrent booking",
        "response": "Recalculate balance and route the request for decision"
      },
      {
        "id": "HR-08",
        "title": "Holiday calendar mismatch",
        "normal": "Employee uses location-specific calendar",
        "exception": "Worker receives holiday premium from another location",
        "response": "Reconcile calendar assignment before paying"
      },
      {
        "id": "HR-09",
        "title": "Retroactive job change",
        "normal": "Effective-dated transfer preserves payroll history",
        "exception": "Late transfer overlaps an existing job period",
        "response": "Flag overlap and reconcile affected periods"
      },
      {
        "id": "HR-10",
        "title": "Expired mandatory training",
        "normal": "Required training valid before assignment",
        "exception": "Worker is scheduled after certification expires",
        "response": "Remove from regulated assignment pending renewal"
      },
      {
        "id": "HR-11",
        "title": "Hiring scorecard inconsistency",
        "normal": "Panel uses approved role-specific criteria",
        "exception": "Interviewer applies an outdated scorecard",
        "response": "Send assessment back with current rubric"
      },
      {
        "id": "HR-12",
        "title": "Offer outside compensation band",
        "normal": "Offer falls within approved salary band",
        "exception": "Offer exceeds band without exception approval",
        "response": "Route exception before offer release"
      },
      {
        "id": "HR-13",
        "title": "Consent withdrawal in recruiting",
        "normal": "Application uses current consent record",
        "exception": "Candidate withdraws and downstream task remains active",
        "response": "Stop applicable processing and document disposition"
      },
      {
        "id": "HR-14",
        "title": "Missing onboarding verification",
        "normal": "Required checks completed before start",
        "exception": "Start confirmed while a required check is open",
        "response": "Escalate to onboarding owner for authorized decision"
      },
      {
        "id": "HR-15",
        "title": "Contractor tenure breach",
        "normal": "Assignment ends within authorized period",
        "exception": "Extension exceeds approved maximum",
        "response": "Route renewal or end-date decision to workforce owner"
      },
      {
        "id": "HR-16",
        "title": "Benefits eligibility mismatch",
        "normal": "Enrollment matches eligible worker status",
        "exception": "Enrollment persists after loss of eligibility",
        "response": "Reconcile coverage against effective dates"
      },
      {
        "id": "HR-17",
        "title": "Absence handover gap",
        "normal": "Delegated approver active during absence",
        "exception": "Pending tasks remain assigned to absent manager",
        "response": "Reassign with audit trail and deadline"
      },
      {
        "id": "HR-18",
        "title": "Performance calibration variance",
        "normal": "Ratings apply shared rubric with evidence",
        "exception": "Unit shows unexplained rating concentration",
        "response": "Send evidence to calibration panel for review"
      },
      {
        "id": "HR-19",
        "title": "Succession coverage gap",
        "normal": "Critical role has reviewed succession coverage",
        "exception": "Only named successor becomes unavailable",
        "response": "Reopen succession review with interim coverage plan"
      },
      {
        "id": "HR-20",
        "title": "Grievance deadline breach",
        "normal": "Case has a responsible owner and due date",
        "exception": "Sensitive case passes due date without update",
        "response": "Escalate through authorized confidential channel"
      },
      {
        "id": "HR-21",
        "title": "Workforce forecast shortfall",
        "normal": "Plan meets minimum staffing by shift",
        "exception": "Absences create an uncovered critical shift",
        "response": "Evaluate redeployment options within constraints"
      },
      {
        "id": "HR-22",
        "title": "Cross-border worker record transfer",
        "normal": "Approved minimum dataset uses authorized route",
        "exception": "Transfer includes unnecessary sensitive fields",
        "response": "Block excess fields and log the authorized transfer"
      }
    ]
  },
  {
    "domain": "CX",
    "name": "Revenue (CRM/CX)",
    "cases": [
      {
        "id": "CX-01",
        "title": "Duplicate customer account",
        "normal": "Unique verified customer is linked to opportunities",
        "exception": "Second account splits opportunity history",
        "response": "Review a merge while preserving ownership and history"
      },
      {
        "id": "CX-02",
        "title": "Consent mismatch",
        "normal": "Campaign uses current contact preferences",
        "exception": "Opted-out contact reappears in audience",
        "response": "Suppress contact and reconcile consent lineage"
      },
      {
        "id": "CX-03",
        "title": "Stale lead routing",
        "normal": "Lead matches segment and territory rules",
        "exception": "Segment changes after routing",
        "response": "Reassign with ownership history"
      },
      {
        "id": "CX-04",
        "title": "Unworked qualified lead",
        "normal": "Qualified lead has timely outreach",
        "exception": "Lead ages beyond response SLA",
        "response": "Escalate to coverage owner with dwell time"
      },
      {
        "id": "CX-05",
        "title": "Discount override",
        "normal": "Quote respects margin threshold or approval",
        "exception": "Rep adds unapproved discount after approval",
        "response": "Invalidate prior approval and recheck quote"
      },
      {
        "id": "CX-06",
        "title": "Quote version conflict",
        "normal": "Customer accepts latest approved terms",
        "exception": "Customer accepts a superseded quote",
        "response": "Pause conversion and reconcile terms"
      },
      {
        "id": "CX-07",
        "title": "Order promise mismatch",
        "normal": "Promised date reflects available capacity",
        "exception": "Quote promise conflicts with fulfillment date",
        "response": "Propose a revised date and record acceptance"
      },
      {
        "id": "CX-08",
        "title": "Returns eligibility",
        "normal": "Return meets policy and order record",
        "exception": "Return request references out-of-window order",
        "response": "Route policy exception with evidence"
      },
      {
        "id": "CX-09",
        "title": "Duplicate refund",
        "normal": "One refund links to one approved return",
        "exception": "Retry sends a second refund instruction",
        "response": "Recognize duplicate and reconcile settlement"
      },
      {
        "id": "CX-10",
        "title": "Billing entitlement mismatch",
        "normal": "Billable charge matches contract entitlement",
        "exception": "Upgrade billed before entitlement starts",
        "response": "Review charge and correct effective date"
      },
      {
        "id": "CX-11",
        "title": "Renewal handoff gap",
        "normal": "Contract has assigned renewal owner and milestones",
        "exception": "Owner leaves before renewal window",
        "response": "Assign successor and validate outreach plan"
      },
      {
        "id": "CX-12",
        "title": "Customer churn signal",
        "normal": "Signal combines verified recent interactions",
        "exception": "Single anomalous ticket labels a customer high-risk",
        "response": "Review recent signals before opening action"
      },
      {
        "id": "CX-13",
        "title": "Service escalation breach",
        "normal": "Urgent request has owner and escalation window",
        "exception": "Case remains unassigned past threshold",
        "response": "Alert duty lead and preserve elapsed time"
      },
      {
        "id": "CX-14",
        "title": "Warranty entitlement conflict",
        "normal": "Serial number maps to supported coverage",
        "exception": "Claim uses serial linked to different customer",
        "response": "Hold claim pending ownership verification"
      },
      {
        "id": "CX-15",
        "title": "Channel attribution dispute",
        "normal": "Revenue credit follows documented attribution",
        "exception": "Partner and direct channel claim same sale",
        "response": "Apply attribution rules with dispute evidence"
      },
      {
        "id": "CX-16",
        "title": "Territory assignment overlap",
        "normal": "Account has one primary owner for the period",
        "exception": "Two territories overlap after reorganization",
        "response": "Resolve ownership effective dates"
      },
      {
        "id": "CX-17",
        "title": "Pipeline stage inflation",
        "normal": "Stage transitions require evidence",
        "exception": "Opportunity moves to commit without buyer confirmation",
        "response": "Return to supported stage and capture rationale"
      },
      {
        "id": "CX-18",
        "title": "Subscription downgrade",
        "normal": "Downgrade follows agreed billing cycle",
        "exception": "Request triggers immediate service reduction in error",
        "response": "Reinstate access and apply agreed timing"
      },
      {
        "id": "CX-19",
        "title": "Customer onboarding delay",
        "normal": "Implementation milestones have accepted owners",
        "exception": "Integration milestone slips without notification",
        "response": "Update dependency plan and communicate impact"
      },
      {
        "id": "CX-20",
        "title": "Service knowledge drift",
        "normal": "Agents use current approved policy article",
        "exception": "Agent shares superseded return terms",
        "response": "Retire outdated article and reconcile affected cases"
      },
      {
        "id": "CX-21",
        "title": "Complaint feedback loop",
        "normal": "Recurring complaints are categorized and reviewed",
        "exception": "Same defect appears under multiple categories",
        "response": "Consolidate trend and open improvement initiative"
      },
      {
        "id": "CX-22",
        "title": "Customer identity handoff",
        "normal": "Service verifies identity before account disclosure",
        "exception": "Transferred interaction loses verification status",
        "response": "Repeat approved verification before disclosure"
      }
    ]
  },
  {
    "domain": "FI",
    "name": "Finance",
    "cases": [
      {
        "id": "FI-01",
        "title": "Duplicate supplier invoice",
        "normal": "One payable per authorized invoice",
        "exception": "Reformatted invoice number bypasses exact match",
        "response": "Hold candidate and compare normalized evidence"
      },
      {
        "id": "FI-02",
        "title": "Unbalanced journal",
        "normal": "Debits and credits balance before posting",
        "exception": "Imported journal is missing its offset",
        "response": "Reject before posting and identify source row"
      },
      {
        "id": "FI-03",
        "title": "Segregation of duties",
        "normal": "Maker and approver differ",
        "exception": "Preparer approves their own journal",
        "response": "Prevent posting and route independent approval"
      },
      {
        "id": "FI-04",
        "title": "Bank reconciliation break",
        "normal": "Ledger items match bank movements",
        "exception": "Settlement has no ledger counterpart",
        "response": "Age and investigate unmatched settlement"
      },
      {
        "id": "FI-05",
        "title": "Unexpected FX rate",
        "normal": "Rate matches authorized source and effective date",
        "exception": "Transaction uses stale rate after period change",
        "response": "Recalculate and route adjustment"
      },
      {
        "id": "FI-06",
        "title": "Payment beneficiary change",
        "normal": "Bank details independently verified",
        "exception": "Beneficiary changes immediately before payment",
        "response": "Hold release pending independent verification"
      },
      {
        "id": "FI-07",
        "title": "Revenue cutoff",
        "normal": "Recognition date follows satisfaction evidence",
        "exception": "Revenue recognized before customer acceptance",
        "response": "Flag affected period for review"
      },
      {
        "id": "FI-08",
        "title": "Accrual reversal gap",
        "normal": "Accrual reverses in planned period",
        "exception": "Recurring accrual posts without reversal",
        "response": "Reconcile balances and approve adjustment"
      },
      {
        "id": "FI-09",
        "title": "Intercompany mismatch",
        "normal": "Both entities record matching transactions",
        "exception": "One entity uses another currency or period",
        "response": "Align period and rate through reconciliation"
      },
      {
        "id": "FI-10",
        "title": "Tax code inconsistency",
        "normal": "Tax treatment matches transaction classification",
        "exception": "Equivalent transaction uses incompatible tax code",
        "response": "Route to tax reviewer with rule and evidence"
      },
      {
        "id": "FI-11",
        "title": "Fixed asset capitalization",
        "normal": "Approved qualifying spend enters asset register",
        "exception": "Routine repair recorded as new asset",
        "response": "Review classification and correct approved posting"
      },
      {
        "id": "FI-12",
        "title": "Asset disposal evidence",
        "normal": "Disposal has approval and verified date",
        "exception": "Depreciation continues beyond disposal",
        "response": "Reconcile register and ledger after review"
      },
      {
        "id": "FI-13",
        "title": "Expense claim overlap",
        "normal": "Receipts support a single reimbursement",
        "exception": "Same receipt appears in two claims",
        "response": "Hold duplicate candidate for expense review"
      },
      {
        "id": "FI-14",
        "title": "Cash forecast variance",
        "normal": "Forecast aligns with expected cash movements",
        "exception": "Large receipt shifts without assumption update",
        "response": "Revise forecast and explain variance"
      },
      {
        "id": "FI-15",
        "title": "Credit exposure breach",
        "normal": "Exposure remains within approved limit",
        "exception": "Open orders push customer beyond credit limit",
        "response": "Pause release and route for credit decision"
      },
      {
        "id": "FI-16",
        "title": "Period-close dependency",
        "normal": "Close tasks complete before dependent consolidation",
        "exception": "Consolidation starts with reconciliation open",
        "response": "Flag dependency and replan close order"
      },
      {
        "id": "FI-17",
        "title": "Balance-sheet aging",
        "normal": "Aged items have owner and resolution plan",
        "exception": "Long-open suspense entry has no supporting document",
        "response": "Assign investigation and resolution deadline"
      },
      {
        "id": "FI-18",
        "title": "Budget consumption",
        "normal": "Commitment and actual spend follow budget controls",
        "exception": "Pending purchase pushes approved allocation over limit",
        "response": "Escalate forecast breach before commitment"
      },
      {
        "id": "FI-19",
        "title": "Financial master change",
        "normal": "Account changes have reviewed mappings",
        "exception": "New account is omitted from reporting hierarchy",
        "response": "Reconcile mappings before period reporting"
      },
      {
        "id": "FI-20",
        "title": "Indirect tax matching",
        "normal": "Invoice and tax return records reconcile",
        "exception": "Credit note excluded from return extract",
        "response": "Review variance and approve correction"
      },
      {
        "id": "FI-21",
        "title": "Provision estimate change",
        "normal": "Estimate is supported by documented assumptions",
        "exception": "Model override removes a material exposure",
        "response": "Review change and rerun sensitivity"
      },
      {
        "id": "FI-22",
        "title": "Financial reporting restatement",
        "normal": "Published number ties to approved evidence",
        "exception": "Late adjustment alters a published balance",
        "response": "Assess impact and follow controlled revision"
      }
    ]
  },
  {
    "domain": "PR",
    "name": "Procurement & Spend",
    "cases": [
      {
        "id": "PR-01",
        "title": "Invoice without receipt",
        "normal": "Invoice matches authorized order and receipt",
        "exception": "Invoice arrives before receipt",
        "response": "Hold match exception until evidence or authorized waiver"
      },
      {
        "id": "PR-02",
        "title": "Split purchase order",
        "normal": "Approval applies to combined requirement",
        "exception": "Related purchases are split below threshold",
        "response": "Aggregate related requests for independent review"
      },
      {
        "id": "PR-03",
        "title": "Supplier onboarding gap",
        "normal": "Supplier due diligence completes before activation",
        "exception": "Buyer selects an unverified supplier",
        "response": "Pause activation and complete due diligence"
      },
      {
        "id": "PR-04",
        "title": "Contract leakage",
        "normal": "Purchases use applicable contract terms",
        "exception": "Order price exceeds contract rate",
        "response": "Reprice or approve documented exception"
      },
      {
        "id": "PR-05",
        "title": "Off-contract buying",
        "normal": "Preferred supplier covers the category",
        "exception": "Requisition selects another supplier without reason",
        "response": "Route for category approval"
      },
      {
        "id": "PR-06",
        "title": "Bid evaluation bias",
        "normal": "Bids use pre-agreed scoring criteria",
        "exception": "Evaluator changes weight after bids arrive",
        "response": "Hold award and retain original scoring baseline"
      },
      {
        "id": "PR-07",
        "title": "Expired supplier insurance",
        "normal": "Supplier coverage valid for service period",
        "exception": "Coverage expires during active work",
        "response": "Escalate coverage gap before further assignments"
      },
      {
        "id": "PR-08",
        "title": "Purchase card misuse",
        "normal": "Spend meets card policy with documentation",
        "exception": "Repeated transactions at prohibited merchant category",
        "response": "Review merchant coding and holder evidence"
      },
      {
        "id": "PR-09",
        "title": "Blanket order overrun",
        "normal": "Call-offs stay within agreed ceiling",
        "exception": "Concurrent releases exceed remaining value",
        "response": "Prevent excess release and reconcile reservations"
      },
      {
        "id": "PR-10",
        "title": "Supplier concentration",
        "normal": "Category has documented alternative sources",
        "exception": "Primary and backup rely on the same sub-tier",
        "response": "Capture dependency and qualify alternative"
      },
      {
        "id": "PR-11",
        "title": "Purchase approval delegation",
        "normal": "Delegation is valid and limited in scope",
        "exception": "Expired delegate approves a high-value purchase",
        "response": "Revalidate approval with proper authority"
      },
      {
        "id": "PR-12",
        "title": "Unapproved scope increase",
        "normal": "Change order precedes expanded work",
        "exception": "Supplier performs additional work without approval",
        "response": "Route scope and value change for decision"
      },
      {
        "id": "PR-13",
        "title": "Emergency procurement",
        "normal": "Emergency purchase records rationale and review",
        "exception": "Emergency code used for routine scheduled work",
        "response": "Review justification with procurement lead"
      },
      {
        "id": "PR-14",
        "title": "Catalog substitution",
        "normal": "Substitution has approved equivalence",
        "exception": "Catalog swap introduces unsuitable item",
        "response": "Hold catalog update pending equivalence review"
      },
      {
        "id": "PR-15",
        "title": "Supplier performance deterioration",
        "normal": "Service levels reviewed against agreed targets",
        "exception": "Late deliveries rise without corrective action",
        "response": "Open supplier improvement action with baseline"
      },
      {
        "id": "PR-16",
        "title": "Conflicting supplier IDs",
        "normal": "One verified entity maps to approved records",
        "exception": "Same supplier uses inconsistent identifiers in orders",
        "response": "Reconcile entity mapping and review active orders"
      },
      {
        "id": "PR-17",
        "title": "Sustainability declaration gap",
        "normal": "Evidence supports supplier sustainability claim",
        "exception": "Claim relies on an expired declaration",
        "response": "Request current evidence before reporting"
      },
      {
        "id": "PR-18",
        "title": "Conflict of interest",
        "normal": "Evaluator declares relevant supplier relationship",
        "exception": "Relationship discovered after shortlist",
        "response": "Recuse evaluator and reassess affected decision"
      },
      {
        "id": "PR-19",
        "title": "Procurement handover gap",
        "normal": "Award terms pass into ordering instructions",
        "exception": "Operational buyer misses negotiated volume tier",
        "response": "Update ordering rules and review affected spend"
      },
      {
        "id": "PR-20",
        "title": "Requisition demand challenge",
        "normal": "Requirement has documented outcome and quantity",
        "exception": "Duplicate requests purchase same capacity",
        "response": "Consolidate demand and confirm business need"
      },
      {
        "id": "PR-21",
        "title": "Supplier exit readiness",
        "normal": "Exit plan includes open orders and alternative supply",
        "exception": "Agreement ends with open critical commitments",
        "response": "Assign transition owners and resolve open orders"
      },
      {
        "id": "PR-22",
        "title": "Sourcing lead-time variance",
        "normal": "Planned award dates reflect process dependencies",
        "exception": "Risk review delays a critical award",
        "response": "Replan sourcing milestones and communicate exposure"
      }
    ]
  },
  {
    "domain": "SC",
    "name": "Supply Chain Management",
    "cases": [
      {
        "id": "SC-01",
        "title": "Inventory count variance",
        "normal": "Physical count reconciles to movements",
        "exception": "Delayed goods issue inflates stock record",
        "response": "Reconcile event sequence and review adjustment"
      },
      {
        "id": "SC-02",
        "title": "Stockout despite availability",
        "normal": "Available stock reflects reservations",
        "exception": "Two orders promise the same quantity",
        "response": "Reallocate with priority and capture impact"
      },
      {
        "id": "SC-03",
        "title": "Safety stock exception",
        "normal": "Buffer reflects current demand variability",
        "exception": "Demand rises while buffer stays static",
        "response": "Recalculate target and test service trade-offs"
      },
      {
        "id": "SC-04",
        "title": "Expired batch shipment",
        "normal": "Allocation respects shelf-life requirements",
        "exception": "Pick proposes expired lot",
        "response": "Block dispatch and reallocate valid batch"
      },
      {
        "id": "SC-05",
        "title": "Cold-chain excursion",
        "normal": "Temperature evidence stays within tolerance",
        "exception": "Shipment crosses temperature threshold",
        "response": "Quarantine and route disposition review"
      },
      {
        "id": "SC-06",
        "title": "Incomplete batch trace",
        "normal": "Lot links inputs, production and shipment",
        "exception": "Repacking breaks lineage",
        "response": "Reconstruct chain and contain affected lots"
      },
      {
        "id": "SC-07",
        "title": "Recall readiness",
        "normal": "Affected customers trace to validated lots",
        "exception": "Shipment data omits distributor handoff",
        "response": "Identify exposure and test notification coverage"
      },
      {
        "id": "SC-08",
        "title": "Capacity bottleneck",
        "normal": "Schedule fits constrained work-center capacity",
        "exception": "Critical station is overbooked",
        "response": "Reschedule jobs and assess due-date impact"
      },
      {
        "id": "SC-09",
        "title": "Production yield drift",
        "normal": "Yield moves within monitored tolerance",
        "exception": "Scrap rises after material change",
        "response": "Investigate lot and operation context"
      },
      {
        "id": "SC-10",
        "title": "Quality release bypass",
        "normal": "Inventory releases after inspection decision",
        "exception": "Stock ships while quality hold is open",
        "response": "Contain affected shipments and capture approvals"
      },
      {
        "id": "SC-11",
        "title": "Transport delivery breach",
        "normal": "Shipment has monitored milestones",
        "exception": "Route misses delivery window",
        "response": "Escalate based on elapsed time and customer impact"
      },
      {
        "id": "SC-12",
        "title": "Carrier charge discrepancy",
        "normal": "Freight invoice matches contracted route and weight",
        "exception": "Fuel surcharge applied twice",
        "response": "Hold charge and reconcile carrier evidence"
      },
      {
        "id": "SC-13",
        "title": "Supplier shipment shortfall",
        "normal": "Receipt matches confirmed quantity",
        "exception": "Partial delivery leaves production gap",
        "response": "Plan substitute supply and update commitment"
      },
      {
        "id": "SC-14",
        "title": "Demand forecast bias",
        "normal": "Forecast error tracked by segment",
        "exception": "Persistent overforecast builds obsolete stock",
        "response": "Adjust assumptions and compare backtest results"
      },
      {
        "id": "SC-15",
        "title": "Planning lead-time drift",
        "normal": "Lead time reflects historical and current conditions",
        "exception": "Static planning time underestimates transit",
        "response": "Rebaseline lead time and simulate availability"
      },
      {
        "id": "SC-16",
        "title": "Warehouse pick errors",
        "normal": "Pick verification confirms SKU and quantity",
        "exception": "Visually similar SKU is selected",
        "response": "Hold shipment and improve verification"
      },
      {
        "id": "SC-17",
        "title": "Transfer in-transit discrepancy",
        "normal": "Ship and receive events reconcile by transfer",
        "exception": "Receipt is missing after shipment cutoff",
        "response": "Investigate custody and reconcile in-transit stock"
      },
      {
        "id": "SC-18",
        "title": "Reverse logistics disposition",
        "normal": "Return is inspected before restock",
        "exception": "Damaged unit returns to sellable stock",
        "response": "Quarantine and record controlled disposition"
      },
      {
        "id": "SC-19",
        "title": "Order allocation conflict",
        "normal": "Allocation follows service and priority policy",
        "exception": "Manual override favors lower-priority order",
        "response": "Review override and document allocation trade-off"
      },
      {
        "id": "SC-20",
        "title": "Maintenance disruption",
        "normal": "Critical asset has preventive plan and contingency",
        "exception": "Breakdown removes scheduled capacity",
        "response": "Trigger contingency and replan demand"
      },
      {
        "id": "SC-21",
        "title": "Packaging unit mismatch",
        "normal": "Units of measure convert consistently",
        "exception": "Case count is interpreted as individual units",
        "response": "Validate conversion and reconcile fulfillment"
      },
      {
        "id": "SC-22",
        "title": "Network resilience stress test",
        "normal": "Alternate suppliers and routes meet minimum service",
        "exception": "One disruption removes shared dependency",
        "response": "Compare rerouting scenarios and recovery time"
      }
    ]
  },
  {
    "domain": "BT",
    "name": "Business Transformation Management",
    "cases": [
      {
        "id": "BT-01",
        "title": "Duplicate application portfolio",
        "normal": "Capabilities map to owned applications",
        "exception": "Two apps cover same capability with hidden dependencies",
        "response": "Assess rationalization and migration options"
      },
      {
        "id": "BT-02",
        "title": "Process baseline gap",
        "normal": "Target change has measured starting performance",
        "exception": "Team claims improvement without baseline",
        "response": "Reconstruct comparable baseline and assumptions"
      },
      {
        "id": "BT-03",
        "title": "Value case double counting",
        "normal": "Benefit register allocates value once",
        "exception": "Two streams claim same savings",
        "response": "Reconcile beneficiaries and benefit ownership"
      },
      {
        "id": "BT-04",
        "title": "Architecture decision reversal",
        "normal": "Decision records rationale and constraints",
        "exception": "New regulation invalidates assumption",
        "response": "Reopen decision and trace affected designs"
      },
      {
        "id": "BT-05",
        "title": "Uncontrolled process variation",
        "normal": "Variants have owner and justification",
        "exception": "Local variant bypasses target control",
        "response": "Review legitimate variation and redesign control"
      },
      {
        "id": "BT-06",
        "title": "Transformation dependency clash",
        "normal": "Roadmap captures cross-program dependencies",
        "exception": "Cutover date precedes prerequisite availability",
        "response": "Resequence milestones and assign dependency owner"
      },
      {
        "id": "BT-07",
        "title": "Cloud migration readiness",
        "normal": "Workload has tested acceptance and rollback",
        "exception": "Cutover proposed with recovery untested",
        "response": "Run readiness review and validate rollback"
      },
      {
        "id": "BT-08",
        "title": "Testing coverage gap",
        "normal": "Requirements trace to accepted evidence",
        "exception": "Critical control has no test",
        "response": "Add evidence-producing test and assign owner"
      },
      {
        "id": "BT-09",
        "title": "Data migration reconciliation",
        "normal": "Source and target reconcile to agreed totals",
        "exception": "Sample passes but aggregate count differs",
        "response": "Isolate discrepancy and rerun validation"
      },
      {
        "id": "BT-10",
        "title": "Stakeholder impact blind spot",
        "normal": "Change plan covers affected roles",
        "exception": "Support team omitted from impact assessment",
        "response": "Update role map and readiness actions"
      },
      {
        "id": "BT-11",
        "title": "Adoption measurement mismatch",
        "normal": "Metrics reflect intended behavior",
        "exception": "Training attendance treated as adoption",
        "response": "Define observable behavior and measure usage"
      },
      {
        "id": "BT-12",
        "title": "Scope expansion without value",
        "normal": "Change request includes cost and benefits",
        "exception": "New feature proposed without outcome owner",
        "response": "Assess trade-off and route scope decision"
      },
      {
        "id": "BT-13",
        "title": "Operating model handover",
        "normal": "Run owners accept responsibilities and evidence",
        "exception": "Go-live finishes before support accepts ownership",
        "response": "Run handover gate and record risks"
      },
      {
        "id": "BT-14",
        "title": "Capability maturity disagreement",
        "normal": "Assessment uses consistent evidence criteria",
        "exception": "Teams score differently on shared capability",
        "response": "Calibrate scoring against evidence and constraints"
      },
      {
        "id": "BT-15",
        "title": "Data ownership ambiguity",
        "normal": "Critical data has named owners and quality rules",
        "exception": "Defect crosses functions with no accountable owner",
        "response": "Assign stewardship and resolution SLA"
      },
      {
        "id": "BT-16",
        "title": "Integration change impact",
        "normal": "Interface change maps dependent systems",
        "exception": "Schema update breaks an unrecorded consumer",
        "response": "Identify consumer and test compatibility"
      },
      {
        "id": "BT-17",
        "title": "Control remediation drift",
        "normal": "Findings link to owners and closure evidence",
        "exception": "Status says closed without retest",
        "response": "Reopen until independent validation"
      },
      {
        "id": "BT-18",
        "title": "Release train conflict",
        "normal": "Release calendar coordinates shared systems",
        "exception": "Parallel changes collide in shared environment",
        "response": "Resolve sequence and define safe rollback"
      },
      {
        "id": "BT-19",
        "title": "Vendor exit portability",
        "normal": "Agreement and design support data export",
        "exception": "Export omits critical history",
        "response": "Test portability and revise exit plan"
      },
      {
        "id": "BT-20",
        "title": "Process mining interpretation",
        "normal": "Event sequences reflect business semantics",
        "exception": "Timestamp conversion creates false violation",
        "response": "Validate source semantics and rerun analysis"
      },
      {
        "id": "BT-21",
        "title": "Operational KPI ownership",
        "normal": "KPI has owner, formula and target",
        "exception": "Dashboard teams compute KPI differently",
        "response": "Agree definition and reconcile trends"
      },
      {
        "id": "BT-22",
        "title": "Transformation post-implementation review",
        "normal": "Outcome measured after stabilization",
        "exception": "Project closes before value evidence exists",
        "response": "Schedule benefit review with owners and dates"
      }
    ]
  },
  {
    "domain": "LD",
    "name": "Leadership & Identity Transformation",
    "cases": [
      {
        "id": "LD-01",
        "title": "Delegation accountability",
        "normal": "Decision rights and limits are explicit",
        "exception": "Two leaders assume the other owns a decision",
        "response": "Assign accountable owner and escalation route"
      },
      {
        "id": "LD-02",
        "title": "Values-to-behavior gap",
        "normal": "Values translate to observable behaviors",
        "exception": "Incentives reward contrary behavior",
        "response": "Align incentive measures with expected behavior"
      },
      {
        "id": "LD-03",
        "title": "Feedback avoidance",
        "normal": "Feedback is timely and evidence-based",
        "exception": "Leader delays recurring performance conversation",
        "response": "Practice feedback and agree follow-up"
      },
      {
        "id": "LD-04",
        "title": "Decision under uncertainty",
        "normal": "Options and assumptions are documented",
        "exception": "Team acts on a single unverified forecast",
        "response": "Compare options and define reversal trigger"
      },
      {
        "id": "LD-05",
        "title": "Psychological safety signal",
        "normal": "Teams can surface concerns without retaliation",
        "exception": "Retrospective repeatedly omits known risks",
        "response": "Offer protected reporting and test response"
      },
      {
        "id": "LD-06",
        "title": "Cross-functional conflict",
        "normal": "Functions agree shared outcomes and interfaces",
        "exception": "Local targets undermine enterprise result",
        "response": "Facilitate trade-off and align shared metric"
      },
      {
        "id": "LD-07",
        "title": "New leader transition",
        "normal": "Transition includes key relationships and early outcomes",
        "exception": "Leader changes priorities before listening",
        "response": "Run stakeholder interviews and confirm priorities"
      },
      {
        "id": "LD-08",
        "title": "Executive succession continuity",
        "normal": "Critical leadership role has continuity plan",
        "exception": "Unexpected departure leaves decisions unowned",
        "response": "Activate interim decision rights and handover"
      },
      {
        "id": "LD-09",
        "title": "Meeting decision quality",
        "normal": "Meeting decision has owner and review date",
        "exception": "Discussion ends without a decision record",
        "response": "Record outcome, owner and follow-up criterion"
      },
      {
        "id": "LD-10",
        "title": "Coaching for skills transfer",
        "normal": "Practice includes observation and feedback",
        "exception": "Learner completes course without applying skill",
        "response": "Set work-based practice and review evidence"
      },
      {
        "id": "LD-11",
        "title": "Ethical pressure escalation",
        "normal": "People can escalate concerns with protections",
        "exception": "Target pressure overrides declared approval rules",
        "response": "Escalate to independent owner and preserve evidence"
      },
      {
        "id": "LD-12",
        "title": "Change fatigue",
        "normal": "Plan reflects team capacity and sequencing",
        "exception": "Overlapping initiatives exhaust same team",
        "response": "Prioritize changes and monitor recovery indicators"
      },
      {
        "id": "LD-13",
        "title": "Inclusion in promotion",
        "normal": "Promotion uses shared criteria and evidence",
        "exception": "Different teams require different proof",
        "response": "Calibrate criteria and review affected decisions"
      },
      {
        "id": "LD-14",
        "title": "Strategic alignment",
        "normal": "Team objectives link to company outcomes",
        "exception": "Local project has no measurable contribution",
        "response": "Review objective linkage and reallocate effort"
      },
      {
        "id": "LD-15",
        "title": "Operating rhythm overload",
        "normal": "Rituals have distinct decisions and audience",
        "exception": "Multiple forums repeat the same updates",
        "response": "Consolidate forums around decisions and actions"
      },
      {
        "id": "LD-16",
        "title": "Remote handoff reliability",
        "normal": "Distributed teams share context and timelines",
        "exception": "Shift handoff misses a critical unresolved item",
        "response": "Use structured handoff and confirm receipt"
      },
      {
        "id": "LD-17",
        "title": "Negotiating a mandate",
        "normal": "Mandate specifies scope, authority and goals",
        "exception": "Sponsor expects outcomes outside assigned authority",
        "response": "Agree decision rights and success conditions"
      },
      {
        "id": "LD-18",
        "title": "Learning from failure",
        "normal": "Retrospective separates observation and inference",
        "exception": "Team assigns blame before checking events",
        "response": "Reconstruct events and test contributing factors"
      },
      {
        "id": "LD-19",
        "title": "Personal leadership identity",
        "normal": "Leader commits to observable recurring practices",
        "exception": "Stated leadership intent conflicts with observed behavior",
        "response": "Compare reflection with feedback and test a new ritual"
      },
      {
        "id": "LD-20",
        "title": "Stakeholder trust repair",
        "normal": "Commitments and progress are transparent",
        "exception": "Missed promise damages stakeholder confidence",
        "response": "Renegotiate commitment and show recovery evidence"
      },
      {
        "id": "LD-21",
        "title": "Community practice participation",
        "normal": "Members receive feedback on shared artifacts",
        "exception": "Contributions decline after unanswered submissions",
        "response": "Set feedback ownership and test response time"
      },
      {
        "id": "LD-22",
        "title": "Leadership capacity planning",
        "normal": "Workload reflects cognitive and decision capacity",
        "exception": "Single executive becomes approval bottleneck",
        "response": "Delegate by decision type and measure cycle time"
      }
    ]
  }
];
