import { ReactNode } from "react";
import { cn } from "@/lib/utils";

interface SystemPanelProps {
  title: string;
  children: ReactNode;
  className?: string;
}

const SystemPanel = ({ title, children, className }: SystemPanelProps) => {
  return (
    <div
      className={cn(
        "rounded-xl border border-glass-border bg-surface/40 backdrop-blur-lg p-5",
        className
      )}
    >
      <div className="flex items-center gap-2 mb-4">
        <div className="w-2 h-2 rounded-full bg-accent animate-pulse" />
        <h3 className="text-xs tracking-wider-futuristic uppercase text-aurora-blue">
          {title}
        </h3>
      </div>
      {children}
    </div>
  );
};

export default SystemPanel;

export const SystemMetric = ({
  label,
  value,
  highlight = false,
}: {
  label: string;
  value: string | number;
  highlight?: boolean;
}) => (
  <div className="flex justify-between items-center py-2 border-b border-glass-border/30 last:border-0">
    <span className="text-sm text-muted-foreground">{label}</span>
    <span
      className={cn(
        "text-sm font-semibold",
        highlight ? "text-accent" : "text-foreground"
      )}
    >
      {value}
    </span>
  </div>
);
