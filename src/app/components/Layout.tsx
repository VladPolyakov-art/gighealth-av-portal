import { useEffect, useMemo, useState } from "react";
import { Outlet, Link, useLocation, useNavigate } from "react-router";
import {
  ChevronLeft,
  LayoutDashboard,
  Briefcase,
  FileText,
  Users,
  ClipboardList,
  Clock,
  FileSpreadsheet,
  TrendingUp,
  FolderOpen,
  MessageSquare,
  BarChart3,
  Settings,
  UserCog,
  Menu,
  X,
} from "lucide-react";
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "./ui/breadcrumb";
import { Button } from "./ui/button";
import { cn } from "./ui/utils";
import { Badge } from "./ui/badge";

const navigation = [
  { name: "Dashboard", href: "/dashboard", icon: LayoutDashboard },
  { name: "Job Feed", href: "/jobs", icon: Briefcase, badge: 12 },
  { name: "Submissions", href: "/submissions", icon: FileText, badge: 5 },
  { name: "Professionals", href: "/professionals", icon: Users },
  { name: "Assignments", href: "/assignments", icon: ClipboardList },
  { name: "Timekeeping", href: "/timekeeping", icon: Clock, badge: 3 },
  { name: "Invoicing", href: "/invoicing", icon: FileSpreadsheet },
  { name: "Performance & SLA", href: "/performance", icon: TrendingUp },
  { name: "Documents", href: "/documents", icon: FolderOpen },
  { name: "Messaging", href: "/messaging", icon: MessageSquare, badge: 8 },
  { name: "Reporting", href: "/reporting", icon: BarChart3 },
  { name: "Settings", href: "/settings", icon: Settings },
  { name: "Manage Users", href: "/admin/users", icon: UserCog },
];

type SecondaryNavItem = {
  name: string;
  href: string;
};

function getSecondaryNavigation(pathname: string): SecondaryNavItem[] {
  if (pathname.startsWith("/timekeeping")) {
    const items: SecondaryNavItem[] = [
      { name: "Time Capture", href: "/timekeeping" },
      { name: "Timecard Status", href: "/timekeeping/status" },
    ];

    if (pathname.startsWith("/timekeeping/") && pathname !== "/timekeeping/status") {
      items.push({ name: "Timecard Review", href: pathname });
    }

    return items;
  }

  if (pathname.startsWith("/invoicing")) {
    const items: SecondaryNavItem[] = [
      { name: "Invoice Dashboard", href: "/invoicing" },
      { name: "Payout Queue", href: "/invoicing/payout" },
      { name: "Payment History", href: "/invoicing/payments" },
    ];

    if (pathname.endsWith("/dispute") || pathname.startsWith("/invoicing/disputes/")) {
      items.push({ name: "Invoice Dispute", href: pathname });
    } else if (
      pathname.startsWith("/invoicing/") &&
      pathname !== "/invoicing/payout" &&
      pathname !== "/invoicing/payments"
    ) {
      items.push({ name: "Invoice Detail", href: pathname });
    }

    return items;
  }

  if (pathname.startsWith("/performance")) {
    return [
      { name: "Scorecard", href: "/performance" },
      { name: "SLA Tracking", href: "/performance/sla" },
      { name: "Distribution Tier", href: "/performance/tier" },
    ];
  }

  if (pathname.startsWith("/documents")) {
    return [
      { name: "Document Library", href: "/documents" },
      { name: "Compliance Exchange", href: "/documents/exchange" },
    ];
  }

  if (pathname.startsWith("/reporting")) {
    return [
      { name: "Overview", href: "/reporting" },
      { name: "Activity Reports", href: "/reporting/activity" },
      { name: "Data Exchange", href: "/reporting/export" },
      { name: "Financial Summaries", href: "/reporting/financial" },
    ];
  }

  if (pathname.startsWith("/settings")) {
    return [
      { name: "Overview", href: "/settings" },
      { name: "Vendor Profile", href: "/settings/profile" },
      { name: "Coverage Settings", href: "/settings/coverage" },
      { name: "Rate Cards", href: "/settings/rates" },
      { name: "Notifications", href: "/settings/notifications" },
    ];
  }

  if (pathname.startsWith("/admin")) {
    return [
      { name: "User List", href: "/admin/users" },
      { name: "Role Management", href: "/admin/roles" },
    ];
  }

  return [];
}

