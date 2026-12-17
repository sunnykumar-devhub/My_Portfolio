// Theme lives on <html class="dark">. The inline script in layout.tsx sets it before paint,
// so there is no flash; these helpers keep it in step afterwards.

export type Theme = "light" | "dark";
export const THEME_KEY = "theme";

export const themeInitScript = `(function(){var d=document.documentElement;d.classList.add('js');try{var t=localStorage.getItem('${THEME_KEY}');if(t!=='light'&&t!=='dark'){t=matchMedia('(prefers-color-scheme: dark)').matches?'dark':'light'}d.classList.toggle('dark',t==='dark')}catch(e){}})()`;

export function currentTheme(): Theme {
  return document.documentElement.classList.contains("dark") ? "dark" : "light";
}

export function setTheme(next: Theme) {
  const root = document.documentElement;
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (!reduce) root.classList.add("theme-anim");
  root.classList.toggle("dark", next === "dark");
  try {
    localStorage.setItem(THEME_KEY, next);
  } catch {}
  window.dispatchEvent(new CustomEvent("themechange", { detail: next }));
  if (!reduce) window.setTimeout(() => root.classList.remove("theme-anim"), 400);
}

export function toggleTheme() {
  setTheme(currentTheme() === "dark" ? "light" : "dark");
}
