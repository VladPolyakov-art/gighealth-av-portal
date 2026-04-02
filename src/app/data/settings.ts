export const settingsNavItems = [
  { title: "Overview", href: "/settings" },
  { title: "Vendor Profile", href: "/settings/profile" },
  { title: "Coverage Settings", href: "/settings/coverage" },
  { title: "Rate Cards", href: "/settings/rates" },
  { title: "Notification Preferences", href: "/settings/notifications" },
] as const;

export const settingsOverviewCards = [
  {
    title: "Coverage States",
    value: "5",
    supporting: "Illinois, Wisconsin, Indiana, Michigan, Ohio",
  },
  {
    title: "Active Rate Cards",
    value: "12",
    supporting: "Across travel, per diem, and local programs",
  },
  {
    title: "Notification Rules",
    value: "17",
    supporting: "Email, in-app, and SMS routing configured",
  },
  {
    title: "Tax Document Status",
    value: "Current",
    supporting: "Latest W-9 uploaded Jan 15, 2024",
  },
] as const;
