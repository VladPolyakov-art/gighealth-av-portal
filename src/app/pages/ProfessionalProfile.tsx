import { Link, useParams, useSearchParams } from "react-router";
import {
  FileText,
  Mail,
  MapPin,
  Phone,
  Upload,
  BriefcaseMedical,
} from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "../components/ui/card";
import { Button } from "../components/ui/button";
import { Badge } from "../components/ui/badge";
import {
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from "../components/ui/tabs";
import { getProfessionalById } from "../data/professionals";

function ComplianceRing({ value }: { value: number }) {
  return (
    <div className="flex items-center gap-4 rounded-2xl border border-gray-200 bg-gray-50 p-4">
      <div
        className="flex h-20 w-20 items-center justify-center rounded-full"
        style={{
          background: `conic-gradient(rgb(37 99 235) ${value * 3.6}deg, rgb(229 231 235) 0deg)`,
        }}
      >
        <div className="flex h-14 w-14 items-center justify-center rounded-full bg-white text-sm font-semibold text-gray-900">
          {value}%
        </div>
      </div>
      <div>
        <p className="text-sm font-medium text-gray-900">Global Readiness</p>
        <p className="text-sm text-gray-500">
          Master documents available for auto-fill during submission.
        </p>
      </div>
    </div>
  );
}

export function ProfessionalProfile() {
  const { id } = useParams();
  const [searchParams] = useSearchParams();
  const professional = getProfessionalById(id);
  const captureMode = searchParams.get("capture") === "1";

  if (!professional) {
    return (
      <div className="p-6">
        <Card>
          <CardContent className="flex flex-col items-start gap-4 pt-6">
            <div>
              <h1 className="text-2xl font-semibold text-gray-900">
                Professional not found
              </h1>
              <p className="mt-1 text-gray-600">
                The requested profile is not available in the agency database.
              </p>
            </div>
            <Button asChild variant="outline">
              <Link to="/professionals">Back to Candidate Database</Link>
            </Button>
          </CardContent>
        </Card>
      </div>
    );
  }

  const profileResumeSection = (
    <div className="space-y-6">
      {captureMode && (
        <div>
          <h2 className="text-xl font-semibold text-gray-900">Profile &amp; Resume</h2>
          <p className="mt-1 text-sm text-gray-500">
            Resume preview, work history, and active certifications.
          </p>
        </div>
      )}
      <Card>
        <CardHeader>
          <CardTitle>Resume Viewer</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="rounded-2xl border border-dashed border-gray-300 bg-gray-50 p-6">
            <div className="flex items-center gap-3">
              <FileText className="h-6 w-6 text-blue-600" />
              <div>
                <p className="font-medium text-gray-900">
                  {professional.name.toLowerCase().replaceAll(" ", "_")}_resume.pdf
                </p>
                <p className="text-sm text-gray-500">
                  Integrated preview placeholder for recruiter review.
                </p>
              </div>
            </div>
          </div>
          <div>
            <p className="text-sm font-medium text-gray-900">
              Professional Summary
            </p>
            <p className="mt-2 text-sm leading-6 text-gray-600">
              {professional.summary}
            </p>
          </div>
        </CardContent>
      </Card>

      <div className="grid gap-6 lg:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>Work History</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            {professional.assignmentsHistory.length > 0 ? (
              professional.assignmentsHistory.map((assignment) => (
                <div
                  key={`${assignment.facility}-${assignment.startDate}`}
                  className="rounded-2xl border border-gray-200 p-4"
                >
                  <p className="font-medium text-gray-900">{assignment.facility}</p>
                  <p className="text-sm text-gray-500">{assignment.unit}</p>
                  <p className="mt-2 text-sm text-gray-600">
                    {assignment.startDate} to {assignment.endDate}
                  </p>
                  <p className="mt-2 text-sm text-gray-600">{assignment.note}</p>
                </div>
              ))
            ) : (
              <p className="text-sm text-gray-500">
                Historical placements will populate here after completed
                contracts.
              </p>
            )}
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Certifications</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            {professional.certifications.map((certification) => (
              <div
                key={certification}
                className="flex items-center justify-between rounded-2xl border border-gray-200 p-4"
              >
                <div>
                  <p className="font-medium text-gray-900">{certification}</p>
                  <p className="text-sm text-gray-500">
                    Expiration tracked in Master Vault
                  </p>
                </div>
                <Badge variant="outline">Active</Badge>
              </div>
            ))}
          </CardContent>
        </Card>
      </div>
    </div>
  );

  const documentsSection = (
    <div className="space-y-6">
      {captureMode && (
        <div>
          <h2 className="text-xl font-semibold text-gray-900">Documents</h2>
          <p className="mt-1 text-sm text-gray-500">
            Master vault records used to auto-fill compliance requirements.
          </p>
        </div>
      )}
      <Card>
        <CardHeader>
          <CardTitle>Master Vault</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          {professional.documents.length > 0 ? (
            professional.documents.map((document) => (
              <div
                key={document.name}
                className="rounded-2xl border border-gray-200 p-4"
              >
                <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
                  <div>
                    <p className="font-medium text-gray-900">{document.name}</p>
                    <p className="text-sm text-gray-500">{document.category}</p>
                  </div>
                  <div className="flex flex-wrap items-center gap-3">
                    <Badge
                      variant={document.status === "Valid" ? "default" : "outline"}
                    >
                      {document.status}
                    </Badge>
                    <span className="text-sm text-gray-500">
                      Expires {document.expiry}
                    </span>
                  </div>
                </div>
                <p className="mt-3 text-sm text-gray-600">{document.note}</p>
              </div>
            ))
          ) : (
            <p className="text-sm text-gray-500">
              No master documents uploaded yet. Global requirements will auto-fill
              from this vault once records are added.
            </p>
          )}
        </CardContent>
      </Card>
    </div>
  );

  const submissionsSection = (
    <div className="space-y-6">
      {captureMode && (
        <div>
          <h2 className="text-xl font-semibold text-gray-900">Submissions History</h2>
          <p className="mt-1 text-sm text-gray-500">
            Chronological paper trail of prior job submissions and outcomes.
          </p>
        </div>
      )}
      <Card>
        <CardHeader>
          <CardTitle>Paper Trail</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          {professional.submissionsHistory.length > 0 ? (
            professional.submissionsHistory.map((submission) => (
              <div
                key={`${submission.facility}-${submission.submittedOn}`}
                className="rounded-2xl border border-gray-200 p-4"
              >
                <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
                  <div>
                    <p className="font-medium text-gray-900">{submission.facility}</p>
                    <p className="text-sm text-gray-500">{submission.role}</p>
                  </div>
                  <div className="flex items-center gap-3">
                    <Badge variant="secondary">{submission.status}</Badge>
                    <span className="text-sm text-gray-500">
                      Submitted {submission.submittedOn}
                    </span>
                  </div>
                </div>
                <p className="mt-3 text-sm text-gray-600">{submission.note}</p>
              </div>
            ))
          ) : (
            <p className="text-sm text-gray-500">
              No prior submissions logged for this professional yet.
            </p>
          )}
        </CardContent>
      </Card>
    </div>
  );

  const assignmentsSection = (
    <div className="space-y-6">
      {captureMode && (
        <div>
          <h2 className="text-xl font-semibold text-gray-900">Assignments</h2>
          <p className="mt-1 text-sm text-gray-500">
            Active contract details and completed placement history.
          </p>
        </div>
      )}
      <div className="grid gap-6 lg:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>Active Contract</CardTitle>
          </CardHeader>
          <CardContent>
            {professional.currentAssignment ? (
              <div className="space-y-4 rounded-2xl border border-gray-200 p-4">
                <div className="flex items-center gap-2">
                  <BriefcaseMedical className="h-4 w-4 text-blue-600" />
                  <p className="font-medium text-gray-900">
                    {professional.currentAssignment.facility}
                  </p>
                </div>
                <div className="grid gap-3 text-sm text-gray-600 sm:grid-cols-2">
                  <p>Unit: {professional.currentAssignment.unit}</p>
                  <p>Shift: {professional.currentAssignment.shift}</p>
                  <p>Start: {professional.currentAssignment.startDate}</p>
                  <p>End: {professional.currentAssignment.endDate}</p>
                  <p>Bill Rate: {professional.currentAssignment.billRate}</p>
                </div>
              </div>
            ) : (
              <p className="text-sm text-gray-500">
                No active contract is attached to this profile.
              </p>
            )}
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Historical Placements</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            {professional.assignmentsHistory.length > 0 ? (
              professional.assignmentsHistory.map((assignment) => (
                <div
                  key={`${assignment.facility}-${assignment.endDate}`}
                  className="rounded-2xl border border-gray-200 p-4"
                >
                  <p className="font-medium text-gray-900">{assignment.facility}</p>
                  <p className="text-sm text-gray-500">{assignment.unit}</p>
                  <p className="mt-2 text-sm text-gray-600">
                    {assignment.startDate} to {assignment.endDate}
                  </p>
                  <p className="mt-2 text-sm text-gray-600">{assignment.note}</p>
                </div>
              ))
            ) : (
              <p className="text-sm text-gray-500">
                Completed contracts and rehire eligibility will appear here.
              </p>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );

  return (
    <div className="p-6 space-y-6">
      <div className="flex flex-col gap-4 xl:flex-row xl:items-start xl:justify-between">
        <div>
          <div>
            <h1 className="text-3xl font-bold text-gray-900">{professional.name}</h1>
            <div className="mt-2 flex flex-wrap items-center gap-2">
              <Badge variant="outline">{professional.specialty}</Badge>
              <Badge>{professional.availability}</Badge>
              <Badge variant="secondary">{professional.yearsExperience} years</Badge>
            </div>
          </div>
        </div>
        <div className="flex flex-wrap gap-3">
          <Button variant="outline" asChild>
            <Link to={`/professionals/${professional.id}/edit`}>Edit Profile</Link>
          </Button>
          <Button variant="outline">
            <Upload className="mr-2 h-4 w-4" />
            Upload Resume
          </Button>
          <Button asChild>
            <Link to={`/submissions/create?professionalId=${professional.id}`}>
              Submit to Job
            </Link>
          </Button>
        </div>
      </div>

      <div className="grid gap-6 xl:grid-cols-[320px_minmax(0,1fr)]">
        <Card className="h-fit">
          <CardHeader>
            <CardTitle>Profile Summary</CardTitle>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="flex items-center gap-4">
              <div className="flex h-16 w-16 items-center justify-center rounded-full bg-blue-100 text-xl font-semibold text-blue-700">
                {professional.name
                  .split(" ")
                  .map((name) => name[0])
                  .join("")}
              </div>
              <div>
                <p className="font-medium text-gray-900">{professional.name}</p>
                <p className="text-sm text-gray-500">{professional.specialty}</p>
              </div>
            </div>

            <div className="space-y-3 text-sm text-gray-700">
              <div className="flex items-start gap-3">
                <Phone className="mt-0.5 h-4 w-4 text-gray-400" />
                <span>{professional.phone}</span>
              </div>
              <div className="flex items-start gap-3">
                <Mail className="mt-0.5 h-4 w-4 text-gray-400" />
                <span>{professional.email}</span>
              </div>
              <div className="flex items-start gap-3">
                <MapPin className="mt-0.5 h-4 w-4 text-gray-400" />
                <span>{professional.address}</span>
              </div>
            </div>

            <ComplianceRing value={professional.compliance} />

            <div className="rounded-2xl border border-gray-200 p-4">
              <p className="text-sm font-medium text-gray-900">NPI Verification</p>
              <p className="mt-1 text-sm text-gray-600">
                NPI #{professional.npiNumber} linked for recruiter-side clinical
                standing review.
              </p>
            </div>
          </CardContent>
        </Card>

        {captureMode ? (
          <div className="space-y-8">
            {profileResumeSection}
            {documentsSection}
            {submissionsSection}
            {assignmentsSection}
          </div>
        ) : (
          <Tabs defaultValue="profile" className="space-y-4">
            <TabsList className="w-full justify-start overflow-x-auto rounded-2xl bg-white p-1">
              <TabsTrigger value="profile">Profile &amp; Resume</TabsTrigger>
              <TabsTrigger value="documents">Documents</TabsTrigger>
              <TabsTrigger value="submissions">Submissions History</TabsTrigger>
              <TabsTrigger value="assignments">Assignments</TabsTrigger>
            </TabsList>

            <TabsContent value="profile">{profileResumeSection}</TabsContent>
            <TabsContent value="documents">{documentsSection}</TabsContent>
            <TabsContent value="submissions">{submissionsSection}</TabsContent>
            <TabsContent value="assignments">{assignmentsSection}</TabsContent>
          </Tabs>
        )}
      </div>
    </div>
  );
}
