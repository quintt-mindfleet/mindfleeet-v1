import { ButtonHTMLAttributes, ReactNode } from "react";
import { cn } from "@/lib/utils";

interface MFButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "secondary" | "ghost";
  children: ReactNode;
  glow?: boolean;
}

const MFButton = ({
  className,
  variant = "primary",
  children,
  glow = false,
  ...props
}: MFButtonProps) => {
  const variants = {
    primary: cn(
      "bg-gradient-to-r from-aurora-blue via-aurora-teal to-aurora-purple",
      "text-primary-foreground font-semibold",
      "hover:shadow-[0_0_30px_hsl(var(--primary)/0.4)]",
      "active:scale-[0.98]"
    ),
    secondary: cn(
      "bg-surface-elevated border border-glass-border",
      "text-foreground",
      "hover:bg-muted/30 hover:border-aurora-blue/30"
    ),
    ghost: cn(
      "bg-transparent",
      "text-muted-foreground hover:text-foreground",
      "hover:bg-surface/40"
    ),
  };

  return (
    <button
      className={cn(
        "px-6 py-3 rounded-lg text-sm tracking-wide-futuristic uppercase",
        "transition-all duration-300 ease-out",
        "disabled:opacity-40 disabled:cursor-not-allowed",
        variants[variant],
        glow && "glow-accent",
        className
      )}
      {...props}
    >
      {children}
    </button>
  );
};

export default MFButton;
