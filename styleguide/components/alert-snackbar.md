# Alert and snackbar

Principle: a message stands where it applies, for as long as it applies. Confirmations disappear on their own; errors that need action stay.

## Which one

| ID | Situation | Component | Status |
|---|---|---|---|
| ALR-01 | Confirmation after an action the user took ("User registered") | `Snackbar` (SNB-01–03) | Adopted |
| ALR-02 | An action that can be undone | `Snackbar` with Undo ([remove-with-undo](../patterns/remove-with-undo.md)) | Adopted |
| ALR-03 | Loading or saving failed | `Alert severity="error"` where the content or form is | Proposed |
| ALR-04 | A state the user needs to know about while working ("This price model is a draft", "Read only: you lack edit access") | `Alert severity="info"` or `"warning"` at the top of the content it applies to | Proposed |
| ALR-05 | An error in one field | `helperText` on the field (FRM-07), not an Alert | Adopted |
| ALR-06 | A system message for the whole solution (outage) | One `Alert` at the top of the page, below the breadcrumbs | Proposed |
| ALR-07 | Confirming something that cannot be undone | Dialog (DLG-04), not an Alert | Adopted |

## Alert

| ID | Rule | Status |
|---|---|---|
| ALR-10 | The standard variant (`variant="standard"`, light background). Not `filled` or `outlined`. | Proposed |
| ALR-11 | `severity` follows the meaning: `error` = something failed, `warning` = something may go wrong or is incomplete, `info` = neutral state, `success` = not used in Alert (use a snackbar). | Proposed |
| ALR-12 | Stands where the error or state applies: at the top of the card, drawer or form. Not floating, not at the bottom of the page. | Proposed |
| ALR-13 | At most one Alert per area. Several errors are collected in one Alert with a list. | Proposed |
| ALR-14 | Text: what happened and what the user can do, in one or two sentences. `AlertTitle` only when the text is more than one sentence. | Proposed |
| ALR-15 | Action in an Alert (`action`): at most one text button ("Try again", "Show details"). | Proposed |
| ALR-16 | An error Alert cannot be closed by the user (no ×); it goes away when the error is fixed. An info Alert may have × if it is not important for the task. | Proposed |
| ALR-17 | The icon is the theme default per `severity`. Do not swap or remove it (CLR-05: colour alone does not carry the meaning). | Adopted |

```jsx
// Right
<Alert severity="error" action={<Button color="inherit" size="small" onClick={retry}>Try again</Button>}>
  Could not load registers. Check your connection and try again.
</Alert>

<Alert severity="info">This price model is a draft. Customers are not affected until it is published.</Alert>

// Wrong
<Alert variant="filled" severity="success">Saved!</Alert>                      // a confirmation belongs in a snackbar
<Alert severity="error" icon={false} sx={{ bgcolor: '#fdd' }}>Error 500</Alert> // no icon, hex, technical text
<Alert severity="error">Email is required</Alert>                                // a field error belongs below the field
```

## Snackbar

| ID | Rule | Status |
|---|---|---|
| SNB-01 | Bottom left (MUI default). One at a time; a new one replaces the old. | Adopted |
| SNB-02 | Confirmation without an action: `autoHideDuration={2600}`. With Undo: `6000`. | Adopted |
| SNB-03 | The text says what happened, in the past tense: "Anna Berg removed from Data analysts". | Adopted |
| SNB-04 | Errors the user must act on are not shown in a snackbar, but in an `Alert` where the error is. | Proposed |

## Check before PR

- [ ] Confirmations are snackbars, not Alerts
- [ ] Alert is the `standard` variant, stands where it applies, with the default icon
- [ ] Error text says what the user can do
