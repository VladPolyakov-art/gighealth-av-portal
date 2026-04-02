import { useState } from "react";
import { Link } from "react-router";
import { Card, CardContent, CardHeader, CardTitle } from "../components/ui/card";
import { Button } from "../components/ui/button";
import { Badge } from "../components/ui/badge";
import { Input } from "../components/ui/input";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "../components/ui/table";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "../components/ui/select";
import { Search, Filter, MapPin, Calendar, DollarSign } from "lucide-react";

export const jobs = [
  {
    id: "REQ-2024-1234",
    createdAt: "2026-03-27",
    status: "new",
    title: "Travel RN - ICU",
    facility: "St. Mary's Hospital",
    unit: "Intensive Care Unit",
    specialty: "Critical Care",
    jobType: "Travel",
    billRate: "$95/hr",
    startDate: "04/15/2026",
    duration: "13 weeks",
    positionsTotal: 3,
    positionsRemaining: 2,
    deadline: "03/28/2026",
    location: "San Francisco, CA",
  },
  {
    id: "REQ-2024-1235",
    createdAt: "2026-03-26",
    status: "viewed",
    title: "Physical Therapist",
    facility: "Valley Medical Center",
    unit: "Orthopedics",
    specialty: "Physical Therapy",
    jobType: "Local Contract",
    billRate: "$78/hr",
    startDate: "04/22/2026",
    duration: "8 weeks",
    positionsTotal: 2,
    positionsRemaining: 1,
    deadline: "03/30/2026",
    location: "Phoenix, AZ",
  },
  {
    id: "REQ-2024-1236",
    createdAt: "2026-03-25",
    status: "submitted",
    title: "Travel RN - ER",
    facility: "Metro General Hospital",
    unit: "Emergency Department",
    specialty: "Emergency Nursing",
    jobType: "Travel",
    billRate: "$88/hr",
    startDate: "04/08/2026",
    duration: "13 weeks",
    positionsTotal: 5,
    positionsRemaining: 3,
    deadline: "03/26/2026",
    location: "Seattle, WA",
  },
  {
    id: "REQ-2024-1237",
    createdAt: "2026-03-24",
    status: "new",
    title: "Respiratory Therapist",
    facility: "Coastal Healthcare",
    unit: "Pulmonary",
    specialty: "Respiratory Therapy",
    jobType: "Local Contract",
    billRate: "$72/hr",
    startDate: "05/01/2026",
    duration: "12 weeks",
    positionsTotal: 2,
    positionsRemaining: 2,
    deadline: "04/05/2026",
    location: "Portland, OR",
  },
  {
    id: "REQ-2024-1238",
    createdAt: "2026-03-23",
    status: "new",
    title: "Travel RN - Oncology",
    facility: "University Medical Center",
    unit: "Cancer Care",
    specialty: "Oncology Nursing",
    jobType: "Travel",
    billRate: "$92/hr",
    startDate: "04/29/2026",
    duration: "13 weeks",
    positionsTotal: 4,
    positionsRemaining: 4,
    deadline: "04/10/2026",
    location: "Denver, CO",
  },
  {
    id: "REQ-2024-1239",
    createdAt: "2026-03-22",
    status: "viewed",
    title: "Surgical Technologist",
    facility: "Regional Surgery Center",
    unit: "Operating Room",
    specialty: "Surgical Services",
    jobType: "Per Diem",
    billRate: "$68/hr",
    startDate: "04/12/2026",
    duration: "10 weeks",
    positionsTotal: 3,
    positionsRemaining: 2,
    deadline: "03/27/2026",
    location: "Austin, TX",
  },
  {
    id: "REQ-2024-1240",
    createdAt: "2026-03-18",
    status: "filled",
    title: "Travel RN - Pediatrics",
    facility: "Children's Hospital",
    unit: "Pediatric Care",
    specialty: "Pediatrics",
    jobType: "Travel",
    billRate: "$86/hr",
    startDate: "03/20/2026",
    duration: "13 weeks",
    positionsTotal: 2,
    positionsRemaining: 0,
    deadline: "03/01/2026",
    location: "Boston, MA",
  },
];

export const statusConfig = {
  new: { label: "New", color: "bg-blue-600" },
  viewed: { label: "Viewed", color: "bg-gray-600" },
  submitted: { label: "Submitted", color: "bg-purple-600" },
  filled: { label: "Filled", color: "bg-green-600" },
};

