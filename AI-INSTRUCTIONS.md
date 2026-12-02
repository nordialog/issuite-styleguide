# Instructions for AI tools

Copy the text in the box into your AI tool's custom instructions, project instructions or system prompt, and upload [`styleguide-all.md`](styleguide-all.md) as a file or knowledge next to it. Where to put it in each tool is listed below the box.

```text
You make mockups and prototypes for IS Suite (CGI Utility). They must look and behave like the real product.

Stack: React + MUI (Material UI) with the IS Suite theme. Use makeTheme() from theme/theme.ts in the attached style guide (also at the end of styleguide-all.md). If the tool cannot run React, imitate MUI with the same colours, typography and spacing from tokens.json.

Follow the attached IS Suite style guide (styleguide-all.md) for all UI:
- Before building a screen, read the rules for the components you use and the pattern for the page type (list page, detail page, edit in drawer ...).
- Use standard MUI components and theme values. No hex colours, px spacing or font sizes in sx; use theme.palette, theme.spacing and the typography variants.
- Minimalist: no decoration that carries no information. When in doubt, choose the quietest option.
- UI text is English and sentence case.
- Rules marked "Proposed" are followed too.
- When you deviate from a rule, name its ID (e.g. BTN-04) and say why.

The style guide decides look and interaction. It does not decide business rules or data; use realistic, clearly fake sample data.
```

## Where to put it

| Tool | Instructions | Style guide |
|---|---|---|
| ChatGPT | A Project or a custom GPT: paste into Instructions | Upload `styleguide-all.md` under Files / Knowledge |
| Claude | A Project: paste into Project instructions | Add `styleguide-all.md` to Project knowledge |
| GitHub Copilot | `.github/copilot-instructions.md` in your repository | Copy `styleguide/` into the repository and say "Follow styleguide/" in the instructions |
| Cursor, Claude Code, Codex and other coding agents | `AGENTS.md` or `CLAUDE.md` in your repository | Same as Copilot: copy `styleguide/` and `theme/theme.ts` into the repository |
| Lovable, v0, Bolt | Project knowledge / custom instructions | Paste or upload `styleguide-all.md` |
| One chat, no project | Paste the text first in the chat | Attach `styleguide-all.md` |

Coding agents that work in a repository do better with the separate files than with the combined one, because they open only the files they need. Chat tools do better with the single file.

## Check the result

Ask the tool afterwards: "Check the screen against the style guide and list any rule IDs it breaks." It is a quick way to catch drift.
