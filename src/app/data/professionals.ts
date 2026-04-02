export type ProfessionalAvailability = "Available" | "On Assignment" | "Unavailable";

export interface ProfessionalRecord {
  id: string;
  name: string;
  specialty: string;
  location: string;
  availability: ProfessionalAvailability;
  compliance: number;
  activeSubmissions: number;
  email: string;
  phone: string;
  address: string;
  yearsExperience: number;
  npiNumber: string;
  summary: string;
  stateLicenses: string[];
  certifications: string[];
  currentAssignment?: {
    facility: string;
    unit: string;
    shift: string;
    startDate: string;
    endDate: string;
    billRate: string;
  };
  submissionsHistory: Array<{
    facility: string;
    role: string;
    submittedOn: string;
    status: string;
    note: string;
  }>;
  assignmentsHistory: Array<{
    facility: string;
    unit: string;
    startDate: string;
    endDate: string;
    note: string;
  }>;
  documents: Array<{
    name: string;
    category: string;
    status: "Valid" | "Needs update" | "Pending";
    expiry: string;
    note: string;
  }>;
}

export const professionals: ProfessionalRecord[] = [
  {
    id: "1",
    name: "Sarah Johnson",
    specialty: "ICU RN",
    location: "Dallas, TX",
    availability: "Available",
    compliance: 100,
    activeSubmissions: 4,
    email: "sarah.johnson@email.com",
    phone: "(555) 123-4567",
    address: "123 Healthcare Dr, Dallas, TX 75201",
    yearsExperience: 8,
    npiNumber: "1012345678",
    summary:
      "Clinician with strong progressive care background, compact RN license, and rapid onboarding readiness for high-priority travel needs.",
    stateLicenses: ["Texas RN License", "Compact RN Privilege"],
    certifications: ["BLS", "ACLS", "NIHSS"],
    currentAssignment: {
      facility: "Memorial Hospital",
      unit: "Stepdown",
      shift: "3x12 Nights",
      startDate: "2026-04-15",
      endDate: "2026-07-15",
      billRate: "$95/hr",
    },
    submissionsHistory: [
      {
        facility: "St. Mary's Hospital",
        role: "Travel RN - ICU",
        submittedOn: "2026-03-22",
        status: "Interview",
        note: "Strong ICU references and flexible start timing.",
      },
      {
        facility: "Metro General",
        role: "Stepdown RN",
        submittedOn: "2026-03-11",
        status: "Declined",
        note: "Client wanted current ICU-only contract depth.",
      },
    ],
    assignmentsHistory: [
      {
        facility: "Mercy Medical Center",
        unit: "Telemetry",
        startDate: "2025-08-01",
        endDate: "2025-12-01",
        note: "Completed with positive feedback and rehire eligibility.",
      },
    ],
    documents: [
      {
        name: "Texas RN License",
        category: "Licensure",
        status: "Valid",
        expiry: "10/2027",
        note: "Ready for compact-state submissions.",
      },
      {
        name: "Vaccination Record",
        category: "Health",
        status: "Needs update",
        expiry: "04/2026",
        note: "Flu vaccine expires this month.",
      },
    ],
  },
  {
    id: "2",
    name: "Michael Chen",
    specialty: "Radiologic Tech",
    location: "Phoenix, AZ",
    availability: "On Assignment",
    compliance: 96,
    activeSubmissions: 2,
    email: "michael.chen@email.com",
    phone: "(555) 222-1122",
    address: "84 Desert Ave, Phoenix, AZ 85001",
    yearsExperience: 6,
    npiNumber: "1012345679",
    summary:
      "Radiologic technologist with trauma-center experience, strong compliance, and reliable assignment stability.",
    stateLicenses: ["Arizona Rad Tech License"],
    certifications: ["ARRT", "BLS"],
    currentAssignment: {
      facility: "Valley Medical Center",
      unit: "Imaging",
      shift: "4x10 Days",
      startDate: "2026-02-01",
      endDate: "2026-05-20",
      billRate: "$88/hr",
    },
    submissionsHistory: [],
    assignmentsHistory: [],
    documents: [
      {
        name: "ARRT Certification",
        category: "Certification",
        status: "Valid",
        expiry: "11/2026",
        note: "Current and verified.",
      },
    ],
  },
  {
    id: "3",
    name: "Emily Rodriguez",
    specialty: "ER RN",
    location: "Tampa, FL",
    availability: "Available",
    compliance: 92,
    activeSubmissions: 6,
    email: "emily.rodriguez@email.com",
    phone: "(555) 444-9988",
    address: "45 Harbor Blvd, Tampa, FL 33602",
    yearsExperience: 7,
    npiNumber: "1012345680",
    summary:
      "Fast-paced ER clinician with travel history, strong adaptability, and active interest in new starts.",
    stateLicenses: ["Florida RN License"],
    certifications: ["BLS", "ACLS", "TNCC"],
    submissionsHistory: [],
    assignmentsHistory: [],
    documents: [],
  },
  {
    id: "4",
    name: "David Thompson",
    specialty: "Surgical Tech",
    location: "Boise, ID",
    availability: "Unavailable",
    compliance: 81,
    activeSubmissions: 0,
    email: "david.thompson@email.com",
    phone: "(555) 310-1111",
    address: "900 River Rd, Boise, ID 83702",
    yearsExperience: 5,
    npiNumber: "1012345681",
    summary:
      "Experienced surgical technologist currently unavailable for new starts until contract review is complete.",
    stateLicenses: [],
    certifications: ["BLS"],
    submissionsHistory: [],
    assignmentsHistory: [],
    documents: [],
  },
  {
    id: "5",
    name: "Jessica Martinez",
    specialty: "Stepdown RN",
    location: "Chicago, IL",
    availability: "Available",
    compliance: 74,
    activeSubmissions: 3,
    email: "jessica.martinez@email.com",
    phone: "(555) 220-4561",
    address: "77 Fulton St, Chicago, IL 60607",
    yearsExperience: 9,
    npiNumber: "1012345682",
    summary:
      "Senior progressive care nurse with strong placement history who needs document refresh before urgent submissions.",
    stateLicenses: ["Illinois RN License"],
    certifications: ["BLS", "ACLS"],
    submissionsHistory: [],
    assignmentsHistory: [],
    documents: [
      {
        name: "Vaccination Record",
        category: "Health",
        status: "Needs update",
        expiry: "03/2026",
        note: "Needs current booster confirmation.",
      },
    ],
  },
  {
    id: "6",
    name: "Robert Kim",
    specialty: "Respiratory Therapist",
    location: "San Diego, CA",
    availability: "On Assignment",
    compliance: 100,
    activeSubmissions: 1,
    email: "robert.kim@email.com",
    phone: "(555) 918-2200",
    address: "81 Pacific Way, San Diego, CA 92101",
    yearsExperience: 10,
    npiNumber: "1012345683",
    summary:
      "High-acuity respiratory therapist with clean compliance profile and strong extension history.",
    stateLicenses: ["California RT License"],
    certifications: ["BLS", "ACLS", "NRP"],
    submissionsHistory: [],
    assignmentsHistory: [],
    documents: [],
  },
];

export function getProfessionalById(id: string | undefined) {
  return professionals.find((professional) => professional.id === id);
}
