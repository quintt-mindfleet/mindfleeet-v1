import ConsoleLayout from "@/components/console/ConsoleLayout";
import DataTable from "@/components/console/DataTable";
import StatusBadge from "@/components/console/StatusBadge";

const inventoryData = [
  { sku: "COLA-500", category: "Beverages", stock: 245, batch: "B-2401", expiry: "Low" },
  { sku: "WATER-1L", category: "Beverages", stock: 520, batch: "B-2402", expiry: "None" },
  { sku: "CHIPS-200", category: "Snacks", stock: 82, batch: "B-2398", expiry: "Medium" },
  { sku: "JUICE-330", category: "Beverages", stock: 12, batch: "B-2400", expiry: "High" },
  { sku: "BISCUIT-100", category: "Snacks", stock: 340, batch: "B-2395", expiry: "Low" },
  { sku: "SOAP-BAR", category: "Personal Care", stock: 890, batch: "B-2410", expiry: "None" },
  { sku: "RICE-5KG", category: "Staples", stock: 45, batch: "B-2388", expiry: "Low" },
  { sku: "OIL-1L", category: "Staples", stock: 178, batch: "B-2405", expiry: "None" },
];

const expiryVariant = (e: string) => {
  if (e === "High") return "danger" as const;
  if (e === "Medium") return "warning" as const;
  if (e === "Low") return "info" as const;
  return "success" as const;
};

const stockVariant = (s: number) => {
  if (s <= 20) return "danger" as const;
  if (s <= 100) return "warning" as const;
  return "success" as const;
};

const Inventory = () => {
  return (
    <ConsoleLayout>
      <div className="space-y-6">
        <div>
          <h1 className="text-xl font-bold text-foreground mb-1">Inventory</h1>
          <p className="text-xs text-muted-foreground">Inventory ledger and stock intelligence</p>
        </div>

        <DataTable
          columns={[
            { key: "sku", header: "SKU" },
            { key: "category", header: "Category" },
            {
              key: "stock",
              header: "Stock Level",
              render: (row) => (
                <div className="flex items-center gap-2">
                  <span>{row.stock}</span>
                  <StatusBadge
                    label={row.stock <= 20 ? "Critical" : row.stock <= 100 ? "Low" : "OK"}
                    variant={stockVariant(row.stock)}
                  />
                </div>
              ),
            },
            { key: "batch", header: "Batch" },
            {
              key: "expiry",
              header: "Expiry Risk",
              render: (row) => <StatusBadge label={row.expiry} variant={expiryVariant(row.expiry)} />,
            },
          ]}
          data={inventoryData}
        />
      </div>
    </ConsoleLayout>
  );
};

export default Inventory;
