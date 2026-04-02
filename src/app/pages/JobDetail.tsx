import { Link, useParams } from "react-router";
import { Badge } from "../components/ui/badge";
import { Button } from "../components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "../components/ui/card";
import { Separator } from "../components/ui/separator";
import { jobs, statusConfig } from "./JobFeed";
import {
  Briefcase,
  Building2,
  Calendar,
  CheckCircle2,
  Clock3,
  DollarSign,
  FileCheck2,
  MapPin,
  Share2,
  ShieldCheck,
  Users,
} from "lucide-react";

const complianceChecklist = [
  {
    name: "Active RN License",
    category: "Licensure",
    mandatory: "Yes",
    timing: "Before submission",
  },
  {
    name: "BLS Certification",
    category: "Certification",
    mandatory: "Yes",
    timing: "Before submission",
  },
  {
    name: "ACLS Certification",
    category: "Certification",
    mandatory: "Yes",
    timing: "Before start",
  },
  {
    name: "TB Test",
    category: "Health Screening",
    mandatory: "Yes",
    timing: "Before start",
  },
  {
    name: "Skills Checklist",
    category: "Competency",
    mandatory: "No",
    timing: "Before submission",
  },
];

export function JobDetail() {
  const { id } = useParams();
  const job = jobs.find((item) => item.id === id) ?? jobs[0];
  const status = statusConfig[job.status];
  const deadlinePassed = new Date(job.deadline).getTime() < Date.now();
  const canSubmit =
    job.status !== "filled" && job.positionsRemaining > 0 && !deadlinePassed;

  return (
    <div className="p-6 space-y-6">
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div className="space-y-3">
          <div className="flex flex-wrap items-center gap-3">
            <h1 className="text-3xl font-bold text-gray-900">{job.title}</h1>
            <Badge className={status.color}>{status.label}</Badge>
            <Badge variant="outline">{job.id}</Badge>
          </div>
          <p className="text-gray-600">
            Full distributed job details, requirements, compliance needs, and submission rules.
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-3">
          <Button variant="outline">
            <Share2 className="mr-2 h-4 w-4" />
            Share with Team
          </Button>
          <Button variant="outline">Save for Later</Button>
          <Button asChild={canSubmit} disabled={!canSubmit}>
            {canSubmit ? (
              <Link to="/submissions/create">Submit Candidate</Link>
            ) : (
              <span>Submit Candidate</span>
            )}
          </Button>
        </div>
      </div>

      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-6">
        <Card>
          <CardContent className="flex items-center gap-3 pt-6">
            <Building2 className="h-5 w-5 text-blue-700" />
            <div>
              <div className="text-xs uppercase tracking-wide text-gray-500">Facility</div>
              <div className="font-semibold">{job.facility}</div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="flex items-center gap-3 pt-6">
            <MapPin className="h-5 w-5 text-blue-700" />
            <div>
              <div className="text-xs uppercase tracking-wide text-gray-500">City / State</div>
              <div className="font-semibold">{job.location}</div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="flex items-center gap-3 pt-6">
            <Briefcase className="h-5 w-5 text-blue-700" />
            <div>
              <div className="text-xs uppercase tracking-wide text-gray-500">Unit / Specialty</div>
              <div className="font-semibold">{job.unit}</div>
              <div className="text-sm text-gray-500">{job.specialty}</div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="flex items-center gap-3 pt-6">
            <Calendar className="h-5 w-5 text-blue-700" />
            <div>
              <div className="text-xs uppercase tracking-wide text-gray-500">Start / Duration</div>
              <div className="font-semibold">{job.startDate}</div>
              <div className="text-sm text-gray-500">{job.duration}</div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="flex items-center gap-3 pt-6">
            <DollarSign className="h-5 w-5 text-blue-700" />
            <div>
              <div className="text-xs uppercase tracking-wide text-gray-500">Bill Rate</div>
              <div className="font-semibold">{job.billRate}</div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="flex items-center gap-3 pt-6">
            <Users className="h-5 w-5 text-blue-700" />
            <div>
              <div className="text-xs uppercase tracking-wide text-gray-500">Positions</div>
              <div className="font-semibold">
                {job.positionsRemaining} remaining / {job.positionsTotal} total
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      <div className="grid gap-6 xl:grid-cols-[1.7fr_1fr]">
        <div className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Job Summary</CardTitle>
            </CardHeader>
            <CardContent className="grid gap-4 md:grid-cols-2">
              <div className="rounded-lg border p-4">
                <div className="text-sm text-gray-500">Shift</div>
                <div className="mt-1 font-medium">3x12 Nights</div>
              </div>
              <div className="rounded-lg border p-4">
                <div className="text-sm text-gray-500">Hours / Week</div>
                <div className="mt-1 font-medium">36 hours</div>
              </div>
              <div className="rounded-lg border p-4">
                <div className="text-sm text-gray-500">Job Type</div>
                <div className="mt-1 font-medium">{job.jobType}</div>
              </div>
              <div className="rounded-lg border p-4">
                <div className="text-sm text-gray-500">Submission Deadline</div>
                <div className="mt-1 font-medium">{deadlinePassed ? "Closed" : job.deadline}</div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Description</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3 text-sm leading-6 text-gray-700">
              <p>
                Gig Healthcare is seeking a qualified {job.title} for a {job.duration.toLowerCase()} assignment at{" "}
                {job.facility}. This role supports the {job.unit} team and requires a clinician with strong clinical
                judgment, communication skills, and the ability to start on schedule.
              </p>
              <p>
                The vendor should submit candidates who match the specialty, hold current required certifications, and
                can complete all pre-start compliance items within the requested timeline. Facility address is not shown
                here; only city and state are available until later workflow stages.
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Requirements</CardTitle>
            </CardHeader>
            <CardContent className="grid gap-4 md:grid-cols-2">
              <div className="rounded-lg border p-4">
                <div className="text-sm font-medium text-gray-900">Qualifications</div>
                <ul className="mt-3 space-y-2 text-sm text-gray-600">
                  <li>Minimum 2 years recent {job.specialty.toLowerCase()} experience</li>
                  <li>Prior travel or contract experience preferred</li>
                  <li>EMR adaptability and rapid onboarding readiness</li>
                </ul>
              </div>
              <div className="rounded-lg border p-4">
                <div className="text-sm font-medium text-gray-900">Certifications</div>
                <ul className="mt-3 space-y-2 text-sm text-gray-600">
                  <li>Active state licensure</li>
                  <li>BLS required</li>
                  <li>Role-specific advanced certs as applicable</li>
                </ul>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Compliance Checklist</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              {complianceChecklist.map((item) => (
                <div key={item.name} className="rounded-lg border p-4">
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <div>
                      <div className="font-medium text-gray-900">{item.name}</div>
                      <div className="text-sm text-gray-500">{item.category}</div>
                    </div>
                    <div className="flex flex-wrap gap-2">
                      <Badge variant="outline">{item.mandatory === "Yes" ? "Mandatory" : "Optional"}</Badge>
                      <Badge variant="secondary">{item.timing}</Badge>
                    </div>
                  </div>
                </div>
              ))}
            </CardContent>
          </Card>
        </div>

        <div className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Rate Card</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4 text-sm">
              <div className="flex items-center justify-between">
                <span className="text-gray-500">Bill Rate</span>
                <span className="font-semibold text-green-700">{job.billRate}</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-gray-500">OT Bill Rate</span>
                <span className="font-semibold">$142.50/hr</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-gray-500">Holiday Rate</span>
                <span className="font-semibold">$190.00/hr</span>
              </div>
              <Separator />
              <p className="text-xs text-gray-500">
                Rate visibility may vary based on your Gig contract and pricing permissions.
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Submission Rules</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4 text-sm">
              <div className="flex items-start gap-3 rounded-lg border p-4">
                <FileCheck2 className="mt-0.5 h-4 w-4 text-blue-700" />
                <div>
                  <div className="font-medium text-gray-900">Required documents per submission</div>
                  <div className="text-gray-600">Resume, active license, BLS, skills checklist, and two references.</div>
                </div>
              </div>
              <div className="flex items-start gap-3 rounded-lg border p-4">
                <Clock3 className="mt-0.5 h-4 w-4 text-blue-700" />
                <div>
                  <div className="font-medium text-gray-900">Max submissions allowed</div>
                  <div className="text-gray-600">Up to 3 candidates per vendor for this requisition.</div>
                </div>
              </div>
              <div className="flex items-start gap-3 rounded-lg border p-4">
                <ShieldCheck className="mt-0.5 h-4 w-4 text-blue-700" />
                <div>
                  <div className="font-medium text-gray-900">Submission deadline</div>
                  <div className="text-gray-600">{deadlinePassed ? "Closed" : `Submit before ${job.deadline}`}</div>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Facility Info</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3 text-sm text-gray-600">
              <div className="font-medium text-gray-900">{job.facility}</div>
              <div>{job.location}</div>
              <div>{job.unit}</div>
              <div className="rounded-lg border border-blue-100 bg-blue-50 p-3 text-blue-900">
                Full street address is intentionally hidden until later workflow stages.
              </div>
            </CardContent>
          </Card>

          <Card className="border-green-200 bg-green-50">
            <CardContent className="pt-6">
              <div className="flex items-start gap-3">
                <CheckCircle2 className="mt-0.5 h-5 w-5 text-green-700" />
                <div>
                  <div className="font-medium text-green-900">Qualified vendor match</div>
                  <p className="mt-1 text-sm text-green-800">
                    This job is visible because it matches your current coverage, offered specialties, and distribution
                    tier eligibility.
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
