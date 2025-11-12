解析Vue文件并提取信息用于AI知识库
同时需要对ts文件 的解析支持
对于js和ts文件需要保留函数具体内容用于知识库解析

## 项目说明

本工具用于解析Vue单文件组件、JavaScript和TypeScript文件，提取结构化信息用于构建AI知识库。

## 使用方法

### 编译（解析源代码为JSON知识库）

```bash
# 解析当前目录及子目录中的所有Vue、JS和TS文件，输出到默认目录
node vue-parser.js .

# 解析指定目录，输出到默认目录(knowledge-base)
node vue-parser.js /path/to/source

# 解析指定目录，输出到自定义目录
node vue-parser.js /path/to/source /path/to/output
```

解析结果将保存在指定的输出目录中，每个文件对应一个JSON格式的知识库条目。

### 反编译（将JSON知识库还原为源代码）

```bash
# 反编译单个JSON文件到默认目录(decompiled)
node decompiler.js knowledge-base/DefineComponentSetup.json

# 批量反编译整个目录到默认目录(decompiled)
node decompiler.js knowledge-base

# 批量反编译整个目录到自定义目录
node decompiler.js knowledge-base /path/to/output
```

### 转换为Markdown文档（将JSON知识库转换为Markdown文档）

```bash
# 转换单个JSON文件到默认目录(markdown)
node json-to-md.js knowledge-base/DefineComponentSetup.json

# 批量转换整个目录到默认目录(markdown)
node json-to-md.js knowledge-base

# 批量转换整个目录到自定义目录
node json-to-md.js knowledge-base /path/to/output
```

## AI使用说明

请参考以下文档了解如何解析和使用生成的知识库文件：

- [AI-PROMPT.md](file:///c:/work/doc-marker/AI-PROMPT.md) - 了解如何使用JSON格式的知识库
- [AI-PROMPT-MD.md](file:///c:/work/doc-marker/AI-PROMPT-MD.md) - 了解如何使用Markdown格式的知识库

## 功能特性

### Vue文件解析
- 支持Vue 2和Vue 3组件
- 支持Options API和Composition API
- 支持`<script setup>`语法糖
- 提取Props、Emits、响应式数据、方法等信息
- 保留函数体实现代码

### JavaScript文件解析
- 支持函数、类、变量等JavaScript特性
- 提取函数定义及实现代码
- 保留完整的函数体内容

### TypeScript文件解析
- 支持接口、类型别名、类、枚举等TypeScript特性
- 提取函数定义及实现代码
- 支持泛型和复杂类型
- 保留完整的函数体内容

### 反编译功能
- 支持将JSON知识库反编译为Vue单文件组件
- 支持将JSON知识库反编译为JavaScript文件
- 支持将JSON知识库反编译为TypeScript文件
- 保留原始代码结构和语义

### Markdown转换功能
- 支持将JSON知识库转换为易于阅读的Markdown文档
- 保持与JSON数据的一致性
- 提供结构化的文档视图

### 自定义输入输出目录
- 支持指定源代码输入目录
- 支持指定知识库输出目录
- 支持灵活的目录结构配置