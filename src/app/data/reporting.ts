export const reportingNavItems = [
  {
    title: "Overview",
    description: "Cross-report summary and recent activity",
    href: "/reporting",
  },
  {
    title: "Activity Reports",
    description: "Submissions, fill metrics, and response speed",
    href: "/reporting/activity",
  },
  {
    title: "Data Exchange / Export",
    description: "Operational extracts and delivery history",
    href: "/reporting/export",
  },
  {
    title: "Financial Summaries",
    description: "Revenue, outstanding balance, and payment timing",
    href: "/reporting/financial",
  },
] as const;

export const reportingOverviewCards = [
  {
    title: "Total Submissions",
    value: "287",
    supporting: "Current reporting period",
    trend: "+12% vs prior period",
  },
  {
    title: "Fill Rate",
    value: "58.5%",
    supporting: "Across active requisitions",
    trend: "+2.8 pts from last quarter",
  },
  {
    title: "Outstanding Balance",
    value: "$27.4K",
    supporting: "Open invoices across 8 facilities",
    trend: "-6% month over month",
  },
  {
    title: "Average Days To Payment",
    value: "18.5",
    supporting: "Rolling 90 day average",
    trend: "2.3 days faster",
  },
] as const;

export const reportingRecentActivity = [
  {
    type: "Report",
    title: "Activity Reports refreshed",
    detail: "Last 90 days, all specialties",
    timestamp: "Today, 8:15 AM",
    owner: "Account Manager",
  },
  {
    type: "Export",
    title: "Submissions export generated",
    detail: "CSV with 287 records",
    timestamp: "Yesterday, 4:42 PM",
    owner: "Recruiter",
  },
  {
    type: "Report",
    title: "Financial summary shared",
    detail: "Q1 summary delivered to leadership",
    timestamp: "Yesterday, 10:10 AM",
    owner: "Director of Operations",
  },
  {
    type: "Export",
    title: "Invoice detail extract expired",
    detail: "Re-generate download link if needed",
    timestamp: "Mar 29, 2:05 PM",
    owner: "System",
  },
] as const;

export const activityTrendData = [
  { month: "Oct", submissions: 78, accepted: 45, placed: 32 },
  { month: "Nov", submissions: 92, accepted: 58, placed: 41 },
  { month: "Dec", submissions: 85, accepted: 52, placed: 38 },
  { month: "Jan", submissions: 105, accepted: 68, placed: 49 },
  { month: "Feb", submissions: 98, accepted: 63, placed: 45 },
  { month: "Mar", submissions: 112, accepted: 75, placed: 54 },
] as const;

export const timeToSubmitData = [
  { bucket: "Week 1", avgHours: 18.2 },
  { bucket: "Week 2", avgHours: 16.4 },
  { bucket: "Week 3", avgHours: 14.8 },
  { bucket: "Week 4", avgHours: 15.1 },
] as const;

export const facilityPerformance = [
  {
    facility: "St. Mary's Hospital",
    specialtyMix: "ICU, ER, Med Surg",
    submissions: 64,
    acceptanceRate: 66,
    fillRate: 59,
    avgTimeToSubmit: "12.6h",
  },
  {
    facility: "Valley Medical Center",
    specialtyMix: "PT, OT, Med Surg",
    submissions: 51,
    acceptanceRate: 61,
    fillRate: 57,
    avgTimeToSubmit: "14.1h",
  },
  {
    facility: "Metro General Hospital",
    specialtyMix: "L&D, ER",
    submissions: 46,
    acceptanceRate: 69,
    fillRate: 61,
    avgTimeToSubmit: "13.4h",
  },
  {
    facility: "Children's Hospital",
    specialtyMix: "Peds, NICU",
    submissions: 39,
    acceptanceRate: 63,
    fillRate: 55,
    avgTimeToSubmit: "15.8h",
  },
] as const;

