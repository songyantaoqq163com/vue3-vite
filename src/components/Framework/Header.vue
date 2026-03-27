<template>
  <div class="header-container">
    <div class="breadcrumb-section">
      <el-breadcrumb separator="/">
        <el-breadcrumb-item v-for="(item, index) in breadcrumbList" :key="index">
          <el-link :underline="false" class="breadcrumb-link">
            {{ item.name }}
          </el-link>
        </el-breadcrumb-item>
      </el-breadcrumb>
    </div>

    <div class="header-actions">
      <div class="notification-wrapper">
        <el-badge :value="0" :hidden="true">
          <el-button type="text" class="header-button">
            <el-icon class="notification-icon"><BellFilled /></el-icon>
          </el-button>
        </el-badge>
      </div>
      
      <div class="user-info">
        <el-dropdown>
          <span class="user-dropdown-trigger">
            <el-avatar :size="28" :src="''" class="user-avatar">
              <el-icon><User /></el-icon>
            </el-avatar>
            <span class="user-name">{{ $t('headers.user') }}</span>
            <el-icon class="dropdown-arrow"><ArrowDown /></el-icon>
          </span>
          <template #dropdown>
            <el-dropdown-menu>
              <el-dropdown-item>{{ $t('headers.profile') }}</el-dropdown-item>
              <el-dropdown-item>{{ $t('headers.settings') }}</el-dropdown-item>
              <el-dropdown-item divided>{{ $t('headers.logout') }}</el-dropdown-item>
            </el-dropdown-menu>
          </template>
        </el-dropdown>
      </div>
      
      <div class="language-switcher">
        <el-select 
          v-model="language" 
          class="language-select" 
          @change="languageChange"
          size="small"
        >
          <el-option 
            v-for='item in languageList' 
            :key="item.value"
            :label="item.label" 
            :value="item.value"
          ></el-option>
        </el-select>
      </div>
    </div>
  </div>
</template>
  <script setup>
import { computed, ref, watch } from "vue";
import { useRoute, useRouter } from "vue-router";
import { useDataStore } from "../store/store";
import { useI18n } from 'vue-i18n'
import { BellFilled, User, ArrowDown } from '@element-plus/icons-vue'
const { locale } = useI18n()


const store = useDataStore();
const route = useRoute();
const router = useRouter();
const breadcrumbList = ref([]);
const language=ref('zh-CN')
const languageList=ref([
  {label:'中文',value:'zh-CN'},
  {label:'English',value:'en-US'}
])
if(localStorage.getItem('lang')){
  language.value=localStorage.getItem('lang')
}



function Breadcrumb(data, name, list) {
  let result = null;
  for (let i = 0; i < data.length; i++) {
    if (data[i].url === name) {
      return list ? [...list, data[i]] : [data[i]];
    } else if (data[i].children && Array.isArray(data[i].children)) {
      result = Breadcrumb(
        data[i].children,
        name,
        list ? [...list, data[i]] : data[i]
      );
      if (result) return result;
    }
  }
  return result;
}

function languageChange(e){
  locale.value=e
  localStorage.setItem('lang',e)
  // location.reload()
}

watch(route, (newRoute, oldRoute) => {
  console.log("面包屑1", newRoute, store.dataArray);
  let Data = Breadcrumb(store.dataArray, newRoute.path, []);
  breadcrumbList.value = Data;
  
});
watch(
  () => store.dataArray,
  (newValue, oldValue) => {
    console.log("面包屑2", newValue);
    let Data = Breadcrumb(newValue, route.path, []);
    breadcrumbList.value = Data;
  }
);
</script>
  <style scoped>
.header-container {
  display: flex;
  justify-content: space-between;
  align-items: center;
  height: 100%;
  padding: 0 20px;
}

.breadcrumb-section {
  flex: 1;
}

.header-actions {
  display: flex;
  align-items: center;
  gap: 20px;
}

.el-breadcrumb {
  height: 56px !important;
  line-height: 56px !important;
}

.el-breadcrumb .el-breadcrumb__inner {
  color: rgba(255, 255, 255, 0.9) !important;
  font-weight: 500;
}

.el-breadcrumb .el-breadcrumb__separator {
  color: rgba(255, 255, 255, 0.6) !important;
}

.breadcrumb-link {
  color: rgba(255, 255, 255, 0.9) !important;
  text-decoration: none;
  transition: color 0.3s ease;
}

.breadcrumb-link:hover {
  color: #fff !important;
}

.notification-wrapper {
  position: relative;
}

.header-button {
  color: rgba(255, 255, 255, 0.9);
  font-size: 20px;
  padding: 8px;
  border-radius: 4px;
  transition: all 0.3s ease;
}

.header-button:hover {
  background-color: rgba(255, 255, 255, 0.1);
  color: #fff;
}

.notification-icon {
  font-size: 20px;
}

.user-info {
  position: relative;
}

.user-dropdown-trigger {
  display: flex;
  align-items: center;
  gap: 8px;
  cursor: pointer;
  padding: 6px 12px;
  border-radius: 20px;
  transition: all 0.3s ease;
}

.user-dropdown-trigger:hover {
  background-color: rgba(255, 255, 255, 0.1);
}

.user-avatar {
  border: 2px solid rgba(255, 255, 255, 0.3);
}

.user-name {
  color: rgba(255, 255, 255, 0.9);
  font-weight: 500;
  font-size: 14px;
}

.dropdown-arrow {
  color: rgba(255, 255, 255, 0.7);
  font-size: 12px;
  transition: transform 0.3s ease;
}

.user-dropdown-trigger:hover .dropdown-arrow {
  transform: rotate(180deg);
}

.language-switcher {
  position: relative;
}

.language-select {
  --el-select-input-color: rgba(255, 255, 255, 0.9);
  --el-select-border-color: rgba(255, 255, 255, 0.3);
  --el-select-hover-border-color: #fff;
  background-color: rgba(255, 255, 255, 0.1);
  border-radius: 4px;
}

.language-select .el-input__wrapper {
  background-color: transparent;
  border: 1px solid rgba(255, 255, 255, 0.3);
  border-radius: 4px;
}

.language-select .el-input__wrapper:hover {
  border-color: #fff;
}

.language-select .el-input__inner {
  color: rgba(255, 255, 255, 0.9);
  background-color: transparent;
}

</style>
