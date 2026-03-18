import { InputHTMLAttributes, forwardRef, ReactNode } from "react";
import { cn } from "@/lib/utils";

interface MFInputProps extends InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  icon?: ReactNode;
}

const MFInput = forwardRef<HTMLInputElement, MFInputProps>(
  ({ className, label, icon, ...props }, ref) => {
    return (
      <div className="space-y-1.5">
        {label && (
          <div className="flex items-center gap-2">
            {icon && <div className="text-[#8B5CF6] scale-75 h-4 flex items-center">{icon}</div>}
            <label className="text-[12px] font-bold tracking-tight text-[#64748b]">
              {label}
            </label>
          </div>
        )}
        <div className="relative group">
          <input
            ref={ref}
            className={cn(
              "w-full px-4 py-3.5 rounded-2xl bg-slate-50 border border-slate-100",
              "text-[#1a1a1a] placeholder:text-slate-300 text-[14px] font-medium transition-all duration-300",
              "focus:outline-none focus:bg-white focus:border-[#8B5CF6] focus:ring-4 focus:ring-[#8B5CF6]/5",
              className
            )}
            {...props}
          />
        </div>
      </div>
    );
  }
);

MFInput.displayName = "MFInput";

export default MFInput;
