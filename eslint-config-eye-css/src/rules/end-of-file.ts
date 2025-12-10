import getCssRuleCreator from "../getCssRuleCreator.js"

const createRule = getCssRuleCreator( () => `https://github.com/Evolveye/eslint` )

export default createRule({
  name: `enforce-empty-last-line`,
  defaultOptions: [],
  meta: {
    type: `layout`,
    docs: {
      description: `Wymuszaj pustą linię na końcu plików CSS/SCSS`,
      url: `https://github.com/Evolveye/eslint`,
    },
    fixable: `whitespace`,
    schema: [],
    messages: {
      missingEmptyLine: `Missing empty line at the end of the file`,
    },
  },
  create( context ) {
    return {
      StyleSheet( node ) {
        if (!node.loc) return

        const sourceCode = context.sourceCode
        const text = sourceCode.text

        if (text.length > 0 && !text.endsWith( `\n` )) {
          context.report({
            node,
            messageId: `missingEmptyLine`,
            loc: {
              start: node.loc.end,
              end: node.loc.end,
            },
            fix( fixer ) {
              return fixer.insertTextAfter( node, `\n` )
            },
          })
        }
      },
    }
  },
})
