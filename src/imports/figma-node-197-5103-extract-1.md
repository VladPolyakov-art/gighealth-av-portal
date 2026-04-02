# AV Portal Build Spec for Figma Make

Source Figma page: `GigHealth - Brendan Tobolski` / node `197:5103`

Source URL: https://www.figma.com/design/im0l44GIlb9YoEChj4JCxQ/GigHealth---Brendan-Tobolski?node-id=197-5103

Supporting source of truth: `Gig_Healthcare_PRD_Full_v1.1.md`

## Purpose

Use this file as a structured build spec for generating the Affiliate Vendor Portal in Figma Make.

This document is intentionally focused on the AV Portal only. It translates the extracted Figma note cards and the PRD into direct screen-building instructions.

## Build Rules

- Build only the Affiliate Vendor Portal at `av.gighealth.com`.
- Keep all product copy in English only.
- Do not introduce Client VMS screens or Client VMS navigation.
- Treat the listed screens, navigation, actions, and states as required scope.
- Prefer concrete operational UI over abstract dashboards.
- Reuse shared components across screens instead of inventing different patterns per page.
- Preserve the AV terminology exactly: Job Feed, Submissions, Professionals, Assignments, Timekeeping, Invoicing, Performance & SLA, Documents, Messaging.

## Roles

### AV Recruiter

- Works jobs, submissions, professionals, assignments, documents, and messages.
- Sees only their own operational records by default.
- Cannot see sensitive financial or agency-wide strategic data unless explicitly allowed.

### AV Account Manager

- Oversees all agency records.
- Can see agency-level performance, invoicing, payment, and broader messaging context.
- Can access manager-level or finance-level views where defined.

## AV Portal Scope

Build the following screens and related detail flows:

- `AV-DASH-01` Vendor Dashboard
- `AV-JOB-01` Job Feed
- `AV-SUB-01` Submission Dashboard
- `AV-SUB-02` Create Submission
- `AV-SUB-03` Submission Detail
- `AV-SUB-04` Submission Rules Reference
- `AV-PROF-01` Candidate Database
- `AV-ASN-01` Assignments List
- `AV-TIME-01` Time Capture
- `AV-INV-01` Invoice Dashboard
- `AV-INV-02` Invoice Detail
- `AV-INV-03` Invoice Dispute
- `AV-INV-04` Payment History
- `AV-PERF-01` Performance Scorecard
- `AV-PERF-02` SLA Tracking
- `AV-PERF-03` Distribution Tier Status
- `AV-DOC-01` Document Library
- `AV-MSG-01` Message Inbox
- `AV-RPT-01` Activity Reports
- `AV-RPT-02` Data Exchange / Export
- `AV-RPT-03` Financial Summaries
- `AV-SET-01` Vendor Profile
- `AV-SET-02` Coverage Settings
- `AV-SET-03` Rate Cards
- `AV-SET-04` Notification Preferences
- `AV-USR-01` Vendor User List
- `AV-USR-02` Add/Edit Vendor User
- `AV-USR-03` Vendor Role Management

## Navigation Map

Source: `Gig_Healthcare_PRD_Full_v1.1.md`, section `2.2 AV Portal Navigation`

### Primary Sidebar Navigation

- Dashboard: `/dashboard`
- Job Feed: `/jobs`
- Submissions: `/submissions`
- Professionals: `/professionals`
- Assignments: `/assignments`
- Timekeeping: `/timekeeping`
- Invoicing: `/invoicing`
- Performance & SLA: `/performance`
- Documents: `/documents`
- Messaging: `/messaging`
- Reporting: `/reporting`
- Settings: `/settings`
- Manage Users: `/admin/users`

### Badge Logic

- Job Feed: show count of new job distributions.
- Submissions: show count of submissions with new feedback.
- Messaging: show unread message count.
- Timekeeping: show count of timecards requiring attention.

### Global Header Expectations

- Left: Gig Healthcare logo.
- Right: user or vendor identity area and account access.
- Keep header simple and secondary to the left navigation.

## Route Contract

These routes should exist as actual pages or nested screens in the Make build. Do not leave navigation items pointing to missing routes.

