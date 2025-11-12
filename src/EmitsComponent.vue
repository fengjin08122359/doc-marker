<template>
  <div class="emits-component">
    <button @click="handleChange">Change</button>
    <button @click="handleUpdate">Update</button>
  </div>
</template>

<script>
export default {
  name: 'EmitsComponent',
  emits: {
    change: null,
    update: (value) => {
      return typeof value === 'number';
    }
  },
  methods: {
    handleChange() {
      this.$emit('change', 'new value');
    },
    handleUpdate() {
      this.$emit('update', 42);
    }
  }
}
</script>

<style scoped>
.emits-component {
  padding: 20px;
}
</style>