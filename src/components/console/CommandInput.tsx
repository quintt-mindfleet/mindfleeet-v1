import { useState } from "react";
import { Send } from "lucide-react";
import { cn } from "@/lib/utils";

interface CommandInputProps {
  placeholder?: string;
  onSubmit?: (value: string) => void;
  className?: string;
}

const CommandInput = ({ placeholder = "Enter command...", onSubmit, className }: CommandInputProps) => {
  const [value, setValue] = useState("");

  const handleSubmit = () => {
    if (value.trim() && onSubmit) {
      onSubmit(value.trim());
      setValue("");
    }
  };

  return (
    <div className={cn("flex items-center gap-2 p-1 rounded-lg border border-border bg-card", className)}>
      <input
        value={value}
        onChange={(e) => setValue(e.target.value)}
        onKeyDown={(e) => e.key === "Enter" && handleSubmit()}
        placeholder={placeholder}
        className="flex-1 bg-transparent px-3 py-2 text-sm text-foreground placeholder:text-muted-foreground/50 focus:outline-none"
      />
      <button
        onClick={handleSubmit}
        className="p-2 rounded-md bg-muted/20 hover:bg-muted/40 text-muted-foreground hover:text-foreground transition-colors"
      >
        <Send className="w-3.5 h-3.5" />
      </button>
    </div>
  );
};

export default CommandInput;
