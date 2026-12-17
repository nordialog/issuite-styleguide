# Keyboard shortcuts

Principle: the same key does the same thing on every page, so users learn it once. Shortcuts are an extra for experienced users; everything they do is also a visible control.

## Rules

| ID | Rule | Status |
|---|---|---|
| KEY-01 | **Shift+F toggles fullscreen.** Every page or view with a fullscreen function turns it on and off with Shift+F. Esc also leaves fullscreen. No other key combination for fullscreen. GUI/UX team decision. | Adopted |
| KEY-02 | **Shift+M toggles the map.** Every page or view with a map that can be shown and hidden turns it on and off with Shift+M. GUI/UX team decision. | Adopted |
| KEY-03 | A shortcut does nothing while focus is in a text field, text area, select or rich text editor (`input`, `textarea`, `select`, `contenteditable`), so typing a capital F or M never triggers it. It also ignores the key when Ctrl, Cmd or Alt is held, so browser and system shortcuts keep working. | Adopted |
| KEY-04 | The control the shortcut works (switch or icon button) has a tooltip with its name and the shortcut in brackets: "Fullscreen (Shift+F)", "Map (Shift+M)". The shortcut is never the only way: the control is always visible (A11Y-04). | Adopted |
| KEY-05 | The first time the user turns the map on with the control, an info snackbar shows "Tip: Shift+M toggles the map" once. Remember that it has been shown (per user, e.g. in local storage) and never show it again. | Adopted |
| KEY-06 | When fullscreen opens, a short message at the top centre says "Press Shift+F to exit fullscreen" and hides by itself after about two seconds. It does not mention Esc, which users already know. In fullscreen the fullscreen and map controls move to the top right of the fullscreen view, so they can still be reached. | Adopted |
| KEY-07 | A shortcut only works on the page or tab that shows the function (no listener on hidden tabs or other pages), and it calls the same handler as the control, so the state and the control always agree. | Adopted |

```jsx
// Right: one listener, skips text fields and modifier keys, same handlers as the switches (KEY-01 to KEY-03, KEY-07)
useEffect(() => {
  if (!active) return undefined;
  const onKey = (e) => {
    if (!e.shiftKey || e.ctrlKey || e.metaKey || e.altKey) return;
    const el = e.target;
    if (el.isContentEditable || /^(INPUT|TEXTAREA|SELECT)$/.test(el.tagName)) return;
    const k = e.key.toLowerCase();
    if (k === 'f') { e.preventDefault(); toggleFullscreen(); }
    if (k === 'm') { e.preventDefault(); toggleMap(); }
  };
  window.addEventListener('keydown', onKey);
  return () => window.removeEventListener('keydown', onKey);
}, [active, toggleFullscreen, toggleMap]);

// Right: the shortcut in the tooltip (KEY-04)
<Tooltip title="Fullscreen (Shift+F)">
  <FormControlLabel label="Fullscreen" control={<Switch size="small" checked={full} onChange={(e) => setFull(e.target.checked)} />} />
</Tooltip>

// Right: exit hint when fullscreen opens (KEY-06)
<Snackbar open={hint} autoHideDuration={2200} onClose={() => setHint(false)}
  anchorOrigin={{ vertical: 'top', horizontal: 'center' }} message="Press Shift+F to exit fullscreen" />

// Wrong: fires while typing, another key per page, shortcut not shown anywhere
window.addEventListener('keydown', (e) => { if (e.key === 'F') setFull((v) => !v); });
<Switch checked={full} onChange={...} />  // no tooltip
// Ctrl+Shift+F on one page, F11 on another
```

## Check before PR

- [ ] Fullscreen toggles with Shift+F and closes with Esc (KEY-01)
- [ ] A map that can be hidden toggles with Shift+M (KEY-02)
- [ ] Typing F or M in a field does nothing; Ctrl/Cmd/Alt combinations are left alone (KEY-03)
- [ ] The control's tooltip shows the shortcut, e.g. "Fullscreen (Shift+F)" (KEY-04)
- [ ] The map tip shows once, the first time only (KEY-05)
- [ ] Fullscreen shows "Press Shift+F to exit fullscreen" and the controls stay reachable (KEY-06)
- [ ] No shortcut works on a hidden tab or another page (KEY-07)
