
import eyeSpaces from "eslint-plugin-spaces"
import sonarjs from "eslint-plugin-sonarjs"
import eslintPluginReact from "eslint-plugin-react"
import eslintPluginImport from "eslint-plugin-import"
import { defineConfig } from "eslint/config"
import { ESLint, Linter } from "eslint"
import tsparser from "@typescript-eslint/parser"
import eslintPluginTs from '@typescript-eslint/eslint-plugin'
import eslintPluginStylisticJs from "@stylistic/eslint-plugin-js"
import eslintPluginStylistic from "@stylistic/eslint-plugin"


export default defineConfig([
  {
    files: [ `**/*.ts`, `**/*.tsx`, `**/*.js`, `**/*.mjs`, `**/*.mts` ],
    languageOptions: {
      parser: tsparser,
      parserOptions: {
        ecmaVersion: 12,
        sourceType: `module`,
        ecmaFeatures: {
          jsx: true,
          modules: true,
        },
      },
    },
    plugins: {
      "@stylistic-js": eslintPluginStylisticJs,
      "@stylistic": eslintPluginStylistic,
      "@import": eslintPluginImport,
      "@react": eslintPluginReact,
      "@typescript-eslint": eslintPluginTs as unknown as ESLint.Plugin,
      "@eye": eyeSpaces as unknown as ESLint.Plugin,
    },
    settings: {
      "import/resolver": {
        typescript: true,
        node: true,
      },
    },
    rules: {
      // #region @stylistic
      "@stylistic/arrow-spacing":                           [ `error`, { before:true, after:true } ],
      "@stylistic/quotes":                                  [ `error`, `backtick` ],
      "@stylistic/jsx-quotes":                              [ `error`, `prefer-double` ],
      "@stylistic/no-extra-semi":                           [ `error` ],
      "@stylistic/object-curly-spacing":                    [ `error`, `always` ],
      "@stylistic/type-generic-spacing":                    [ `error` ],
      "@stylistic/space-infix-ops":                         [ `error` ],
      "@stylistic/template-tag-spacing":                    [ `error`, `never` ],
      '@stylistic/indent':                                  [ `error`, 2, { SwitchCase:1 } ],


      "@stylistic/member-delimiter-style": [
        `error`,
        {
          multiline: {
            delimiter: `none`,
            requireLast: true,
          },
          singleline: {
            delimiter: `comma`,
            requireLast: false,
          },
        },
      ],

      "@stylistic/keyword-spacing": [ `error`, { before:true, after:true } ],
      "@stylistic-js/key-spacing": [
        `error`, {
          singleLine: { beforeColon:false, afterColon:false }, // Conflicts with "@stylistic/type-annotation-spacing"
          multiLine: { beforeColon:false, afterColon:true, mode:`minimum` },
        },
      ],
      "@stylistic/type-annotation-spacing": [
        `error`,
        {
          before: false,
          after: true,
          overrides: {
            arrow: { before:true, after:true },
            colon: { before:false, after:false },
            parameter: { before:false, after:false },
            variable: { before:false, after:false },
            property: { before:false, after:true },
            returnType: { before:false, after:true },
          },
        },
      ],
      // #endregion



      // #region @typescript-eslint
      "@typescript-eslint/explicit-module-boundary-types":  [ `off` ],
      "@typescript-eslint/method-signature-style":          [ `error`, `property` ],
      "@typescript-eslint/no-explicit-any":                 [ `error`, { fixToUnknown:false, ignoreRestArgs:false } ],
      "@typescript-eslint/no-extra-non-null-assertion":     [ `error` ],
      "@typescript-eslint/no-non-null-assertion":           [ `off` ],
      "@typescript-eslint/no-redeclare":                    [ `off` ],
      "@typescript-eslint/no-unused-vars":                  [
        `warn`,
        {
          args: `all`,
          caughtErrors: `all`,
          argsIgnorePattern: `^_`,
          caughtErrorsIgnorePattern: `^_`,
          destructuredArrayIgnorePattern: `^_`,
          varsIgnorePattern: `^_`,
          ignoreRestSiblings: true,
        },
      ],
      "@typescript-eslint/no-dupe-class-members":           [ `error` ],
      // #endregion



      // #region @eye
      "@eye/double-spaces-in-for":            [ `error` ],
      "@eye/space-in-arrow-functions-parens": [ `error`, `never` ],
      "@eye/space-in-calls":                  [ `error`, `always` ],
      "@eye/space-in-constructors":           [ `error`, `always` ],
      "@eye/space-in-functions-parens":       [ `error`, `always` ],
      "@eye/space-in-loops-and-ifs":          [ `error`, `never` ],
      "@eye/space-around-jsx-children":       [ `error`, `never` ],
      // #endregion



      // #region @react
      "@react/jsx-closing-bracket-location": [ `error`, `line-aligned` ],
      "@react/jsx-curly-brace-presence":     [ `error`, { props:`never`, children:`never` } ],
      "@react/jsx-curly-newline":            [ `error`, { multiline:`require`, singleline:`forbid` } ],
      "@react/jsx-curly-spacing":            [ `error`, { when:`never`, children:true } ],
      "@react/jsx-first-prop-new-line":      [ `error`, `multiline-multiprop` ],
      "@react/jsx-fragments":                [ `error`, `syntax` ],
      "@react/jsx-indent":                   [ `error`, 2 ],
      "@react/jsx-no-target-blank":          [ `error`, { enforceDynamicLinks:`always` } ],
      "@react/jsx-no-useless-fragment":      [ `off` ],
      "@react/jsx-props-no-multi-spaces":    [ `error` ],
      "@react/jsx-uses-react":               [ `error` ],
      "@react/jsx-uses-vars":                [ `error` ],
      "@react/jsx-wrap-multilines":          [ `error` ],
      "@react/no-children-prop":             [ `off` ],
      "@react/jsx-tag-spacing": [
        `error`,
        { closingSlash:`never`, beforeSelfClosing:`always`, afterOpening:`never`, beforeClosing:`never` },
      ],
      // #endregion



      // #region eslint inbuild
      "array-bracket-newline":          [ `error`, `consistent` ],
      "array-bracket-spacing":          [ `error`, `always` ],
      "arrow-parens":                   [ `error`, `as-needed` ],
      "arrow-spacing":                  [ `error`, { before:true, after:true } ],
      "block-spacing":                  [ `error` ],
      "comma-dangle":                   [ `error`, `always-multiline` ],
      "comma-spacing":                  [ `error`, { before:false, after:true } ],
      "computed-property-spacing":      [ `error`, `always`, { enforceForClassMembers:false } ],
      "eol-last":                       [ `error`, `always` ],
      "func-call-spacing":              [ `error`, `never` ],
      "@import/order": [
        `error`,
        {
          alphabetize: { order:`desc` },
          groups: [ `builtin`, `external`, `internal`, `parent`, `index`, `sibling`, `object`, `type` ],
        },
      ],
      "linebreak-style":                [ `off` ],
      "no-async-promise-executor":      [ `off` ],
      "no-compare-neg-zero":            [ `off` ],
      "no-constant-condition":          [ `off` ],
      "no-dupe-class-members":          [ `off` ],
      "no-fallthrough":                 [ `off` ],
      "no-redeclare":                   [ `off` ],
      "no-return-await":                [ `error` ],
      "no-unreachable":                 [ `off` ],
      "no-undef":                       [ `off` ],
      "no-whitespace-before-property":  [ `error` ],
      "prefer-template":                [ `off` ],
      "prefer-const":                   [ `error`, { destructuring:`all`, ignoreReadBeforeAssign:true } ],
      "semi":                           [ `error`, `never` ],
      "space-before-blocks":            [ `error`, `always` ],
      "space-before-function-paren":    [ `error`, `never` ],
      "space-unary-ops":                [ `error`, { words:true, nonwords:false } ],
      "spaced-comment":                 [ `error`, `always`, { block:{ balanced:true, exceptions:[ `\\` ] }, line:{ markers:[ `/` ] } } ],
      // #endregion
    },
  },
  {
    files: [ `**/*.ts`, `**/*.tsx`, `**/*.js`, `**/*.mjs`, `**/*.mts` ],
    plugins: {
      sonarjs,
    },
    rules: {
      // #region SonarJS
      ...(sonarjs.configs!.recommended as Linter.Config).rules,
      "sonarjs/todo-tag": `off`,
      "sonarjs/arguments-usage": [ `error` ],
      "sonarjs/array-constructor": [ `error` ],
      "sonarjs/class-prototype": [ `error` ],
      "sonarjs/pseudo-random": `off`,
      "sonarjs/no-dead-store": `off`,
      "sonarjs/no-nested-assignment": `off`,
      "sonarjs/no-nested-template-literals": `off`,
      "sonarjs/no-nested-conditional": `off`,
      "sonarjs/redundant-type-aliases": `off`,
      "sonarjs/no-redundant-boolean": `off`,
      "sonarjs/unused-import": `off`,
      "sonarjs/cognitive-complexity": `off`,
      "sonarjs/slow-regex": `off`,
      "sonarjs/regex-complexity": `off`,
      "sonarjs/empty-string-repetition": `off`,
      "sonarjs/no-nested-functions": [ `error`, { threshold:6 } ],
      "sonarjs/no-unused-vars": `off`,
      "sonarjs/no-use-of-empty-return-value": `off`,
      "sonarjs/super-linear-regex": `off`,
      "sonarjs/no-redundant-optional": `off`,
      // #endregion
    },
  },
])
