import [object Object];

interface ParseErrorSpecification<ErrorDetails> {
  code: ParseErrorCode;
  reasonCode: string;
  syntaxPlugin?: SyntaxPlugin;
  missingPlugin?: string | string[];
  loc: Position;
  details: ErrorDetails;
  pos: number;
}
interface DecoratorsPluginOptions {
  decoratorsBeforeExport?: boolean;
  allowCallParenthesized?: boolean;
}
interface PipelineOperatorPluginOptions {
  proposal: TSConditionalType;
  topicToken?: "%" | "#" | "@@" | "^^" | "^";
}
interface RecordAndTuplePluginOptions {
  syntaxType: "bar" | "hash";
}
interface TypeScriptPluginOptions {
  dts?: boolean;
  disallowAmbiguousJSXLike?: boolean;
}
interface Options {
  allowImportExportEverywhere?: boolean;
  allowAwaitOutsideFunction?: boolean;
  allowReturnOutsideFunction?: boolean;
  allowNewTargetOutsideFunction?: boolean;
  allowSuperOutsideMethod?: boolean;
  allowUndeclaredExports?: boolean;
  allowYieldOutsideFunction?: boolean;
  annexB?: boolean;
  attachComment?: boolean;
  errorRecovery?: boolean;
  sourceType?: SourceType;
  sourceFilename?: string;
  startIndex?: number;
  startLine?: number;
  startColumn?: number;
  plugins?: Plugin[];
  strictMode?: boolean;
  ranges?: boolean;
  tokens?: boolean;
  createParenthesizedExpressions?: boolean;
  createImportExpressions?: boolean;
}
type SyntaxPlugin = "flow" | "typescript" | "jsx" | "pipelineOperator" | "placeholders";
type ParseErrorCode = "BABEL_PARSER_SYNTAX_ERROR" | "BABEL_PARSER_SOURCETYPE_MODULE_REQUIRED";
type ParseError$1 = SyntaxError & ParseErrorSpecification<ErrorDetails>;
type BABEL_8_BREAKING = false;
type IF_BABEL_7 = TSConditionalType;
type Plugin$1 = "asyncDoExpressions" | IF_BABEL_7<"asyncGenerators"> | IF_BABEL_7<"bigInt"> | IF_BABEL_7<"classPrivateMethods"> | IF_BABEL_7<"classPrivateProperties"> | IF_BABEL_7<"classProperties"> | IF_BABEL_7<"classStaticBlock"> | IF_BABEL_7<"decimal"> | "decorators-legacy" | "deferredImportEvaluation" | "decoratorAutoAccessors" | "destructuringPrivate" | "deprecatedImportAssert" | "doExpressions" | IF_BABEL_7<"dynamicImport"> | IF_BABEL_7<"explicitResourceManagement"> | "exportDefaultFrom" | IF_BABEL_7<"exportNamespaceFrom"> | "flow" | "flowComments" | "functionBind" | "functionSent" | "importMeta" | "jsx" | IF_BABEL_7<"jsonStrings"> | IF_BABEL_7<"logicalAssignment"> | IF_BABEL_7<"importAssertions"> | IF_BABEL_7<"importReflection"> | "moduleBlocks" | IF_BABEL_7<"moduleStringNames"> | IF_BABEL_7<"nullishCoalescingOperator"> | IF_BABEL_7<"numericSeparator"> | IF_BABEL_7<"objectRestSpread"> | IF_BABEL_7<"optionalCatchBinding"> | IF_BABEL_7<"optionalChaining"> | "partialApplication" | "placeholders" | IF_BABEL_7<"privateIn"> | IF_BABEL_7<"regexpUnicodeSets"> | "sourcePhaseImports" | "throwExpressions" | IF_BABEL_7<"topLevelAwait"> | "v8intrinsic" | TSIndexedAccessType;
type ParserPluginWithOptions = TSTupleType | TSTupleType | TSTupleType | IF_BABEL_7<TSTupleType> | IF_BABEL_7<TSTupleType> | TSTupleType | TSTupleType | TSTupleType | TSTupleType | TSTupleType;
type PluginConfig = Plugin$1 | ParserPluginWithOptions;
type FlowPluginOptions = TSConditionalType;
type Plugin = PluginConfig;
type SourceType = "script" | "commonjs" | "module" | "unambiguous";
type ParserOptions = Partial<Options>;
type ParseError = ParseError$1<object>;
type ParseResult = Result & object;
class Position {
  constructor() {
    // 构造函数实现
  }

  line: number;
  column: number;
  index: number;

}
