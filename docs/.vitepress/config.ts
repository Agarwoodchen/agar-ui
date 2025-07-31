import { defineConfig } from 'vitepress'

export default defineConfig({
  title: 'Agar UI',
  description: '组件库文档',
  themeConfig: {
    nav: [{ text: '按钮', link: '/components/button' }],
    sidebar: {
      '/components/': [
        {
          text: '基础组件',
          items: [{ text: 'Button 按钮', link: '/components/button' }]
        }
      ]
    }
  }
})
