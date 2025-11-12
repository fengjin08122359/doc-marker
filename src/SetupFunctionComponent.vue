<template>
  <div class="setup-function-component">
    <h1>{{ title }}</h1>
    <button @click="handleClick">Click me</button>
    <button @click="handleAsyncAction">Async Action</button>
    <p>{{ message }}</p>
    <p>Count: {{ count }}</p>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue'

// Props
const props = defineProps({
  title: {
    type: String,
    required: true
  },
  initialCount: {
    type: Number,
    default: 0
  }
})

// Emits
const emit = defineEmits(['change', 'update'])

// Reactive data
const message = ref('Hello from setup function component')
const count = ref(props.initialCount)

// Computed
const doubledCount = computed(() => count.value * 2)

// Methods with detailed implementation
function handleClick() {
  count.value++
  message.value = `Button clicked ${count.value} times`
  
  // Emit event with data
  emit('change', {
    count: count.value,
    message: message.value
  })
}

async function handleAsyncAction() {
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

function reset() {
  count.value = props.initialCount
  message.value = 'Component reset'
}
</script>

<style scoped>
.setup-function-component {
  padding: 20px;
  border: 2px solid #42b983;
  border-radius: 4px;
  background-color: #f8f8f8;
}
</style>