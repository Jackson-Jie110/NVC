import { Bomb, AlertTriangle } from "lucide-react";
import { MarkdownRenderer } from "./MarkdownRenderer";

interface PitfallGuideProps {
  emotional: string;
  traditionalNvc: string;
  isStreaming?: boolean;
}

export function PitfallGuide({ emotional, traditionalNvc, isStreaming }: PitfallGuideProps) {
  const hasContent = emotional || traditionalNvc;

  return (
    <div className="rounded-2xl bg-gradient-to-br from-rose-50 to-orange-50 border border-rose-100/60 p-5 space-y-4 shadow-sm">
      <div className="flex items-center gap-2">
        <div className="w-8 h-8 rounded-lg bg-rose-100 flex items-center justify-center">
          <Bomb className="w-4 h-4 text-rose-500" />
        </div>
        <h3 className="font-semibold text-rose-700 text-base">避坑指南</h3>
      </div>

      {!hasContent && isStreaming && (
        <div className="flex items-center gap-2 text-rose-400 text-sm">
          <div className="flex gap-1">
            <span className="w-1.5 h-1.5 bg-rose-400 rounded-full animate-bounce" style={{ animationDelay: "0ms" }} />
            <span className="w-1.5 h-1.5 bg-rose-400 rounded-full animate-bounce" style={{ animationDelay: "150ms" }} />
            <span className="w-1.5 h-1.5 bg-rose-400 rounded-full animate-bounce" style={{ animationDelay: "300ms" }} />
          </div>
          正在排查雷区...
        </div>
      )}

      <div className="space-y-3">
        <div className="space-y-2">
          <div className="flex items-center gap-1.5">
            <AlertTriangle className="w-3.5 h-3.5 text-rose-500" />
            <span className="text-xs font-semibold text-rose-500 uppercase tracking-wide">情绪宣泄版</span>
          </div>
          <div className="bg-rose-100/50 rounded-xl px-4 py-2.5 border border-rose-200/40">
            <MarkdownRenderer content={emotional || (isStreaming ? "" : "—")} className="text-sm text-rose-700/90 leading-relaxed" />
          </div>
          <p className="text-[11px] text-rose-400">⚠️ 这句话一旦说出口，基本无法挽回</p>
        </div>

        <div className="space-y-2">
          <div className="flex items-center gap-1.5">
            <AlertTriangle className="w-3.5 h-3.5 text-amber-500" />
            <span className="text-xs font-semibold text-amber-500 uppercase tracking-wide">传统 NVC 版</span>
          </div>
          <div className="bg-amber-50/80 rounded-xl px-4 py-2.5 border border-amber-200/40">
            <MarkdownRenderer content={traditionalNvc || (isStreaming ? "" : "—")} className="text-sm text-amber-700/90 leading-relaxed" />
          </div>
          <p className="text-[11px] text-amber-400">⚠️ 太像机器人客服了，对方会觉得在背台词</p>
        </div>
      </div>
    </div>
  );
}
