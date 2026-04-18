import { useState, useCallback, useRef } from "react";
import { fetchGenerate, fetchTweak, readSSEStream } from "@/lib/api";
import { parseAIOutput, parseTweakOutput } from "@/lib/promptParser";
import type { ParsedResult, GenerateRequest, TweakRequest } from "@/types";

interface UseGenerateReturn {
  rawText: string;
  parsedResult: ParsedResult | null;
  isGenerating: boolean;
  error: string | null;
  generate: (req: GenerateRequest) => Promise<void>;
  tweak: (req: TweakRequest) => Promise<ParsedResult | null>;
  reset: () => void;
}

/**
 * Merge streaming parsed result with previous state.
 * A field updates only when the new value is non-empty AND longer than or equal to the old value.
 * This prevents a later parse pass from overwriting a field with a shorter/empty value.
 */
function mergeParsed(prev: ParsedResult | null, next: ParsedResult): ParsedResult {
  if (!prev) return next;
  return {
    emotionRadar: {
      otherNeed:
        (next.emotionRadar.otherNeed && next.emotionRadar.otherNeed.length >= (prev.emotionRadar.otherNeed?.length || 0))
          ? next.emotionRadar.otherNeed
          : prev.emotionRadar.otherNeed,
      myPain:
        (next.emotionRadar.myPain && next.emotionRadar.myPain.length >= (prev.emotionRadar.myPain?.length || 0))
          ? next.emotionRadar.myPain
          : prev.emotionRadar.myPain,
    },
    pitfallGuide: {
      emotional:
        (next.pitfallGuide.emotional && next.pitfallGuide.emotional.length >= (prev.pitfallGuide.emotional?.length || 0))
          ? next.pitfallGuide.emotional
          : prev.pitfallGuide.emotional,
      traditionalNvc:
        (next.pitfallGuide.traditionalNvc && next.pitfallGuide.traditionalNvc.length >= (prev.pitfallGuide.traditionalNvc?.length || 0))
          ? next.pitfallGuide.traditionalNvc
          : prev.pitfallGuide.traditionalNvc,
    },
    scripts: {
      optionA:
        (next.scripts.optionA && next.scripts.optionA.length >= (prev.scripts.optionA?.length || 0))
          ? next.scripts.optionA
          : prev.scripts.optionA,
      optionB:
        (next.scripts.optionB && next.scripts.optionB.length >= (prev.scripts.optionB?.length || 0))
          ? next.scripts.optionB
          : prev.scripts.optionB,
    },
    tips: next.tips.length > 0 ? next.tips : prev.tips,
  };
}

export function useGenerate(): UseGenerateReturn {
  const [rawText, setRawText] = useState("");
  const [parsedResult, setParsedResult] = useState<ParsedResult | null>(null);
  const [isGenerating, setIsGenerating] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const abortRef = useRef(false);

  const generate = useCallback(async (req: GenerateRequest) => {
    abortRef.current = false;
    setIsGenerating(true);
    setError(null);
    setRawText("");
    setParsedResult(null);

    let fullText = "";

    try {
      const stream = await fetchGenerate(req);
      await readSSEStream(stream, (chunk) => {
        if (abortRef.current) return;
        fullText += chunk;
        setRawText(fullText);
        const parsed = parseAIOutput(fullText);
        if (parsed) {
          // Merge: only overwrite fields that actually have new content
          setParsedResult((prev) => mergeParsed(prev, parsed));
        }
        // If parsed is null (e.g., mid-stream incomplete text),
        // do NOT clear parsedResult — keep whatever we had before
      });

      // Final parse with complete text — also use merge to preserve any fields
      // that might be lost due to minor format differences in the full text
      const finalParsed = parseAIOutput(fullText);
      if (finalParsed) {
        setParsedResult((prev) => mergeParsed(prev, finalParsed));
      } else {
        setError("AI 输出格式异常，请重试");
      }
    } catch (err) {
      if (!abortRef.current) {
        setError(err instanceof Error ? err.message : "生成失败，请重试");
      }
    } finally {
      setIsGenerating(false);
    }
  }, []);

  const tweak = useCallback(async (req: TweakRequest): Promise<ParsedResult | null> => {
    setIsGenerating(true);
    setError(null);

    let fullText = "";

    try {
      const stream = await fetchTweak(req);
      await readSSEStream(stream, (chunk) => {
        fullText += chunk;
        const tweakResult = parseTweakOutput(fullText);
        if (tweakResult) {
          setParsedResult((prev) =>
            prev
              ? { ...prev, scripts: tweakResult }
              : prev
          );
        }
      });

      // Use functional update to avoid stale closure for parsedResult
      let finalResult: ParsedResult | null = null;
      setParsedResult((prev) => {
        const finalTweak = parseTweakOutput(fullText);
        if (finalTweak && prev) {
          finalResult = { ...prev, scripts: finalTweak };
          return finalResult;
        }
        return prev;
      });

      return finalResult;
    } catch (err) {
      setError(err instanceof Error ? err.message : "微调失败，请重试");
      return null;
    } finally {
      setIsGenerating(false);
    }
  }, []);

  const reset = useCallback(() => {
    abortRef.current = true;
    setRawText("");
    setParsedResult(null);
    setError(null);
    setIsGenerating(false);
  }, []);

  return { rawText, parsedResult, isGenerating, error, generate, tweak, reset };
}
