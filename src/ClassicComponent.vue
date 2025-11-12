<template>
  <div class="classic-component">
    <h1>{{ title }}</h1>
    <slot></slot>
    <slot name="header"></slot>
    <button @click="handleClick">Click me</button>
    <p>{{ message }}</p>
  </div>
</template>

<script>
export default {
  name: 'ClassicComponent',
  props: {
    title: {
      type: String,
      required: true
    },
    count: {
      type: Number,
      default: 0
    }
  },
  data() {
    return {
      message: 'Hello from classic component'
    }
  },
  computed: {
    doubledCount() {
      return this.count * 2
    }
  },
  methods: {
    handleClick() {
      this.$emit('change', this.message)
    }
  }
}
</script>

<style scoped>
.classic-component {
  padding: 20px;
  border: 1px solid #ccc;
}
</style>