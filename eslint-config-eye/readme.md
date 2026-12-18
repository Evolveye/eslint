# eslint-config-eye

My code style as a ready ESLint config for JavaScript, TypeScript and React. The idea: let's respect our eyes, so the code gets more space where it helps reading.

It formats the code too, so I use it without a separate formatter.

## Usage

```sh
npm i -D eslint-config-eye
```

```js
// eslint.config.mjs
import eyeConfig from "eslint-config-eye"

export default eyeConfig
```

```sh
npx eslint --fix .
```

To add your own settings:

```js
// eslint.config.mjs
import eyeConfig from "eslint-config-eye"
import { defineConfig } from "eslint/config"

export default defineConfig([
  eyeConfig,
  {
    ignores: [ `dist/**` ],
  },
])
```

**ESLint version:** 9 (tested with 9.39.5). ESLint is a dependency of this package, so you do not install it yourself. ESLint 10 is not supported yet.

## What it sets up

- **Files:** `.js`, `.mjs`, `.ts`, `.mts` and `.tsx`
- **Formatting:** 2-space indent, no semicolons, backtick strings, trailing commas in multi-line lists
- **Spacing:** my own rules from [`eslint-plugin-spaces`](https://github.com/Evolveye/eslint/tree/master/eslint-plugin-spaces)
- **Code quality:** the recommended SonarJS rules, with the ones I do not find useful turned off
- **TypeScript, React and imports:** selected rules, for example no explicit `any` and sorted imports

## The style in short

```tsx
export type TypeA = { propA: number, propB: number }

class ClassB<T = number> {
  #priv = 1

  constructor( a:T ) {
    console.log({ a })
  }

  method( a:T, { propA }:TypeA ): void {}
  arrow = (a = 1) => this.#priv + a
}

const list = [ 1, 2, 3 ]
const inline = { a:1, b:`abc`, d:true }

function fn( a:number, b, { c } ): void {}
function fnObj({ c }:Record<string, number>): void {}

fnObj({ c:3 })
fn( 1, 2, { c:3 } )

if (list[ 0 ]) { /* */ }

for (const value of [ 1, 2, 3 ]);
for (let i = 0;  i < 1;  ++i);

const jsx = (
  <article>
    <span>abc {123} def</span>
  </article>
)
```

The file [`syntaxTest.tsx`](https://github.com/Evolveye/eslint/blob/master/eslint-config-eye/syntaxTest.tsx) shows more cases.

Want to propose a change? [Start a discussion](https://github.com/Evolveye/eslint/discussions).

## License

ISC
