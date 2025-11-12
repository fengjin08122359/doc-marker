const fs = require('fs');
const path = require('path');
const chalk = require('chalk');
const parser = require('@babel/parser');
const traverse = require('@babel/traverse').default;
const TsFileParser = require('./ts-parser');
const compiler = require('vue-template-compiler');

class VueParser {
  constructor() {
    this.components = [];
    this.tsParser = new TsFileParser();
  }

  /**
   * 获取目录下所有Vue文件
   * @param {string} dir 目录路径
   * @returns {string[]} Vue文件路径数组
   */
  getVueFiles(dir) {
    let results = [];
    if (!fs.existsSync(dir)) return results;
    
    const list = fs.readdirSync(dir);
    list.forEach(file => {
      file = path.resolve(dir, file);
      const stat = fs.statSync(file);
      if (stat && stat.isDirectory()) {
        results = results.concat(this.getVueFiles(file));
      } else {
        if (path.extname(file) === '.vue') {
          results.push(file);
        }
      }
    });
    
    return results;
  }

  /**
   * 获取目录下所有JS文件
   * @param {string} dir 目录路径
   * @returns {string[]} JS文件路径数组
   */
  getJsFiles(dir) {
    let results = [];
    if (!fs.existsSync(dir)) return results;
    
    const list = fs.readdirSync(dir);
    list.forEach(file => {
      file = path.resolve(dir, file);
      const stat = fs.statSync(file);
      if (stat && stat.isDirectory()) {
        results = results.concat(this.getJsFiles(file));
      } else {
        if (path.extname(file) === '.js') {
          results.push(file);
        }
      }
    });
    
    return results;
  }

  /**
   * 提取代码片段
   * @param {string} sourceCode 源代码
   * @param {Object} node AST节点
   * @returns {string} 代码片段
   */
  extractCodeSnippet(sourceCode, node) {
    try {
      if (!node || !node.start || !node.end) {
        return '{\n  // 函数体内容\n}';
      }
      
      const lines = sourceCode.split('\n');
      let startLine = 0;
      let charCount = 0;
      
      for (let i = 0; i < lines.length; i++) {
        if (charCount + lines[i].length + 1 > node.start) {
          startLine = i;
          break;
        }
        charCount += lines[i].length + 1;
      }
      
      let endLine = startLine;
      charCount = 0;
      for (let i = 0; i < lines.length; i++) {
        if (charCount + lines[i].length + 1 > node.end) {
          endLine = i;
          break;
        }
        charCount += lines[i].length + 1;
      }
      
      const snippet = lines.slice(startLine, endLine + 1).join('\n');
      return snippet || '{\n  // 函数体内容\n}';
    } catch (error) {
      return '{\n  // 函数体内容\n}';
    }
  }

  /**
   * 解析Vue文件
   * @param {string} filePath 文件路径
   * @returns {Object|null} 解析结果
   */
  parseVueFile(filePath) {
    try {
      const content = fs.readFileSync(filePath, 'utf-8');
      const parsed = compiler.parseComponent(content);
      const fileName = path.basename(filePath, '.vue');
      
      const componentInfo = {
        name: fileName,
        filePath: filePath,
        description: '',
        props: [],
        data: [],
        methods: [],
        computed: [],
        emits: [],
        composables: []
      };
      
      // 解析<script>部分
      if (parsed.script) {
        const scriptContent = parsed.script.content;
        const ast = parser.parse(scriptContent, {
          sourceType: 'module',
          plugins: ['jsx', 'typescript', 'decorators-legacy', 'classProperties']
        });
        
        // 遍历AST提取信息
        traverse(ast, {
          // 处理defineProps
          CallExpression: (path) => {
            if (path.node.callee.name === 'defineProps' || 
                (path.node.callee.object && path.node.callee.object.name === 'props')) {
              // 简化处理props
              componentInfo.props.push({
                name: 'props',
                type: 'object',
                required: false
              });
            }
            
            // 处理defineEmits
            if (path.node.callee.name === 'defineEmits') {
              componentInfo.emits.push('emits');
            }
          },
          
          // 处理ref, reactive, computed
          VariableDeclarator: (path) => {
            if (path.node.init) {
              if (path.node.init.callee && path.node.init.callee.name === 'ref') {
                componentInfo.data.push({
                  name: path.node.id.name,
                  type: 'ref'
                });
              } else if (path.node.init.callee && path.node.init.callee.name === 'reactive') {
                componentInfo.data.push({
                  name: path.node.id.name,
                  type: 'reactive'
                });
              } else if (path.node.init.callee && path.node.init.callee.name === 'computed') {
                componentInfo.computed.push({
                  name: path.node.id.name,
                  type: 'computed'
                });
              }
            }
          },
          
          // 处理函数声明
          FunctionDeclaration: (path) => {
            componentInfo.methods.push({
              name: path.node.id.name,
              type: 'function',
              body: this.extractCodeSnippet(scriptContent, path.node.body)
            });
          },
          
          // 处理箭头函数
          VariableDeclarator: (path) => {
            if (path.node.init && path.node.init.type === 'ArrowFunctionExpression') {
              componentInfo.methods.push({
                name: path.node.id.name,
                type: 'arrow-function',
                body: this.extractCodeSnippet(scriptContent, path.node.init.body)
              });
            }
          }
        });
      }
      
      // 解析<script setup>部分
      if (parsed.scriptSetup) {
        const scriptSetupContent = parsed.scriptSetup.content;
        // 可以添加对<script setup>的特殊处理
      }
      
      return componentInfo;
    } catch (error) {
      console.error(chalk.red(`解析文件失败: ${filePath}`), error.message);
      return null;
    }
  }

