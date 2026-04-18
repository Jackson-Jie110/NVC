import { EmotionRadar } from "./EmotionRadar";
import { PitfallGuide } from "./PitfallGuide";
import { TalkScript } from "./TalkScript";
import { ActionTips } from "./ActionTips";
import type { ParsedResult } from "@/types";

interface ResultDisplayProps {
  parsedResult: ParsedResult | null;
  isGenerating: boolean;
  talkScriptRef?: React.RefObject<HTMLDivElement | null>;
}

export function ResultDisplay({ parsedResult, isGenerating, talkScriptRef }: ResultDisplayProps) {
  if (!isGenerating && !parsedResult) return null;

  return (
    <div className="space-y-4 pt-2">
      <EmotionRadar
        otherNeed={parsedResult?.emotionRadar.otherNeed || ""}
        myPain={parsedResult?.emotionRadar.myPain || ""}
        isStreaming={isGenerating && !parsedResult?.emotionRadar.otherNeed}
      />

      {/* PitfallGuide: show when emotionRadar is ready, or during streaming */}
      {(parsedResult?.emotionRadar.otherNeed || isGenerating) && (
        <div className="fade-in-up fade-in-up-delay-1">
          <PitfallGuide
            emotional={parsedResult?.pitfallGuide.emotional || ""}
            traditionalNvc={parsedResult?.pitfallGuide.traditionalNvc || ""}
            isStreaming={isGenerating && !parsedResult?.pitfallGuide.emotional}
          />
        </div>
      )}

      {/* TalkScript: show when scripts data is available, or during streaming */}
      {(parsedResult?.scripts || isGenerating) && (
        <div className="fade-in-up fade-in-up-delay-2" ref={talkScriptRef}>
          <TalkScript
            optionA={parsedResult?.scripts.optionA || ""}
            optionB={parsedResult?.scripts.optionB || ""}
            isStreaming={isGenerating && !parsedResult?.scripts.optionA}
          />
        </div>
      )}

      {parsedResult?.scripts.optionA && (
        <div className="fade-in-up fade-in-up-delay-3">
          <ActionTips
            tips={parsedResult.tips}
            isStreaming={isGenerating && parsedResult.tips.length === 0}
          />
        </div>
      )}
    </div>
  );
}
