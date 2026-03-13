import { ReactNode, useState } from "react";
import ConsoleSidebar from "./ConsoleSidebar";
import { Menu } from "lucide-react";

interface ConsoleLayoutProps {
  children: ReactNode;
}

const ConsoleLayout = ({ children }: ConsoleLayoutProps) => {
  const [collapsed, setCollapsed] = useState(false);

  return (
    <div className="min-h-screen flex w-full bg-background">
      <ConsoleSidebar collapsed={collapsed} onToggle={() => setCollapsed(!collapsed)} />
      <main className="flex-1 flex flex-col min-h-screen overflow-hidden">
        <header className="h-12 flex items-center border-b border-border px-4 shrink-0">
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