  /**
   * 解析JS文件
   * @param {string} filePath 文件路径
   * @returns {Object|null} 解析结果
   */
  parseJsFile(filePath) {
    try {
      const code = fs.readFileSync(filePath, 'utf-8');
      const ast = parser.parse(code, {
        sourceType: 'module',
        plugins: ['jsx', 'typescript', 'decorators-legacy', 'classProperties']
      });
      
      const fileName = path.basename(filePath, '.js');
      const jsInfo = {
        name: fileName,
        filePath: filePath,
        description: '',
        functions: [],
        classes: [],
        variables: []
      };
      
      // 遍历AST提取信息
      traverse(ast, {
        FunctionDeclaration: (path) => {
          const func = {
            name: path.node.id ? path.node.id.name : 'anonymous',
            params: path.node.params.map(param => {
              return {
                name: param.name || param.left?.name || 'param',
                type: 'any'
              };
            }),
            returnType: 'any',
            body: '{\n  // 函数体内容\n}' // 简化处理
          };
          
          jsInfo.functions.push(func);
        },
        
        VariableDeclarator: (path) => {
          if (path.parent.kind === 'const' || path.parent.kind === 'let' || path.parent.kind === 'var') {
            const varInfo = {
              name: path.node.id.name,
              kind: path.parent.kind,
              init: path.node.init ? path.node.init.type : null
            };
            
            jsInfo.variables.push(varInfo);
          }
        },
        
        ClassDeclaration: (path) => {
          const classInfo = {
            name: path.node.id.name,
            methods: []
          };
          
          // 提取类方法
          path.node.body.body.forEach(method => {
            if (method.type === 'ClassMethod') {
              classInfo.methods.push({
                name: method.key.name,
                kind: method.kind, // constructor, method, get, set
                static: method.static
              });
            }
          });
          
          jsInfo.classes.push(classInfo);
        }
      });
      
      return jsInfo;
    } catch (error) {
      console.error(chalk.red(`解析JS文件失败 ${filePath}:`), error.message);
      return null;
    }
  }

  /**
   * 生成知识库JSON文件
   * @param {string} outputDir 输出目录
   * @param {string} inputDir 输入目录
   */
  generateKnowledgeBase(outputDir, inputDir = '.') {
    const srcDir = path.resolve(inputDir);
    const vueFiles = this.getVueFiles(srcDir);
    
    console.log(chalk.blue(`找到 ${vueFiles.length} 个Vue文件`));
    
    vueFiles.forEach(filePath => {
      const componentInfo = this.parseVueFile(filePath);
      if (componentInfo) {
        this.components.push(componentInfo);
        
        // 保存单个组件的JSON文件
        const outputPath = path.join(outputDir, `${componentInfo.name}.json`);
        fs.writeFileSync(outputPath, JSON.stringify(componentInfo, null, 2));
        console.log(chalk.green(`已生成: ${path.basename(outputPath)}`));
      }
    });
    
    // 处理JS文件
    const jsFiles = this.getJsFiles(srcDir);
    console.log(chalk.blue(`找到 ${jsFiles.length} 个JS文件`));
    
    jsFiles.forEach(filePath => {
      const jsInfo = this.parseJsFile(filePath);
      if (jsInfo) {
        // 保存单个JS文件的JSON文件
        const fileName = path.basename(filePath, '.js');
        const outputPath = path.join(outputDir, `${fileName}.js.json`);
        fs.writeFileSync(outputPath, JSON.stringify(jsInfo, null, 2));
        console.log(chalk.green(`已生成: ${path.basename(outputPath)}`));
      }
    });
    
    // 解析TS文件
    this.tsParser.generateKnowledgeBase(outputDir, inputDir);
    
    // 保存完整的知识库
    const knowledgeBasePath = path.join(outputDir, 'knowledge-base.json');
    fs.writeFileSync(knowledgeBasePath, JSON.stringify(this.components, null, 2));
    console.log(chalk.green('完整知识库已生成: knowledge-base.json'));
    
    return this.components;
  }
}

module.exports = VueParser;