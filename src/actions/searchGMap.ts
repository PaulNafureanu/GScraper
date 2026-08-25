import type { Page } from "playwright";
import { Selectors } from "../components/selectors.js";
import { delay } from "../components/utils.js";
import { DelayConfig, RunConfig } from "../config.js";

export const searchGMap = async (page: Page) => {
  await delay(page, DelayConfig.BEFORE_PAGE_ACTION_DELAYS);

  const searchBar = page.locator(Selectors.GMaps.SearchBar);
  await searchBar.waitFor({ state: "visible" });
  await searchBar.fill(RunConfig.searchKeyword);
  await searchBar.press("Enter");

  await delay(page, DelayConfig.AFTER_PAGE_ACTION_DELAYS);
};
