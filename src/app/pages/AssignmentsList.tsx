import { Link } from "react-router";
import { Calendar, ChevronRight, Clock3, MapPin } from "lucide-react";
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
  getAssignmentsByLifecycle,
  type AssignmentRecord,
} from "../data/assignments";

const upcomingAssignments = getAssignmentsByLifecycle("Upcoming");
const activeAssignments = getAssignmentsByLifecycle("Active");
const pastAssignments = getAssignmentsByLifecycle("Past");

function getCountdownVariant(assignment: AssignmentRecord) {
  if (assignment.daysRemaining !== undefined && assignment.daysRemaining < 14) {
    return "destructive";
  }
  return "secondary";
}

function getStatusBadgeClass(status: AssignmentRecord["status"]) {
  if (status === "Confirmed" || status === "Extended") {
    return "bg-emerald-600 hover:bg-emerald-700";
  }
  if (status === "Onboarding" || status === "Pending Start") {
    return "bg-amber-600 hover:bg-amber-700";
  }
  return "bg-blue-600 hover:bg-blue-700";
}

function AssignmentTable({
  rows,
  mode,
}: {
  rows: AssignmentRecord[];
  mode: "upcoming" | "active" | "past";
}) {
  return (
    <Table>
      <TableHeader>
        <TableRow>
          <TableHead>Professional</TableHead>
          <TableHead>Location</TableHead>
          <TableHead>The Window</TableHead>
          <TableHead>
            {mode === "upcoming" ? "Days Until Start" : "Days Remaining"}
          </TableHead>
          <TableHead>Extension Status</TableHead>
          <TableHead>Status</TableHead>
          <TableHead className="text-right">Actions</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {rows.map((assignment) => (
          <TableRow key={assignment.id}>
            <TableCell>
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-blue-100 font-semibold text-blue-700">
                  {assignment.professionalAvatar}
                </div>
                <div>
                  <Link
                    to={`/professionals/${assignment.professionalId}`}
                    className="font-medium text-gray-900 hover:text-blue-700"
                  >
                    {assignment.professional}
                  </Link>
                  <p className="text-xs text-gray-500">{assignment.assignmentId}</p>
                </div>
              </div>
            </TableCell>
            <TableCell>
              <div className="space-y-1">
                <div className="flex items-center gap-2 text-sm font-medium text-gray-900">
                  <MapPin className="h-4 w-4 text-gray-400" />
                  {assignment.facility}
                </div>
                <p className="text-sm text-gray-500">{assignment.unit}</p>
              </div>
            </TableCell>
            <TableCell>
              <div className="space-y-1 text-sm text-gray-600">
                <div className="flex items-center gap-2">
                  <Calendar className="h-4 w-4 text-gray-400" />
                  {assignment.startDate} to {assignment.endDate}
                </div>
              </div>
            </TableCell>
            <TableCell>
              {mode === "past" ? (
                <Badge variant="outline">Archive</Badge>
              ) : (
                <Badge variant={getCountdownVariant(assignment)}>
                  <Clock3 className="mr-1 h-3 w-3" />
                  {assignment.daysUntilStart ?? assignment.daysRemaining} days
                </Badge>
              )}
            </TableCell>
            <TableCell>
              {assignment.extensionStatus ? (
                <Badge variant="outline">{assignment.extensionStatus}</Badge>
              ) : (
                <span className="text-sm text-gray-400">None</span>
              )}
            </TableCell>
            <TableCell>
              <Badge className={getStatusBadgeClass(assignment.status)}>
                {assignment.status}
              </Badge>
            </TableCell>
            <TableCell className="text-right">
              <div className="flex items-center justify-end gap-2">
                {mode === "upcoming" && (
                  <Button variant="outline" size="sm">
                    Confirm Start
                  </Button>
                )}
                {mode === "active" && assignment.extensionStatus && (
                  <Button variant="outline" size="sm" asChild>
                    <Link to={`/assignments/${assignment.id}`}>
                      Manage Extension
                    </Link>
                  </Button>
                )}
                <Button variant="outline" size="sm" asChild>
                  <Link to={`/assignments/${assignment.id}`}>
                    View Detail
                    <ChevronRight className="ml-1 h-4 w-4" />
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

export function AssignmentsList() {
  const endingSoonCount = activeAssignments.filter(
    (assignment) => (assignment.daysRemaining ?? 100) < 14
  ).length;
  const pendingExtensions = activeAssignments.filter(
    (assignment) => assignment.extensionStatus === "Pending"
  ).length;

  return (
    <div className="p-6 space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-gray-900">Assignments</h1>
        <p className="mt-1 text-gray-600">
          Real-time roster of every professional who has moved past offer and is
          preparing to start, actively billing, or already archived.
        </p>
      </div>

      <div className="grid gap-4 lg:grid-cols-4">
        <Card>
          <CardContent className="pt-6">
            <p className="text-sm text-gray-500">Upcoming Starts</p>
            <p className="mt-2 text-3xl font-semibold text-gray-900">
              {upcomingAssignments.length}
            </p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-6">
            <p className="text-sm text-gray-500">Active Revenue Contracts</p>
            <p className="mt-2 text-3xl font-semibold text-gray-900">
              {activeAssignments.length}
            </p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-6">
            <p className="text-sm text-gray-500">Ending in &lt;14 Days</p>
            <p className="mt-2 text-3xl font-semibold text-gray-900">
              {endingSoonCount}
            </p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-6">
            <p className="text-sm text-gray-500">Pending Extensions</p>
            <p className="mt-2 text-3xl font-semibold text-gray-900">
              {pendingExtensions}
            </p>
          </CardContent>
        </Card>
      </div>

      <Tabs defaultValue="active" className="space-y-6">
        <TabsList className="grid w-full max-w-xl grid-cols-3">
          <TabsTrigger value="upcoming">
            Upcoming
            <Badge variant="secondary" className="ml-2">
              {upcomingAssignments.length}
            </Badge>
          </TabsTrigger>
          <TabsTrigger value="active">
            Active
            <Badge variant="secondary" className="ml-2">
              {activeAssignments.length}
            </Badge>
          </TabsTrigger>
          <TabsTrigger value="past">
            Past
            <Badge variant="secondary" className="ml-2">
              {pastAssignments.length}
            </Badge>
          </TabsTrigger>
        </TabsList>

        <TabsContent value="upcoming">
          <Card>
            <CardHeader>
              <CardTitle>Upcoming Assignments</CardTitle>
              <p className="text-sm text-gray-600">
                Onboarding contracts that have been signed but have not started
                first shift yet.
              </p>
            </CardHeader>
            <CardContent>
              <AssignmentTable rows={upcomingAssignments} mode="upcoming" />
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="active">
          <Card>
            <CardHeader>
              <CardTitle>Active Assignments</CardTitle>
              <p className="text-sm text-gray-600">
                Live contracts with countdown monitoring and extension alerts.
              </p>
            </CardHeader>
            <CardContent>
              <AssignmentTable rows={activeAssignments} mode="active" />
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="past">
          <Card>
            <CardHeader>
              <CardTitle>Past Assignments</CardTitle>
              <p className="text-sm text-gray-600">
                Archived contracts that automatically moved out of active roster.
              </p>
            </CardHeader>
            <CardContent>
              <AssignmentTable rows={pastAssignments} mode="past" />
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}
