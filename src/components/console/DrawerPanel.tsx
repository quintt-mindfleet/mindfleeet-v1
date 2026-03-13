import { ReactNode } from "react";
import { X } from "lucide-react";
import { cn } from "@/lib/utils";

interface DrawerPanelProps {
  open: boolean;
  onClose: () => void;
  title?: string;
  children: ReactNode;
  className?: string;
}

const DrawerPanel = ({ open, onClose, title, children, className }: DrawerPanelProps) => {
  if (!open) return null;

  return (
    <>
      <div className="fixed inset-0 bg-background/40 z-40" onClick={onClose} />
      <div
        className={cn(
          "fixed right-0 top-0 h-full w-96 bg-card border-l border-border z-50 flex flex-col shadow-xl",
          className
        )}
        style={{ animation: "slide-in-right 0.2s ease-out" }}
      >
        <div className="h-12 flex items-center justify-between px-4 border-b border-border shrink-0">
          {title && <span className="text-sm font-medium text-foreground">{title}</span>}
          <button
            onClick={onClose}
            className="p-1 rounded-md hover:bg-muted/30 text-muted-foreground hover:text-foreground transition-colors ml-auto"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
        <div className="flex-1 overflow-y-auto p-4">
          {children}
        </div>
      </div>
    </>
  );
};

export default DrawerPanel;
