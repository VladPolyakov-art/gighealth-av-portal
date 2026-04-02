import { Link } from "react-router";
import { Card, CardContent, CardHeader, CardTitle } from "../components/ui/card";
import { Button } from "../components/ui/button";
import { Badge } from "../components/ui/badge";
import {
  Briefcase,
  FileText,
  HandshakeIcon,
  ClipboardList,
  Calendar,
  TrendingUp,
  AlertCircle,
  CheckCircle,
  Clock,
  FileSpreadsheet,
} from "lucide-react";

const metricCards = [
  {
    title: "Active Job Distributions",
    value: "47",
    change: "+12 this week",
    icon: Briefcase,
    color: "text-blue-600",
  },
  {
    title: "Open Submissions",
    value: "23",
    change: "5 pending review",
    icon: FileText,
    color: "text-purple-600",
  },
  {
    title: "Pending Offers",
    value: "8",
    change: "2 expiring soon",
    icon: HandshakeIcon,
    color: "text-amber-600",
  },
  {
    title: "Active Assignments",
    value: "34",
    change: "92% placement rate",
    icon: ClipboardList,
    color: "text-green-600",
  },
  {
    title: "Upcoming Starts",
    value: "6",
    change: "Next 14 days",
    icon: Calendar,
    color: "text-indigo-600",
  },
];

const recentActivity = [
  {
    type: "job",
    icon: Briefcase,
    color: "bg-blue-100 text-blue-600",
    title: "New Job Distribution",
    description: "Travel RN - ICU • St. Mary's Hospital • San Francisco, CA",
    time: "5 minutes ago",
  },
  {
    type: "feedback",
    icon: AlertCircle,
    color: "bg-amber-100 text-amber-600",
    title: "Client Feedback Received",
    description: "Sarah Johnson submission needs updated certifications",
    time: "23 minutes ago",
  },
  {
    type: "approved",
    icon: CheckCircle,
    color: "bg-green-100 text-green-600",
    title: "Submission Approved",
    description: "Michael Chen approved for Travel PT position",
    time: "1 hour ago",
  },
  {
    type: "compliance",
    icon: AlertCircle,
    color: "bg-red-100 text-red-600",
    title: "Compliance Alert",
    description: "3 documents expiring within 30 days",
    time: "2 hours ago",
  },
  {
    type: "timecard",
    icon: Clock,
    color: "bg-purple-100 text-purple-600",
    title: "Timecard Submitted",
    description: "Jennifer Lopez - Week ending 03/23/2026",
    time: "3 hours ago",
  },
  {
    type: "invoice",
    icon: FileSpreadsheet,
    color: "bg-indigo-100 text-indigo-600",
    title: "Invoice Approved",
    description: "Invoice #INV-2026-1247 - $18,450.00",
    time: "4 hours ago",
  },
];