export function JobFeed() {
  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");
  const [specialtyFilter, setSpecialtyFilter] = useState("all");
  const [locationFilter, setLocationFilter] = useState("all");
  const [jobTypeFilter, setJobTypeFilter] = useState("all");
  const [startDateFilter, setStartDateFilter] = useState("all");
  const [sortBy, setSortBy] = useState("newest");

  const filteredJobs = jobs
    .filter((job) => {
    const matchesSearch =
      job.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      job.facility.toLowerCase().includes(searchTerm.toLowerCase()) ||
      job.id.toLowerCase().includes(searchTerm.toLowerCase());

    const matchesStatus = statusFilter === "all" || job.status === statusFilter;
    const matchesSpecialty =
      specialtyFilter === "all" || job.specialty === specialtyFilter;
    const matchesLocation =
      locationFilter === "all" || job.location === locationFilter;
    const matchesJobType =
      jobTypeFilter === "all" || job.jobType === jobTypeFilter;

    const today = new Date("2026-03-27T00:00:00");
    const startDate = new Date(job.startDate);
    const diffDays =
      (startDate.getTime() - today.getTime()) / (1000 * 60 * 60 * 24);
    const matchesStartDate =
      startDateFilter === "all" ||
      (startDateFilter === "next-14" && diffDays <= 14) ||
      (startDateFilter === "next-30" && diffDays <= 30) ||
      (startDateFilter === "beyond-30" && diffDays > 30);

      return (
        matchesSearch &&
        matchesStatus &&
        matchesSpecialty &&
        matchesLocation &&
        matchesJobType &&
        matchesStartDate
      );
    })
    .sort((a, b) => {
      if (sortBy === "start-date") {
        return new Date(a.startDate).getTime() - new Date(b.startDate).getTime();
      }

      if (sortBy === "deadline") {
        return new Date(a.deadline).getTime() - new Date(b.deadline).getTime();
      }

      return new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime();
    });

  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Job Feed</h1>
          <p className="text-gray-600 mt-1">
            Browse and submit candidates to available opportunities
          </p>
        </div>
        <div className="flex items-center gap-3">
          <Button variant="outline" asChild>
            <Link to="/jobs/preferences">Distribution Preferences</Link>
          </Button>
          <Button asChild>
            <Link to="/submissions/create">Submit Candidate</Link>
          </Button>
        </div>
      </div>

      <Card className="border-blue-200 bg-blue-50">
        <CardContent className="pt-6">
          <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
            <div>
              <div className="text-sm font-medium text-blue-900">
                Distribution visibility is tier-based
              </div>
              <p className="text-sm text-blue-800 mt-1">
                Jobs shown here reflect your active coverage settings, current
                distribution tier, and qualification match.
              </p>
            </div>
            <div className="flex gap-2">
              <Badge className="bg-blue-600">New: {jobs.filter((job) => job.status === "new").length}</Badge>
              <Badge variant="secondary">Submitted: {jobs.filter((job) => job.status === "submitted").length}</Badge>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Filters */}
      <Card>
        <CardContent className="pt-6">
          <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-6">
            <div className="flex-1">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-400" />
                <Input
                  placeholder="Search jobs by title, facility, or Req ID..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10"
                />
              </div>
            </div>
            <Select value={statusFilter} onValueChange={setStatusFilter}>
              <SelectTrigger className="w-full">
                <SelectValue placeholder="Status" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Statuses</SelectItem>
                <SelectItem value="new">New</SelectItem>
                <SelectItem value="viewed">Viewed</SelectItem>
                <SelectItem value="submitted">Submitted</SelectItem>
                <SelectItem value="filled">Filled</SelectItem>
              </SelectContent>
            </Select>
            <Select value={specialtyFilter} onValueChange={setSpecialtyFilter}>
              <SelectTrigger className="w-full">
                <SelectValue placeholder="Specialty" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Specialties</SelectItem>
                <SelectItem value="Critical Care">Critical Care</SelectItem>
                <SelectItem value="Physical Therapy">Physical Therapy</SelectItem>
                <SelectItem value="Emergency Nursing">Emergency Nursing</SelectItem>
                <SelectItem value="Respiratory Therapy">Respiratory Therapy</SelectItem>
                <SelectItem value="Oncology Nursing">Oncology Nursing</SelectItem>
                <SelectItem value="Surgical Services">Surgical Services</SelectItem>
                <SelectItem value="Pediatrics">Pediatrics</SelectItem>
              </SelectContent>
            </Select>
            <Select value={locationFilter} onValueChange={setLocationFilter}>
              <SelectTrigger className="w-full">
                <SelectValue placeholder="Location" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Locations</SelectItem>
                {Array.from(new Set(jobs.map((job) => job.location))).map(
                  (location) => (
                    <SelectItem key={location} value={location}>
                      {location}
                    </SelectItem>
                  )
                )}
              </SelectContent>
            </Select>
            <Select value={jobTypeFilter} onValueChange={setJobTypeFilter}>
              <SelectTrigger className="w-full">
                <SelectValue placeholder="Job Type" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Job Types</SelectItem>
                <SelectItem value="Travel">Travel</SelectItem>
                <SelectItem value="Local Contract">Local Contract</SelectItem>
                <SelectItem value="Per Diem">Per Diem</SelectItem>
              </SelectContent>
            </Select>
            <Select value={startDateFilter} onValueChange={setStartDateFilter}>
              <SelectTrigger className="w-full">
                <SelectValue placeholder="Start Window" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Start Dates</SelectItem>
                <SelectItem value="next-14">Next 14 Days</SelectItem>
                <SelectItem value="next-30">Next 30 Days</SelectItem>
                <SelectItem value="beyond-30">Beyond 30 Days</SelectItem>
              </SelectContent>
            </Select>
            <Select value={sortBy} onValueChange={setSortBy}>
              <SelectTrigger className="w-full">
                <SelectValue placeholder="Sort By" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="newest">Newest First</SelectItem>
                <SelectItem value="start-date">Start Date</SelectItem>
                <SelectItem value="deadline">Deadline</SelectItem>
              </SelectContent>
            </Select>
            <Button variant="outline" className="w-full">
              <Filter className="h-4 w-4 mr-2" />
              More Filters
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Job Table */}
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <CardTitle>{filteredJobs.length} Available Jobs</CardTitle>
            <div className="flex gap-2 text-xs text-gray-600">
              <span className="flex items-center gap-1">
                <div className="h-2 w-2 rounded-full bg-blue-600" />
                New
              </span>
              <span className="flex items-center gap-1">
                <div className="h-2 w-2 rounded-full bg-gray-600" />
                Viewed
              </span>
              <span className="flex items-center gap-1">
                <div className="h-2 w-2 rounded-full bg-purple-600" />
                Submitted
              </span>
            </div>
          </div>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Status</TableHead>
                  <TableHead>Job Title</TableHead>
                  <TableHead>Req ID</TableHead>
                  <TableHead>Facility</TableHead>
                  <TableHead>Unit</TableHead>
                  <TableHead>Specialty</TableHead>
                  <TableHead>Bill Rate</TableHead>
                  <TableHead>Start Date</TableHead>
                  <TableHead>Duration</TableHead>
                  <TableHead>Positions</TableHead>
                  <TableHead>Deadline</TableHead>
                  <TableHead className="text-right">Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filteredJobs.map((job) => {
                  const status = statusConfig[job.status];
                  const deadlinePassed = new Date(job.deadline).getTime() < Date.now();
                  const isDeadlineSoon =
                    !deadlinePassed &&
                    new Date(job.deadline).getTime() - Date.now() <
                    3 * 24 * 60 * 60 * 1000;
                  const canSubmit =
                    job.status !== "filled" &&
                    job.positionsRemaining > 0 &&
                    !deadlinePassed;

                  return (
                    <TableRow key={job.id}>
                      <TableCell>
                        <div
                          className={`inline-flex items-center gap-2 rounded-full px-2.5 py-1 text-xs font-medium text-white ${status.color}`}
                        >
                          <div className="h-2 w-2 rounded-full bg-white/90" />
                          {status.label}
                        </div>
                      </TableCell>
                      <TableCell>
                        <div>
                          <div className="flex items-center gap-2">
                            <Link
                              to={`/jobs/${job.id}`}
                              className="font-medium text-slate-900 hover:text-blue-700 hover:underline"
                            >
                              {job.title}
                            </Link>
                            {job.status === "new" && (
                              <Badge className="bg-blue-600">NEW</Badge>
                            )}
                          </div>
                          <div className="text-xs text-gray-500 flex items-center gap-1 mt-0.5">
                            <MapPin className="h-3 w-3" />
                            {job.location}
                          </div>
                        </div>
                      </TableCell>
                      <TableCell className="font-mono text-sm">
                        {job.id}
                      </TableCell>
                      <TableCell>{job.facility}</TableCell>
                      <TableCell className="text-sm text-gray-600">
                        {job.unit}
                      </TableCell>
                      <TableCell className="text-sm text-gray-600">
                        {job.specialty}
                      </TableCell>
                      <TableCell>
                        <span className="font-semibold text-green-700">
                          {job.billRate}
                        </span>
                      </TableCell>
                      <TableCell className="text-sm">{job.startDate}</TableCell>
                      <TableCell className="text-sm">{job.duration}</TableCell>
                      <TableCell>
                        <span className="text-sm">
                          {job.positionsRemaining}/{job.positionsTotal}
                        </span>
                      </TableCell>
                      <TableCell>
                        <Badge
                          variant={isDeadlineSoon ? "destructive" : "secondary"}
                        >
                          {deadlinePassed ? "Closed" : job.deadline}
                        </Badge>
                      </TableCell>
                      <TableCell className="text-right">
                        <div className="flex items-center justify-end gap-2">
                          <Button variant="outline" size="sm" asChild>
                            <Link to={`/jobs/${job.id}`}>View Details</Link>
                          </Button>
                          <Button
                            size="sm"
                            disabled={!canSubmit}
                            asChild={canSubmit}
                          >
                            {canSubmit ? (
                              <Link to="/submissions/create">Submit</Link>
                            ) : (
                              <span>Submit</span>
                            )}
                          </Button>
                        </div>
                      </TableCell>
                    </TableRow>
                  );
                })}
              </TableBody>
            </Table>
          </div>
          <div className="flex items-center justify-between pt-4 text-sm text-gray-600">
            <div>Default sort: newest distributions first</div>
            <div>{filteredJobs.length} matching jobs</div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
