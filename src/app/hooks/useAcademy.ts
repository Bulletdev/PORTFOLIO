"use client";

import { useLanguage } from "../contexts/languageContext";
import { academyContent } from "../../../i18n/academy";

export function useAcademy() {
  const { language } = useLanguage();
  return academyContent[language];
}
