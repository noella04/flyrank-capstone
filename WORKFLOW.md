# Workflow Drill: Vague vs Precise Prompting

## What I built
A settings form (display name, email, bio with a 160-character counter, theme select, notifications checkbox) in a Vite + React app, built twice from the same `main` commit: branches `round-1-vague` and `round-2-precise`.

## Setup
Round 1 used Cursor (Grok 4.7) with a fresh chat and one prompt: "make a settings form with validation". Round 2 used a precise, plan-first prompt with file references, named files, validation rules, accessibility requirements, example behaviour and a "write tests, run them, fix failures" step. I hit Cursor's free usage limit while planning, before any code existed, so Round 2 was built in VS Code with GitHub Copilot. The tool and model changed between rounds, which weakens the comparison.

## Comparison
**Correctness.** Round 1 worked in the browser: an empty submit showed required-field errors and `a@b` showed an invalid-email error. It had no tests, since `package.json` was unchanged. Round 2 added 15 passing tests (8 in `src/utils/validators.test.js`, 7 in `src/components/SettingsForm.test.jsx`).

**Accessibility.** Round 1 was better than expected for a lazy prompt: `noValidate` (`SettingsForm.jsx:96`), `htmlFor` labels (`:111`), `aria-invalid` (`:119`) and `aria-describedby` (`:120`), and keyboard-only testing showed focus jumping to the first error field. Round 2 has `noValidate` (`:92`), `htmlFor` (`:94`), `aria-invalid` (`:109`), an explicit focus call to the first invalid field (`:77`), and `aria-describedby` on name, email and bio (`:110`, `:136`, `:158`), checked by a test (`SettingsForm.test.jsx:75`).

**Edge cases.** Round 2's tests cover clearing an error once the field is fixed, hiding "Settings saved" after an edit, and keeping it hidden after a later failed submit. I did not check these behaviours in Round 1.

**Review effort.** Versus `main`, Round 1 changed 6 files (+447/−119) and Round 2 changed 10 (+1455/−120), about three times more to read, including tests and test setup. Round 1 reached a running form in 11 minutes, with about one minute lost to a duplicate Vite dev-server error. Round 2 took 53 minutes, 30 of them reviewing the plan. For me, Round 2 was not faster end to end, though the tool switch distorts this.

## AI mistakes I caught
1. Round 2's plan omitted `noValidate`, re-validation after a field is fixed, a non-colour over-limit signal and several tests, and planned to reuse a running dev server (the clash that broke my first Round 1 run). I caught these before any code existed.
2. Round 1 edited `index.html` and `src/index.css`, files I never mentioned.

## What I learned
Round 2 gave me verifiable output (tests, line-level structure) and a plan I could correct, but reviewing the plan was the real work. I turned these lessons into rules in `CLAUDE.md`.