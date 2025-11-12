#!/usr/bin/env node

console.log(`
doc-marker - Vue、JavaScript和TypeScript代码解析工具

用法:
  npm run parse [输入目录] [输出目录]     解析Vue、JS和TS文件为JSON知识库
  npm run decompile [输入文件/目录] [输出目录]  将JSON知识库反编译为源代码
  npm run md [输入文件/目录] [输出目录]  将JSON知识库转换为Markdown文档
  npm run help                          显示此帮助信息

编译(解析源代码为JSON知识库):
  node vue-parser.js .                              解析当前目录，输出到knowledge-base目录
  node vue-parser.js src                            解析src目录，输出到knowledge-base目录
  node vue-parser.js src output/knowledge           解析src目录，输出到output/knowledge目录
  node vue-parser.js MyComponent.vue                解析单个Vue文件

反编译(JSON知识库还原为源代码):
  node decompiler.js knowledge-base/DefineComponentSetup.json    反编译单个文件到decompiled目录
  node decompiler.js knowledge-base                              批量反编译整个目录到decompiled目录
  node decompiler.js knowledge-base decompiled/components        批量反编译整个目录到指定目录

转换为Markdown文档:
  node json-to-md.js knowledge-base/DefineComponentSetup.json    转换单个文件到markdown目录
  node json-to-md.js knowledge-base                              批量转换整个目录到markdown目录
  node json-to-md.js knowledge-base markdown/components          批量转换整个目录到指定目录

项目文档:
  Readme.md        - 项目简介和基本用法
  USAGE.md         - 详细使用指南
  AI-PROMPT.md     - AI如何使用JSON格式的知识库
  AI-PROMPT-MD.md  - AI如何使用Markdown格式的知识库

输出目录:
  knowledge-base/  默认编译结果(JSON知识库)
  decompiled/      默认反编译结果(源代码文件)
  markdown/        默认Markdown文档目录

功能特性:
  • 支持Vue 2和Vue 3组件(Options API和Composition API)
  • 支持<script setup>语法糖
  • 支持TypeScript接口、类型、函数等特性
  • 支持JavaScript函数、类等特性
  • 保留完整的函数体实现代码
  • 支持从JSON反编译回源代码
  • 支持将JSON转换为Markdown文档
  • 支持自定义输入输出目录
`);