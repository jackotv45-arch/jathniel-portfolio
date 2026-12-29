import portfolio from "./portfolio.config.js";
import React from "react";
import { createRoot } from "react-dom/client";
import { flushSync } from "react-dom";
import FoldersExperience from "./FoldersExperience";

globalThis.__JATHNIEL__ = portfolio;

const pages = import.meta.glob("./pages/*.json");
const container = document.getElementById("react-root");

async function start() {
  const load = pages["./pages/" + container.dataset.page + ".json"];
  if (!load) throw new Error("Page introuvable");
  const { default: page } = await load();
  flushSync(() => createRoot(container).render(<FoldersExperience page={page} />));
  for (const entry of page.scripts) {
    const script = document.createElement("script");
    for (const [name, value] of Object.entries(entry.attrs)) script.setAttribute(name, value ?? "");
    script.textContent = entry.text;
    document.body.appendChild(script);
  }
  const runtime = document.createElement("script");
  runtime.type = "module";
  runtime.src = page.module;
  document.body.appendChild(runtime);
}
start().catch(console.error);

