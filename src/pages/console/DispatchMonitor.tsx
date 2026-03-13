import { useState } from "react";
import ConsoleLayout from "@/components/console/ConsoleLayout";
import KPIStrip from "@/components/console/KPIStrip";
import DataTable from "@/components/console/DataTable";
import StatusBadge from "@/components/console/StatusBadge";
import DrawerPanel from "@/components/console/DrawerPanel";

const stopsData = [
  { stop: 1, shop: "MegaMart Central", staff: "Ahmed G.", status: "Completed", eta: "08:32" },
  { stop: 2, shop: "QuickStop #12", staff: "Ahmed G.", status: "Completed", eta: "08:55" },
  { stop: 3, shop: "FreshDaily Hub", staff: "Ravi K.", status: "In Progress", eta: "09:10" },
  { stop: 4, shop: "Corner Express", staff: "Ravi K.", status: "Pending", eta: "09:40" },
  { stop: 5, shop: "SuperValue #8", staff: "James T.", status: "Pending", eta: "09:15" },
  { stop: 6, shop: "GreenGrocer Plus", staff: "James T.", status: "Failed", eta: "—" },
  { stop: 7, shop: "CityMart West", staff: "Sara M.", status: "In Progress", eta: "09:05" },
  { stop: 8, shop: "PrimeShop #3", staff: "Sara M.", status: "Pending", eta: "09:35" },
];

const statusVariant = (s: string) => {
  if (s === "Completed") return "success" as const;
  if (s === "In Progress") return "info" as const;
  if (s === "Failed") return "danger" as const;
  return "neutral" as const;
};

const DispatchMonitor = () => {
  const [selected, setSelected] = useState<typeof stopsData[0] | null>(null);

  return (
    <ConsoleLayout>
      <div className="space-y-6">
        <div>
          <h1 className="text-xl font-bold text-foreground mb-1">Dispatch Monitor</h1>
          <p className="text-xs text-muted-foreground">Real-time execution tracking</p>
        </div>

        <KPIStrip
          items={[
            { label: "Completed", value: 2, variant: "success" },
            { label: "In Progress", value: 2, variant: "default" },
            { label: "Pending", value: 3, variant: "warning" },
            { label: "Failed", value: 1, variant: "danger" },
          ]}
        />

        <DataTable
          columns={[
            { key: "stop", header: "Stop" },
            { key: "shop", header: "Shop" },
            { key: "staff", header: "Staff" },
            {
              key: "status",
              header: "Status",
              render: (row) => <StatusBadge label={row.status} variant={statusVariant(row.status)} />,
            },
            { key: "eta", header: "ETA" },
          ]}
          data={stopsData}
          onRowClick={(row) => setSelected(row)}
        />

        <DrawerPanel open={!!selected} onClose={() => setSelected(null)} title="Stop Details">
          {selected && (
            <div className="space-y-4">
              <div>
                <div className="text-[11px] text-muted-foreground uppercase tracking-wider-futuristic">Shop</div>
                <div className="text-sm text-foreground mt-0.5">{selected.shop}</div>
              </div>
              <div>
                <div className="text-[11px] text-muted-foreground uppercase tracking-wider-futuristic">Staff</div>
                <div className="text-sm text-foreground mt-0.5">{selected.staff}</div>
              </div>
              <div>
                <div className="text-[11px] text-muted-foreground uppercase tracking-wider-futuristic">Status</div>
                <div className="mt-1"><StatusBadge label={selected.status} variant={statusVariant(selected.status)} /></div>
              </div>
              <div>
                <div className="text-[11px] text-muted-foreground uppercase tracking-wider-futuristic">ETA</div>
                <div className="text-sm text-foreground mt-0.5">{selected.eta}</div>
              </div>
              <div>
                <div className="text-[11px] text-muted-foreground uppercase tracking-wider-futuristic">Stop Sequence</div>
                <div className="text-sm text-foreground mt-0.5">#{selected.stop}</div>
              </div>
            </div>
          )}
        </DrawerPanel>
      </div>
    </ConsoleLayout>
  );
};

export default DispatchMonitor;
