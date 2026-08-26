import { runBrowser } from "./components/browser.js";
import { runFilter } from "./components/filter.js";
import { Config } from "./config.js";

async function main(): Promise<void> {
  // await runBrowser();
  await runFilter();
}

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
