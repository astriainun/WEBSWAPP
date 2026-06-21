const fs = require('fs');
let code = fs.readFileSync('src/app/lang-context.tsx', 'utf-8');

const translations = {
  id: { lampiran: "Analisis", themeTab: "Tema", languageTab: "Bahasa" },
  en: { lampiran: "Analysis", themeTab: "Theme", languageTab: "Language" },
  ar: { lampiran: "تحليل", themeTab: "نسق", languageTab: "لغة" },
  fr: { lampiran: "Analyse", themeTab: "Thème", languageTab: "Langue" },
  es: { lampiran: "Análisis", themeTab: "Tema", languageTab: "Idioma" },
  ja: { lampiran: "分析", themeTab: "テーマ", languageTab: "言語" },
  zh: { lampiran: "分析", themeTab: "主题", languageTab: "语言" },
  ko: { lampiran: "분석", themeTab: "테마", languageTab: "언어" },
  de: { lampiran: "Analyse", themeTab: "Thema", languageTab: "Sprache" },
  pt: { lampiran: "Análise", themeTab: "Tema", languageTab: "Idioma" },
  hi: { lampiran: "विश्लेषण", themeTab: "विषय", languageTab: "भाषा" },
  ru: { lampiran: "Анализ", themeTab: "Тема", languageTab: "Язык" },
  // There might be more languages? Let's check how many there are.
};

const langOrder = ['id', 'en', 'ar', 'fr', 'es', 'ja', 'zh', 'ko', 'de', 'pt', 'hi', 'ru'];

// Add themeTab and languageTab to the initial type
code = code.replace(
  /lampiran: string;/,
  `lampiran: string;\n  themeTab: string;\n  languageTab: string;`
);

let currentLangIndex = 0;
// We just replace the `lampiran: "something"` with `lampiran: "Analisis", themeTab: ...` iteratively.
code = code.replace(/lampiran:\s*"[^"]*",/g, (match) => {
  const lang = langOrder[currentLangIndex];
  currentLangIndex++;
  if (!lang) return match; // fallback
  const trans = translations[lang];
  return `lampiran: "${trans.lampiran}",\n  themeTab: "${trans.themeTab}",\n  languageTab: "${trans.languageTab}",`;
});

fs.writeFileSync('src/app/lang-context.tsx', code);
console.log("Done. Replaced " + currentLangIndex + " languages.");
