# Payroll Discrepancy Tours

The SuccessLabs Academy prototype guides a Signavio implementation consultant and the payroll operations team through audit test AT-HR-1. Both tours use a fictional case in which a terminated employee still receives regular earnings because replication failed. A later payroll run is a screening signal. Earnings coverage, entitlement approval, result version, feed health and Finance payment status determine the outcome.

Sources reviewed on 4 December 2026 were the supplied NotebookLM process-intelligence mind map, the [existing Payroll BPMN replay](https://nbnayak88.github.io/autonomous-btm/learning/signavio-continuous-assurance/demo/#hr-payroll-bpmn), and SAP Help. The replay contributes the system handoffs, the delayed and synchronized paths, and the pre-release control opportunity. The mind map informs connections, extraction, case/event modeling, SIGNAL, dashboards, permissions, insights and workflows. The tours use original workspace illustrations and synthetic records. SAP Help links accompany product-specific steps. No SAP tenant was configured by the tours.

## Visitor Journey

1. Choose HR (hire-to-retire) in the [demo](https://nbnayak88.github.io/autonomous-btm/learning/signavio-continuous-assurance/demo/) and open [BUILD Tour](https://nbnayak88.github.io/autonomous-btm/learning/signavio-continuous-assurance/demo/#hr-payroll-build) or [Ops/Run Tour](https://nbnayak88.github.io/autonomous-btm/learning/signavio-continuous-assurance/demo/#hr-payroll-ops). The Payroll BPMN link opens the corresponding replay.
2. Select Start Tour. Previous and Next move one position. The chapter selector jumps to the chapter’s first position. The counter shows position, and the header bar shows document scroll position.
3. At decision checks, select a response and review immediate feedback. The tour’s reading position and decision feedback do not count as a mastery score.
4. Select Finish Tour for the handoff summary. Review Final Step returns to the last position. Restart Tour starts from the first position and clears responses. The completion panel links to the companion tour.
5. To adapt this for another control, keep the role and case grain explicit, give each step a system, action, visible example and verification checkpoint, and pair build evidence with the operator’s decision and closure evidence.


## BUILD Tour

| Position | Chapter | Guided action | Workspace evidence | Status |
| --- | --- | --- | --- | --- |
| 1 | Define The Control 1/2 | Agree On The Payroll Decision | Case · EMP-X104 · REG-2026-12A | Original |
| 2 | Define The Control 2/2 | Map The Source Handoffs | Employee Central · Effective exit + approval | Original |
| 3 | Connect And Extract 1/2 | Create The Connections | Learning source · Synthetic CSV or approved staged tables | Original |
| 4 | Connect And Extract 2/2 | Set Initial And Delta Loads | Initial window · Nov–Dec payroll periods, including exit history | Original |
| 5 | Build The Case And Event Log 1/3 | Create The Analysis And Case-Based Pipeline | c_caseid · EMP-X104&#124;IN-P1&#124;REG-2026-12A | Original |
| 6 | Build The Case And Event Log 2/3 | Create Data Views And Event Collectors | Collector output · c_caseid · activity · event timestamp | Original |
| 7 | Build The Case And Event Log 3/3 | Derive Rule Inputs And Data Quality | REVIEW_REQUIRED · Regular earnings cover post-exit service | Original |
| 8 | Configure Analysis And Workflow 1/4 | Publish The First Event Log | Expected case events · Exit Approved → Replication Failed → Payroll Calculated → FI Posted | Original |
| 9 | Configure Analysis And Workflow 2/4 | Build The SIGNAL Control | Query prerequisite · Case attribute control_status is published | Original |
| 10 | Configure Analysis And Workflow 3/4 | Build The Payroll Assurance Dashboard | Hero measurement · Review cases by payroll run | Original |
| 11 | Configure Analysis And Workflow 4/4 | Configure Roles And The Alert Workflow | Alert key · AT-HR-1&#124;EMP-X104&#124;IN-P1&#124;REG-2026-12A | Original |
| 12 | Prove The Control And Hand Over 1/2 | Run UAT Against Contrasting Cases | X104 · failed replication + Dec regular pay · REVIEW_REQUIRED | Original |
| 13 | Prove The Control And Hand Over 2/2 | Hand Over Before The First Live Run | Release evidence · Versioned config, UAT results, role and recipient sign-off | Original |

## Ops/Run Tour

| Position | Chapter | Guided action | Workspace evidence | Status |
| --- | --- | --- | --- | --- |
| 1 | Prepare The Shift 1/2 | Confirm The Payroll Clock | Run · IN-P1 · REG-2026-12A | Original |
| 2 | Prepare The Shift 2/2 | Verify Data Freshness | EC / ECP / Finance · Current for run | Original |
| 3 | Triage And Investigate 1/4 | Acknowledge The Alert | Ticket · PAY-0041 · AT-HR-1 | Original |
| 4 | Triage And Investigate 2/4 | Compare The Four Source Records | EC · Approved exit · 30 Nov | Original |
| 5 | Triage And Investigate 3/4 | Discriminate A Discrepancy From Entitlement | X104 · Confirmed regular-pay discrepancy for review | Original |
| 6 | Triage And Investigate 4/4 | Validate The Root Cause | Observed sequence · Exit Approved → Replication Failed → Payroll Calculated | Original |
| 7 | Contain And Recover 1/3 | Choose The Path By Release Status | Pending · Request hold through authorized payment owner | Original |
| 8 | Contain And Recover 2/3 | Correct And Revalidate | Replication evidence · R-104 retry acknowledged | Original |
| 9 | Contain And Recover 3/3 | Reconcile Payroll, Posting And Cash | Payroll · Expected regular post-exit amount removed | Original |
| 10 | Close And Improve 1/2 | Close The Incident With Evidence | PAY-0041 · Confirmed discrepancy · corrected before release (exercise outcome) | Original |
| 11 | Close And Improve 2/2 | Take The Preventive Action Into The Next Run | Owner · Integration · Replication-age alert and queue coverage | Original |

## SAP References

- [SAP Help · Extract source data](https://help.sap.com/docs/signavio-process-intelligence/user-guide/extracting-data-from-source-systems)
- [SAP Help · Data connections](https://help.sap.com/docs/signavio-process-intelligence/onboarding-and-data-integration-guide/management-of-customizable-data-connections)
- [SAP Help · Initial load](https://help.sap.com/docs/signavio-process-intelligence/onboarding-and-data-integration-guide/running-initial-load-extraction)
- [SAP Help · Case-based pipelines](https://help.sap.com/docs/signavio-process-intelligence/onboarding-and-data-integration-guide/data-configuration-in-case-based-pipelines)
- [SAP Help · Event collectors](https://help.sap.com/docs/signavio-process-intelligence/user-guide/creating-event-collector-and-defining-transformation-rules)
- [SAP Help · Create an analysis configuration](https://help.sap.com/docs/signavio-process-intelligence/user-guide/create-analysis-configuration)
- [SAP Help · Link analysis to pipeline](https://help.sap.com/docs/signavio-process-intelligence/onboarding-and-data-integration-guide/linking-analysis-configuration)
- [SAP Help · Analysis configuration settings](https://help.sap.com/docs/signavio-process-intelligence/user-guide/process-settings)
- [SAP Help · Custom process analysis](https://help.sap.com/docs/signavio-process-intelligence/user-guide/custom-process-analysis)
- [SAP Help · SIGNAL syntax](https://help.sap.com/docs/signavio-process-intelligence/signal-guide/syntax)
- [SAP Help · SIGNAL matching expressions](https://help.sap.com/docs/signavio-process-intelligence/signal-guide/matching-expressions)
- [SAP Help · Analysis workflows](https://help.sap.com/docs/signavio-process-intelligence/user-guide/5747c5f96dab10148cfcc70dfc2ca89e.html)
- [SAP Help · Manually run a pipeline](https://help.sap.com/docs/signavio-process-intelligence/user-guide/run-complete-data-pipeline)
