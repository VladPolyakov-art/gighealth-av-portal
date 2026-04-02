import { Link, useParams, useSearchParams } from "react-router";
import { Download, Flag, Wallet } from "lucide-react";
import { Button } from "../components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "../components/ui/card";
import { Badge } from "../components/ui/badge";
import { Separator } from "../components/ui/separator";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "../components/ui/table";
import { getInvoiceById } from "../data/invoicing";

function getStatusClass(status: string) {
  if (status === "Draft") return "bg-slate-500 hover:bg-slate-600";
  if (status === "Submitted") return "bg-blue-600 hover:bg-blue-700";
  if (status === "Approved") return "bg-teal-600 hover:bg-teal-700";
  if (status === "Disputed") return "bg-amber-500 hover:bg-amber-600";
  return "bg-emerald-700 hover:bg-emerald-800";
}

export function InvoiceDetail() {
  const { id } = useParams();
  const [searchParams] = useSearchParams();
  const invoice = getInvoiceById(id);
  const isInternalView = searchParams.get("internal") === "1";

  if (!invoice) {
    return (
      <div className="p-6">
        <Card>
          <CardContent className="pt-6">
            <p className="text-sm text-gray-600">Invoice not found.</p>
            <Button variant="outline" className="mt-4" asChild>
              <Link to="/invoicing">Back to Dashboard</Link>
            </Button>
          </CardContent>
        </Card>
      </div>
    );
  }

  const groupedByProfessional = invoice.lineItems.reduce<
    Record<string, typeof invoice.lineItems>
  >((accumulator, lineItem) => {
    const key = `${lineItem.professionalName}|${lineItem.facility}`;
    if (!accumulator[key]) {
      accumulator[key] = [];
    }
    accumulator[key].push(lineItem);
    return accumulator;
  }, {});

  const feeAmount = Number((invoice.totalAmount * 0.02).toFixed(2));
  const internalGross = invoice.totalAmount + feeAmount;

  return (
    <div className="p-6 space-y-6">
      <div className="flex flex-col gap-4 xl:flex-row xl:items-start xl:justify-between">
        <div>
          <div>
            <div className="flex flex-wrap items-center gap-3">
              <h1 className="text-3xl font-bold text-gray-900">AV Invoice Detail</h1>
              <Badge className={getStatusClass(invoice.status)}>{invoice.status}</Badge>
              {isInternalView && (
                <Badge className="bg-slate-900 hover:bg-slate-900">Gig Internal View</Badge>
              )}
            </div>
            <p className="mt-1 text-gray-600">
              {invoice.id} for {invoice.avOrganization} covering {invoice.period}
            </p>
          </div>
        </div>
        <div className="flex flex-wrap gap-3">
          {isInternalView ? (
            <>
              <Button variant="outline">
                <Flag className="mr-2 h-4 w-4" />
                Flag for Review
              </Button>
              {invoice.status === "Submitted" && (
                <Button>Approve Payout</Button>
              )}
              {invoice.status === "Approved" && (
                <Button>
                  <Wallet className="mr-2 h-4 w-4" />
                  Mark Payout Paid
                </Button>
              )}
            </>
          ) : (
            <>
              {invoice.status === "Draft" && <Button>Confirm &amp; Submit</Button>}
              <Button variant="outline" asChild>
                <Link to={`/invoicing/${invoice.id}/dispute`}>
                  <Flag className="mr-2 h-4 w-4" />
                  Flag for Review
                </Link>
              </Button>
            </>
          )}
          <Button variant="outline">
            <Download className="mr-2 h-4 w-4" />
            Download PDF
          </Button>
        </div>
      </div>

      <div className="grid gap-6 xl:grid-cols-[1.4fr_0.8fr]">
        <Card>
          <CardHeader>
            <CardTitle>Invoice Summary</CardTitle>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="grid gap-6 md:grid-cols-2">
              <div className="space-y-4">
                <div>
                  <p className="text-sm text-gray-500">AV Organization</p>
                  <p className="mt-1 font-medium text-gray-900">{invoice.avOrganization}</p>
                </div>
                <div>
                  <p className="text-sm text-gray-500">Billing Period</p>
                  <p className="mt-1 font-medium text-gray-900">{invoice.period}</p>
                </div>
                <div>
                  <p className="text-sm text-gray-500">Professionals Covered</p>
                  <p className="mt-1 font-medium text-gray-900">{invoice.professionalsCount}</p>
                </div>
                <div>
                  <p className="text-sm text-gray-500">Total Hours</p>
                  <p className="mt-1 font-medium text-gray-900">{invoice.totalHours}</p>
                </div>
              </div>
              <div className="space-y-4">
                <div>
                  <p className="text-sm text-gray-500">Submitted Date</p>
                  <p className="mt-1 font-medium text-gray-900">
                    {invoice.submittedDate ?? "Draft invoice"}
                  </p>
                </div>
                <div>
                  <p className="text-sm text-gray-500">Payout Due Date</p>
                  <p className="mt-1 font-medium text-gray-900">{invoice.payoutDueDate}</p>
                </div>
                <div>
                  <p className="text-sm text-gray-500">Confirmation Timestamp</p>
                  <p className="mt-1 font-medium text-gray-900">
                    {invoice.confirmationTimestamp ?? "Pending confirmation"}
                  </p>
                </div>
                <div>
                  <p className="text-sm text-gray-500">Payment Reference</p>
                  <p className="mt-1 font-medium text-gray-900">
                    {invoice.paymentReference ?? "Not issued"}
                  </p>
                </div>
              </div>
            </div>

            <Separator />

            <div className="grid gap-6 md:grid-cols-2">
              <div>
                <p className="text-sm text-gray-500">Bill To</p>
                <p className="mt-2 text-sm leading-6 text-gray-900">{invoice.avAddress}</p>
              </div>
              <div>
                <p className="text-sm text-gray-500">Remittance Address</p>
                <p className="mt-2 text-sm leading-6 text-gray-900">
                  {invoice.gigRemittanceAddress}
                </p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Totals</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex items-center justify-between text-sm">
              <span className="text-gray-500">Net payout total</span>
              <span className="font-medium text-gray-900">
                ${invoice.totalAmount.toLocaleString()}
              </span>
            </div>
            <div className="flex items-center justify-between text-sm">
              <span className="text-gray-500">Gig processing fee</span>
              <span className="font-medium text-gray-900">${feeAmount.toLocaleString()}</span>
            </div>
            {isInternalView && (
              <div className="flex items-center justify-between text-sm">
                <span className="text-gray-500">Gross internal total</span>
                <span className="font-medium text-gray-900">
                  ${internalGross.toLocaleString()}
                </span>
              </div>
            )}
            <Separator />
            <div className="flex items-center justify-between">
              <span className="text-sm font-medium text-gray-700">Payout Due</span>
              <span className="text-2xl font-semibold text-gray-900">
                {invoice.payoutDueDate}
              </span>
            </div>
            {invoice.paymentDate && (
              <div className="rounded-lg bg-emerald-50 p-4 text-sm text-emerald-800">
                Paid on {invoice.paymentDate} via {invoice.paymentMethod}.
              </div>
            )}
            {invoice.resolutionNote && (
              <div className="rounded-lg bg-amber-50 p-4 text-sm text-amber-900">
                <p className="font-medium">Resolution Note</p>
                <p className="mt-2">{invoice.resolutionNote}</p>
              </div>
            )}
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Line Item Breakdown</CardTitle>
        </CardHeader>
        <CardContent className="space-y-6">
          {Object.entries(groupedByProfessional).map(([key, lineItems]) => {
            const [professionalName, facility] = key.split("|");
            const total = lineItems.reduce((sum, lineItem) => sum + lineItem.amount, 0);

            return (
              <div key={key} className="space-y-4">
                <div className="flex flex-col gap-2 md:flex-row md:items-center md:justify-between">
                  <div>
                    <h3 className="font-semibold text-gray-900">{professionalName}</h3>
                    <p className="text-sm text-gray-600">
                      {lineItems[0].specialty} at {facility}
                    </p>
                  </div>
                  <p className="text-sm font-medium text-gray-900">
                    Section Total: ${total.toLocaleString()}
                  </p>
                </div>
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Shift Date</TableHead>
                      <TableHead>Rate Type</TableHead>
                      <TableHead>Hours</TableHead>
                      <TableHead>Pay Rate</TableHead>
                      <TableHead className="text-right">Line Total</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {lineItems.map((lineItem) => (
                      <TableRow key={lineItem.id}>
                        <TableCell>{lineItem.shiftDate}</TableCell>
                        <TableCell>{lineItem.rateType}</TableCell>
                        <TableCell>{lineItem.hours}</TableCell>
                        <TableCell>${lineItem.payRate.toLocaleString()}</TableCell>
                        <TableCell className="text-right">
                          ${lineItem.amount.toLocaleString()}
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
                <Separator />
              </div>
            );
          })}
        </CardContent>
      </Card>
    </div>
  );
}
