// inlinePrimitives on its own, without running the build: the regexes that
// make only the semantic tier ship.
import assert from "node:assert/strict"
import { test } from "node:test"

import { inlinePrimitives } from "./inline-primitives.mjs"

const css = `:root {
  --vw-primitive-blue-500: rgb(0% 40% 100%);
  --vw-primitive-spacing-16: 1rem;
  --vw-color-fg-link-default: var(--vw-primitive-blue-500);
  --vw-inset-md: var(--vw-primitive-spacing-16);
}
`

test("a primitive reference becomes the primitive's value", () => {
  const out = inlinePrimitives(css)
  assert.match(out, /--vw-color-fg-link-default: rgb\(0% 40% 100%\);/)
  assert.match(out, /--vw-inset-md: 1rem;/)
  assert.doesNotMatch(out, /var\(/)
})

test("primitive declarations are gone from the output", () => {
  assert.doesNotMatch(inlinePrimitives(css), /--vw-primitive-/)
})

test("an undeclared primitive throws", () => {
  assert.throws(
    () => inlinePrimitives(":root {\n  --vw-x: var(--vw-primitive-nope);\n}\n"),
    /no primitive declares --vw-primitive-nope/,
  )
})

test("#23 a primitive aliasing another inlines to its final value", () => {
  const out = inlinePrimitives(`:root {
  --vw-primitive-a: #fff;
  --vw-primitive-b: var(--vw-primitive-a);
  --vw-primitive-c: var(--vw-primitive-b);
  --vw-x: var(--vw-primitive-b);
  --vw-y: var(--vw-primitive-c);
}
`)
  assert.match(out, /--vw-x: #fff;/)
  assert.match(out, /--vw-y: #fff;/)
  assert.doesNotMatch(out, /primitive/)
})

test("#23 a reference cycle between primitives throws, naming it", () => {
  assert.throws(
    () =>
      inlinePrimitives(`:root {
  --vw-primitive-a: var(--vw-primitive-b);
  --vw-primitive-b: var(--vw-primitive-a);
  --vw-x: var(--vw-primitive-a);
}
`),
    /primitive reference cycle: --vw-primitive-a -> --vw-primitive-b -> --vw-primitive-a/,
  )
})

test("#23 a primitive referencing itself throws", () => {
  assert.throws(
    () =>
      inlinePrimitives(
        ":root {\n  --vw-primitive-a: var(--vw-primitive-a);\n  --vw-x: var(--vw-primitive-a);\n}\n",
      ),
    /primitive reference cycle: --vw-primitive-a -> --vw-primitive-a/,
  )
})

test("#23 a cycle nothing references still throws", () => {
  assert.throws(
    () =>
      inlinePrimitives(`:root {
  --vw-primitive-a: var(--vw-primitive-b);
  --vw-primitive-b: var(--vw-primitive-a);
  --vw-x: #fff;
}
`),
    /primitive reference cycle: --vw-primitive-a -> --vw-primitive-b -> --vw-primitive-a/,
  )
})

test("#23 a reference with whitespace or a fallback is inlined", () => {
  const out = inlinePrimitives(`:root {
  --vw-primitive-a: #fff;
  --vw-primitive-b: var( --vw-primitive-a , red);
  --vw-x: var( --vw-primitive-a );
  --vw-y: var(--vw-primitive-a, red);
  --vw-z: var(--vw-primitive-a, rgb(0 0 0));
  --vw-w: VAR(--vw-primitive-b);
  --vw-v: calc(var(--vw-primitive-a,1px) + var(--vw-primitive-a));
}
`)
  assert.match(out, /--vw-x: #fff;/)
  assert.match(out, /--vw-y: #fff;/)
  assert.match(out, /--vw-z: #fff;/)
  assert.match(out, /--vw-w: #fff;/)
  assert.match(out, /--vw-v: calc\(#fff \+ #fff\);/)
  assert.doesNotMatch(out, /primitive|red|rgb/)
})

test("#23 a semantic name containing -primitive- is not a primitive", () => {
  const out = inlinePrimitives(`:root {
  --vw-button-primitive-look: #fff;
  --vw-x: var(--vw-button-primitive-look);
}
`)
  assert.match(out, /--vw-button-primitive-look: #fff;/)
  assert.match(out, /--vw-x: var\(--vw-button-primitive-look\);/)
})

test("#23 a primitive declared in two blocks throws", () => {
  assert.throws(
    () =>
      inlinePrimitives(`:root {
  --vw-primitive-a: #fff;
  --vw-x: var(--vw-primitive-a);
}

[data-theme="dark"] {
  --vw-primitive-a: #000;
}
`),
    /--vw-primitive-a is declared more than once/,
  )
})

test("#23 a primitive left in the output in any other form throws", () => {
  assert.throws(
    () =>
      inlinePrimitives(
        ':root {\n  --vw-primitive-a: #fff;\n  --vw-x: "--vw-primitive-a";\n}\n',
      ),
    /a primitive is left in the output/,
  )
  assert.throws(
    () => inlinePrimitives(":root { --vw-primitive-a: #fff; }\n"),
    /a primitive is left in the output/,
  )
})
