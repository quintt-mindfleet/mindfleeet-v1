import { useState, ReactNode } from "react";
import AuroraBackground from "@/components/AuroraBackground";
import StepIndicator from "@/components/StepIndicator";
import GlassPanel from "@/components/GlassPanel";
import MFButton from "@/components/MFButton";
import MFInput from "@/components/MFInput";
import SystemPanel, { SystemMetric } from "@/components/SystemPanel";

const STEP_LABELS = [
  "Welcome",
  "Business",
  "Network",
  "Inventory",
  "Delivery",
  "Simulate",
  "Activate",
];

interface OnboardingWizardProps {
  onComplete: () => void;
}

const OnboardingWizard = ({ onComplete }: OnboardingWizardProps) => {
  const [step, setStep] = useState(0);
  const [businessData, setBusinessData] = useState({
    name: "",
    industry: "",
    location: "",
    shops: "",
    staff: "",
    vehicles: "",
  });

  const next = () => setStep((s) => Math.min(s + 1, 6));
  const prev = () => setStep((s) => Math.max(s - 1, 0));

  const steps: ReactNode[] = [
    <WelcomeStep key="welcome" onNext={next} />,
    <BusinessStep key="business" data={businessData} setData={setBusinessData} onNext={next} onBack={prev} />,
    <NetworkStep key="network" onNext={next} onBack={prev} />,
    <InventoryStep key="inventory" onNext={next} onBack={prev} />,
    <DeliveryStep key="delivery" onNext={next} onBack={prev} />,
    <SimulationStep key="simulate" onNext={next} onBack={prev} />,
    <ActivationStep key="activate" onComplete={onComplete} onBack={prev} />,
  ];

  return (
    <div className="relative min-h-screen flex flex-col overflow-hidden">
      <AuroraBackground />

      {/* Header */}
      <div className="relative z-10 pt-8 px-8">
        <div className="flex items-center gap-3 mb-6">
          <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-aurora-blue to-aurora-teal flex items-center justify-center">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="text-background">
              <path d="M12 2L2 7l10 5 10-5-10-5z" />
              <path d="M2 17l10 5 10-5" />
              <path d="M2 12l10 5 10-5" />
            </svg>
          </div>
          <span className="text-sm font-semibold tracking-wide-futuristic text-foreground/80">MindFleet</span>
        </div>
        <StepIndicator currentStep={step} totalSteps={7} labels={STEP_LABELS} />
      </div>

      {/* Content */}
      <div className="relative z-10 flex-1 flex items-center justify-center px-8 py-8">
        <div
          key={step}
          className="w-full max-w-5xl"
          style={{ animation: "fade-up 0.5s ease-out" }}
        >
          {steps[step]}
        </div>
      </div>
    </div>
  );
};

export default OnboardingWizard;

/* ============ STEP COMPONENTS ============ */

function WelcomeStep({ onNext }: { onNext: () => void }) {
  return (
    <div className="flex flex-col items-center text-center max-w-xl mx-auto">
      <div className="w-20 h-20 rounded-2xl bg-gradient-to-br from-aurora-blue/20 to-aurora-purple/20 border border-glass-border flex items-center justify-center mb-8">
        <svg width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="text-aurora-blue">
          <path d="M12 2L2 7l10 5 10-5-10-5z" />
          <path d="M2 17l10 5 10-5" />
          <path d="M2 12l10 5 10-5" />
        </svg>
      </div>
      <h1 className="text-3xl font-bold mb-3 text-foreground">Welcome to MindFleet</h1>
      <p className="text-muted-foreground mb-2">Let's configure your distribution operating system.</p>
      <GlassPanel variant="subtle" className="p-6 mt-6 mb-8 max-w-md">
        <p className="text-sm text-muted-foreground leading-relaxed">
          MindFleet will analyze your distribution network and activate operational intelligence.
          This setup takes approximately 5 minutes.
        </p>
      </GlassPanel>
      <MFButton onClick={onNext} glow>Start Setup</MFButton>
    </div>
  );
}

