#!/usr/bin/env node

const fs = require('fs');
const path = require('path');
const VueDecompiler = require('./vue-decompiler');
const TSDecompiler = require('./ts-decompiler');

class Decompiler {
  /**
   * 反编译JSON文件为源代码文件
   * @param {string} jsonFilePath JSON文件路径
   * @param {string} outputDir 输出目录
   */
  static decompile(jsonFilePath, outputDir = './decompiled') {
    try {
      // 检查文件是否存在
      if (!fs.existsSync(jsonFilePath)) {
        console.error(`文件不存在: ${jsonFilePath}`);
        return null;
      }
      
      // 读取JSON文件
      const jsonData = JSON.parse(fs.readFileSync(jsonFilePath, 'utf-8'));
      
      // 根据文件扩展名判断类型
      if (jsonFilePath.endsWith('.vue.json') || 
          (jsonData.name && jsonData.name.includes('Component')) ||
          jsonData.props || 
          jsonData.data || 
          jsonData.methods) {
        // Vue组件
        return VueDecompiler.decompile(jsonFilePath, outputDir);
      } else if (jsonFilePath.endsWith('.ts.json')) {
        // TypeScript模块
        return TSDecompiler.decompile(jsonFilePath, outputDir);
      } else if (jsonFilePath.endsWith('.js.json')) {
        // JavaScript模块
        return this.decompileJs(jsonFilePath, outputDir);
      } else {
        console.error('无法识别的文件类型');
        return null;
      }
    } catch (error) {
      console.error('反编译失败:', error.message);
      return null;
    }
  }
  
  /**
   * 反编译JavaScript JSON文件
   * @param {string} jsonFilePath JSON文件路径
   * @param {string} outputDir 输出目录
   */
  static decompileJs(jsonFilePath, outputDir = './decompiled') {
    try {
      // 读取JSON文件
      const jsonData = JSON.parse(fs.readFileSync(jsonFilePath, 'utf-8'));
      
      // 创建输出目录
      if (!fs.existsSync(outputDir)) {
        fs.mkdirSync(outputDir, { recursive: true });
      }
      
      // 生成JS文件内容
      const jsContent = this.generateJsContent(jsonData);
      
      // 写入文件，使用.js扩展名而不是.ts
      const fileName = path.basename(jsonFilePath, '.js.json');
      const outputFilePath = path.join(outputDir, `${fileName}.js`);
      fs.writeFileSync(outputFilePath, jsContent);
      
      console.log(`成功反编译: ${outputFilePath}`);
      return outputFilePath;
    } catch (error) {
      console.error('反编译失败:', error.message);
      return null;
    }
  }
  
  /**
   * 根据JSON数据生成JS文件内容
   * @param {Object} data JSON数据
   * @returns {string} JS文件内容
   */
  static generateJsContent(data) {
    let content = '';
    
    // 添加变量声明
    if (data.variables && data.variables.length > 0) {
      data.variables.forEach(variable => {
        content += `${variable.kind} ${variable.name}`;
        if (variable.init) {
          content += ` = ${variable.init}`;
        }
        content += ';\n';
      });
      content += '\n';
    }
    
    // 添加类定义
    if (data.classes && data.classes.length > 0) {
      data.classes.forEach(classItem => {
        content += `class ${classItem.name} {\n`;
        
        // 添加类方法
        if (classItem.methods && classItem.methods.length > 0) {
          classItem.methods.forEach(method => {
            if (method.kind === 'constructor') {
              content += `  constructor() {\n    // 构造函数实现\n  }\n\n`;
            } else {
              const staticKeyword = method.static ? 'static ' : '';
              content += `  ${staticKeyword}${method.name}() {\n    // 方法实现\n  }\n\n`;
            }
          });
        } else {
          // 如果没有方法，添加默认构造函数
          content += `  constructor() {\n    // 构造函数实现\n  }\n\n`;
        }
        
        content += '}\n\n';
      });
    }
    
    // 添加函数定义
    if (data.functions && data.functions.length > 0) {
      data.functions.forEach(func => {
        content += `function ${func.name}(${func.params.map(p => p.name).join(', ')}) ${func.body}\n\n`;
      });
    }
    
    return content;
  }
  
  /**
   * 批量反编译目录中的所有JSON文件
   * @param {string} inputDir JSON文件目录
   * @param {string} outputDir 输出目录
   */
  static decompileDirectory(inputDir, outputDir = './decompiled') {
    try {
      // 检查输入目录是否存在
      if (!fs.existsSync(inputDir)) {
        console.error(`目录不存在: ${inputDir}`);
        return;
      }
      
      // 创建输出目录
      if (!fs.existsSync(outputDir)) {
        fs.mkdirSync(outputDir, { recursive: true });
      }
      
      // 读取目录中的所有JSON文件
      const files = fs.readdirSync(inputDir)
        .filter(file => file.endsWith('.json'))
        .map(file => path.join(inputDir, file));
      
      console.log(`找到 ${files.length} 个JSON文件`);
      
      // 反编译每个文件
      const results = [];
      for (const file of files) {
        console.log(`正在处理: ${path.basename(file)}`);
        const result = this.decompile(file, outputDir);
        if (result) {
          results.push(result);
        }
      }
      
      console.log(`成功反编译 ${results.length} 个文件`);
      return results;
    } catch (error) {
      console.error('批量反编译失败:', error.message);
      return [];
    }
  }
}

// 主函数
async function main() {
  const args = process.argv.slice(2);
  if (args.length < 1) {
    console.log('用法: node decompiler.js <json文件路径|目录路径> [输出目录]');
    console.log('示例:');
    console.log('  node decompiler.js knowledge-base/DefineComponentSetup.json');
    console.log('  node decompiler.js knowledge-base ./decompiled');
    process.exit(1);
  }
  
  const inputPath = args[0];
  const outputDir = args[1] || './decompiled';
  
  const stat = fs.statSync(inputPath);
  if (stat.isFile()) {
    Decompiler.decompile(inputPath, outputDir);
  } else if (stat.isDirectory()) {
    Decompiler.decompileDirectory(inputPath, outputDir);
  } else {
    console.error('无效的输入路径');
    process.exit(1);
  }
}

// 如果直接运行此文件，则执行主函数
if (require.main === module) {
  main();
}

module.exports = Decompiler;