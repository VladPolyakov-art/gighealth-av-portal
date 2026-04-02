import {
  Clock3,
  Download,
  Save,
  Send,
  ShieldCheck,
} from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "../components/ui/card";
import { Button } from "../components/ui/button";
import { Input } from "../components/ui/input";
import { Label } from "../components/ui/label";
import { Badge } from "../components/ui/badge";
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
import { timecards } from "../data/timekeeping";

export function Timekeeping() {
  const currentTimecard = timecards[0];

  return (
    <div className="p-6 space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-gray-900">Time Capture</h1>
        <p className="mt-1 text-gray-600">
          Weekly time entry for active assignments with dynamic break columns,
          Kronos import support, and direct access to the full status queue.
        </p>
      </div>

      <div className="grid gap-4 lg:grid-cols-4">
        <Card>
          <CardContent className="pt-6">
            <p className="text-sm text-gray-500">Current Pay Period</p>
            <p className="mt-2 text-xl font-semibold text-gray-900">
              {currentTimecard.payPeriod}
            </p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-6">
            <p className="text-sm text-gray-500">Open Drafts</p>
            <p className="mt-2 text-xl font-semibold text-gray-900">
              {timecards.filter((item) => item.status === "Draft").length}
            </p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-6">
            <p className="text-sm text-gray-500">Corrections Needed</p>
            <p className="mt-2 text-xl font-semibold text-gray-900">
              {timecards.filter((item) => item.status === "Rejected").length}
            </p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-6">
            <p className="text-sm text-gray-500">Import Source</p>
            <p className="mt-2 text-xl font-semibold text-gray-900">
              {currentTimecard.source}
            </p>
          </CardContent>
        </Card>
      </div>

      <div className="grid gap-6 xl:grid-cols-[minmax(0,1.45fr)_360px]">
        <Card>
          <CardHeader>
            <CardTitle>Weekly Timecard Grid</CardTitle>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="grid gap-4 md:grid-cols-2">
              <div className="space-y-2">
                <Label>Professional</Label>
                <Select defaultValue={currentTimecard.id}>
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    {timecards.map((timecard) => (
                      <SelectItem key={timecard.id} value={timecard.id}>
                        {timecard.professionalName} - {timecard.facility}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label>Week Ending</Label>
                <Input type="date" defaultValue="2026-03-29" />
              </div>
            </div>

            <div className="rounded-2xl border border-gray-200 bg-gray-50 p-4">
              <div className="flex items-start gap-3">
                <Clock3 className="mt-0.5 h-5 w-5 text-blue-600" />
                <div>
                  <p className="font-medium text-gray-900">Dynamic break grid</p>
                  <p className="mt-1 text-sm text-gray-600">
                    This assignment uses {currentTimecard.breakPairs} break out / break in
                    pair{currentTimecard.breakPairs > 1 ? "s" : ""}. Break duration is
                    calculated and displayed, not manually entered.
                  </p>
                </div>
              </div>
            </div>

            <div className="overflow-x-auto">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Day</TableHead>
                    <TableHead>Date</TableHead>
                    <TableHead>Clock In</TableHead>
                    {Array.from({ length: currentTimecard.breakPairs }).flatMap((_, index) => [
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
                  {currentTimecard.days.map((day) => (
                    <TableRow key={`${day.dayLabel}-${day.date}`}>
                      <TableCell className="font-medium">{day.dayLabel}</TableCell>
                      <TableCell>{day.date}</TableCell>
                      <TableCell>
                        <Input type="time" defaultValue={day.clockIn} className="w-28" />
                      </TableCell>
                      {Array.from({ length: currentTimecard.breakPairs }).flatMap((_, index) => {
                        const breakWindow = day.breakWindows[index] ?? {
                          breakOut: "",
                          breakIn: "",
                        };
                        return [
                          <TableCell key={`${day.date}-out-${index}`}>
                            <Input
                              type="time"
                              defaultValue={breakWindow.breakOut}
                              className="w-28"
                            />
                          </TableCell>,
                          <TableCell key={`${day.date}-in-${index}`}>
                            <Input
                              type="time"
                              defaultValue={breakWindow.breakIn}
                              className="w-28"
                            />
                          </TableCell>,
                        ];
                      })}
                      <TableCell>
                        <Input type="time" defaultValue={day.clockOut} className="w-28" />
                      </TableCell>
                      <TableCell className="text-sm text-gray-600">
                        {day.breakDuration}
                      </TableCell>
                      <TableCell>
                        <Badge variant="secondary">{day.regularHours}</Badge>
                      </TableCell>
                      <TableCell>
                        <Badge
                          variant={day.overtimeHours > 0 ? "default" : "secondary"}
                        >
                          {day.overtimeHours || "—"}
                        </Badge>
                      </TableCell>
                      <TableCell className="min-w-[240px]">
                        <Input defaultValue={day.notes} placeholder="Optional notes" />
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>

            <div className="flex items-center justify-between border-t pt-4">
              <div className="space-y-1">
                <div className="text-sm text-gray-600">
                  Total Regular Hours:{" "}
                  <span className="font-semibold">{currentTimecard.totalRegularHours}</span>
                </div>
                <div className="text-sm text-gray-600">
                  Total Overtime Hours:{" "}
                  <span className="font-semibold">{currentTimecard.totalOvertimeHours}</span>
                </div>
                <div className="text-sm font-semibold">
                  Total Hours:{" "}
                  <span className="text-blue-600">{currentTimecard.totalHours}</span>
                </div>
              </div>

              <div className="flex gap-3">
                <Button variant="outline">
                  <Download className="mr-2 h-4 w-4" />
                  Import from Kronos
                </Button>
                <Button variant="outline">
                  <Save className="mr-2 h-4 w-4" />
                  Save Draft
                </Button>
                <Button>
                  <Send className="mr-2 h-4 w-4" />
                  Submit Timecard
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>

        <div className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Assignment Snapshot</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="rounded-2xl border border-gray-200 p-4">
                <p className="font-medium text-gray-900">{currentTimecard.professionalName}</p>
                <p className="mt-1 text-sm text-gray-500">{currentTimecard.specialty}</p>
              </div>
              <div className="rounded-2xl border border-gray-200 p-4">
                <p className="text-sm font-medium text-gray-900">Facility / Unit</p>
                <p className="mt-1 text-sm text-gray-600">
                  {currentTimecard.facility} • {currentTimecard.unit}
                </p>
              </div>
              <div className="rounded-2xl border border-gray-200 p-4">
                <p className="text-sm font-medium text-gray-900">Status queue</p>
                <p className="mt-1 text-sm text-gray-600">
                  Current state: {currentTimecard.status}
                </p>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Integration & Review</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="rounded-2xl border border-gray-200 p-4">
                <div className="flex items-center gap-2 text-sm font-medium text-gray-900">
                  <ShieldCheck className="h-4 w-4 text-blue-600" />
                  Kronos-ready import
                </div>
                <p className="mt-2 text-sm text-gray-600">
                  Imported records can be reviewed here before submission. Manual entry
                  remains available when punch data is incomplete.
                </p>
              </div>
              <div className="rounded-2xl border border-dashed border-slate-300 p-4 text-sm text-slate-600">
                Related timekeeping screens are now available from the sidebar under
                `Timekeeping`.
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
