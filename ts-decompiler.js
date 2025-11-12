const fs = require('fs');
const path = require('path');

class TSDecompiler {
  /**
   * 反编译TypeScript JSON文件为TS文件
   * @param {string} jsonFilePath JSON文件路径
   * @param {string} outputDir 输出目录
   */
  static decompile(jsonFilePath, outputDir = './decompiled') {
    try {
      // 读取JSON文件
      const jsonData = JSON.parse(fs.readFileSync(jsonFilePath, 'utf-8'));
      
      // 创建输出目录
      if (!fs.existsSync(outputDir)) {
        fs.mkdirSync(outputDir, { recursive: true });
      }
      
      // 生成TS文件内容
      const tsContent = this.generateTSContent(jsonData);
      
      // 写入文件
      const outputFilePath = path.join(outputDir, `${jsonData.name}.ts`);
      fs.writeFileSync(outputFilePath, tsContent);
      
      console.log(`成功反编译: ${outputFilePath}`);
      return outputFilePath;
    } catch (error) {
      console.error('反编译失败:', error.message);
      return null;
    }
  }
  
  /**
   * 根据JSON数据生成TS文件内容
   * @param {Object} data JSON数据
   * @returns {string} TS文件内容
   */
  static generateTSContent(data) {
    let content = '';
    
    // 添加导入语句
    if (data.imports && data.imports.length > 0) {
      data.imports.forEach(importItem => {
        content += `import ${importItem};\n`;
      });
      content += '\n';
    }
    
    // 添加接口定义
    if (data.interfaces && data.interfaces.length > 0) {
      data.interfaces.forEach(interfaceItem => {
        content += this.generateInterface(interfaceItem);
        content += '\n';
      });
    }
    
    // 添加类型别名
    if (data.types && data.types.length > 0) {
      data.types.forEach(typeItem => {
        content += this.generateType(typeItem);
        content += '\n';
      });
    }
    
    // 添加类定义
    if (data.classes && data.classes.length > 0) {
      data.classes.forEach(classItem => {
        content += this.generateClass(classItem);
        content += '\n';
      });
    }
    
    // 添加枚举定义
    if (data.enums && data.enums.length > 0) {
      data.enums.forEach(enumItem => {
        content += this.generateEnum(enumItem);
        content += '\n';
      });
    }
    
    // 添加函数定义
    if (data.functions && data.functions.length > 0) {
      data.functions.forEach(func => {
        content += this.generateFunction(func);
        content += '\n';
      });
    }
    
    // 添加导出语句
    if (data.exports && data.exports.length > 0) {
      content += '\n';
      data.exports.forEach(exportItem => {
        content += `export ${exportItem};\n`;
      });
    }
    
    return content;
  }
  
  /**
   * 生成接口定义
   * @param {Object} interfaceItem 接口数据
   * @returns {string} 接口定义内容
   */
  static generateInterface(interfaceItem) {
    let content = `interface ${interfaceItem.name}`;
    
    // 添加泛型参数
    if (interfaceItem.typeParameters && interfaceItem.typeParameters.length > 0) {
      content += `<${interfaceItem.typeParameters.join(', ')}>`;
    }
    
    content += ' {\n';
    
    // 添加属性
    if (interfaceItem.properties && interfaceItem.properties.length > 0) {
      interfaceItem.properties.forEach(property => {
        const optionalMark = property.optional ? '?' : '';
        content += `  ${property.name}${optionalMark}: ${property.type};\n`;
      });
    }
    
    content += '}';
    return content;
  }
  
  /**
   * 生成类型别名定义
   * @param {Object} typeItem 类型数据
   * @returns {string} 类型别名定义内容
   */
  static generateType(typeItem) {
    // 简化处理，实际项目中可能需要更复杂的逻辑
    return `type ${typeItem.name} = ${typeItem.type || 'any'};`;
  }
  
