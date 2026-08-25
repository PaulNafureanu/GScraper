export const Selectors = {
  GMaps: {
    SearchBar: "#ucc-1",

    SearchResultsPanel: 'div[role="feed"]',
    SearchResultCards: 'div[role="feed"] a.hfpxzc',
    SearchResultsScroller: 'div[role="feed"]',

    Business: {
      Name: "h1.DUwDvf",
      Type: "button.DkEaL",

      Stars: "div.F7nice span[aria-hidden='true']",
      Reviews: "div.F7nice span[role='img']",

      Address: 'button[data-item-id="address"] .Io6YTe',

      Website: 'a[data-item-id="authority"]',

      PlusCode: 'button[data-item-id="oloc"] .Io6YTe',

      Phone: 'button[data-item-id^="phone:tel:"] .Io6YTe',
    },
  },
} as const;
