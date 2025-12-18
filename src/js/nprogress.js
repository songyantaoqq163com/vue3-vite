import NProgress from 'nprogress'
import 'nprogress/nprogress.css'

// 全局配置
NProgress.configure({
    // 动画方式
    easing: 'ease',

    // 递增进度条的速度
    speed: 500,

    // 是否显示加载ico
    showSpinner: false,

    // 自动递增间隔
    trickleSpeed: 200,

    // 初始化时的最小百分比
    minimum: 0.08,

    // 父容器
    parent: 'body',

    // 模板
    template: `
    <div class="bar" role="bar">
      <div class="peg"></div>
    </div>
    <div class="spinner" role="spinner">
      <div class="spinner-icon"></div>
    </div>
  `
})

// 自定义方法
export const start = () => {
    NProgress.start()
}

export const done = (force = false) => {
    NProgress.done()
}

export const set = (n) => {
    NProgress.set(n)
}

export const inc = (n) => {
    if (!n) {
        // 使用配置的trickleSpeed自动递增
        NProgress.inc()
    } else {
        NProgress.inc(n)
    }
}

export const configure = (options) => {
    NProgress.configure(options)
}

export default NProgress