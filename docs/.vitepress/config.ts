import { defineConfig } from 'vitepress'

export default defineConfig({
  title: 'Agar UI',
  description: '组件库文档',
  themeConfig: {
    nav: [
      { text: '按钮', link: '/components/button' },
      { text: '输入框', link: '/components/input' },
      { text: '表单', link: '/components/form' }
    ],
    sidebar: {
      '/components/': [
        {
          text: '基础组件',
          items: [
            { text: 'Button 按钮', link: '/components/button' }
          ]
        },
        {
          text: 'Form 表单',
          items: [
            { text: 'Input 输入框', link: '/components/input' },
            { text: 'Form 表单', link: '/components/form' }
          ]
        }
      ]
    }
  }
})
