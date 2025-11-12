<template>
  <div class="classiccomponent">
    <h1>{{ title }}</h1>
    <!-- 在这里添加更多模板内容 -->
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
      required: false
    }
  },
  computed: {
    doubledCount() {
      // computed implementation
    }
  },
  methods: {
    handleClick() {
      // method implementation
    }
  }
}
</script>

<style scoped>
.classiccomponent {
  /* 样式内容 */
}
</style>
