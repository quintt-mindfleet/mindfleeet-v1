import ConsoleLayout from "@/components/console/ConsoleLayout";
import DataTable from "@/components/console/DataTable";

const paymentsData = [
  { id: "PAY-001", invoice: "INV-001", amount: "₹12,400", method: "Bank Transfer", date: "2026-03-12" },
  { id: "PAY-002", invoice: "INV-003", amount: "₹18,900", method: "UPI", date: "2026-03-11" },
  { id: "PAY-003", invoice: "INV-006", amount: "₹5,600", method: "Cash", date: "2026-03-10" },
  { id: "PAY-004", invoice: "INV-001", amount: "₹6,200", method: "Bank Transfer", date: "2026-03-09" },
  { id: "PAY-005", invoice: "INV-005", amount: "₹4,800", method: "UPI", date: "2026-03-08" },
];

const Payments = () => {
  return (
    <ConsoleLayout>
      <div className="space-y-6">
        <div>
          <h1 className="text-xl font-bold text-foreground mb-1">Payments</h1>
          <p className="text-xs text-muted-foreground">Payment ledger</p>
        </div>

        <DataTable
          columns={[
            { key: "id", header: "Payment ID" },
            { key: "invoice", header: "Invoice" },
            { key: "amount", header: "Amount" },
            { key: "method", header: "Method" },
            { key: "date", header: "Date" },
          ]}
          data={paymentsData}
        />
      </div>
    </ConsoleLayout>
  );
};

export default Payments;
