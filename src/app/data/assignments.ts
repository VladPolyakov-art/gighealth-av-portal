export type AssignmentLifecycle = "Upcoming" | "Active" | "Past";

export interface AssignmentRecord {
  id: string;
  assignmentId: string;
  lifecycle: AssignmentLifecycle;
  professionalId: string;
  professional: string;
  professionalAvatar: string;
  facility: string;
  unit: string;
  location: string;
  startDate: string;
  endDate: string;
  daysRemaining?: number;
  daysUntilStart?: number;
  status: "Onboarding" | "Confirmed" | "Pending Start" | "Active" | "Extended" | "Completed";
  extensionStatus?: "Pending" | "Accepted" | "Declined";
  schedule: string;
  guaranteedHours: string;
  managerContact: string;
  parkingInstructions: string;
  orientationDetails: string;
  rateCard: {
    billRate: string;
    overtimeRate: string;
    holidayRate: string;
    onCallRate: string;
    systemFees: string;
  };
  extensionOffers: Array<{
    dates: string;
    rate: string;
    status: "Pending" | "Accepted" | "Declined";
  }>;
  extensionHistory: string[];
  complianceHealth: Array<{
    name: string;
    status: "Valid" | "Expiring soon" | "Expired";
    expiry: string;
    note: string;
  }>;
}

