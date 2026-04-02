import { Link } from "react-router";
import { ArrowLeft, Upload } from "lucide-react";
import { Button } from "../components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "../components/ui/card";
import { Label } from "../components/ui/label";

export function CreateSubmissionStep2Capture() {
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
              Create Submission
            </h1>
            <p className="text-gray-600 mt-1">
              Submit a candidate for an open position
            </p>
          </div>
        </div>
      </div>

      <Card>
        <CardContent className="pt-6">
          <div className="flex items-center justify-between">
            {[
              { num: 1, label: "Select Candidate", active: true },
              { num: 2, label: "Submission Details", active: true },
              { num: 3, label: "Compliance", active: false },
              { num: 4, label: "Review & Submit", active: false },
            ].map((s, idx) => (
              <div key={s.num} className="flex items-center flex-1">
                <div className="flex items-center gap-3">
                  <div
                    className={`h-10 w-10 rounded-full flex items-center justify-center font-semibold ${
                      s.active
                        ? "bg-blue-600 text-white"
                        : "bg-gray-200 text-gray-600"
                    }`}
                  >
                    {s.num}
                  </div>
                  <span
                    className={`text-sm font-medium ${
                      s.active ? "text-gray-900" : "text-gray-500"
                    }`}
                  >
                    {s.label}
                  </span>
                </div>
                {idx < 3 && (
                  <div
                    className={`flex-1 h-1 mx-4 rounded ${
                      idx < 1 ? "bg-blue-600" : "bg-gray-200"
                    }`}
                  />
                )}
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Step 2: Submission Details</CardTitle>
          <p className="text-sm text-gray-600">
            Provide details about this submission
          </p>
        </CardHeader>
        <CardContent className="space-y-6">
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
            <Button variant="outline">Back</Button>
            <div className="flex gap-3">
              <Button variant="outline">Save Draft</Button>
              <Button>Next: Compliance Checklist</Button>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
