import { useState } from "react";
import LoginScreen from "@/components/LoginScreen";
import OnboardingWizard from "@/components/OnboardingWizard";
import AuroraBackground from "@/components/AuroraBackground";
import GlassPanel from "@/components/GlassPanel";

type AppState = "login" | "onboarding" | "console";

const Index = () => {
  const [state, setState] = useState<AppState>("login");

  if (state === "login") {
    return <LoginScreen onLogin={() => setState("onboarding")} />;
  }

  if (state === "onboarding") {
    return <OnboardingWizard onComplete={() => setState("console")} />;
  }

  // Console placeholder
  return (
    <div className="relative min-h-screen flex items-center justify-center overflow-hidden">
      <AuroraBackground />
      <div className="relative z-10" style={{ animation: "fade-up 0.8s ease-out" }}>
        <GlassPanel variant="strong" className="p-12 text-center max-w-lg">
          <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-aurora-blue to-aurora-teal flex items-center justify-center mx-auto mb-6">
            <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="text-background">
              <path d="M12 2L2 7l10 5 10-5-10-5z" />
              <path d="M2 17l10 5 10-5" />
              <path d="M2 12l10 5 10-5" />
            </svg>
          </div>
          <h1 className="text-2xl font-bold mb-2 text-foreground">Command Console</h1>
          <p className="text-sm text-muted-foreground">
            MindFleet is operational. Your distribution network is now under intelligent orchestration.
          </p>
          <div className="mt-6 flex items-center justify-center gap-2">
            <div className="w-2 h-2 rounded-full bg-accent animate-pulse" />
            <span className="text-xs tracking-wider-futuristic uppercase text-accent">All Systems Online</span>
          </div>
        </GlassPanel>
      </div>
    </div>
  );
};

export default Index;
