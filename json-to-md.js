#!/usr/bin/env node

const fs = require('fs');
const path = require('path');
const json2md = require('json2md');

class JsonToMdConverter {
  /**
   * 将JSON文件转换为Markdown格式
   * @param {string} jsonFilePath JSON文件路径
   * @param {string} outputDir 输出目录
   */
  static convert(jsonFilePath, outputDir = './markdown') {
    try {
      // 检查文件是否存在
      if (!fs.existsSync(jsonFilePath)) {
        console.error(`文件不存在: ${jsonFilePath}`);
        return null;
      }

      // 读取JSON文件
      const jsonData = JSON.parse(fs.readFileSync(jsonFilePath, 'utf-8'));

      // 创建输出目录
      if (!fs.existsSync(outputDir)) {
        fs.mkdirSync(outputDir, { recursive: true });
      }

      // 根据文件类型生成Markdown内容
      let mdContent;
      if (jsonFilePath.endsWith('.vue.json') || 
          (jsonData.name && jsonData.name.includes('Component')) ||
          jsonData.props || 
          jsonData.data || 
          jsonData.methods) {
        // Vue组件
        mdContent = this.generateVueComponentMd(jsonData);
      } else if (jsonFilePath.endsWith('.ts.json') || 
                 jsonData.interfaces || 
                 jsonData.functions) {
        // TypeScript模块
        mdContent = this.generateTsModuleMd(jsonData);
      } else if (jsonFilePath.endsWith('.js.json')) {
        // JavaScript模块
        mdContent = this.generateJsModuleMd(jsonData);
      } else {
        console.error('无法识别的文件类型');
        return null;
      }

      // 写入Markdown文件
      const fileName = path.basename(jsonFilePath, path.extname(jsonFilePath));
      const outputFilePath = path.join(outputDir, `${fileName}.md`);
      fs.writeFileSync(outputFilePath, mdContent);

      console.log(`成功生成Markdown文件: ${outputFilePath}`);
      return outputFilePath;
    } catch (error) {
      console.error('转换失败:', error.message);
      return null;
    }
  }

  /**
   * 生成Vue组件的Markdown内容
   * @param {Object} data Vue组件数据
   * @returns {string} Markdown内容
   */
  static generateVueComponentMd(data) {
    const md = [
      { h1: `Vue组件: ${data.name}` },
      { h2: "基本信息" },
      { ul: [
          `文件路径: ${data.filePath}`,
          `描述: ${data.description || '无'}`
        ]
      },
      
      { h2: "Props" },
      ...(data.props && data.props.length > 0 ? [
        {
          table: {
            headers: ["属性名", "类型", "必需"],
            rows: data.props.map(prop => [
              prop.name,
              prop.type,
              prop.required ? "是" : "否"
            ])
          }
        }
      ] : [{ p: "无" }]),
      
      { h2: "响应式数据" },
      ...(data.data && data.data.length > 0 ? [
        {
          table: {
            headers: ["数据名", "类型"],
            rows: data.data.map(item => [
              item.name,
              item.type
            ])
          }
        }
      ] : [{ p: "无" }]),
      
      { h2: "计算属性" },
      ...(data.computed && data.computed.length > 0 ? [
        {
          ul: data.computed.map(item => item.name)
        }
      ] : [{ p: "无" }]),
      
      { h2: "方法" },
      ...(data.methods && data.methods.length > 0 ? 
        data.methods.map(method => ({
          h3: method.name
        })).concat(
          data.methods.map(method => ({
            code: {
              language: "javascript",
              content: method.body
            }
          }))
        ) : [{ p: "无" }]),
      
      { h2: "事件" },
      ...(data.emits && data.emits.length > 0 ? [
        {
          ul: data.emits
        }
      ] : [{ p: "无" }]),
      
      { h2: "组合式函数" },
      ...(data.composables && data.composables.length > 0 ? [
        {
          ul: data.composables.map(composable => `${composable.name} (来源: ${composable.source})`)
        }
      ] : [{ p: "无" }])
    ];

    return json2md(md);
  }

