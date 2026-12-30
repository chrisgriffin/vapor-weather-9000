---
status: accepted
date: 2026-11-07
---

# ADR-001: Only the semantic token tier ships as CSS; primitives are inlined at build

## Context

The token source has two tiers: primitives (a neutral ramp, one accent ramp, a space scale, two families) and semantics (the names a component uses, each an alias of a primitive, colors with a value per theme). Terrazzo's CSS plugin emits every token as a custom property and writes each alias as a `var()` chain, so a built stylesheet would carry both tiers and a component could reach past the semantic names to `--vw-primitive-blue-500`. The engine's audit and Stylelint's token rule both read the built CSS for the set of names a component may use.

## Decision

`npm run build:tokens` emits only the semantic tier. The build, `@chrisgriffinio/token-forge`, writes a primitive's final value wherever a token uses it, following a primitive that aliases another, and never declares the primitive. `tokens/scripts/tokens.test.mjs` fails when a primitive or a `var()` is in the output. A new value starts as a primitive aliased by a semantic token, never as a semantic literal.

## Consequences

Components, Stylelint and the engine see one vocabulary, the semantic names, and a primitive can change without a component noticing. The Storybook Tokens page shows the primitive palette from `buildManifest()` instead, since the CSS no longer carries it. A theme that needs a primitive directly would have to add a semantic alias for it, which is the point.