function getFrameTitle(pathname: string, search: string) {
  const params = new URLSearchParams(search);
  const step = params.get("step");

  if (pathname === "/dashboard") return "AV-DASH-01 Vendor Dashboard";
  if (pathname === "/jobs") return "AV-JOB-01 Job Feed";
  if (pathname.startsWith("/jobs/") && pathname !== "/jobs/preferences") {
    return "AV-JOB-02 Job Detail";
  }
  if (pathname === "/jobs/preferences") {
    return "AV-JOB-03 Distribution Preferences";
  }
  if (pathname === "/submissions") return "AV-SUB-01 Submission Dashboard";
  if (pathname === "/submissions/create") {
    if (step === "1") return "AV-SUB-02 Create Submission Step 1";
    if (step === "2") return "AV-SUB-02 Create Submission Step 2";
    if (step === "3") return "AV-SUB-02 Create Submission Step 3";
    if (step === "4") return "AV-SUB-02 Create Submission Step 4";
    return "AV-SUB-02 Create Submission";
  }
  if (pathname.startsWith("/submissions/") && pathname !== "/submissions/create") {
    return "AV-SUB-03 Submission Detail";
  }
  if (pathname === "/professionals") return "AV-PROF-01 Candidate Database";
  if (pathname === "/professionals/new") return "AV-PROF-03 Add/Edit Professional";
  if (pathname.startsWith("/professionals/") && pathname.endsWith("/edit")) {
    return "AV-PROF-03 Add/Edit Professional";
  }
  if (pathname.startsWith("/professionals/")) {
    return "AV-PROF-02 Professional Profile";
  }
  if (pathname === "/assignments") return "AV-ASG-01 Assignments";
  if (pathname.startsWith("/assignments/")) return "AV-ASG-02 Assignment Detail";
  if (pathname === "/timekeeping") return "AV-TIME-01 Time Capture";
  if (pathname === "/timekeeping/status") return "AV-TIME-03 Timecard Status";
  if (pathname.startsWith("/timekeeping/")) return "AV-TIME-02 Timecard Review";
  if (pathname === "/invoicing") return "AV-INV-01 AV Invoice Dashboard";
  if (pathname === "/invoicing/payout") return "AV-INV-04 Payout Approval Queue";
  if (pathname === "/invoicing/payments") return "AV-INV-05 Payment History";
  if (
    pathname.startsWith("/invoicing/disputes/") ||
    pathname.endsWith("/dispute")
  ) {
    return "AV-INV-03 AV Invoice Dispute";
  }
  if (pathname.startsWith("/invoicing/")) return "AV-INV-02 AV Invoice Detail";
  if (pathname === "/performance") return "AV-PERF-01 Performance Scorecard";
  if (pathname === "/performance/sla") return "AV-PERF-02 SLA Tracking";
  if (pathname === "/performance/tier") return "AV-PERF-03 Distribution Tier Status";
  if (pathname === "/documents") return "AV-DOC-01 Document Library";
  if (pathname === "/documents/exchange") return "AV-DOC-02 Compliance Exchange Status";
  if (pathname === "/messaging") return "AV-MSG-01 Messaging";
  if (pathname.startsWith("/messaging/")) return "AV-MSG-02 Message Thread";
  if (pathname === "/reporting") return "Reporting Hub";
  if (pathname === "/reporting/activity") return "AV-RPT-01 Activity Reports";
  if (pathname === "/reporting/export") return "AV-RPT-02 Data Exchange / Export";
  if (pathname === "/reporting/financial") return "AV-RPT-03 Financial Summaries";
  if (pathname === "/settings") return "Settings Hub";
  if (pathname === "/settings/profile") return "AV-SET-01 Vendor Profile";
  if (pathname === "/settings/coverage") return "AV-SET-02 Coverage Settings";
  if (pathname === "/settings/rates") return "AV-SET-03 Rate Cards";
  if (pathname === "/settings/notifications") return "AV-SET-04 Notification Preferences";
  if (pathname === "/admin/users") return "AV-USR-01 Vendor User List";
  if (pathname === "/admin/users/new") return "AV-USR-02 Add Vendor User";
  if (pathname.startsWith("/admin/users/") && pathname.endsWith("/edit")) {
    return "AV-USR-02 Edit Vendor User";
  }
  if (pathname === "/admin/roles") return "AV-USR-03 Vendor Role Management";
  return "AV Portal Dashboard";
}

type BreadcrumbEntry = {
  label: string;
  href?: string;
};

