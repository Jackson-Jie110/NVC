import type { ParsedResult } from "@/types";

/**
 * Clean a parsed content block:
 * 1. Strip leading colons (：/:) and whitespace
 * 2. Strip trailing unclosed bold markers like ***text or **text at the end
 */
function cleanContent(text: string): string {
  if (!text) return text;

  // Strip leading ： or : and whitespace
  let cleaned = text.replace(/^[：:\s]+/, "");

  // Strip trailing unclosed bold/italic markers followed by a header fragment
  // Patterns: ***some text, **some text, *some text at end of string
  // These are remnants of the next header that didn't get properly closed
  cleaned = cleaned.replace(/\*{1,3}[^*\n]+$/, "");
  // Also handle cases where there's a trailing *** with no text (just stars)
  cleaned = cleaned.replace(/\*{2,}$/, "");

  return cleaned.trim();
}

/**
 * Split text into blocks separated by any markdown bold header pattern.
 * A "bold header" is **some text** that appears on its own or inline.
 * Each block is { header: string, content: string }.
 * 
 * This approach doesn't care about exact header text matching — it just
 * splits on **bold** boundaries and assigns blocks by position order.
 */
interface TextBlock {
  header: string;
  content: string;
}

/**
 * Split text at **bold** boundaries and return an ordered list of blocks.
 * Each block contains the bold header text and the content that follows it.
 */
function splitByBoldHeaders(text: string): TextBlock[] {
  const blocks: TextBlock[] = [];

  // Match all **bold** patterns (minimum 2 chars between ** pairs)
  // Captures: leading text before first bold, then each (header, content) pair
  const regex = /\*\*([^*]{2,})\*\*/g;
  let match: RegExpExecArray | null;
  const headerPositions: { index: number; length: number; text: string }[] = [];

  while ((match = regex.exec(text)) !== null) {
    headerPositions.push({
      index: match.index,
      length: match[0].length,
      text: match[1],
    });
  }

  if (headerPositions.length === 0) {
    return [{ header: "", content: text.trim() }];
  }

  for (let i = 0; i < headerPositions.length; i++) {
    const hp = headerPositions[i];
    const contentStart = hp.index + hp.length;
    const contentEnd =
      i + 1 < headerPositions.length ? headerPositions[i + 1].index : text.length;

    blocks.push({
      header: hp.text.trim(),
      content: text.slice(contentStart, contentEnd).trim(),
    });
  }

  return blocks;
}

export function parseAIOutput(raw: string): ParsedResult | null {
  const result: ParsedResult = {
    emotionRadar: { otherNeed: "", myPain: "" },
    pitfallGuide: { emotional: "", traditionalNvc: "" },
    scripts: { optionA: "", optionB: "" },
    tips: [],
  };

  try {
    // Split by ### section headers
    const sections = raw.split(/###\s*/);

    for (const section of sections) {
      const trimmed = section.trim();
      if (!trimmed) continue;

      // === 🔍 情感雷达 ===
      if (/🔍.*情感雷达/.test(trimmed)) {
        const blocks = splitByBoldHeaders(trimmed);

        // Find blocks by checking if header contains key phrases
        for (let i = 0; i < blocks.length; i++) {
          const h = blocks[i].header;

          if (h.includes("对方未被满足的需求") || h.includes("对方") && h.includes("需求")) {
            result.emotionRadar.otherNeed = cleanContent(blocks[i].content);
          }

          if (h.includes("我真正的痛点") || h.includes("真正的痛点")) {
            result.emotionRadar.myPain = cleanContent(blocks[i].content);
          }
        }
      }

      // === 💣 避坑指南 ===
      if (/💣.*避坑指南/.test(trimmed)) {
        const blocks = splitByBoldHeaders(trimmed);

        for (let i = 0; i < blocks.length; i++) {
          const h = blocks[i].header;

          if (h.includes("情绪宣泄")) {
            result.pitfallGuide.emotional = cleanContent(blocks[i].content);
          }

          if (h.includes("传统NVC") || h.includes("传统 NVC")) {
            result.pitfallGuide.traditionalNvc = cleanContent(blocks[i].content);
          }
        }
      }

      // === ✨ 高语境人话版 ===
      if (/✨.*高语境人话/.test(trimmed)) {
        const blocks = splitByBoldHeaders(trimmed);

        for (let i = 0; i < blocks.length; i++) {
          const h = blocks[i].header;

          if (/选项\s*A/i.test(h) || h.includes("温柔共情")) {
            result.scripts.optionA = cleanContent(blocks[i].content);
          }

          if (/选项\s*B/i.test(h) || h.includes("直接") || h.includes("轻松化解") || h.includes("半开玩笑")) {
            result.scripts.optionB = cleanContent(blocks[i].content);
          }
        }
      }

      // === 💡 辅助动作 ===
      if (/💡.*辅助动作/.test(trimmed)) {
        const bulletPoints = trimmed.match(/[-*]\s*(.+)/g);
        if (bulletPoints) {
          result.tips = bulletPoints.map((p) => p.replace(/^[-*]\s*/, "").trim());
        }
      }
    }

    const hasContent =
      result.emotionRadar.otherNeed ||
      result.emotionRadar.myPain ||
      result.scripts.optionA ||
      result.scripts.optionB;

    return hasContent ? result : null;
  } catch {
    return null;
  }
}

export function parseTweakOutput(raw: string): { optionA: string; optionB: string } | null {
  try {
    const blocks = splitByBoldHeaders(raw);
    let optionA = "";
    let optionB = "";

    for (let i = 0; i < blocks.length; i++) {
      const h = blocks[i].header;

      if (/选项\s*A/i.test(h) || h.includes("温柔共情")) {
        optionA = cleanContent(blocks[i].content);
      }

      if (/选项\s*B/i.test(h) || h.includes("直接") || h.includes("轻松化解") || h.includes("半开玩笑")) {
        optionB = cleanContent(blocks[i].content);
      }
    }

    if (optionA || optionB) {
      return { optionA, optionB };
    }
    return null;
  } catch {
    return null;
  }
}
