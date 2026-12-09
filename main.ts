import { writeFileSync, mkdirSync } from "node:fs";
import { join, dirname } from "node:path";

// SOL closes Thursday at $64.50. Today (Wed 9 Dec) SOL bounced +6.6% to
// ~$62.86, reclaiming the $60.97 resistance off the $52.10 three-year low
// with RSI near 30 — an oversold bounce with room to run. The Fed's rate
// decision lands tonight, so Thursday is the digestion day: the call is
// that the decision lifts risk appetite and momentum buyers chase the
// break above today's $63.27 high toward $64.50.
const text =
  "SOL closes Thursday at $64.50 as the Fed's decision lifts risk appetite and momentum buyers chase the break above $63.27.";

const out = join(process.env.MAKEFUN_OUTPUT_DIR ?? "/output", "entry.txt");
mkdirSync(dirname(out), { recursive: true });
writeFileSync(out, text, "utf8");
process.stdout.write(text);
