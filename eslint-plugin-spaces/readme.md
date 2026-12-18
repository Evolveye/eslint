# eslint-plugin-spaces

Seven ESLint rules for spaces inside parentheses, `for` loops and JSX elements. All of them can be fixed with `eslint --fix`.

```js
fn(a, { b })   // before
fn( a, { b } ) // after
fn({ b })      // a single object or array stays tight
```

## Usage

```sh
npm i -D eslint eslint-plugin-spaces @typescript-eslint/utils
```

```js
// eslint.config.mjs
import spaces from "eslint-plugin-spaces"

export default [
  {
    plugins: { spaces },
    rules: {
      "spaces/space-in-calls": [ `error`, `always` ],
      "spaces/space-in-constructors": [ `error`, `always` ],
      "spaces/space-in-functions-parens": [ `error`, `always` ],
      "spaces/space-in-arrow-functions-parens": [ `error`, `never` ],
      "spaces/space-in-loops-and-ifs": [ `error`, `never` ],
      "spaces/double-spaces-in-for": `error`,
    },
  },
]
```

If you want my whole code style, use [`eslint-config-eye`](https://github.com/Evolveye/eslint/tree/master/eslint-config-eye), which already includes these rules.

**ESLint version:** 9 (tested with 9.39.5). With ESLint 10 (tested with 10.17.0) every rule works except `space-around-jsx-children`.

## Rules

Each rule takes one option, `always` or `never`.

| Rule | Default | Checks |
| --- | --- | --- |
| [`space-in-calls`](#space-in-calls) | `always` | Function and method calls |
| [`space-in-constructors`](#space-in-constructors) | `always` | `new` expressions |
| [`space-in-functions-parens`](#space-in-functions-parens) | `always` | Parameters of functions and methods |
| [`space-in-arrow-functions-parens`](#space-in-arrow-functions-parens) | `always` | Parameters of arrow functions |
| [`space-in-loops-and-ifs`](#space-in-loops-and-ifs) | `never` | `if`, `while` and all `for` loops |
| [`double-spaces-in-for`](#double-spaces-in-for) | `always` | Semicolons in `for` loops |
| [`space-around-jsx-children`](#space-around-jsx-children) | `always` | Content of single-line JSX elements |

The first four rules share two exceptions:

- Empty parentheses never have a space: `fn( )` becomes `fn()`.
- A single object or array stays tight, even with `always`: `fn({ a })`, `fn([ 1 ])`.

### space-in-calls

```js
// always
fn(a, b)      // before
fn( a, b )    // after

// never
fn( a, b )    // before
fn(a, b)      // after
```

### space-in-constructors

```js
// always
new Map(a)    // before
new Map( a )  // after

// never
new Map( a )  // before
new Map(a)    // after
```

### space-in-functions-parens

```js
// always
function add(a, b) {}    // before
function add( a, b ) {}  // after

// never
function add( a, b ) {}  // before
function add(a, b) {}    // after
```

### space-in-arrow-functions-parens

```js
// always
const f = (a, b) => a    // before
const f = ( a, b ) => a  // after

// never
const f = ( a, b ) => a  // before
const f = (a, b) => a    // after
```

### space-in-loops-and-ifs

```js
// never
if ( a ) {}              // before
if (a) {}                // after
for ( const x of a ) {}  // before
for (const x of a) {}    // after

// always
if (a) {}                // before
if ( a ) {}              // after
```

`switch` and `do … while` are not checked.

### double-spaces-in-for

Puts at least two spaces after each semicolon, so the three parts of the loop are easier to see.

```js
for (let i = 0; i < 3; ++i) {}    // before
for (let i = 0;  i < 3;  ++i) {}  // after
```

The rule accepts `never`, but this value has no effect yet: it works like `always`. To turn the rule off, use `off`.

### space-around-jsx-children

```jsx
// always
<p>text</p>    // before
<p> text </p>  // after

// never
<p> text </p>  // before
<p>text</p>    // after
```

Elements that span more than one line are not checked.

## License

ISC
