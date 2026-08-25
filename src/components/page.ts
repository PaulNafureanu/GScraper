import type { BrowserContext } from "playwright";
import { extractCardResult } from "../actions/extractCardResult.js";
import { searchGMap } from "../actions/searchGMap.js";
import { searchResults } from "../actions/searchResults.js";
import { DelayConfig } from "../config.js";
import { delay } from "./utils.js";
import type { CardResult } from "./types.js";

export async function loadPage(context: BrowserContext, URL: string): Promise<void> {
  const page = context.pages()[0] ?? (await context.newPage());
  await delay(page, DelayConfig.BETWEEN_PAGES_DELAYS);
  await page.goto(URL, {
    waitUntil: "domcontentloaded",
  });

  // await searchGMap(page);
  const GMapsURLs = await searchResults(page);
  const results: CardResult[] = [];

  for (const gmapUrl of GMapsURLs) {
    await page.goto(gmapUrl, {
      waitUntil: "domcontentloaded",
    });

    const result = await extractCardResult(page, gmapUrl);
    results.push(result);
    console.log(result);
  }

  console.log(results);
  await delay(page, 1 * 3 * 1000);
}
