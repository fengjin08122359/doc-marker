const fs = require('fs');
const path = require('path');

class VueDecompiler {
  /**
   * 反编译Vue组件JSON文件为Vue单文件组件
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
      
      // 生成Vue文件内容
      const vueContent = this.generateVueContent(jsonData);
      
      // 写入文件
      const outputFilePath = path.join(outputDir, `${jsonData.name}.vue`);
      fs.writeFileSync(outputFilePath, vueContent);
      
      console.log(`成功反编译: ${outputFilePath}`);
      return outputFilePath;
    } catch (error) {
      console.error('反编译失败:', error.message);
      return null;
    }
  }
  
  /**
   * 根据JSON数据生成Vue文件内容
   * @param {Object} data JSON数据
   * @returns {string} Vue文件内容
   */
  static generateVueContent(data) {
    let content = '';
    
    // 生成模板部分
    content += this.generateTemplate(data);
    
    // 生成脚本部分
    content += this.generateScript(data);
    
    // 生成样式部分
    content += this.generateStyle(data);
    
    return content;
  }
  
  /**
   * 生成模板部分
   * @param {Object} data JSON数据
   * @returns {string} 模板内容
   */
  static generateTemplate(data) {
    // 简单的模板示例，实际项目中可能需要更复杂的逻辑
    return `<template>
  <div class="${data.name.toLowerCase()}">
    <h1>{{ title }}</h1>
    <!-- 在这里添加更多模板内容 -->
  </div>
</template>

`;
  }
  
  /**
   * 生成脚本部分
   * @param {Object} data JSON数据
   * @returns {string} 脚本内容
   */
  static generateScript(data) {
    // 判断使用哪种API风格
    if (data.setup && data.setup.body) {
      // 使用Composition API (<script setup>)
      return this.generateScriptSetup(data);
    } else {
      // 使用Options API
      return this.generateOptionsApiScript(data);
    }
  }
  
  /**
   * 生成Composition API (<script setup>) 脚本
   * @param {Object} data JSON数据
   * @returns {string} 脚本内容
   */
  static generateScriptSetup(data) {
    let scriptContent = '<script setup>\n';
    
    // 添加导入语句
    if (data.composables && data.composables.length > 0) {
      const uniqueComposables = [...new Set(data.composables.map(c => c.name))];
      const vueComposables = uniqueComposables.filter(name => 
        ['ref', 'reactive', 'computed', 'watch', 'onMounted', 'onUnmounted'].includes(name)
      );
      
      if (vueComposables.length > 0) {
        scriptContent += `import { ${vueComposables.join(', ')} } from 'vue'\n`;
      }
    }
    
    scriptContent += '\n';
    
    // 添加Props定义
    if (data.props && data.props.length > 0) {
      scriptContent += '// Props\n';
      scriptContent += 'const props = defineProps({\n';
      data.props.forEach((prop, index) => {
        scriptContent += `  ${prop.name}: {\n`;
        scriptContent += `    type: ${prop.type},\n`;
        scriptContent += `    required: ${prop.required}\n`;
        scriptContent += '  }';
        if (index < data.props.length - 1) {
          scriptContent += ',\n';
        } else {
          scriptContent += '\n';
        }
      });
      scriptContent += '})\n\n';
    }
    
    // 添加Emits定义
    if (data.emits && data.emits.length > 0) {
      scriptContent += '// Emits\n';
      scriptContent += `const emit = defineEmits([${data.emits.map(e => `'${e}'`).join(', ')}])\n\n`;
    }
    
    // 添加响应式数据
    if (data.data && data.data.length > 0) {
      scriptContent += '// Reactive data\n';
      data.data.forEach(item => {
        switch (item.type) {
          case 'ref':
            scriptContent += `const ${item.name} = ref()\n`;
            break;
          case 'reactive':
            scriptContent += `const ${item.name} = reactive()\n`;
            break;
          case 'computed':
            scriptContent += `const ${item.name} = computed(() => {\n  // 计算属性逻辑\n})\n`;
            break;
        }
      });
      scriptContent += '\n';
    }
    
    // 添加方法
    if (data.methods && data.methods.length > 0) {
      scriptContent += '// Methods\n';
      // 去重方法（根据名称）
      const uniqueMethods = [];
      const methodNames = new Set();
      
      data.methods.forEach(method => {
        if (!methodNames.has(method.name)) {
          uniqueMethods.push(method);
          methodNames.add(method.name);
        }
      });
      
      uniqueMethods.forEach(method => {
        if (method.type === 'async-function') {
          scriptContent += `async function ${method.name}() {\n`;
        } else {
          scriptContent += `function ${method.name}() {\n`;
        }
        
        // 使用函数体内容（如果可用）
        if (method.body && method.body.trim()) {
          // 清理函数体内容并适当缩进
          const cleanedBody = this.cleanFunctionBody(method.body);
          scriptContent += cleanedBody;
        } else {
          scriptContent += `  // ${method.name} implementation\n`;
        }
        scriptContent += '}\n\n';
      });
    }
    
    scriptContent += '</script>\n\n';
    return scriptContent;
  }
  
