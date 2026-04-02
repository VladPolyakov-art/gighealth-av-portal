import { Link } from "react-router";
import {
  BarChart3,
  Download,
  DollarSign,
  FileSpreadsheet,
  TrendingUp,
} from "lucide-react";
import { ReportingNav } from "../components/reporting/ReportingNav";
import { Badge } from "../components/ui/badge";
import { Button } from "../components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "../components/ui/card";
import {
  reportingOverviewCards,
  reportingRecentActivity,
} from "../data/reporting";

const reportingSections = [
  {
    title: "Activity Reports",
    description:
      "Submission, acceptance, fill, and speed metrics with trend analysis.",
    icon: BarChart3,
    href: "/reporting/activity",
    features: [
      "Total submissions tracking",
      "Acceptance and fill rates",
      "Average time-to-submit",
      "Trend charts and facility comparisons",
    ],
  },
  {
    title: "Data Exchange / Export",
    description:
      "Download vendor-side data extracts for submissions, professionals, assignments, and invoices.",
    icon: Download,
    href: "/reporting/export",
    features: [
      "Submission exports",
      "Professional database exports",
      "Assignment history",
      "CSV, Excel, and PDF where applicable",
    ],
  },
  {
    title: "Financial Summaries",
    description:
      "Invoicing, revenue, outstanding balances, and payment timing reports.",
    icon: DollarSign,
    href: "/reporting/financial",
    features: [
      "Total invoiced and paid",
      "Outstanding balances by aging bucket",
      "Average days to payment",
      "Monthly revenue trends",
    ],
  },
] as const;

export function Reporting() {
  return (
    <div className="space-y-6 p-6">
      <div className="space-y-4">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Reporting</h1>
          <p className="mt-1 text-sm text-gray-600">
            Analytics, exports, and financial summaries for your agency.
          </p>
        </div>

        <ReportingNav />
      </div>

      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        {reportingOverviewCards.map((card) => (
          <Card key={card.title}>
            <CardHeader className="pb-3">
              <CardTitle className="text-sm font-medium text-gray-600">
                {card.title}
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold">{card.value}</div>
              <p className="mt-2 text-sm text-gray-600">{card.supporting}</p>
              <p className="mt-2 text-xs font-medium text-blue-600">{card.trend}</p>
            </CardContent>
          </Card>
        ))}
      </div>

      <div className="grid gap-6 xl:grid-cols-[minmax(0,2fr)_minmax(0,1fr)]">
        <Card>
          <CardHeader>
            <CardTitle>Reporting Workspace</CardTitle>
          </CardHeader>
          <CardContent className="grid gap-6 lg:grid-cols-3">
            {reportingSections.map((section) => {
              const Icon = section.icon;

              return (
                <div
                  key={section.href}
                  className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm"
                >
                  <div className="flex items-start justify-between">
                    <div className="rounded-xl bg-blue-100 p-3">
                      <Icon className="h-6 w-6 text-blue-600" />
                    </div>
                    <Badge variant="outline">Live</Badge>
                  </div>
                  <h2 className="mt-4 text-lg font-semibold text-slate-900">
                    {section.title}
                  </h2>
                  <p className="mt-2 text-sm text-slate-600">
                    {section.description}
                  </p>
                  <ul className="mt-4 space-y-2 text-sm text-slate-700">
                    {section.features.map((feature) => (
                      <li key={feature} className="flex items-start gap-2">
                        <span className="mt-1 h-1.5 w-1.5 rounded-full bg-blue-600" />
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                  <Button className="mt-6 w-full" asChild>
                    <Link to={section.href}>View Report</Link>
                  </Button>
                </div>
              );
            })}
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Quick Snapshot</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="rounded-2xl border border-blue-100 bg-blue-50 p-4">
              <div className="flex items-center gap-2 text-sm font-medium text-blue-700">
                <TrendingUp className="h-4 w-4" />
                Best Performing Trend
              </div>
              <p className="mt-2 text-lg font-semibold text-slate-900">
                Acceptance rate improved for ICU and ER openings
              </p>
              <p className="mt-2 text-sm text-slate-600">
                Up 3.2 points over the prior period while maintaining sub-15 hour
                time-to-submit.
              </p>
            </div>

            <div className="rounded-2xl border border-amber-100 bg-amber-50 p-4">
              <div className="flex items-center gap-2 text-sm font-medium text-amber-700">
                <DollarSign className="h-4 w-4" />
                Finance Watchlist
              </div>
              <p className="mt-2 text-lg font-semibold text-slate-900">
                2 invoices moved into the 60+ day aging bucket
              </p>
              <p className="mt-2 text-sm text-slate-600">
                Review remittance follow-up in Financial Summaries before the next
                payout cycle.
              </p>
            </div>

            <div className="rounded-2xl border border-slate-200 p-4">
              <div className="flex items-center gap-2 text-sm font-medium text-slate-700">
                <FileSpreadsheet className="h-4 w-4" />
                Export Activity
              </div>
              <p className="mt-2 text-2xl font-bold text-slate-900">3 ready files</p>
              <p className="mt-1 text-sm text-slate-600">
                Latest package was generated today at 9:10 AM.
              </p>
            </div>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Recent Report Activity</CardTitle>
        </CardHeader>
        <CardContent className="space-y-3">
          {reportingRecentActivity.map((activity) => (
            <div
              key={`${activity.title}-${activity.timestamp}`}
              className="flex flex-col gap-3 rounded-xl border border-slate-200 p-4 xl:flex-row xl:items-center xl:justify-between"
            >
              <div className="flex items-start gap-3">
                <div className="rounded-lg bg-slate-100 p-3">
                  {activity.type === "Export" ? (
                    <Download className="h-5 w-5 text-slate-600" />
                  ) : (
                    <BarChart3 className="h-5 w-5 text-slate-600" />
                  )}
                </div>
                <div>
                  <div className="flex flex-wrap items-center gap-2">
                    <p className="text-sm font-semibold text-slate-900">{activity.title}</p>
                    <Badge variant="outline">{activity.type}</Badge>
                  </div>
                  <p className="mt-1 text-sm text-slate-600">{activity.detail}</p>
                  <p className="mt-1 text-xs text-slate-500">
                    {activity.owner} | {activity.timestamp}
                  </p>
                </div>
              </div>
              <Button variant="outline" size="sm">
                View
              </Button>
            </div>
          ))}
        </CardContent>
      </Card>
    </div>
  );
}