export function Dashboard() {
  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">
            Vendor Dashboard
          </h1>
          <p className="text-gray-600 mt-1">
            Welcome back! Here's what's happening with your agency today.
          </p>
        </div>
        <div className="flex gap-3">
          <Button asChild>
            <Link to="/jobs">Browse Jobs</Link>
          </Button>
          <Button asChild variant="outline">
            <Link to="/submissions/create">Submit Candidate</Link>
          </Button>
        </div>
      </div>

      {/* Metric Cards */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-5">
        {metricCards.map((metric) => {
          const Icon = metric.icon;
          return (
            <Card key={metric.title}>
              <CardHeader className="flex flex-row items-center justify-between pb-2">
                <CardTitle className="text-sm font-medium text-gray-600">
                  {metric.title}
                </CardTitle>
                <Icon className={`h-4 w-4 ${metric.color}`} />
              </CardHeader>
              <CardContent>
                <div className="text-3xl font-bold">{metric.value}</div>
                <p className="text-xs text-gray-500 mt-1">{metric.change}</p>
              </CardContent>
            </Card>
          );
        })}
      </div>

      {/* Main Content Grid */}
      <div className="grid gap-6 lg:grid-cols-3">
        {/* Recent Activity Feed */}
        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle>Recent Activity</CardTitle>
            <p className="text-sm text-gray-600">
              Last 30 days of important updates
            </p>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {recentActivity.map((activity, index) => {
                const Icon = activity.icon;
                return (
                  <div key={index} className="flex gap-4">
                    <div
                      className={`h-10 w-10 rounded-full ${activity.color} flex items-center justify-center shrink-0`}
                    >
                      <Icon className="h-5 w-5" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="font-medium text-gray-900">
                        {activity.title}
                      </p>
                      <p className="text-sm text-gray-600 mt-0.5">
                        {activity.description}
                      </p>
                      <p className="text-xs text-gray-500 mt-1">
                        {activity.time}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </CardContent>
        </Card>

        {/* Performance Summary */}
        <Card>
          <CardHeader>
            <CardTitle>Performance Summary</CardTitle>
            <p className="text-sm text-gray-600">90-day rolling metrics</p>
          </CardHeader>
          <CardContent className="space-y-6">
            {/* Overall Score */}
            <div className="text-center">
              <div className="inline-flex items-center justify-center w-32 h-32 rounded-full bg-green-100 border-8 border-green-200">
                <div>
                  <div className="text-4xl font-bold text-green-700">87</div>
                  <div className="text-sm text-green-600">Overall Score</div>
                </div>
              </div>
            </div>

            {/* KPIs */}
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <span className="text-sm text-gray-600">Fill Rate</span>
                <div className="flex items-center gap-2">
                  <div className="h-2 w-24 bg-gray-200 rounded-full overflow-hidden">
                    <div className="h-full w-[78%] bg-green-600 rounded-full" />
                  </div>
                  <span className="text-sm font-medium">78%</span>
                </div>
              </div>

              <div className="flex items-center justify-between">
                <span className="text-sm text-gray-600">Compliance Rate</span>
                <div className="flex items-center gap-2">
                  <div className="h-2 w-24 bg-gray-200 rounded-full overflow-hidden">
                    <div className="h-full w-[95%] bg-green-600 rounded-full" />
                  </div>
                  <span className="text-sm font-medium">95%</span>
                </div>
              </div>

              <div className="flex items-center justify-between">
                <span className="text-sm text-gray-600">Avg Time to Submit</span>
                <Badge variant="secondary">4.2 hrs</Badge>
              </div>

              <div className="flex items-center justify-between">
                <span className="text-sm text-gray-600">Current Tier</span>
                <Badge className="bg-blue-600 hover:bg-blue-700">Tier 2</Badge>
              </div>
            </div>

            {/* SLA Trend */}
            <div className="pt-4 border-t">
              <div className="flex items-center justify-between">
                <span className="text-sm font-medium text-gray-700">
                  SLA Compliance
                </span>
                <div className="flex items-center gap-1 text-green-600">
                  <TrendingUp className="h-4 w-4" />
                  <span className="text-sm font-medium">+5%</span>
                </div>
              </div>
              <p className="text-xs text-gray-500 mt-1">
                Trending up from last period
              </p>
            </div>

            {/* CTA */}
            <Button asChild className="w-full" variant="outline">
              <Link to="/performance">View Full Performance Report</Link>
            </Button>
          </CardContent>
        </Card>
      </div>

      {/* Quick Actions */}
      <Card>
        <CardHeader>
          <CardTitle>Quick Actions</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid gap-3 md:grid-cols-4">
            <Button asChild variant="outline" className="justify-start">
              <Link to="/invoicing">
                <FileSpreadsheet className="h-4 w-4 mr-2" />
                View Invoices
              </Link>
            </Button>
            <Button asChild variant="outline" className="justify-start">
              <Link to="/timekeeping">
                <Clock className="h-4 w-4 mr-2" />
                Enter Timecard
              </Link>
            </Button>
            <Button asChild variant="outline" className="justify-start">
              <Link to="/documents">
                <FileText className="h-4 w-4 mr-2" />
                Manage Documents
              </Link>
            </Button>
            <Button asChild variant="outline" className="justify-start">
              <Link to="/messaging">
                <FileText className="h-4 w-4 mr-2" />
                View Messages
              </Link>
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
