# eslint-config-eye-css

A small ESLint config for CSS files, built on the official [`@eslint/css`](https://github.com/eslint/css) plugin. It keeps CSS properties in a fixed order and ends every file with a newline.

```css
/* before */
.a {
  color: red;
  display: flex;
  width: 10px;
}

/* after `eslint --fix` */
.a {
  display: flex;
  width: 10px;
  color: red;
}
```

## Usage

```sh
npm i -D eslint eslint-config-eye-css
```

```js
// eslint.config.mjs
import eyeConfigCss from "eslint-config-eye-css"

export default eyeConfigCss
```

Together with [`eslint-config-eye`](https://github.com/Evolveye/eslint/tree/master/eslint-config-eye), my config for JavaScript and TypeScript:

```js
// eslint.config.mjs
import eyeConfigCss from "eslint-config-eye-css"
import eyeConfig from "eslint-config-eye"

export default [ ...eyeConfig, ...eyeConfigCss ]
```

**ESLint version:** tested with 9.39.5 and 10.17.0.

## Rules

Both rules are on by default, have no options and can be fixed automatically.

| Rule | What it does |
| --- | --- |
| `eyeCssPlugin/sorted-proprties` | Orders properties from layout to details: position, display, grid and flex, margin, padding, size, background, border, text, color, animation. Properties that are not on the list stay where they are |
| `eyeCssPlugin/end-of-file` | Adds a newline at the end of the file |

The first name really is spelled `sorted-proprties`, so use it that way when you change its settings.

## Good to know

- The messages of `sorted-proprties` are in Polish.
- `.scss` files are checked too, but they are read as plain CSS. SCSS-only syntax, such as `//` comments, gives a parsing error.

## License

ISC
