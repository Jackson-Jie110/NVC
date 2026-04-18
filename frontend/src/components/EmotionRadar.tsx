import { Search, Eye, Heart } from "lucide-react";
import { MarkdownRenderer } from "./MarkdownRenderer";

interface EmotionRadarProps {
  otherNeed: string;
  myPain: string;
  isStreaming?: boolean;
}

export function EmotionRadar({ otherNeed, myPain, isStreaming }: EmotionRadarProps) {
  const hasContent = otherNeed || myPain;

  return (
    <div className="rounded-2xl bg-gradient-to-br from-teal-50 to-cyan-50 border border-teal-100/60 p-5 space-y-4 shadow-sm">
      <div className="flex items-center gap-2">
        <div className="w-8 h-8 rounded-lg bg-teal-100 flex items-center justify-center">
          <Search className="w-4 h-4 text-teal-600" />
        </div>
        <h3 className="font-semibold text-teal-800 text-base">情感雷达</h3>
      </div>

      {!hasContent && isStreaming && (
        <div className="flex items-center gap-2 text-teal-400 text-sm">
          <div className="flex gap-1">
            <span className="w-1.5 h-1.5 bg-teal-400 rounded-full animate-bounce" style={{ animationDelay: "0ms" }} />
            <span className="w-1.5 h-1.5 bg-teal-400 rounded-full animate-bounce" style={{ animationDelay: "150ms" }} />
            <span className="w-1.5 h-1.5 bg-teal-400 rounded-full animate-bounce" style={{ animationDelay: "300ms" }} />
          </div>
          正在扫描情绪信号...
        </div>
      )}

      <div className="space-y-3">
        <div className="flex gap-3 items-start">
          <Eye className="w-4 h-4 text-teal-500 mt-0.5 shrink-0" />
          <div className="min-w-0">
            <p className="text-xs font-medium text-teal-600 mb-1">对方未被满足的需求</p>
            <MarkdownRenderer content={otherNeed || (isStreaming ? "" : "—")} className="text-sm text-teal-900/80" />
          </div>
        </div>
        <div className="flex gap-3 items-start">
          <Heart className="w-4 h-4 text-rose-400 mt-0.5 shrink-0" />
          <div className="min-w-0">
            <p className="text-xs font-medium text-rose-500 mb-1">我真正的痛点</p>
            <MarkdownRenderer content={myPain || (isStreaming ? "" : "—")} className="text-sm text-rose-900/80" />
          </div>
        </div>
      </div>
    </div>
  );
}
