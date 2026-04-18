import { useEffect, useState } from "react";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "@/components/ui/dialog";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { PRESET_TAGS } from "@/types";
import type { StyleProfile } from "@/types";
import { Sparkles } from "lucide-react";

interface StyleProfileProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  profile: StyleProfile;
  onSave: (profile: StyleProfile) => void;
}

export function StyleProfile({ open, onOpenChange, profile, onSave }: StyleProfileProps) {
  const [selectedTags, setSelectedTags] = useState<string[]>(profile.selectedTags);
  const [customStyle, setCustomStyle] = useState(profile.customStyle);

  useEffect(() => {
    if (open) {
      setSelectedTags(profile.selectedTags);
      setCustomStyle(profile.customStyle);
    }
  }, [open, profile]);

  const toggleTag = (tag: string) => {
    setSelectedTags((prev) =>
      prev.includes(tag) ? prev.filter((t) => t !== tag) : [...prev, tag]
    );
  };

  const handleSave = () => {
    onSave({ selectedTags, customStyle });
    onOpenChange(false);
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-[420px] rounded-2xl border-none shadow-xl p-0 overflow-hidden">
        <div className="bg-gradient-to-br from-orange-50 via-amber-50 to-rose-50 p-6 pb-4">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2 text-lg text-foreground">
              <Sparkles className="w-5 h-5 text-primary" />
              找到你的说话风格
            </DialogTitle>
            <DialogDescription className="text-sm text-muted-foreground mt-1">
              选择最像你的标签，AI 会模仿你的语气生成话术
            </DialogDescription>
          </DialogHeader>
        </div>

        <div className="px-6 py-5 space-y-5">
          <div className="space-y-3">
            <p className="text-sm font-medium text-foreground">选择你的风格（可多选）</p>
            <div className="flex flex-wrap gap-2">
              {PRESET_TAGS.map((tag) => (
                <Badge
                  key={tag}
                  variant={selectedTags.includes(tag) ? "default" : "outline"}
                  className={`
                    cursor-pointer transition-all duration-200 text-sm py-1.5 px-3 rounded-full
                    ${selectedTags.includes(tag)
                      ? "bg-primary text-primary-foreground shadow-md scale-105"
                      : "hover:bg-secondary hover:border-primary/30"
                    }
                  `}
                  onClick={() => toggleTag(tag)}
                >
                  {tag}
                </Badge>
              ))}
            </div>
          </div>

          <div className="space-y-2">
            <p className="text-sm font-medium text-foreground">
              自定义描述 <span className="text-muted-foreground font-normal">（选填）</span>
            </p>
            <Input
              value={customStyle}
              onChange={(e) => setCustomStyle(e.target.value)}
              placeholder="例如：说话慢条斯理，喜欢用反问句"
              className="rounded-xl border-secondary/60 focus:border-primary/50 bg-white/60"
              maxLength={100}
            />
          </div>

          <Button
            onClick={handleSave}
            className="w-full rounded-xl py-5 text-base font-medium bg-gradient-to-r from-primary to-amber-500 hover:from-primary/90 hover:to-amber-500/90 shadow-lg shadow-primary/20 transition-all duration-300 hover:shadow-xl hover:shadow-primary/30 hover:-translate-y-0.5"
          >
            保存风格
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
}
