import type { BrowserContext } from "playwright";
import { extractResults } from "../actions/extractResults.js";
import { searchResults } from "../actions/searchResults.js";
import { DelayConfig, RunConfig } from "../config.js";
import { buildFilePath, delay, slugify } from "./utils.js";
import type { CardResult } from "./types.js";
import { saveJSON } from "../actions/json.js";

const MAX_RESULTS = 100;

export async function loadPage(context: BrowserContext, URL: string): Promise<void> {
  const timestamp = slugify(new Date().toISOString());
  const keyword = slugify(RunConfig.searchKeyword);

  const page = context.pages()[0] ?? (await context.newPage());
  await delay(page, DelayConfig.BETWEEN_PAGES_DELAYS);
  await page.goto(URL, {
    waitUntil: "domcontentloaded",
  });

  const GMapsURLs = await searchResults(page, MAX_RESULTS);
  let filepath = buildFilePath(["output", "GMapsURLs"], `${keyword}_${timestamp}.json`);
  await saveJSON(filepath, GMapsURLs);

  const cardResults: CardResult[] = [];

  for (const gmapUrl of GMapsURLs) {
    await page.goto(gmapUrl, {
      waitUntil: "domcontentloaded",
    });

    const result = await extractResults(page, gmapUrl);
    cardResults.push(result);
  }

  filepath = buildFilePath(["output", "CardResults"], `${keyword}_${timestamp}.json`);
  await saveJSON(filepath, cardResults);

  console.log(cardResults);
  await delay(page, 1 * 3 * 1000);
}