- `/dashboard`
- `/jobs`
- `/submissions`
- `/submissions/create`
- `/submissions/:id`
- `/professionals`
- `/assignments`
- `/timekeeping`
- `/invoicing`
- `/invoicing/:id`
- `/invoicing/disputes/:id`
- `/invoicing/payments`
- `/performance`
- `/performance/sla`
- `/performance/tier`
- `/documents`
- `/messaging`
- `/reporting`
- `/reporting/activity`
- `/reporting/export`
- `/reporting/financial`
- `/settings`
- `/settings/profile`
- `/settings/coverage`
- `/settings/rates`
- `/settings/notifications`
- `/admin/users`
- `/admin/users/new`
- `/admin/users/:id/edit`
- `/admin/roles`

### Sidebar Rendering Rule

- Do not render a sidebar item unless its destination route exists in the current build.
- If a sidebar item is a section hub, it must open a valid landing page and expose its child screens.
- `Reporting`, `Settings`, and `Manage Users` are required parts of the AV Portal scope and should not point to placeholders or `404` screens.

## Primary User Flows

### Flow 1: Job to Submission

- Recruiter opens Job Feed.
- Recruiter filters and selects a job.
- Recruiter starts Submit Candidate flow.
- System opens Create Submission.
- Recruiter completes candidate selection, submission details, and compliance checklist.
- Recruiter submits.
- New record appears in Submission Dashboard.

### Flow 2: Submission to Assignment

- Recruiter monitors Submission Dashboard.
- Recruiter opens Submission Detail.
- Recruiter responds to feedback, uploads missing compliance documents, and follows status timeline.
- Candidate reaches offer and placement stages.
- Record appears in Assignments List as Upcoming, then Active.

### Flow 3: Assignment to Timekeeping to Invoicing

- Recruiter or manager opens Timekeeping for an active professional.
- Timecard is entered or imported.
- Timecard is submitted and approved.
- Approved timecards generate invoices.
- Managers review Invoice Dashboard and Invoice Detail.
- Disputes, if needed, are created from Invoice Detail.
- Final disbursements appear in Payment History.

### Flow 4: Performance and Tier Improvement

- Account manager reviews Performance Scorecard.
- Manager investigates SLA Tracking violations.
- Manager reviews Distribution Tier Status and improvement guidance.
- Operational changes are made to improve tier and job access.

### Flow 5: Reporting and Admin

- Account manager opens Reporting to review activity metrics, exports, and financial summaries.
- Manager opens Settings to maintain vendor profile, coverage, rate cards, and notifications.
- Manager opens Manage Users to maintain team accounts and role permissions.

## Shared Components

Source: `Gig_Healthcare_PRD_Full_v1.1.md`, section `2.3 Global UI Components`

### Data Tables

- Sortable column headers.
- Column visibility toggle.
- Row actions in a three-dot menu.
- Pagination with `10 / 25 / 50 / 100`.
- Left-side bulk-select checkboxes where relevant.
- Search and filter bar above table.
- Export actions for CSV, Excel, and PDF where relevant.
- Empty state with message and primary CTA.

### Filter Bar

- Horizontal filter chips.
- `Filters` button opens advanced filter panel.
- Active filter count.
- `Clear All` action.
- Preserve filters within the active module.

### Drawers and Modals

- Right drawer for detail views and quick edits.
- Center modal for confirmations and destructive actions.
- Full-screen modal for complex multi-step creation flows.

### Toasts

- Bottom-right placement.
- Types: success, error, warning, info.
- Auto-dismiss after 5 seconds, except persistent errors.

### Badges and Status Indicators

- Use clear color-coded badges for status, risk, expiration, and workflow stage.
- Use counters only where urgency or queue size matters.
- Prefer explicit labels over icon-only meanings.

## Required Global States

Apply these states consistently across AV screens where relevant:

- Loading
- Empty
- Error
- Read-only
- Success confirmation
- Overdue
- Expiring soon
- Rejected
- Pending review
- Approved
- Filled or closed

## Screen Inventory

Each screen below is written as direct build guidance for Figma Make.

### AV-DASH-01 Vendor Dashboard

#### Purpose

Agency home screen focused on current opportunities, active revenue, and urgent actions.

#### Layout

- Top row of five summary metric cards.
- Main content area with large recent activity feed.
- Right-side performance summary or score widget.
- Quick action buttons near top or in right rail.

#### Required Data Blocks

