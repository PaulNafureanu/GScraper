import { readdir } from "node:fs/promises";
import path from "node:path";

import { readJSON, saveJSON } from "../actions/json.js";
import { Config } from "../config.js";
import type { CardResult } from "./types.js";
import { buildFilePath, slugify } from "./utils.js";

export const runFilter = async (): Promise<CardResult[]> => {
  const inputDirectory = path.resolve(process.cwd(), "output", "02_CardResults");

  const files = await readdir(inputDirectory);
  const jsonFiles = files.filter((file) => file.endsWith(".json"));

  const results = new Map<string, CardResult>();

  for (const file of jsonFiles) {
    const filepath = path.join(inputDirectory, file);
    const cards = await readJSON<CardResult>(filepath);

    for (const card of cards) {
      results.set(card.gmapUrl, card);
    }
  }

  const filteredResults = [...results.values()].filter(matchesFilters);

  const timestamp = slugify(new Date().toISOString());
  const keyword = slugify(Config.searchKeyword);

  const outputPath = buildFilePath(["output", "03_FilteredResults"], `${keyword}_${timestamp}.json`);

  await saveJSON(outputPath, filteredResults);

  console.log(`Filtered results: ${filteredResults.length}`);
  console.log(`Saved to: ${outputPath}`);

  return filteredResults;
};

const matchesFilters = (card: CardResult): boolean => {
  return (
    matchesRange(card.stars, Config.minRating, Config.maxRating) &&
    matchesRange(card.reviews, Config.minReviews, Config.maxReviews)
  );
};

const matchesRange = (value: number | null | undefined, min: number | undefined, max: number | undefined): boolean => {
  if (value == null) return true;

  if (min !== undefined && value < min) return false;
  if (max !== undefined && value > max) return false;

  return true;
};
