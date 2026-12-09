// The First $1,000 Playbook — program/v1 entry.
// Writes the playbook text to /output/entry.txt (or $MAKEFUN_OUTPUT_DIR).
// Node stdlib only, no network, fully deterministic.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "Day 1: pick one niche - dentists, salons, or gyms in your city. Your agent scrapes Google Maps and their websites for 100 businesses with owner name and email. Day 2: the agent writes a 3-line pitch: \"I answer your Instagram/WhatsApp DMs in under 5 minutes, 7 days a week, $250/week.\" Send all 100; expect 10 replies, book 8 calls, close 4. Day 3: onboard each client - the agent learns their services and prices and builds approved reply templates; you check every draft before it sends. Days 4-7: the agent drafts replies, you spend 30 minutes a day approving them. Start cost: $0, free tiers only. Math: 4 clients x $250 = $1,000, paid upfront by card or bank transfer; card fees take about $30, leaving about $970 in your account by day 7. First action today: tell your agent to list 100 businesses in your niche.\n";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
