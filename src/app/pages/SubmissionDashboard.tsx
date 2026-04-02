import { useState } from "react";
import { Link } from "react-router";
import { Card, CardContent, CardHeader, CardTitle } from "../components/ui/card";
import { Button } from "../components/ui/button";
import { Badge } from "../components/ui/badge";
import { Input } from "../components/ui/input";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "../components/ui/tabs";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "../components/ui/table";
import { Search, MessageSquare, XCircle, Eye } from "lucide-react";
import { Progress } from "../components/ui/progress";

const submissions = [
  {
    id: "SUB-2024-0145",
    candidateName: "Sarah Johnson",
    job: "Travel RN - ICU",
    facility: "St. Mary's Hospital",
    status: "pending_review",
    compliance: 95,
    feedback: "new",
    submittedDate: "03/20/2026",
  },
  {
    id: "SUB-2024-0146",
    candidateName: "Michael Chen",
    job: "Physical Therapist",
    facility: "Valley Medical Center",
    status: "shortlisted",
    compliance: 100,
    feedback: null,
    submittedDate: "03/19/2026",
  },
  {
    id: "SUB-2024-0147",
    candidateName: "Jennifer Lopez",
    job: "Travel RN - ER",
    facility: "Metro General Hospital",
    status: "offered",
    compliance: 100,
    feedback: null,
    submittedDate: "03/15/2026",
  },
  {
    id: "SUB-2024-0148",
    candidateName: "David Park",
    job: "Respiratory Therapist",
    facility: "Coastal Healthcare",
    status: "placed",
    compliance: 100,
    feedback: null,
    submittedDate: "03/10/2026",
  },
  {
    id: "SUB-2024-0149",
    candidateName: "Emily Rodriguez",
    job: "Travel RN - Oncology",
    facility: "University Medical Center",
    status: "pending_review",
    compliance: 85,
    feedback: "new",
    submittedDate: "03/21/2026",
  },
  {
    id: "SUB-2024-0150",
    candidateName: "James Wilson",
    job: "Surgical Technologist",
    facility: "Regional Surgery Center",
    status: "declined",
    compliance: 90,
    feedback: null,
    submittedDate: "03/18/2026",
  },
  {
    id: "SUB-2024-0151",
    candidateName: "Maria Garcia",
    job: "Travel RN - Pediatrics",
    facility: "Children's Hospital",
    status: "shortlisted",
    compliance: 100,
    feedback: null,
    submittedDate: "03/17/2026",
  },
  {
    id: "SUB-2024-0152",
    candidateName: "Robert Taylor",
    job: "Travel RN - ICU",
    facility: "St. Mary's Hospital",
    status: "pending_review",
    compliance: 78,
    feedback: "new",
    submittedDate: "03/22/2026",
  },
];

const statusConfig = {
  pending_review: {
    label: "Pending Review",
    color: "bg-amber-500 text-white",
  },
  shortlisted: {
    label: "Shortlisted",
    color: "bg-blue-500 text-white",
  },
  offered: {
    label: "Offered",
    color: "bg-purple-500 text-white",
  },
  placed: {
    label: "Placed",
    color: "bg-green-500 text-white",
  },
  declined: {
    label: "Declined",
    color: "bg-gray-500 text-white",
  },
  withdrawn: {
    label: "Withdrawn",
    color: "bg-red-500 text-white",
  },
};