function BusinessStep({
  data,
  setData,
  onNext,
  onBack,
}: {
  data: typeof import("./OnboardingWizard").default extends never ? never : any;
  setData: (d: any) => void;
  onNext: () => void;
  onBack: () => void;
}) {
  const update = (key: string, value: string) => setData({ ...data, [key]: value });
  const shops = parseInt(data.shops) || 0;
  const staff = parseInt(data.staff) || 0;
  const vehicles = parseInt(data.vehicles) || 0;

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
      <div>
        <h2 className="text-2xl font-bold mb-1 text-foreground">Tell us about your distribution business.</h2>
        <p className="text-sm text-muted-foreground mb-8">This helps MindFleet configure optimal operations.</p>
        <div className="space-y-4">
          <MFInput label="Business Name" placeholder="Acme Distribution Co." value={data.name} onChange={(e) => update("name", e.target.value)} />
          <MFInput label="Industry Type" placeholder="FMCG, Pharmaceuticals, etc." value={data.industry} onChange={(e) => update("industry", e.target.value)} />
          <MFInput label="Warehouse Location" placeholder="City, State" value={data.location} onChange={(e) => update("location", e.target.value)} />
          <div className="grid grid-cols-3 gap-3">
            <MFInput label="Shops" type="number" placeholder="200" value={data.shops} onChange={(e) => update("shops", e.target.value)} />
            <MFInput label="Staff" type="number" placeholder="4" value={data.staff} onChange={(e) => update("staff", e.target.value)} />
            <MFInput label="Vehicles" type="number" placeholder="2" value={data.vehicles} onChange={(e) => update("vehicles", e.target.value)} />
          </div>
        </div>
        <div className="flex gap-3 mt-8">
          <MFButton variant="secondary" onClick={onBack}>Back</MFButton>
          <MFButton onClick={onNext}>Continue</MFButton>
        </div>
      </div>

      <SystemPanel title="System Intelligence — Network Overview">
        <div className="space-y-1">
          <SystemMetric label="Shops" value={shops || "—"} />
          <SystemMetric label="Delivery Staff" value={staff || "—"} />
          <SystemMetric label="Vehicles" value={vehicles || "—"} />
          <SystemMetric
            label="Estimated Daily Capacity"
            value={staff > 0 ? `≈ ${staff * 45} stops` : "—"}
            highlight
          />
        </div>
        {shops > 0 && (
          <div className="mt-4 p-3 rounded-lg bg-accent/5 border border-accent/20">
            <p className="text-xs text-accent">
              ✓ Network profile detected. MindFleet can optimize for {shops} shop coverage.
            </p>
          </div>
        )}
      </SystemPanel>
    </div>
  );
}

function NetworkStep({ onNext, onBack }: { onNext: () => void; onBack: () => void }) {
  const [method, setMethod] = useState<string | null>(null);

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
      <div>
        <h2 className="text-2xl font-bold mb-1 text-foreground">Import Your Shop Network</h2>
        <p className="text-sm text-muted-foreground mb-8">Connect your retail network to MindFleet.</p>

        <div className="space-y-3">
          {[
            { id: "upload", label: "Upload Spreadsheet", desc: "CSV, XLSX supported" },
            { id: "paste", label: "Paste Sheet Data", desc: "Copy from Google Sheets" },
            { id: "manual", label: "Manual Entry", desc: "Add shops one by one" },
          ].map((opt) => (
            <button
              key={opt.id}
              onClick={() => setMethod(opt.id)}
              className={`w-full text-left p-4 rounded-lg border transition-all duration-300 ${
                method === opt.id
                  ? "border-aurora-blue/50 bg-aurora-blue/5"
                  : "border-glass-border bg-surface/30 hover:border-glass-border/80"
              }`}
            >
              <div className="text-sm font-medium text-foreground">{opt.label}</div>
              <div className="text-xs text-muted-foreground mt-1">{opt.desc}</div>
            </button>
          ))}
        </div>
        <div className="flex gap-3 mt-8">
          <MFButton variant="secondary" onClick={onBack}>Back</MFButton>
          <MFButton onClick={onNext}>Continue</MFButton>
        </div>
      </div>

      <SystemPanel title="Network Visualization">
        <div className="relative h-64 rounded-lg bg-background/30 border border-glass-border/30 overflow-hidden flex items-center justify-center">
          <NetworkVisualization />
        </div>
        <div className="mt-4 space-y-1">
          <SystemMetric label="Total Shops" value="—" />
          <SystemMetric label="Clusters Detected" value="—" />
          <SystemMetric label="Avg Cluster Size" value="—" />
        </div>
      </SystemPanel>
    </div>
  );
}

