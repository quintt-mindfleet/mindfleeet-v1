import { useState } from "react";
import ConsoleLayout from "@/components/console/ConsoleLayout";
import { ChevronDown, ChevronRight } from "lucide-react";
import { cn } from "@/lib/utils";

const journalData = [
  { time: "08:14", event: "DispatchApproved", actor: "AG", version: "v1", details: "168-stop plan approved for execution. Confidence 92%." },
  { time: "08:10", event: "PlanGenerated", actor: "System", version: "v1", details: "Automated dispatch plan generated. 4 staff, 112 km total distance." },
  { time: "08:02", event: "InventoryAlert", actor: "System", version: "—", details: "JUICE-330 stock below threshold. 12 units remaining." },
  { time: "07:55", event: "StaffCheckedIn", actor: "RK", version: "—", details: "Ravi K. checked in. Vehicle Van-02 assigned." },
  { time: "07:50", event: "StaffCheckedIn", actor: "AG", version: "—", details: "Ahmed G. checked in. Vehicle Van-01 assigned." },
  { time: "07:45", event: "SystemBoot", actor: "System", version: "v3.2", details: "MindFleet operational system initialized. All modules nominal." },
  { time: "07:30", event: "SignalResolved", actor: "Admin", version: "—", details: "Overnight collection overdue signal resolved. 2 payments confirmed." },
];

const OperationalJournal = () => {
  const [expanded, setExpanded] = useState<number | null>(null);

  return (
    <ConsoleLayout>
      <div className="space-y-6 max-w-3xl">
        <div>
          <h1 className="text-xl font-bold text-foreground mb-1">Operational Journal</h1>
          <p className="text-xs text-muted-foreground">System event timeline</p>
        </div>

        <div className="space-y-1">
          {journalData.map((entry, i) => (
            <div key={i} className="border border-border rounded-lg bg-card overflow-hidden">
              <button
                onClick={() => setExpanded(expanded === i ? null : i)}
                className="w-full flex items-center gap-3 px-4 py-3 text-left hover:bg-muted/10 transition-colors"
              >
                {expanded === i ? (
                  <ChevronDown className="w-3.5 h-3.5 text-muted-foreground shrink-0" />
                ) : (
                  <ChevronRight className="w-3.5 h-3.5 text-muted-foreground shrink-0" />
                )}
                <span className="text-xs text-muted-foreground font-mono w-10 shrink-0">{entry.time}</span>
                <span className="text-sm text-foreground font-medium flex-1">{entry.event}</span>
                <span className="text-xs text-muted-foreground">{entry.actor}</span>
                <span className="text-[10px] text-muted-foreground/60 font-mono">{entry.version}</span>
              </button>
              <div
                className={cn(
                  "overflow-hidden transition-all duration-200",
                  expanded === i ? "max-h-40" : "max-h-0"
                )}
              >
                <div className="px-4 pb-3 pl-12 text-xs text-muted-foreground leading-relaxed border-t border-border/50 pt-3">
                  {entry.details}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </ConsoleLayout>
  );
};

export default OperationalJournal;