- Active Job Distributions
- Open Submissions
- Pending Offers
- Active Assignments
- Upcoming Starts
- Performance score snapshot
- SLA trend direction
- Recent activity feed with job alerts, status updates, compliance flags, and feedback

#### Primary Actions

- Browse Jobs
- Submit Candidate
- View Invoices

#### States and Rules

- Recruiters can see operational metrics and activity.
- Performance score details may be reduced for recruiter role.
- Activity feed should emphasize last 30 days.

### AV-JOB-01 Job Feed

#### Purpose

High-speed job inbox for finding viable opportunities and starting submissions.

#### Layout

- Filter bar above a dense data table.
- Row-based table with status dots and inline actions.

#### Required Columns

- Status
- Job Title
- Req ID
- Facility
- Unit
- Bill Rate
- Start Date
- Duration
- Positions Total / Remaining
- Submission Deadline

#### Filters

- Specialty
- Location
- Status

#### Primary Actions

- Open Job Detail
- Submit Candidate

#### States and Rules

- Status states: New, Viewed, Submitted, Filled.
- Default sort: newest first.
- Submit action is disabled when deadline passed, submission limit reached, or job is filled.
- Job visibility is affected by distribution tier.

### AV-SUB-01 Submission Dashboard

#### Purpose

Primary operational list for tracking all candidate submissions.

#### Layout

- Top tab bar for workflow stages.
- High-density table below.

#### Tabs

- All
- Pending Review
- Shortlisted
- Offered
- Placed
- Declined/Withdrawn

#### Required Columns

- Candidate Name
- Job and Facility
- Status Badge
- Compliance Percentage
- Feedback Badge

#### Primary Actions

- Message
- Withdraw
- View

#### States and Rules

- Recruiters see only their own submissions.
- Account managers can see agency-wide submissions.
- New client feedback should surface as a bright attention state.
- Pending Review items older than 48 hours can be flagged.

### AV-SUB-02 Create Submission

#### Purpose

Multi-step form for creating a valid candidate submission package.

#### Layout

- Full-screen modal or dedicated focused page.
- Clear multi-step progression.
- Persistent summary of job and candidate context.

#### Required Sections

- Candidate Selection
- Submission Details
- Compliance Checklist
- Review & Submit

#### Required Inputs

- Search existing professional
- Add new professional
- Available Start Date
- Expected Pay Rate
- Resume Upload
- Submission Notes
- Required compliance document slots

#### Primary Actions

- Save Draft
- Submit

#### States and Rules

- Submit remains disabled until all required items are complete.
- Show duplicate submission alert when candidate already exists for same job.
- Missing required inputs must be highlighted clearly.

### AV-SUB-03 Submission Detail

#### Purpose

Single-submission command center for status, communication, compliance, and audit history.

#### Layout

- Left summary sidebar.
- Right tabbed content area.

#### Left Summary

- Candidate identity
- Status badge
- Compliance ring
- Submitted date
- Expected start date
- Assignment end date when applicable

#### Right Tabs

- Overview
- Compliance
- Status Timeline
- Messages

#### Additional Section

- Feedback and decisioning area with rating and comments.

#### States and Rules

- Messages and compliance can become read-only for declined or closed files.
- Timeline must read as audit history, not a generic activity list.
- Compliance updates should visibly change current review state.

### AV-SUB-04 Submission Rules Reference

#### Purpose

Reference screen for facility and job-specific submission requirements.

#### Layout

- Search and filter controls at top.
- Structured rules sections below.

#### Required Sections

- Rule Search & Filter
- Global Submission Requirements
- Compliance & Onboarding Timelines
- Vendor Tier Logic

#### Rules Content

- Mandatory documents
- Resume standards
- Experience minimums
- Submission windows
- Onboarding lead time
- Background and drug-screen validity
- Distribution tier
- Submission limit per requisition

#### States and Rules

- AV users view only; no editing controls.
- This screen should read like an operational policy library.

### AV-PROF-01 Candidate Database

#### Purpose

Agency talent pool with search, readiness, and compliance visibility.

#### Layout

- Filter bar above a table.
- Primary CTA to add a professional.

#### Required Columns

- Name and Avatar
- Specialty
- Location
- Availability
- Compliance Progress
- Active Submissions

#### Filters

- Global search
- Specialty
- Availability
- Compliance level

#### Primary Actions

- Add Professional
- Edit Profile
- Submit to Job
- Message

#### States and Rules