function NetworkVisualization() {
  const nodes = Array.from({ length: 15 }, (_, i) => ({
    cx: 20 + Math.random() * 260,
    cy: 20 + Math.random() * 200,
    r: 3 + Math.random() * 4,
  }));

  return (
    <svg viewBox="0 0 300 240" className="w-full h-full opacity-60">
      {nodes.map((n, i) =>
        nodes.slice(i + 1).map((n2, j) => {
          const dist = Math.sqrt((n.cx - n2.cx) ** 2 + (n.cy - n2.cy) ** 2);
          return dist < 100 ? (
            <line
              key={`${i}-${j}`}
              x1={n.cx} y1={n.cy} x2={n2.cx} y2={n2.cy}
              stroke="hsl(var(--aurora-teal))"
              strokeWidth="0.5"
              opacity="0.3"
            />
          ) : null;
        })
      )}
      {nodes.map((n, i) => (
        <circle key={i} cx={n.cx} cy={n.cy} r={n.r}
          fill="hsl(var(--aurora-blue))" opacity="0.6"
        >
          <animate attributeName="opacity" values="0.3;0.7;0.3" dur={`${2 + Math.random() * 2}s`} repeatCount="indefinite" />
        </circle>
      ))}
    </svg>
  );
}

function InventoryStep({ onNext, onBack }: { onNext: () => void; onBack: () => void }) {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
      <div>
        <h2 className="text-2xl font-bold mb-1 text-foreground">Configure Product Inventory</h2>
        <p className="text-sm text-muted-foreground mb-8">Set up your product catalog for intelligent allocation.</p>
        <div className="space-y-4">
          <MFInput label="Product Name" placeholder="e.g. Premium Cola 500ml" />
          <MFInput label="Category" placeholder="e.g. Beverages" />
          <MFInput label="Unit Size" placeholder="e.g. Case of 24" />
          <div className="flex gap-6 mt-2">
            <ToggleOption label="Batch Tracking" />
            <ToggleOption label="Expiry Tracking" />
          </div>
        </div>
        <div className="flex gap-3 mt-8">
          <MFButton variant="secondary" onClick={onBack}>Back</MFButton>
          <MFButton onClick={onNext}>Continue</MFButton>
        </div>
      </div>

      <SystemPanel title="Inventory Intelligence">
        <div className="space-y-1">
          <SystemMetric label="SKU Count" value="1" />
          <SystemMetric label="FIFO Allocation" value="Enabled" highlight />
          <SystemMetric label="Expiry Protection" value="Active" highlight />
        </div>
        <div className="mt-6 h-32 flex items-end gap-1 px-2">
          {Array.from({ length: 20 }).map((_, i) => (
            <div
              key={i}
              className="flex-1 rounded-t bg-gradient-to-t from-aurora-teal/40 to-aurora-blue/20"
              style={{ height: `${20 + Math.random() * 80}%`, animation: `fade-up 0.5s ease-out ${i * 0.05}s both` }}
            />
          ))}
        </div>
        <p className="text-[10px] text-muted-foreground/50 text-center mt-2 tracking-wide-futuristic uppercase">Stock Flow Analysis</p>
      </SystemPanel>
    </div>
  );
}