function getBreadcrumbs(pathname: string, search: string): BreadcrumbEntry[] {
  const params = new URLSearchParams(search);
  const step = params.get("step");

  if (pathname === "/" || pathname === "/dashboard") {
    return [{ label: "Dashboard" }];
  }

  if (pathname === "/jobs") {
    return [{ label: "Job Feed" }];
  }
  if (pathname === "/jobs/preferences") {
    return [
      { label: "Job Feed", href: "/jobs" },
      { label: "Distribution Preferences" },
    ];
  }
  if (pathname.startsWith("/jobs/")) {
    return [
      { label: "Job Feed", href: "/jobs" },
      { label: "Job Detail" },
    ];
  }

  if (pathname === "/submissions") {
    return [{ label: "Submissions" }];
  }
  if (pathname === "/submissions/create") {
    return [
      { label: "Submissions", href: "/submissions" },
      {
        label:
          step === "1"
            ? "Create Submission Step 1"
            : step === "2"
              ? "Create Submission Step 2"
              : step === "3"
                ? "Create Submission Step 3"
                : step === "4"
                  ? "Create Submission Step 4"
                  : "Create Submission",
      },
    ];
  }
  if (pathname === "/submissions/rules") {
    return [
      { label: "Submissions", href: "/submissions" },
      { label: "Submission Rules" },
    ];
  }
  if (pathname.startsWith("/submissions/")) {
    return [
      { label: "Submissions", href: "/submissions" },
      { label: "Submission Detail" },
    ];
  }

  if (pathname === "/professionals") {
    return [{ label: "Professionals" }];
  }
  if (pathname === "/professionals/new") {
    return [
      { label: "Professionals", href: "/professionals" },
      { label: "Add Professional" },
    ];
  }
  if (pathname.startsWith("/professionals/") && pathname.endsWith("/edit")) {
    return [
      { label: "Professionals", href: "/professionals" },
      { label: "Edit Professional" },
    ];
  }
  if (pathname.startsWith("/professionals/")) {
    return [
      { label: "Professionals", href: "/professionals" },
      { label: "Professional Profile" },
    ];
  }

  if (pathname === "/assignments") {
    return [{ label: "Assignments" }];
  }
  if (pathname.startsWith("/assignments/")) {
    return [
      { label: "Assignments", href: "/assignments" },
      { label: "Assignment Detail" },
    ];
  }

  if (pathname === "/timekeeping") {
    return [{ label: "Timekeeping" }];
  }
  if (pathname === "/timekeeping/status") {
    return [
      { label: "Timekeeping", href: "/timekeeping" },
      { label: "Timecard Status" },
    ];
  }
  if (pathname.startsWith("/timekeeping/")) {
    return [
      { label: "Timekeeping", href: "/timekeeping" },
      { label: "Timecard Review" },
    ];
  }

  if (pathname === "/invoicing") {
    return [{ label: "Invoicing" }];
  }
  if (pathname === "/invoicing/payout") {
    return [
      { label: "Invoicing", href: "/invoicing" },
      { label: "Payout Approval Queue" },
    ];
  }
  if (pathname === "/invoicing/payments") {
    return [
      { label: "Invoicing", href: "/invoicing" },
      { label: "Payment History" },
    ];
  }
  if (pathname.endsWith("/dispute") || pathname.startsWith("/invoicing/disputes/")) {
    return [
      { label: "Invoicing", href: "/invoicing" },
      { label: "Invoice Dispute" },
    ];
  }
  if (pathname.startsWith("/invoicing/")) {
    return [
      { label: "Invoicing", href: "/invoicing" },
      { label: "Invoice Detail" },
    ];
  }

  if (pathname === "/performance") {
    return [{ label: "Performance & SLA" }];
  }
  if (pathname === "/performance/sla") {
    return [
      { label: "Performance & SLA", href: "/performance" },
      { label: "SLA Tracking" },
    ];
  }
  if (pathname === "/performance/tier") {
    return [
      { label: "Performance & SLA", href: "/performance" },
      { label: "Distribution Tier Status" },
    ];
  }

  if (pathname === "/documents") {
    return [{ label: "Documents" }];
  }
  if (pathname === "/documents/exchange") {
    return [
      { label: "Documents", href: "/documents" },
      { label: "Compliance Exchange Status" },
    ];
  }

  if (pathname === "/messaging") {
    return [{ label: "Messaging" }];
  }
  if (pathname.startsWith("/messaging/")) {
    return [
      { label: "Messaging", href: "/messaging" },
      { label: "Message Thread" },
    ];
  }

  if (pathname === "/reporting") {
    return [{ label: "Reporting" }];
  }
  if (pathname === "/reporting/activity") {
    return [
      { label: "Reporting", href: "/reporting" },
      { label: "Activity Reports" },
    ];
  }
  if (pathname === "/reporting/export") {
    return [
      { label: "Reporting", href: "/reporting" },
      { label: "Data Exchange / Export" },
    ];
  }
  if (pathname === "/reporting/financial") {
    return [
      { label: "Reporting", href: "/reporting" },
      { label: "Financial Summaries" },
    ];
  }

  if (pathname === "/settings") {
    return [{ label: "Settings" }];
  }
  if (pathname === "/settings/profile") {
    return [
      { label: "Settings", href: "/settings" },
      { label: "Vendor Profile" },
    ];
  }
  if (pathname === "/settings/coverage") {
    return [
      { label: "Settings", href: "/settings" },
      { label: "Coverage Settings" },
    ];
  }
  if (pathname === "/settings/rates") {
    return [
      { label: "Settings", href: "/settings" },
      { label: "Rate Cards" },
    ];
  }
  if (pathname === "/settings/notifications") {
    return [
      { label: "Settings", href: "/settings" },
      { label: "Notification Preferences" },
    ];
  }

  if (pathname === "/admin/users") {
    return [{ label: "Manage Users" }];
  }
  if (pathname === "/admin/users/new") {
    return [
      { label: "Manage Users", href: "/admin/users" },
      { label: "Add User" },
    ];
  }
  if (pathname.startsWith("/admin/users/") && pathname.endsWith("/edit")) {
    return [
      { label: "Manage Users", href: "/admin/users" },
      { label: "Edit User" },
    ];
  }
  if (pathname === "/admin/roles") {
    return [
      { label: "Manage Users", href: "/admin/users" },
      { label: "Role Management" },
    ];
  }

  return [{ label: getFrameTitle(pathname, search) }];
}