- Availability states: Available, On Assignment, Unavailable.
- Database is private to the agency.
- Compliance and availability should update in real time when related records change.

### AV-ASN-01 Assignments List

#### Purpose

Roster of placed professionals across onboarding, active work, and completed history.

#### Layout

- Top lifecycle tabs.
- Table or list view with strong status indicators.

#### Tabs

- Upcoming
- Active
- Past

#### Required Data

- Professional
- Facility
- Unit
- Start Date
- End Date
- Days Remaining
- Extension Status
- Assignment Status

#### Primary Actions

- Confirm Start
- Manage Extension
- View Detail

#### States and Rules

- Days Remaining should become visually urgent when low.
- Automatic transitions move records across lifecycle tabs.
- Missing start confirmation should be treated as alert state.

### AV-TIME-01 Time Capture

#### Purpose

Weekly time entry and validation surface for active assignments.

#### Layout

- Top context selector bar.
- Weekly 7-row timecard grid.
- Action bar below or above grid.

#### Required Inputs and Outputs

- Professional selector
- Week ending selector
- Daily date labels
- Clock In
- Clock Out
- Break deduction
- Regular hours total
- Overtime total
- Daily notes

#### Primary Actions

- Import from Kronos
- Save Draft
- Submit Timecard

#### States and Rules

- Invalid time logic must block save or submit.
- Read-only state after deadline expiration.
- Rate behavior should be assignment-aware.

### AV-INV-01 Invoice Dashboard

#### Purpose

Agency financial dashboard for invoice status and receivables tracking.

#### Layout

- Top summary cards.
- Status tabs.
- Financial table.

#### Summary Cards

- Total Pending
- Total Approved
- Total Paid
- Overdue

#### Tabs

- Pending
- Submitted
- Approved
- Disputed
- Paid
- All

#### Required Columns

- Invoice Number
- Professional
- Period
- Amount
- Status
- Due Date

#### Primary Actions

- View
- Dispute
- Download PDF

#### States and Rules

- Overdue needs high-visibility treatment.
- Access is limited to billing or account-management permissions.
- Invoices originate from approved timecards only.

### AV-INV-02 Invoice Detail

#### Purpose

Read-only audit view for one invoice.

#### Layout

- Header summary block.
- Line-item breakdown table.
- Linked timecard reference.

#### Required Data

- Invoice Number
- Status
- Billing Period
- Invoice Date
- Due Date
- Payment Date
- Gross Total
- Service Type
- Quantity
- Rate
- Line Total
- Adjustments / Expenses

#### Primary Actions

- Download PDF
- Dispute

#### States and Rules

- Keep this screen read-only.
- Make fee transparency explicit if fees exist.
- Support direct jump to original timecard context.

### AV-INV-03 Invoice Dispute

#### Purpose

Structured financial dispute workflow.

#### Layout

- Form first.
- After submit, same screen can transition into case view.

#### Required Inputs

- Dispute Reason
- Expected Value
- Description of Issue
- Supporting Documentation

#### Required Case View Data

- Dispute Status
- Messaging Thread
- Invoice reference
- Variance between current and expected amount

#### Primary Actions

- Submit Dispute
- Cancel Dispute
- Print Dispute Summary

#### States and Rules

- Filing dispute moves invoice to disputed state and suspends payment flow.
- Disputes are time-limited.
- Supporting documentation should feel mandatory and prominent.

### AV-INV-04 Payment History

#### Purpose

Ledger-style view of actual payments sent to the agency.

#### Layout

- Payment history table with expandable or drill-down remittance detail.

#### Required Columns

- Payment Date
- Payment Reference
- Amount
- Payment Method
- Invoices Covered

#### Drill-Down Content

- Included invoices
- Included professionals
- Gross vs Net
- Discrepancy notes

#### Primary Actions

- Export CSV
- Export Excel

#### States and Rules

- Treat successful payments as immutable ledger records.
- This should feel like finance tooling, not recruiter tooling.

### AV-PERF-01 Performance Scorecard

#### Purpose

Agency performance reporting hub.

#### Layout

- Large overall gauge.
- Row of KPI cards.
- Trend chart below.

#### Required Metrics

- Overall Score
- Submission Quality
- Fill Rate
- Compliance Rate
- Time-to-Submit
- Cancellation Rate

#### States and Rules

