export const RunConfig = {
  searchKeyword: "Dentists in New York",
  minRating: 3.7,
  maxRating: 4.8,
} as const;

// Delays to mimick human behavior
export const DelayConfig = {
  BETWEEN_PAGES_DELAYS: 1 * 1000,
  BEFORE_PAGE_ACTION_DELAYS: 0 * 3 * 1000,
  AFTER_PAGE_ACTION_DELAYS: 0 * 3 * 1000,
} as const;
