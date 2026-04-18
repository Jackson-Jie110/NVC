import { useState, useEffect, useRef } from "react";
import { StyleProfile } from "@/components/StyleProfile";
import { InputArea } from "@/components/InputArea";
import { ResultDisplay } from "@/components/ResultDisplay";
import { QuickTweak } from "@/components/QuickTweak";
import { useStyleProfile } from "@/hooks/useStyleProfile";
import { useGenerate } from "@/hooks/useGenerate";
import { Settings } from "lucide-react";

function App() {
  const { profile, isFirstVisit, saveProfile, getStyleText, isLoaded } = useStyleProfile();
  const { rawText, parsedResult, isGenerating, error, generate, tweak, reset } = useGenerate();
  const [showProfile, setShowProfile] = useState(false);
  const resultRef = useRef<HTMLDivElement>(null);
  const talkScriptRef = useRef<HTMLDivElement>(null);
  const scrollTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    if (isFirstVisit) {
      setShowProfile(true);
    }
  }, [isFirstVisit]);

  // Scroll to TalkScript during streaming when new content arrives
  useEffect(() => {
    if (isGenerating && parsedResult?.scripts && talkScriptRef.current) {
      // Debounce scroll to avoid excessive scrolling
      if (scrollTimeoutRef.current) clearTimeout(scrollTimeoutRef.current);
      scrollTimeoutRef.current = setTimeout(() => {
        talkScriptRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
      }, 200);
    }
    return () => {
      if (scrollTimeoutRef.current) clearTimeout(scrollTimeoutRef.current);
    };
  }, [isGenerating, parsedResult?.scripts?.optionA, parsedResult?.scripts?.optionB]);

  // Scroll to result area when first content arrives
  useEffect(() => {
    if (parsedResult?.emotionRadar.otherNeed && resultRef.current) {
      setTimeout(() => {
        resultRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
      }, 300);
    }
  }, [parsedResult?.emotionRadar.otherNeed]);

  const handleGenerate = (scenario: string, requestText: string) => {
    const styleText = getStyleText();
    reset();
    generate({ scenario, request_text: requestText, user_style: styleText });
  };

  const handleTweak = (instruction: string) => {
    if (!rawText || !parsedResult) return;
    const styleText = getStyleText();
    tweak({
      previous_output: rawText,
      tweak_instruction: instruction,
      user_style: styleText,
    });
  };

  if (!isLoaded) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="flex flex-col items-center gap-3">
          <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center animate-pulse">
            <div className="w-5 h-5 rounded-full bg-primary/30 animate-ping" />
          </div>
          <p className="text-sm text-muted-foreground">加载中...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="sticky top-0 z-40 bg-background/80 backdrop-blur-lg border-b border-border/30">
        <div className="max-w-lg mx-auto px-4 h-14 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-primary to-amber-400 flex items-center justify-center shadow-sm">
              <span className="text-white text-sm">💬</span>
            </div>
            <div>
              <h1 className="text-base font-bold text-foreground leading-tight">高情商嘴替</h1>
              <p className="text-[11px] text-muted-foreground leading-tight">AI 沟通助手</p>
            </div>
          </div>
          <button
            onClick={() => setShowProfile(true)}
            className="w-9 h-9 rounded-xl bg-secondary/60 hover:bg-secondary flex items-center justify-center transition-colors"
            title="修改我的风格"
          >
            <Settings className="w-4 h-4 text-muted-foreground" />
          </button>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-lg mx-auto px-4 py-6 space-y-6">
        {/* Input Area */}
        <InputArea isGenerating={isGenerating} onGenerate={handleGenerate} />

        {/* Error */}
        {error && (
          <div className="rounded-xl bg-rose-50 border border-rose-100 px-4 py-3 text-sm text-rose-600">
            {error}
          </div>
        )}

        {/* Result */}
        <div ref={resultRef}>
          <ResultDisplay parsedResult={parsedResult} isGenerating={isGenerating} talkScriptRef={talkScriptRef} />
        </div>

        {/* Quick Tweaks */}
        <QuickTweak
          visible={!!parsedResult?.scripts.optionA}
          isGenerating={isGenerating}
          onTweak={handleTweak}
        />
      </main>

      {/* Footer */}
      <footer className="max-w-lg mx-auto px-4 py-6 text-center">
        <p className="text-[11px] text-muted-foreground/50">
          基于《非暴力沟通》 · AI 生成仅供参考
        </p>
      </footer>

      {/* Style Profile Dialog */}
      <StyleProfile
        open={showProfile}
        onOpenChange={setShowProfile}
        profile={profile}
        onSave={saveProfile}
      />
    </div>
  );
}

export default App;
