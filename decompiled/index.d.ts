import [object Object];

interface CompilerOptions {
  modules?: ModuleOptions[];
  directives?: Record<string, DirectiveFunction>;
  preserveWhitespace?: boolean;
  whitespace?: "preserve" | "condense";
  outputSourceRange?: any;
}
interface CompilerOptionsWithSourceRange {
  outputSourceRange: true;
}
interface ErrorWithRange {
  msg: string;
  start: number;
  end: number;
}
interface CompiledResult<ErrorType> {
  ast: ASTElement | undefined;
  render: string;
  staticRenderFns: string[];
  errors: ErrorType[];
  tips: ErrorType[];
}
interface CompiledResultFunctions {
  render: function;
  staticRenderFns: (function)[];
}
interface ModuleOptions {
  preTransformNode: function;
  transformNode: function;
  postTransformNode: function;
  genData: function;
  transformCode?: function;
  staticKeys?: string[];
}
interface ASTModifiers {
}
interface ASTIfCondition {
  exp: string | undefined;
  block: ASTElement;
}
interface ASTElementHandler {
  value: string;
  params?: any[];
  modifiers: ASTModifiers | undefined;
}
interface ASTElementHandlers {
}
interface ASTDirective {
  name: string;
  rawName: string;
  value: string;
  arg: string | undefined;
  modifiers: ASTModifiers | undefined;
}
interface ASTElement {
  type: 1;
  tag: string;
  attrsList: object[];
  attrsMap: Record<string, any>;
  parent: ASTElement | undefined;
  children: ASTNode[];
  processed?: true;
  static?: boolean;
  staticRoot?: boolean;
  staticInFor?: boolean;
  staticProcessed?: boolean;
  hasBindings?: boolean;
  text?: string;
  attrs?: object[];
  props?: object[];
  plain?: boolean;
  pre?: true;
  ns?: string;
  component?: string;
  inlineTemplate?: true;
  transitionMode?: string | null;
  slotName?: string;
  slotTarget?: string;
  slotScope?: string;
  scopedSlots?: Record<string, ASTElement>;
  ref?: string;
  refInFor?: boolean;
  if?: string;
  ifProcessed?: boolean;
  elseif?: string;
  else?: true;
  ifConditions?: ASTIfCondition[];
  for?: string;
  forProcessed?: boolean;
  key?: string;
  alias?: string;
  iterator1?: string;
  iterator2?: string;
  staticClass?: string;
  classBinding?: string;
  staticStyle?: string;
  styleBinding?: string;
  events?: ASTElementHandlers;
  nativeEvents?: ASTElementHandlers;
  transition?: string | true;
  transitionOnAppear?: boolean;
  model?: object;
  directives?: ASTDirective[];
  forbidden?: true;
  once?: true;
  onceProcessed?: boolean;
  wrapData?: function;
  wrapListeners?: function;
  ssrOptimizability?: SSROptimizability;
}
interface ASTExpression {
  type: 2;
  expression: string;
  text: string;
  tokens: (string | Record<string, any>)[];
  static?: boolean;
  ssrOptimizability?: SSROptimizability;
}
interface ASTText {
  type: 3;
  text: string;
  static?: boolean;
  isComment?: boolean;
  ssrOptimizability?: SSROptimizability;
}
interface SFCParserOptions {
  pad?: true | "line" | "space";
  deindent?: boolean;
}
interface SFCBlock {
  type: string;
  content: string;
  attrs: Record<string, string>;
  start?: number;
  end?: number;
  lang?: string;
  src?: string;
  scoped?: boolean;
  module?: string | boolean;
}
interface SFCDescriptor {
  template: SFCBlock | undefined;
  script: SFCBlock | undefined;
  styles: SFCBlock[];
  customBlocks: SFCBlock[];
}
type DirectiveFunction = function;
type SSROptimizability = 0 | 1 | 2 | 3 | 4;
type ASTNode = ASTElement | ASTText | ASTExpression;

export [object Object];
export [object Object];
export [object Object];
export [object Object];
export [object Object];
export [object Object];
export [object Object];
export [object Object];
export [object Object];
export [object Object];
export [object Object];
export [object Object];
