import ConsoleLayout from "@/components/console/ConsoleLayout";
import DataTable from "@/components/console/DataTable";
import StatusBadge from "@/components/console/StatusBadge";

const staffCapacity = [
  { name: "Ahmed G.", vehicle: "Van-01", capacity: 45, assigned: 42 },
  { name: "Ravi K.", vehicle: "Van-02", capacity: 45, assigned: 44 },
  { name: "James T.", vehicle: "Truck-01", capacity: 40, assigned: 38 },
  { name: "Sara M.", vehicle: "Van-03", capacity: 45, assigned: 44 },
];

const stops = [
  { shop: "MegaMart Central", location: "Zone A", staff: "Ahmed G.", sequence: 1, priority: "High" },
  { shop: "QuickStop #12", location: "Zone A", staff: "Ahmed G.", sequence: 2, priority: "Normal" },
  { shop: "FreshDaily Hub", location: "Zone B", staff: "Ravi K.", sequence: 1, priority: "High" },
  { shop: "Corner Express", location: "Zone B", staff: "Ravi K.", sequence: 2, priority: "Normal" },
  { shop: "SuperValue #8", location: "Zone C", staff: "James T.", sequence: 1, priority: "Normal" },
  { shop: "GreenGrocer Plus", location: "Zone C", staff: "James T.", sequence: 2, priority: "Low" },
  { shop: "CityMart West", location: "Zone A", staff: "Sara M.", sequence: 1, priority: "High" },
  { shop: "PrimeShop #3", location: "Zone D", staff: "Sara M.", sequence: 2, priority: "Normal" },
];

const DispatchPlanner = () => {
  return (
    <ConsoleLayout>
      <div className="space-y-6">
        <div>
          <h1 className="text-xl font-bold text-foreground mb-1">Dispatch Planner</h1>
          <p className="text-xs text-muted-foreground">Assign stops, optimize routes, and manage staff allocation</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
          {/* Staff capacity */}
          <div className="lg:col-span-3">
            <h2 className="text-[11px] uppercase tracking-wider-futuristic text-muted-foreground mb-2">Staff Capacity</h2>
            <div className="space-y-2">
              {staffCapacity.map((s) => (
                <div key={s.name} className="p-3 border border-border rounded-lg bg-card">
                  <div className="text-sm font-medium text-foreground">{s.name}</div>
                  <div className="text-[11px] text-muted-foreground mt-0.5">{s.vehicle}</div>
                  <div className="mt-2 h-1.5 rounded-full bg-muted/30 overflow-hidden">
                    <div
                      className="h-full rounded-full bg-aurora-purple/60"
                      style={{ width: `${(s.assigned / s.capacity) * 100}%` }}
                    />
                  </div>
                  <div className="text-[10px] text-muted-foreground mt-1">{s.assigned}/{s.capacity} stops</div>
                </div>
              ))}
            </div>
          </div>

          {/* Stop assignments */}
          <div className="lg:col-span-5">
            <h2 className="text-[11px] uppercase tracking-wider-futuristic text-muted-foreground mb-2">Stop Assignments</h2>
            <DataTable
              columns={[
                { key: "shop", header: "Shop" },
                { key: "location", header: "Location" },
                { key: "staff", header: "Staff" },
                { key: "sequence", header: "Seq" },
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
              ]}
              data={stops}
            />
          </div>

          {/* Route map placeholder */}
          <div className="lg:col-span-4">
            <h2 className="text-[11px] uppercase tracking-wider-futuristic text-muted-foreground mb-2">Route Map</h2>
            <div className="border border-border rounded-lg bg-card h-96 flex items-center justify-center overflow-hidden relative">
              <svg viewBox="0 0 400 350" className="w-full h-full opacity-40 p-4">
                {/* Grid */}
                {Array.from({ length: 10 }).map((_, i) => (
                  <line key={`h${i}`} x1="0" y1={i * 35} x2="400" y2={i * 35} stroke="hsl(var(--border))" strokeWidth="0.5" />
                ))}
                {Array.from({ length: 12 }).map((_, i) => (
                  <line key={`v${i}`} x1={i * 35} y1="0" x2={i * 35} y2="350" stroke="hsl(var(--border))" strokeWidth="0.5" />
                ))}
                {/* Routes */}
                <polyline points="60,280 120,200 180,180 250,120 300,90" fill="none" stroke="hsl(var(--aurora-purple))" strokeWidth="1.5" opacity="0.6" />
                <polyline points="80,260 140,220 200,250 260,200 320,160" fill="none" stroke="hsl(var(--aurora-magenta))" strokeWidth="1.5" opacity="0.5" strokeDasharray="4,4" />
                {/* Stops */}
                {[[60,280],[120,200],[180,180],[250,120],[300,90],[80,260],[140,220],[200,250],[260,200],[320,160]].map(([x,y], i) => (
                  <circle key={i} cx={x} cy={y} r="4" fill="hsl(var(--aurora-magenta))" opacity="0.8" />
                ))}
                {/* Warehouse */}
                <rect x="50" y="270" width="20" height="20" rx="3" fill="hsl(var(--aurora-purple))" opacity="0.3" />
              </svg>
              <div className="absolute bottom-3 left-3 text-[10px] text-muted-foreground/50 tracking-wider-futuristic uppercase">Route Visualization</div>
            </div>
          </div>
        </div>
      </div>
    </ConsoleLayout>
  );
};

export default DispatchPlanner;
