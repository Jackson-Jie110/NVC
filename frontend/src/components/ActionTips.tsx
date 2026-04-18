import { Lightbulb } from "lucide-react";
import { MarkdownRenderer } from "./MarkdownRenderer";

interface ActionTipsProps {
  tips: string[];
  isStreaming?: boolean;
}

export function ActionTips({ tips, isStreaming }: ActionTipsProps) {
  const hasContent = tips.length > 0;

  return (
    <div className="rounded-2xl bg-gradient-to-br from-violet-50 to-purple-50 border border-violet-100/60 p-5 space-y-3 shadow-sm">
      <div className="flex items-center gap-2">
        <div className="w-8 h-8 rounded-lg bg-violet-100 flex items-center justify-center">
          <Lightbulb className="w-4 h-4 text-violet-600" />
        </div>
        <h3 className="font-semibold text-violet-800 text-base">辅助动作小 Tips</h3>
      </div>

      {!hasContent && isStreaming && (
        <div className="flex items-center gap-2 text-violet-400 text-sm">
          <Lightbulb className="w-4 h-4 animate-pulse" />
          正在搜集行动建议...
        </div>
      )}

      {hasContent && (
        <ul className="space-y-2 pl-1">
          {tips.map((tip, idx) => (
            <li key={idx} className="flex items-start gap-2.5 text-sm text-violet-900/80 leading-relaxed">
              <span className="shrink-0 w-5 h-5 rounded-full bg-violet-100 text-violet-500 text-xs font-semibold flex items-center justify-center mt-0.5">
                {idx + 1}
              </span>
              <MarkdownRenderer content={tip} className="min-w-0" />
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