function ToggleOption({ label }: { label: string }) {
  const [on, setOn] = useState(true);
  return (
    <button
      onClick={() => setOn(!on)}
      className={`flex items-center gap-2 text-sm transition-colors ${on ? "text-accent" : "text-muted-foreground"}`}
    >
      <div className={`w-8 h-4 rounded-full transition-all duration-300 flex items-center ${on ? "bg-accent/30 justify-end" : "bg-muted/30 justify-start"}`}>
        <div className={`w-3 h-3 rounded-full mx-0.5 transition-colors ${on ? "bg-accent" : "bg-muted-foreground"}`} />
      </div>
      {label}
    </button>
  );
}

function DeliveryStep({ onNext, onBack }: { onNext: () => void; onBack: () => void }) {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
      <div>
        <h2 className="text-2xl font-bold mb-1 text-foreground">Configure Delivery Resources</h2>
        <p className="text-sm text-muted-foreground mb-8">Define your delivery fleet and staff capacity.</p>

        <GlassPanel variant="subtle" className="p-4 mb-4">
          <h3 className="text-xs tracking-wider-futuristic uppercase text-aurora-blue mb-3">Staff</h3>
          <div className="space-y-3">
            <MFInput label="Staff Name" placeholder="e.g. John Driver" />
            <MFInput label="Daily Stop Capacity" type="number" placeholder="45" />
          </div>
        </GlassPanel>

        <GlassPanel variant="subtle" className="p-4">
          <h3 className="text-xs tracking-wider-futuristic uppercase text-aurora-blue mb-3">Vehicle</h3>
          <div className="space-y-3">
            <MFInput label="Vehicle Type" placeholder="e.g. Van, Truck" />
            <MFInput label="Vehicle Assignment" placeholder="Assign to staff" />
          </div>
        </GlassPanel>

        <div className="flex gap-3 mt-8">
          <MFButton variant="secondary" onClick={onBack}>Back</MFButton>
          <MFButton onClick={onNext}>Continue</MFButton>
        </div>
      </div>

      <SystemPanel title="Delivery Capacity Analysis">
        <div className="space-y-1">
          <SystemMetric label="Staff Count" value="1" />
          <SystemMetric label="Vehicle Count" value="1" />
          <SystemMetric label="Estimated Daily Capacity" value="≈ 45 stops" highlight />
        </div>
        <div className="mt-6 relative h-40 rounded-lg bg-background/20 border border-glass-border/20 overflow-hidden">
          <RoutesVisualization />
        </div>
      </SystemPanel>
    </div>
  );
}

function RoutesVisualization() {
  return (
    <svg viewBox="0 0 300 160" className="w-full h-full opacity-50">
      <path d="M30,130 Q80,40 150,80 T270,50" fill="none" stroke="hsl(var(--aurora-blue))" strokeWidth="1.5" opacity="0.6">
        <animate attributeName="stroke-dashoffset" from="300" to="0" dur="3s" repeatCount="indefinite" />
      </path>
      <path d="M20,100 Q100,20 180,60 T280,30" fill="none" stroke="hsl(var(--aurora-teal))" strokeWidth="1.5" opacity="0.4" strokeDasharray="4,4">
        <animate attributeName="stroke-dashoffset" from="200" to="0" dur="4s" repeatCount="indefinite" />
      </path>
      {[{ x: 30, y: 130 }, { x: 80, y: 70 }, { x: 150, y: 80 }, { x: 220, y: 60 }, { x: 270, y: 50 }].map((p, i) => (
        <circle key={i} cx={p.x} cy={p.y} r="4" fill="hsl(var(--aurora-accent))" opacity="0.7">
          <animate attributeName="r" values="3;5;3" dur="2s" repeatCount="indefinite" begin={`${i * 0.3}s`} />
        </circle>
      ))}
    </svg>
  );
}

