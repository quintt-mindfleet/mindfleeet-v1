import { ReactNode, useState } from "react";
import ConsoleSidebar from "./ConsoleSidebar";
import AuroraBackground from "../AuroraBackground";
import { Menu } from "lucide-react";

interface ConsoleLayoutProps {
  children: ReactNode;
}

const ConsoleLayout = ({ children }: ConsoleLayoutProps) => {
  const [collapsed, setCollapsed] = useState(false);

  return (
    <div className="min-h-screen flex w-full bg-white relative overflow-hidden">
      <ConsoleSidebar collapsed={collapsed} onToggle={() => setCollapsed(!collapsed)} />
      <main className="flex-1 flex flex-col min-h-screen overflow-hidden relative z-10">
        <header className="h-12 flex items-center border-b border-slate-100 px-4 shrink-0 bg-white shadow-sm">
          <button
            onClick={() => setCollapsed(!collapsed)}
            className="p-1.5 rounded-md hover:bg-muted/30 text-muted-foreground hover:text-foreground transition-colors"
          >
            <Menu className="w-4 h-4" />
          </button>
        </header>
        <div className="flex-1 overflow-auto p-6">
          {children}
        </div>
      </main>
    </div>
  );
};

export default ConsoleLayout;
