<template>
  <div>
    <el-row>
      <el-col :span="24">
        <div class="menu_top">{{$t('asides.asideName')}}</div>
        <el-menu
          :default-active=defaultValue
          class="menu_left"
          unique-opened=true
          router
          @select="handleSelect"
        >
          <menutree :data="menu_data"></menutree>
        </el-menu>
      </el-col>
    </el-row>
  </div>
</template>

<script setup>
import { ref ,onMounted,getCurrentInstance} from "vue";
import menutree from "./menutree.vue";
import {useDataStore} from '../store/store'
import { useI18n } from 'vue-i18n'
import { computed } from 'vue'

const {Proxy}=getCurrentInstance()
const store=useDataStore()
const { t } = useI18n()
const menu_data =  computed(()=>[
  {
    id:'0',
    name:t('asides.asideIndex'),
    url:'/home'
  },
  {
    id: "1",
    name: t('asides.asideElse'),
    children: [
      {
        id: "1-1",
        name: "知识点",
        url: "/rests_tabs",
      },
      {
        id:'1-2',
        name:'el-table',
        url:'/rests_table'
      }
    ],
  },
  {
    id: "2",
    name: "Css",
    children: [
      {
        id: "2-1",
        name: "样式布局1",
        url: "/vue3_cssStyle",
      }
    ],
  },
  {
    id:"3",
    name: t('asides.asideCartoon'),
    children:[
      {
        id:"3-1",
        name:"轮播图",
        url:"/animation/carousel"
      },{
        id:"3-2",
        name:'Vanta.js',
        url:"/animation/vanta"
      },{
        id:'3-3',
        name:"hover效果",
        url:'/animation/hoverResult'
      },{
        id:'3-4',
        name:"拖拽Tabs",
        url:"/animation/dragTabs"
      }
    ]
  },{
    id:'4',
    name:'Js',
    children:[
      {
        id:'4-1',
        name:'随机生成',
        url:'/js/stochastic'
      }
    ]
  },{
    id:'5',
    name:t('asides.asideEcharts'),
    children:[
      {
        id:'5-1',
        name:'echarts',
        url:'/an/echarts'
      }
    ]
  },{
    id:'6',
    name:'功能',
    children:[
      {
        id:'6-1',
        name:'导入导出',
        url:'/fun/export'
      }
    ]
  }
]);
const defaultValue=ref('0')

const fetchData=async()=>{
   store.increment(menu_data.value);
}
onMounted(fetchData)

const fullValue=computed(()=>{return sessionStorage.getItem('menu_index')})
defaultValue.value=fullValue.value

function handleSelect(row){
  sessionStorage.setItem('menu_index',row)
}

</script>

<style scoped>
.menu_top {
  height: 56px;
  line-height: 56px;
  text-align: center;
  background: linear-gradient(135deg, #001529 0%, #1890ff 100%);
  color: #fff;
  font-weight: 600;
  font-size: 16px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.15);
}

.menu_left {
  height: calc(100vh - 56px);
  background-color: #001529;
  border-right: 1px solid rgba(255, 255, 255, 0.05);
}

/* 菜单样式覆盖 */
.menu_left :deep(.el-menu) {
  border-right: none;
  background-color: #001529;
}

.menu_left :deep(.el-menu-item) {
  color: rgba(255, 255, 255, 0.7);
  margin: 4px 8px;
  border-radius: 6px;
  transition: all 0.3s ease;
}

.menu_left :deep(.el-menu-item:hover) {
  background-color: rgba(24, 144, 255, 0.2) !important;
  color: #1890ff !important;
}

.menu_left :deep(.el-menu-item.is-active) {
  background-color: rgba(24, 144, 255, 0.3) !important;
  color: #1890ff !important;
  font-weight: 500;
}

.menu_left :deep(.el-sub-menu__title) {
  color: rgba(255, 255, 255, 0.8);
  margin: 4px 8px;
  border-radius: 6px;
  transition: all 0.3s ease;
}

.menu_left :deep(.el-sub-menu__title:hover) {
  background-color: rgba(24, 144, 255, 0.2) !important;
  color: #1890ff !important;
}

.menu_left :deep(.el-sub-menu.is-opened > .el-sub-menu__title) {
  background-color: rgba(24, 144, 255, 0.2) !important;
  color: #1890ff !important;
}

.menu_left :deep(.el-sub-menu .el-menu-item) {
  padding-left: 40px !important;
}

.menu_left :deep(.el-menu-item .el-icon),
.menu_left :deep(.el-sub-menu__title .el-icon) {
  color: rgba(255, 255, 255, 0.6);
  transition: color 0.3s ease;
}

.menu_left :deep(.el-menu-item:hover .el-icon),
.menu_left :deep(.el-menu-item.is-active .el-icon),
.menu_left :deep(.el-sub-menu__title:hover .el-icon) {
  color: #1890ff !important;
}

</style>