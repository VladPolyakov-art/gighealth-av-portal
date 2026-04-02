import { useState } from "react";
import { Bell, Save, Mail, MessageSquare, Smartphone } from "lucide-react";
import { SettingsNav } from "../components/settings/SettingsNav";
import { Button } from "../components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "../components/ui/card";
import { Switch } from "../components/ui/switch";
import { Label } from "../components/ui/label";
import { Separator } from "../components/ui/separator";
import { Badge } from "../components/ui/badge";
import { toast } from "sonner";

interface NotificationSetting {
  id: string;
  title: string;
  description: string;
  email: boolean;
  push: boolean;
  sms: boolean;
}

const notificationCategories = [
  {
    category: "Job Distribution",
    icon: Bell,
    settings: [
      {
        id: "new-job",
        title: "New Job Distributions",
        description: "Receive alerts when new jobs matching your coverage are distributed",
        email: true,
        push: true,
        sms: false,
      },
      {
        id: "job-update",
        title: "Job Updates",
        description: "Changes to job requirements, rates, or deadlines",
        email: true,
        push: false,
        sms: false,
      },
      {
        id: "job-closing",
        title: "Job Closing Soon",
        description: "Reminders when submission deadline is approaching",
        email: true,
        push: true,
        sms: false,
      },
    ],
  },
  {
    category: "Submissions & Feedback",
    icon: MessageSquare,
    settings: [
      {
        id: "submission-feedback",
        title: "Client Feedback",
        description: "New feedback from clients on your submissions",
        email: true,
        push: true,
        sms: false,
      },
      {
        id: "submission-status",
        title: "Status Changes",
        description: "Updates to submission status (shortlisted, offered, declined)",
        email: true,
        push: true,
        sms: false,
      },
      {
        id: "submission-accepted",
        title: "Offer Acceptance",
        description: "Candidate has accepted an offer",
        email: true,
        push: true,
        sms: true,
      },
    ],
  },
  {
    category: "Timekeeping",
    icon: Bell,
    settings: [
      {
        id: "timecard-due",
        title: "Timecard Due Reminders",
        description: "Reminders when timecards need to be submitted",
        email: true,
        push: true,
        sms: false,
      },
      {
        id: "timecard-rejected",
        title: "Timecard Rejections",
        description: "Notifications when timecards are rejected or require correction",
        email: true,
        push: true,
        sms: false,
      },
      {
        id: "timecard-approved",
        title: "Timecard Approvals",
        description: "Confirmations when timecards are approved",
        email: false,
        push: false,
        sms: false,
      },
    ],
  },
  {
    category: "Invoicing & Payments",
    icon: Bell,
    settings: [
      {
        id: "invoice-generated",
        title: "Invoice Generated",
        description: "New invoices created from approved timecards",
        email: true,
        push: false,
        sms: false,
      },
      {
        id: "payment-processed",
        title: "Payment Processed",
        description: "Payments have been sent to your account",
        email: true,
        push: true,
        sms: true,
      },
      {
        id: "invoice-disputed",
        title: "Invoice Disputes",
        description: "Updates on invoice dispute status",
        email: true,
        push: true,
        sms: false,
      },
    ],
  },
  {
    category: "Compliance & SLA",
    icon: Bell,
    settings: [
      {
        id: "document-expiring",
        title: "Document Expiration",
        description: "Compliance documents expiring within 30 days",
        email: true,
        push: true,
        sms: false,
      },
      {
        id: "sla-violation",
        title: "SLA Violations",
        description: "Alerts when SLA thresholds are breached",
        email: true,
        push: true,
        sms: false,
      },
      {
        id: "tier-change",
        title: "Distribution Tier Changes",
        description: "Changes to your vendor tier status",
        email: true,
        push: true,
        sms: true,
      },
    ],
  },
  {
    category: "Messaging",
    icon: MessageSquare,
    settings: [
      {
        id: "new-message",
        title: "New Messages",
        description: "New messages in your inbox",
        email: true,
        push: true,
        sms: false,
      },
      {
        id: "urgent-message",
        title: "Urgent Messages",
        description: "High-priority messages requiring immediate attention",
        email: true,
        push: true,
        sms: true,
      },
    ],
  },
];

