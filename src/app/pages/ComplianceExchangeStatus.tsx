import { Badge } from "../components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "../components/ui/card";
import { Input } from "../components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "../components/ui/select";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "../components/ui/table";

const exchangeRows = [
  {
    id: "ex-1",
    professional: "Sarah Johnson",
    document: "RN License - California",
    submittedToGig: "03/15/2026",
    status: "Verified",
    reviewedBy: "Gig Compliance",
    notes: "Accepted and synced to candidate profile.",
  },
  {
    id: "ex-2",
    professional: "Jennifer Lopez",
    document: "ACLS Certification",
    submittedToGig: "03/20/2026",
    status: "Pending Review",
    reviewedBy: "Awaiting review",
    notes: "Submitted for updated assignment package.",
  },
  {
    id: "ex-3",
    professional: "Robert Taylor",
    document: "Background Check",
    submittedToGig: "03/18/2026",
    status: "Rejected",
    reviewedBy: "Gig Compliance",
    notes: "Missing signature page in uploaded report.",
  },
  {
    id: "ex-4",
    professional: "Emily Rodriguez",
    document: "Flu Vaccination",
    submittedToGig: "10/15/2025",
    status: "Expired",
    reviewedBy: "Gig Compliance",
    notes: "Expired before assignment confirmation.",
  },
];

function getStatusClass(status: string) {
  if (status === "Verified") return "bg-emerald-600 hover:bg-emerald-700";
  if (status === "Pending Review") return "bg-amber-500 hover:bg-amber-600";
  if (status === "Rejected") return "bg-red-600 hover:bg-red-700";
  return "bg-slate-600 hover:bg-slate-700";
}

export function ComplianceExchangeStatus() {
  return (
    <div className="p-6 space-y-6">
      <div className="flex flex-col gap-4 xl:flex-row xl:items-start xl:justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Compliance Exchange Status</h1>
          <p className="mt-1 text-gray-600">
            Track documents sent to Gig and their verification status across the
            credential exchange workflow.
          </p>
        </div>
      </div>

      <div className="grid gap-4 xl:grid-cols-4">
        <Card>
          <CardContent className="pt-6">
            <p className="text-sm text-gray-500">Pending Review</p>
            <p className="mt-2 text-3xl font-semibold text-amber-700">1</p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-6">
            <p className="text-sm text-gray-500">Verified</p>
            <p className="mt-2 text-3xl font-semibold text-emerald-700">1</p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-6">
            <p className="text-sm text-gray-500">Rejected</p>
            <p className="mt-2 text-3xl font-semibold text-red-700">1</p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-6">
            <p className="text-sm text-gray-500">Expired</p>
            <p className="mt-2 text-3xl font-semibold text-slate-700">1</p>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardContent className="pt-6">
          <div className="grid gap-4 xl:grid-cols-[minmax(0,1fr)_220px_220px]">
            <Input placeholder="Search by professional or document name" />
            <Select defaultValue="all-statuses">
              <SelectTrigger>
                <SelectValue placeholder="Verification status" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all-statuses">All statuses</SelectItem>
                <SelectItem value="pending">Pending Review</SelectItem>
                <SelectItem value="verified">Verified</SelectItem>
                <SelectItem value="rejected">Rejected</SelectItem>
                <SelectItem value="expired">Expired</SelectItem>
              </SelectContent>
            </Select>
            <Select defaultValue="all-pros">
              <SelectTrigger>
                <SelectValue placeholder="Professional" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all-pros">All professionals</SelectItem>
                <SelectItem value="sarah">Sarah Johnson</SelectItem>
                <SelectItem value="jennifer">Jennifer Lopez</SelectItem>
                <SelectItem value="robert">Robert Taylor</SelectItem>
                <SelectItem value="emily">Emily Rodriguez</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Documents Submitted to Gig</CardTitle>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Professional</TableHead>
                <TableHead>Document</TableHead>
                <TableHead>Submitted to Gig</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>Reviewed By</TableHead>
                <TableHead>Notes / Reason</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {exchangeRows.map((row) => (
                <TableRow key={row.id}>
                  <TableCell className="font-medium">{row.professional}</TableCell>
                  <TableCell>{row.document}</TableCell>
                  <TableCell>{row.submittedToGig}</TableCell>
                  <TableCell>
                    <Badge className={getStatusClass(row.status)}>{row.status}</Badge>
                  </TableCell>
                  <TableCell>{row.reviewedBy}</TableCell>
                  <TableCell>{row.notes}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  );
}
