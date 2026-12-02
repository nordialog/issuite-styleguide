// Builds styleguide-all.md: the whole guide in one file, for uploading to AI tools
// (ChatGPT, Claude, Copilot, Lovable, v0 ...). Run: node scripts/build-all.mjs
// No dependencies. The GitHub Action runs it on every push to main.
import { readFileSync, readdirSync, writeFileSync } from 'node:fs';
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

const header = `# IS Suite style guide, all in one file

Generated from \`styleguide/\` and \`theme/theme.ts\` by \`scripts/build-all.mjs\`. Do not edit by hand.
Contains ${files.length} guide files and the MUI theme. Rules have IDs (BTN-03) and a status: Adopted or Proposed.
Links between files below point to the original files; every file starts with a \`<!-- file: ... -->\` marker.
`;
writeFileSync(join(root, 'styleguide-all.md'), [header, ...sections].join('\n\n---\n\n') + '\n');
console.log(`styleguide-all.md: ${files.length} files + theme`);