- Show threshold bands clearly.
- This screen is manager-oriented.
- Use a 90-day rolling logic framing in labels or helper text.

### AV-PERF-02 SLA Tracking

#### Purpose

Operational deadline tracking and SLA violation management.

#### Layout

- Top SLA metric panels.
- Violations log below.
- Document accuracy section.

#### Required Metrics

- Interview Response Time
- Offer Acceptance Speed
- Credential Verification Window
- Rejection Rate
- Top Rejection Reasons
- Accuracy Target

#### Required Log Fields

- Professional or Job Identifier
- SLA Category
- Time Overdue
- Context Link

#### States and Rules

- Highlight urgent or breached SLA states clearly.
- Violations should be immediately actionable.
- This screen should explain both speed and document quality.

### AV-PERF-03 Distribution Tier Status

#### Purpose

Strategic screen explaining current tier and path to improvement.

#### Layout

- Current tier hero section.
- Tier comparison matrix.
- Improvement plan section.

#### Required Content

- Current tier
- Tier 1, Tier 2, Tier 3 descriptions
- Job priority differences
- Premium-job access
- Rate visibility
- Required score thresholds
- Target KPI holding agency back
- Recommended action
- Projected revenue upside

#### States and Rules

- Keep this screen analytical and strategic.
- Restrict it to leadership-oriented view assumptions.

### AV-DOC-01 Document Library

#### Purpose

Master compliance library for professional documents.

#### Layout

- Filter controls at top.
- Compliance status grid or table below.

#### Filters

- Professional Search
- Document Category
- Health Status

#### Required Columns

- Document Name
- Expiration Date
- Professional Name
- Health Status

#### Primary Actions

- Download
- Replace
- View

#### States and Rules

- Health states: Valid, Expiring, Expired.
- Expiring within 30 days must be visually distinct.
- Should support bulk compliance packet generation pattern.

### AV-MSG-01 Message Inbox

#### Purpose

Context-driven messaging hub tied to jobs and submissions.

#### Layout

- Tabs and search at top.
- Left conversation list.
- Right conversation preview or thread area.

#### Tabs

- All
- Unread
- Archived

#### Conversation Summary Fields

- Unread indicator
- Job ID
- Professional Name
- Last message snippet
- Relative timestamp

#### Primary Actions

- Mark as Read
- Archive
- Pin

#### States and Rules

- Threads should always retain operational context.
- Recruiters see only relevant threads by default.
- Managers can access broader agency view.
- Real-time updates are required.

### AV-RPT-01 Activity Reports

#### Purpose

Manager-facing reporting screen for submission, acceptance, fill, and speed metrics.

#### Layout

- Reporting header with date range controls and export actions.
- Top KPI cards.
- Trend and comparison charts below.
- Supporting summary table or breakdown section.

#### Required Metrics

- Total Submissions for selected period
- Acceptance Rate
- Fill Rate
- Average Time-to-Submit

#### Required Controls

- Date range filter
- Export to CSV
- Export to Excel

#### States and Rules

- This is account-manager oriented.
- Reporting should feel analytical and summary-driven rather than transactional.

### AV-RPT-02 Data Exchange / Export

#### Purpose

Operational export center for downloading vendor-side data extracts.

#### Layout

- Export cards or grouped table by export type.
- Filters and date range at top.
- Export history or recent downloads area below.

#### Required Export Groups

- Submission exports
- Professional exports
- Assignment exports
- Invoice and payment exports

#### Required Controls

- Date range
- Export format selector
- Generate export
- Download recent export

#### States and Rules

- Exports should feel admin-oriented and utility-focused.
- Show progress, generated, failed, and ready states clearly.

### AV-RPT-03 Financial Summaries

#### Purpose

Summary reporting for invoicing, revenue, outstanding balances, and payment timing.

#### Layout

- Top financial KPI cards.
- Monthly revenue chart.
- Supporting breakdown table below.

#### Required Metrics

- Total Invoiced
- Total Paid
- Outstanding Balance
- Average Days to Payment

#### States and Rules

- This screen is finance and account-manager oriented.
- Keep the visual language aligned with Invoicing and Payment History.

### AV-SET-01 Vendor Profile

#### Purpose

Primary settings screen for vendor organization identity and business profile.

#### Layout

- Settings header with section tabs or left-side local nav.
- Main form grouped into profile sections.

