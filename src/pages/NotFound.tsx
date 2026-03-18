import { useLocation, Link } from "react-router-dom";
import { useEffect } from "react";
import AuroraBackground from "@/components/AuroraBackground";

const NotFound = () => {
  const location = useLocation();

  useEffect(() => {
    console.error("404 Error: User attempted to access non-existent route:", location.pathname);
  }, [location.pathname]);

  return (
    <div className="relative min-h-screen flex items-center justify-center overflow-hidden bg-background">
      <AuroraBackground />
      <div className="relative z-10 text-center px-6" style={{ animation: "fade-up 0.8s ease-out" }}>
        <h1 className="mb-4 text-7xl font-bold tracking-tighter text-aurora-purple">404</h1>
        <p className="mb-8 text-xl text-muted-foreground tracking-wide-futuristic uppercase">Operational Gap Detected</p>
        <Link
          to="/"
          className="inline-flex items-center px-6 py-3 rounded-lg bg-aurora-purple text-primary-foreground font-semibold hover:shadow-lg hover:shadow-aurora-purple/20 transition-all active:scale-95"
        >
          Return to Console
        </Link>
      </div>
    </div>
  );
};

export default NotFound;
