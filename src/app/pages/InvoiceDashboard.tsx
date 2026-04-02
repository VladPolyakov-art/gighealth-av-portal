import { Link } from "react-router";
import { Download } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "../components/ui/card";
import { Button } from "../components/ui/button";
import { Badge } from "../components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "../components/ui/tabs";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "../components/ui/table";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "../components/ui/select";
import { invoices } from "../data/invoicing";

function getStatusClass(status: string) {
  if (status === "Draft") return "bg-slate-500 hover:bg-slate-600";
  if (status === "Submitted") return "bg-blue-600 hover:bg-blue-700";
  if (status === "Approved") return "bg-teal-600 hover:bg-teal-700";
  if (status === "Disputed") return "bg-amber-500 hover:bg-amber-600";
  return "bg-emerald-700 hover:bg-emerald-800";
}

export function InvoiceDashboard() {
  const pendingInvoices = invoices.filter((invoice) => invoice.status === "Draft");
  const submittedInvoices = invoices.filter((invoice) => invoice.status === "Submitted");
  const approvedInvoices = invoices.filter((invoice) => invoice.status === "Approved");
  const disputedInvoices = invoices.filter((invoice) => invoice.status === "Disputed");
  const paidInvoices = invoices.filter((invoice) => invoice.status === "Paid");

  const totalPendingConfirmation = pendingInvoices.length;
  const totalApprovedAwaitingPayment = submittedInvoices.length + approvedInvoices.length;
  const totalPaidThisMonth = paidInvoices.reduce(
    (sum, invoice) => sum + invoice.totalAmount,
    0
  );
  const disputedCount = disputedInvoices.length;

  return (
    <div className="p-6 space-y-6">
      <div className="flex flex-col gap-4 xl:flex-row xl:items-start xl:justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">AV Invoice Dashboard</h1>
          <p className="mt-1 text-gray-600">
            Review system-generated payout invoices, confirm draft invoices, and
            track the full AV payout lifecycle without exposing client bill rates.
          </p>
        </div>
        <div className="flex flex-wrap gap-3">
          <Button variant="outline" asChild>
            <Link to="/invoicing/payments">View Payment History</Link>
          </Button>
          <Button variant="outline" asChild>
            <Link to="/invoicing/payout">Open Payout Queue</Link>
          </Button>
        </div>
      </div>

      <div className="grid gap-4 lg:grid-cols-4">
        <Card>
          <CardContent className="pt-6">
            <p className="text-sm text-gray-500">Pending Confirmation</p>
            <p className="mt-2 text-3xl font-semibold text-gray-900">
              {totalPendingConfirmation}
            </p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-6">
            <p className="text-sm text-gray-500">Awaiting Payout</p>
            <p className="mt-2 text-3xl font-semibold text-gray-900">
              {totalApprovedAwaitingPayment}
            </p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-6">
            <p className="text-sm text-gray-500">Total Paid This Month</p>
            <p className="mt-2 text-3xl font-semibold text-gray-900">
              ${totalPaidThisMonth.toLocaleString()}
            </p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-6">
            <p className="text-sm text-gray-500">Disputed</p>
            <p className="mt-2 text-3xl font-semibold text-red-700">
              {disputedCount}
            </p>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardContent className="pt-6">
          <div className="grid gap-4 xl:grid-cols-[240px_minmax(0,1fr)_auto]">
            <Select defaultValue="all-orgs">
              <SelectTrigger>
                <SelectValue placeholder="AV Organization" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all-orgs">All AV organizations</SelectItem>
                <SelectItem value="northstar">NorthStar Staffing</SelectItem>
                <SelectItem value="pulse">Pulse Clinical</SelectItem>
                <SelectItem value="nursebridge">NurseBridge</SelectItem>
                <SelectItem value="prime">Prime Allied</SelectItem>
              </SelectContent>
            </Select>
            <div className="rounded-md border border-gray-200 px-3 py-2 text-sm text-gray-600">
              Search by invoice number or AV organization
            </div>
            <Button variant="outline">
              <Download className="mr-2 h-4 w-4" />
              Export CSV
            </Button>
          </div>
        </CardContent>
      </Card>

      <Tabs defaultValue="pending" className="space-y-6">
        <TabsList className="grid w-full max-w-4xl grid-cols-6">
          <TabsTrigger value="pending">Pending</TabsTrigger>
          <TabsTrigger value="submitted">Submitted</TabsTrigger>
          <TabsTrigger value="approved">Approved</TabsTrigger>
          <TabsTrigger value="disputed">Disputed</TabsTrigger>
          <TabsTrigger value="paid">Paid</TabsTrigger>
          <TabsTrigger value="all">All</TabsTrigger>
        </TabsList>

        <TabsContent value="pending">
          <InvoiceTable rows={pendingInvoices} title="Pending Confirmation" />
        </TabsContent>
        <TabsContent value="submitted">
          <InvoiceTable rows={submittedInvoices} title="Submitted" />
        </TabsContent>
        <TabsContent value="approved">
          <InvoiceTable rows={approvedInvoices} title="Approved" />
        </TabsContent>
        <TabsContent value="disputed">
          <InvoiceTable rows={disputedInvoices} title="Disputed" />
        </TabsContent>
        <TabsContent value="paid">
          <InvoiceTable rows={paidInvoices} title="Paid" />
        </TabsContent>
        <TabsContent value="all">
          <InvoiceTable rows={invoices} title="All Invoices" />
        </TabsContent>
      </Tabs>
    </div>
  );
}

