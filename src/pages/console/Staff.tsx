import ConsoleLayout from "@/components/console/ConsoleLayout";
import DataTable from "@/components/console/DataTable";
import StatusBadge from "@/components/console/StatusBadge";

const staffData = [
  { name: "Ahmed G.", vehicle: "Van-01", capacity: 45, status: "Active" },
  { name: "Ravi K.", vehicle: "Van-02", capacity: 45, status: "Active" },
  { name: "James T.", vehicle: "Truck-01", capacity: 40, status: "On Leave" },
  { name: "Sara M.", vehicle: "Van-03", capacity: 45, status: "Active" },
  { name: "Li W.", vehicle: "Van-04", capacity: 42, status: "Active" },
  { name: "Omar F.", vehicle: "—", capacity: 0, status: "Unassigned" },
];

const Staff = () => {
  return (
    <ConsoleLayout>
      <div className="space-y-6">
        <div>
          <h1 className="text-xl font-bold text-foreground mb-1">Staff</h1>
          <p className="text-xs text-muted-foreground">Delivery staff and vehicle management</p>
        </div>

        <DataTable
          columns={[
            { key: "name", header: "Staff Name" },
            { key: "vehicle", header: "Vehicle Assigned" },
            { key: "capacity", header: "Capacity" },
            {
              key: "status",
              header: "Status",
              render: (row) => (
                <StatusBadge
                  label={row.status}
                  variant={row.status === "Active" ? "success" : row.status === "On Leave" ? "warning" : "neutral"}
                />
              ),
            },
            {
              key: "actions",
              header: "",
              render: () => (
                <div className="flex gap-2">
                  <button className="text-[11px] text-aurora-purple hover:underline">Edit</button>
                  <button className="text-[11px] text-muted-foreground hover:text-foreground">Performance</button>
                </div>
              ),
            },
          ]}
          data={staffData}
        />
      </div>
    </ConsoleLayout>
  );
};

export default Staff;
