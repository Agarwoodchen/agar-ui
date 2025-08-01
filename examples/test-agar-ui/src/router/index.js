import { createRouter, createWebHistory } from 'vue-router'
import Home from '../views/Home.vue'
import ButtonDemo from '../views/buttonDemo/buttonDemo.vue'
import InputDemo from '../views/inputDemo/inputDemo.vue'
import SelectDemo from '../views/selectDemo/selectDemo.vue'
import AccordionDemo from '../views/accordionDemo/accordionDemo.vue'

const routes = [
  {
    path: '/',
    name: 'Home',
    component: Home,
    meta: {
      title: 'Agar UI 组件库',
      description: '现代化的 Vue 3 组件库演示'
    }
  },
  {
    path: '/button',
    name: 'ButtonDemo',
    component: ButtonDemo,
    meta: {
      title: 'Button 按钮组件',
      description: '各种类型、尺寸、状态的按钮组件演示'
    }
  },
  {
    path: '/input',
    name: 'InputDemo',
    component: InputDemo,
    meta: {
      title: 'Input 输入框组件',
      description: '功能丰富的输入框组件演示'
    }
  },
  {
    path: '/select',
    name: 'SelectDemo',
    component: SelectDemo,
    meta: {
      title: 'Select 选择器组件',
      description: '下拉选择组件功能演示'
    }
  },
  {
    path: '/accordion',
    name: 'AccordionDemo',
    component: AccordionDemo,
    meta: {
      title: 'Accordion 手风琴组件',
      description: '可折叠内容展示组件演示'
    }
  },
  {
    // 404 页面
    path: '/:pathMatch(.*)*',
    name: 'NotFound',
    redirect: '/'
  }
]

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes,
  scrollBehavior(to, from, savedPosition) {
    return savedPosition || { top: 0 }
  }
})

export default router
