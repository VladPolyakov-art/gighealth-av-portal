import { useMemo, useState } from "react";
import { Link } from "react-router";
import {
  MoreHorizontal,
  Search,
  UserPlus,
  Mail,
  BriefcaseMedical,
} from "lucide-react";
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
import { Progress } from "../components/ui/progress";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "../components/ui/dropdown-menu";
import {
  professionals,
  type ProfessionalAvailability,
} from "../data/professionals";

const specialtyOptions = [
  "all",
  ...Array.from(new Set(professionals.map((professional) => professional.specialty))),
];

const availabilityOptions: Array<"all" | ProfessionalAvailability> = [
  "all",
  "Available",
  "On Assignment",
  "Unavailable",
];

function getAvailabilityBadgeVariant(availability: ProfessionalAvailability) {
  if (availability === "Available") return "default";
  if (availability === "On Assignment") return "secondary";
  return "outline";
}

function getComplianceLabel(compliance: number) {
  if (compliance === 100) return "Plug-and-play";
  if (compliance >= 90) return "Urgent-ready";
  return "Needs updates";
}

export function CandidateDatabase() {
  const [searchTerm, setSearchTerm] = useState("");
  const [specialtyFilter, setSpecialtyFilter] = useState("all");
  const [availabilityFilter, setAvailabilityFilter] = useState<
    "all" | ProfessionalAvailability
  >("all");
  const [complianceFilter, setComplianceFilter] = useState("all");

  const filteredProfessionals = useMemo(() => {
    return professionals.filter((professional) => {
      const term = searchTerm.trim().toLowerCase();
      const matchesSearch =
        term.length === 0 ||
        professional.name.toLowerCase().includes(term) ||
        professional.email.toLowerCase().includes(term) ||
        professional.npiNumber.toLowerCase().includes(term);

      const matchesSpecialty =
        specialtyFilter === "all" || professional.specialty === specialtyFilter;

      const matchesAvailability =
        availabilityFilter === "all" ||
        professional.availability === availabilityFilter;

      const matchesCompliance =
        complianceFilter === "all" ||
        (complianceFilter === "90" && professional.compliance >= 90) ||
        (complianceFilter === "100" && professional.compliance === 100);

      return (
        matchesSearch &&
        matchesSpecialty &&
        matchesAvailability &&
        matchesCompliance
      );
    });
  }, [availabilityFilter, complianceFilter, searchTerm, specialtyFilter]);

  const availableCount = professionals.filter(
    (professional) => professional.availability === "Available"
  ).length;
  const assignmentCount = professionals.filter(
    (professional) => professional.availability === "On Assignment"
  ).length;
  const urgentReadyCount = professionals.filter(
    (professional) => professional.compliance >= 90
  ).length;

  return (
    <div className="p-6 space-y-6">
      <div className="flex flex-col gap-4 xl:flex-row xl:items-start xl:justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Candidate Database</h1>
          <p className="mt-1 max-w-3xl text-gray-600">
            Private recruiter view of your agency talent pool. Search by name,
            email, or NPI, isolate who is ready to market now, and jump directly
            into profile review or submission workflows.
          </p>
        </div>
        <Button asChild className="bg-violet-600 hover:bg-violet-700">
          <Link to="/professionals/new">
            <UserPlus className="mr-2 h-4 w-4" />
            Add Professional
          </Link>
        </Button>
      </div>

      <div className="grid gap-4 lg:grid-cols-3">
        <Card>
          <CardContent className="flex items-center justify-between pt-6">
            <div>
              <p className="text-sm text-gray-500">Available Today</p>
              <p className="mt-1 text-3xl font-semibold text-gray-900">
                {availableCount}
              </p>
            </div>
            <Badge className="bg-emerald-100 text-emerald-700 hover:bg-emerald-100">
              Ready to submit
            </Badge>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="flex items-center justify-between pt-6">
            <div>
              <p className="text-sm text-gray-500">On Assignment</p>
              <p className="mt-1 text-3xl font-semibold text-gray-900">
                {assignmentCount}
              </p>
            </div>
            <Badge variant="secondary">Revenue generating</Badge>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="flex items-center justify-between pt-6">
            <div>
              <p className="text-sm text-gray-500">90%+ Compliant</p>
              <p className="mt-1 text-3xl font-semibold text-gray-900">
                {urgentReadyCount}
              </p>
            </div>
            <Badge variant="outline">Urgent-fill shortlist</Badge>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardContent className="pt-6">
          <div className="grid gap-4 xl:grid-cols-[minmax(0,1.6fr)_220px_220px_220px]">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-400" />
              <Input
                placeholder="Search by name, email, or NPI number..."
                value={searchTerm}
                onChange={(event) => setSearchTerm(event.target.value)}
                className="pl-10"
              />
            </div>
            <Select value={specialtyFilter} onValueChange={setSpecialtyFilter}>
              <SelectTrigger>
                <SelectValue placeholder="Specialty" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All specialties</SelectItem>
                {specialtyOptions
                  .filter((option) => option !== "all")
                  .map((specialty) => (
                    <SelectItem key={specialty} value={specialty}>
                      {specialty}
                    </SelectItem>
                  ))}
              </SelectContent>
            </Select>
            <Select
              value={availabilityFilter}
              onValueChange={(value) =>
                setAvailabilityFilter(value as "all" | ProfessionalAvailability)
              }
            >
              <SelectTrigger>
                <SelectValue placeholder="Availability" />
              </SelectTrigger>
              <SelectContent>
                {availabilityOptions.map((option) => (
                  <SelectItem key={option} value={option}>
                    {option === "all" ? "All availability" : option}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
            <Select value={complianceFilter} onValueChange={setComplianceFilter}>
              <SelectTrigger>
                <SelectValue placeholder="Compliance" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All compliance</SelectItem>
                <SelectItem value="90">90%+ compliant</SelectItem>
                <SelectItem value="100">100% only</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader className="flex flex-col gap-2 border-b border-gray-100 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <CardTitle>{filteredProfessionals.length} Professionals</CardTitle>
            <p className="text-sm text-gray-500">
              Agency-private roster with live availability and compliance sync.
            </p>
          </div>
        </CardHeader>
        <CardContent className="pt-0">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead className="w-[280px]">Name &amp; Profile</TableHead>
                <TableHead>Specialty</TableHead>
                <TableHead>Location</TableHead>
                <TableHead>Availability</TableHead>
                <TableHead>Compliance</TableHead>
                <TableHead>Active Submissions</TableHead>
                <TableHead className="text-right">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredProfessionals.map((professional) => (
                <TableRow key={professional.id}>
                  <TableCell>
                    <div className="flex items-center gap-3">
                      <div className="flex h-11 w-11 items-center justify-center rounded-full bg-blue-100 font-semibold text-blue-700">
                        {professional.name
                          .split(" ")
                          .map((name) => name[0])
                          .join("")}
                      </div>
                      <div>
                        <Link
                          to={`/professionals/${professional.id}`}
                          className="font-medium text-gray-900 hover:text-blue-700"
                        >
                          {professional.name}
                        </Link>
                        <p className="text-xs text-gray-500">{professional.email}</p>
                      </div>
                    </div>
                  </TableCell>
                  <TableCell>
                    <Badge variant="outline" className="font-medium">
                      {professional.specialty}
                    </Badge>
                  </TableCell>
                  <TableCell className="text-sm text-gray-600">
                    {professional.location}
                  </TableCell>
                  <TableCell>
                    <Badge
                      variant={getAvailabilityBadgeVariant(professional.availability)}
                    >
                      {professional.availability}
                    </Badge>
                  </TableCell>
                  <TableCell>
                    <div className="space-y-2">
                      <div className="flex items-center gap-2">
                        <Progress value={professional.compliance} className="h-2 w-24" />
                        <span className="text-sm font-medium text-gray-900">
                          {professional.compliance}%
                        </span>
                      </div>
                      <p className="text-xs text-gray-500">
                        {getComplianceLabel(professional.compliance)}
                      </p>
                    </div>
                  </TableCell>
                  <TableCell>
                    <div className="flex items-center gap-2 text-sm text-gray-700">
                      <BriefcaseMedical className="h-4 w-4 text-gray-400" />
                      {professional.activeSubmissions}
                    </div>
                  </TableCell>
                  <TableCell className="text-right">
                    <div className="flex items-center justify-end gap-2">
                      <Button variant="outline" size="sm" asChild>
                        <Link to={`/professionals/${professional.id}`}>
                          View Profile
                        </Link>
                      </Button>
                      <DropdownMenu>
                        <DropdownMenuTrigger asChild>
                          <Button variant="ghost" size="icon">
                            <MoreHorizontal className="h-4 w-4" />
                          </Button>
                        </DropdownMenuTrigger>
                        <DropdownMenuContent align="end">
                          <DropdownMenuItem asChild>
                            <Link to={`/professionals/${professional.id}/edit`}>
                              Edit Profile
                            </Link>
                          </DropdownMenuItem>
                          <DropdownMenuItem asChild>
                            <Link
                              to={`/submissions/create?professionalId=${professional.id}`}
                            >
                              Submit to Job
                            </Link>
                          </DropdownMenuItem>
                          <DropdownMenuSeparator />
                          <DropdownMenuItem>
                            <Mail className="h-4 w-4" />
                            Message
                          </DropdownMenuItem>
                        </DropdownMenuContent>
                      </DropdownMenu>
                    </div>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  );
}
