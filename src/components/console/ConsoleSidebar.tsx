import { useLocation, Link } from "react-router-dom";
import { cn } from "@/lib/utils";
import {
  LayoutDashboard,
  Route,
  Activity,
  Store,
  Package,
  Users,
  FileText,
  CreditCard,
  BookOpen,
  AlertTriangle,
  Settings,
} from "lucide-react";

const NAV_ITEMS = [
  { label: "Command Center", path: "/console", icon: LayoutDashboard },
  { label: "Dispatch Planner", path: "/console/dispatch-planner", icon: Route },
  { label: "Dispatch Monitor", path: "/console/dispatch-monitor", icon: Activity },
  { label: "Shops", path: "/console/shops", icon: Store },
  { label: "Inventory", path: "/console/inventory", icon: Package },
  { label: "Staff", path: "/console/staff", icon: Users },
  { label: "Invoices", path: "/console/invoices", icon: FileText },
  { label: "Payments", path: "/console/payments", icon: CreditCard },
  { label: "Operational Journal", path: "/console/journal", icon: BookOpen },
  { label: "Signals", path: "/console/signals", icon: AlertTriangle },
  { label: "Settings", path: "/console/settings", icon: Settings },
];

interface ConsoleSidebarProps {
  collapsed: boolean;
  onToggle: () => void;
}

const ConsoleSidebar = ({ collapsed }: ConsoleSidebarProps) => {
  const location = useLocation();

  return (
    <aside
      className={cn(
        "h-screen sticky top-0 border-r border-border bg-card flex flex-col shrink-0 transition-all duration-300",
        collapsed ? "w-14" : "w-56"
      )}
    >
      {/* Logo */}
      <div className="h-12 flex items-center gap-2.5 px-3 border-b border-border shrink-0">
        <div className="shrink-0 flex items-center justify-center ml-0.5">
          <img src="/favicon.ico" alt="Logo" className="w-6 h-6 object-contain" />
        </div>
        {!collapsed && (
          <span className="text-sm font-semibold tracking-wide-futuristic text-foreground">
            MindFleet
          </span>
        )}
      </div>

      {/* Nav */}
      <nav className="flex-1 py-2 overflow-y-auto">
        {NAV_ITEMS.map((item) => {
          const active = location.pathname === item.path;
          return (
            <Link
              key={item.path}
              to={item.path}
              className={cn(
                "flex items-center gap-2.5 px-3 py-2 mx-1.5 my-0.5 rounded-md text-[13px] transition-colors",
                active
                  ? "bg-muted/50 text-foreground font-medium"
                  : "text-muted-foreground hover:text-foreground hover:bg-muted/20"
              )}
              title={collapsed ? item.label : undefined}
            >
              <item.icon className="w-4 h-4 shrink-0" />
              {!collapsed && <span className="truncate">{item.label}</span>}
            </Link>
          );
        })}
      </nav>

      {/* Footer */}
      {!collapsed && (
        <div className="p-3 border-t border-border">
          <div className="flex items-center gap-2">
            <div className="w-2 h-2 rounded-full bg-accent" />
            <span className="text-[10px] tracking-wider-futuristic uppercase text-muted-foreground">
              Systems Online
            </span>
          </div>
        </div>
      )}
    </aside>
  );
};

export default ConsoleSidebar;
