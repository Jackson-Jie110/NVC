import { useState } from "react";
import { Sparkles, Copy, Check, MessageCircle } from "lucide-react";
import { copyToClipboard } from "@/lib/utils";
import { MarkdownRenderer } from "./MarkdownRenderer";

interface TalkScriptProps {
  optionA: string;
  optionB: string;
  isStreaming?: boolean;
}

/**
 * 清理话术文本，仅保留纯话术内容，去除：
 * 1. 中文引号 "..." → 保留引号内的文字
 * 2. 括号注释 （...） 或 (...)  → 整段删除（AI 的旁白/评论）
 */
function stripCopyText(text: string): string {
  if (!text) return text;

  // 去掉括号注释（中文全角括号和英文半角括号），包括括号内所有内容
  // 支持嵌套一层 emoji 和多字节字符
  let result = text
    .replace(/（[^）]*）/g, "")   // 全角括号 （...）
    .replace(/\([^)]*\)/g, "");   // 半角括号 (...)

  // 去掉中文引号，保留引号内文字
  result = result
    .replace(/\u201c([^\u201d]*)\u201d/g, "$1")  // "..."  → 内容
    .replace(/\u2018([^\u2019]*)\u2019/g, "$1"); // '...' → 内容（单引号保险起见也处理）

  // 清理多余空白（括号删掉后可能留下连续空格）
  result = result.replace(/\s{2,}/g, " ").trim();

  return result;
}

function CopyButton({ text }: { text: string }) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    if (!text) return;
    const success = await copyToClipboard(stripCopyText(text));
    if (success) {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  return (
    <button
      onClick={handleCopy}
      className={`
        flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium
        transition-all duration-200 shrink-0
        ${copied
          ? "bg-teal-100 text-teal-700"
          : "bg-white/80 text-muted-foreground hover:bg-white hover:text-primary hover:shadow-sm"
        }
      `}
    >
      {copied ? (
        <>
          <Check className="w-3.5 h-3.5" />
          已复制
        </>
      ) : (
        <>
          <Copy className="w-3.5 h-3.5" />
          复制
        </>
      )}
    </button>
  );
}

function ScriptBubble({ label, text, accent }: { label: string; text: string; accent: string }) {
  if (!text) return null;

  return (
    <div className="space-y-2">
      <span className={`text-xs font-semibold ${accent}`}>
        {label}
      </span>
      <div className="relative group bg-white rounded-2xl rounded-tl-sm px-4 py-3 shadow-sm border border-border/30">
        <div className="absolute -left-2 top-3 w-3 h-3 bg-white border-l border-b border-border/30 transform rotate-45" />
        <MarkdownRenderer content={text} className="text-sm text-foreground/90" />
        <div className="flex justify-end mt-2 -mb-1">
          <CopyButton text={text} />
        </div>
      </div>
    </div>
  );
}

export function TalkScript({ optionA, optionB, isStreaming }: TalkScriptProps) {
  const hasContent = optionA || optionB;

  return (
    <div className="rounded-2xl bg-gradient-to-br from-amber-50 via-orange-50 to-yellow-50 border border-amber-100/60 p-5 space-y-4 shadow-sm">
      <div className="flex items-center gap-2">
        <div className="w-8 h-8 rounded-lg bg-primary/10 flex items-center justify-center">
          <Sparkles className="w-4 h-4 text-primary" />
        </div>
        <h3 className="font-semibold text-amber-800 text-base">高语境人话版</h3>
      </div>

      {!hasContent && isStreaming && (
        <div className="flex items-center gap-2 text-amber-400 text-sm">
          <MessageCircle className="w-4 h-4 animate-pulse" />
          正在打磨话术...
        </div>
      )}

      {hasContent && (
        <div className="space-y-4 pl-2">
          <ScriptBubble label="温柔共情向" text={optionA} accent="text-rose-500" />
          <ScriptBubble label="半开玩笑 / 直接向" text={optionB} accent="text-teal-600" />
        </div>
      )}
    </div>
  );
}