  /**
   * 生成TypeScript模块的Markdown内容
   * @param {Object} data TypeScript模块数据
   * @returns {string} Markdown内容
   */
  static generateTsModuleMd(data) {
    const md = [
      { h1: `TypeScript模块: ${data.name}` },
      { h2: "基本信息" },
      { ul: [
          `文件路径: ${data.filePath}`,
          `描述: ${data.description || '无'}`
        ]
      },
      
      { h2: "接口" },
      ...(data.interfaces && data.interfaces.length > 0 ? 
        data.interfaces.map(interfaceItem => ({
          h3: interfaceItem.name
        })).concat(
          data.interfaces.map(interfaceItem => ({
            table: {
              headers: ["属性名", "类型", "可选"],
              rows: interfaceItem.properties.map(prop => [
                prop.name,
                prop.type,
                prop.optional ? "是" : "否"
              ])
            }
          }))
        ) : [{ p: "无" }]),
      
      { h2: "函数" },
      ...(data.functions && data.functions.length > 0 ? 
        data.functions.map(func => ({
          h3: `${func.name}(${func.params.map(p => p.name).join(', ')}): ${func.returnType || 'void'}`
        })).concat(
          data.functions.map(func => ({
            code: {
              language: "typescript",
              content: func.body
            }
          }))
        ) : [{ p: "无" }]),
      
      { h2: "类型别名" },
      ...(data.typeAliases && data.typeAliases.length > 0 ? [
        {
          ul: data.typeAliases
        }
      ] : [{ p: "无" }]),
      
      { h2: "类" },
      ...(data.classes && data.classes.length > 0 ? [
        {
          ul: data.classes.map(cls => cls.name)
        }
      ] : [{ p: "无" }]),
      
      { h2: "枚举" },
      ...(data.enums && data.enums.length > 0 ? [
        {
          ul: data.enums
        }
      ] : [{ p: "无" }])
    ];

    return json2md(md);
  }

  /**
   * 生成JavaScript模块的Markdown内容
   * @param {Object} data JavaScript模块数据
   * @returns {string} Markdown内容
   */
  static generateJsModuleMd(data) {
    const md = [
      { h1: `JavaScript模块: ${data.name}` },
      { h2: "基本信息" },
      { ul: [
          `文件路径: ${data.filePath}`,
          `描述: ${data.description || '无'}`
        ]
      },
      
      { h2: "变量" },
      ...(data.variables && data.variables.length > 0 ? [
        {
          table: {
            headers: ["变量名", "类型", "初始值"],
            rows: data.variables.map(variable => [
              variable.name,
              variable.kind,
              variable.init || '无'
            ])
          }
        }
      ] : [{ p: "无" }]),
      
      { h2: "函数" },
      ...(data.functions && data.functions.length > 0 ? 
        data.functions.map(func => ({
          h3: `${func.name}(${func.params.map(p => p.name).join(', ')}): ${func.returnType || 'void'}`
        })).concat(
          data.functions.map(func => ({
            code: {
              language: "javascript",
              content: func.body
            }
          }))
        ) : [{ p: "无" }]),
      
      { h2: "类" },
      ...(data.classes && data.classes.length > 0 ? 
        data.classes.map(cls => ({
          h3: cls.name
        })).concat(
          data.classes.map(cls => ({
            ul: cls.methods.map(method => 
              `${method.static ? 'static ' : ''}${method.name} (${method.kind})`
            )
          }))
        ) : [{ p: "无" }])
    ];

    return json2md(md);
  }

  /**
   * 批量转换目录中的所有JSON文件
   * @param {string} inputDir JSON文件目录
   * @param {string} outputDir 输出目录
   */
  static convertDirectory(inputDir, outputDir = './markdown') {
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

      // 转换每个文件
      const results = [];
      for (const file of files) {
        console.log(`正在处理: ${path.basename(file)}`);
        const result = this.convert(file, outputDir);
        if (result) {
          results.push(result);
        }
      }

      console.log(`成功转换 ${results.length} 个文件`);
      return results;
    } catch (error) {
      console.error('批量转换失败:', error.message);
      return [];
    }
  }
}

// 主函数
async function main() {
  const args = process.argv.slice(2);
  if (args.length < 1) {
    console.log('用法: node json-to-md.js <json文件路径|目录路径> [输出目录]');
    console.log('示例:');
    console.log('  node json-to-md.js knowledge-base/DefineComponentSetup.json');
    console.log('  node json-to-md.js knowledge-base ./markdown');
    process.exit(1);
  }

  const inputPath = args[0];
  const outputDir = args[1] || './markdown';

  const stat = fs.statSync(inputPath);
  if (stat.isFile()) {
    JsonToMdConverter.convert(inputPath, outputDir);
  } else if (stat.isDirectory()) {
    JsonToMdConverter.convertDirectory(inputPath, outputDir);
  } else {
    console.error('无效的输入路径');
    process.exit(1);
  }
}

// 如果直接运行此文件，则执行主函数
if (require.main === module) {
  main();
}

module.exports = JsonToMdConverter;