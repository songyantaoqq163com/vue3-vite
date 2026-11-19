<template>
  <h3>项目搭建 npm create vite@latest</h3>
          <div class="menu-display">
            <h4>菜单数据 (menu_data):</h4>
            <pre>{{ menusData }}</pre>
          </div>
</template>

<script setup>
import { ref, onMounted, onUnmounted } from "vue";
import bus from '../js/bus'

const menusData = ref([])

const handleMenuEmit = (data) => {
  console.log('实时收到的数据', data)
  menusData.value = data
}

onMounted(() => {
  bus.on('menu_emit', handleMenuEmit)
})

onUnmounted(() => {
  bus.off('menu_emit', handleMenuEmit)
})
</script>

<style scoped>
.index-container {
  height: 100%;
}

.el-aside {
  background-color: #001529;
}

.el-main {
  background-color: #f5f7fa;
  padding: 20px;
}

.menu-display {
  margin-top: 20px;
  background: #fff;
  padding: 15px;
  border-radius: 8px;
}

.menu-display h4 {
  margin-bottom: 10px;
  color: #333;
}

.menu-display pre {
  background: #f5f7fa;
  padding: 15px;
  border-radius: 4px;
  overflow-x: auto;
}
</style>