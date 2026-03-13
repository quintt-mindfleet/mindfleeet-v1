import ConsoleLayout from "@/components/console/ConsoleLayout";
import MFInput from "@/components/MFInput";

const SettingsPage = () => {
  return (
    <ConsoleLayout>
      <div className="space-y-8 max-w-2xl">
        <div>
          <h1 className="text-xl font-bold text-foreground mb-1">Settings</h1>
          <p className="text-xs text-muted-foreground">System configuration</p>
        </div>

        <Section title="Business Profile">
          <div className="space-y-4">
            <MFInput label="Business Name" placeholder="Acme Distribution Co." />
            <MFInput label="Industry" placeholder="FMCG" />
            <MFInput label="Primary Location" placeholder="Mumbai, MH" />
          </div>
        </Section>

        <Section title="Network Settings">
          <div className="space-y-4">
            <MFInput label="Default Delivery Cadence" placeholder="Daily" />
            <MFInput label="Max Stops Per Staff" type="number" placeholder="45" />
            <MFInput label="Cluster Radius (km)" type="number" placeholder="5" />
          </div>
        </Section>

        <Section title="User Roles">
          <div className="space-y-3">
            {[
              { name: "Admin User", role: "Administrator" },
              { name: "Ahmed G.", role: "Driver" },
              { name: "Ravi K.", role: "Driver" },
            ].map((u) => (
              <div key={u.name} className="flex items-center justify-between p-3 border border-border rounded-lg bg-card">
                <span className="text-sm text-foreground">{u.name}</span>
                <span className="text-xs text-muted-foreground">{u.role}</span>
              </div>
            ))}
          </div>
        </Section>

        <Section title="System Preferences">
          <div className="space-y-4">
            <MFInput label="Timezone" placeholder="Asia/Kolkata" />
            <MFInput label="Currency" placeholder="INR" />
            <MFInput label="Distance Unit" placeholder="Kilometers" />
          </div>
        </Section>
      </div>
    </ConsoleLayout>
  );
};

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div>
      <h2 className="text-[11px] uppercase tracking-wider-futuristic text-muted-foreground mb-3 pb-2 border-b border-border">
        {title}
      </h2>
      {children}
    </div>
  );
}

export default SettingsPage;
