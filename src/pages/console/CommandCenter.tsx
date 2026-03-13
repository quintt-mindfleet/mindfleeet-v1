import { useState } from "react";
import ConsoleLayout from "@/components/console/ConsoleLayout";
import CommandInput from "@/components/console/CommandInput";
import KPIStrip from "@/components/console/KPIStrip";
import DataTable from "@/components/console/DataTable";
import SignalCard from "@/components/console/SignalCard";
import StatusBadge from "@/components/console/StatusBadge";

const CommandCenter = () => {
  const [commands] = useState([
    { time: "08:14", command: "Plan today's dispatch", result: "Plan generated — 168 stops", status: "Approved" },
    { time: "08:02", command: "Check inventory levels", result: "3 SKUs below threshold", status: "Flagged" },
    { time: "07:45", command: "Review overnight signals", result: "2 alerts resolved", status: "Complete" },
  ]);

  return (
    <ConsoleLayout>
      <div className="space-y-6 max-w-[1200px]">
        <div>
          <h1 className="text-xl font-bold text-foreground mb-1">Command Center</h1>
          <p className="text-xs text-muted-foreground">Operational overview and decision surface</p>
        </div>

        <CommandInput placeholder="Plan today's dispatch..." />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
          {/* Left — Signals */}
          <div className="lg:col-span-3 space-y-3">
            <h2 className="text-[11px] uppercase tracking-wider-futuristic text-muted-foreground mb-2">Operational Signals</h2>
            <SignalCard severity="critical" title="Inventory Risk" description="Cola 500ml stock below 15% threshold." time="07:52" onAction={() => {}} />
            <SignalCard severity="warning" title="Delivery Delay" description="Route B running 22 min behind schedule." time="08:10" onAction={() => {}} />
            <SignalCard severity="info" title="Collection Due" description="3 invoices pending collection in Area C." time="08:14" onAction={() => {}} />
          </div>

          {/* Center — System Plan */}
          <div className="lg:col-span-5">
            <h2 className="text-[11px] uppercase tracking-wider-futuristic text-muted-foreground mb-2">System Plan</h2>
            <div className="border border-border rounded-lg bg-card p-5">
              <KPIStrip
                items={[
                  { label: "Stops", value: 168 },
                  { label: "Staff", value: 4 },
                  { label: "Distance", value: "112 km" },
                  { label: "Confidence", value: "92%" , variant: "success" },
                ]}
              />
              <div className="mt-5 border-t border-border pt-4">
                <h3 className="text-xs font-medium text-muted-foreground mb-3 uppercase tracking-wider-futuristic">Why This Plan</h3>
                <ul className="space-y-2">
                  {["Distance priority applied", "Vehicle capacity balanced", "Shop cadence respected"].map((r) => (
                    <li key={r} className="flex items-center gap-2 text-xs text-foreground/80">
                      <div className="w-1 h-1 rounded-full bg-accent" />
                      {r}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>

          {/* Right — Decision */}
          <div className="lg:col-span-4">
            <h2 className="text-[11px] uppercase tracking-wider-futuristic text-muted-foreground mb-2">Decision Panel</h2>
            <div className="border border-border rounded-lg bg-card p-5 space-y-3">
              <p className="text-sm text-foreground/80">
                System has generated today's dispatch plan with 92% confidence. Approve to begin execution.
              </p>
              <div className="flex gap-2">
                <button className="flex-1 py-2 rounded-md bg-accent/10 text-accent text-xs font-medium border border-accent/20 hover:bg-accent/20 transition-colors">
                  Approve Plan
                </button>
                <button className="flex-1 py-2 rounded-md bg-muted/20 text-foreground text-xs font-medium border border-border hover:bg-muted/30 transition-colors">
                  Modify
                </button>
                <button className="py-2 px-3 rounded-md text-muted-foreground text-xs hover:bg-muted/20 transition-colors">
                  Cancel
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Command History */}
        <div>
          <h2 className="text-[11px] uppercase tracking-wider-futuristic text-muted-foreground mb-2">Command History</h2>
          <DataTable
            columns={[
              { key: "time", header: "Time" },
              { key: "command", header: "Command" },
              { key: "result", header: "Result" },
              {
                key: "status",
                header: "Status",
                render: (row) => (
                  <StatusBadge
                    label={row.status}
                    variant={row.status === "Approved" ? "success" : row.status === "Flagged" ? "warning" : "info"}
                  />
                ),
              },
            ]}
            data={commands}
          />
        </div>
      </div>
    </ConsoleLayout>
  );
};

export default CommandCenter;
