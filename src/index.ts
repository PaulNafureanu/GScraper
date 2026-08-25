import { runBrowser } from "./components/browser.js";
import { RunConfig } from "./config.js";

async function main(): Promise<void> {
  await runBrowser();
}

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
