import { useState } from "react";
import { useNavigate } from "react-router-dom";
import LoginScreen from "@/components/LoginScreen";
import OnboardingWizard from "@/components/OnboardingWizard";

type AppState = "login" | "onboarding";

const Index = () => {
  const [state, setState] = useState<AppState>("login");
  const navigate = useNavigate();

  if (state === "login") {
    return <LoginScreen onLogin={() => setState("onboarding")} />;
  }

  return <OnboardingWizard onComplete={() => navigate("/console")} />;
};

export default Index;
