// Builds styleguide-all.md: the whole guide in one file, for uploading to AI tools
// (ChatGPT, Claude, Copilot, Lovable, v0 ...). Run: node scripts/build-all.mjs
// No dependencies. The GitHub Action runs it on every push to main.
//
// Version: "1.N", bumped by one (with today's date) whenever the content changes. The content hash
// of the previous build is stored in the header, so rebuilding unchanged content keeps the version.
import { existsSync, readFileSync, readdirSync, writeFileSync } from 'node:fs';
import { createHash } from 'node:crypto';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const guide = join(root, 'styleguide');
const read = (p) => readFileSync(join(root, p), 'utf8').trim();

// Order: overview, tokens, foundations, typography, then the components, patterns and
// requirements in the order the guide's README lists them. New files not in the README come last.
const readme = read('styleguide/README.md');
const listed = [...readme.matchAll(/\]\(((?:components|patterns|requirements)\/[\w-]+\.md)\)/g)].map((m) => m[1]);
const all = ['components', 'patterns', 'requirements'].flatMap((d) =>
	readdirSync(join(guide, d)).filter((f) => f.endsWith('.md')).sort().map((f) => `${d}/${f}`),
);
const files = ['README.md', 'tokens.json', 'foundations.md', 'typography.md', ...new Set([...listed, ...all])];

const sections = files.map((f) => {
	const body = read(`styleguide/${f}`);
	const content = f.endsWith('.json') ? '```json\n' + body + '\n```' : body;
	return `<!-- file: styleguide/${f} -->\n\n${content}`;
});
sections.push(`<!-- file: theme/theme.ts -->\n\n# Appendix: MUI theme (theme/theme.ts)\n\n\`\`\`ts\n${read('theme/theme.ts')}\n\`\`\``);

const body = sections.join('\n\n---\n\n');
const hash = createHash('sha256').update(body).digest('hex').slice(0, 12);
const outFile = join(root, 'styleguide-all.md');
const prev = existsSync(outFile) ? readFileSync(outFile, 'utf8').match(/^Version: 1\.(\d+) · (\d{4}-\d{2}-\d{2}) · content ([0-9a-f]{12})$/m) : null;
const minor = prev ? (prev[3] === hash ? Number(prev[1]) : Number(prev[1]) + 1) : 0;
const date = prev && prev[3] === hash ? prev[2] : new Date().toISOString().slice(0, 10);
const version = `1.${minor}`;

const header = `# IS Suite style guide, all in one file

Version: ${version} · ${date} · content ${hash}

Newest version: https://raw.githubusercontent.com/nordialog/issuite-styleguide/main/styleguide-all.md
Changes: https://github.com/nordialog/issuite-styleguide/blob/main/CHANGELOG.md
AI tools: tell the user which version and date of the style guide you use. If you can fetch the newest version link, do so and use it when it is newer.

Generated from \`styleguide/\` and \`theme/theme.ts\` by \`scripts/build-all.mjs\`. Do not edit by hand.
Contains ${files.length} guide files and the MUI theme. Rules have IDs (BTN-03) and a status: Adopted or Proposed.
Links between files below point to the original files; every file starts with a \`<!-- file: ... -->\` marker.
`;
writeFileSync(outFile, header + '\n\n---\n\n' + body + '\n');
console.log(`styleguide-all.md: version ${version} (${date}), ${files.length} files + theme`);
