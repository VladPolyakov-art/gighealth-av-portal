import { Link } from "react-router";
import { AlertCircle, ArrowLeft } from "lucide-react";
import { Button } from "../components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "../components/ui/card";

export function CreateSubmissionStep3Capture() {
  const docs = [
    { name: "RN License", required: true, uploaded: true },
    { name: "BLS Certification", required: true, uploaded: true },
    { name: "ACLS Certification", required: true, uploaded: false },
    { name: "Background Check", required: true, uploaded: true },
    { name: "Drug Screen", required: true, uploaded: false },
    { name: "COVID-19 Vaccination", required: false, uploaded: true },
  ];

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
              { num: 3, label: "Compliance", active: true },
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
                      idx < 2 ? "bg-blue-600" : "bg-gray-200"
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
          <CardTitle>Step 3: Compliance Checklist</CardTitle>
          <p className="text-sm text-gray-600">
            Ensure all required documents are uploaded
          </p>
        </CardHeader>
        <CardContent className="space-y-6">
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
            {docs.map((doc, idx) => (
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
                      {doc.required && <span className="text-red-600 ml-1">*</span>}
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
            <Button variant="outline">Back</Button>
            <div className="flex gap-3">
              <Button variant="outline">Save Draft</Button>
              <Button>Next: Review</Button>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
