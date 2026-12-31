"use client";

import { useLanguage } from "../contexts/languageContext";
import { linksContent } from "../../../i18n/links";

export function useLinks() {
  const { language } = useLanguage();
  return linksContent[language];
}
