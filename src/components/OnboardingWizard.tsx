import { useState, ReactNode } from "react";
import { cn } from "@/lib/utils";
import { 
  Building2, MapPin, Users, Truck, Activity, Signal, Cpu, 
  Upload, ClipboardList, Check, ArrowRight, Sparkles 
} from "lucide-react";
import AuroraBackground from "@/components/AuroraBackground";
import StepIndicator from "@/components/StepIndicator";
import GlassPanel from "@/components/GlassPanel";
import MFButton from "@/components/MFButton";
import MFInput from "@/components/MFInput";
import SystemPanel, { SystemMetric } from "@/components/SystemPanel";

const STEP_LABELS = [
  "Profile",
  "Network",
  "Inventory",
  "Resources",
  "Simulate",
  "Activate",
];

interface OnboardingWizardProps {
  onComplete: () => void;
  onBackToEntry: () => void;
}

const OnboardingWizard = ({ onComplete, onBackToEntry }: OnboardingWizardProps) => {
  const [step, setStep] = useState(0);
  const [businessData, setBusinessData] = useState({
    name: "",
    location: "",
    staffCount: "",
    fleetSize: "",
  });

  const next = () => setStep((s) => Math.min(s + 1, 5));
  const prev = () => {
    if (step === 0) {
      onBackToEntry();
    } else {
      setStep((s) => s - 1);
    }
  };

  const steps: ReactNode[] = [
    <ProfileStep key="profile" data={businessData} setData={setBusinessData} onNext={next} onBack={prev} />,
    <NetworkStep key="network" onNext={next} onBack={prev} />,
    <InventoryStep key="inventory" onNext={next} onBack={prev} />,
    <ResourcesStep key="resources" onNext={next} onBack={prev} />,
    <SimulationStep key="simulate" onNext={next} onBack={prev} />,
    <ActivationStep key="activate" onComplete={onComplete} onBack={prev} />,
  ];

  return (
    <div className="fixed inset-0 w-screen h-screen flex flex-col overflow-hidden bg-background selection:bg-[#8B5CF6]/10 selection:text-[#8B5CF6] overscroll-none touch-none">
      <div className="absolute inset-0 opacity-[0.015] pointer-events-none" style={{ backgroundImage: 'radial-gradient(#8B5CF6 1px, transparent 1px)', backgroundSize: '32px 32px' }} />
      <AuroraBackground />

      {/* Header Area: Fixed at the top */}
      <div className="relative z-10 shrink-0 pt-10 pb-2 px-8 flex justify-center pointer-events-none">
        <StepIndicator currentStep={step} totalSteps={6} labels={STEP_LABELS} />
      </div>

      {/* Main Content Area: Perfectly Centered and Locked */}
      <div className="relative z-10 flex-1 flex items-center justify-center p-6">
        <div
          key={step}
          className="w-full max-w-[820px] bg-white rounded-[40px] shadow-[0_40px_120px_rgba(0,0,0,0.06),0_10px_40px_rgba(0,0,0,0.02)] border border-slate-50 overflow-hidden flex flex-col pointer-events-auto"
          style={{ animation: "fade-up 0.8s cubic-bezier(0.16, 1, 0.3, 1)" }}
        >
          {/* Static Content: No scrolling allowed */}
          <div className="w-full flex-1">
            {steps[step]}
          </div>
        </div>
      </div>
    </div>
  );
};

export default OnboardingWizard;

/* ============ STEP COMPONENTS ============ */


