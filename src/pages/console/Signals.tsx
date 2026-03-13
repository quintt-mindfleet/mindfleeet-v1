import ConsoleLayout from "@/components/console/ConsoleLayout";
import SignalCard from "@/components/console/SignalCard";

const signals = [
  { title: "Inventory Risk — JUICE-330", description: "Stock at 12 units. Below 15% reorder threshold. FIFO allocation may fail for tomorrow's dispatch.", severity: "critical" as const, time: "08:02" },
  { title: "Delivery Delay — Route B", description: "Ravi K. running 22 minutes behind schedule. 3 remaining stops may shift to evening window.", severity: "warning" as const, time: "08:10" },
  { title: "Collection Overdue — Area C", description: "3 invoices totaling ₹8,900 past due date. Shops: Corner Express, PrimeShop #3, GreenGrocer Plus.", severity: "warning" as const, time: "08:14" },
  { title: "Vehicle Maintenance — Van-04", description: "Scheduled service due in 2 days. Current mileage 48,200 km. Last service at 45,000 km.", severity: "info" as const, time: "07:30" },
  { title: "Staff Capacity — Unassigned", description: "Omar F. has no vehicle assignment. Available capacity not utilized.", severity: "info" as const, time: "07:45" },
];

const Signals = () => {
  return (
    <ConsoleLayout>
      <div className="space-y-6 max-w-2xl">
        <div>
          <h1 className="text-xl font-bold text-foreground mb-1">Signals</h1>
          <p className="text-xs text-muted-foreground">Operational alerts ranked by severity</p>
        </div>

        <div className="space-y-3">
          {signals.map((s, i) => (
            <SignalCard key={i} {...s} onAction={() => {}} />
          ))}
        </div>
      </div>
    </ConsoleLayout>
  );
};

export default Signals;