export const assignments: AssignmentRecord[] = [
  {
    id: "asn-1001",
    assignmentId: "ASN-1001",
    lifecycle: "Upcoming",
    professionalId: "3",
    professional: "Emily Rodriguez",
    professionalAvatar: "ER",
    facility: "Metro General Hospital",
    unit: "Emergency Department",
    location: "Tampa, FL",
    startDate: "2026-04-08",
    endDate: "2026-07-01",
    daysUntilStart: 9,
    status: "Onboarding",
    schedule: "3x12 Nights, 19:00 - 07:00",
    guaranteedHours: "36 hrs / week",
    managerContact: "Nina Patel, ED Manager • (555) 218-9900",
    parkingInstructions: "South garage level 2 with badge validation at security.",
    orientationDetails: "Virtual compliance review on 2026-04-06, floor orientation on first shift.",
    rateCard: {
      billRate: "$98/hr",
      overtimeRate: "$147/hr",
      holidayRate: "$162/hr",
      onCallRate: "$18/hr",
      systemFees: "Gig fee 4.5% + local taxes",
    },
    extensionOffers: [],
    extensionHistory: ["Initial 13-week contract pending start"],
    complianceHealth: [
      {
        name: "Florida RN License",
        status: "Valid",
        expiry: "11/2026",
        note: "Cleared for assignment start.",
      },
      {
        name: "Flu Vaccination",
        status: "Expiring soon",
        expiry: "04/2026",
        note: "Refresh required before second month on site.",
      },
    ],
  },
  {
    id: "asn-1002",
    assignmentId: "ASN-1002",
    lifecycle: "Upcoming",
    professionalId: "5",
    professional: "Jessica Martinez",
    professionalAvatar: "JM",
    facility: "Children's Hospital",
    unit: "Pediatric Stepdown",
    location: "Chicago, IL",
    startDate: "2026-04-15",
    endDate: "2026-07-08",
    daysUntilStart: 16,
    status: "Confirmed",
    schedule: "4x12 Days, 07:00 - 19:00",
    guaranteedHours: "48 hrs / week",
    managerContact: "Luis Romero, Pediatric Ops • (555) 411-2200",
    parkingInstructions: "Lot C permit issued after first-day badge pickup.",
    orientationDetails: "On-site onboarding begins 06:00 on 2026-04-15.",
    rateCard: {
      billRate: "$101/hr",
      overtimeRate: "$151.50/hr",
      holidayRate: "$167/hr",
      onCallRate: "$20/hr",
      systemFees: "Gig fee 4.5% + local taxes",
    },
    extensionOffers: [],
    extensionHistory: ["Initial 13-week contract confirmed"],
    complianceHealth: [
      {
        name: "Illinois RN License",
        status: "Valid",
        expiry: "02/2027",
        note: "Verified at onboarding.",
      },
      {
        name: "PALS",
        status: "Valid",
        expiry: "09/2026",
        note: "Current through full contract term.",
      },
    ],
  },
  {
    id: "asn-1003",
    assignmentId: "ASN-1003",
    lifecycle: "Active",
    professionalId: "6",
    professional: "Robert Kim",
    professionalAvatar: "RK",
    facility: "Coastal Healthcare",
    unit: "Pulmonary",
    location: "San Diego, CA",
    startDate: "2026-02-01",
    endDate: "2026-04-26",
    daysRemaining: 27,
    status: "Active",
    extensionStatus: "Pending",
    schedule: "3x12 Nights, 19:00 - 07:00",
    guaranteedHours: "36 hrs / week",
    managerContact: "Haley Brooks, Pulmonary Manager • (555) 932-1100",
    parkingInstructions: "Night-shift staff park in visitor garage after 18:00.",
    orientationDetails: "Completed orientation 2026-02-01. Badge access active.",
    rateCard: {
      billRate: "$110/hr",
      overtimeRate: "$165/hr",
      holidayRate: "$182/hr",
      onCallRate: "$24/hr",
      systemFees: "Gig fee 4.5% + RT credential tax",
    },
    extensionOffers: [
      {
        dates: "2026-04-27 to 2026-05-25",
        rate: "$114/hr",
        status: "Pending",
      },
    ],
    extensionHistory: ["Initial 13-week contract"],
    complianceHealth: [
      {
        name: "California RT License",
        status: "Valid",
        expiry: "01/2027",
        note: "No action required.",
      },
      {
        name: "Fit Test",
        status: "Expiring soon",
        expiry: "04/2026",
        note: "Refresh within 14 days to avoid pull from floor.",
      },
    ],
  },
  {
    id: "asn-1004",
    assignmentId: "ASN-1004",
    lifecycle: "Active",
    professionalId: "1",
    professional: "Sarah Johnson",
    professionalAvatar: "SJ",
    facility: "Memorial Hospital",
    unit: "Stepdown",
    location: "Dallas, TX",
    startDate: "2026-01-15",
    endDate: "2026-04-10",
    daysRemaining: 11,
    status: "Extended",
    extensionStatus: "Accepted",
    schedule: "3x12 Nights, 19:00 - 07:00",
    guaranteedHours: "36 hrs / week",
    managerContact: "Alex Rees, Unit Director • (555) 555-0198",
    parkingInstructions: "Use employee lot east entrance; QR code sent by facility.",
    orientationDetails: "Orientation completed. Mid-contract check-in due this week.",
    rateCard: {
      billRate: "$95/hr",
      overtimeRate: "$142.50/hr",
      holidayRate: "$156/hr",
      onCallRate: "$16/hr",
      systemFees: "Gig fee 4.5% + payroll tax recovery",
    },
    extensionOffers: [
      {
        dates: "2026-04-11 to 2026-05-09",
        rate: "$99/hr",
        status: "Accepted",
      },
    ],
    extensionHistory: [
      "Initial 13-week contract",
      "4-week extension accepted on 2026-03-25",
    ],
    complianceHealth: [
      {
        name: "Texas RN License",
        status: "Valid",
        expiry: "10/2027",
        note: "Current through extension term.",
      },
      {
        name: "Vaccination Record",
        status: "Expiring soon",
        expiry: "04/2026",
        note: "Refresh before the final 14 days of assignment.",
      },
    ],
  },
  {
    id: "asn-1005",
    assignmentId: "ASN-1005",
    lifecycle: "Past",
    professionalId: "2",
    professional: "Michael Chen",
    professionalAvatar: "MC",
    facility: "St. Mary's Hospital",
    unit: "Imaging",
    location: "Phoenix, AZ",
    startDate: "2025-10-01",
    endDate: "2025-12-24",
    status: "Completed",
    schedule: "4x10 Days, 08:00 - 18:00",
    guaranteedHours: "40 hrs / week",
    managerContact: "Rachel Dean, Imaging Ops • (555) 201-4400",
    parkingInstructions: "Permit closed after contract completion.",
    orientationDetails: "Completed contract successfully with positive exit review.",
    rateCard: {
      billRate: "$88/hr",
      overtimeRate: "$132/hr",
      holidayRate: "$145/hr",
      onCallRate: "$0/hr",
      systemFees: "Gig fee 4.5% + local taxes",
    },
    extensionOffers: [
      {
        dates: "2025-12-25 to 2026-01-21",
        rate: "$90/hr",
        status: "Declined",
      },
    ],
    extensionHistory: [
      "Initial 13-week contract",
      "4-week extension declined on 2025-12-10",
    ],
    complianceHealth: [
      {
        name: "ARRT Certification",
        status: "Valid",
        expiry: "11/2026",
        note: "Stayed compliant through contract completion.",
      },
    ],
  },
];

export function getAssignmentsByLifecycle(lifecycle: AssignmentLifecycle) {
  return assignments.filter((assignment) => assignment.lifecycle === lifecycle);
}

export function getAssignmentById(id: string | undefined) {
  return assignments.find((assignment) => assignment.id === id);
}
