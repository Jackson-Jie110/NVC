import { TWEAK_OPTIONS, TWEAK_GROUPS } from "@/types";
import { Loader2 } from "lucide-react";

interface QuickTweakProps {
  visible: boolean;
  isGenerating: boolean;
  onTweak: (instruction: string) => void;
}

export function QuickTweak({ visible, isGenerating, onTweak }: QuickTweakProps) {
  if (!visible) return null;

  return (
    <div className="fade-in-up fade-in-up-delay-4">
      <div className="rounded-2xl bg-card border border-border/50 p-4 shadow-sm">
        <p className="text-xs font-medium text-muted-foreground mb-3">
          不太满意？试试微调话术
        </p>

        <div className="space-y-3">
          {TWEAK_GROUPS.map((group) => {
            const options = TWEAK_OPTIONS.filter((o) => o.group === group.key);
            return (
              <div key={group.key}>
                <p className="text-[11px] text-muted-foreground/60 mb-1.5 pl-1">
                  {group.label}
                </p>
                <div className="flex flex-wrap gap-2">
                  {options.map((opt) => (
                    <button
                      key={opt.label}
                      onClick={() => !isGenerating && onTweak(opt.instruction)}
                      disabled={isGenerating}
                      className={`
                        flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-[13px] font-medium
                        transition-all duration-200 border
                        ${isGenerating
                          ? "bg-muted text-muted-foreground border-border/30 cursor-not-allowed"
                          : "bg-white hover:bg-primary/5 border-primary/20 hover:border-primary/40 hover:shadow-sm hover:-translate-y-0.5 text-foreground"
                        }
                      `}
                    >
                      {isGenerating ? (
                        <Loader2 className="w-3.5 h-3.5 animate-spin" />
                      ) : (
                        <span>{opt.emoji}</span>
                      )}
                      {opt.label}
                    </button>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
