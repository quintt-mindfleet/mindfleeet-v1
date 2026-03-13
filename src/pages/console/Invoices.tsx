import ConsoleLayout from "@/components/console/ConsoleLayout";
import DataTable from "@/components/console/DataTable";
import StatusBadge from "@/components/console/StatusBadge";

const invoicesData = [
  { id: "INV-001", shop: "MegaMart Central", amount: "₹12,400", status: "Paid", date: "2026-03-12" },
  { id: "INV-002", shop: "QuickStop #12", amount: "₹6,200", status: "Pending", date: "2026-03-12" },
  { id: "INV-003", shop: "FreshDaily Hub", amount: "₹18,900", status: "Paid", date: "2026-03-11" },
  { id: "INV-004", shop: "Corner Express", amount: "₹3,100", status: "Overdue", date: "2026-03-05" },
  { id: "INV-005", shop: "SuperValue #8", amount: "₹9,750", status: "Pending", date: "2026-03-12" },
  { id: "INV-006", shop: "GreenGrocer Plus", amount: "₹5,600", status: "Paid", date: "2026-03-10" },
  { id: "INV-007", shop: "CityMart West", amount: "₹22,100", status: "Overdue", date: "2026-03-02" },
  { id: "INV-008", shop: "PrimeShop #3", amount: "₹4,800", status: "Pending", date: "2026-03-13" },
];

const Invoices = () => {
  return (
    <ConsoleLayout>
      <div className="space-y-6">
        <div>
          <h1 className="text-xl font-bold text-foreground mb-1">Invoices</h1>
          <p className="text-xs text-muted-foreground">Invoice management and tracking</p>
        </div>

        <DataTable
          columns={[
            { key: "id", header: "Invoice ID" },
            { key: "shop", header: "Shop" },
            { key: "amount", header: "Amount" },
            {
              key: "status",
              header: "Status",
              render: (row) => (
                <StatusBadge
                  label={row.status}
                  variant={row.status === "Paid" ? "success" : row.status === "Pending" ? "warning" : "danger"}
                />
              ),
            },
            { key: "date", header: "Date" },
          ]}
          data={invoicesData}
        />
      </div>
    </ConsoleLayout>
  );
};

export default Invoices;
