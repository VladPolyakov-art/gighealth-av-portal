import { Link } from "react-router";
import {
  Bell,
  Building2,
  CreditCard,
  MapPin,
  Shield,
  Settings as SettingsIcon,
} from "lucide-react";
import { SettingsNav } from "../components/settings/SettingsNav";
import { Button } from "../components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "../components/ui/card";
import { settingsOverviewCards } from "../data/settings";

const settingsSections = [
  {
    title: "Vendor Profile",
    description:
      "Company information, contact details, tax documentation, and business identity.",
    icon: Building2,
    href: "/settings/profile",
    features: [
      "Company name and logo",
      "Business address and contact information",
      "W-9 and tax document tracking",
      "Primary contact management",
    ],
  },
  {
    title: "Coverage Settings",
    description:
      "Control geographic coverage, specialties, job types, and facility preferences.",
    icon: MapPin,
    href: "/settings/coverage",
    features: [
      "Geographic service areas",
      "Clinical specialty coverage",
      "Job type selections",
      "Minimum assignment preferences",
    ],
  },
  {
    title: "Rate Cards",
    description:
      "View contracted bill rates, vendor rate visibility, and specialty pricing mix.",
    icon: CreditCard,
    href: "/settings/rates",
    features: [
      "Bill rates by specialty",
      "Vendor rate visibility",
      "Margin columns when permitted",
      "Rate adjustment request path",
    ],
  },
  {
    title: "Notification Preferences",
    description:
      "Configure alerts for jobs, submissions, compliance, timecards, and payments.",
    icon: Bell,
    href: "/settings/notifications",
    features: [
      "Email, in-app, and SMS channels",
      "Operational status alerts",
      "Compliance and SLA notifications",
      "Quiet hours controls",
    ],
  },
] as const;

export function Settings() {
  return (
    <div className="space-y-6 p-6">
      <div className="space-y-4">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Settings</h1>
          <p className="mt-1 text-sm text-gray-600">
            Manage your vendor profile, coverage areas, rate visibility, and
            notification preferences.
          </p>
        </div>

        <SettingsNav />
      </div>

      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        {settingsOverviewCards.map((card) => (
          <Card key={card.title}>
            <CardHeader className="pb-3">
              <CardTitle className="text-sm font-medium text-gray-600">
                {card.title}
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-slate-900">{card.value}</div>
              <p className="mt-2 text-sm text-slate-600">{card.supporting}</p>
            </CardContent>
          </Card>
        ))}
      </div>

      <div className="grid gap-6 xl:grid-cols-[minmax(0,2fr)_minmax(0,1fr)]">
        <Card>
          <CardHeader>
            <CardTitle>Settings Workspace</CardTitle>
          </CardHeader>
          <CardContent className="grid gap-6 lg:grid-cols-2">
            {settingsSections.map((section) => {
              const Icon = section.icon;

              return (
                <div
                  key={section.href}
                  className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm"
                >
                  <div className="rounded-xl bg-blue-100 p-3 w-fit">
                    <Icon className="h-6 w-6 text-blue-600" />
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
                    <Link to={section.href}>Manage Settings</Link>
                  </Button>
                </div>
              );
            })}
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Admin Snapshot</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="rounded-2xl border border-blue-100 bg-blue-50 p-4">
              <div className="flex items-center gap-2 text-sm font-medium text-blue-700">
                <Shield className="h-4 w-4" />
                Compliance Readiness
              </div>
              <p className="mt-2 text-lg font-semibold text-slate-900">
                Tax documentation is current and ready for invoicing workflows.
              </p>
              <p className="mt-2 text-sm text-slate-600">
                Latest W-9 is on file and vendor profile fields are complete.
              </p>
            </div>

            <div className="rounded-2xl border border-amber-100 bg-amber-50 p-4">
              <div className="flex items-center gap-2 text-sm font-medium text-amber-700">
                <SettingsIcon className="h-4 w-4" />
                Coverage Review
              </div>
              <p className="mt-2 text-lg font-semibold text-slate-900">
                Preferred facilities list should be reviewed before the next tiering update.
              </p>
              <p className="mt-2 text-sm text-slate-600">
                Current coverage focuses on Midwest travel and per diem programs.
              </p>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
