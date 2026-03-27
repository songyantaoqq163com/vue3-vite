<script setup>
import Header from './components/Framework/Header.vue'
import Aside from "./components/Framework/Aside.vue";
import {computed,watch} from 'vue'

import { useI18n } from 'vue-i18n'
import zhLocale from 'element-plus/es/locale/lang/zh-cn'
import enLocale from 'element-plus/es/locale/lang/en'

const { locale } = useI18n()

const elementLocale = computed(() =>
  locale.value === 'en-US' ? enLocale : zhLocale
)

</script>

<template>
  <div class="common-layout">
    <el-config-provider :locale="elementLocale">
    <el-container>
      <el-aside width="200px">
        <Aside></Aside>
      </el-aside>
      <el-container>
        <el-header>
          <Header />
        </el-header>
        <el-main>
          <transition name="page" mode="out-in">
            <router-view key="$route.fullPath"></router-view>
          </transition>
        </el-main>
      </el-container>
    </el-container>
    </el-config-provider>
  </div>
</template>

<style>
body {
  margin: 0;
  padding: 0;
  font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, 'Helvetica Neue', Arial, sans-serif;
  background-color: #f5f7fa;
  color: #303133;
}

.logo:hover {
  filter: drop-shadow(0 0 2em #646cffaa);
}

.logo.vue:hover {
  filter: drop-shadow(0 0 2em #42b883aa);
}

.common-layout {
  display: flex;
  flex-direction: column;
  height: 100vh;
  background-color: #f5f7fa;
}

.el-container {
  height: 100%;
}

.el-aside {
  background-color: #001529;
  box-shadow: 2px 0 8px rgba(0, 0, 0, 0.15);
  transition: all 0.3s ease;
}

.el-header {
  background: linear-gradient(135deg, #1890ff 0%, #36cfc9 100%);
  height: 56px!important;
  line-height: 56px;
  color: #fff;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
  position: relative;
  z-index: 100;
}

.el-main {
  --el-main-padding: 20px!important;
  background: #f5f7fa;
  height: calc(100vh - 56px)!important;
  overflow: auto;
  padding: 20px;
}

/* 页面过渡动画 */
.page-enter-active,
.page-leave-active {
  transition: opacity 0.3s ease, transform 0.3s ease;
}

.page-enter-from,
.page-leave-to {
  opacity: 0;
  transform: translateY(10px);
}

/* 加载样式 */
#nprogress {
  --primary-color: #1890ff;
  --secondary-color: #52c41a;
}

#nprogress .bar {
  background: linear-gradient(90deg, 
    #1890ff 0%, 
    #36cfc9 25%, 
    #52c41a 50%, 
    #faad14 75%, 
    #f5222d 100%
  ) !important;
  height: 4px !important;
  box-shadow: 0 0 12px rgba(24, 144, 255, 0.6) !important;
}

#nprogress .peg {
  box-shadow: 0 0 12px rgba(24, 144, 255, 0.6) !important;
}

/* 滚动条样式 */
::-webkit-scrollbar {
  width: 8px;
  height: 8px;
}

::-webkit-scrollbar-track {
  background: #f1f1f1;
  border-radius: 4px;
}

::-webkit-scrollbar-thumb {
  background: #c0c4cc;
  border-radius: 4px;
}

::-webkit-scrollbar-thumb:hover {
  background: #909399;
}

</style>
