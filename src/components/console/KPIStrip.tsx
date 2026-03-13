import { cn } from "@/lib/utils";

interface KPI {
  label: string;
  value: string | number;
  change?: string;
  variant?: "default" | "success" | "warning" | "danger";
}

interface KPIStripProps {
  items: KPI[];
  className?: string;
}

const KPIStrip = ({ items, className }: KPIStripProps) => (
  <div className={cn("grid gap-3", className)} style={{ gridTemplateColumns: `repeat(${Math.min(items.length, 6)}, 1fr)` }}>
    {items.map((kpi) => (
      <div key={kpi.label} className="p-4 rounded-lg border border-border bg-card">
        <div className="text-[11px] uppercase tracking-wider-futuristic text-muted-foreground mb-1.5">
          {kpi.label}
        </div>
        <div className={cn(
          "text-xl font-bold",
          kpi.variant === "success" && "text-accent",
          kpi.variant === "warning" && "text-yellow-400",
          kpi.variant === "danger" && "text-destructive",
          (!kpi.variant || kpi.variant === "default") && "text-foreground"
        )}>
          {kpi.value}
        </div>
        {kpi.change && (
          <div className="text-[11px] text-muted-foreground mt-1">{kpi.change}</div>
        )}
      </div>
    ))}
  </div>
);

export default KPIStrip;
