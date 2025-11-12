const fs = require('fs');
const path = require('path');
const babelParser = require('@babel/parser');
const traverse = require('@babel/traverse').default;
const chalk = require('chalk');

/**
 * 解析TypeScript文件并提取信息用于AI知识库
 */
class TsFileParser {
  constructor() {
    this.modules = [];
  }

  /**
   * 获取目录下所有TS文件
   * @param {string} dirPath 目录路径
   * @returns {string[]} TS文件路径数组
   */
  getTsFiles(dirPath) {
    try {
      const files = [];
      
      // 检查路径是文件还是目录
      const stat = fs.statSync(dirPath);
      if (stat.isFile() && (dirPath.endsWith('.ts') || dirPath.endsWith('.tsx'))) {
        files.push(dirPath);
      } else if (stat.isDirectory()) {
        const items = fs.readdirSync(dirPath);
        items.forEach(item => {
          const fullPath = path.join(dirPath, item);
          if (fs.statSync(fullPath).isDirectory()) {
            files.push(...this.getTsFiles(fullPath));
          } else if (item.endsWith('.ts') || item.endsWith('.tsx')) {
            files.push(fullPath);
          }
        });
      }
      
      return files;
    } catch (error) {
      console.error(chalk.red('获取TS文件时出错:'), error.message);
      return [];
    }
  }

  /**
   * 解析单个TS文件
   * @param {string} filePath TS文件路径
   * @returns {Object} 解析后的模块信息
   */
  parseTsFile(filePath) {
    try {
      const content = fs.readFileSync(filePath, 'utf-8');
      const fileName = path.basename(filePath, path.extname(filePath));
      
      const moduleInfo = {
        name: fileName,
        filePath: filePath,
        description: '',
        interfaces: [],
        types: [],
        classes: [],
        functions: [],
        enums: [],
        imports: [],
        exports: []
      };

      // 解析TS文件
      this.parseTypescript(content, moduleInfo);
      
      return moduleInfo;
    } catch (error) {
      console.error(chalk.red(`解析TS文件失败: ${filePath}`), error.message);
      return null;
    }
  }