  /**
   * 清理并格式化函数体内容
   * @param {string} body 函数体内容
   * @returns {string} 格式化后的函数体
   */
  static cleanFunctionBody(body) {
    // 移除首尾空白字符
    let cleaned = body.trim();
    
    // 如果是大括号包围的函数体，移除外部大括号并适当缩进
    if (cleaned.startsWith('{') && cleaned.endsWith('}')) {
      // 移除首尾大括号
      cleaned = cleaned.substring(1, cleaned.length - 1).trim();
      
      // 添加适当的缩进
      const lines = cleaned.split('\n');
      const indentedLines = lines.map(line => `  ${line}`);
      return indentedLines.join('\n') + '\n';
    }
    
    // 对于其他情况，添加缩进
    const lines = cleaned.split('\n');
    const indentedLines = lines.map(line => `  ${line}`);
    return indentedLines.join('\n') + '\n';
  }
  
  /**
   * 生成Options API脚本
   * @param {Object} data JSON数据
   * @returns {string} 脚本内容
   */
  static generateOptionsApiScript(data) {
    let scriptContent = '<script>\n';
    scriptContent += 'export default {\n';
    scriptContent += `  name: '${data.name}',\n`;
    
    // 添加Props
    if (data.props && data.props.length > 0) {
      scriptContent += '  props: {\n';
      data.props.forEach((prop, index) => {
        scriptContent += `    ${prop.name}: {\n`;
        scriptContent += `      type: ${prop.type},\n`;
        scriptContent += `      required: ${prop.required}\n`;
        scriptContent += '    }';
        if (index < data.props.length - 1) {
          scriptContent += ',\n';
        } else {
          scriptContent += '\n';
        }
      });
      scriptContent += '  },\n';
    }
    
    // 添加Emits
    if (data.emits && data.emits.length > 0) {
      scriptContent += `  emits: [${data.emits.map(e => `'${e}'`).join(', ')}],\n`;
    }
    
    // 添加Data
    if (data.data && data.data.length > 0) {
      scriptContent += '  data() {\n';
      scriptContent += '    return {\n';
      data.data.forEach((item, index) => {
        if (item.type === 'ref' || item.type === 'reactive') {
          scriptContent += `      ${item.name}: null`;
        } else if (item.type === 'computed') {
          // computed属性不应该在data中定义
          return;
        }
        
        if (index < data.data.length - 1) {
          scriptContent += ',\n';
        } else {
          scriptContent += '\n';
        }
      });
      scriptContent += '    }\n';
      scriptContent += '  },\n';
    }
    
    // 添加Computed
    if (data.computed && data.computed.length > 0) {
      scriptContent += '  computed: {\n';
      data.computed.forEach((computed, index) => {
        scriptContent += `    ${computed.name}() {\n`;
        scriptContent += '      // computed implementation\n';
        scriptContent += '    }';
        if (index < data.computed.length - 1) {
          scriptContent += ',\n';
        } else {
          scriptContent += '\n';
        }
      });
      scriptContent += '  },\n';
    } else if (data.data && data.data.some(item => item.type === 'computed')) {
      // 从data中提取computed属性
      const computedItems = data.data.filter(item => item.type === 'computed');
      if (computedItems.length > 0) {
        scriptContent += '  computed: {\n';
        computedItems.forEach((item, index) => {
          scriptContent += `    ${item.name}() {\n`;
          scriptContent += '      // computed implementation\n';
          scriptContent += '    }';
          if (index < computedItems.length - 1) {
            scriptContent += ',\n';
          } else {
            scriptContent += '\n';
          }
        });
        scriptContent += '  },\n';
      }
    }
    
    // 添加Methods
    if (data.methods && data.methods.length > 0) {
      scriptContent += '  methods: {\n';
      // 去重方法（根据名称）
      const uniqueMethods = [];
      const methodNames = new Set();
      
      data.methods.forEach(method => {
        if (!methodNames.has(method.name)) {
          uniqueMethods.push(method);
          methodNames.add(method.name);
        }
      });
      
      uniqueMethods.forEach((method, index) => {
        scriptContent += `    ${method.name}() {\n`;
        scriptContent += '      // method implementation\n';
        scriptContent += '    }';
        if (index < uniqueMethods.length - 1) {
          scriptContent += ',\n';
        } else {
          scriptContent += '\n';
        }
      });
      scriptContent += '  }\n';
    }
    
    scriptContent += '}\n';
    scriptContent += '</script>\n\n';
    return scriptContent;
  }
  
  /**
   * 生成样式部分
   * @param {Object} data JSON数据
   * @returns {string} 样式内容
   */
  static generateStyle(data) {
    return `<style scoped>
.${data.name.toLowerCase()} {
  /* 样式内容 */
}
</style>
`;
  }
}

module.exports = VueDecompiler;

// 如果直接运行此文件，则执行示例
if (require.main === module) {
  const args = process.argv.slice(2);
  if (args.length < 1) {
    console.log('用法: node vue-decompiler.js <json文件路径> [输出目录]');
    process.exit(1);
  }
  
  const jsonFilePath = args[0];
  const outputDir = args[1] || './decompiled';
  
  VueDecompiler.decompile(jsonFilePath, outputDir);
}