function ProfileStep({
  data,
  setData,
  onNext,
  onBack,
}: {
  data: any;
  setData: (d: any) => void;
  onNext: () => void;
  onBack: () => void;
}) {
  const update = (key: string, value: string) => setData({ ...data, [key]: value });

  return (
    <div className="flex flex-col md:flex-row gap-6 pt-5 px-8 pb-8 md:pt-5 md:px-10 md:pb-10">
      {/* Left Column: Form */}
      <div className="flex-1 space-y-4">
        <div>
          <h2 className="text-[26px] font-bold text-slate-900 tracking-tight leading-none mb-1">
            Operational Profile
          </h2>
          <p className="text-slate-500 text-sm font-medium">
            Define your parameters for calibration.
          </p>
        </div>

        <div className="space-y-3.5 max-w-md">
          <MFInput 
            label="Business Name" 
            placeholder="Acme Logistics" 
            icon={<Building2 className="w-3.5 h-3.5" />}
            value={data.name} 
            onChange={(e) => update("name", e.target.value)} 
          />
          <MFInput 
            label="Base Location" 
            placeholder="San Francisco, CA" 
            icon={<MapPin className="w-3.5 h-3.5" />}
            value={data.location} 
            onChange={(e) => update("location", e.target.value)} 
          />
          <MFInput 
            label="Staff Count" 
            placeholder="24" 
            icon={<Users className="w-3.5 h-3.5" />}
            value={data.staffCount} 
            onChange={(e) => update("staffCount", e.target.value)} 
          />
          <MFInput 
            label="Fleet Size" 
            placeholder="8" 
            icon={<Truck className="w-3.5 h-3.5" />}
            value={data.fleetSize} 
            onChange={(e) => update("fleetSize", e.target.value)} 
          />
        </div>

        <div className="flex gap-4 pt-1">
          <button 
            onClick={onBack}
            className="h-12 px-8 rounded-xl bg-white border border-slate-100 text-slate-400 font-bold text-sm hover:bg-slate-50 transition-all"
          >
            Back
          </button>
          <button 
            onClick={onNext}
            className="h-12 px-8 rounded-xl bg-[#8B5CF6] text-white font-bold text-sm shadow-[0_10px_25px_rgba(139,92,246,0.2)] hover:bg-[#7C3AED] transition-all"
          >
            Continue
          </button>
        </div>
      </div>

      {/* Right Column: Live Capacity Panel */}
      <div className="w-full md:w-[260px] shrink-0">
        <div className="bg-slate-50/50 rounded-[28px] border border-slate-100 p-5 shadow-[0_20px_40px_rgba(0,0,0,0.01)]">
          <div className="flex items-center gap-2 mb-4">
            <Activity className="w-3.5 h-3.5 text-[#8B5CF6]" />
            <h3 className="text-[#8B5CF6] text-[9px] font-bold tracking-widest uppercase">
              LIVE CAPACITY
            </h3>
          </div>

          <div className="space-y-2.5">
            {[
              { label: "STAFF NODES", icon: <Users className="w-3.5 h-3.5" />, value: data.staffCount || "—" },
              { label: "FLEET UNITS", icon: <Truck className="w-3.5 h-3.5" />, value: data.fleetSize || "—" },
              { label: "SIGNAL", icon: <Signal className="w-3.5 h-3.5" />, value: "Strong", highlight: true },
              { label: "PREDICTED LOAD", icon: <Cpu className="w-3.5 h-3.5" />, value: "—" },
            ].map((metric) => (
              <div key={metric.label} className="flex items-center justify-between p-3 bg-white rounded-xl border border-slate-100 shadow-sm">
                <div className="flex items-center gap-2">
                  <div className="text-slate-400 scale-90">{metric.icon}</div>
                  <span className="text-[9px] font-bold text-slate-400 tracking-wider">
                    {metric.label}
                  </span>
                </div>
                <div className="flex items-center gap-1.5">
                  <span className={cn(
                    "text-xs font-bold",
                    metric.highlight ? "text-[#1a1a1a]" : "text-slate-900"
                  )}>
                    {metric.value}
                  </span>
                  {metric.highlight && <div className="w-1.5 h-1.5 rounded-full bg-[#8B5CF6] animate-pulse" />}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}


function NetworkStep({ onNext, onBack }: { onNext: () => void; onBack: () => void }) {
  return (
    <div className="pt-5 px-8 pb-8 md:pt-5 md:px-10 md:pb-10 space-y-5">
      <div>
        <h2 className="text-[26px] font-bold text-slate-900 tracking-tight leading-none mb-1">Network Mapping</h2>
        <p className="text-slate-500 text-sm font-medium">Upload your data or paste coordinates for topology.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <button className="flex flex-col items-start p-6 rounded-[28px] bg-white border border-slate-100 shadow-sm hover:shadow-md transition-all group text-left">
          <div className="w-10 h-10 rounded-xl bg-[#8B5CF6]/5 flex items-center justify-center mb-4 group-hover:bg-[#8B5CF6]/10 transition-colors">
            <Upload className="w-5 h-5 text-[#8B5CF6]" />
          </div>
          <h3 className="font-bold text-slate-900 mb-0.5">Upload CSV</h3>
          <p className="text-xs text-slate-400 font-medium whitespace-nowrap">Import location data from file</p>
        </button>

        <button className="flex flex-col items-start p-6 rounded-[28px] bg-white border border-slate-100 shadow-sm hover:shadow-md transition-all group text-left">
          <div className="w-10 h-10 rounded-xl bg-[#8B5CF6]/5 flex items-center justify-center mb-4 group-hover:bg-[#8B5CF6]/10 transition-colors">
            <ClipboardList className="w-5 h-5 text-[#8B5CF6]" />
          </div>
          <h3 className="font-bold text-slate-900 mb-0.5">Paste Data</h3>
          <p className="text-xs text-slate-400 font-medium whitespace-nowrap">Coordinates or addresses</p>
        </button>
      </div>

      <div className="relative bg-slate-50/50 rounded-[28px] border border-slate-100 p-6 h-[240px] flex flex-col items-center justify-center">
        <div className="absolute inset-0 opacity-[0.03] pointer-events-none" style={{ backgroundImage: 'radial-gradient(#8B5CF6 1px, transparent 1px)', backgroundSize: '30px 30px' }} />
        <NetworkPreview />
        <div className="absolute bottom-6 flex items-center gap-2">
          <Activity className="w-3.5 h-3.5 text-[#8B5CF6]" />
          <span className="text-[9px] font-bold text-slate-400 tracking-widest uppercase">TOPOLOGICAL NETWORK PREVIEW</span>
        </div>
      </div>

      <div className="flex gap-4 pt-2">
        <button onClick={onBack} className="h-12 px-8 rounded-xl bg-white border border-slate-100 text-slate-400 font-bold text-sm hover:bg-slate-50 transition-all">Back</button>
        <button onClick={onNext} className="h-12 px-8 rounded-xl bg-[#8B5CF6] text-white font-bold text-sm shadow-[0_10px_25px_rgba(139,92,246,0.2)] hover:bg-[#7C3AED] transition-all">Continue</button>
      </div>
    </div>
  );
}

function NetworkPreview() {
  const points = [
    { x: 100, y: 80, size: 8 },
    { x: 260, y: 130, size: 12 },
    { x: 420, y: 100, size: 8 },
    { x: 160, y: 180, size: 7 },
    { x: 210, y: 200, size: 7 },
    { x: 370, y: 190, size: 8 },
  ];
  const center = points[1];

  return (
    <svg viewBox="80 60 360 170" className="w-full max-w-lg h-full overflow-visible translate-y-[-10px]">
      <defs>
        <filter id="glow" x="-20%" y="-20%" width="140%" height="140%">
          <feGaussianBlur stdDeviation="3" result="blur" />
          <feComposite in="SourceGraphic" in2="blur" operator="over" />
        </filter>
      </defs>
      {points.map((p, i) => i !== 1 && (
        <line key={i} x1={center.x} y1={center.y} x2={p.x} y2={p.y} stroke="#8B5CF6" strokeWidth="1" strokeDasharray="4,4" opacity="0.2" />
      ))}
      <path d={`M${points[0].x},${points[0].y} L${points[1].x},${points[1].y} L${points[2].x},${points[2].y}`} fill="none" stroke="#8B5CF6" strokeWidth="1.5" opacity="0.3" />
      {points.map((p, i) => (
        <g key={i}>
          <circle cx={p.x} cy={p.y} r={p.size + 4} fill="#8B5CF6" opacity="0.05" />
          <circle cx={p.x} cy={p.y} r={p.size} fill="white" stroke="#8B5CF6" strokeWidth="2.5" filter={i === 1 ? "url(#glow)" : ""} />
          <circle cx={p.x} cy={p.y} r={p.size / 2} fill="#8B5CF6" />
        </g>
      ))}
    </svg>
  );
}

function InventoryStep({ onNext, onBack }: { onNext: () => void; onBack: () => void }) {
  const [activeModules, setActiveModules] = useState<string[]>([]);
  
  const options = [
    { title: "Batch Tracking", desc: "Track inventory by production batch ID" },
    { title: "Expiry Logic", desc: "Automated FIFO with expiration monitoring" },
    { title: "Serial Number Tracking", desc: "Individual unit-level identification" },
    { title: "Auto Reorder", desc: "Threshold-based automatic procurement" },
  ];

  const toggleModule = (title: string) => {
    setActiveModules(prev => 
      prev.includes(title) ? prev.filter(t => t !== title) : [...prev, title]
    );
  };

  return (
    <div className="pt-5 px-8 pb-8 md:pt-5 md:px-10 md:pb-10 space-y-5">
      <div>
        <h2 className="text-[26px] font-bold text-slate-900 tracking-tight leading-none mb-1">Inventory Logic</h2>
        <p className="text-slate-500 text-sm font-medium">Enable intelligent tracking modules.</p>
      </div>

      <div className="space-y-3">
        {options.map((opt) => {
          const isActive = activeModules.includes(opt.title);
          return (
            <div key={opt.title} className="flex items-center justify-between p-5 rounded-[20px] bg-white border border-slate-100 shadow-sm">
              <div>
                <h3 className="font-bold text-slate-900 text-sm mb-0.5">{opt.title}</h3>
                <p className="text-[11px] text-slate-400 font-medium">{opt.desc}</p>
              </div>
              <div 
                onClick={() => toggleModule(opt.title)}
                className={cn(
                  "w-10 h-5 rounded-full p-0.5 cursor-pointer transition-colors duration-300",
                  isActive ? "bg-[#8B5CF6]" : "bg-slate-100"
                )}
              >
                <div className={cn(
                  "w-4 h-4 rounded-full bg-white shadow-sm transition-transform duration-300",
                  isActive ? "translate-x-5" : "translate-x-0"
                )} />
              </div>
            </div>
          );
        })}
      </div>

      <div className="p-4 rounded-xl bg-slate-50/50 border border-slate-100 flex items-center gap-3">
        <Cpu className="w-4 h-4 text-[#8B5CF6]" />
        <span className="text-[11px] font-bold text-slate-400">{activeModules.length} modules activated</span>
      </div>

      <div className="flex gap-4 pt-2">
        <button onClick={onBack} className="h-12 px-8 rounded-xl bg-white border border-slate-100 text-slate-400 font-bold text-sm hover:bg-slate-50 transition-all">Back</button>
        <button onClick={onNext} className="h-12 px-8 rounded-xl bg-[#8B5CF6] text-white font-bold text-sm shadow-[0_10px_25px_rgba(139,92,246,0.2)] hover:bg-[#7C3AED] transition-all">Continue</button>
      </div>
    </div>
  );
}

function ResourcesStep({ onNext, onBack }: { onNext: () => void; onBack: () => void }) {
  return (
    <div className="pt-5 px-8 pb-8 md:pt-5 md:px-10 md:pb-10 space-y-5">
      <div>
        <h2 className="text-[26px] font-bold text-slate-900 tracking-tight leading-none mb-1">Resource Distribution</h2>
        <p className="text-slate-500 text-sm font-medium">Define parameters for route optimization.</p>
      </div>

      <div className="max-w-[240px]">
        <MFInput label="Stops per Staff / Day" placeholder="12" icon={<Users className="w-4 h-4" />} />
      </div>

      <div className="relative bg-slate-50/50 rounded-[28px] border border-slate-100 p-6 h-[260px] flex flex-col items-center justify-center">
        <RoutePreview />
        <div className="absolute bottom-6 flex items-center gap-2">
          <Activity className="w-3.5 h-3.5 text-[#8B5CF6]" />
          <span className="text-[9px] font-bold text-slate-400 tracking-widest uppercase">PROJECTED ROUTE — 12 STOPS/DAY</span>
        </div>
      </div>

      <div className="flex gap-4 pt-2">
        <button onClick={onBack} className="h-12 px-8 rounded-xl bg-white border border-slate-100 text-slate-400 font-bold text-sm hover:bg-slate-50 transition-all">Back</button>
        <button onClick={onNext} className="h-12 px-8 rounded-xl bg-[#8B5CF6] text-white font-bold text-sm shadow-[0_10px_25px_rgba(139,92,246,0.2)] hover:bg-[#7C3AED] transition-all">Continue</button>
      </div>
    </div>
  );
}

function RoutePreview() {
  return (
    <svg viewBox="60 40 420 180" className="w-full max-w-lg h-full overflow-visible translate-y-[-5px]">
      <path d="M80,180 C120,180 140,80 200,80 C260,80 280,180 340,180 C400,180 420,80 460,80" fill="none" stroke="#8B5CF6" strokeWidth="2.5" strokeDasharray="5,5" opacity="0.4" />
      {[
        { x: 80, y: 180, label: "BASE" },
        { x: 135, y: 130, label: "S2" },
        { x: 200, y: 80, label: "S3" },
        { x: 265, y: 130, label: "S4" },
        { x: 340, y: 180, label: "S5" },
        { x: 405, y: 130, label: "S6" },
        { x: 460, y: 80, label: "END" },
      ].map((p, i) => (
        <g key={i}>
          <circle cx={p.x} cy={p.y} r="8" fill="white" stroke="#8B5CF6" strokeWidth="2.5" />
          <circle cx={p.x} cy={p.y} r="3" fill="#8B5CF6" />
          <text x={p.x} y={p.y + (p.label === "BASE" || p.label === "S5" ? 22 : -18)} textAnchor="middle" className="text-[10px] font-bold fill-[#8B5CF6] tracking-tighter">{p.label}</text>
        </g>
      ))}
    </svg>
  );
}

function SimulationStep({ onNext, onBack }: { onNext: () => void; onBack: () => void }) {
  const stats = [
    { label: "EXECUTION CONFIDENCE", value: "94.7%", icon: <Activity className="w-4 h-4" />, secondary: true },
    { label: "TOTAL STOPS", value: "2,847", icon: <MapPin className="w-4 h-4" /> },
    { label: "EST. DISTANCE", value: "1,240 km", icon: <Activity className="w-4 h-4" /> },
    { label: "EFFICIENCY SCORE", value: "A+", icon: <Activity className="w-4 h-4" />, secondary: true },
  ];

  return (
    <div className="pt-5 px-8 pb-8 md:pt-5 md:px-10 md:pb-10 space-y-5">
      <div>
        <h2 className="text-[26px] font-bold text-slate-900 tracking-tight leading-none mb-1">Simulation Complete</h2>
        <p className="text-slate-500 text-sm font-medium">System has calculated optimal parameters.</p>
      </div>

      <div className="grid grid-cols-2 gap-3">
        {stats.map((s) => (
          <div key={s.label} className={cn("p-6 rounded-[28px] border flex flex-col justify-between h-32", s.secondary ? "bg-[#8B5CF6]/5 border-[#8B5CF6]/10" : "bg-white border-slate-100 shadow-sm")}>
            <div className="flex items-center gap-2 mb-2">
              <div className="text-[#8B5CF6]">{s.icon}</div>
              <span className="text-[9px] font-bold text-slate-400 tracking-wider uppercase">{s.label}</span>
            </div>
            <div className={cn("text-[26px] font-bold", s.secondary ? "text-[#8B5CF6]" : "text-slate-900")}>{s.value}</div>
          </div>
        ))}
      </div>

      <div className="p-4 rounded-xl bg-[#8B5CF6]/5 border border-[#8B5CF6]/10 flex items-center gap-3">
        <div className="w-1.5 h-1.5 rounded-full bg-[#8B5CF6] animate-pulse" />
        <span className="text-[11px] font-bold text-[#8B5CF6]">All Systems Nominal — Ready for Deployment</span>
      </div>

      <div className="flex gap-4 pt-2">
        <button onClick={onBack} className="h-12 px-8 rounded-xl bg-white border border-slate-100 text-slate-400 font-bold text-sm hover:bg-slate-50 transition-all">Back</button>
        <button onClick={onNext} className="h-12 px-8 rounded-xl bg-[#8B5CF6] text-white font-bold text-sm shadow-[0_10px_25px_rgba(139,92,246,0.2)] hover:bg-[#7C3AED] transition-all">Confirm & Deploy</button>
      </div>
    </div>
  );
}

function ActivationStep({ onComplete, onBack }: { onComplete: () => void; onBack: () => void }) {
  const items = [
    { label: "Network Topology Verified" },
    { label: "Inventory Logic Deployed" },
    { label: "Route Optimization Active" },
    { label: "System Calibration Complete" },
  ];

  return (
    <div className="pt-10 px-8 pb-8 md:pt-10 md:px-10 md:pb-10 flex flex-col items-center">
      <h2 className="text-[32px] font-bold text-slate-900 tracking-tight leading-none mb-4">You're all <span className="text-[#8B5CF6]">set</span></h2>
      <p className="text-slate-500 text-sm font-medium text-center max-w-xs mb-8">Your operational network has been successfully configured.</p>

      <div className="w-full max-w-sm space-y-2.5 mb-8">
        {items.map((item) => (
          <div key={item.label} className="flex items-center justify-between p-4 rounded-[20px] bg-white border border-slate-100 shadow-sm">
            <div className="flex items-center gap-3">
              <Activity className="w-4 h-4 text-[#8B5CF6]" />
              <span className="font-bold text-slate-900 text-sm">{item.label}</span>
            </div>
            <div className="w-5 h-5 rounded-full border-2 border-[#8B5CF6] flex items-center justify-center">
              <Check className="w-3 h-3 text-[#8B5CF6] stroke-[3]" />
            </div>
          </div>
        ))}
      </div>

      <div className="w-full max-w-sm space-y-2 mb-8">
        <div className="flex justify-between text-[9px] font-bold text-slate-400 tracking-widest uppercase mb-1">
          <span>DEPLOYMENT PROGRESS</span>
          <span>100%</span>
        </div>
        <div className="h-2 w-full bg-slate-100 rounded-full overflow-hidden p-0.5">
          <div className="h-full bg-gradient-to-r from-[#8B5CF6] to-[#D946EF] rounded-full" style={{ width: '100%' }} />
        </div>
      </div>

      <button onClick={onComplete} className="h-14 px-10 rounded-[18px] bg-[#8B5CF6] text-white text-lg font-bold flex items-center gap-3 shadow-[0_20px_40px_rgba(139,92,246,0.2)] hover:bg-[#7C3AED] transition-all">
        Enter Console <ArrowRight className="w-5 h-5" />
      </button>
    </div>
  );
}
