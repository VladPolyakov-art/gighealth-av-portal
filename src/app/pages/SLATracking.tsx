import { AlertTriangle, Clock } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "../components/ui/card";
import { Button } from "../components/ui/button";
import { Badge } from "../components/ui/badge";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "../components/ui/table";
import { rejectionReasons, slaMetrics, slaViolations } from "../data/performance";

function getStatusClass(status: "meeting" | "risk" | "breach") {
  if (status === "meeting") return "bg-emerald-600 hover:bg-emerald-700";
  if (status === "risk") return "bg-amber-500 hover:bg-amber-600";
  return "bg-red-600 hover:bg-red-700";
}

export function SLATracking() {
  return (
    <div className="p-6 space-y-6">
      <div className="flex flex-col gap-4 xl:flex-row xl:items-start xl:justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">SLA Tracking</h1>
          <p className="mt-1 text-gray-600">
            Track operational service levels, active breaches, and document rejection
            drivers affecting vendor performance.
          </p>
        </div>
      </div>

      <div className="grid gap-4 xl:grid-cols-4">
        {slaMetrics.map((metric) => (
          <Card key={metric.name}>
            <CardHeader className="pb-3">
              <CardTitle className="text-sm text-gray-600">{metric.name}</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <div className="text-3xl font-semibold text-gray-900">{metric.current}</div>
              <div className="text-sm text-gray-500">Target {metric.target}</div>
              <Badge className={getStatusClass(metric.status)}>
                {metric.status === "meeting"
                  ? "Meeting Target"
                  : metric.status === "risk"
                  ? "At Risk"
                  : "Breach"}
              </Badge>
            </CardContent>
          </Card>
        ))}
      </div>

      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <div>
              <CardTitle>Active SLA Violations</CardTitle>
              <p className="mt-1 text-sm text-gray-600">
                Operational breaches and near-breaches requiring follow-up.
              </p>
            </div>
            <Badge variant="destructive">{slaViolations.length} Active</Badge>
          </div>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Professional / Job</TableHead>
                <TableHead>Category</TableHead>
                <TableHead>Overdue</TableHead>
                <TableHead>Severity</TableHead>
                <TableHead>Owner</TableHead>
                <TableHead className="text-right">Action</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {slaViolations.map((violation) => (
                <TableRow key={violation.id}>
                  <TableCell>
                    <div>
                      <div className="font-medium text-gray-900">{violation.professional}</div>
                      <div className="text-sm text-gray-500">{violation.job}</div>
                    </div>
                  </TableCell>
                  <TableCell>{violation.category}</TableCell>
                  <TableCell>
                    <div className="flex items-center gap-2">
                      <Clock className="h-4 w-4 text-red-600" />
                      <span className="font-medium text-red-700">{violation.overdue}</span>
                    </div>
                  </TableCell>
                  <TableCell>
                    <Badge
                      variant={
                        violation.severity === "high"
                          ? "destructive"
                          : violation.severity === "medium"
                          ? "default"
                          : "secondary"
                      }
                    >
                      {violation.severity}
                    </Badge>
                  </TableCell>
                  <TableCell>{violation.owner}</TableCell>
                  <TableCell className="text-right">
                    <Button size="sm" variant="outline">
                      Resolve
                    </Button>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>

      <div className="grid gap-6 xl:grid-cols-[0.9fr_1.1fr]">
        <Card>
          <CardHeader>
            <CardTitle>Document Accuracy Snapshot</CardTitle>
            <p className="text-sm text-gray-600">
              Rejected document volume and compliance quality this month.
            </p>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex items-center justify-between">
              <span className="text-sm text-gray-600">Accuracy Rate</span>
              <span className="text-3xl font-semibold text-emerald-700">95%</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-sm text-gray-600">Target</span>
              <span className="font-medium text-gray-900">90%</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-sm text-gray-600">Documents Submitted</span>
              <span className="font-medium text-gray-900">342</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-sm text-gray-600">Documents Rejected</span>
              <span className="font-medium text-red-700">17</span>
            </div>
            <div className="rounded-lg border border-amber-200 bg-amber-50 p-4 text-sm text-amber-900">
              <div className="flex items-center gap-2 font-medium">
                <AlertTriangle className="h-4 w-4" />
                Focus on credential verification turnaround.
              </div>
              <p className="mt-2">
                This is the only SLA metric currently outside the healthy band.
              </p>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Top Rejection Reasons</CardTitle>
            <p className="text-sm text-gray-600">Last 30 days</p>
          </CardHeader>
          <CardContent className="space-y-4">
            {rejectionReasons.map((reason) => (
              <div key={reason.reason} className="space-y-2">
                <div className="flex items-center justify-between text-sm">
                  <span className="font-medium text-gray-900">{reason.reason}</span>
                  <span className="text-gray-600">
                    {reason.count} ({reason.percentage}%)
                  </span>
                </div>
                <div className="h-2 overflow-hidden rounded-full bg-slate-200">
                  <div
                    className="h-full rounded-full bg-red-500"
                    style={{ width: `${reason.percentage}%` }}
                  />
                </div>
              </div>
            ))}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
