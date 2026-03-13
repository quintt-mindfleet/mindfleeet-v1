import { useState } from "react";
import ConsoleLayout from "@/components/console/ConsoleLayout";
import DataTable from "@/components/console/DataTable";
import StatusBadge from "@/components/console/StatusBadge";
import { Search, Filter, Plus } from "lucide-react";

const shopsData = [
  { name: "MegaMart Central", area: "Zone A", cadence: "Daily", priority: "High", lastDelivery: "2026-03-12" },
  { name: "QuickStop #12", area: "Zone A", cadence: "Alternate", priority: "Normal", lastDelivery: "2026-03-11" },
  { name: "FreshDaily Hub", area: "Zone B", cadence: "Daily", priority: "High", lastDelivery: "2026-03-12" },
  { name: "Corner Express", area: "Zone B", cadence: "Weekly", priority: "Low", lastDelivery: "2026-03-08" },
  { name: "SuperValue #8", area: "Zone C", cadence: "Daily", priority: "Normal", lastDelivery: "2026-03-12" },
  { name: "GreenGrocer Plus", area: "Zone C", cadence: "Alternate", priority: "Normal", lastDelivery: "2026-03-10" },
  { name: "CityMart West", area: "Zone A", cadence: "Daily", priority: "High", lastDelivery: "2026-03-12" },
  { name: "PrimeShop #3", area: "Zone D", cadence: "Weekly", priority: "Low", lastDelivery: "2026-03-06" },
];

const Shops = () => {
  const [search, setSearch] = useState("");
  const filtered = shopsData.filter((s) =>
    s.name.toLowerCase().includes(search.toLowerCase()) ||
    s.area.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <ConsoleLayout>
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-xl font-bold text-foreground mb-1">Shops</h1>
            <p className="text-xs text-muted-foreground">Shop network registry</p>
          </div>
          <button className="flex items-center gap-1.5 px-3 py-1.5 rounded-md bg-accent/10 text-accent text-xs font-medium border border-accent/20 hover:bg-accent/20 transition-colors">
            <Plus className="w-3.5 h-3.5" /> Add Shop
          </button>
        </div>

        <div className="flex items-center gap-2">
          <div className="flex items-center gap-2 flex-1 px-3 py-1.5 border border-border rounded-md bg-card">
            <Search className="w-3.5 h-3.5 text-muted-foreground" />
            <input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search shops..."
              className="bg-transparent text-sm text-foreground placeholder:text-muted-foreground/50 focus:outline-none flex-1"
            />
          </div>
          <button className="flex items-center gap-1.5 px-3 py-1.5 rounded-md border border-border text-muted-foreground text-xs hover:bg-muted/20 transition-colors">
            <Filter className="w-3.5 h-3.5" /> Filters
          </button>
        </div>

        <DataTable
          columns={[
            { key: "name", header: "Shop Name" },
            { key: "area", header: "Area" },
            { key: "cadence", header: "Cadence" },
            {
              key: "priority",
              header: "Priority",
              render: (row) => (
                <StatusBadge
                  label={row.priority}
                  variant={row.priority === "High" ? "danger" : row.priority === "Normal" ? "neutral" : "info"}
                />
              ),
            },
            { key: "lastDelivery", header: "Last Delivery" },
          ]}
          data={filtered}
        />
      </div>
    </ConsoleLayout>
  );
};

export default Shops;
