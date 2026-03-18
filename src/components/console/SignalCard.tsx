import { cn } from "@/lib/utils";
import { AlertTriangle, ChevronRight } from "lucide-react";

type Severity = "critical" | "warning" | "info";

interface SignalCardProps {
  title: string;
  description: string;
  severity: Severity;
  time?: string;
  onAction?: () => void;
  className?: string;
}

const severityStyles: Record<Severity, { border: string; icon: string; bg: string }> = {
  critical: { border: "border-destructive/30", icon: "text-destructive", bg: "bg-destructive/5" },
  warning: { border: "border-yellow-500/30", icon: "text-yellow-400", bg: "bg-yellow-500/5" },
  info: { border: "border-aurora-purple/30", icon: "text-aurora-purple", bg: "bg-aurora-purple/5" },
};

const SignalCard = ({ title, description, severity, time, onAction, className }: SignalCardProps) => {
  const s = severityStyles[severity];
  return (
    <div className={cn("p-4 rounded-lg border", s.border, s.bg, className)}>
      <div className="flex items-start gap-3">
        <AlertTriangle className={cn("w-4 h-4 mt-0.5 shrink-0", s.icon)} />
        <div className="flex-1 min-w-0">
          <div className="flex items-center justify-between gap-2 mb-1">
            <span className="text-sm font-medium text-foreground">{title}</span>
            {time && <span className="text-[11px] text-muted-foreground shrink-0">{time}</span>}
          </div>
          <h3 className="text-xs tracking-wider-futuristic uppercase text-aurora-purple">{description}</h3>
          {onAction && (
            <button
              onClick={onAction}
              className="inline-flex items-center gap-1 mt-2 text-[11px] text-aurora-purple hover:text-aurora-purple/80 transition-colors"
            >
              View Details <ChevronRight className="w-3 h-3" />
            </button>
          )}
        </div>
      </div>
    </div>
  );
};

export default SignalCard;
