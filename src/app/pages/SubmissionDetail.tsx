import { useParams, Link } from "react-router";
import { Card, CardContent, CardHeader, CardTitle } from "../components/ui/card";
import { Button } from "../components/ui/button";
import { Badge } from "../components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "../components/ui/tabs";
import { Progress } from "../components/ui/progress";
import { Avatar, AvatarFallback } from "../components/ui/avatar";
import {
  ArrowLeft,
  CheckCircle,
  Clock,
  FileText,
  MessageSquare,
  Upload,
  AlertTriangle,
} from "lucide-react";
import { Separator } from "../components/ui/separator";

const submissionData = {
  id: "SUB-2024-0145",
  candidateName: "Sarah Johnson",
  candidateEmail: "sarah.johnson@email.com",
  candidatePhone: "(555) 123-4567",
  job: "Travel RN - ICU",
  facility: "St. Mary's Hospital",
  location: "San Francisco, CA",
  status: "shortlisted",
  compliance: 95,
  submittedDate: "03/20/2026",
  expectedStartDate: "04/15/2026",
  expectedPayRate: "$58/hr",
  billRate: "$95/hr",
};

const timeline = [
  {
    date: "03/22/2026 2:30 PM",
    status: "Shortlisted",
    description: "Client has moved candidate to shortlist for interviews",
    user: "St. Mary's Hospital",
  },
  {
    date: "03/21/2026 9:15 AM",
    status: "Client Review",
    description: "Submission reviewed by hiring manager",
    user: "St. Mary's Hospital",
  },
  {
    date: "03/20/2026 3:45 PM",
    status: "Submitted",
    description: "Candidate submitted to client for review",
    user: "Account Manager",
  },
  {
    date: "03/20/2026 2:15 PM",
    status: "Compliance Check",
    description: "All required documents verified and approved",
    user: "System",
  },
  {
    date: "03/20/2026 1:00 PM",
    status: "Created",
    description: "Submission created and prepared",
    user: "Account Manager",
  },
];

const documents = [
  {
    name: "RN License - California",
    status: "approved",
    expiration: "12/31/2027",
    uploaded: "03/15/2026",
  },
  {
    name: "BLS Certification",
    status: "approved",
    expiration: "08/20/2026",
    uploaded: "03/15/2026",
  },
  {
    name: "ACLS Certification",
    status: "approved",
    expiration: "10/15/2026",
    uploaded: "03/15/2026",
  },
  {
    name: "Background Check",
    status: "approved",
    expiration: "03/20/2027",
    uploaded: "03/18/2026",
  },
  {
    name: "Drug Screen",
    status: "pending",
    expiration: "—",
    uploaded: "03/19/2026",
  },
  {
    name: "Resume",
    status: "approved",
    expiration: "—",
    uploaded: "03/20/2026",
  },
];

const messages = [
  {
    date: "03/21/2026 9:30 AM",
    from: "St. Mary's Hospital",
    message:
      "We'd like to schedule a phone interview with Sarah. Is she available this week?",
  },
  {
    date: "03/21/2026 11:15 AM",
    from: "Account Manager",
    message:
      "Yes, Sarah is available Thursday or Friday afternoon. Please let us know your preferred time.",
  },
];