export function NotificationPreferences() {
  const [settings, setSettings] = useState(notificationCategories);

  const toggleSetting = (
    categoryIndex: number,
    settingIndex: number,
    channel: "email" | "push" | "sms"
  ) => {
    const newSettings = [...settings];
    newSettings[categoryIndex].settings[settingIndex][channel] =
      !newSettings[categoryIndex].settings[settingIndex][channel];
    setSettings(newSettings);
  };

  const handleSave = () => {
    toast.success("Notification preferences saved successfully");
  };

  return (
    <div className="space-y-6 p-6 max-w-5xl mx-auto">
      <div className="space-y-4">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">
            Notification Preferences
          </h1>
          <p className="mt-1 text-sm text-gray-600">
            Configure how and when you receive alerts for operational events.
          </p>
        </div>
        <SettingsNav />
      </div>

      <Card className="mb-6">
        <CardHeader>
          <CardTitle className="text-lg">Notification Channels</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid gap-4 md:grid-cols-3">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-blue-100 rounded-lg">
                <Mail className="h-5 w-5 text-blue-600" />
              </div>
              <div>
                <p className="font-medium">Email</p>
                <p className="text-xs text-gray-600">
                  Sent to your registered email
                </p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <div className="p-2 bg-purple-100 rounded-lg">
                <Bell className="h-5 w-5 text-purple-600" />
              </div>
              <div>
                <p className="font-medium">Push Notifications</p>
                <p className="text-xs text-gray-600">In-app notifications</p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <div className="p-2 bg-green-100 rounded-lg">
                <Smartphone className="h-5 w-5 text-green-600" />
              </div>
              <div>
                <p className="font-medium">SMS</p>
                <p className="text-xs text-gray-600">Text messages</p>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      <div className="space-y-6">
        {settings.map((category, categoryIndex) => {
          const Icon = category.icon;
          return (
            <Card key={category.category}>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Icon className="h-5 w-5" />
                  {category.category}
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-6">
                  {category.settings.map((setting, settingIndex) => (
                    <div key={setting.id}>
                      <div className="mb-3">
                        <p className="font-medium text-sm">{setting.title}</p>
                        <p className="text-xs text-gray-600 mt-1">
                          {setting.description}
                        </p>
                      </div>
                      <div className="flex items-center gap-6 ml-4">
                        <div className="flex items-center gap-2">
                          <Switch
                            id={`${setting.id}-email`}
                            checked={setting.email}
                            onCheckedChange={() =>
                              toggleSetting(categoryIndex, settingIndex, "email")
                            }
                          />
                          <Label
                            htmlFor={`${setting.id}-email`}
                            className="text-sm"
                          >
                            <Mail className="h-4 w-4 inline mr-1" />
                            Email
                          </Label>
                        </div>
                        <div className="flex items-center gap-2">
                          <Switch
                            id={`${setting.id}-push`}
                            checked={setting.push}
                            onCheckedChange={() =>
                              toggleSetting(categoryIndex, settingIndex, "push")
                            }
                          />
                          <Label
                            htmlFor={`${setting.id}-push`}
                            className="text-sm"
                          >
                            <Bell className="h-4 w-4 inline mr-1" />
                            Push
                          </Label>
                        </div>
                        <div className="flex items-center gap-2">
                          <Switch
                            id={`${setting.id}-sms`}
                            checked={setting.sms}
                            onCheckedChange={() =>
                              toggleSetting(categoryIndex, settingIndex, "sms")
                            }
                          />
                          <Label
                            htmlFor={`${setting.id}-sms`}
                            className="text-sm"
                          >
                            <Smartphone className="h-4 w-4 inline mr-1" />
                            SMS
                          </Label>
                          {setting.sms && (
                            <Badge variant="secondary" className="ml-2">
                              Premium
                            </Badge>
                          )}
                        </div>
                      </div>
                      {settingIndex < category.settings.length - 1 && (
                        <Separator className="mt-6" />
                      )}
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>

      <Card className="mt-6">
        <CardHeader>
          <CardTitle>Quiet Hours</CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-sm text-gray-600 mb-4">
            Set hours when non-urgent notifications should be paused
          </p>
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-2">
              <Switch id="quiet-hours" />
              <Label htmlFor="quiet-hours">Enable quiet hours</Label>
            </div>
            <span className="text-sm text-gray-600">
              10:00 PM - 7:00 AM (Local time)
            </span>
          </div>
        </CardContent>
      </Card>

      <div className="flex gap-3 mt-6">
        <Button onClick={handleSave} className="flex-1">
          <Save className="h-4 w-4 mr-2" />
          Save Preferences
        </Button>
        <Button variant="outline">Reset to Defaults</Button>
      </div>
    </div>
  );
}