export const exportPackages = [
  {
    id: "submissions",
    title: "Submissions Export",
    category: "Operations",
    description: "Status, feedback, compliance, and turnaround data for each submission.",
    formats: ["CSV", "Excel"],
    delivery: "On demand",
    fields: [
      "Professional Name",
      "Job Title",
      "Facility",
      "Status",
      "Submitted Date",
      "Compliance %",
      "Feedback",
    ],
  },
  {
    id: "professionals",
    title: "Professional Database",
    category: "People",
    description: "Candidate records, specialties, availability, and credential readiness.",
    formats: ["CSV", "Excel"],
    delivery: "On demand",
    fields: [
      "Professional",
      "Primary Specialty",
      "Compact State",
      "Availability",
      "Credential Status",
      "Last Submission",
    ],
  },
  {
    id: "assignments",
    title: "Assignment History",
    category: "Operations",
    description: "Placement history, extension activity, and assignment outcomes.",
    formats: ["CSV", "Excel"],
    delivery: "Daily snapshot",
    fields: [
      "Professional",
      "Facility",
      "Unit",
      "Start Date",
      "End Date",
      "Extension",
      "Status",
    ],
  },
  {
    id: "invoices",
    title: "Invoice & Payment Detail",
    category: "Finance",
    description: "Invoices, remittance status, and payment timing history.",
    formats: ["CSV", "Excel", "PDF"],
    delivery: "Daily snapshot",
    fields: [
      "Invoice #",
      "Assignment",
      "Bill Period",
      "Invoiced Amount",
      "Status",
      "Paid Date",
    ],
  },
] as const;

export const exportHistory = [
  {
    fileName: "submissions_last-90-days_2026-04-01.csv",
    package: "Submissions Export",
    format: "CSV",
    recordCount: 287,
    generatedAt: "Today, 9:10 AM",
    requestedBy: "Account Manager",
    status: "Ready",
  },
  {
    fileName: "professionals_compact-states_2026-03-31.xlsx",
    package: "Professional Database",
    format: "Excel",
    recordCount: 142,
    generatedAt: "Yesterday, 3:44 PM",
    requestedBy: "Recruiter",
    status: "Ready",
  },
  {
    fileName: "invoice-detail_q1-2026_2026-03-30.pdf",
    package: "Invoice & Payment Detail",
    format: "PDF",
    recordCount: 106,
    generatedAt: "Mar 30, 11:05 AM",
    requestedBy: "Finance Lead",
    status: "Expiring Soon",
  },
  {
    fileName: "assignment-history_q1-2026_2026-03-28.xlsx",
    package: "Assignment History",
    format: "Excel",
    recordCount: 89,
    generatedAt: "Mar 28, 5:26 PM",
    requestedBy: "Account Manager",
    status: "Expired",
  },
] as const;

export const financialTrendData = [
  { month: "Oct", invoiced: 145200, paid: 142800, outstanding: 2400 },
  { month: "Nov", invoiced: 168500, paid: 165100, outstanding: 3400 },
  { month: "Dec", invoiced: 152300, paid: 148900, outstanding: 3400 },
  { month: "Jan", invoiced: 178600, paid: 174200, outstanding: 4400 },
  { month: "Feb", invoiced: 165400, paid: 160900, outstanding: 4500 },
  { month: "Mar", invoiced: 189700, paid: 182300, outstanding: 7400 },
] as const;

export const paymentTimingData = [
  { range: "0-15 days", count: 45, percentage: 42 },
  { range: "16-30 days", count: 38, percentage: 36 },
  { range: "31-45 days", count: 18, percentage: 17 },
  { range: "46+ days", count: 5, percentage: 5 },
] as const;

export const agingBuckets = [
  { label: "Current (0-30 days)", amount: 18450, tone: "green" },
  { label: "30-60 days", amount: 6200, tone: "amber" },
  { label: "60-90 days", amount: 1850, tone: "orange" },
  { label: "90+ days", amount: 900, tone: "red" },
] as const;

export const topRevenueProfessionals = [
  {
    name: "Sarah Johnson, RN",
    facility: "St. Mary's Hospital",
    ytdRevenue: 124500,
    avgWeekly: 4250,
    activeAssignments: 2,
  },
  {
    name: "Michael Chen, RN",
    facility: "Valley Medical Center",
    ytdRevenue: 118200,
    avgWeekly: 3950,
    activeAssignments: 3,
  },
  {
    name: "James Wilson, RN",
    facility: "Metro General Hospital",
    ytdRevenue: 112800,
    avgWeekly: 4100,
    activeAssignments: 2,
  },
  {
    name: "Emily Rodriguez, LPN",
    facility: "Children's Hospital",
    ytdRevenue: 89400,
    avgWeekly: 2950,
    activeAssignments: 2,
  },
] as const;
