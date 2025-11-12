# Vue组件: DefineComponentSetup

## 基本信息


 - 文件路径: C:\work\doc-marker\src\DefineComponentSetup.vue
 - 描述: 无

## Props


无

## 响应式数据


无

## 计算属性


无

## 方法

### handleClick

### handleAsyncAction

### reset

```javascript
    const handleClick = () => {
      count.value++
      message.value = `Button clicked ${count.value} times`
      
      // Emit event with data
      emit('change', {
        count: count.value,
        message: message.value
      })
    }
```

```javascript
    const handleAsyncAction = async () => {
      message.value = 'Loading...'
      
      try {
        // Simulate async operation
        await new Promise(resolve => setTimeout(resolve, 1000))
        message.value = 'Async action completed'
      } catch (error) {
        message.value = 'Error occurred'
        console.error('Async action failed:', error)
      }
    }
```

```javascript
    const reset = () => {
      count.value = props.initialCount
      message.value = 'Component reset'
    }
```

## 事件


无

## 组合式函数


无
