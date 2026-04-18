import { useState, useEffect, useCallback } from "react";
import type { StyleProfile } from "@/types";

const STORAGE_KEY = "nvc_style_profile";

const DEFAULT_PROFILE: StyleProfile = {
  selectedTags: [],
  customStyle: "",
};

export function useStyleProfile() {
  const [profile, setProfile] = useState<StyleProfile>(DEFAULT_PROFILE);
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        setProfile(JSON.parse(saved));
      }
    } catch {
      console.error("读取风格档案失败");
    }
    setIsLoaded(true);
  }, []);

  const saveProfile = useCallback((newProfile: StyleProfile) => {
    setProfile(newProfile);
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(newProfile));
    } catch {
      console.error("保存风格档案失败");
    }
  }, []);

  const getStyleText = useCallback((): string => {
    const parts: string[] = [];
    if (profile.selectedTags.length > 0) {
      parts.push(profile.selectedTags.join("、"));
    }
    if (profile.customStyle.trim()) {
      parts.push(profile.customStyle.trim());
    }
    return parts.join("；") || "温和友善，注重对方的感受";
  }, [profile]);

  const isFirstVisit = isLoaded && profile.selectedTags.length === 0 && !profile.customStyle.trim();

  return { profile, isLoaded, isFirstVisit, saveProfile, getStyleText };
}
