export type TimecardStatus =
  | "Draft"
  | "Submitted"
  | "Approved"
  | "Rejected"
  | "Processed";

export type TimeEntryDay = {
  dayLabel: string;
  date: string;
  clockIn: string;
  breakWindows: Array<{
    breakOut: string;
    breakIn: string;
  }>;
  clockOut: string;
  breakDuration: string;
  regularHours: number;
  overtimeHours: number;
  notes: string;
};

export type TimecardRecord = {
  id: string;
  assignmentId: string;
  professionalId: string;
  professionalName: string;
  professionalAvatar: string;
  specialty: string;
  facility: string;
  unit: string;
  weekEnding: string;
  payPeriod: string;
  breakPairs: number;
  status: TimecardStatus;
  totalHours: number;
  totalRegularHours: number;
  totalOvertimeHours: number;
  source: "Manual Entry" | "Kronos Import";
  rejectionReason?: string;
  correctionNote?: string;
  approvalNote?: string;
  submittedBy: string;
  submittedAt: string;
  days: TimeEntryDay[];
};

export const timecards: TimecardRecord[] = [
  {
    id: "TC-2026-1042",
    assignmentId: "ASN-1004",
    professionalId: "prof-004",
    professionalName: "David Park",
    professionalAvatar: "DP",
    specialty: "Respiratory Therapist",
    facility: "Coastal Healthcare",
    unit: "Pulmonary",
    weekEnding: "03/29/2026",
    payPeriod: "03/23/2026 - 03/29/2026",
    breakPairs: 1,
    status: "Draft",
    totalHours: 38,
    totalRegularHours: 36,
    totalOvertimeHours: 2,
    source: "Manual Entry",
    submittedBy: "Amanda Meyer",
    submittedAt: "03/29/2026 5:08 PM",
    days: [
      {
        dayLabel: "Mon",
        date: "03/23",
        clockIn: "07:00",
        breakWindows: [{ breakOut: "12:00", breakIn: "12:30" }],
        clockOut: "19:30",
        breakDuration: "30m",
        regularHours: 12,
        overtimeHours: 0,
        notes: "Unit floated to ICU for final 4 hours.",
      },
      {
        dayLabel: "Tue",
        date: "03/24",
        clockIn: "07:00",
        breakWindows: [{ breakOut: "12:15", breakIn: "12:45" }],
        clockOut: "19:30",
        breakDuration: "30m",
        regularHours: 12,
        overtimeHours: 0,
        notes: "",
      },
      {
        dayLabel: "Wed",
        date: "03/25",
        clockIn: "07:00",
        breakWindows: [{ breakOut: "12:05", breakIn: "12:35" }],
        clockOut: "21:30",
        breakDuration: "30m",
        regularHours: 12,
        overtimeHours: 2,
        notes: "Stayed late for high census coverage.",
      },
      {
        dayLabel: "Thu",
        date: "03/26",
        clockIn: "",
        breakWindows: [{ breakOut: "", breakIn: "" }],
        clockOut: "",
        breakDuration: "0m",
        regularHours: 0,
        overtimeHours: 0,
        notes: "Off",
      },
      {
        dayLabel: "Fri",
        date: "03/27",
        clockIn: "",
        breakWindows: [{ breakOut: "", breakIn: "" }],
        clockOut: "",
        breakDuration: "0m",
        regularHours: 0,
        overtimeHours: 0,
        notes: "Off",
      },
      {
        dayLabel: "Sat",
        date: "03/28",
        clockIn: "",
        breakWindows: [{ breakOut: "", breakIn: "" }],
        clockOut: "",
        breakDuration: "0m",
        regularHours: 0,
        overtimeHours: 0,
        notes: "Off",
      },
      {
        dayLabel: "Sun",
        date: "03/29",
        clockIn: "",
        breakWindows: [{ breakOut: "", breakIn: "" }],
        clockOut: "",
        breakDuration: "0m",
        regularHours: 0,
        overtimeHours: 0,
        notes: "Off",
      },
    ],
  },
  {
    id: "TC-2026-1037",
    assignmentId: "ASN-1002",
    professionalId: "prof-002",
    professionalName: "Jennifer Lopez",
    professionalAvatar: "JL",
    specialty: "Travel RN - ER",
    facility: "Metro General Hospital",
    unit: "Emergency Department",
    weekEnding: "03/29/2026",
    payPeriod: "03/23/2026 - 03/29/2026",
    breakPairs: 2,
    status: "Rejected",
    totalHours: 36,
    totalRegularHours: 36,
    totalOvertimeHours: 0,
    source: "Kronos Import",
    rejectionReason: "Missing second meal break on 03/24 and no correction note attached.",
    correctionNote: "Need to confirm extra half-shift coverage with charge nurse before resubmission.",
    submittedBy: "Amanda Meyer",
    submittedAt: "03/28/2026 4:18 PM",
    days: [
      {
        dayLabel: "Mon",
        date: "03/23",
        clockIn: "11:00",
        breakWindows: [
          { breakOut: "15:00", breakIn: "15:30" },
          { breakOut: "18:30", breakIn: "19:00" },
        ],
        clockOut: "23:30",
        breakDuration: "60m",
        regularHours: 11.5,
        overtimeHours: 0,
        notes: "Imported from Kronos.",
      },
      {
        dayLabel: "Tue",
        date: "03/24",
        clockIn: "11:00",
        breakWindows: [
          { breakOut: "15:05", breakIn: "15:35" },
          { breakOut: "", breakIn: "" },
        ],
        clockOut: "23:30",
        breakDuration: "30m",
        regularHours: 12,
        overtimeHours: 0,
        notes: "Second break omitted in source punch data.",
      },
      {
        dayLabel: "Wed",
        date: "03/25",
        clockIn: "11:00",
        breakWindows: [
          { breakOut: "15:00", breakIn: "15:30" },
          { breakOut: "18:45", breakIn: "19:15" },
        ],
        clockOut: "23:30",
        breakDuration: "60m",
        regularHours: 11.5,
        overtimeHours: 0,
        notes: "",
      },
      {
        dayLabel: "Thu",
        date: "03/26",
        clockIn: "",
        breakWindows: [
          { breakOut: "", breakIn: "" },
          { breakOut: "", breakIn: "" },
        ],
        clockOut: "",
        breakDuration: "0m",
        regularHours: 0,
        overtimeHours: 0,
        notes: "Off",
      },
      {
        dayLabel: "Fri",
        date: "03/27",
        clockIn: "11:00",
        breakWindows: [
          { breakOut: "15:00", breakIn: "15:30" },
          { breakOut: "18:30", breakIn: "19:00" },
        ],
        clockOut: "23:30",
        breakDuration: "60m",
        regularHours: 11,
        overtimeHours: 0,
        notes: "",
      },
      {
        dayLabel: "Sat",
        date: "03/28",
        clockIn: "",
        breakWindows: [
          { breakOut: "", breakIn: "" },
          { breakOut: "", breakIn: "" },
        ],
        clockOut: "",
        breakDuration: "0m",
        regularHours: 0,
        overtimeHours: 0,
        notes: "Off",
      },
      {
        dayLabel: "Sun",
        date: "03/29",
        clockIn: "",
        breakWindows: [
          { breakOut: "", breakIn: "" },
          { breakOut: "", breakIn: "" },
        ],
        clockOut: "",
        breakDuration: "0m",
        regularHours: 0,
        overtimeHours: 0,
        notes: "Off",
      },
    ],
  },
  {
    id: "TC-2026-1025",
    assignmentId: "ASN-1001",
    professionalId: "prof-001",
    professionalName: "Sarah Johnson",
    professionalAvatar: "SJ",
    specialty: "Travel RN - ICU",
    facility: "St. Mary's Hospital",
    unit: "Intensive Care Unit",
    weekEnding: "03/22/2026",
    payPeriod: "03/16/2026 - 03/22/2026",
    breakPairs: 1,
    status: "Submitted",
    totalHours: 36,
    totalRegularHours: 36,
    totalOvertimeHours: 0,
    source: "Manual Entry",
    submittedBy: "Amanda Meyer",
    submittedAt: "03/22/2026 6:14 PM",
    days: [],
  },
  {
    id: "TC-2026-1008",
    assignmentId: "ASN-0991",
    professionalId: "prof-006",
    professionalName: "Michael Chen",
    professionalAvatar: "MC",
    specialty: "Physical Therapist",
    facility: "Valley Medical Center",
    unit: "Orthopedics",
    weekEnding: "03/15/2026",
    payPeriod: "03/09/2026 - 03/15/2026",
    breakPairs: 1,
    status: "Approved",
    totalHours: 40,
    totalRegularHours: 40,
    totalOvertimeHours: 0,
    source: "Kronos Import",
    approvalNote: "Approved by Gig payroll for client billing.",
    submittedBy: "Amanda Meyer",
    submittedAt: "03/16/2026 8:02 AM",
    days: [],
  },
  {
    id: "TC-2026-0989",
    assignmentId: "ASN-0977",
    professionalId: "prof-007",
    professionalName: "Maria Garcia",
    professionalAvatar: "MG",
    specialty: "Travel RN - Pediatrics",
    facility: "Children's Hospital",
    unit: "Pediatric Care",
    weekEnding: "03/08/2026",
    payPeriod: "03/02/2026 - 03/08/2026",
    breakPairs: 1,
    status: "Processed",
    totalHours: 36,
    totalRegularHours: 36,
    totalOvertimeHours: 0,
    source: "Manual Entry",
    approvalNote: "Transferred to invoicing queue after payroll close.",
    submittedBy: "Amanda Meyer",
    submittedAt: "03/09/2026 9:45 AM",
    days: [],
  },
];

export function getTimecardById(id: string | undefined) {
  return timecards.find((timecard) => timecard.id === id);
}

export function getTimecardsByStatus(status: TimecardStatus) {
  return timecards.filter((timecard) => timecard.status === status);
}
