export type PerformanceMetric = {
  name: string;
  metric: string;
  targetLabel: string;
  currentLabel: string;
  score: number;
  targetScore: number;
  trend: "up" | "down" | "stable";
  trendLabel: string;
  needsImprovement?: boolean;
};

export type ScoreTrendPoint = {
  month: string;
  score: number;
};

export type SLAMetric = {
  name: string;
  target: string;
  current: string;
  status: "meeting" | "risk" | "breach";
};

export type SLAViolation = {
  id: string;
  professional: string;
  job: string;
  category: string;
  overdue: string;
  severity: "high" | "medium" | "low";
  owner: string;
};

export const performanceMetrics: PerformanceMetric[] = [
  {
    name: "Submission Quality",
    metric: "% accepted",
    targetLabel: "85%",
    currentLabel: "92%",
    score: 92,
    targetScore: 85,
    trend: "up",
    trendLabel: "+3 pts",
  },
  {
    name: "Fill Rate",
    metric: "% filled positions",
    targetLabel: "75%",
    currentLabel: "78%",
    score: 78,
    targetScore: 75,
    trend: "up",
    trendLabel: "+2 pts",
  },
  {
    name: "Compliance Rate",
    metric: "% compliant at start",
    targetLabel: "95%",
    currentLabel: "95%",
    score: 95,
    targetScore: 95,
    trend: "stable",
    trendLabel: "0 pts",
  },
  {
    name: "Time-to-Submit",
    metric: "Avg days",
    targetLabel: "< 3 days",
    currentLabel: "3.2 days",
    score: 68,
    targetScore: 82,
    trend: "down",
    trendLabel: "-4 pts",
    needsImprovement: true,
  },
  {
    name: "Cancellation Rate",
    metric: "% cancelled",
    targetLabel: "< 5%",
    currentLabel: "4.1%",
    score: 88,
    targetScore: 85,
    trend: "up",
    trendLabel: "+1 pt",
  },
];

export const overallScore = 84;

export const scoreTrend: ScoreTrendPoint[] = [
  { month: "May", score: 71 },
  { month: "Jun", score: 73 },
  { month: "Jul", score: 74 },
  { month: "Aug", score: 76 },
  { month: "Sep", score: 77 },
  { month: "Oct", score: 79 },
  { month: "Nov", score: 80 },
  { month: "Dec", score: 81 },
  { month: "Jan", score: 82 },
  { month: "Feb", score: 83 },
  { month: "Mar", score: 84 },
  { month: "Apr", score: 84 },
];

export const slaMetrics: SLAMetric[] = [
  {
    name: "Interview Response Time",
    target: "< 24 hrs",
    current: "18 hrs",
    status: "meeting",
  },
  {
    name: "Offer Acceptance Speed",
    target: "< 48 hrs",
    current: "42 hrs",
    status: "meeting",
  },
  {
    name: "Credential Verification",
    target: "< 72 hrs",
    current: "61 hrs",
    status: "risk",
  },
  {
    name: "Rejection Rate",
    target: "< 25%",
    current: "22%",
    status: "meeting",
  },
];

export const slaViolations: SLAViolation[] = [
  {
    id: "sla-1",
    professional: "Robert Taylor",
    job: "Travel RN - Oncology",
    category: "Credential Verification",
    overdue: "48 hrs",
    severity: "high",
    owner: "Compliance Team",
  },
  {
    id: "sla-2",
    professional: "Sarah Johnson",
    job: "Travel RN - ICU",
    category: "Interview Response",
    overdue: "12 hrs",
    severity: "medium",
    owner: "Recruiter",
  },
  {
    id: "sla-3",
    professional: "Emily Rodriguez",
    job: "Physical Therapist",
    category: "Document Accuracy",
    overdue: "6 hrs",
    severity: "low",
    owner: "Credentialing",
  },
];

export const rejectionReasons = [
  { reason: "Incomplete Documentation", count: 12, percentage: 35 },
  { reason: "Experience Mismatch", count: 8, percentage: 24 },
  { reason: "Credential Issues", count: 7, percentage: 21 },
  { reason: "Availability Conflict", count: 5, percentage: 15 },
  { reason: "Other", count: 2, percentage: 5 },
];

export const tierBenefits = [
  {
    benefit: "Job Distribution Priority",
    tier1: "First",
    tier2: "Second",
    tier3: "Third",
  },
  {
    benefit: "Access to Premium Jobs",
    tier1: "Yes",
    tier2: "Limited",
    tier3: "No",
  },
  {
    benefit: "Rate Visibility",
    tier1: "Full",
    tier2: "Partial",
    tier3: "None",
  },
  {
    benefit: "Required Score",
    tier1: ">=85",
    tier2: "65-84",
    tier3: "<65",
  },
];

export const currentTier = "Tier 2";

export const improvementActions = [
  {
    title: "Reduce time-to-submit lag",
    detail: "Bring average first submit below 3 days to recover the biggest scoring gap.",
    impact: "Required for Tier 1",
  },
  {
    title: "Increase fill rate on hard-to-fill jobs",
    detail: "Focus recruiter response on ICU, Oncology, and weekend assignments where conversion is lagging.",
    impact: "+2 score potential",
  },
  {
    title: "Protect compliance at start",
    detail: "Keep Day 1 compliance above 95% to avoid sliding back toward Tier 3 thresholds.",
    impact: "Defensive metric",
  },
];
