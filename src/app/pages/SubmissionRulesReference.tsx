import { useState } from "react";
import { Search, BookOpen, AlertCircle, CheckCircle2 } from "lucide-react";
import { Input } from "../components/ui/input";
import { Card, CardContent, CardHeader, CardTitle } from "../components/ui/card";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "../components/ui/accordion";
import { Badge } from "../components/ui/badge";
import { Alert, AlertDescription } from "../components/ui/alert";

const ruleCategories = [
  {
    id: "global",
    title: "Global Submission Requirements",
    icon: CheckCircle2,
    rules: [
      {
        title: "Resume Standards",
        description:
          "All resumes must include complete work history for the past 7 years, including dates, facilities, and supervisors.",
        required: true,
      },
      {
        title: "Experience Minimums",
        description:
          "Candidates must have minimum 2 years of experience in specialty. Recent graduates require special approval.",
        required: true,
      },
      {
        title: "Submission Windows",
        description:
          "Submissions must be received before the posted deadline. Late submissions will not be reviewed.",
        required: true,
      },
      {
        title: "Duplicate Submissions",
        description:
          "A candidate may only be submitted once per requisition. Duplicate submissions will be automatically rejected.",
        required: true,
      },
      {
        title: "Submission Limit",
        description:
          "Maximum of 5 candidates per requisition per vendor unless otherwise specified.",
        required: true,
      },
    ],
  },
  {
    id: "compliance",
    title: "Compliance & Onboarding Timelines",
    icon: AlertCircle,
    rules: [
      {
        title: "Required Documents at Submission",
        description:
          "Current resume, professional license (RN/LPN), BLS/ACLS certifications, and proof of education.",
        required: true,
      },
      {
        title: "Background Check Validity",
        description:
          "Background checks must be completed within 12 months of assignment start date.",
        required: true,
      },
      {
        title: "Drug Screen Requirements",
        description:
          "10-panel drug screen required within 30 days of start date. Some facilities require hair follicle testing.",
        required: true,
      },
      {
        title: "Onboarding Lead Time",
        description:
          "Minimum 14 business days required between offer acceptance and assignment start for credential verification.",
        required: true,
      },
      {
        title: "Immunization Records",
        description:
          "Current immunization records including COVID-19, flu (seasonal), TB test, MMR, Varicella, Hepatitis B.",
        required: true,
      },
      {
        title: "Professional References",
        description:
          "Minimum 2 professional references from direct supervisors within the last 3 years.",
        required: false,
      },
    ],
  },
  {
    id: "tier",
    title: "Vendor Tier Logic",
    icon: CheckCircle2,
    rules: [
      {
        title: "Tier 1 - Priority Access",
        description:
          "Performance score 90+. First access to all job distributions including premium assignments.",
        required: false,
      },
      {
        title: "Tier 2 - Standard Access",
        description:
          "Performance score 75-89. Access to standard job distributions with 24-hour delay on premium jobs.",
        required: false,
      },
      {
        title: "Tier 3 - Limited Access",
        description:
          "Performance score below 75. Access to general pool only. Premium jobs not available.",
        required: false,
      },
      {
        title: "Tier Evaluation",
        description:
          "Vendor tier status is evaluated quarterly based on 90-day rolling performance metrics.",
        required: false,
      },
    ],
  },
  {
    id: "specialty",
    title: "Specialty-Specific Requirements",
    icon: BookOpen,
    rules: [
      {
        title: "ICU Nurses",
        description:
          "Minimum 2 years recent ICU experience required. ACLS and critical care certification mandatory.",
        required: true,
      },
      {
        title: "Operating Room",
        description:
          "Specialty certification (CNOR) preferred. Minimum 3 years OR experience with documented case logs.",
        required: true,
      },
      {
        title: "Emergency Department",
        description:
          "ACLS, PALS, and TNCC certifications required. Trauma level experience clearly documented.",
        required: true,
      },
      {
        title: "Labor & Delivery",
        description:
          "NRP and fetal monitoring certification required. Minimum 2 years L&D experience.",
        required: true,
      },
      {
        title: "Medical-Surgical",
        description:
          "BLS required. Telemetry monitoring experience preferred for intermediate care units.",
        required: true,
      },
    ],
  },
  {
    id: "rate",
    title: "Rate and Pay Requirements",
    icon: CheckCircle2,
    rules: [
      {
        title: "Rate Transparency",
        description:
          "Bill rates are visible in job postings. Vendor must confirm ability to meet rate requirements before submitting.",
        required: true,
      },
      {
        title: "Pay Rate Disclosure",
        description:
          "Expected candidate pay rate must be disclosed at submission. Wide variance from market may trigger review.",
        required: false,
      },
      {
        title: "Overtime Calculations",
        description:
          "Overtime billed at 1.5x base rate. Weekend and holiday premiums vary by facility.",
        required: false,
      },
      {
        title: "Rate Negotiations",
        description:
          "Rate adjustments must be requested before submission. Post-submission rate changes not permitted.",
        required: true,
      },
    ],
  },
  {
    id: "facility",
    title: "Facility-Specific Rules",
    icon: AlertCircle,
    rules: [
      {
        title: "Magnet Facilities",
        description:
          "BSN degree may be required. Additional certification preferences. Higher compliance standards.",
        required: false,
      },
      {
        title: "Teaching Hospitals",
        description:
          "Experience working in academic medical centers preferred. Comfort with students and residents required.",
        required: false,
      },
      {
        title: "Rural Facilities",
        description:
          "Generalist skill set valued. Candidates must be comfortable with broader scope of practice.",
        required: false,
      },
      {
        title: "Level 1 Trauma Centers",
        description:
          "Advanced certifications required. High-acuity experience mandatory. Detailed reference checks.",
        required: false,
      },
    ],
  },
];

