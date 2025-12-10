import { ESLintUtils } from "@typescript-eslint/utils"
import { CSSRuleDefinition, CSSRuleDefinitionTypeOptions, CSSSyntaxElement } from "@eslint/css/types"

export type CssNode = CSSSyntaxElement

type MessageId = string
type Option = unknown

type JsRule<Options extends Option[], MessageIds extends MessageId> = ESLintUtils.RuleWithMetaAndName<Options, MessageIds, unknown>

type CssOptions = CSSRuleDefinitionTypeOptions[`RuleOptions`]
type CssMessageIds = CSSRuleDefinitionTypeOptions[`MessageIds`]
type CssRuleDef<Options extends CssOptions, MessageIds extends CssMessageIds> = CSSRuleDefinition<{ RuleOptions: Options, MessageIds: MessageIds }>
type CssContext<Options extends CssOptions, MessageIds extends CssMessageIds> = Parameters<CssRuleDef<Options, MessageIds>[`create`]>[0]
type CssRule<Options extends CssOptions, MessageIds extends CssMessageIds> = Readonly<
  | Omit<JsRule<Options, MessageIds>, `create`>
  & { create: (context:CssContext<Options, MessageIds>, defaultOptions:Options) => ReturnType<CSSRuleDefinition[`create`]> }
>

export default function getCssRuleCreator( urlCreator:(name:string) => string ) {
  return function createNamedRule<Options extends CssOptions, MessageIds extends CssMessageIds>({ name, meta, defaultOptions, create }:CssRule<Options, MessageIds>) {
    return {
      meta: {
        ...meta,
        docs: {
          ...meta.docs,
          url: urlCreator( name ),
        },
      },
      create( context:CssContext<Options, MessageIds> ) {
        return create( context, structuredClone( defaultOptions ) )
      },
    }
  }
}
