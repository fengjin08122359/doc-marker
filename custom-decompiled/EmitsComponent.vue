<template>
  <div class="emitscomponent">
    <h1>{{ title }}</h1>
    <!-- 在这里添加更多模板内容 -->
  </div>
</template>

<script>
export default {
  name: 'EmitsComponent',
  emits: ['change', 'update'],
  methods: {
    handleChange() {
      // method implementation
    },
    handleUpdate() {
      // method implementation
    }
  }
}
</script>

<style scoped>
.emitscomponent {
  /* 样式内容 */
}
</style>