export function SubmissionRulesReference() {
  const [searchTerm, setSearchTerm] = useState("");

  const filteredCategories = ruleCategories.map((category) => ({
    ...category,
    rules: category.rules.filter(
      (rule) =>
        rule.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
        rule.description.toLowerCase().includes(searchTerm.toLowerCase())
    ),
  }));

  return (
    <div className="p-6 max-w-5xl mx-auto">
      {/* Header */}
      <div className="mb-6">
        <h1 className="text-2xl font-semibold text-gray-900">
          Submission Rules Reference
        </h1>
        <p className="text-sm text-gray-600 mt-1">
          Comprehensive guide to submission requirements and facility-specific rules
        </p>
      </div>

      {/* Info Alert */}
      <Alert className="mb-6 bg-blue-50 border-blue-200">
        <AlertCircle className="h-4 w-4 text-blue-600" />
        <AlertDescription className="text-blue-900 text-sm">
          This reference guide is view-only and maintained by Gig Healthcare. Rules
          are updated periodically based on client requirements and regulatory changes.
        </AlertDescription>
      </Alert>

      {/* Search */}
      <Card className="mb-6">
        <CardContent className="pt-6">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
            <Input
              placeholder="Search rules and requirements..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-10"
            />
          </div>
        </CardContent>
      </Card>

      {/* Rule Categories */}
      <div className="space-y-6">
        {filteredCategories.map((category) => {
          if (category.rules.length === 0) return null;
          const Icon = category.icon;

          return (
            <Card key={category.id}>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Icon className="h-5 w-5 text-blue-600" />
                  {category.title}
                </CardTitle>
              </CardHeader>
              <CardContent>
                <Accordion type="single" collapsible className="w-full">
                  {category.rules.map((rule, index) => (
                    <AccordionItem key={index} value={`item-${index}`}>
                      <AccordionTrigger>
                        <div className="flex items-center gap-2">
                          <span className="font-medium text-left">{rule.title}</span>
                          {rule.required && (
                            <Badge
                              variant="secondary"
                              className="bg-red-100 text-red-800"
                            >
                              Required
                            </Badge>
                          )}
                        </div>
                      </AccordionTrigger>
                      <AccordionContent>
                        <div className="pt-2 text-gray-700">
                          {rule.description}
                        </div>
                      </AccordionContent>
                    </AccordionItem>
                  ))}
                </Accordion>
              </CardContent>
            </Card>
          );
        })}
      </div>

      {/* Additional Information */}
      <Card className="mt-6">
        <CardHeader>
          <CardTitle>Important Notes</CardTitle>
        </CardHeader>
        <CardContent className="text-sm text-gray-600 space-y-3">
          <p>
            • All submission rules are binding and enforced systematically during
            the review process
          </p>
          <p>
            • Incomplete submissions may be rejected without review or returned for
            additional documentation
          </p>
          <p>
            • Rule violations may negatively impact vendor performance scores and
            tier status
          </p>
          <p>
            • Contact your account manager for clarification on specific facility
            or specialty requirements
          </p>
          <p>
            • Some rules may be superseded by facility-specific addendums or
            special program requirements
          </p>
        </CardContent>
      </Card>
    </div>
  );
}
