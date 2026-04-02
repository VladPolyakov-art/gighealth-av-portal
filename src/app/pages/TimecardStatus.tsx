import { Link } from "react-router";
import { AlertCircle, Eye, RefreshCw } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "../components/ui/card";
import { Badge } from "../components/ui/badge";
import { Button } from "../components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "../components/ui/tabs";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "../components/ui/table";
import { getTimecardsByStatus, timecards, type TimecardRecord } from "../data/timekeeping";

function getStatusVariant(status: TimecardRecord["status"]) {
  if (status === "Processed") return "default";
  if (status === "Rejected") return "destructive";
  if (status === "Approved") return "secondary";
  return "outline";
}

function StatusTable({ rows }: { rows: TimecardRecord[] }) {
  return (
    <Table>
      <TableHeader>
        <TableRow>
          <TableHead>Professional</TableHead>
          <TableHead>Week Ending</TableHead>
          <TableHead>Hours</TableHead>
          <TableHead>Status</TableHead>
          <TableHead>Rejection Reason</TableHead>
          <TableHead className="text-right">Actions</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {rows.map((timecard) => (
          <TableRow key={timecard.id}>
            <TableCell>
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-blue-100 font-semibold text-blue-700">
                  {timecard.professionalAvatar}
                </div>
                <div>
                  <p className="font-medium text-gray-900">{timecard.professionalName}</p>
                  <p className="text-xs text-gray-500">
                    {timecard.facility} • {timecard.unit}
                  </p>
                </div>
              </div>
            </TableCell>
            <TableCell>{timecard.weekEnding}</TableCell>
            <TableCell>
              <div className="text-sm text-gray-700">{timecard.totalHours} total</div>
            </TableCell>
            <TableCell>
              <Badge variant={getStatusVariant(timecard.status)}>{timecard.status}</Badge>
            </TableCell>
            <TableCell className="max-w-[280px] text-sm text-gray-600">
              {timecard.rejectionReason ?? "—"}
            </TableCell>
            <TableCell className="text-right">
              <div className="flex items-center justify-end gap-2">
                {timecard.status === "Rejected" && (
                  <Button variant="outline" size="sm" asChild>
                    <Link to={`/timekeeping/${timecard.id}`}>
                      <RefreshCw className="mr-1 h-4 w-4" />
                      Correct
                    </Link>
                  </Button>
                )}
                <Button variant="outline" size="sm" asChild>
                  <Link to={`/timekeeping/${timecard.id}`}>
                    <Eye className="mr-1 h-4 w-4" />
                    View
                  </Link>
                </Button>
              </div>
            </TableCell>
          </TableRow>
        ))}
      </TableBody>
    </Table>
  );
}

export function TimecardStatus() {
  const submitted = getTimecardsByStatus("Submitted");
  const approved = getTimecardsByStatus("Approved");
  const rejected = getTimecardsByStatus("Rejected");
  const processed = getTimecardsByStatus("Processed");

  return (
    <div className="p-6 space-y-6">
      <div className="flex flex-col gap-4 xl:flex-row xl:items-start xl:justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Timecard Status</h1>
          <p className="mt-1 text-gray-600">
            Track every weekly timecard from initial submission through payroll
            processing, with a dedicated corrections queue for rejected entries.
          </p>
        </div>
      </div>

      <div className="grid gap-4 lg:grid-cols-5">
        {[
          { label: "All", value: timecards.length },
          { label: "Submitted", value: submitted.length },
          { label: "Approved", value: approved.length },
          { label: "Rejected", value: rejected.length },
          { label: "Processed", value: processed.length },
        ].map((metric) => (
          <Card key={metric.label}>
            <CardContent className="pt-6">
              <p className="text-sm text-gray-500">{metric.label}</p>
              <p className="mt-2 text-3xl font-semibold text-gray-900">
                {metric.value}
              </p>
            </CardContent>
          </Card>
        ))}
      </div>

      {rejected.length > 0 && (
        <Card className="border-amber-200 bg-amber-50">
          <CardContent className="flex items-start gap-3 pt-6">
            <AlertCircle className="mt-0.5 h-5 w-5 text-amber-600" />
            <div>
              <p className="font-medium text-amber-900">Corrections Needed</p>
              <p className="mt-1 text-sm text-amber-800">
                {rejected.length} rejected timecard
                {rejected.length > 1 ? "s need" : " needs"} correction before
                resubmission.
              </p>
            </div>
          </CardContent>
        </Card>
      )}

      <Tabs defaultValue="all" className="space-y-6">
        <TabsList className="grid w-full max-w-3xl grid-cols-5">
          <TabsTrigger value="all">All</TabsTrigger>
          <TabsTrigger value="submitted">Submitted</TabsTrigger>
          <TabsTrigger value="approved">Approved</TabsTrigger>
          <TabsTrigger value="rejected">Rejected</TabsTrigger>
          <TabsTrigger value="processed">Processed</TabsTrigger>
        </TabsList>

        <TabsContent value="all">
          <Card>
            <CardHeader>
              <CardTitle>All Timecards</CardTitle>
            </CardHeader>
            <CardContent>
              <StatusTable rows={timecards} />
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="submitted">
          <Card>
            <CardHeader>
              <CardTitle>Submitted</CardTitle>
            </CardHeader>
            <CardContent>
              <StatusTable rows={submitted} />
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="approved">
          <Card>
            <CardHeader>
              <CardTitle>Approved</CardTitle>
            </CardHeader>
            <CardContent>
              <StatusTable rows={approved} />
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="rejected">
          <Card>
            <CardHeader>
              <CardTitle>Rejected</CardTitle>
            </CardHeader>
            <CardContent>
              <StatusTable rows={rejected} />
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="processed">
          <Card>
            <CardHeader>
              <CardTitle>Processed</CardTitle>
            </CardHeader>
            <CardContent>
              <StatusTable rows={processed} />
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}
