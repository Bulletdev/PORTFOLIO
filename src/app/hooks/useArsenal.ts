"use client";

import { useLanguage } from "../contexts/languageContext";
import { arsenalContent } from "../../../i18n/arsenal";

export function useArsenal() {
  const { language } = useLanguage();
  return arsenalContent[language];
}
