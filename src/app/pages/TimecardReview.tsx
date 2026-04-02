import { Link, useParams } from "react-router";
import {
  AlertCircle,
  Clock3,
  FileSpreadsheet,
  RefreshCw,
  Send,
} from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "../components/ui/card";
import { Button } from "../components/ui/button";
import { Badge } from "../components/ui/badge";
import { Input } from "../components/ui/input";
import { Label } from "../components/ui/label";
import { Textarea } from "../components/ui/textarea";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "../components/ui/table";
import { getTimecardById } from "../data/timekeeping";

function getStatusVariant(status: string) {
  if (status === "Approved" || status === "Processed") return "default";
  if (status === "Rejected") return "destructive";
  if (status === "Submitted") return "secondary";
  return "outline";
}

export function TimecardReview() {
  const { id } = useParams();
  const timecard = getTimecardById(id);

  if (!timecard) {
    return (
      <div className="p-6">
        <Card>
          <CardContent className="flex flex-col items-start gap-4 pt-6">
            <div>
              <h1 className="text-2xl font-semibold text-gray-900">
                Timecard not found
              </h1>
              <p className="mt-1 text-gray-600">
                The requested timecard is not available in this pay period queue.
              </p>
            </div>
            <Button asChild variant="outline">
              <Link to="/timekeeping/status">Back to Timecard Status</Link>
            </Button>
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div className="p-6 space-y-6">
      <div className="flex flex-col gap-4 xl:flex-row xl:items-start xl:justify-between">
        <div>
          <div>
            <div className="flex flex-wrap items-center gap-3">
              <h1 className="text-3xl font-bold text-gray-900">Timecard Review</h1>
              <Badge variant={getStatusVariant(timecard.status)}>
                {timecard.status}
              </Badge>
            </div>
            <p className="mt-2 text-gray-600">
              {timecard.id} for {timecard.professionalName} • Week ending{" "}
              {timecard.weekEnding}
            </p>
          </div>
        </div>
        <div className="flex flex-wrap gap-3">
          <Button variant="outline">
            <FileSpreadsheet className="mr-2 h-4 w-4" />
            Download PDF
          </Button>
        </div>
      </div>

      {timecard.status === "Rejected" && timecard.rejectionReason && (
        <Card className="border-red-200 bg-red-50">
          <CardContent className="flex items-start gap-3 pt-6">
            <AlertCircle className="mt-0.5 h-5 w-5 text-red-600" />
            <div>
              <p className="font-medium text-red-900">Corrections required</p>
              <p className="mt-1 text-sm text-red-800">{timecard.rejectionReason}</p>
            </div>
          </CardContent>
        </Card>
      )}

      <div className="grid gap-4 lg:grid-cols-4">
        <Card>
          <CardContent className="pt-6">
            <p className="text-sm text-gray-500">Professional</p>
            <p className="mt-2 text-xl font-semibold text-gray-900">
              {timecard.professionalName}
            </p>
            <p className="mt-1 text-sm text-gray-500">{timecard.specialty}</p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-6">
            <p className="text-sm text-gray-500">Assignment</p>
            <p className="mt-2 text-xl font-semibold text-gray-900">
              {timecard.facility}
            </p>
            <p className="mt-1 text-sm text-gray-500">{timecard.unit}</p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-6">
            <p className="text-sm text-gray-500">Hours</p>
            <p className="mt-2 text-xl font-semibold text-gray-900">
              {timecard.totalHours}
            </p>
            <p className="mt-1 text-sm text-gray-500">
              {timecard.totalRegularHours} regular / {timecard.totalOvertimeHours} OT
            </p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-6">
            <p className="text-sm text-gray-500">Source</p>
            <p className="mt-2 text-xl font-semibold text-gray-900">
              {timecard.source}
            </p>
            <p className="mt-1 text-sm text-gray-500">{timecard.payPeriod}</p>
          </CardContent>
        </Card>
      </div>

      <div className="grid gap-6 xl:grid-cols-[minmax(0,1.5fr)_380px]">
        <Card>
          <CardHeader>
            <CardTitle>Daily Punch Review</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="overflow-x-auto">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Day</TableHead>
                    <TableHead>Date</TableHead>
                    <TableHead>Clock In</TableHead>
                    {Array.from({ length: timecard.breakPairs }).flatMap((_, index) => [
                      <TableHead key={`out-${index}`}>Break {index + 1} Out</TableHead>,
                      <TableHead key={`in-${index}`}>Break {index + 1} In</TableHead>,
                    ])}
                    <TableHead>Clock Out</TableHead>
                    <TableHead>Break</TableHead>
                    <TableHead>Regular</TableHead>
                    <TableHead>OT</TableHead>
                    <TableHead>Notes</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {timecard.days.map((day) => (
                    <TableRow key={`${day.dayLabel}-${day.date}`}>
                      <TableCell className="font-medium">{day.dayLabel}</TableCell>
                      <TableCell>{day.date}</TableCell>
                      <TableCell>
                        <Input defaultValue={day.clockIn} className="w-24" />
                      </TableCell>
                      {Array.from({ length: timecard.breakPairs }).flatMap((_, index) => {
                        const breakWindow = day.breakWindows[index] ?? {
                          breakOut: "",
                          breakIn: "",
                        };
                        return [
                          <TableCell key={`${day.date}-out-${index}`}>
                            <Input defaultValue={breakWindow.breakOut} className="w-24" />
                          </TableCell>,
                          <TableCell key={`${day.date}-in-${index}`}>
                            <Input defaultValue={breakWindow.breakIn} className="w-24" />
                          </TableCell>,
                        ];
                      })}
                      <TableCell>
                        <Input defaultValue={day.clockOut} className="w-24" />
                      </TableCell>
                      <TableCell className="text-sm text-gray-600">
                        {day.breakDuration}
                      </TableCell>
                      <TableCell>{day.regularHours}</TableCell>
                      <TableCell>{day.overtimeHours || "—"}</TableCell>
                      <TableCell className="min-w-[220px]">
                        <Input defaultValue={day.notes} />
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>
          </CardContent>
        </Card>

        <div className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Correction Workflow</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="rounded-2xl border border-gray-200 p-4">
                <p className="text-sm font-medium text-gray-900">Submitted by</p>
                <p className="mt-1 text-sm text-gray-600">
                  {timecard.submittedBy} on {timecard.submittedAt}
                </p>
              </div>
              <div className="rounded-2xl border border-gray-200 p-4">
                <p className="text-sm font-medium text-gray-900">Review note</p>
                <p className="mt-1 text-sm text-gray-600">
                  {timecard.approvalNote ??
                    timecard.correctionNote ??
                    "No comments have been attached yet."}
                </p>
              </div>
              <div className="space-y-2">
                <Label htmlFor="correction-note">Correction note</Label>
                <Textarea
                  id="correction-note"
                  rows={6}
                  defaultValue={timecard.correctionNote}
                  placeholder="Explain what was corrected before resubmission."
                />
              </div>
              <div className="flex flex-col gap-3">
                <Button>
                  <Send className="mr-2 h-4 w-4" />
                  Resubmit Timecard
                </Button>
                <Button variant="outline">
                  <RefreshCw className="mr-2 h-4 w-4" />
                  Save Correction Draft
                </Button>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Pay Period Summary</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3 text-sm">
              <div className="flex items-center justify-between">
                <span className="text-gray-600">Regular hours</span>
                <span className="font-medium">{timecard.totalRegularHours}</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-gray-600">Overtime hours</span>
                <span className="font-medium">{timecard.totalOvertimeHours}</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-gray-600">Break configuration</span>
                <span className="font-medium">
                  {timecard.breakPairs} configured pair
                  {timecard.breakPairs > 1 ? "s" : ""}
                </span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-gray-600">Import source</span>
                <span className="font-medium">{timecard.source}</span>
              </div>
              <div className="rounded-2xl border border-gray-200 p-4">
                <div className="flex items-center gap-2 text-sm font-medium text-gray-900">
                  <Clock3 className="h-4 w-4 text-blue-600" />
                  Dynamic break logic
                </div>
                <p className="mt-2 text-sm text-gray-600">
                  This timecard renders {timecard.breakPairs} break out / break in
                  pair{timecard.breakPairs > 1 ? "s" : ""} based on the assignment's
                  most specific configured break policy.
                </p>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
