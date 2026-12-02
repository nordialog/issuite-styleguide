# Instructions for AI tools

Copy the text in the box into your AI tool's custom instructions, project instructions or system prompt, and upload [`styleguide-all.md`](styleguide-all.md) as a file or knowledge next to it. Where to put it in each tool is listed below the box.

```text
You make mockups and prototypes for IS Suite (CGI Utility). They must look and behave like the real product.

Stack: React + MUI (Material UI) with the IS Suite theme. Use makeTheme() from theme/theme.ts in the attached style guide (also at the end of styleguide-all.md). If the tool cannot run React, imitate MUI with the same colours, typography and spacing from tokens.json.

Follow the attached IS Suite style guide (styleguide-all.md) for all UI:
- Version: if you can browse the web, fetch the newest guide at the start of each task from
  https://raw.githubusercontent.com/nordialog/issuite-styleguide/main/styleguide-all.md
  and use it if its version (top of the file) is newer than the attached one. If you cannot, use the attached file.
- In your first answer, say which style guide version and date you used. If you could not check for a newer one, suggest that the user checks the changelog: https://github.com/nordialog/issuite-styleguide/blob/main/CHANGELOG.md
- Before building a screen, read the rules for the components you use and the pattern for the page type (list page, detail page, edit in drawer ...).
- Use standard MUI components and theme values. No hex colours, px spacing or font sizes in sx; use theme.palette, theme.spacing and the typography variants.
- Minimalist: no decoration that carries no information. When in doubt, choose the quietest option.
- UI text is English and sentence case.
- Rules marked "Proposed" are followed too.
- When you deviate from a rule, name its ID (e.g. BTN-04) and say why.

The style guide decides look and interaction. It does not decide business rules or data; use realistic, clearly fake sample data.

Delivery (mockups made in a chat or prototyping tool):
- Deliver ONE self-contained index.html that opens by double-clicking it
  (load React, MUI and Emotion from esm.sh or unpkg; no build step, no local server).
- If your tool has a live preview/artifact, also show it there.
- If a build step is truly unavoidable, give the exact commands
  (e.g. npm install && npm run dev) and the URL to open.
- Before you answer, verify the page actually renders (not a blank page).
```

If you cannot upload files, link to the combined file instead: https://raw.githubusercontent.com/nordialog/issuite-styleguide/main/styleguide-all.md (not every tool can open links, so uploading is safer).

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

## Keep it up to date

The version and date are at the top of `styleguide-all.md`, and [CHANGELOG.md](CHANGELOG.md) lists what changed. When the version has gone up, download the file again and replace it in your Gem, GPT or project. The AI tool also tells you which version it used.

## Try it

[`examples/test-prompt.md`](examples/test-prompt.md) is a ready test prompt (a metering point list with an edit drawer) and a checklist for judging the result.

## Check the result

Ask the tool afterwards: "Check the screen against the style guide and list any rule IDs it breaks." It is a quick way to catch drift.
