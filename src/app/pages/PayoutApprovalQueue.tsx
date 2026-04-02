import { Link } from "react-router";
import { Download } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "../components/ui/card";
import { Button } from "../components/ui/button";
import { Badge } from "../components/ui/badge";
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
import { invoices } from "../data/invoicing";

function getStatusClass(status: string) {
  if (status === "Submitted") return "bg-blue-600 hover:bg-blue-700";
  if (status === "Approved") return "bg-teal-600 hover:bg-teal-700";
  if (status === "Disputed") return "bg-amber-500 hover:bg-amber-600";
  return "bg-emerald-700 hover:bg-emerald-800";
}

export function PayoutApprovalQueue() {
  const queue = invoices.filter((invoice) =>
    ["Submitted", "Approved", "Disputed", "Paid"].includes(invoice.status)
  );

  const totalSubmitted = queue
    .filter((invoice) => invoice.status === "Submitted")
    .reduce((sum, invoice) => sum + invoice.totalAmount, 0);
  const totalApproved = queue
    .filter((invoice) => invoice.status === "Approved")
    .reduce((sum, invoice) => sum + invoice.totalAmount, 0);
  const disputedCount = queue.filter((invoice) => invoice.status === "Disputed").length;
  const overdueCount = queue.filter(
    (invoice) => invoice.status !== "Paid" && invoice.payoutDueDate < "04/01/2026"
  ).length;

  return (
    <div className="p-6 space-y-6">
      <div className="flex flex-col gap-4 xl:flex-row xl:items-start xl:justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Payout Approval Queue</h1>
          <p className="mt-1 text-gray-600">
            Internal queue for Gig Admin and Gig Billing to review submitted AV
            invoices, approve payouts, and mark completed payments.
          </p>
        </div>
        <Badge className="w-fit bg-slate-900 hover:bg-slate-900">Gig Admin Only</Badge>
      </div>

      <div className="grid gap-4 lg:grid-cols-4">
        <Card>
          <CardContent className="pt-6">
            <p className="text-sm text-gray-500">Submitted</p>
            <p className="mt-2 text-3xl font-semibold text-gray-900">
              ${totalSubmitted.toLocaleString()}
            </p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-6">
            <p className="text-sm text-gray-500">Approved</p>
            <p className="mt-2 text-3xl font-semibold text-gray-900">
              ${totalApproved.toLocaleString()}
            </p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-6">
            <p className="text-sm text-gray-500">Disputed</p>
            <p className="mt-2 text-3xl font-semibold text-amber-700">
              {disputedCount}
            </p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-6">
            <p className="text-sm text-gray-500">Overdue Payouts</p>
            <p className="mt-2 text-3xl font-semibold text-red-700">
              {overdueCount}
            </p>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardContent className="pt-6">
          <div className="grid gap-4 xl:grid-cols-[220px_220px_220px_minmax(0,1fr)_auto]">
            <Select defaultValue="all-orgs">
              <SelectTrigger>
                <SelectValue placeholder="AV Organization" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all-orgs">All organizations</SelectItem>
                <SelectItem value="northstar">NorthStar Staffing</SelectItem>
                <SelectItem value="pulse">Pulse Clinical</SelectItem>
                <SelectItem value="nursebridge">NurseBridge</SelectItem>
              </SelectContent>
            </Select>
            <Select defaultValue="all-statuses">
              <SelectTrigger>
                <SelectValue placeholder="Status" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all-statuses">All statuses</SelectItem>
                <SelectItem value="submitted">Submitted</SelectItem>
                <SelectItem value="approved">Approved</SelectItem>
                <SelectItem value="disputed">Disputed</SelectItem>
                <SelectItem value="paid">Paid</SelectItem>
              </SelectContent>
            </Select>
            <Input value="03/01/2026 - 03/31/2026" readOnly />
            <Input placeholder="Search invoice or AV org" />
            <Button variant="outline">
              <Download className="mr-2 h-4 w-4" />
              Export CSV
            </Button>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Submitted and Approved AV Invoices</CardTitle>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>AV Invoice #</TableHead>
                <TableHead>AV Organization</TableHead>
                <TableHead>Period</TableHead>
                <TableHead>Submitted Date</TableHead>
                <TableHead>Payout Due Date</TableHead>
                <TableHead>Total Payout Amount</TableHead>
                <TableHead>Status</TableHead>
                <TableHead className="text-right">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {queue.map((invoice) => (
                <TableRow key={invoice.id}>
                  <TableCell>
                    <Link
                      to={`/invoicing/${invoice.id}?internal=1`}
                      className="font-medium text-blue-700 hover:text-blue-800"
                    >
                      {invoice.id}
                    </Link>
                  </TableCell>
                  <TableCell>{invoice.avOrganization}</TableCell>
                  <TableCell>{invoice.billingPeriodLabel}</TableCell>
                  <TableCell>{invoice.submittedDate ?? "—"}</TableCell>
                  <TableCell
                    className={
                      invoice.status !== "Paid" && invoice.payoutDueDate < "04/01/2026"
                        ? "font-medium text-red-700"
                        : ""
                    }
                  >
                    {invoice.payoutDueDate}
                  </TableCell>
                  <TableCell>${invoice.totalAmount.toLocaleString()}</TableCell>
                  <TableCell>
                    <Badge className={getStatusClass(invoice.status)}>{invoice.status}</Badge>
                  </TableCell>
                  <TableCell className="text-right">
                    <div className="flex items-center justify-end gap-2">
                      {invoice.status === "Submitted" && (
                        <Button variant="outline" size="sm">
                          Approve Payout
                        </Button>
                      )}
                      {invoice.status === "Approved" && (
                        <Button variant="outline" size="sm">
                          Mark Paid
                        </Button>
                      )}
                      {invoice.status === "Disputed" && (
                        <Button variant="outline" size="sm">
                          Resolve Dispute
                        </Button>
                      )}
                      <Button variant="outline" size="sm" asChild>
                        <Link to={`/invoicing/${invoice.id}?internal=1`}>View</Link>
                      </Button>
                    </div>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  );
}
