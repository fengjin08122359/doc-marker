<template>
  <div class="complex-component">
    <h1>{{ title }}</h1>
    <button @click="handleClick">Click me</button>
    <button @click="handleAsyncAction">Async Action</button>
    <p>{{ message }}</p>
    <p>Count: {{ count }}</p>
    <p>Doubled: {{ doubledCount }}</p>
  </div>
</template>

<script>
export default {
  name: 'ComplexVueComponent',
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
  data() {
    return {
      message: 'Hello from complex component',
      count: this.initialCount
    }
  },
  computed: {
    doubledCount() {
      return this.count * 2;
    }
  },
  methods: {
    handleClick() {
      this.count++;
      this.message = `Button clicked ${this.count} times`;
      
      // 触发事件
      this.$emit('change', {
        count: this.count,
        message: this.message
      });
    },
    
    async handleAsyncAction() {
      this.message = 'Loading...';
      
      try {
        // 模拟异步操作
        await new Promise(resolve => setTimeout(resolve, 1000));
        this.message = 'Async action completed';
      } catch (error) {
        this.message = 'Error occurred';
        console.error('Async action failed:', error);
      }
    },
    
    reset() {
      this.count = this.initialCount;
      this.message = 'Component reset';
    }
  }
}
</script>

<style scoped>
.complex-component {
  padding: 20px;
  border: 2px solid #42b983;
  border-radius: 4px;
}
</style>