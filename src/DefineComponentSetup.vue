<template>
  <div class="define-component-setup">
    <h1>{{ title }}</h1>
    <button @click="handleClick">Click me</button>
    <button @click="handleAsyncAction">Async Action</button>
    <p>{{ message }}</p>
    <p>Count: {{ count }}</p>
    <p>Doubled: {{ doubledCount }}</p>
  </div>
</template>

<script>
import { defineComponent, ref, computed } from 'vue'

export default defineComponent({
  name: 'DefineComponentSetup',
  props: {
    title: {
      type: String,
      required: true
    },
    initialCount: {
      type: Number,
      default: 0
    }
  },
  emits: ['change', 'update'],
  setup(props, { emit }) {
    // Reactive data
    const message = ref('Hello from defineComponent setup')
    const count = ref(props.initialCount)

    // Computed
    const doubledCount = computed(() => count.value * 2)

    // Methods
    const handleClick = () => {
      count.value++
      message.value = `Button clicked ${count.value} times`
      
      // Emit event with data
      emit('change', {
        count: count.value,
        message: message.value
      })
    }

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

    const reset = () => {
      count.value = props.initialCount
      message.value = 'Component reset'
    }

    // Expose to template
    return {
      message,
      count,
      doubledCount,
      handleClick,
      handleAsyncAction,
      reset
    }
  }
})
</script>

<style scoped>
.define-component-setup {
  padding: 20px;
  border: 2px solid #42b983;
  border-radius: 4px;
  background-color: #f0f8ff;
}
</style>