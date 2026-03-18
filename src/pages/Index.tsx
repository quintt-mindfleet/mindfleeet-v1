import { useState } from "react";
import { useNavigate } from "react-router-dom";
import LoginScreen from "@/components/LoginScreen";
import OnboardingWizard from "@/components/OnboardingWizard";
import WorkspaceSetupEntry from "@/components/WorkspaceSetupEntry";

type AppState = "login" | "workspace-setup" | "onboarding";

const Index = () => {
  const [state, setState] = useState<AppState>("login");
  const navigate = useNavigate();

  if (state === "login") {
    return <LoginScreen onLogin={() => setState("workspace-setup")} />;
  }

  if (state === "workspace-setup") {
    return <WorkspaceSetupEntry onStart={() => setState("onboarding")} />;
  }

  return (
    <OnboardingWizard 
      onComplete={() => navigate("/console")} 
      onBackToEntry={() => setState("workspace-setup")}
    />
  );
};

export default Index;
