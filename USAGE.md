# 使用指南

## 编译功能（源代码 → JSON知识库）

### 基本用法

编译功能将Vue单文件组件、JavaScript和TypeScript文件解析为结构化的JSON知识库。

```bash
# 解析当前目录及子目录中的所有Vue、JS和TS文件，输出到默认目录(knowledge-base)
node vue-parser.js .

# 解析指定目录，输出到默认目录(knowledge-base)
node vue-parser.js /path/to/source

# 解析指定目录，输出到自定义目录
node vue-parser.js /path/to/source /path/to/output

# 解析单个文件
node vue-parser.js src/MyComponent.vue
```

### 输出格式

编译结果保存在指定的输出目录中，包含以下类型的文件：

1. **Vue组件JSON文件** - 每个Vue组件对应一个JSON文件
2. **JavaScript模块JSON文件** - 每个JS文件对应一个JSON文件
3. **TypeScript模块JSON文件** - 每个TS文件对应一个JSON文件
4. **完整知识库文件** - 包含所有组件信息的汇总文件
5. **TypeScript知识库文件** - 包含所有TS模块信息的汇总文件

### Vue组件JSON结构

```json
{
  "name": "组件名称",
  "filePath": "文件路径",
  "props": [
    {
      "name": "属性名",
      "type": "属性类型",
      "required": true/false
    }
  ],
  "data": [
    {
      "name": "数据名",
      "type": "ref/reactive/computed"
    }
  ],
  "methods": [
    {
      "name": "方法名",
      "type": "function/async-function",
      "body": "方法实现代码"
    }
  ],
  "emits": ["事件名1", "事件名2"],
  "composables": [
    {
      "name": "组合式函数名",
      "source": "来源"
    }
  ]
}
```

### JavaScript模块JSON结构

```json
{
  "name": "模块名",
  "filePath": "文件路径",
  "functions": [
    {
      "name": "函数名",
      "params": [
        {
          "name": "参数名",
          "type": "参数类型"
        }
      ],
      "returnType": "返回值类型",
      "body": "函数实现代码"
    }
  ],
  "classes": [
    {
      "name": "类名",
      "methods": [
        {
          "name": "方法名",
          "kind": "constructor/method/get/set",
          "static": true/false
        }
      ]
    }
  ],
  "variables": [
    {
      "name": "变量名",
      "kind": "const/let/var",
      "init": "初始值类型"
    }
  ]
}
```

### TypeScript模块JSON结构

```json
{
  "name": "模块名",
  "filePath": "文件路径",
  "interfaces": [
    {
      "name": "接口名",
      "properties": [
        {
          "name": "属性名",
          "type": "属性类型",
          "optional": true/false
        }
      ]
    }
  ],
  "functions": [
    {
      "name": "函数名",
      "params": [
        {
          "name": "参数名",
          "type": "参数类型",
          "optional": true/false
        }
      ],
      "returnType": "返回值类型",
      "body": "函数实现代码"
    }
  ]
}
```

## 反编译功能（JSON知识库 → 源代码）

### 基本用法

反编译功能将JSON知识库还原为可运行的源代码文件。

```bash
# 反编译单个JSON文件到默认目录(decompiled)
node decompiler.js knowledge-base/MyComponent.json

# 批量反编译整个目录到默认目录(decompiled)
node decompiler.js knowledge-base

# 批量反编译整个目录到自定义目录
node decompiler.js knowledge-base /path/to/output

# 反编译单个文件到自定义目录
node decompiler.js knowledge-base/MyComponent.json /path/to/output
```

### 支持的文件类型

1. **Vue组件** - 从JSON反编译为.vue文件
2. **JavaScript模块** - 从JSON反编译为.js文件
3. **TypeScript模块** - 从JSON反编译为.ts文件

### 反编译输出示例

#### Vue组件反编译结果

```vue
<template>
  <div class="mycomponent">
    <h1>{{ title }}</h1>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue'

// Props
const props = defineProps({
  title: {
    type: String,
    required: true
  }
})

// Emits
const emit = defineEmits(['change']);

// Reactive data
const message = ref('Hello');
const doubledCount = computed(() => count.value * 2);

// Methods
function handleClick() {
  // 方法实现
}
</script>

<style scoped>
.mycomponent {
  /* 样式内容 */
}
</style>
```

#### JavaScript模块反编译结果

```javascript
const variableName = initialValue;

class Calculator {
  constructor() {
    // 构造函数实现
  }
  
  add() {
    // 方法实现
  }
}

function processUser(user) {
  // 函数实现
}
```

