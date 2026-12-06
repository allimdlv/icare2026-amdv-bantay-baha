import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export const pct = (x: number, d = 1) => `${(x * 100).toFixed(d)}%`;

export function php(x: number) {
  const a = Math.abs(x);
  if (a >= 1e9) return `PHP ${(x / 1e9).toFixed(1)}B`;
  if (a >= 1e6) return `PHP ${(x / 1e6).toFixed(1)}M`;
  return `PHP ${Math.round(x).toLocaleString("en-US")}`;
}

export const num = (x: number) => Math.round(x).toLocaleString("en-US");

export function titleCase(s: string) {
  return s.toLowerCase().replace(/\b([a-z])/g, (m) => m.toUpperCase()).replace(/\bDel\b/g, "del").replace(/\bDe\b/g, "de").replace(/\bOf\b/g, "of");
}
