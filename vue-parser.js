#!/usr/bin/env node

const fs = require('fs');
const path = require('path');
const VueParser = require('./VueParser');

// 主函数
async function main() {
  try {
    const parser = new VueParser();
    
    // 获取命令行参数作为输入目录和输出目录
    const inputDir = process.argv[2] || '.';
    const outputDir = process.argv[3] || './knowledge-base';
    
    // 创建输出目录
    if (!fs.existsSync(outputDir)) {
      fs.mkdirSync(outputDir, { recursive: true });
    }
    
    const components = parser.generateKnowledgeBase(outputDir, inputDir);
    
  } catch (error) {
    console.error('处理过程中出错:', error);
  }
}

// 如果直接运行此文件，则执行主函数
if (require.main === module) {
  main();
}

module.exports = VueParser;