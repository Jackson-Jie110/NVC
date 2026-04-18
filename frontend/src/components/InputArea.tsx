import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { MessageCircle, Zap, Loader2 } from "lucide-react";

interface InputAreaProps {
  isGenerating: boolean;
  onGenerate: (scenario: string, requestText: string) => void;
}

export function InputArea({ isGenerating, onGenerate }: InputAreaProps) {
  const [scenario, setScenario] = useState("");
  const [requestText, setRequestText] = useState("");

  const canSubmit = scenario.trim().length > 0 && requestText.trim().length > 0;

  const handleSubmit = () => {
    if (!canSubmit || isGenerating) return;
    onGenerate(scenario.trim(), requestText.trim());
  };

  return (
    <div className="space-y-4">
      <div className="rounded-2xl bg-card p-4 shadow-sm border border-border/50 space-y-3">
        <div className="flex items-center gap-2 text-foreground">
          <MessageCircle className="w-4 h-4 text-primary" />
          <span className="text-sm font-medium">遇到了什么事？</span>
        </div>
        <Textarea
          value={scenario}
          onChange={(e) => setScenario(e.target.value)}
          placeholder="例如：室友半夜打游戏外放太吵，说了好几次都不听..."
          className="min-h-[80px] resize-none rounded-xl border-secondary/60 focus:border-primary/50 bg-white/40 text-sm leading-relaxed placeholder:text-muted-foreground/60"
          maxLength={1000}
          disabled={isGenerating}
        />
      </div>

      <div className="rounded-2xl bg-card p-4 shadow-sm border border-border/50 space-y-3">
        <div className="flex items-center gap-2 text-foreground">
          <Zap className="w-4 h-4 text-primary" />
          <span className="text-sm font-medium">你的核心诉求是？</span>
        </div>
        <Textarea
          value={requestText}
          onChange={(e) => setRequestText(e.target.value)}
          placeholder="例如：希望他戴上耳机，至少别吵到别人"
          className="min-h-[60px] resize-none rounded-xl border-secondary/60 focus:border-primary/50 bg-white/40 text-sm leading-relaxed placeholder:text-muted-foreground/60"
          maxLength={500}
          disabled={isGenerating}
        />
      </div>

      <Button
        onClick={handleSubmit}
        disabled={!canSubmit || isGenerating}
        className={`
          w-full rounded-2xl py-5 text-base font-medium
          transition-all duration-300
          ${canSubmit && !isGenerating
            ? "bg-gradient-to-r from-primary to-amber-500 hover:from-primary/90 hover:to-amber-500/90 shadow-lg shadow-primary/25 hover:shadow-xl hover:shadow-primary/35 hover:-translate-y-0.5"
            : "bg-muted text-muted-foreground cursor-not-allowed"
          }
        `}
      >
        {isGenerating ? (
          <span className="flex items-center gap-2">
            <Loader2 className="w-4 h-4 animate-spin" />
            <span className="shimmer bg-clip-text text-transparent">正在解读情绪雷达...</span>
          </span>
        ) : (
          <span className="flex items-center gap-2">
            <Zap className="w-4 h-4" />
            生成高情商回复
          </span>
        )}
      </Button>
    </div>
  );
}
