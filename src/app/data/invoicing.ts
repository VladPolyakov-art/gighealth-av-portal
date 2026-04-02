export type InvoiceStatus =
  | "Draft"
  | "Submitted"
  | "Approved"
  | "Disputed"
  | "Paid";

export type InvoiceRateType =
  | "Regular"
  | "OT"
  | "Double Time"
  | "Holiday"
  | "On-Call"
  | "Callback";

export type InvoiceLineItem = {
  id: string;
  professionalName: string;
  specialty: string;
  facility: string;
  shiftDate: string;
  rateType: InvoiceRateType;
  hours: number;
  payRate: number;
  amount: number;
};

export type InvoiceRecord = {
  id: string;
  avOrganization: string;
  avAddress: string;
  gigRemittanceAddress: string;
  period: string;
  billingPeriodLabel: string;
  professionalsCount: number;
  totalHours: number;
  totalAmount: number;
  status: InvoiceStatus;
  payoutDueDate: string;
  submittedDate?: string;
  confirmationTimestamp?: string;
  paymentDate?: string;
  paymentReference?: string;
  paymentMethod?: string;
  resolutionNote?: string;
  lineItems: InvoiceLineItem[];
};

export type PaymentRecord = {
  id: string;
  paymentDate: string;
  invoiceId: string;
  period: string;
  professionalsCovered: number;
  amountPaid: number;
  paymentMethod: string;
  referenceNumber: string;
};

