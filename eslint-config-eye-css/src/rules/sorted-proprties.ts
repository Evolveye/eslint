import getCssRuleCreator from "../getCssRuleCreator.js"

const createRule = getCssRuleCreator( () => `https://github.com/Evolveye/eslint` )

const defaultOrder = [
  `position`, `left`, `right`, `top`, `bottom`,
  `display`,
  `grid-template`, `grid-template-columns`, `grid-template-rows`,
  `place-items`, `justify-content`, `align-items`, `gap`,
  `margin`, `margin-block`, `margin-inline`, `margin-left`, `margin-right`, `margin-top`, `margin-bottom`,
  `padding`, `padding-block`, `padding-inline`, `padding-left`, `padding-right`, `padding-top`, `padding-bottom`,
  `width`, `min-width`, `max-width`,
  `height`, `min-height`, `max-height`,
  `background`, `background-color`, `background-image`, `background-position`,
  `border`, `border-top`, `border-right`, `border-bottom`, `border-left`,
  `box-shadow`, `opacity`,
  `font-size`, `font-weight`, `line-height`, `text-align`,
  `color`, `z-index`,
  `transition`, `transition-property`, `transition-delay`, `animation`,
]

export default createRule({
  name: `sorted-properties`,
  defaultOptions: [ defaultOrder ],
  meta: {
    type: `layout`,
    docs: { description:`Wymusza logiczną kolejność właściwości CSS.` },
    fixable: `code`,
    schema: [],
    messages: {
      unsortedProperty: `Właściwość '{{currentProp}}' powinna znaleźć się przed właściwością '{{nextProp}}'.`,
    },
  },
  create( context, options ) {
    const ORDER_MAP = options[ 0 ].reduce( (acc, prop, index) => {
      acc[ prop.toLowerCase() ] = index
      return acc
    }, {} as Record<string, number> )

    return {
      Rule( node ) {
        const allBlockChildren = node.block.children
        const declarations = allBlockChildren.filter( child => child.type === `Declaration` )

        if (declarations.length < 2) return

        let firstWrongDeclaration = null
        let nextCorrectDeclaration = null

        for (let i = 0;  i < declarations.length - 1;  i++) {
          const current = declarations[ i ]
          const next = declarations[ i + 1 ]

          const indexA = ORDER_MAP[ current.property.toLowerCase() ]
          const indexB = ORDER_MAP[ next.property.toLowerCase() ]

          if (indexA !== undefined && indexB !== undefined) {
            if (indexA > indexB) {
              firstWrongDeclaration = current
              nextCorrectDeclaration = next
              break
            }
          }
        }

        if (!firstWrongDeclaration?.loc || !nextCorrectDeclaration?.loc) return

        const locStart = nextCorrectDeclaration.loc.start
        const locEnd = nextCorrectDeclaration.loc.end

        context.report({
          node: firstWrongDeclaration,
          messageId: `unsortedProperty`,
          loc: {
            start: locStart,
            end: locEnd,
          },
          data: {
            currentProp: nextCorrectDeclaration.property,
            nextProp: firstWrongDeclaration.property,
          },
          fix( fixer ) {
            const earlier = firstWrongDeclaration.loc!.start < nextCorrectDeclaration.loc!.start
              ? { first:firstWrongDeclaration, second:nextCorrectDeclaration }
              : { first:nextCorrectDeclaration, second:firstWrongDeclaration }

            const firstNodeLoc = earlier.first.loc!
            const secondNodeLoc = earlier.second.loc!

            const firstNodeText = context.sourceCode.getText( earlier.first )
            const secondNodeText = context.sourceCode.getText( earlier.second )

            return [
              fixer.replaceTextRange( [ firstNodeLoc.start.offset, firstNodeLoc.end.offset ], secondNodeText ),
              fixer.replaceTextRange( [ secondNodeLoc.start.offset, secondNodeLoc.end.offset ], firstNodeText ),
            ]
          },
        })
      },
    }
  },
})
