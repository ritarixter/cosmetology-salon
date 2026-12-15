import { useSearchParams } from "react-router";
import { content_en } from "../constants/content_en";
import { content_de } from "../constants/content_de";
import { content_ru } from "../constants/content_ru";

export type Lang = "ru" | "en" | "de";

const SUPPORTED_LANGS: Lang[] = ["ru", "en", "de"];
const DEFAULT_LANG: Lang = "ru";
const CONTENT = { ru: content_ru, en: content_en, de: content_de };

export function useLang() {
  const [searchParams, setSearchParams] = useSearchParams();
  const rawLang = searchParams.get("lang");
  const lang: Lang =
    rawLang && SUPPORTED_LANGS.includes(rawLang as Lang)
      ? (rawLang as Lang)
      : DEFAULT_LANG;

  const content = CONTENT[lang];

  const setLang = (newLang: Lang) => {
    setSearchParams(
      (prev) => {
        const next = new URLSearchParams(prev);
        next.set("lang", newLang);
        return next;
      },
      { replace: true },
    );
  };

  const buildHref = (path: string): string => {
    if (lang === DEFAULT_LANG) return path;

    const [basePath, hash = ""] = path.split("#");
    const [pathname, query = ""] = basePath.split("?");
    const params = new URLSearchParams(query);
    params.set("lang", lang);

    const queryString = params.toString();
    const hashSuffix = hash ? `#${hash}` : "";

    return `${pathname}${queryString ? `?${queryString}` : ""}${hashSuffix}`;
  };

  return { lang, content, setLang, buildHref };
}
