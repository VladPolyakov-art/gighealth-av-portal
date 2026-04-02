import { Link, useLocation } from "react-router";
import { settingsNavItems } from "../../data/settings";
import { cn } from "../ui/utils";

export function SettingsNav() {
  const location = useLocation();

  return (
    <div className="flex flex-wrap gap-2">
      {settingsNavItems.map((item) => {
        const isActive = location.pathname === item.href;

        return (
          <Link
            key={item.href}
            to={item.href}
            className={cn(
              "rounded-full border px-4 py-2 text-sm font-medium transition-colors",
              isActive
                ? "border-blue-600 bg-blue-600 text-white"
                : "border-slate-200 bg-white text-slate-600 hover:border-slate-300 hover:text-slate-900"
            )}
          >
            {item.title}
          </Link>
        );
      })}
    </div>
  );
}