  /**
   * 解析TypeScript代码
   * @param {string} tsContent TypeScript代码内容
   * @param {Object} moduleInfo 模块信息对象
   */
  parseTypescript(tsContent, moduleInfo) {
    try {
      const ast = babelParser.parse(tsContent, {
        sourceType: 'module',
        plugins: [
          'typescript',
          'decorators-legacy',
          'classProperties'
        ]
      });

      traverse(ast, {
        // 提取导入信息
        ImportDeclaration: (path) => {
          const importInfo = {
            source: path.node.source.value,
            specifiers: []
          };
          
          path.node.specifiers.forEach(spec => {
            if (spec.type === 'ImportSpecifier') {
              importInfo.specifiers.push({
                type: 'named',
                imported: spec.imported?.name || spec.local.name,
                local: spec.local.name
              });
            } else if (spec.type === 'ImportDefaultSpecifier') {
              importInfo.specifiers.push({
                type: 'default',
                local: spec.local.name
              });
            } else if (spec.type === 'ImportNamespaceSpecifier') {
              importInfo.specifiers.push({
                type: 'namespace',
                local: spec.local.name
              });
            }
          });
          
          moduleInfo.imports.push(importInfo);
        },

        // 提取导出信息
        ExportNamedDeclaration: (path) => {
          if (path.node.declaration) {
            this.extractDeclaration(path.node.declaration, moduleInfo);
          }
          
          // 处理重新导出
          if (path.node.source) {
            moduleInfo.exports.push({
              type: 're-export',
              source: path.node.source.value
            });
          }
        },

        ExportDefaultDeclaration: (path) => {
          moduleInfo.exports.push({
            type: 'default',
            declaration: path.node.declaration?.type || 'unknown'
          });
        },

        // 提取接口
        TSInterfaceDeclaration: (path) => {
          const interfaceInfo = {
            name: path.node.id.name,
            properties: []
          };

          // 处理泛型参数
          if (path.node.typeParameters) {
            interfaceInfo.typeParameters = path.node.typeParameters.params.map(param => param.name);
          }

          if (path.node.body && path.node.body.type === 'TSInterfaceBody') {
            path.node.body.body.forEach(prop => {
              if (prop.type === 'TSPropertySignature') {
                interfaceInfo.properties.push({
                  name: prop.key.name,
                  type: this.getTypeAnnotation(prop.typeAnnotation),
                  optional: !!prop.optional
                });
              }
            });
          }

          moduleInfo.interfaces.push(interfaceInfo);
        },

        // 提取类型别名
        TSTypeAliasDeclaration: (path) => {
          const typeInfo = {
            name: path.node.id.name,
            type: this.getTypeAnnotation(path.node.typeAnnotation)
          };

          // 处理泛型参数
          if (path.node.typeParameters) {
            typeInfo.typeParameters = path.node.typeParameters.params.map(param => param.name);
          }

          moduleInfo.types.push(typeInfo);
        },

        // 提取枚举
        TSEnumDeclaration: (path) => {
          const enumInfo = {
            name: path.node.id.name,
            members: []
          };

          path.node.members.forEach(member => {
            enumInfo.members.push({
              name: member.id.name,
              value: member.initializer?.value
            });
          });

          moduleInfo.enums.push(enumInfo);
        },

        // 提取类
        ClassDeclaration: (path) => {
          const classInfo = {
            name: path.node.id?.name || 'AnonymousClass',
            methods: [],
            properties: []
          };

          path.node.body.body.forEach(element => {
            if (element.type === 'ClassMethod') {
              classInfo.methods.push({
                name: element.key.name,
                kind: element.kind, // constructor, method, get, set
                accessibility: element.accessibility || 'public'
              });
            } else if (element.type === 'ClassProperty') {
              classInfo.properties.push({
                name: element.key.name,
                type: this.getTypeAnnotation(element.typeAnnotation),
                accessibility: element.accessibility || 'public'
              });
            }
          });

          moduleInfo.classes.push(classInfo);
        },

        // 提取函数
        FunctionDeclaration: (path) => {
          const functionInfo = {
            name: path.node.id?.name || 'anonymous',
            params: [],
            returnType: this.getTypeAnnotation(path.node.returnType),
            body: '' // 添加函数体内容
          };

          // 获取函数体内容
          if (path.node.body && path.node.body.type === 'BlockStatement') {
            // 简化处理：记录函数体的大致内容
            functionInfo.body = this.extractCodeSnippet(path.node.body, moduleInfo.filePath);
          }

          path.node.params.forEach(param => {
            if (param.type === 'Identifier') {
              functionInfo.params.push({
                name: param.name,
                type: this.getTypeAnnotation(param.typeAnnotation),
                optional: !!param.optional
              });
            } else if (param.type === 'ObjectPattern') {
              // 处理对象解构参数
              functionInfo.params.push({
                name: 'object pattern',
                type: 'object',
                properties: param.properties?.map(prop => ({
                  name: prop.key.name,
                  type: this.getTypeAnnotation(prop.value.typeAnnotation)
                })) || []
              });
            } else if (param.type === 'ArrayPattern') {
              // 处理数组解构参数
              functionInfo.params.push({
                name: 'array pattern',
                type: 'array'
              });
            }
          });

          moduleInfo.functions.push(functionInfo);
        },

        // 提取箭头函数
        ArrowFunctionExpression: (path) => {
          // 只处理有标识符的箭头函数
          if (path.parent.type === 'VariableDeclarator') {
            const functionInfo = {
              name: path.parent.id.name,
              params: [],
              returnType: this.getTypeAnnotation(path.node.returnType),
              type: 'arrow-function',
              body: '' // 添加函数体内容
            };

            // 获取函数体内容
            if (path.node.body) {
              functionInfo.body = this.extractCodeSnippet(path.node.body, moduleInfo.filePath);
            }

            path.node.params.forEach(param => {
              if (param.type === 'Identifier') {
                functionInfo.params.push({
                  name: param.name,
                  type: this.getTypeAnnotation(param.typeAnnotation),
                  optional: !!param.optional
                });
              }
            });

            // 查找函数所在的变量声明，添加到functions中
            const existingIndex = moduleInfo.functions.findIndex(f => f.name === functionInfo.name);
            if (existingIndex >= 0) {
              moduleInfo.functions[existingIndex] = functionInfo;
            } else {
              moduleInfo.functions.push(functionInfo);
            }
          }
        }

      });
    } catch (error) {
      console.error(chalk.yellow(`解析TS内容失败: ${moduleInfo.filePath}`), error.message);
    }
  }

  /**
   * 提取声明信息
   */
  extractDeclaration(declaration, moduleInfo) {
    switch (declaration.type) {
      case 'VariableDeclaration':
        declaration.declarations.forEach(declarator => {
          moduleInfo.exports.push({
            type: 'variable',
            name: declarator.id.name,
            kind: declaration.kind // var, let, const
          });
        });
        break;
      case 'FunctionDeclaration':
        moduleInfo.exports.push({
          type: 'function',
          name: declaration.id?.name || 'anonymous'
        });
        break;
      case 'ClassDeclaration':
        moduleInfo.exports.push({
          type: 'class',
          name: declaration.id?.name
        });
        break;
      case 'TSEnumDeclaration':
        moduleInfo.exports.push({
          type: 'enum',
          name: declaration.id.name
        });
        break;
      case 'TSInterfaceDeclaration':
        moduleInfo.exports.push({
          type: 'interface',
          name: declaration.id.name
        });
        break;
      case 'TSTypeAliasDeclaration':
        moduleInfo.exports.push({
          type: 'type',
          name: declaration.id.name
        });
        break;
    }
  }