#### TypeScript模块反编译结果

```typescript
interface User {
  id: number;
  name: string;
  email: string;
}

function processUser(user: User): string {
  // 函数实现
}
```

## Markdown转换功能（JSON知识库 → Markdown文档）

### 基本用法

Markdown转换功能将JSON知识库转换为易于阅读和理解的Markdown文档。

```bash
# 转换单个JSON文件到默认目录(markdown)
node json-to-md.js knowledge-base/MyComponent.json

# 批量转换整个目录到默认目录(markdown)
node json-to-md.js knowledge-base

# 批量转换整个目录到自定义目录
node json-to-md.js knowledge-base /path/to/output

# 转换单个文件到自定义目录
node json-to-md.js knowledge-base/MyComponent.json /path/to/output
```

### 支持的文件类型

1. **Vue组件** - 从JSON转换为.md文档
2. **JavaScript模块** - 从JSON转换为.md文档
3. **TypeScript模块** - 从JSON转换为.md文档

### Markdown文档结构

#### Vue组件文档结构

```markdown
# Vue组件: 组件名称

## 基本信息
- 文件路径: 文件路径
- 描述: 描述信息

## Props
| 属性名 | 类型 | 必需 |
| ------ | ---- | ---- |
| prop1  | String | 是 |

## 响应式数据
| 数据名 | 类型 |
| ------ | ---- |
| data1  | ref  |

## 方法
### methodName
```javascript
// 方法实现代码
```

## 事件
- event1
- event2
```

#### JavaScript模块文档结构

```markdown
# JavaScript模块: 模块名称

## 基本信息
- 文件路径: 文件路径
- 描述: 描述信息

## 变量
| 变量名 | 类型 | 初始值 |
| ------ | ---- | ------ |
| var1   | const | 值类型 |

## 函数
### functionName(param1, param2): returnType
```javascript
// 函数实现代码
```
```

#### TypeScript模块文档结构

```markdown
# TypeScript模块: 模块名称

## 基本信息
- 文件路径: 文件路径
- 描述: 描述信息

## 接口
### InterfaceName
| 属性名 | 类型 | 可选 |
| ------ | ---- | ---- |
| prop1  | string | 否 |

## 函数
### functionName(param1, param2): returnType
```typescript
// 函数实现代码
```
```

## 高级用法

### 自定义输出目录

默认情况下，编译结果保存在`knowledge-base`目录，反编译结果保存在`decompiled`目录，Markdown文档保存在`markdown`目录。现在可以通过命令行参数指定自定义的输入和输出目录：

```bash
# 编译src目录到custom-output目录
node vue-parser.js src custom-output

# 反编译custom-output目录到custom-decompiled目录
node decompiler.js custom-output custom-decompiled

# 转换custom-output目录到custom-markdown目录
node json-to-md.js custom-output custom-markdown
```

### 集成到其他项目

可以通过编程方式使用编译、反编译和转换功能：

```javascript
// 编译
const VueParser = require('./vue-parser');
const parser = new VueParser();
parser.generateKnowledgeBase('./output', './src');

// 反编译
const Decompiler = require('./decompiler');
Decompiler.decompileDirectory('./knowledge-base', './decompiled');

// 转换为Markdown
const JsonToMdConverter = require('./json-to-md');
JsonToMdConverter.convertDirectory('./knowledge-base', './markdown');
```

## 故障排除

### 常见问题

1. **解析失败** - 确保源代码文件语法正确
2. **反编译结果不完整** - 检查JSON文件是否包含完整信息
3. **转换结果不完整** - 检查JSON文件是否包含完整信息
4. **路径问题** - 确保使用正确的文件路径

### 支持的语法特性

#### Vue组件
- Options API (Vue 2/3)
- Composition API (Vue 3)
- `<script setup>` 语法糖
- defineProps 和 defineEmits
- ref, reactive, computed 等响应式API

#### JavaScript
- 函数声明和箭头函数
- 类和继承
- 变量声明（const、let、var）

#### TypeScript
- 接口和类型别名
- 泛型
- 类和继承
- 枚举
- 异步函数
- 箭头函数

## 性能优化建议

1. **批量处理** - 使用目录解析而非单文件解析以提高效率
2. **清理输出目录** - 定期清理输出目录以避免文件冲突
3. **选择性解析** - 只解析需要的目录而非整个项目
4. **合理使用自定义目录** - 使用有意义的目录名称以便管理