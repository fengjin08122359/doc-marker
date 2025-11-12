<template>
  <div class="test-component">
    <h1>{{ title }}</h1>
    <slot></slot>
    <slot name="footer"></slot>
    <button @click="handleClick">Click me</button>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue'
import { useComposable } from './useComposable'

// 定义props
const props = defineProps<{
  title: string
  count?: number
}>()

// 定义emits
const emit = defineEmits<{
  (e: 'change', value: string): void
  (e: 'update', value: number): void
}>()

// 使用组合式函数
const { data } = useComposable()

// 响应式数据
const message = ref('Hello World')
const doubledCount = computed(() => props.count * 2)

// 方法
function handleClick() {
  emit('change', message.value)
}
</script>

<style scoped>
.test-component {
  padding: 20px;
}
</style>