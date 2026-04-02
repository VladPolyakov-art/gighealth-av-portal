export type MessageThreadSummary = {
  id: string;
  unread: boolean;
  archived: boolean;
  referenceType: "Job" | "Submission";
  referenceId: string;
  professional: string;
  subject: string;
  lastMessage: string;
  timestamp: string;
  participant: string;
};

export type MessageEntry = {
  id: string;
  sender: string;
  sentAt: string;
  body: string;
  direction: "inbound" | "outbound";
  attachmentName?: string;
};

export type MessageThread = MessageThreadSummary & {
  entries: MessageEntry[];
};

export const messageThreads: MessageThread[] = [
  {
    id: "msg-1001",
    unread: true,
    archived: false,
    referenceType: "Job",
    referenceId: "REQ-2026-1234",
    professional: "Sarah Johnson",
    subject: "Interview Schedule Request",
    lastMessage: "We would like to schedule a phone interview with Sarah this week.",
    timestamp: "5 minutes ago",
    participant: "St. Mary's Hospital",
    entries: [
      {
        id: "entry-1",
        sender: "St. Mary's Hospital",
        sentAt: "Today, 9:12 AM",
        body:
          "We would like to schedule a phone interview with Sarah this week. She appears to be a strong fit for the ICU opening. Is she available Thursday or Friday afternoon?",
        direction: "inbound",
      },
      {
        id: "entry-2",
        sender: "Account Manager",
        sentAt: "Today, 9:18 AM",
        body:
          "Yes. Sarah is available Thursday or Friday afternoon and prefers Friday at 2 PM. Please confirm and we will coordinate the final schedule.",
        direction: "outbound",
      },
    ],
  },
  {
    id: "msg-1002",
    unread: true,
    archived: false,
    referenceType: "Submission",
    referenceId: "SUB-2026-2042",
    professional: "Emily Rodriguez",
    subject: "Documentation Update Required",
    lastMessage: "Please upload the updated ACLS certification before final review.",
    timestamp: "1 hour ago",
    participant: "Gig Compliance",
    entries: [
      {
        id: "entry-3",
        sender: "Gig Compliance",
        sentAt: "Today, 8:03 AM",
        body:
          "Please upload the updated ACLS certification before final review. The current copy on file expires before the assignment start date.",
        direction: "inbound",
        attachmentName: "credential-review-notes.pdf",
      },
    ],
  },
  {
    id: "msg-1003",
    unread: false,
    archived: false,
    referenceType: "Submission",
    referenceId: "SUB-2026-2019",
    professional: "Michael Chen",
    subject: "Offer Extended",
    lastMessage: "We are pleased to extend an offer to Michael for the PT role.",
    timestamp: "3 hours ago",
    participant: "Valley Medical Center",
    entries: [
      {
        id: "entry-4",
        sender: "Valley Medical Center",
        sentAt: "Today, 6:40 AM",
        body:
          "We are pleased to extend an offer to Michael for the PT role. Please confirm acceptance and start date by end of day.",
        direction: "inbound",
      },
      {
        id: "entry-5",
        sender: "Account Manager",
        sentAt: "Today, 7:05 AM",
        body:
          "Confirmed. Michael has accepted and is ready to proceed with onboarding and assignment prep.",
        direction: "outbound",
      },
    ],
  },
  {
    id: "msg-1004",
    unread: true,
    archived: false,
    referenceType: "Job",
    referenceId: "REQ-2026-1236",
    professional: "Jennifer Lopez",
    subject: "Start Date Confirmation",
    lastMessage: "Please confirm Jennifer's start date for April 8th.",
    timestamp: "5 hours ago",
    participant: "Metro General Hospital",
    entries: [
      {
        id: "entry-6",
        sender: "Metro General Hospital",
        sentAt: "Today, 4:30 AM",
        body:
          "Please confirm Jennifer's start date for April 8th and share whether all compliance items are complete on your side.",
        direction: "inbound",
      },
    ],
  },
  {
    id: "msg-1005",
    unread: false,
    archived: true,
    referenceType: "Job",
    referenceId: "REQ-2026-1240",
    professional: "Robert Brown",
    subject: "Assignment Extension Request",
    lastMessage: "Would Robert be interested in extending his current assignment?",
    timestamp: "Yesterday",
    participant: "Valley Medical Center",
    entries: [
      {
        id: "entry-7",
        sender: "Valley Medical Center",
        sentAt: "Yesterday, 2:14 PM",
        body:
          "Would Robert be interested in extending his current assignment for another 8 weeks? We would like a response before Friday.",
        direction: "inbound",
      },
      {
        id: "entry-8",
        sender: "Account Manager",
        sentAt: "Yesterday, 4:02 PM",
        body:
          "We have shared the offer with Robert and will confirm final availability tomorrow morning.",
        direction: "outbound",
      },
    ],
  },
  {
    id: "msg-1006",
    unread: false,
    archived: false,
    referenceType: "Submission",
    referenceId: "SUB-2026-1987",
    professional: "Maria Garcia",
    subject: "Positive Feedback",
    lastMessage: "Maria has been doing an excellent job during the first month.",
    timestamp: "2 days ago",
    participant: "Children's Hospital",
    entries: [
      {
        id: "entry-9",
        sender: "Children's Hospital",
        sentAt: "2 days ago, 11:26 AM",
        body:
          "Maria has been doing an excellent job during the first month of the assignment. Please share our thanks with her and keep us updated if she is open to an extension.",
        direction: "inbound",
      },
    ],
  },
];

export function getMessageThread(id: string | undefined) {
  return messageThreads.find((thread) => thread.id === id);
}
