import { Link, useParams } from "react-router";
import { BriefcaseMedical, CalendarDays, Clock3, MapPin, Phone } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "../components/ui/card";
import { Button } from "../components/ui/button";
import { Badge } from "../components/ui/badge";
import { getAssignmentById } from "../data/assignments";

function getStatusVariant(status: string) {
  if (status === "Active" || status === "Extended") return "default";
  if (status === "Pending Start" || status === "Onboarding") return "secondary";
  return "outline";
}

export function AssignmentDetail() {
  const { id } = useParams();
  const assignment = getAssignmentById(id);

  if (!assignment) {
    return (
      <div className="p-6">
        <Card>
          <CardContent className="flex flex-col items-start gap-4 pt-6">
            <div>
              <h1 className="text-2xl font-semibold text-gray-900">
                Assignment not found
              </h1>
              <p className="mt-1 text-gray-600">
                The requested contract record is not available in this roster.
              </p>
            </div>
            <Button asChild variant="outline">
              <Link to="/assignments">Back to Assignments</Link>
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
              <h1 className="text-3xl font-bold text-gray-900">
                Assignment Detail
              </h1>
              <Badge variant={getStatusVariant(assignment.status)}>
                {assignment.status}
              </Badge>
              {assignment.extensionStatus && (
                <Badge variant="outline">
                  Extension {assignment.extensionStatus}
                </Badge>
              )}
            </div>
            <p className="mt-2 text-gray-600">
              Assignment ID {assignment.assignmentId} for {assignment.facility} •{" "}
              {assignment.unit}
            </p>
          </div>
        </div>
        <div className="flex flex-wrap gap-3">
          <Button variant="outline" asChild>
            <Link to={`/professionals/${assignment.professionalId}`}>
              View Professional
            </Link>
          </Button>
          <Button variant="outline">Facility Detail</Button>
        </div>
      </div>

      <div className="grid gap-4 lg:grid-cols-4">
        <Card>
          <CardContent className="pt-6">
            <p className="text-sm text-gray-500">Status</p>
            <p className="mt-2 text-xl font-semibold text-gray-900">
              {assignment.status}
            </p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-6">
            <p className="text-sm text-gray-500">Professional</p>
            <p className="mt-2 text-xl font-semibold text-gray-900">
              {assignment.professional}
            </p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-6">
            <p className="text-sm text-gray-500">Facility</p>
            <p className="mt-2 text-xl font-semibold text-gray-900">
              {assignment.facility}
            </p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-6">
            <p className="text-sm text-gray-500">Window</p>
            <p className="mt-2 text-xl font-semibold text-gray-900">
              {assignment.startDate} to {assignment.endDate}
            </p>
          </CardContent>
        </Card>
      </div>

      <div className="grid gap-6 xl:grid-cols-[minmax(0,1.2fr)_minmax(0,0.8fr)]">
        <div className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Contract Summary</CardTitle>
            </CardHeader>
            <CardContent className="grid gap-4 md:grid-cols-2">
              <div className="rounded-2xl border border-gray-200 p-4">
                <div className="flex items-center gap-2 text-sm font-medium text-gray-900">
                  <Clock3 className="h-4 w-4 text-blue-600" />
                  Schedule & Shifts
                </div>
                <p className="mt-2 text-sm text-gray-600">{assignment.schedule}</p>
              </div>
              <div className="rounded-2xl border border-gray-200 p-4">
                <div className="flex items-center gap-2 text-sm font-medium text-gray-900">
                  <BriefcaseMedical className="h-4 w-4 text-blue-600" />
                  Guaranteed Hours
                </div>
                <p className="mt-2 text-sm text-gray-600">
                  {assignment.guaranteedHours}
                </p>
              </div>
              <div className="rounded-2xl border border-gray-200 p-4">
                <div className="flex items-center gap-2 text-sm font-medium text-gray-900">
                  <CalendarDays className="h-4 w-4 text-blue-600" />
                  Duration
                </div>
                <p className="mt-2 text-sm text-gray-600">
                  {assignment.startDate} to {assignment.endDate}
                </p>
              </div>
              <div className="rounded-2xl border border-gray-200 p-4">
                <div className="flex items-center gap-2 text-sm font-medium text-gray-900">
                  <MapPin className="h-4 w-4 text-blue-600" />
                  Facility Logistics
                </div>
                <p className="mt-2 text-sm text-gray-600">{assignment.location}</p>
              </div>
              <div className="rounded-2xl border border-gray-200 p-4 md:col-span-2">
                <div className="flex items-center gap-2 text-sm font-medium text-gray-900">
                  <Phone className="h-4 w-4 text-blue-600" />
                  Manager Contact
                </div>
                <p className="mt-2 text-sm text-gray-600">
                  {assignment.managerContact}
                </p>
                <p className="mt-3 text-sm text-gray-600">
                  Parking: {assignment.parkingInstructions}
                </p>
                <p className="mt-2 text-sm text-gray-600">
                  Orientation: {assignment.orientationDetails}
                </p>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Rate Card</CardTitle>
            </CardHeader>
            <CardContent className="grid gap-4 md:grid-cols-2">
              <div className="rounded-2xl border border-gray-200 p-4">
                <p className="text-sm text-gray-500">Bill Rate</p>
                <p className="mt-2 text-2xl font-semibold text-gray-900">
                  {assignment.rateCard.billRate}
                </p>
              </div>
              <div className="rounded-2xl border border-gray-200 p-4">
                <p className="text-sm text-gray-500">Overtime Rate</p>
                <p className="mt-2 text-2xl font-semibold text-gray-900">
                  {assignment.rateCard.overtimeRate}
                </p>
              </div>
              <div className="rounded-2xl border border-gray-200 p-4">
                <p className="text-sm text-gray-500">Holiday Rate</p>
                <p className="mt-2 text-2xl font-semibold text-gray-900">
                  {assignment.rateCard.holidayRate}
                </p>
              </div>
              <div className="rounded-2xl border border-gray-200 p-4">
                <p className="text-sm text-gray-500">On-Call Rate</p>
                <p className="mt-2 text-2xl font-semibold text-gray-900">
                  {assignment.rateCard.onCallRate}
                </p>
              </div>
              <div className="rounded-2xl border border-gray-200 p-4 md:col-span-2">
                <p className="text-sm text-gray-500">System Fees</p>
                <p className="mt-2 text-sm text-gray-700">
                  {assignment.rateCard.systemFees}
                </p>
              </div>
            </CardContent>
          </Card>
        </div>

        <div className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Extension Management</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              {assignment.extensionOffers.length > 0 ? (
                assignment.extensionOffers.map((offer) => (
                  <div
                    key={`${offer.dates}-${offer.rate}`}
                    className="rounded-2xl border border-gray-200 p-4"
                  >
                    <div className="flex items-center justify-between gap-3">
                      <p className="font-medium text-gray-900">{offer.dates}</p>
                      <Badge variant="outline">{offer.status}</Badge>
                    </div>
                    <p className="mt-2 text-sm text-gray-600">
                      Offered rate: {offer.rate}
                    </p>
                    <div className="mt-4 flex gap-3">
                      <Button size="sm">Accept</Button>
                      <Button size="sm" variant="outline">
                        Decline
                      </Button>
                    </div>
                  </div>
                ))
              ) : (
                <p className="text-sm text-gray-500">
                  No active extension offers on this assignment.
                </p>
              )}

              <div className="rounded-2xl border border-gray-200 p-4">
                <p className="font-medium text-gray-900">Extension History</p>
                <div className="mt-3 space-y-2">
                  {assignment.extensionHistory.map((item) => (
                    <p key={item} className="text-sm text-gray-600">
                      {item}
                    </p>
                  ))}
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Compliance Health</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              {assignment.complianceHealth.map((item) => (
                <div
                  key={item.name}
                  className="rounded-2xl border border-gray-200 p-4"
                >
                  <div className="flex items-center justify-between gap-3">
                    <p className="font-medium text-gray-900">{item.name}</p>
                    <Badge
                      variant={
                        item.status === "Valid" ? "default" : "destructive"
                      }
                    >
                      {item.status}
                    </Badge>
                  </div>
                  <p className="mt-2 text-sm text-gray-600">
                    Expires {item.expiry}
                  </p>
                  <p className="mt-2 text-sm text-gray-600">{item.note}</p>
                </div>
              ))}
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
