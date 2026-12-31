"use client";

import { useLanguage } from "../contexts/languageContext";
import { loopContent } from "../../../i18n/loop";

export function useLoop() {
  const { language } = useLanguage();
  return loopContent[language];
}
