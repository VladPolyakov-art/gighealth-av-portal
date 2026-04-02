import { useState } from "react";
import { Link } from "react-router";
import { useSearchParams } from "react-router";
import { Card, CardContent, CardHeader, CardTitle } from "../components/ui/card";
import { Button } from "../components/ui/button";
import { Input } from "../components/ui/input";
import { Label } from "../components/ui/label";
import { Textarea } from "../components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "../components/ui/select";
import { Checkbox } from "../components/ui/checkbox";
import { ArrowLeft, Upload, Search, AlertCircle } from "lucide-react";
import { Badge } from "../components/ui/badge";
import { Progress } from "../components/ui/progress";
import { professionals } from "../data/professionals";

export function CreateSubmission() {
  const [searchParams] = useSearchParams();
  const initialStep = Number(searchParams.get("step") || "1");
  const captureMode = searchParams.get("capture") === "1";
  const [step, setStep] = useState(
    Number.isFinite(initialStep) && initialStep >= 1 && initialStep <= 4
      ? initialStep
      : 1
  );
  const initialProfessionalId = searchParams.get("professionalId");
  const initialSelectedIndex = professionals.findIndex(
    (professional) => professional.id === initialProfessionalId
  );
  const [selectedProfessional, setSelectedProfessional] = useState<number | null>(
    initialSelectedIndex >= 0 ? initialSelectedIndex : null
  );

  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-4">
          <Button variant="ghost" size="icon" asChild>
            <Link to="/submissions">
              <ArrowLeft className="h-5 w-5" />
            </Link>
          </Button>
          <div>
            <h1 className="text-3xl font-bold text-gray-900">
              Create Submission
            </h1>
            <p className="text-gray-600 mt-1">
              Submit a candidate for an open position
            </p>
          </div>
        </div>
      </div>

      {/* Progress Steps */}
      <Card>
        <CardContent className="pt-6">
          <div className="flex items-center justify-between">
            {[
              { num: 1, label: "Select Candidate" },
              { num: 2, label: "Submission Details" },
              { num: 3, label: "Compliance" },
              { num: 4, label: "Review & Submit" },
            ].map((s, idx) => (
              <div key={s.num} className="flex items-center flex-1">
                <div className="flex items-center gap-3">
                  <div
                    className={`h-10 w-10 rounded-full flex items-center justify-center font-semibold ${
                      step >= s.num
                        ? "bg-blue-600 text-white"
                        : "bg-gray-200 text-gray-600"
                    }`}
                  >
                    {s.num}
                  </div>
                  <span
                    className={`text-sm font-medium ${
                      step >= s.num ? "text-gray-900" : "text-gray-500"
                    }`}
                  >
                    {s.label}
                  </span>
                </div>
                {idx < 3 && (
                  <div
                    className={`flex-1 h-1 mx-4 rounded ${
                      step > s.num ? "bg-blue-600" : "bg-gray-200"
                    }`}
                  />
                )}
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Step 1: Select Candidate */}
      {step === 1 && (
        <Card>
          <CardHeader>
            <CardTitle>Step 1: Select Candidate</CardTitle>
            <p className="text-sm text-gray-600">
              Search for an existing professional or add a new one
            </p>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-400" />
              <Input
                placeholder="Search by name, email, or license number..."
                className="pl-10"
              />
            </div>

            <div className="space-y-3">
              {professionals.slice(0, 4).map((prof, idx) => (
                <div
                  key={prof.id}
                  className={`border rounded-lg p-4 cursor-pointer transition-colors ${
                    selectedProfessional === idx
                      ? "border-blue-600 bg-blue-50"
                      : "hover:border-gray-400"
                  }`}
                  onClick={() => setSelectedProfessional(idx)}
                >
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-4">
                      <div className="h-12 w-12 rounded-full bg-gray-200 flex items-center justify-center font-semibold">
                        {prof.name
                          .split(" ")
                          .map((n) => n[0])
                          .join("")}
                      </div>
                      <div>
                        <div className="font-medium">{prof.name}</div>
                        <div className="text-sm text-gray-600">
                          {prof.specialty}
                        </div>
                      </div>
                    </div>
                    <div className="flex items-center gap-4">
                      <div className="text-right">
                        <div className="text-sm text-gray-600">Compliance</div>
                        <div className="font-medium">{prof.compliance}%</div>
                      </div>
                      <Badge
                        variant={
                          prof.availability === "Available"
                            ? "default"
                            : "secondary"
                        }
                      >
                        {prof.availability}
                      </Badge>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <Button variant="outline" className="w-full" asChild>
              <Link to="/professionals/new">+ Add New Professional</Link>
            </Button>

            <div className="flex justify-end gap-3 pt-4">
              <Button variant="outline" asChild>
                <Link to="/submissions">Cancel</Link>
              </Button>
              <Button
                onClick={() => setStep(2)}
                disabled={selectedProfessional === null}
              >
                Next: Submission Details
              </Button>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Step 2: Submission Details */}
      {step === 2 && (
        <Card>
          <CardHeader>
            <CardTitle>Step 2: Submission Details</CardTitle>
            <p className="text-sm text-gray-600">
              Provide details about this submission
            </p>
          </CardHeader>
          <CardContent className="space-y-6">
            {captureMode ? (
              <>
                <div className="grid gap-6 md:grid-cols-2">
                  <div className="space-y-2">
                    <Label>Job Requisition *</Label>
                    <div className="border rounded-md bg-input-background px-3 py-2 text-sm text-gray-900">
                      Travel RN - ICU (REQ-2024-1234)
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label>Available Start Date *</Label>
                    <div className="border rounded-md bg-input-background px-3 py-2 text-sm text-gray-900">
                      04/15/2026
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label>Expected Pay Rate *</Label>
                    <div className="border rounded-md bg-input-background px-3 py-2 text-sm text-gray-900">
                      $58/hr
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label>Preferred Duration</Label>
                    <div className="border rounded-md bg-input-background px-3 py-2 text-sm text-gray-900">
                      13 weeks
                    </div>
                  </div>
                </div>

                <div className="space-y-2">
                  <Label>Resume *</Label>
                  <div className="border-2 border-dashed rounded-lg p-8 text-center">
                    <Upload className="h-8 w-8 mx-auto text-gray-400 mb-2" />
                    <p className="text-sm text-gray-900 font-medium">
                      resume_sarah_johnson.pdf
                    </p>
                    <p className="text-xs text-gray-500 mt-1">PDF, 2.1 MB</p>
                  </div>
                </div>

                <div className="space-y-2">
                  <Label>Submission Notes</Label>
                  <div className="border rounded-md bg-input-background px-3 py-3 text-sm text-gray-700 min-h-28">
                    ICU candidate with recent travel assignment experience and strong
                    compliance history. Available to start mid-April.
                  </div>
                </div>

                <div className="flex justify-between pt-4">
                  <Button variant="outline" onClick={() => setStep(1)}>
                    Back
                  </Button>
                  <div className="flex gap-3">
                    <Button variant="outline">Save Draft</Button>
                    <Button onClick={() => setStep(3)}>
                      Next: Compliance Checklist
                    </Button>
                  </div>
                </div>
              </>
            ) : (
              <>
                <div className="grid gap-6 md:grid-cols-2">
                  <div className="space-y-2">
                    <Label htmlFor="job">Job Requisition *</Label>
                    {captureMode ? (
                      <div className="border rounded-md bg-input-background px-3 py-2 text-sm text-gray-900">
                        Travel RN - ICU (REQ-2024-1234)
                      </div>
                    ) : (
                      <Select>
                        <SelectTrigger>
                          <SelectValue placeholder="Select a job" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="job1">
                            Travel RN - ICU (REQ-2024-1234)
                          </SelectItem>
                          <SelectItem value="job2">
                            Physical Therapist (REQ-2024-1235)
                          </SelectItem>
                          <SelectItem value="job3">
                            Travel RN - ER (REQ-2024-1236)
                          </SelectItem>
                        </SelectContent>
                      </Select>
                    )}
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="startDate">Available Start Date *</Label>
                    <Input type="date" id="startDate" />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="payRate">Expected Pay Rate *</Label>
                    <Input
                      type="text"
                      id="payRate"
                      placeholder="e.g., $58/hr"
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="duration">Preferred Duration</Label>
                    {captureMode ? (
                      <div className="border rounded-md bg-input-background px-3 py-2 text-sm text-gray-900">
                        13 weeks
                      </div>
                    ) : (
                      <Select>
                        <SelectTrigger>
                          <SelectValue placeholder="Select duration" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="8">8 weeks</SelectItem>
                          <SelectItem value="13">13 weeks</SelectItem>
                          <SelectItem value="26">26 weeks</SelectItem>
                        </SelectContent>
                      </Select>
                    )}
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="resume">Resume *</Label>
                  <div className="border-2 border-dashed rounded-lg p-8 text-center">
                    <Upload className="h-8 w-8 mx-auto text-gray-400 mb-2" />
                    <p className="text-sm text-gray-600">
                      Click to upload or drag and drop
                    </p>
                    <p className="text-xs text-gray-500 mt-1">PDF, DOC up to 10MB</p>
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="notes">Submission Notes</Label>
                  <Textarea
                    id="notes"
                    placeholder="Add any relevant notes about this candidate..."
                    rows={4}
                  />
                </div>

                <div className="flex justify-between pt-4">
                  <Button variant="outline" onClick={() => setStep(1)}>
                    Back
                  </Button>
                  <div className="flex gap-3">
                    <Button variant="outline">Save Draft</Button>
                    <Button onClick={() => setStep(3)}>
                      Next: Compliance Checklist
                    </Button>
                  </div>
                </div>
              </>
            )}
          </CardContent>
        </Card>
      )}

      {/* Step 3: Compliance */}
      {step === 3 && (
        <Card>
          <CardHeader>
            <CardTitle>Step 3: Compliance Checklist</CardTitle>
            <p className="text-sm text-gray-600">
              Ensure all required documents are uploaded
            </p>
          </CardHeader>
          <CardContent className="space-y-6">
            {captureMode ? (
              <>
                <div className="bg-amber-50 border border-amber-200 rounded-lg p-4 flex items-start gap-3">
                  <AlertCircle className="h-5 w-5 text-amber-600 mt-0.5" />
                  <div>
                    <div className="font-medium text-amber-900">
                      Compliance Requirements
                    </div>
                    <p className="text-sm text-amber-800 mt-1">
                      All required documents must be uploaded and valid before
                      submission.
                    </p>
                  </div>
                </div>

                <div className="space-y-4">
                  {[
                    { name: "RN License", required: true, uploaded: true },
                    { name: "BLS Certification", required: true, uploaded: true },
                    { name: "ACLS Certification", required: true, uploaded: false },
                    { name: "Background Check", required: true, uploaded: true },
                    { name: "Drug Screen", required: true, uploaded: false },
                    { name: "COVID-19 Vaccination", required: false, uploaded: true },
                  ].map((doc, idx) => (
                    <div
                      key={idx}
                      className="flex items-center justify-between p-4 border rounded-lg"
                    >
                      <div className="flex items-center gap-3">
                        <div
                          className={`h-4 w-4 rounded-sm border ${
                            doc.uploaded
                              ? "border-blue-600 bg-blue-600"
                              : "border-gray-300 bg-white"
                          }`}
                        />
                        <div>
                          <div className="font-medium">
                            {doc.name}
                            {doc.required && (
                              <span className="text-red-600 ml-1">*</span>
                            )}
                          </div>
                          <div className="text-xs text-gray-500">
                            {doc.uploaded ? "Uploaded" : "Not uploaded"}
                          </div>
                        </div>
                      </div>
                      <div className="border rounded-md px-3 py-1.5 text-sm text-gray-700 bg-white">
                        {doc.uploaded ? "Replace" : "Upload"}
                      </div>
                    </div>
                  ))}
                </div>

                <div className="flex justify-between pt-4">
                  <Button variant="outline" onClick={() => setStep(2)}>
                    Back
                  </Button>
                  <div className="flex gap-3">
                    <Button variant="outline">Save Draft</Button>
                    <Button onClick={() => setStep(4)}>Next: Review</Button>
                  </div>
                </div>
              </>
            ) : (
              <>
                <div className="bg-amber-50 border border-amber-200 rounded-lg p-4 flex items-start gap-3">
                  <AlertCircle className="h-5 w-5 text-amber-600 mt-0.5" />
                  <div>
                    <div className="font-medium text-amber-900">
                      Compliance Requirements
                    </div>
                    <p className="text-sm text-amber-800 mt-1">
                      All required documents must be uploaded and valid before
                      submission.
                    </p>
                  </div>
                </div>

                <div className="space-y-4">
                  {[
                    { name: "RN License", required: true, uploaded: true },
                    { name: "BLS Certification", required: true, uploaded: true },
                    { name: "ACLS Certification", required: true, uploaded: false },
                    {
                      name: "Background Check",
                      required: true,
                      uploaded: true,
                    },
                    { name: "Drug Screen", required: true, uploaded: false },
                    {
                      name: "COVID-19 Vaccination",
                      required: false,
                      uploaded: true,
                    },
                  ].map((doc, idx) => (
                    <div
                      key={idx}
                      className="flex items-center justify-between p-4 border rounded-lg"
                    >
                      <div className="flex items-center gap-3">
                        {captureMode ? (
                          <div
                            className={`h-4 w-4 rounded-sm border ${
                              doc.uploaded
                                ? "border-blue-600 bg-blue-600"
                                : "border-gray-300 bg-white"
                            }`}
                          />
                        ) : (
                          <Checkbox checked={doc.uploaded} />
                        )}
                        <div>
                          <div className="font-medium">
                            {doc.name}
                            {doc.required && (
                              <span className="text-red-600 ml-1">*</span>
                            )}
                          </div>
                          <div className="text-xs text-gray-500">
                            {doc.uploaded ? "Uploaded" : "Not uploaded"}
                          </div>
                        </div>
                      </div>
                      <Button variant="outline" size="sm">
                        {doc.uploaded ? "Replace" : "Upload"}
                      </Button>
                    </div>
                  ))}
                </div>

                <div className="flex justify-between pt-4">
                  <Button variant="outline" onClick={() => setStep(2)}>
                    Back
                  </Button>
                  <div className="flex gap-3">
                    <Button variant="outline">Save Draft</Button>
                    <Button onClick={() => setStep(4)}>Next: Review</Button>
                  </div>
                </div>
              </>
            )}
          </CardContent>
        </Card>
      )}

      {/* Step 4: Review & Submit */}
      {step === 4 && (
        <Card>
          <CardHeader>
            <CardTitle>Step 4: Review & Submit</CardTitle>
            <p className="text-sm text-gray-600">
              Review all details before submitting
            </p>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="bg-green-50 border border-green-200 rounded-lg p-4">
              <div className="font-medium text-green-900 mb-3">
                Submission Ready
              </div>
              <Progress value={85} className="h-2" />
              <p className="text-sm text-green-800 mt-2">
                85% compliance - Ready to submit
              </p>
            </div>

            <div className="space-y-4">
              <div>
                <h3 className="font-semibold mb-2">Candidate</h3>
                <p className="text-sm text-gray-600">
                  Sarah Johnson - RN - ICU
                </p>
              </div>

              <div>
                <h3 className="font-semibold mb-2">Job Details</h3>
                <p className="text-sm text-gray-600">
                  Travel RN - ICU at St. Mary's Hospital
                </p>
              </div>

              <div>
                <h3 className="font-semibold mb-2">Submission Details</h3>
                <div className="text-sm text-gray-600 space-y-1">
                  <p>Available Start: 04/15/2026</p>
                  <p>Expected Pay Rate: $58/hr</p>
                  <p>Resume: resume_sarah_johnson.pdf</p>
                </div>
              </div>

              <div>
                <h3 className="font-semibold mb-2">Compliance Status</h3>
                <p className="text-sm text-gray-600">5 of 6 documents uploaded</p>
              </div>
            </div>

            <div className="flex justify-between pt-4">
              <Button variant="outline" onClick={() => setStep(3)}>
                Back
              </Button>
              <div className="flex gap-3">
                <Button variant="outline">Save Draft</Button>
                <Button
                  onClick={() => {
                    // Handle submit
                    alert("Submission created successfully!");
                  }}
                >
                  Submit to Client
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  );
}