function SimulationStep({ onNext, onBack }: { onNext: () => void; onBack: () => void }) {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
      <div>
        <h2 className="text-2xl font-bold mb-1 text-foreground">Simulate Your First Dispatch</h2>
        <p className="text-sm text-muted-foreground mb-8">MindFleet has generated an operational plan.</p>

        <GlassPanel variant="strong" className="p-6">
          <div className="grid grid-cols-2 gap-4 mb-6">
            {[
              { label: "Stops", value: "168" },
              { label: "Staff Assigned", value: "4" },
              { label: "Est. Distance", value: "112 km" },
              { label: "Confidence", value: "92%" },
            ].map((m) => (
              <div key={m.label} className="text-center p-3 rounded-lg bg-background/30">
                <div className="text-2xl font-bold text-accent">{m.value}</div>
                <div className="text-xs text-muted-foreground mt-1 tracking-wide-futuristic uppercase">{m.label}</div>
              </div>
            ))}
          </div>
        </GlassPanel>

        <div className="flex gap-3 mt-8">
          <MFButton variant="secondary" onClick={onBack}>Back</MFButton>
          <MFButton onClick={onNext} glow>Accept Plan</MFButton>
        </div>
      </div>

      <SystemPanel title="Why This Plan">
        <div className="space-y-3">
          {[
            { icon: "📍", text: "Distance priority applied — minimized total route length" },
            { icon: "📦", text: "Vehicle capacity balanced — even load distribution" },
            { icon: "🔄", text: "Shop cadence respected — visit frequency maintained" },
            { icon: "📋", text: "Inventory FIFO allocation applied — oldest stock dispatched first" },
          ].map((r, i) => (
            <div
              key={i}
              className="flex items-start gap-3 p-3 rounded-lg bg-background/20 border border-glass-border/20"
              style={{ animation: `fade-up 0.5s ease-out ${i * 0.1}s both` }}
            >
              <span className="text-lg">{r.icon}</span>
              <p className="text-sm text-muted-foreground leading-relaxed">{r.text}</p>
            </div>
          ))}
        </div>
        <div className="mt-4 p-3 rounded-lg bg-accent/5 border border-accent/20">
          <div className="flex items-center gap-2">
            <div className="w-2 h-2 rounded-full bg-accent animate-pulse" />
            <span className="text-xs text-accent tracking-wide-futuristic">Plan confidence: HIGH</span>
          </div>
        </div>
      </SystemPanel>
    </div>
  );
}

function ActivationStep({ onComplete, onBack }: { onComplete: () => void; onBack: () => void }) {
  const readiness = [
    { label: "Network Data Quality", value: 96 },
    { label: "Dispatch Capacity", value: 88 },
    { label: "Inventory Coverage", value: 92 },
  ];

  return (
    <div className="flex flex-col items-center text-center max-w-2xl mx-auto">
      <div className="w-20 h-20 rounded-2xl bg-gradient-to-br from-accent/20 to-aurora-blue/20 border border-accent/30 flex items-center justify-center mb-8 glow-accent">
        <svg width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="text-accent">
          <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" />
          <polyline points="22 4 12 14.01 9 11.01" />
        </svg>
      </div>

      <h1 className="text-3xl font-bold mb-3 text-foreground">Your distribution network is ready.</h1>
      <p className="text-muted-foreground mb-8">All systems operational. MindFleet is ready to orchestrate.</p>

      <GlassPanel variant="strong" className="p-6 w-full max-w-md mb-8">
        <h3 className="text-xs tracking-wider-futuristic uppercase text-aurora-blue mb-4">Operational Readiness</h3>
        <div className="space-y-4">
          {readiness.map((r) => (
            <div key={r.label}>
              <div className="flex justify-between text-sm mb-1.5">
                <span className="text-muted-foreground">{r.label}</span>
                <span className="text-accent font-semibold">{r.value}%</span>
              </div>
              <div className="h-1.5 rounded-full bg-muted/30 overflow-hidden">
                <div
                  className="h-full rounded-full bg-gradient-to-r from-aurora-blue to-accent transition-all duration-1000"
                  style={{ width: `${r.value}%`, animation: `fade-up 0.8s ease-out` }}
                />
              </div>
            </div>
          ))}
        </div>
      </GlassPanel>

      <div className="flex gap-3">
        <MFButton variant="secondary" onClick={onBack}>Back</MFButton>
        <MFButton onClick={onComplete} glow className="px-10">
          Enter Command Console
        </MFButton>
      </div>
    </div>
  );
}