export const invoices: InvoiceRecord[] = [
  {
    id: "AVP-2026-9021",
    avOrganization: "NorthStar Staffing",
    avAddress: "901 Market Street, Suite 700, Dallas, TX 75201",
    gigRemittanceAddress:
      "Gig Healthcare, 1201 Elm Street, Suite 2200, Dallas, TX 75270",
    period: "03/16/2026 - 03/22/2026",
    billingPeriodLabel: "03/16 - 03/22",
    professionalsCount: 4,
    totalHours: 464,
    totalAmount: 42580,
    status: "Submitted",
    payoutDueDate: "04/05/2026",
    submittedDate: "03/29/2026 10:42 AM",
    confirmationTimestamp: "03/29/2026 10:42 AM",
    lineItems: [
      {
        id: "li-9021-1",
        professionalName: "David Park",
        specialty: "Respiratory Therapist",
        facility: "Coastal Healthcare",
        shiftDate: "03/18/2026",
        rateType: "Regular",
        hours: 36,
        payRate: 62,
        amount: 2232,
      },
      {
        id: "li-9021-2",
        professionalName: "David Park",
        specialty: "Respiratory Therapist",
        facility: "Coastal Healthcare",
        shiftDate: "03/19/2026",
        rateType: "OT",
        hours: 2,
        payRate: 93,
        amount: 186,
      },
      {
        id: "li-9021-3",
        professionalName: "Jennifer Lopez",
        specialty: "Travel RN - ER",
        facility: "Metro General Hospital",
        shiftDate: "03/20/2026",
        rateType: "Regular",
        hours: 36,
        payRate: 68,
        amount: 2448,
      },
      {
        id: "li-9021-4",
        professionalName: "Jennifer Lopez",
        specialty: "Travel RN - ER",
        facility: "Metro General Hospital",
        shiftDate: "03/21/2026",
        rateType: "On-Call",
        hours: 8,
        payRate: 16,
        amount: 128,
      },
    ],
  },
  {
    id: "AVP-2026-9020",
    avOrganization: "Pulse Clinical",
    avAddress: "4881 Camelback Road, Phoenix, AZ 85018",
    gigRemittanceAddress:
      "Gig Healthcare, 1201 Elm Street, Suite 2200, Dallas, TX 75270",
    period: "03/16/2026 - 03/22/2026",
    billingPeriodLabel: "03/16 - 03/22",
    professionalsCount: 2,
    totalHours: 188,
    totalAmount: 18240,
    status: "Approved",
    payoutDueDate: "04/03/2026",
    submittedDate: "03/29/2026 09:18 AM",
    confirmationTimestamp: "03/29/2026 09:18 AM",
    lineItems: [
      {
        id: "li-9020-1",
        professionalName: "Michael Chen",
        specialty: "Physical Therapist",
        facility: "Valley Medical Center",
        shiftDate: "03/18/2026",
        rateType: "Regular",
        hours: 40,
        payRate: 58,
        amount: 2320,
      },
      {
        id: "li-9020-2",
        professionalName: "Michael Chen",
        specialty: "Physical Therapist",
        facility: "Valley Medical Center",
        shiftDate: "03/19/2026",
        rateType: "Holiday",
        hours: 8,
        payRate: 87,
        amount: 696,
      },
    ],
  },
  {
    id: "AVP-2026-9019",
    avOrganization: "NurseBridge",
    avAddress: "77 Peachtree Street, Atlanta, GA 30303",
    gigRemittanceAddress:
      "Gig Healthcare, 1201 Elm Street, Suite 2200, Dallas, TX 75270",
    period: "03/09/2026 - 03/15/2026",
    billingPeriodLabel: "03/09 - 03/15",
    professionalsCount: 6,
    totalHours: 690,
    totalAmount: 64905,
    status: "Disputed",
    payoutDueDate: "03/31/2026",
    submittedDate: "03/28/2026 04:26 PM",
    resolutionNote:
      "Gig Billing reviewed the disputed holiday multiplier and will reissue the draft with corrected callback line items.",
    lineItems: [
      {
        id: "li-9019-1",
        professionalName: "Sarah Johnson",
        specialty: "Travel RN - ICU",
        facility: "St. Mary's Hospital",
        shiftDate: "03/12/2026",
        rateType: "Regular",
        hours: 36,
        payRate: 65,
        amount: 2340,
      },
      {
        id: "li-9019-2",
        professionalName: "Sarah Johnson",
        specialty: "Travel RN - ICU",
        facility: "St. Mary's Hospital",
        shiftDate: "03/13/2026",
        rateType: "Callback",
        hours: 6,
        payRate: 98,
        amount: 588,
      },
    ],
  },
  {
    id: "AVP-2026-9018",
    avOrganization: "NorthStar Staffing",
    avAddress: "901 Market Street, Suite 700, Dallas, TX 75201",
    gigRemittanceAddress:
      "Gig Healthcare, 1201 Elm Street, Suite 2200, Dallas, TX 75270",
    period: "03/09/2026 - 03/15/2026",
    billingPeriodLabel: "03/09 - 03/15",
    professionalsCount: 3,
    totalHours: 132,
    totalAmount: 11870,
    status: "Draft",
    payoutDueDate: "03/30/2026",
    lineItems: [
      {
        id: "li-9018-1",
        professionalName: "David Park",
        specialty: "Respiratory Therapist",
        facility: "Coastal Healthcare",
        shiftDate: "03/10/2026",
        rateType: "Regular",
        hours: 36,
        payRate: 62,
        amount: 2232,
      },
      {
        id: "li-9018-2",
        professionalName: "Emily Rodriguez",
        specialty: "LPN",
        facility: "University Medical Center",
        shiftDate: "03/11/2026",
        rateType: "Regular",
        hours: 32,
        payRate: 44,
        amount: 1408,
      },
    ],
  },
  {
    id: "AVP-2026-9017",
    avOrganization: "Prime Allied",
    avAddress: "241 Harbor Drive, Tampa, FL 33602",
    gigRemittanceAddress:
      "Gig Healthcare, 1201 Elm Street, Suite 2200, Dallas, TX 75270",
    period: "03/02/2026 - 03/08/2026",
    billingPeriodLabel: "03/02 - 03/08",
    professionalsCount: 5,
    totalHours: 505,
    totalAmount: 46220,
    status: "Paid",
    payoutDueDate: "03/25/2026",
    submittedDate: "03/10/2026 08:32 AM",
    confirmationTimestamp: "03/10/2026 08:32 AM",
    paymentDate: "03/24/2026",
    paymentReference: "ACH-884209",
    paymentMethod: "ACH",
    lineItems: [
      {
        id: "li-9017-1",
        professionalName: "Maria Garcia",
        specialty: "Travel RN - Pediatrics",
        facility: "Children's Hospital",
        shiftDate: "03/04/2026",
        rateType: "Regular",
        hours: 36,
        payRate: 61,
        amount: 2196,
      },
    ],
  },
];

export const payments: PaymentRecord[] = invoices
  .filter((invoice) => invoice.status === "Paid")
  .map((invoice) => ({
    id: `pay-${invoice.id.toLowerCase()}`,
    paymentDate: invoice.paymentDate ?? "",
    invoiceId: invoice.id,
    period: invoice.period,
    professionalsCovered: invoice.professionalsCount,
    amountPaid: invoice.totalAmount,
    paymentMethod: invoice.paymentMethod ?? "ACH",
    referenceNumber: invoice.paymentReference ?? "",
  }));

export function getInvoiceById(id: string | undefined) {
  return invoices.find((invoice) => invoice.id === id);
}