export function Layout() {
  const location = useLocation();
  const navigate = useNavigate();
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const captureConfig = useMemo(() => {
    const params = new URLSearchParams(location.search);
    const isCapture = params.get("capture") === "1";
    const frameWidth = Number(params.get("frameWidth") || "1920");
    return {
      isCapture,
      frameWidth: Number.isFinite(frameWidth) ? frameWidth : 1400,
    };
  }, [location.search]);
  const breadcrumbs = useMemo(
    () => getBreadcrumbs(location.pathname, location.search),
    [location.pathname, location.search]
  );
  const backTarget = breadcrumbs.length > 1 ? breadcrumbs[breadcrumbs.length - 2]?.href : undefined;
  const secondaryNavigation = useMemo(
    () => getSecondaryNavigation(location.pathname),
    [location.pathname]
  );

  useEffect(() => {
    document.title = getFrameTitle(location.pathname, location.search);
  }, [location.pathname, location.search]);

  useEffect(() => {
    const value = captureConfig.isCapture ? "true" : "false";
    document.documentElement.setAttribute("data-figma-capture", value);
    document.body.setAttribute("data-figma-capture", value);
    return () => {
      document.documentElement.setAttribute("data-figma-capture", "false");
      document.body.setAttribute("data-figma-capture", "false");
    };
  }, [captureConfig.isCapture]);

  return (
    <div
      id="figma-capture-root"
      className={cn(
        "flex bg-gray-50",
        captureConfig.isCapture ? "min-h-screen overflow-visible" : "h-screen"
      )}
      style={
        captureConfig.isCapture
          ? {
              width: `${captureConfig.frameWidth}px`,
              minWidth: `${captureConfig.frameWidth}px`,
            }
          : undefined
      }
    >
      {/* Mobile sidebar backdrop */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 z-40 bg-gray-900/50 lg:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* Sidebar */}
      <aside
        className={cn(
          "fixed inset-y-0 left-0 z-50 w-64 bg-slate-900 text-white transform transition-transform duration-200 ease-in-out lg:translate-x-0 lg:static lg:inset-auto",
          sidebarOpen ? "translate-x-0" : "-translate-x-full"
        )}
      >
        <div className="flex h-full flex-col">
          {/* Logo */}
          <div className="flex h-16 items-center justify-between border-b border-slate-800 px-6">
            <div className="flex items-center gap-2">
              <div className="h-8 w-8 rounded-lg bg-blue-600 flex items-center justify-center font-bold">
                GH
              </div>
              <span className="font-semibold">Gig Healthcare</span>
            </div>
            <button
              onClick={() => setSidebarOpen(false)}
              className="lg:hidden text-slate-400 hover:text-white"
            >
              <X className="h-5 w-5" />
            </button>
          </div>

          {/* Navigation */}
          <nav className="flex-1 overflow-y-auto px-3 py-4">
            <ul className="space-y-1">
              {navigation.map((item) => {
                const isActive =
                  location.pathname === item.href ||
                  (item.href !== "/dashboard" &&
                    location.pathname.startsWith(item.href));
                const Icon = item.icon;

                return (
                  <li key={item.name}>
                    <Link
                      to={item.href}
                      onClick={() => setSidebarOpen(false)}
                      className={cn(
                        "flex items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium transition-colors",
                        isActive
                          ? "bg-slate-800 text-white"
                          : "text-slate-300 hover:bg-slate-800 hover:text-white"
                      )}
                    >
                      <Icon className="h-5 w-5 shrink-0" />
                      <span className="flex-1">{item.name}</span>
                      {item.badge && (
                        <Badge
                          variant="secondary"
                          className="bg-blue-600 text-white hover:bg-blue-700"
                        >
                          {item.badge}
                        </Badge>
                      )}
                    </Link>
                    {isActive && secondaryNavigation.length > 0 && (
                      <div className="mt-2 ml-8 space-y-1 border-l border-slate-700 pl-3">
                        {secondaryNavigation.map((subItem) => {
                          const isSubActive = location.pathname === subItem.href;

                          return (
                            <Link
                              key={subItem.href}
                              to={subItem.href}
                              onClick={() => setSidebarOpen(false)}
                              className={cn(
                                "block rounded-md px-2 py-1.5 text-xs font-medium transition-colors",
                                isSubActive
                                  ? "bg-slate-800 text-white"
                                  : "text-slate-400 hover:bg-slate-800 hover:text-white"
                              )}
                            >
                              {subItem.name}
                            </Link>
                          );
                        })}
                      </div>
                    )}
                  </li>
                );
              })}
            </ul>
          </nav>

          {/* User section */}
          <div className="border-t border-slate-800 p-4">
            <div className="flex items-center gap-3">
              <div className="h-10 w-10 rounded-full bg-slate-700 flex items-center justify-center">
                <span className="text-sm font-medium">AM</span>
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium truncate">Account Manager</p>
                <p className="text-xs text-slate-400 truncate">
                  vendor@agency.com
                </p>
              </div>
            </div>
          </div>
        </div>
      </aside>

      {/* Main content */}
      <div
        className={cn(
          "flex flex-1 flex-col",
          captureConfig.isCapture ? "overflow-visible" : "overflow-hidden"
        )}
      >
        {/* Header */}
        <header className="flex h-16 items-center justify-between border-b border-gray-200 bg-white px-6">
          <button
            onClick={() => setSidebarOpen(true)}
            className="lg:hidden text-gray-600 hover:text-gray-900"
          >
            <Menu className="h-6 w-6" />
          </button>

          <div className="flex items-center gap-4 ml-auto">
            <span className="text-sm text-gray-600">
              AV Portal | av.gighealth.com
            </span>
          </div>
        </header>

        {/* Page content */}
        <main
          className={cn(
            "flex-1 bg-gray-50",
            captureConfig.isCapture ? "overflow-visible" : "overflow-y-auto"
          )}
        >
          <div className="border-b border-gray-200 bg-white px-6 py-3">
            <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
              <div className="flex items-center gap-3">
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => navigate(backTarget ?? "/dashboard")}
                >
                  <ChevronLeft className="mr-1 h-4 w-4" />
                  Back
                </Button>
                <Breadcrumb>
                  <BreadcrumbList>
                    {breadcrumbs.map((breadcrumb, index) => {
                      const isLast = index === breadcrumbs.length - 1;

                      return (
                        <BreadcrumbItem key={`${breadcrumb.label}-${index}`}>
                          {index > 0 && <BreadcrumbSeparator />}
                          {isLast || !breadcrumb.href ? (
                            <BreadcrumbPage>{breadcrumb.label}</BreadcrumbPage>
                          ) : (
                            <BreadcrumbLink asChild>
                              <Link to={breadcrumb.href}>{breadcrumb.label}</Link>
                            </BreadcrumbLink>
                          )}
                        </BreadcrumbItem>
                      );
                    })}
                  </BreadcrumbList>
                </Breadcrumb>
              </div>
            </div>
          </div>
          <Outlet />
        </main>
      </div>
    </div>
  );
}