  /**
   * 生成类定义
   * @param {Object} classItem 类数据
   * @returns {string} 类定义内容
   */
  static generateClass(classItem) {
    let content = `class ${classItem.name}`;
    
    // 添加继承
    if (classItem.extends) {
      content += ` extends ${classItem.extends}`;
    }
    
    // 添加实现接口
    if (classItem.implements && classItem.implements.length > 0) {
      content += ` implements ${classItem.implements.join(', ')}`;
    }
    
    content += ' {\n';
    
    // 添加构造函数
    if (classItem.constructor) {
      content += `  constructor(${classItem.constructor.params || ''}) {\n`;
      content += '    // 构造函数实现\n';
      content += '  }\n\n';
    }
    
    // 添加属性
    if (classItem.properties && classItem.properties.length > 0) {
      classItem.properties.forEach(property => {
        const accessModifier = property.accessModifier ? `${property.accessModifier} ` : '';
        const optionalMark = property.optional ? '?' : '';
        content += `  ${accessModifier}${property.name}${optionalMark}: ${property.type};\n`;
      });
      content += '\n';
    }
    
    // 添加方法
    if (classItem.methods && classItem.methods.length > 0) {
      classItem.methods.forEach(method => {
        const accessModifier = method.accessModifier ? `${method.accessModifier} ` : '';
        const asyncKeyword = method.async ? 'async ' : '';
        content += `  ${accessModifier}${asyncKeyword}${method.name}(${this.generateFunctionParams(method.params)}): ${method.returnType || 'void'} {\n`;
        content += '    // 方法实现\n';
        content += '  }\n\n';
      });
    }
    
    content += '}';
    return content;
  }
  
  /**
   * 生成枚举定义
   * @param {Object} enumItem 枚举数据
   * @returns {string} 枚举定义内容
   */
  static generateEnum(enumItem) {
    let content = `enum ${enumItem.name} {\n`;
    
    if (enumItem.members && enumItem.members.length > 0) {
      enumItem.members.forEach((member, index) => {
        content += `  ${member.name} = ${member.value}`;
        if (index < enumItem.members.length - 1) {
          content += ',\n';
        } else {
          content += '\n';
        }
      });
    }
    
    content += '}';
    return content;
  }
  
  /**
   * 生成函数定义
   * @param {Object} func 函数数据
   * @returns {string} 函数定义内容
   */
  static generateFunction(func) {
    // 确定函数类型
    const isArrowFunction = func.type === 'arrow-function';
    const asyncKeyword = func.type === 'async-function' || func.type === 'async-arrow-function' ? 'async ' : '';
    
    // 生成参数列表
    const params = this.generateFunctionParams(func.params);
    
    if (isArrowFunction) {
      // 箭头函数
      let content = `${asyncKeyword}const ${func.name} = (${params}): ${func.returnType || 'void'} => `;
      
      // 使用函数体内容（如果可用）
      if (func.body && func.body.trim()) {
        // 清理函数体内容
        const cleanedBody = this.cleanFunctionBody(func.body);
        content += cleanedBody;
      } else {
        content += '{\n  // 函数实现\n};';
      }
      
      return content;
    } else {
      // 普通函数
      let content = `${asyncKeyword}function ${func.name}(${params}): ${func.returnType || 'void'} `;
      
      // 使用函数体内容（如果可用）
      if (func.body && func.body.trim()) {
        // 清理函数体内容
        const cleanedBody = this.cleanFunctionBody(func.body);
        content += cleanedBody;
      } else {
        content += '{\n  // 函数实现\n}';
      }
      
      return content;
    }
  }
  
  /**
   * 清理并格式化函数体内容
   * @param {string} body 函数体内容
   * @returns {string} 格式化后的函数体
   */
  static cleanFunctionBody(body) {
    // 移除首尾空白字符
    let cleaned = body.trim();
    
    // 如果是大括号包围的函数体，直接返回
    if (cleaned.startsWith('{') && cleaned.endsWith('}')) {
      return cleaned;
    }
    
    // 对于其他情况，添加大括号
    return `{\n  ${cleaned}\n}`;
  }
  
  /**
   * 生成函数参数列表
   * @param {Array} params 参数数组
   * @returns {string} 参数列表字符串
   */
  static generateFunctionParams(params) {
    if (!params || params.length === 0) return '';
    
    return params.map(param => {
      const optionalMark = param.optional ? '?' : '';
      return `${param.name}${optionalMark}: ${param.type}`;
    }).join(', ');
  }
}

module.exports = TSDecompiler;

// 如果直接运行此文件，则执行示例
if (require.main === module) {
  const args = process.argv.slice(2);
  if (args.length < 1) {
    console.log('用法: node ts-decompiler.js <json文件路径> [输出目录]');
    process.exit(1);
  }
  
  const jsonFilePath = args[0];
  const outputDir = args[1] || './decompiled';
  
  TSDecompiler.decompile(jsonFilePath, outputDir);
}
