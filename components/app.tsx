"use client";

import { useState } from "react";
import { Hero } from "@/components/hero";
import { Triage } from "@/components/triage";
import { MapExplorer, type Highlight } from "@/components/map-explorer";
import { Board } from "@/components/board";
import { Context } from "@/components/context";
import { Glossary } from "@/components/glossary";
import { SiteFooter } from "@/components/site-footer";
import type { Lang } from "@/lib/i18n";

export function App() {
  const [lang, setLang] = useState<Lang>("en");
  const [selected, setSelected] = useState<string | null>(null);
  const [highlight, setHighlight] = useState<Highlight>(null);
  return (
    <div className="theme-dark min-h-screen">
      <Hero lang={lang} setLang={setLang} />
      <Triage lang={lang} onSelect={(p) => { setSelected(p); document.getElementById("map")?.scrollIntoView({ behavior: "smooth" }); }} />
      <MapExplorer lang={lang} selected={selected} onSelect={setSelected} highlight={highlight} setHighlight={setHighlight} />
      <Board lang={lang} selected={selected} onSelect={(p) => { setSelected(p); if (p) document.getElementById("map")?.scrollIntoView({ behavior: "smooth" }); }} />
      <Context lang={lang} />
      <Glossary lang={lang} />
      <SiteFooter lang={lang} />
    </div>
  );
}
