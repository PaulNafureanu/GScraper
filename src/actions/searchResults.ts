import type { Page } from "playwright";

import { Selectors } from "../components/selectors.js";
import { delay } from "../components/utils.js";
import { DelayConfig } from "../config.js";

export const searchResults = async (page: Page, maxResults = 100): Promise<string[]> => {
  await delay(page, DelayConfig.BEFORE_PAGE_ACTION_DELAYS);

  const cards = page.locator(Selectors.GMaps.SearchResultCards);
  const scroller = page.locator(Selectors.GMaps.SearchResultsScroller);

  await cards.first().waitFor({
    state: "visible",
  });

  await scroller.waitFor({
    state: "visible",
  });

  const urls = new Set<string>();

  let previousCount = 0;
  let idleRounds = 0;

  while (urls.size < maxResults && idleRounds < 3) {
    const currentUrls = await cards.evaluateAll((anchors) =>
      anchors.map((anchor) => anchor.getAttribute("href")).filter((href): href is string => href !== null),
    );

    currentUrls.forEach((url) => urls.add(url));

    console.log(`Found ${urls.size} results. Scanning...`);

    if (urls.size === previousCount) {
      idleRounds++;
    } else {
      idleRounds = 0;
    }

    previousCount = urls.size;

    await scroller.evaluate((element) => {
      element.scrollBy({
        top: element.clientHeight * 0.8,
        behavior: "instant",
      });
    });

    await delay(page, DelayConfig.AFTER_PAGE_ACTION_DELAYS);
  }

  return [...urls].slice(0, maxResults);
};