  /**
   * 获取类型注解字符串
   */
  getTypeAnnotation(typeAnnotation) {
    if (!typeAnnotation) return 'any';
    
    // 处理TypeScript特定的类型注解
    switch (typeAnnotation.type) {
      case 'TSTypeAnnotation':
        return this.getTypeAnnotation(typeAnnotation.typeAnnotation);
      case 'TSStringKeyword':
        return 'string';
      case 'TSNumberKeyword':
        return 'number';
      case 'TSBooleanKeyword':
        return 'boolean';
      case 'TSVoidKeyword':
        return 'void';
      case 'TSUndefinedKeyword':
        return 'undefined';
      case 'TSNullKeyword':
        return 'null';
      case 'TSAnyKeyword':
        return 'any';
      case 'TSUnknownKeyword':
        return 'unknown';
      case 'TSNeverKeyword':
        return 'never';
      case 'TSUnionType':
        return typeAnnotation.types.map(t => this.getTypeAnnotation(t)).join(' | ');
      case 'TSIntersectionType':
        return typeAnnotation.types.map(t => this.getTypeAnnotation(t)).join(' & ');
      case 'TSArrayType':
        return this.getTypeAnnotation(typeAnnotation.elementType) + '[]';
      case 'TSLiteralType':
        return typeof typeAnnotation.literal.value === 'string' 
          ? `"${typeAnnotation.literal.value}"` 
          : String(typeAnnotation.literal.value);
      case 'TSQualifiedName':
        return `${typeAnnotation.left.name}.${typeAnnotation.right.name}`;
      case 'Identifier':
        return typeAnnotation.name;
      case 'TSParenthesizedType':
        return `(${this.getTypeAnnotation(typeAnnotation.typeAnnotation)})`;
      case 'TSTypeReference':
        if (typeAnnotation.typeName) {
          let name = '';
          if (typeAnnotation.typeName.type === 'Identifier') {
            name = typeAnnotation.typeName.name;
          } else if (typeAnnotation.typeName.type === 'QualifiedName') {
            name = `${typeAnnotation.typeName.left.name}.${typeAnnotation.typeName.right.name}`;
          }
          
          // 处理泛型参数
          if (typeAnnotation.typeParameters && typeAnnotation.typeParameters.params) {
            const params = typeAnnotation.typeParameters.params.map(p => this.getTypeAnnotation(p)).join(', ');
            return `${name}<${params}>`;
          }
          return name;
        }
        return 'unknown';
      case 'TSTypeLiteral':
        // 简化处理对象字面量类型
        if (typeAnnotation.members) {
          return 'object';
        }
        return 'object';
      case 'TSFunctionType':
        return 'function';
      case 'TSObjectKeyword':
        return 'object';
      case 'TSArrayKeyword':
        return 'array';
      default:
        // 返回类型名称而不是"unknown"，提供更多有用信息
        return typeAnnotation.type || 'unknown';
    }
  }

  /**
   * 提取代码片段
   * @param {Object} node AST节点
   * @param {string} filePath 文件路径
   */
  extractCodeSnippet(node, filePath) {
    try {
      // 读取文件内容
      const fileContent = fs.readFileSync(filePath, 'utf-8');
      const lines = fileContent.split('\n');
      
      // 获取节点在源代码中的位置
      if (node.loc) {
        const startLine = node.loc.start.line - 1; // 0-based indexing
        const startColumn = node.loc.start.column;
        const endLine = node.loc.end.line - 1; // 0-based indexing
        const endColumn = node.loc.end.column;
        
        // 提取代码片段
        if (startLine === endLine) {
          // 单行代码
          return lines[startLine].substring(startColumn, endColumn);
        } else {
          // 多行代码
          const result = [];
          result.push(lines[startLine].substring(startColumn));
          for (let i = startLine + 1; i < endLine; i++) {
            result.push(lines[i]);
          }
          result.push(lines[endLine].substring(0, endColumn));
          return result.join('\n');
        }
      }
      return 'Function body content';
    } catch (error) {
      return 'Error extracting function body: ' + error.message;
    }
  }

  /**
   * 生成知识库JSON文件
   * @param {string} outputDir 输出目录
   * @param {string} inputDir 输入目录
   */
  generateKnowledgeBase(outputDir, inputDir = '.') {
    const srcDir = path.resolve(inputDir);
    const tsFiles = this.getTsFiles(srcDir);
    
    console.log(chalk.blue(`找到 ${tsFiles.length} 个TS文件`));
    
    tsFiles.forEach(filePath => {
      const moduleInfo = this.parseTsFile(filePath);
      if (moduleInfo) {
        this.modules.push(moduleInfo);
        
        // 保存单个模块的JSON文件
        const fileName = path.basename(filePath, path.extname(filePath));
        const outputPath = path.join(outputDir, `${fileName}.ts.json`);
        fs.writeFileSync(outputPath, JSON.stringify(moduleInfo, null, 2));
        console.log(chalk.green(`已生成: ${path.basename(outputPath)}`));
      }
    });
    
    // 保存完整的TS知识库
    const tsKnowledgeBasePath = path.join(outputDir, 'ts-knowledge-base.json');
    fs.writeFileSync(tsKnowledgeBasePath, JSON.stringify(this.modules, null, 2));
    console.log(chalk.green('完整TS知识库已生成: ts-knowledge-base.json'));
    
    return this.modules;
  }
}

module.exports = TsFileParser;