export function SubmissionDashboard() {
  const [searchTerm, setSearchTerm] = useState("");
  const [activeTab, setActiveTab] = useState("all");

  const filteredSubmissions = submissions.filter((sub) => {
    const matchesSearch =
      sub.candidateName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      sub.job.toLowerCase().includes(searchTerm.toLowerCase()) ||
      sub.id.toLowerCase().includes(searchTerm.toLowerCase());

    const matchesTab =
      activeTab === "all" ||
      (activeTab === "pending_review" && sub.status === "pending_review") ||
      (activeTab === "shortlisted" && sub.status === "shortlisted") ||
      (activeTab === "offered" && sub.status === "offered") ||
      (activeTab === "placed" && sub.status === "placed") ||
      (activeTab === "declined" &&
        (sub.status === "declined" || sub.status === "withdrawn"));

    return matchesSearch && matchesTab;
  });

  const counts = {
    all: submissions.length,
    pending_review: submissions.filter((s) => s.status === "pending_review")
      .length,
    shortlisted: submissions.filter((s) => s.status === "shortlisted").length,
    offered: submissions.filter((s) => s.status === "offered").length,
    placed: submissions.filter((s) => s.status === "placed").length,
    declined: submissions.filter(
      (s) => s.status === "declined" || s.status === "withdrawn"
    ).length,
  };

  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">
            Submission Dashboard
          </h1>
          <p className="text-gray-600 mt-1">
            Track and manage all candidate submissions
          </p>
        </div>
        <Button asChild>
          <Link to="/submissions/create">Create Submission</Link>
        </Button>
      </div>

      {/* Search */}
      <Card>
        <CardContent className="pt-6">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-400" />
            <Input
              placeholder="Search by candidate name, job, or submission ID..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-10"
            />
          </div>
        </CardContent>
      </Card>

      {/* Tabs and Table */}
      <Card>
        <CardHeader>
          <CardTitle>All Submissions</CardTitle>
        </CardHeader>
        <CardContent>
          <Tabs value={activeTab} onValueChange={setActiveTab}>
            <TabsList className="grid w-full grid-cols-6">
              <TabsTrigger value="all">
                All
                <Badge variant="secondary" className="ml-2">
                  {counts.all}
                </Badge>
              </TabsTrigger>
              <TabsTrigger value="pending_review">
                Pending Review
                <Badge variant="secondary" className="ml-2">
                  {counts.pending_review}
                </Badge>
              </TabsTrigger>
              <TabsTrigger value="shortlisted">
                Shortlisted
                <Badge variant="secondary" className="ml-2">
                  {counts.shortlisted}
                </Badge>
              </TabsTrigger>
              <TabsTrigger value="offered">
                Offered
                <Badge variant="secondary" className="ml-2">
                  {counts.offered}
                </Badge>
              </TabsTrigger>
              <TabsTrigger value="placed">
                Placed
                <Badge variant="secondary" className="ml-2">
                  {counts.placed}
                </Badge>
              </TabsTrigger>
              <TabsTrigger value="declined">
                Declined/Withdrawn
                <Badge variant="secondary" className="ml-2">
                  {counts.declined}
                </Badge>
              </TabsTrigger>
            </TabsList>

            <TabsContent value={activeTab} className="mt-6">
              <div className="overflow-x-auto">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Submission ID</TableHead>
                      <TableHead>Candidate Name</TableHead>
                      <TableHead>Job & Facility</TableHead>
                      <TableHead>Status</TableHead>
                      <TableHead>Compliance</TableHead>
                      <TableHead>Feedback</TableHead>
                      <TableHead>Submitted</TableHead>
                      <TableHead className="text-right">Actions</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {filteredSubmissions.map((submission) => {
                      const status = statusConfig[submission.status];
                      const isLowCompliance = submission.compliance < 90;

                      return (
                        <TableRow key={submission.id}>
                          <TableCell className="font-mono text-sm">
                            {submission.id}
                          </TableCell>
                          <TableCell>
                            <div className="font-medium">
                              {submission.candidateName}
                            </div>
                          </TableCell>
                          <TableCell>
                            <div>
                              <div className="font-medium text-sm">
                                {submission.job}
                              </div>
                              <div className="text-xs text-gray-500">
                                {submission.facility}
                              </div>
                            </div>
                          </TableCell>
                          <TableCell>
                            <Badge className={status.color}>
                              {status.label}
                            </Badge>
                          </TableCell>
                          <TableCell>
                            <div className="flex items-center gap-2">
                              <Progress
                                value={submission.compliance}
                                className="w-16 h-2"
                              />
                              <span
                                className={`text-sm font-medium ${
                                  isLowCompliance
                                    ? "text-red-600"
                                    : "text-gray-900"
                                }`}
                              >
                                {submission.compliance}%
                              </span>
                            </div>
                          </TableCell>
                          <TableCell>
                            {submission.feedback === "new" ? (
                              <Badge className="bg-blue-600 text-white hover:bg-blue-700">
                                New Feedback
                              </Badge>
                            ) : (
                              <span className="text-sm text-gray-400">—</span>
                            )}
                          </TableCell>
                          <TableCell className="text-sm">
                            {submission.submittedDate}
                          </TableCell>
                          <TableCell className="text-right">
                            <div className="flex items-center justify-end gap-2">
                              <Button
                                variant="ghost"
                                size="sm"
                                title="Message"
                              >
                                <MessageSquare className="h-4 w-4" />
                              </Button>
                              {submission.status !== "placed" &&
                                submission.status !== "declined" && (
                                  <Button
                                    variant="ghost"
                                    size="sm"
                                    title="Withdraw"
                                  >
                                    <XCircle className="h-4 w-4 text-red-600" />
                                  </Button>
                                )}
                              <Button variant="outline" size="sm" asChild>
                                <Link to={`/submissions/${submission.id}`}>
                                  <Eye className="h-4 w-4 mr-1" />
                                  View
                                </Link>
                              </Button>
                            </div>
                          </TableCell>
                        </TableRow>
                      );
                    })}
                  </TableBody>
                </Table>
              </div>
            </TabsContent>
          </Tabs>
        </CardContent>
      </Card>
    </div>
  );
}
