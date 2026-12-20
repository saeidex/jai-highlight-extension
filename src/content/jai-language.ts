import type {ShjGrammar} from '@speed-highlight/core'

export const jaiGrammar: ShjGrammar = [
  {match: /\/\/[^\n]*/g, type: 'cmnt'},
  {expand: 'str'},
  {expand: 'num'},
  {match: /\b(?:true|false|null)\b/g, type: 'bool'},
  {match: /\b(?:auto|break|case|cast|catch|continue|defer|else|enum|for|if|inline|interface|loop|match|module|of|operator|overload|package|polymorphic|remove|return|struct|switch|type|union|using|where|while|with)\b/g, type: 'kwd'},
  {match: /\b(?:bool|code|f16|f32|f64|int|i8|i16|i32|i64|s8|s16|s32|s64|string|type_info|u8|u16|u32|u64|uint|void)\b/g, type: 'type'},
  {match: /\b[A-Za-z_]\w*(?=\s*\()/g, type: 'func'},
]

const jaiClues = /\b(?:#run|#load|#import|#foreign|#type|cast|polymorphic|defer|using|i[0-9]+|u[0-9]+|s[0-9]+)\b/
const jaiDeclarations = /^\s*(?:[A-Za-z_]\w*\s*::|[A-Za-z_]\w*\s*:=|[A-Za-z_]\w*\s*:\s*(?:[A-Za-z_]\w*|\[))/m

export function looksLikeJai(source: string): boolean {
  return jaiClues.test(source) || jaiDeclarations.test(source)
}
