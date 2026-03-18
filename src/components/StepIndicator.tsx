import { cn } from "@/lib/utils";
import { Check } from "lucide-react";

interface StepIndicatorProps {
  currentStep: number;
  totalSteps: number;
  labels?: string[];
}

const StepIndicator = ({ currentStep, totalSteps, labels }: StepIndicatorProps) => {
  return (
    <div className="flex items-center justify-between w-full max-w-5xl mx-auto px-12 relative h-20">
      {/* Background Line */}
      <div className="absolute top-1/2 left-20 right-20 h-[1.5px] bg-slate-100 -translate-y-[24px]" />
      
      {/* Progress Line */}
      <div 
        className="absolute top-1/2 left-20 h-[1.5px] bg-[#8B5CF6] transition-all duration-700 ease-in-out -translate-y-[24px]" 
        style={{ width: `calc(${(currentStep / (totalSteps - 1)) * 100}% - 80px)` }}
      />

      {Array.from({ length: totalSteps }).map((_, i) => {
        const isCompleted = i < currentStep;
        const isActive = i === currentStep;

        return (
          <div key={i} className="relative z-10 flex flex-col items-center gap-3">
            <div
              className={cn(
                "w-10 h-10 rounded-full flex items-center justify-center transition-all duration-500 border-2",
                isCompleted 
                  ? "bg-[#8B5CF6] border-[#8B5CF6] shadow-[0_8px_20px_rgba(139,92,246,0.25)]" 
                  : isActive 
                  ? "bg-white border-[#8B5CF6] shadow-[0_8px_25px_rgba(139,92,246,0.15)] scale-110" 
                  : "bg-white border-slate-100"
              )}
            >
              {isCompleted ? (
                <Check className="w-5 h-5 text-white stroke-[3]" />
              ) : (
                <span className={cn(
                  "text-sm font-bold transition-colors duration-300",
                  isActive ? "text-[#8B5CF6]" : "text-slate-200"
                )}>
                  {i + 1}
                </span>
              )}
            </div>
            
            {labels?.[i] && (
              <span
                className={cn(
                  "text-[11px] font-bold tracking-tight transition-all duration-300 whitespace-nowrap",
                  isActive ? "text-[#8B5CF6]" : "text-slate-400"
                )}
              >
                {labels[i]}
              </span>
            )}
          </div>
        );
      })}
    </div>
  );
};

export default StepIndicator;
