import { useMemo, useState } from "react";
import { Link, useParams } from "react-router";
import { AlertCircle, ArrowLeft, FileText, Upload } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "../components/ui/card";
import { Button } from "../components/ui/button";
import { Input } from "../components/ui/input";
import { Label } from "../components/ui/label";
import { Textarea } from "../components/ui/textarea";
import { Badge } from "../components/ui/badge";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "../components/ui/select";
import { getProfessionalById, professionals } from "../data/professionals";

const specialtyFamilies = ["Nursing", "Allied Health", "Therapy"];
const subSpecialtyOptions = [
  "ICU",
  "ER",
  "Telemetry",
  "Radiology",
  "Stepdown",
  "Respiratory",
  "Surgical",
];

export function AddEditProfessional() {
  const { id } = useParams();
  const existingProfessional = getProfessionalById(id);
  const isEdit = Boolean(existingProfessional);

  const [firstName, setFirstName] = useState(
    existingProfessional?.name.split(" ")[0] ?? ""
  );
  const [lastName, setLastName] = useState(
    existingProfessional?.name.split(" ").slice(1).join(" ") ?? ""
  );
  const [middleInitial, setMiddleInitial] = useState("");
  const [email, setEmail] = useState(existingProfessional?.email ?? "");
  const [phone, setPhone] = useState(existingProfessional?.phone ?? "");
  const [address, setAddress] = useState(existingProfessional?.address ?? "");
  const [npiNumber, setNpiNumber] = useState(existingProfessional?.npiNumber ?? "");
  const [specialtyFamily, setSpecialtyFamily] = useState("Nursing");
  const [subSpecialty, setSubSpecialty] = useState(
    existingProfessional?.specialty.split(" ").filter(Boolean)[0] ?? "ICU"
  );
  const [yearsExperience, setYearsExperience] = useState(
    existingProfessional ? String(existingProfessional.yearsExperience) : ""
  );
  const [summary, setSummary] = useState(existingProfessional?.summary ?? "");
  const [resumeName] = useState(
    existingProfessional
      ? `${existingProfessional.name.toLowerCase().replaceAll(" ", "_")}_resume.pdf`
      : "resume_new_candidate.pdf"
  );

  const duplicateProfessional = useMemo(() => {
    const normalizedEmail = email.trim().toLowerCase();
    if (!normalizedEmail) return undefined;

    return professionals.find((professional) => {
      if (isEdit && professional.id === existingProfessional?.id) return false;
      return professional.email.toLowerCase() === normalizedEmail;
    });
  }, [email, existingProfessional?.id, isEdit]);

  const requiredFieldsValid =
    firstName.trim().length > 0 &&
    lastName.trim().length > 0 &&
    email.includes("@") &&
    phone.trim().length > 0 &&
    address.trim().length > 0 &&
    npiNumber.trim().length >= 10 &&
    yearsExperience.trim().length > 0;

  return (
    <div className="p-6 space-y-6">
      <div className="flex flex-col gap-4 xl:flex-row xl:items-start xl:justify-between">
        <div className="flex items-start gap-4">
          <Button variant="ghost" size="icon" asChild>
            <Link to={isEdit ? `/professionals/${existingProfessional?.id}` : "/professionals"}>
              <ArrowLeft className="h-5 w-5" />
            </Link>
          </Button>
          <div>
            <h1 className="text-3xl font-bold text-gray-900">
              {isEdit ? "Edit Professional" : "Add Professional"}
            </h1>
            <p className="mt-1 max-w-3xl text-gray-600">
              Smart onboarding form with duplicate detection, validation states,
              credential pre-load, and recruiter audit visibility before a profile
              is ever submitted to a client.
            </p>
          </div>
        </div>
        <div className="flex flex-wrap gap-3">
          <Button variant="outline">Save Draft</Button>
          <Button disabled={!requiredFieldsValid || Boolean(duplicateProfessional)}>
            Save Professional
          </Button>
        </div>
      </div>

      {duplicateProfessional && (
        <Card className="border-amber-200 bg-amber-50">
          <CardContent className="flex flex-col gap-3 pt-6 md:flex-row md:items-center md:justify-between">
            <div className="flex items-start gap-3">
              <AlertCircle className="mt-0.5 h-5 w-5 text-amber-600" />
              <div>
                <p className="font-medium text-amber-900">
                  This professional already exists.
                </p>
                <p className="text-sm text-amber-800">
                  Email addresses are unique within the agency database.
                </p>
              </div>
            </div>
            <Button asChild variant="outline">
              <Link to={`/professionals/${duplicateProfessional.id}`}>
                View Existing Profile
              </Link>
            </Button>
          </CardContent>
        </Card>
      )}

      <div className="grid gap-6 xl:grid-cols-[minmax(0,1fr)_340px]">
        <div className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Section 1: Basic Information</CardTitle>
            </CardHeader>
            <CardContent className="grid gap-6 md:grid-cols-3">
              <div className="space-y-2">
                <Label htmlFor="firstName">First Name *</Label>
                <Input
                  id="firstName"
                  value={firstName}
                  onChange={(event) => setFirstName(event.target.value)}
                  className={firstName ? "border-emerald-500" : ""}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="middleInitial">Middle Initial</Label>
                <Input
                  id="middleInitial"
                  maxLength={1}
                  value={middleInitial}
                  onChange={(event) => setMiddleInitial(event.target.value.toUpperCase())}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="lastName">Last Name *</Label>
                <Input
                  id="lastName"
                  value={lastName}
                  onChange={(event) => setLastName(event.target.value)}
                  className={lastName ? "border-emerald-500" : ""}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="email">Primary Email *</Label>
                <Input
                  id="email"
                  type="email"
                  value={email}
                  onChange={(event) => setEmail(event.target.value)}
                  className={email.includes("@") ? "border-emerald-500" : ""}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="phone">Phone Number *</Label>
                <Input
                  id="phone"
                  value={phone}
                  onChange={(event) => setPhone(event.target.value)}
                  className={phone ? "border-emerald-500" : ""}
                />
              </div>
              <div className="space-y-2 md:col-span-3">
                <Label htmlFor="address">Home Address *</Label>
                <Input
                  id="address"
                  value={address}
                  onChange={(event) => setAddress(event.target.value)}
                  className={address ? "border-emerald-500" : ""}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="npi">NPI Number *</Label>
                <Input
                  id="npi"
                  value={npiNumber}
                  onChange={(event) => setNpiNumber(event.target.value)}
                  className={npiNumber.length >= 10 ? "border-emerald-500" : ""}
                />
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Section 2: Professional Details</CardTitle>
            </CardHeader>
            <CardContent className="grid gap-6 md:grid-cols-3">
              <div className="space-y-2">
                <Label>Primary Specialty *</Label>
                <Select value={specialtyFamily} onValueChange={setSpecialtyFamily}>
                  <SelectTrigger>
                    <SelectValue placeholder="Select specialty family" />
                  </SelectTrigger>
                  <SelectContent>
                    {specialtyFamilies.map((family) => (
                      <SelectItem key={family} value={family}>
                        {family}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <Label>Sub-Specialty *</Label>
                <Select value={subSpecialty} onValueChange={setSubSpecialty}>
                  <SelectTrigger>
                    <SelectValue placeholder="Select sub-specialty" />
                  </SelectTrigger>
                  <SelectContent>
                    {subSpecialtyOptions.map((option) => (
                      <SelectItem key={option} value={option}>
                        {option}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <Label htmlFor="experience">Years of Experience *</Label>
                <Input
                  id="experience"
                  type="number"
                  value={yearsExperience}
                  onChange={(event) => setYearsExperience(event.target.value)}
                  className={yearsExperience ? "border-emerald-500" : ""}
                />
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Section 3: Resume &amp; Quick Bio</CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="space-y-2">
                <Label>Resume Upload</Label>
                <div className="rounded-2xl border-2 border-dashed border-gray-300 bg-gray-50 p-6">
                  <div className="flex items-center gap-3">
                    <Upload className="h-5 w-5 text-blue-600" />
                    <div>
                      <p className="font-medium text-gray-900">{resumeName}</p>
                      <p className="text-sm text-gray-500">
                        File preview confirms the correct recruiter upload.
                      </p>
                    </div>
                  </div>
                </div>
              </div>
              <div className="space-y-2">
                <Label htmlFor="summary">Professional Summary</Label>
                <Textarea
                  id="summary"
                  rows={6}
                  value={summary}
                  onChange={(event) => setSummary(event.target.value)}
                  placeholder="Paste a quick recruiter summary, strengths, facility fit, and recent contract notes."
                />
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Section 4: Credential Upload</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid gap-4 md:grid-cols-4">
                <Input value="Texas" readOnly />
                <Input value="RN-2748391" readOnly />
                <Input value="10/2027" readOnly />
                <Badge className="justify-center bg-emerald-100 text-emerald-700 hover:bg-emerald-100">
                  60/30/15 alerts enabled
                </Badge>
              </div>
              <div className="grid gap-4 md:grid-cols-4">
                <Input value="BLS" readOnly />
                <Input value="AHA" readOnly />
                <Input value="12/2026" readOnly />
                <Badge variant="outline" className="justify-center">
                  Pre-loaded
                </Badge>
              </div>
            </CardContent>
          </Card>
        </div>

        <div className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Validation Status</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3 text-sm">
              <div className="flex items-center justify-between">
                <span className="text-gray-600">Required fields</span>
                <Badge variant={requiredFieldsValid ? "default" : "outline"}>
                  {requiredFieldsValid ? "Ready" : "Incomplete"}
                </Badge>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-gray-600">Email uniqueness</span>
                <Badge variant={duplicateProfessional ? "outline" : "default"}>
                  {duplicateProfessional ? "Conflict" : "Clear"}
                </Badge>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-gray-600">NPI format</span>
                <Badge variant={npiNumber.length >= 10 ? "default" : "outline"}>
                  {npiNumber.length >= 10 ? "Valid" : "Needs review"}
                </Badge>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>File Preview</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <div className="rounded-2xl border border-gray-200 p-4">
                <div className="flex items-center gap-3">
                  <FileText className="h-5 w-5 text-blue-600" />
                  <div>
                    <p className="font-medium text-gray-900">{resumeName}</p>
                    <p className="text-sm text-gray-500">PDF preview available</p>
                  </div>
                </div>
              </div>
              <p className="text-sm text-gray-500">
                Recruiters can confirm that the uploaded file matches the intended
                document before saving.
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Audit Trail</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3 text-sm text-gray-600">
              <div className="rounded-2xl border border-gray-200 p-4">
                <p className="font-medium text-gray-900">
                  {isEdit ? "Last profile update" : "Next save event"}
                </p>
                <p className="mt-1">
                  {isEdit
                    ? "2026-03-28 14:42 by recruiter_1042"
                    : "Will be logged with recruiter user ID and timestamp."}
                </p>
              </div>
              <div className="rounded-2xl border border-gray-200 p-4">
                <p className="font-medium text-gray-900">Agency ownership</p>
                <p className="mt-1">
                  This record remains private to your agency until it is submitted
                  to a specific job.
                </p>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
