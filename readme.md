# My ESLint configuration

My code style as npm packages: an ESLint config, a plugin with the custom spacing rules it needs, and a small config for CSS.

The existing rules could not describe the code style I wanted, so I wrote the missing ones. Now one dev dependency sets up everything.

```ts
// Before
function add(a: number, b: number) {
  return Math.max(a, b);
}
for (let i = 0; i < 3; i++) { add(i, 1) }

// After `eslint --fix`
function add( a:number, b:number ) {
  return Math.max( a, b )
}
for (let i = 0;  i < 3;  i++) { add( i, 1 ) }
```

## Packages

| Package | What it is |
| --- | --- |
| [`eslint-config-eye`](eslint-config-eye) | The config to install. It sets up rules from ESLint, Stylistic, typescript-eslint, React, import and SonarJS, plus my own plugin |
| [`eslint-plugin-spaces`](eslint-plugin-spaces) | Seven auto-fixable rules for spaces in parentheses, `for` loops and JSX. The config uses it, and it also works alone |
| [`eslint-config-eye-css`](eslint-config-eye-css) | A separate config for CSS: property order and a newline at the end of the file |

## Quick start

```sh
npm i -D eslint-config-eye
```

```js
// eslint.config.mjs
import eyeConfig from "eslint-config-eye"

export default eyeConfig
```

```sh
npx eslint .
npx eslint --fix .
```

The config needs ESLint 9, which it installs for you. Each package README lists the ESLint versions I tested.

## How it is built

- The rules are written in TypeScript. Most of them compare the positions of neighbouring tokens, so they change only whitespace and never the code itself.
- Parentheses with a single object or array stay tight: `fn({ a })`, but `fn( a, { b } )`. This exception is the main reason the plugin exists.
- Every plugin rule has valid and invalid test cases, run with Vitest and the typescript-eslint rule tester.

To work on the plugin:

```sh
git clone https://github.com/Evolveye/eslint.git
cd eslint/eslint-plugin-spaces
npm install
npm run build
npx vitest run
```

## License

ISC
