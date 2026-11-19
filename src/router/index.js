// @ts-nocheck
import {createRouter, createWebHashHistory} from "vue-router"

import Nprogress from 'nprogress'
import 'nprogress/nprogress.css'

// 路由懒加载：访问时才加载对应页面，减小首屏体积
const routes = [
    {path: '/', redirect: '/home'},

    // 工作台布局（内部通过 <router-view> 承载子页面）
    {
        path: '/work',
        redirect: '/work/index',
        component: () => import('../components/Framework/work1.vue'),
        meta: {title: '工作台'},
        children: [{
            path: 'index',
            name: 'index',
            component: () => import('../components/index.vue'),
            meta: {title: '首页'}
        }]
    },

    {
        path: '/home',
        name: 'HelloWorld',
        component: () => import('../components/HelloWorld.vue'),
        meta: {title: '日历'}
    }, {
        path: '/rests_tabs',
        name: 'rests_tabs',
        component: () => import('@/components/rests/rests_tabs.vue'),
        meta: {title: 'rests_tabs'}
    }, {
        path: '/rests_table',
        name: 'rests_table',
        component: () => import('@/components/rests/rests_table.vue'),
        meta: {title: 'rests_table'}
    },{
        path:'/css',
        name:"cssStyle",
        children:[
            {
                path: 'vue3_cssStyle',
                name: 'vue3_cssStyle',
                component: () => import('@/components/cssStyle/vue3_cssStyle.vue'),
                meta: {title: 'vue3_css1'}
            },
            {
                path:'css_displayGrid',
                name:'css_displayGrid',
                component:()=>import('@/components/cssStyle/css_displayGrid.vue'),
                meta:{title:'displaygrid布局'}
            }
        ]
    },
    //  {
    //     path: '/vue3_cssStyle',
    //     name: 'vue3_cssStyle',
    //     component: () => import('@/components/cssStyle/vue3_cssStyle.vue'),
    //     meta: {title: 'vue3_css1'}
    // },
     {
        path: '/animation/carousel',
        name: 'carousel',
        component: () => import('@/components/animation/carousel.vue'),
        meta: {title: '轮播图'}
    }, {
        path: '/animation/vanta',
        name: 'vanta',
        component: () => import('@/components/animation/vanta.vue'),
        meta: {title: 'vanta背景'}
    }, {
        path: '/animation/hoverResult',
        name: 'hoverResult',
        component: () => import('@/components/animation/hoverResult.vue'),
        meta: {title: 'hover效果'}
    }, {
        path: '/animation/dragTabs',
        name: 'dragTabs',
        component: () => import('@/components/animation/dragTabs.vue'),
        meta: {title: '拖拽Tabs'}
    }, {
        path: '/js/stochastic',
        name: 'stochastic',
        component: () => import('@/components/comJs/stochastic.vue'),
        meta: {title: 'stochastic随机生成'}
    }, {
        path: '/an/echarts',
        name: 'echarts',
        component: () => import('@/components/plugins/echarts.vue'),
        meta: {title: 'echarts绘图'}
    }, {
        path: '/fun/export',
        name: 'export',
        component: () => import('@/components/function/export.vue'),
        meta: {title: '导入导出'}
    },

    // 兜底：未匹配到的地址回到首页，避免白屏
    {path: '/:pathMatch(.*)*', redirect: '/home'}
]

const router = createRouter({
    history: createWebHashHistory(),
    routes,
    // 前进后退时恢复滚动位置，普通跳转回到顶部
    scrollBehavior(to, from, savedPosition) {
        return savedPosition || {top: 0}
    }
})

Nprogress.configure({
    showSpinner: false
})

router.beforeEach((to, from, next) => {
    // 仅在不同页面间跳转时显示进度条
    if (to.path !== from.path) {
        Nprogress.start()
    }
    next()
})

router.afterEach((to) => {
    Nprogress.done()
    // 统一维护页面标题，无需在每个页面内单独设置
    document.title = to.meta.title ? `${to.meta.title} - vue3-vite` : 'vue3-vite'
})

router.onError(() => {
    // 加载失败时关闭进度条，避免进度条卡住
    Nprogress.done()
})

export default router
