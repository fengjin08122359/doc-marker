# AI知识库解析提示词

本文档旨在帮助AI模型理解和解析由doc-marker工具生成的JSON格式知识库文件。

## Vue组件知识库结构

每个Vue组件会被解析为一个JSON文件，包含以下主要字段：

### 基本信息
- `name`: 组件名称
- `filePath`: 组件文件路径
- `description`: 组件描述（如果有的话）

### Props
`props` 数组包含组件接收的所有属性：
- `name`: 属性名称
- `type`: 属性类型
- `required`: 是否必需

### 响应式数据
`data` 数组包含组件中定义的响应式数据：
- `name`: 数据名称
- `type`: 数据类型（如ref, reactive, computed）

### 方法
`methods` 数组包含组件中定义的所有方法：
- `name`: 方法名称
- `type`: 方法类型（function, async-function等）
- `body`: 方法的具体实现代码

### 事件
`emits` 数组包含组件可以触发的事件

### 组合式函数
`composables` 数组包含组件中使用的组合式函数

### Setup函数
`setup` 对象包含整个setup函数的实现代码（如果组件使用了Composition API）

## TypeScript模块知识库结构

每个TypeScript文件会被解析为一个JSON文件，包含以下主要字段：

### 基本信息
- `name`: 模块名称（文件名）
- `filePath`: 文件路径
- `description`: 模块描述（如果有的话）

### 接口
`interfaces` 数组包含所有定义的接口：
- `name`: 接口名称
- `properties`: 接口属性列表
  - `name`: 属性名称
  - `type`: 属性类型
  - `optional`: 是否可选
- `typeParameters`: 泛型参数列表（如果有的话）

### 函数
`functions` 数组包含所有定义的函数：
- `name`: 函数名称
- `params`: 参数列表
  - `name`: 参数名称
  - `type`: 参数类型
  - `optional`: 是否可选
- `returnType`: 返回值类型
- `body`: 函数的具体实现代码

### 类型别名
`types` 数组包含所有定义的类型别名

### 类
`classes` 数组包含所有定义的类

### 枚举
`enums` 数组包含所有定义的枚举

### 导入导出
`imports` 和 `exports` 数组包含模块的导入导出信息

## 使用示例

当你需要分析一个Vue组件时，可以按照以下步骤进行：

1. 查看组件名称和描述了解其用途
2. 检查props了解组件接收的参数
3. 查看data和computed了解组件的状态
4. 分析methods了解组件的行为
5. 查看emits了解组件触发的事件
6. 如果需要了解具体实现，查看方法的body字段

当你需要分析一个TypeScript模块时，可以按照以下步骤进行：

1. 查看模块名称和描述了解其用途
2. 检查interfaces了解数据结构定义
3. 分析functions了解可用的函数及其具体实现
4. 查看types, classes, enums了解其他类型定义

## 注意事项

- 函数体内容（body字段）包含完整的实现代码，可以用于深入理解功能逻辑
- 代码片段保留了原有的格式和缩进，便于阅读
- 对于Vue组件，需要注意不同API风格（Options API, Composition API）的差异