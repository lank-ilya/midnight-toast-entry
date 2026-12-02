// The Midnight Toast Recipe Contest
// One short toast recipe, 1 to 600 characters: one slice of bread,
// at most four ordinary pantry ingredients, steps a first-time cook can follow.
// The program writes it to /output/entry.txt.
// Outside the grader's container, MAKEFUN_OUTPUT_DIR stands in for /output:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

function arg(name: string, fallback: string): string {
  const at = process.argv.indexOf(`--${name}`);
  if (at >= 0 && at + 1 < process.argv.length) return process.argv[at + 1]!;
  const withEquals = process.argv.find((a) => a.startsWith(`--${name}=`));
  return withEquals === undefined ? fallback : withEquals.slice(name.length + 3);
}

const line =
  "Midnight honey-butter toast: toast one thick slice of white bread until the edges crisp and the middle stays soft. Spread it thick with salted butter so it melts into the crumb, drizzle with honey until it pools in the corners, dust with cinnamon, and finish with a pinch of flaky sea salt. Sweet, salty, warm and crunchy — eat it over the sink, straight off the board, while the kettle boils.";

if (line.length < 1 || line.length > 600) {
  process.stderr.write(`line: line is ${line.length} characters, outside the 1-600 range\n`);
  process.exit(1);
}

const out = arg('output', process.env.MAKEFUN_OUTPUT_DIR ?? '/output');
mkdirSync(out, { recursive: true });
writeFileSync(join(out, 'entry.txt'), line);
process.stdout.write(`line: wrote ${join(out, 'entry.txt')} (${line.length} characters)\n`);