function InvoiceTable({
  rows,
  title,
}: {
  rows: typeof invoices;
  title: string;
}) {
  return (
    <Card>
      <CardHeader>
        <CardTitle>{title}</CardTitle>
      </CardHeader>
      <CardContent>
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Invoice #</TableHead>
              <TableHead>Period</TableHead>
              <TableHead>Professionals</TableHead>
              <TableHead>Total Hours</TableHead>
              <TableHead>Total Amount</TableHead>
              <TableHead>Status</TableHead>
              <TableHead>Payout Due Date</TableHead>
              <TableHead className="text-right">Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {rows.map((invoice) => (
              <TableRow key={invoice.id}>
                <TableCell>
                  <Link
                    to={`/invoicing/${invoice.id}`}
                    className="font-medium text-blue-700 hover:text-blue-800"
                  >
                    {invoice.id}
                  </Link>
                </TableCell>
                <TableCell>{invoice.billingPeriodLabel}</TableCell>
                <TableCell>{invoice.professionalsCount}</TableCell>
                <TableCell>{invoice.totalHours}</TableCell>
                <TableCell>${invoice.totalAmount.toLocaleString()}</TableCell>
                <TableCell>
                  <Badge className={getStatusClass(invoice.status)}>{invoice.status}</Badge>
                </TableCell>
                <TableCell
                  className={invoice.payoutDueDate < "04/01/2026" ? "text-red-700" : ""}
                >
                  {invoice.payoutDueDate}
                </TableCell>
                <TableCell className="text-right">
                  <div className="flex items-center justify-end gap-2">
                    {invoice.status === "Draft" && (
                      <>
                        <Button variant="outline" size="sm">
                          Confirm
                        </Button>
                        <Button variant="outline" size="sm" asChild>
                          <Link to={`/invoicing/${invoice.id}/dispute`}>Flag Dispute</Link>
                        </Button>
                      </>
                    )}
                    <Button variant="ghost" size="sm">
                      <Download className="h-4 w-4" />
                    </Button>
                    <Button variant="outline" size="sm" asChild>
                      <Link to={`/invoicing/${invoice.id}`}>View</Link>
                    </Button>
                  </div>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </CardContent>
    </Card>
  );
}
