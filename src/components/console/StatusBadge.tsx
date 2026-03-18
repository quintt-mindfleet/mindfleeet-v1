import { cn } from "@/lib/utils";

type BadgeVariant = "success" | "warning" | "danger" | "info" | "neutral";

interface StatusBadgeProps {
  label: string;
  variant?: BadgeVariant;
  className?: string;
}

const variantStyles: Record<BadgeVariant, string> = {
  success: "bg-accent/10 text-accent border-accent/20",
  warning: "bg-yellow-500/10 text-yellow-400 border-yellow-500/20",
  danger: "bg-destructive/10 text-destructive border-destructive/20",
  info: "bg-aurora-purple/10 text-aurora-purple border-aurora-purple/20",
  neutral: "bg-muted/30 text-muted-foreground border-border",
};

const StatusBadge = ({ label, variant = "neutral", className }: StatusBadgeProps) => (
  <span
    className={cn(
      "inline-flex items-center px-2 py-0.5 rounded text-[11px] font-medium border tracking-wide",
      variantStyles[variant],
      className
    )}
  >
    {label}
  </span>
);

export default StatusBadge;
