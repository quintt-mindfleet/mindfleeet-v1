import { useState } from "react";
import AuroraBackground from "@/components/AuroraBackground";
import GlassPanel from "@/components/GlassPanel";
import MFInput from "@/components/MFInput";
import MFButton from "@/components/MFButton";

interface LoginScreenProps {
  onLogin: () => void;
}

const LoginScreen = ({ onLogin }: LoginScreenProps) => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  return (
    <div className="fixed inset-0 w-screen h-screen flex items-center justify-center overflow-hidden bg-background selection:bg-[#8B5CF6]/10 selection:text-[#8B5CF6] overscroll-none touch-none">
      <div className="absolute inset-0 opacity-[0.015] pointer-events-none" style={{ backgroundImage: 'radial-gradient(#8B5CF6 1px, transparent 1px)', backgroundSize: '32px 32px' }} />
      <AuroraBackground />

      <div
        className="relative z-10 w-full max-w-[480px] px-6"
        style={{ animation: "fade-up 0.8s cubic-bezier(0.16, 1, 0.3, 1)" }}
      >
        <div className="bg-white rounded-[40px] shadow-[0_30px_100px_rgba(0,0,0,0.04),0_10px_40px_rgba(0,0,0,0.02)] border border-slate-50 p-10 md:p-14 flex flex-col items-center">
          {/* Logo Section */}
          <div className="mb-8 flex flex-col items-center">
            <div className="mb-4">
              <img src="/favicon.ico" alt="Logo" className="w-10 h-10 object-contain" />
            </div>
            <h1 className="text-[28px] md:text-[32px] font-bold tracking-tight text-[#1a1a1a]">
              MindFleet
            </h1>
            <p className="text-[#64748b] text-[13px] font-bold tracking-widest uppercase mt-1">
              Operational Intelligence
            </p>
          </div>

          {/* Form */}
          <div className="w-full max-w-sm space-y-4">
            <MFInput
              label="Email"
              type="email"
              placeholder="operator@company.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
            <MFInput
              label="Password"
              type="password"
              placeholder="••••••••"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />

            <button 
              onClick={onLogin}
              className="w-full h-14 bg-[#8B5CF6] hover:bg-[#7C3AED] text-white text-base font-bold rounded-2xl transition-all duration-300 shadow-[0_15px_30px_rgba(139,92,246,0.2)] active:scale-[0.98] mt-4"
            >
              Access MindFleet
            </button>

            <div className="text-center pt-2">
              <button className="text-[11px] font-bold text-[#8B5CF6] tracking-widest uppercase hover:text-[#7C3AED] transition-all">
                Request Access
              </button>
            </div>

            <p className="text-center text-[12px] text-slate-400 mt-8 font-medium">
              Your distribution network. Perfectly orchestrated.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LoginScreen;
