import path from "node:path";
import { chromium } from "playwright";
import { loadPage } from "./page.js";
import { buildGMapURL } from "./utils.js";

export const runBrowser = async () => {
  const profilePath = path.resolve(process.cwd(), "profile");
  const browserConfig = {
    headless: false,
    viewport: null,
    args: ["--start-maximized"],
  };

  const browserContext = await chromium.launchPersistentContext(profilePath, browserConfig);

  try {
    await loadPage(browserContext, buildGMapURL());
  } finally {
    await browserContext.close();
  }
};
