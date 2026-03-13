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
    <div className="relative min-h-screen flex items-center justify-center overflow-hidden">
      <AuroraBackground />

      <div
        className="relative z-10 w-full max-w-md px-6"
        style={{ animation: "fade-up 0.8s ease-out" }}
      >
        <GlassPanel variant="strong" className="p-10">
          {/* Logo */}
          <div className="text-center mb-10">
            <div className="flex items-center justify-center gap-3 mb-4">
              <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-aurora-blue to-aurora-teal flex items-center justify-center">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="text-background">
                  <path d="M12 2L2 7l10 5 10-5-10-5z" />
                  <path d="M2 17l10 5 10-5" />
                  <path d="M2 12l10 5 10-5" />
                </svg>
              </div>
              <h1 className="text-2xl font-bold tracking-wide-futuristic text-foreground">
                MindFleet
              </h1>
            </div>
            <p className="text-sm text-muted-foreground tracking-wide-futuristic uppercase">
              Operational Intelligence for Distribution
            </p>
          </div>

          {/* Form */}
          <div className="space-y-5">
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

            <MFButton
              className="w-full mt-2"
              onClick={onLogin}
              glow
            >
              Access MindFleet
            </MFButton>

            <div className="text-center">
              <button className="text-xs text-aurora-blue/70 hover:text-aurora-blue transition-colors tracking-wide-futuristic uppercase">
                Request Access
              </button>
            </div>

            <p className="text-center text-xs text-muted-foreground/60 mt-6 italic">
              Your distribution network. Perfectly orchestrated.
            </p>
          </div>
        </GlassPanel>
      </div>
    </div>
  );
};

export default LoginScreen;
