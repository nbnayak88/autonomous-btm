const studioMeta=[
 ["hr","HR · Hire-to-Retire","Payroll integrity and workforce records","Payroll Control + HR Operations","Validate the employment and pay result with authorized HR records. Have Payroll determine entitlement, hold or recovery before closing the case."],
 ["procurement","Procurement · Purchase-to-Pay","Competition, awards and supplier spend","Procurement Integrity + Accounts Payable","Send evidence to Procurement Integrity for independent review. A similarity pattern is a lead requiring tender evidence and, where appropriate, specialist review."],
 ["finance","Finance · Record-to-Report","Journal integrity and audit evidence","Financial Controller + Internal Audit","Have an independent reviewer validate source evidence, accounting treatment and reporting effect before correction or escalation."],
 ["revenue","Revenue · Order-to-Cash","Order timing, billing and receivables","Revenue Accounting + Sales Operations","Review commercial terms and recognition requirements, document the decision, then assess any close or disclosure effect."],
 ["supply-chain","Supply Chain · Inventory and Fulfillment","Inventory, provenance and custody","Inventory Control + Logistics","Reconcile the physical goods, system movement and carrier or supplier evidence. Route exceptions to the stock or logistics owner."],
 ["esg","ESG · Sustainability and Disclosures","Measurement, claims and investment statements","Sustainability Lead + Compliance","Ask the reporting or claims owner to validate lineage and material limitations. Have independent Compliance review any correction before publication."],
 ["cx","Customer Experience · Feedback and Resolution","Review integrity, resolutions and refunds","Customer Operations + Compliance","Have an independent reviewer validate the customer journey, original evidence and any remediation or communications."],
 ["it","IT · Change and Access Management","Offboarding, privileged access and changes","Security Operations + IT Service Owner","Use read-only audit analytics. Route corroborated events through authorized Security Operations or Identity Governance and retain the investigation decision."],
 ["master-data","Master Data · Supplier and Beneficiary Integrity","Vendor identity, payment instructions and first use","Master Data Steward + Treasury","Have an independent approver verify identity or beneficiary via an established channel. Treasury owns the payment release decision."]
];
const auditStatus={
 S:"Sentencing record",P:"Guilty plea",V:"Conviction record",C:"Charges or allegations",
 R:"Regulatory or court finding",O:"Order, undertaking or settlement",A:"Audit or official recovery record",H:"Historical order set aside"
};
const auditTools={
 "SAP Signavio":["Process Intelligence · event log, variants, SIGNAL and dashboards","https://help.sap.com/docs/signavio-process-intelligence/user-guide/custom-process-analysis"],
 "Celonis":["Process Intelligence · related objects, event sequences and exceptions","https://www.celonis.com/insights/topics/what-is-process-mining"],
 "ARIS":["Process Mining · conformance against a reference model","https://docs.aris.com/latest/ypm-apm/en-us/537585-perform-a-process-conformance-check.html"],
 "UiPath":["Process Mining and Action Center · exceptions and human decision tasks","https://docs.uipath.com/process-mining/automation-cloud/latest/user-guide/action-center-tasks-dashboard"]
};
// Platform and source data are selected by the type of control. Each case supplies its own decision rule.
const auditPatterns={
 identity:["Celonis","Employment, onboarding evidence, employee identifier, payee, bank-account token, payroll result","One case per employment and pay run. Link identity, payroll and payee objects using controlled keys."],
 exit:["SAP Signavio","Approved separation, effective date, replication status, earning type, service dates, result version and bank-release event","Build a case per employment and payroll run. Use a case-level SIGNAL result with review-required, approved-exception, clear and data-gap outcomes."],
 time:["SAP Signavio","Scheduled shift, clock or timesheet entry, approval, payroll result and revision history","Build a worker-by-period event log and compare recorded durations, approval sequence and pay results."],
 tax:["Celonis","Payroll register, tax return, remittance, insurer declaration and reconciliation","Join pay-run and reporting-period objects to compare payroll, liabilities and submitted declarations."],
 change:["ARIS","Change request, record before/after, approver, effective date, payroll result and release record","Model request → approval → application → payroll. Compare target and observed sequences, then confirm actual before/after values."],
 bid:["Celonis","Tender, bid, bidder, bid date, bid amount, award and verified relationship data where available","Keep tender, bidder and award as related objects. Compare repeated participation and award patterns with like-for-like tenders."],
 invoice:["Celonis","Contract or order, delivery/service acceptance, invoice line, party identifier, payment or receivable","Join order, invoice and fulfillment objects at line level. Separate missing evidence and duplicate joins from true exceptions."],
 conflict:["ARIS","Supplier ownership or disclosure, sign-offs, tender decision, approver role and override evidence","Model independent review and conflict handling in BPMN. Compare observed award paths with the approved process."],
 journal:["SAP Signavio","Journal lines, poster, approval timestamp, supporting account, source document and close calendar","Build one case per journal. Query approval exceptions, unusual account combinations and period-end entries."],
 estimate:["SAP Signavio","Estimate or accrual version, supporting assumptions, calculation, journal and approval","Use a case per estimate and close period. Filter to material changes and compare release or adjustment against approval."],
 evidence:["UiPath","Document inventory, confirmation channels, evidence receipt dates, approvals and exceptions","Use authorized document retrieval to assemble an evidence packet, then route missing or inconsistent confirmations for review."],
 filing:["ARIS","Entity, statutory deadline, close checklist, sign-off, filed version and filing receipt","Model due date, preparation, approval and submission. Compare recorded dates and evidence to the expected workflow."],
 cutoff:["SAP Signavio","Order creation, signed terms, requested date, actual dispatch, posting date, period and change history","Build an order/item event log. Compare requested, actual and recognized dates across period boundaries."],
 recognition:["ARIS","Contract terms, performance obligation, fulfillment, customer acceptance and revenue posting","Model required performance and recognition steps. Compare actual event order and escalate recognition before evidence."],
 channel:["Celonis","Order, distributor inventory, shipments, returns, sell-through and incentives","Analyze distributor, shipment and return objects together. Compare quarter-end behavior and follow-on returns or concessions."],
 circular:["Celonis","Buy and sell orders, counterparty links, deliveries, invoices and payments","Connect reciprocal trading objects and examine circular relationships with limited net cash or independent fulfillment."],
 stock:["SAP Signavio","SKU or serial, stock movement, physical count, adjustment reason, user and dispatch evidence","Use a serial or item-location event log. Compare stock movements to count results and approval records."],
 custody:["Celonis","Shipment, package, authorized carrier, dispatch, handoff and consignee receipt","Trace the custody chain across package and shipment objects. Highlight gaps and conflicts for independent review."],
 authenticity:["UiPath","Supplier authorization, purchase order, lot or serial, inspection, intake and release record","Collect approved supplier and inspection evidence. Send unmatched lots to a human quality reviewer for disposition."],
 return:["Celonis","Sale, serial, original delivery, return inspection and replacement case","Link sale, return and item objects and compare original identity with inspection and replacement events."],
 measure:["SAP Signavio","Source reading, sample, permit scope, report version, manual edit and approval","Build one case per measurement or compliance submission. Compare raw values, changes and submitted results."],
 claim:["ARIS","Published claim, product or business scope, substantiation, reviewer and revision history","Model evidence collection and required approval before publication. Compare the actual publication path and substantiation records."],
 fund:["Celonis","Marketing statement, investment universe, security, holdings, screen result and policy exception","Link holdings and marketed screening rules. Trace direct and indirect exposure through reviewed coverage decisions."],
 review:["SAP Signavio","Review submission, reviewer type, product or order, moderation decision, publication and change history","Map submission → validation → publication. Compare outcomes by segment and documented moderation reason."],
 refund:["UiPath","Order, consent, cancellation or complaint, redress decision, refund and settlement confirmation","Assemble chronology from approved systems and route missing or delayed refunds to a human service reviewer."],
 complaint:["SAP Signavio","Complaint receipt, priority, evidence, decision reason, closure, reopening and redress","Build complaint variants and cycle-time measures. Compare closure paths and assess evidence of fair resolution."],
 offboard:["ARIS","Effective separation date, account inventory, entitlement removal, device return and authorized access logs","Model exit → revocation → independent verification. Compare revocation timing and check post-exit activity through approved logs."],
 changealert:["SAP Signavio","Authorized change ticket, approval, deployment or privileged event timestamp, environment and review record","Compare authorized change events with production activity and surface unmatched deployment or post-exit changes."],
 access:["UiPath","Approved access inventory, identity reviews, MFA coverage, security events and review outcome","Collect authorized evidence read-only and route discrepancies to Security Operations for controlled review."],
 beneficiary:["Celonis","Vendor or counterparty identity, approved beneficiary token, payment instruction, change approval and cleared payment","Join beneficiary, counterparty, invoice and payment objects. Compare changed or first-use beneficiaries with verified master records."],
 vendor:["ARIS","Vendor onboarding request, identity or registration, approval, receiving or service evidence, and first payment","Model maker-checker approval, independent verification and first-use checks. Compare actual pathways to the reference."]
};