#### Required Fields

- Company Name
- Address
- Phone
- Website
- Logo
- Primary Contact
- W-9 / Tax Information

#### Primary Actions

- Save Changes

#### States and Rules

- This screen is manager-only.
- Form should feel administrative and persistent, not transactional.

### AV-SET-02 Coverage Settings

#### Purpose

Controls where and how the vendor wants to receive and work opportunities.

#### Layout

- Grouped settings form with multi-select controls and preference selectors.

#### Required Fields

- Geographic Coverage
- Specialties
- Job Types
- Minimum Assignment Duration
- Preferred Facilities

#### States and Rules

- Multi-select interactions must be clear and scannable.
- This screen directly affects job distribution relevance and should feel operationally important.

### AV-SET-03 Rate Cards

#### Purpose

Rate visibility and rate-card management for specialties and job types.

#### Layout

- Filter bar above a rate-card table.

#### Required Columns

- Specialty
- Job Type
- Bill Rate
- Vendor Rate
- Margin
- Status

#### States and Rules

- Vendor Rate and Margin may be hidden depending on contract terms.
- This screen should feel semi-financial and permission-sensitive.

### AV-SET-04 Notification Preferences

#### Purpose

Preference center for operational notifications and communication settings.

#### Layout

- Grouped notification categories with toggles and delivery methods.

#### Required Categories

- Job distribution alerts
- Submission feedback alerts
- Timekeeping alerts
- Invoice and payment alerts
- SLA or compliance alerts
- Messaging alerts

#### States and Rules

- Use clear on/off states with helper text.
- Keep this screen practical and settings-focused.

### AV-USR-01 Vendor User List

#### Purpose

Administrative user-management table for the vendor organization.

#### Layout

- Header with `Add User` CTA.
- Table below.

#### Required Columns

- Name
- Email
- Role
- Status
- Actions

#### Primary Actions

- Add User
- Edit User
- Activate / Deactivate

#### States and Rules

- Follow the same strong table pattern used across the AV Portal.
- This is manager-only and should feel like administrative tooling.

### AV-USR-02 Add/Edit Vendor User

#### Purpose

Form for creating and editing vendor-side user accounts.

#### Layout

- Centered form or right drawer depending on interaction pattern.

#### Required Fields

- Name
- Email
- Phone
- Role Selection

#### Primary Actions

- Save User
- Cancel

#### States and Rules

- Reuse form patterns from other administrative screens.
- Validation errors should be explicit and field-level.

### AV-USR-03 Vendor Role Management

#### Purpose

Permission management for vendor roles across AV modules.

#### Layout

- Role list or selector.
- Permission matrix table as the primary surface.

#### Required Modules in Matrix

- Dashboard
- Job Feed
- Submissions
- Professionals
- Assignments
- Timekeeping
- Invoicing
- Performance & SLA
- Documents
- Messaging
- Reporting
- Settings
- Manage Users

#### Required Permission Columns

- Toggle
- View
- Add
- Edit
- Delete

#### States and Rules

- Must follow CRUD matrix pattern.
- View-only invoicing should still allow visibility without dispute-management access.
- This screen is critical for Make because it completes the `Manage Users` area beyond just a user table.

## Visual Direction for Make

- Use a professional B2B healthcare staffing interface.
- Prioritize dense, operational layouts over marketing-style whitespace.
- Make tables, tabs, badges, and status chips the dominant visual language.
- Use consistent card sizes and grid alignment across dashboard metrics.
- Favor practical hierarchy: filters first, queues second, detail surfaces third.
- Use visible urgency treatment for overdue, expiring, disputed, rejected, and unread states.
- Reporting and admin screens should use the same design system as operational screens, not a different product language.

## What Make Should Not Invent

- Do not add Client VMS sections.
- Do not invent extra AV modules beyond the scope above.
- Do not create consumer-style social UI patterns.
- Do not replace operational table views with generic card galleries where table density is required.
- Do not rename core modules or statuses.
- Do not add Russian copy.
- Do not leave sidebar items wired to missing routes or placeholder `404` screens.

## Source Notes

- Navigation and shared-component requirements come from `Gig_Healthcare_PRD_Full_v1.1.md`.
- Screen-level requirements come from the extracted note cards on Figma node `197:5103`.
- This file is optimized for generation guidance, not for final product documentation.
