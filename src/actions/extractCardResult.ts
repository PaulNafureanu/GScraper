import type { Page } from "playwright";
import { Selectors } from "../components/selectors.js";
import type { CardResult } from "../components/types.js";
import { delay } from "../components/utils.js";
import { DelayConfig } from "../config.js";

export const extractCardResult = async (page: Page, gmapUrl: string): Promise<CardResult> => {
  const selectors = Selectors.GMaps.Business;

  await delay(page, DelayConfig.BEFORE_PAGE_ACTION_DELAYS);
  await page.locator(selectors.Name).waitFor({
    state: "visible",
  });

  const getText = async (selector: string): Promise<string | null> => {
    const locator = page.locator(selector).first();

    try {
      const text = await locator.textContent({
        timeout: 2000,
      });

      return text?.trim() || null;
    } catch {
      return null;
    }
  };

  const businessName = await getText(selectors.Name);
  const businessType = await getText(selectors.Type);

  const starsText = await getText(selectors.Stars);

  const address = await getText(selectors.Address);
  const pluscode = await getText(selectors.PlusCode);
  const phone = await getText(selectors.Phone);

  const websiteLocator = page.locator(selectors.Website).first();

  let website: string | null = null;

  try {
    website = await websiteLocator.getAttribute("href", {
      timeout: 2000,
    });
  } catch {
    website = null;
  }

  const stars = starsText !== null ? Number(starsText.replace(",", ".")) : null;

  const reviewsLocator = page.locator(selectors.Reviews).first();

  let reviews: number | null = null;

  try {
    const reviewsLabel = await reviewsLocator.getAttribute("aria-label");

    if (reviewsLabel) {
      reviews = Number(reviewsLabel.replace(/[^\d]/g, ""));
    }
  } catch {
    reviews = null;
  }

  return {
    gmapUrl,
    businessName: businessName ?? "",
    businessType,
    stars,
    reviews,
    address,
    website,
    pluscode,
    phone,
  };
};
