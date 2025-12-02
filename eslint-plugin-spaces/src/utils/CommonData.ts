import { RuleContext, SourceCode } from "@typescript-eslint/utils/ts-eslint"

export type PreRequiredData = {
  context: RuleContext<string, unknown[]>
  code: SourceCode
  insertSpaces: boolean
}

export const messages = {
  messagesForParens: {
    missingSpaceStart: `Missing space after parens open`,
    missingSpaceEnd: `Missing space before parens close`,
    undesirableSpaceStart: `Undesirable space after parens open`,
    undesirableSpaceEnd: `Undesirable space before parens close`,
    undesirableSpaceInParens: `Undesirable space between parens without params`,
  },
  messagesForSemi: {
    missingSpaceAfterFirstSemi: `Missing spaces (2 or more) after first loop semicolon`,
    missingSpaceAfterSecondSemi: `Missing spaces (2 or more) after second loop semicolon`,
  },
  messagesForJsx: {
    missingSpaceStart: `Missing space after tag open`,
    missingSpaceEnd: `Missing space before tag close`,
    undesirableSpaceStart: `Undesirable space after tag open`,
    undesirableSpaceEnd: `Undesirable space before tag close`,
  },
}
