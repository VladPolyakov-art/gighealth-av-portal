import { useMemo, useState } from "react";
import { Link, useParams } from "react-router";
import { Paperclip } from "lucide-react";
import { Alert, AlertDescription } from "../components/ui/alert";
import { Button } from "../components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "../components/ui/card";
import { Checkbox } from "../components/ui/checkbox";
import { Input } from "../components/ui/input";
import { Label } from "../components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "../components/ui/select";
import { Textarea } from "../components/ui/textarea";
import { getInvoiceById } from "../data/invoicing";

export function InvoiceDispute() {
  const { id } = useParams();
  const invoice = getInvoiceById(id);
  const [reason, setReason] = useState("hours-discrepancy");
  const [selectedLines, setSelectedLines] = useState<string[]>([]);
  const [expectedAmount, setExpectedAmount] = useState(
    invoice?.totalAmount.toString() ?? ""
  );
  const [description, setDescription] = useState(
    "Requested correction for holiday and callback multipliers before payout is released."
  );
  const [notes, setNotes] = useState(
    "Attach approved timesheet revision and signed facility confirmation."
  );

  const selectedTotal = useMemo(() => {
    if (!invoice) {
      return 0;
    }
    const scopedLineItems =
      selectedLines.length === 0
        ? invoice.lineItems
        : invoice.lineItems.filter((lineItem) => selectedLines.includes(lineItem.id));
    return scopedLineItems.reduce((sum, lineItem) => sum + lineItem.amount, 0);
  }, [invoice, selectedLines]);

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

  return (
    <div className="p-6 space-y-6">
      <div className="flex flex-col gap-3 xl:flex-row xl:items-start xl:justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">AV Invoice Dispute</h1>
          <p className="mt-1 text-gray-600">
            File a formal dispute for {invoice.id} before payout approval proceeds.
          </p>
        </div>
      </div>

      <Alert>
        <AlertDescription>
          Disputed invoices are held from payout until Gig Billing resolves the issue and
          reissues the invoice or closes the dispute.
        </AlertDescription>
      </Alert>

      <div className="grid gap-6 xl:grid-cols-[1.25fr_0.75fr]">
        <Card>
          <CardHeader>
            <CardTitle>Dispute Submission</CardTitle>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="grid gap-4 md:grid-cols-2">
              <div>
                <Label htmlFor="reason">Dispute Reason</Label>
                <Select value={reason} onValueChange={setReason}>
                  <SelectTrigger id="reason">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="hours-discrepancy">Hours discrepancy</SelectItem>
                    <SelectItem value="rate-mismatch">Rate mismatch</SelectItem>
                    <SelectItem value="duplicate-line">Duplicate line item</SelectItem>
                    <SelectItem value="missing-shift">Missing shift coverage</SelectItem>
                    <SelectItem value="other">Other</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div>
                <Label htmlFor="expected-amount">Expected Amount</Label>
                <Input
                  id="expected-amount"
                  value={expectedAmount}
                  onChange={(event) => setExpectedAmount(event.target.value)}
                />
              </div>
            </div>

            <div className="space-y-3">
              <Label>Affected Line Items</Label>
              <div className="space-y-3 rounded-lg border border-gray-200 p-4">
                {invoice.lineItems.map((lineItem) => {
                  const checked = selectedLines.includes(lineItem.id);

                  return (
                    <label
                      key={lineItem.id}
                      className="flex cursor-pointer items-start gap-3 rounded-md border border-transparent p-2 hover:bg-gray-50"
                    >
                      <Checkbox
                        checked={checked}
                        onCheckedChange={(value) => {
                          setSelectedLines((current) => {
                            if (value) {
                              return [...current, lineItem.id];
                            }
                            return current.filter((itemId) => itemId !== lineItem.id);
                          });
                        }}
                      />
                      <div className="flex-1 text-sm">
                        <div className="flex flex-col gap-1 md:flex-row md:items-center md:justify-between">
                          <span className="font-medium text-gray-900">
                            {lineItem.professionalName} | {lineItem.shiftDate} |{" "}
                            {lineItem.rateType}
                          </span>
                          <span className="text-gray-900">
                            ${lineItem.amount.toLocaleString()}
                          </span>
                        </div>
                        <p className="text-gray-600">
                          {lineItem.facility} | {lineItem.hours} hrs at $
                          {lineItem.payRate.toLocaleString()}
                        </p>
                      </div>
                    </label>
                  );
                })}
              </div>
            </div>

            <div>
              <Label htmlFor="description">Description</Label>
              <Textarea
                id="description"
                rows={6}
                value={description}
                onChange={(event) => setDescription(event.target.value)}
              />
            </div>

            <div>
              <Label htmlFor="supporting-docs">Supporting Documentation</Label>
              <div className="mt-2 rounded-lg border border-dashed border-gray-300 p-6">
                <div className="flex items-center gap-3 text-sm text-gray-600">
                  <Paperclip className="h-4 w-4" />
                  <span>Attach revised timecard, rate confirmation, or facility note</span>
                </div>
                <Button variant="outline" className="mt-4">
                  Upload Supporting Files
                </Button>
              </div>
            </div>

            <div>
              <Label htmlFor="notes">Notes</Label>
              <Textarea
                id="notes"
                rows={4}
                value={notes}
                onChange={(event) => setNotes(event.target.value)}
              />
            </div>

            <div className="flex flex-wrap gap-3">
              <Button>Submit Dispute</Button>
            </div>
          </CardContent>
        </Card>

        <div className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Invoice Reference</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4 text-sm">
              <div>
                <p className="text-gray-500">Invoice Number</p>
                <p className="mt-1 font-medium text-gray-900">{invoice.id}</p>
              </div>
              <div>
                <p className="text-gray-500">Billing Period</p>
                <p className="mt-1 font-medium text-gray-900">{invoice.period}</p>
              </div>
              <div>
                <p className="text-gray-500">Current Amount</p>
                <p className="mt-1 font-medium text-gray-900">
                  ${invoice.totalAmount.toLocaleString()}
                </p>
              </div>
              <div>
                <p className="text-gray-500">Selected Line Exposure</p>
                <p className="mt-1 font-medium text-gray-900">
                  ${selectedTotal.toLocaleString()}
                </p>
              </div>
              <div>
                <p className="text-gray-500">Payout Due Date</p>
                <p className="mt-1 font-medium text-gray-900">{invoice.payoutDueDate}</p>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Resolution Workflow</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3 text-sm text-gray-600">
              <p>1. Dispute is routed to Gig Billing and payout is paused.</p>
              <p>2. Billing reviews affected timecards, rates, and audit notes.</p>
              <p>3. Invoice is corrected, rejected, or returned with response notes.</p>
              <p>4. Updated status appears on both the invoice dashboard and payout queue.</p>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
