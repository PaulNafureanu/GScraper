import type { Page } from "playwright";
import { Selectors } from "../components/selectors.js";
import type { CardResult } from "../components/types.js";
import { delay } from "../components/utils.js";
import { DelayConfig } from "../config.js";

const WEB_ELEMENT_TIMEOUT = 2 * 1000;

const getText = async (page: Page, selector: string): Promise<string | null> => {
  try {
    const text = await page.locator(selector).first().textContent({
      timeout: WEB_ELEMENT_TIMEOUT,
    });

    return text?.trim() || null;
  } catch {
    return null;
  }
};

const getAttribute = async (page: Page, selector: string, attribute: string): Promise<string | null> => {
  try {
    return await page.locator(selector).first().getAttribute(attribute, {
      timeout: WEB_ELEMENT_TIMEOUT,
    });
  } catch {
    return null;
  }
};

export const extractResults = async (page: Page, gmapUrl: string): Promise<CardResult> => {
  const selectors = Selectors.GMaps.Business;

  await delay(page, DelayConfig.BEFORE_PAGE_ACTION_DELAYS);
  await page.locator(selectors.Name).waitFor({
    state: "visible",
  });

  const website = await getAttribute(page, selectors.Website, "href");
  const businessName = (await getText(page, selectors.Name)) ?? "";
  const businessType = await getText(page, selectors.Type);
  const address = await getText(page, selectors.Address);
  const pluscode = await getText(page, selectors.PlusCode);
  const phone = await getText(page, selectors.Phone);
  const starsText = await getText(page, selectors.Stars);
  const stars = starsText ? Number(starsText.replace(",", ".")) : null;

  const reviewsText = await page
    .locator(selectors.Reviews)
    .filter({
      hasText: /^\([\d.,\s]+\)$/,
    })
    .first()
    .textContent();

  const reviews = reviewsText ? Number(reviewsText.replace(/\D/g, "")) : null;

  return {
    gmapUrl,
    businessName,
    businessType,
    stars,
    reviews,
    address,
    website,
    pluscode,
    phone,
  };
};
