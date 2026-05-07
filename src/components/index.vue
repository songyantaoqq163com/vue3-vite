<template>
      <h3> 项目搭建 npm create vite@latest</h3>
        <el-button v-for="item in menusData" :key="item.index">{{ item.name }}</el-button>
       
</template>

<script setup>
import { ref ,onMounted,getCurrentInstance} from "vue";
import bus from '../js/bus'
const menusData=ref([])

onMounted(()=>{
    bus.on('menu_emit',(data)=>{
        console.log('收到的数据',data)
        menusData.value=data
    })
})

</script>

<style>

</style>