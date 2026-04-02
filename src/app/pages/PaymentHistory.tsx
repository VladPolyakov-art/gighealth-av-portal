import { Download } from "lucide-react";
import { Button } from "../components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "../components/ui/card";
import { Input } from "../components/ui/input";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "../components/ui/table";
import { payments } from "../data/invoicing";

export function PaymentHistory() {
  const totalPaidLast30Days = payments.reduce(
    (sum, payment) => sum + payment.amountPaid,
    0
  );
  const totalPaidLast90Days = totalPaidLast30Days;
  const totalPaidYtd = totalPaidLast30Days;

  return (
    <div className="p-6 space-y-6">
      <div className="flex flex-col gap-4 xl:flex-row xl:items-start xl:justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Payment History</h1>
          <p className="mt-1 text-gray-600">
            Review completed AV payouts, remittance references, and invoice-level payment
            history.
          </p>
        </div>
        <Button variant="outline">
          <Download className="mr-2 h-4 w-4" />
          Export Payment History
        </Button>
      </div>

      <div className="grid gap-4 lg:grid-cols-3">
        <Card>
          <CardContent className="pt-6">
            <p className="text-sm text-gray-500">Total Paid Last 30 Days</p>
            <p className="mt-2 text-3xl font-semibold text-gray-900">
              ${totalPaidLast30Days.toLocaleString()}
            </p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-6">
            <p className="text-sm text-gray-500">Total Paid Last 90 Days</p>
            <p className="mt-2 text-3xl font-semibold text-gray-900">
              ${totalPaidLast90Days.toLocaleString()}
            </p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-6">
            <p className="text-sm text-gray-500">Total Paid YTD</p>
            <p className="mt-2 text-3xl font-semibold text-gray-900">
              ${totalPaidYtd.toLocaleString()}
            </p>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardContent className="pt-6">
          <div className="grid gap-4 xl:grid-cols-[minmax(0,1fr)_220px_auto]">
            <Input placeholder="Search by invoice number or payment reference" />
            <Input value="03/01/2026 - 03/31/2026" readOnly />
            <Button variant="outline">
              <Download className="mr-2 h-4 w-4" />
              Export CSV
            </Button>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Completed Payments</CardTitle>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Payment Date</TableHead>
                <TableHead>Invoice #</TableHead>
                <TableHead>Period</TableHead>
                <TableHead>Professionals Covered</TableHead>
                <TableHead>Amount Paid</TableHead>
                <TableHead>Payment Method</TableHead>
                <TableHead>Reference Number</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {payments.map((payment) => (
                <TableRow key={payment.id}>
                  <TableCell>{payment.paymentDate}</TableCell>
                  <TableCell className="font-medium">{payment.invoiceId}</TableCell>
                  <TableCell>{payment.period}</TableCell>
                  <TableCell>{payment.professionalsCovered}</TableCell>
                  <TableCell>${payment.amountPaid.toLocaleString()}</TableCell>
                  <TableCell>{payment.paymentMethod}</TableCell>
                  <TableCell>{payment.referenceNumber}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  );
}
