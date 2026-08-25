import type { Page } from "playwright";
import { RunConfig } from "../config.js";

export const delay = async (page: Page, timeout: number): Promise<void> => {
  const JITTER_MS = 1 * 1000;
  const delay = timeout + JITTER_MS + Math.floor(Math.random() * JITTER_MS);
  await page.waitForTimeout(delay);
};

export const buildGMapURL = () => {
  const keyword = RunConfig.searchKeyword;
  const query = encodeURIComponent(keyword).replace(/%20/g, "+");
  return `https://www.google.com/maps/search/${query}`;
};