export function SubmissionDetail() {
  const { id } = useParams();

  return (
    <div className="p-6 space-y-6">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-4">
          <Button variant="ghost" size="icon" asChild>
            <Link to="/submissions">
              <ArrowLeft className="h-5 w-5" />
            </Link>
          </Button>
          <div>
            <h1 className="text-3xl font-bold text-gray-900">
              Submission Detail
            </h1>
            <p className="text-gray-600 mt-1">
              {submissionData.id} • {submissionData.candidateName}
            </p>
          </div>
        </div>
        <div className="flex gap-2">
          <Button variant="outline">Print</Button>
          <Button variant="outline">Export PDF</Button>
        </div>
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        <div className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Candidate Information</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-center gap-4">
                <Avatar className="h-16 w-16">
                  <AvatarFallback className="text-lg bg-blue-100 text-blue-700">
                    SJ
                  </AvatarFallback>
                </Avatar>
                <div>
                  <div className="font-semibold text-lg">
                    {submissionData.candidateName}
                  </div>
                  <div className="text-sm text-gray-600">
                    {submissionData.candidateEmail}
                  </div>
                  <div className="text-sm text-gray-600">
                    {submissionData.candidatePhone}
                  </div>
                </div>
              </div>

              <Separator />

              <div className="space-y-3">
                <div>
                  <div className="text-sm text-gray-600">Status</div>
                  <Badge className="mt-1 bg-blue-600 text-white hover:bg-blue-700">
                    Shortlisted
                  </Badge>
                </div>

                <div>
                  <div className="text-sm text-gray-600">Compliance</div>
                  <div className="flex items-center gap-2 mt-1">
                    <Progress value={submissionData.compliance} className="flex-1" />
                    <span className="text-sm font-semibold">
                      {submissionData.compliance}%
                    </span>
                  </div>
                </div>

                <div>
                  <div className="text-sm text-gray-600">Submitted</div>
                  <div className="font-medium mt-1">
                    {submissionData.submittedDate}
                  </div>
                </div>

                <div>
                  <div className="text-sm text-gray-600">Expected Start</div>
                  <div className="font-medium mt-1">
                    {submissionData.expectedStartDate}
                  </div>
                </div>

                <div>
                  <div className="text-sm text-gray-600">Pay Rate</div>
                  <div className="font-medium mt-1">
                    {submissionData.expectedPayRate}
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Job Details</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <div>
                <div className="text-sm text-gray-600">Position</div>
                <div className="font-medium mt-1">{submissionData.job}</div>
              </div>

              <div>
                <div className="text-sm text-gray-600">Facility</div>
                <div className="font-medium mt-1">{submissionData.facility}</div>
              </div>

              <div>
                <div className="text-sm text-gray-600">Location</div>
                <div className="font-medium mt-1">{submissionData.location}</div>
              </div>

              <div>
                <div className="text-sm text-gray-600">Bill Rate</div>
                <div className="font-medium mt-1 text-green-700">
                  {submissionData.billRate}
                </div>
              </div>

              <Button variant="outline" className="w-full mt-4" asChild>
                <Link to="/jobs">View Job Details</Link>
              </Button>
            </CardContent>
          </Card>
        </div>

        <div className="lg:col-span-2">
          <Tabs defaultValue="overview" className="space-y-6">
            <TabsList className="grid w-full grid-cols-4">
              <TabsTrigger value="overview">Overview</TabsTrigger>
              <TabsTrigger value="compliance">
                Compliance
                <Badge variant="secondary" className="ml-2">
                  1
                </Badge>
              </TabsTrigger>
              <TabsTrigger value="timeline">Timeline</TabsTrigger>
              <TabsTrigger value="messages">
                Messages
                <Badge variant="secondary" className="ml-2">
                  2
                </Badge>
              </TabsTrigger>
            </TabsList>

            <TabsContent value="overview">
              <Card>
                <CardHeader>
                  <CardTitle>Overview</CardTitle>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div>
                    <h3 className="font-semibold mb-2">Submission Notes</h3>
                    <p className="text-sm text-gray-600">
                      Sarah is an experienced ICU nurse with 7+ years of
                      experience in high-acuity settings. She has strong ECMO
                      and ventilator management skills and is looking for a
                      travel assignment in California. She is available to
                      start mid-April and is flexible with assignment duration.
                    </p>
                  </div>

                  <Separator />

                  <div>
                    <h3 className="font-semibold mb-3">Client Feedback</h3>
                    <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
                      <div className="flex items-start gap-3">
                        <CheckCircle className="h-5 w-5 text-blue-600 mt-0.5" />
                        <div>
                          <div className="font-medium text-blue-900">
                            Strong Candidate
                          </div>
                          <p className="text-sm text-blue-800 mt-1">
                            Impressive ICU experience and certifications. Moving
                            to interview stage. Please coordinate with Sarah for
                            availability this week.
                          </p>
                          <p className="text-xs text-blue-700 mt-2">
                            St. Mary's Hospital • 03/22/2026
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>

                  <Separator />

                  <div>
                    <h3 className="font-semibold mb-2">Resume</h3>
                    <Button variant="outline">
                      <FileText className="h-4 w-4 mr-2" />
                      Download Resume
                    </Button>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="compliance">
              <Card>
                <CardHeader>
                  <CardTitle>Compliance Documents</CardTitle>
                  <p className="text-sm text-gray-600">
                    Required documents for this submission
                  </p>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    {documents.map((doc, index) => (
                      <div
                        key={index}
                        className="flex items-center justify-between p-3 border rounded-lg"
                      >
                        <div className="flex items-center gap-3">
                          {doc.status === "approved" ? (
                            <CheckCircle className="h-5 w-5 text-green-600" />
                          ) : doc.status === "pending" ? (
                            <Clock className="h-5 w-5 text-amber-600" />
                          ) : (
                            <AlertTriangle className="h-5 w-5 text-red-600" />
                          )}
                          <div>
                            <div className="font-medium">{doc.name}</div>
                            <div className="text-xs text-gray-500">
                              Uploaded: {doc.uploaded}
                              {doc.expiration !== "—" &&
                                ` • Expires: ${doc.expiration}`}
                            </div>
                          </div>
                        </div>
                        <div className="flex items-center gap-2">
                          <Badge
                            variant={
                              doc.status === "approved"
                                ? "default"
                                : doc.status === "pending"
                                  ? "secondary"
                                  : "destructive"
                            }
                          >
                            {doc.status}
                          </Badge>
                          <Button variant="ghost" size="sm">
                            <FileText className="h-4 w-4" />
                          </Button>
                        </div>
                      </div>
                    ))}
                  </div>

                  <Button className="w-full mt-4" variant="outline">
                    <Upload className="h-4 w-4 mr-2" />
                    Upload Additional Document
                  </Button>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="timeline">
              <Card>
                <CardHeader>
                  <CardTitle>Status Timeline</CardTitle>
                  <p className="text-sm text-gray-600">
                    Complete audit history of this submission
                  </p>
                </CardHeader>
                <CardContent>
                  <div className="space-y-6">
                    {timeline.map((event, index) => (
                      <div key={index} className="flex gap-4">
                        <div className="relative">
                          <div className="h-10 w-10 rounded-full bg-blue-100 flex items-center justify-center">
                            <div className="h-3 w-3 rounded-full bg-blue-600" />
                          </div>
                          {index < timeline.length - 1 && (
                            <div className="absolute left-1/2 top-10 bottom-0 w-0.5 bg-gray-200 -translate-x-1/2" />
                          )}
                        </div>
                        <div className="flex-1 pb-6">
                          <div className="flex items-start justify-between">
                            <div>
                              <div className="font-medium">{event.status}</div>
                              <p className="text-sm text-gray-600 mt-1">
                                {event.description}
                              </p>
                              <div className="flex items-center gap-2 text-xs text-gray-500 mt-2">
                                <span>{event.date}</span>
                                <span>•</span>
                                <span>{event.user}</span>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="messages">
              <Card>
                <CardHeader>
                  <CardTitle>Messages</CardTitle>
                  <p className="text-sm text-gray-600">
                    Communication thread for this submission
                  </p>
                </CardHeader>
                <CardContent className="space-y-4">
                  {messages.map((message, index) => (
                    <div key={index} className="border rounded-lg p-4">
                      <div className="flex items-start justify-between mb-2">
                        <div className="font-medium">{message.from}</div>
                        <div className="text-xs text-gray-500">
                          {message.date}
                        </div>
                      </div>
                      <p className="text-sm text-gray-700">{message.message}</p>
                    </div>
                  ))}

                  <div className="pt-4">
                    <Button className="w-full">
                      <MessageSquare className="h-4 w-4 mr-2" />
                      Send Message
                    </Button>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>
          </Tabs>
        </div>
      </div>
    </div>
  );
}
