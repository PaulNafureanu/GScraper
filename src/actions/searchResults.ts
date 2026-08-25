import type { Page } from "playwright";

import { Selectors } from "../components/selectors.js";
import { delay } from "../components/utils.js";
import { DelayConfig } from "../config.js";

export const searchResults = async (page: Page): Promise<string[]> => {
  await delay(page, DelayConfig.BEFORE_PAGE_ACTION_DELAYS);

  const cards = page.locator(Selectors.GMaps.SearchResultCards);

  await cards.first().waitFor({
    state: "visible",
  });

  const urls = await cards.evaluateAll((anchors) =>
    anchors.map((anchor) => anchor.getAttribute("href")).filter((href): href is string => href !== null),
  );

  return urls;
};
