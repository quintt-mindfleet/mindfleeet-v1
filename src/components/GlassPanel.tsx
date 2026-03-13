import { ReactNode } from "react";
import { cn } from "@/lib/utils";

interface GlassPanelProps {
  children: ReactNode;
  className?: string;
  variant?: "default" | "strong" | "subtle";
}

const GlassPanel = ({ children, className, variant = "default" }: GlassPanelProps) => {
  const variants = {
    default: "bg-surface/60 backdrop-blur-xl border border-glass-border",
    strong: "bg-surface/80 backdrop-blur-2xl border border-glass-border",
    subtle: "bg-surface/30 backdrop-blur-lg border border-glass-border/50",
  };

  return (
    <div className={cn("rounded-xl", variants[variant], className)}>
      {children}
    </div>
  );
};

export default GlassPanel;
