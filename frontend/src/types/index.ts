export interface GenerateRequest {
  scenario: string;
  request_text: string;
  user_style: string;
}

export interface TweakRequest {
  previous_output: string;
  tweak_instruction: string;
  user_style: string;
}

export interface ParsedResult {
  emotionRadar: {
    otherNeed: string;
    myPain: string;
  };
  pitfallGuide: {
    emotional: string;
    traditionalNvc: string;
  };
  scripts: {
    optionA: string;
    optionB: string;
  };
  tips: string[];
}

export interface StyleProfile {
  selectedTags: string[];
  customStyle: string;
}

export const PRESET_TAGS = [
  "温柔可爱（爱用波浪号/表情包）",
  "直来直去（不爱绕弯子）",
  "幽默搞笑（梗王/自嘲）",
  "克制冷静（逻辑清晰）",
  "文艺清新（诗意表达）",
  "撒娇卖萌（软糯可爱）",
];

export interface TweakOption {
  label: string;
  emoji: string;
  instruction: string;
  group: "tone" | "length" | "angle";
}

export const TWEAK_GROUPS: { key: "tone" | "length" | "angle"; label: string }[] = [
  { key: "tone",   label: "🎭 语气调整" },
  { key: "length", label: "✂️ 长度调整" },
  { key: "angle",  label: "🔄 换个角度" },
];

export const TWEAK_OPTIONS: TweakOption[] = [
  // 语气调整
  {
    label: "态度再硬气一点",
    emoji: "🔥",
    instruction: "语气更加坚定有力，态度更硬气，减少妥协和让步，更直接地表达不满和底线",
    group: "tone",
  },
  {
    label: "语气再委婉一点",
    emoji: "☁️",
    instruction: "语气更加温和委婉，多用感受性表达，避免直接冲突，让对方更容易接受",
    group: "tone",
  },
  {
    label: "加点幽默感",
    emoji: "🎭",
    instruction: "加入轻松的幽默或自嘲，用笑意化解紧张气氛，同时保持真诚不失立场",
    group: "tone",
  },
  {
    label: "更有同理心",
    emoji: "🤝",
    instruction: "大幅增加对对方感受的接纳与理解，先充分共情对方，少讲自己的需求，让对方感到被看见",
    group: "tone",
  },
  // 长度调整
  {
    label: "精简成一句话",
    emoji: "✂️",
    instruction: "将话术精简压缩成一句话，去掉所有铺垫和修饰，直奔主题",
    group: "length",
  },
  {
    label: "展开说得更详细",
    emoji: "📝",
    instruction: "补充更多背景、感受和期望，让对方更全面地理解你的处境与诉求，话术可以更长、更丰富",
    group: "length",
  },
  // 换个角度
  {
    label: "换个切入角度",
    emoji: "🔄",
    instruction: "保持核心诉求不变，但换一个完全不同的开场方式或切入点，给对话一个全新的起点，避免陷入原有的对话僵局",
    group: "angle",
  },
];
