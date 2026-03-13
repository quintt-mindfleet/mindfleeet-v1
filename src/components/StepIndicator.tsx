import { cn } from "@/lib/utils";

interface StepIndicatorProps {
  currentStep: number;
  totalSteps: number;
  labels?: string[];
}

const StepIndicator = ({ currentStep, totalSteps, labels }: StepIndicatorProps) => {
  return (
    <div className="flex items-center gap-2 w-full max-w-2xl mx-auto">
      {Array.from({ length: totalSteps }).map((_, i) => (
        <div key={i} className="flex-1 flex flex-col items-center gap-2">
          <div className="w-full flex items-center">
            <div
              className={cn(
                "h-1 w-full rounded-full transition-all duration-500",
                i < currentStep
                  ? "bg-accent"
                  : i === currentStep
                  ? "bg-gradient-to-r from-aurora-blue to-aurora-purple"
                  : "bg-muted/40"
              )}
            />
          </div>
          {labels && labels[i] && (
            <span
              className={cn(
                "text-[10px] tracking-wider-futuristic uppercase transition-colors duration-300",
                i <= currentStep ? "text-foreground/80" : "text-muted-foreground/50"
              )}
            >
              {labels[i]}
            </span>
          )}
        </div>
      ))}
    </div>
  );
};

export default StepIndicator;
