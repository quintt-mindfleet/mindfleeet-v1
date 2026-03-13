import { InputHTMLAttributes, forwardRef } from "react";
import { cn } from "@/lib/utils";

interface MFInputProps extends InputHTMLAttributes<HTMLInputElement> {
  label?: string;
}

const MFInput = forwardRef<HTMLInputElement, MFInputProps>(
  ({ className, label, ...props }, ref) => {
    return (
      <div className="space-y-2">
        {label && (
          <label className="text-xs tracking-wider-futuristic uppercase text-muted-foreground">
            {label}
          </label>
        )}
        <input
          ref={ref}
          className={cn(
            "w-full px-4 py-3 rounded-lg bg-input/50 border border-glass-border",
            "text-foreground placeholder:text-muted-foreground/50",
            "focus:outline-none focus:border-aurora-blue/50 focus:ring-1 focus:ring-aurora-blue/30",
            "transition-all duration-300",
            "backdrop-blur-sm",
            className
          )}
          {...props}
        />
      </div>
    );
  }
);

MFInput.displayName = "MFInput";

export default MFInput;
