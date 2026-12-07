import { chmodSync, mkdirSync, writeFileSync } from "node:fs";

const TYPO = "teh";
const FIX_TABS = 1;
const PROOF_TABS = 38;
const PLAN_TABS = 8;

const totalTabs = FIX_TABS + PROOF_TABS + PLAN_TABS;
if (totalTabs !== 47) {
  throw new Error(`tab counts must add up to 47, got ${totalTabs}`);
}

const line =
  `${FIX_TABS} tab for the diff fixing the typo '${TYPO}', ` +
  `${PROOF_TABS} tabs to prove '${TYPO}' was never an undocumented legacy variable, ` +
  `and ${PLAN_TABS} tabs to draft the migration plan in case it was.`;

if (line.length < 100 || line.length > 200) {
  throw new Error(`line must be 100-200 characters, got ${line.length}`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, "utf8");
chmodSync("/output/entry.txt", 0o644);
