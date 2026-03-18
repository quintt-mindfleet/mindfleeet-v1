import { ArrowRight, Sparkles } from "lucide-react";
import AuroraBackground from "./AuroraBackground";

interface WorkspaceSetupEntryProps {
  onStart: () => void;
}

const WorkspaceSetupEntry = ({ onStart }: WorkspaceSetupEntryProps) => {
  return (
    <div className="fixed inset-0 w-screen h-screen flex items-center justify-center overflow-hidden bg-background">
      <div className="absolute inset-0 opacity-[0.015] pointer-events-none" style={{ backgroundImage: 'radial-gradient(#8B5CF6 1px, transparent 1px)', backgroundSize: '32px 32px' }} />
      <AuroraBackground />
      
      <div 
        className="relative z-10 w-full max-w-[480px] px-6"
        style={{ animation: "fade-up 0.8s cubic-bezier(0.16, 1, 0.3, 1)" }}
      >
        <div className="bg-white rounded-[40px] shadow-[0_30px_100px_rgba(0,0,0,0.04),0_10px_40px_rgba(0,0,0,0.02)] border border-slate-50 p-10 md:p-14 flex flex-col items-center text-center">
          {/* Favicon Logo */}
          <div className="mb-8">
            <img src="/favicon.ico" alt="Logo" className="w-10 h-10 object-contain" />
          </div>

          {/* Typography */}
          <h1 className="text-[28px] md:text-[32px] font-bold tracking-tight text-[#1a1a1a] mb-4 leading-tight">
            Set up your <span className="text-[#8B5CF6]">workspace</span>
          </h1>
          
          <p className="text-[#64748b] text-[15px] max-w-sm mb-8 leading-relaxed font-medium">
            Configure your operational network and deploy your infrastructure in just a few steps.
          </p>

          {/* Status Badge */}
          <div className="flex items-center gap-2 mb-10 px-4 py-1.5 rounded-full bg-[#8B5CF6]/5 border border-[#8B5CF6]/10">
            <div className="w-1.5 h-1.5 rounded-full bg-[#8B5CF6] animate-pulse" />
            <span className="text-[#8B5CF6] font-bold text-[11px] tracking-widest uppercase">Ready to begin</span>
          </div>

          {/* Action Button */}
          <button 
            onClick={onStart}
            className="group relative h-14 px-10 rounded-2xl bg-[#8B5CF6] hover:bg-[#7C3AED] text-white text-base font-bold transition-all duration-300 shadow-[0_15px_30px_rgba(139,92,246,0.2)] active:scale-[0.98]"
          >
            <span>Get Started</span>
          </button>
        </div>
      </div>
    </div>
  );
};

export default WorkspaceSetupEntry;
