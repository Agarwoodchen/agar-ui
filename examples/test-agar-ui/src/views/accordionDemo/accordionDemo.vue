<template>
  <div class="demo-container">
    <h2>Vue手风琴组件示例</h2>

    <!-- 基础用法 -->
    <div class="demo-section">
      <h3>基础用法</h3>
      <AgarAccordion
        :items="basicItems"
        v-model="activeBasic"
        @change="handleChange"
      />
    </div>

    <!-- 多选模式 -->
    <div class="demo-section">
      <h3>多选模式（非手风琴）</h3>
      <AgarAccordion
        :items="basicItems"
        :accordion="false"
        v-model="activeMultiple"
      />
    </div>

    <!-- 自定义内容插槽 -->
    <div class="demo-section">
      <h3>自定义内容</h3>
      <AgarAccordion :items="customItems">
        <template #title="{ item, index }">
          <span style="color: #409eff">🎯 {{ item.title }}</span>
        </template>

        <template #content="{ item, index }">
          <div style="padding: 10px; background: #f0f9ff; border-radius: 4px">
            <p>
              <strong>{{ item.title }}</strong>
            </p>
            <p>{{ item.content }}</p>
            <button
              @click="handleButtonClick(index)"
              style="
                margin-top: 8px;
                padding: 4px 8px;
                background: #409eff;
                color: white;
                border: none;
                border-radius: 4px;
              "
            >
              操作按钮
            </button>
          </div>
        </template>
      </AgarAccordion>
    </div>

    <!-- 不同尺寸 -->
    <div class="demo-section">
      <h3>不同尺寸</h3>

      <h4>小尺寸</h4>
      <AgarAccordion
        :items="sizeItems"
        size="small"
        style="margin-bottom: 16px"
      />

      <h4>中等尺寸（默认）</h4>
      <AgarAccordion
        :items="sizeItems"
        size="medium"
        style="margin-bottom: 16px"
      />

      <h4>大尺寸</h4>
      <AgarAccordion :items="sizeItems" size="large" />
    </div>

    <!-- 圆角和无边框 -->
    <div class="demo-section">
      <h3>样式变化</h3>

      <h4>圆角样式</h4>
      <AgarAccordion :items="styleItems" round style="margin-bottom: 16px" />

      <h4>无边框样式</h4>
      <AgarAccordion :items="styleItems" :border="false" />
    </div>

    <!-- 禁用状态 -->
    <div class="demo-section">
      <h3>禁用状态</h3>
      <AgarAccordion :items="disabledItems" />
    </div>

    <div class="demo-info">
      <p><strong>当前激活项：</strong></p>
      <p>基础模式：{{ activeBasic }}</p>
      <p>多选模式：{{ activeMultiple }}</p>
    </div>
  </div>
</template>

<script setup>
import { ref } from "vue";

// 响应式数据
const activeBasic = ref(0);
const activeMultiple = ref([0, 2]);

// 基础数据
const basicItems = ref([
  {
    title: "什么是Vue.js？",
    content:
      "Vue.js是一套用于构建用户界面的渐进式JavaScript框架。与其它大型框架不同的是，Vue被设计为可以自底向上逐层应用。",
  },
  {
    title: "Vue的核心特性",
    content:
      "Vue.js具有响应式数据绑定、组件化开发、虚拟DOM、指令系统等核心特性，使得开发更加高效和灵活。",
  },
  {
    title: "Vue 3的新特性",
    content:
      "Vue 3带来了Composition API、更好的性能、更小的包体积、更好的TypeScript支持等众多改进。",
  },
]);

// 自定义内容数据
const customItems = ref([
  {
    title: "前端开发",
    content: "包括HTML、CSS、JavaScript等技术栈的学习和应用。",
  },
  {
    title: "后端开发",
    content: "涉及服务器端编程语言、数据库设计、API开发等内容。",
  },
]);

// 尺寸演示数据
const sizeItems = ref([
  {
    title: "第一项",
    content: "这是第一项的内容，用来演示不同尺寸的效果。",
  },
  {
    title: "第二项",
    content: "这是第二项的内容，可以看到不同尺寸下的视觉差异。",
  },
]);

// 样式演示数据
const styleItems = ref([
  {
    title: "样式演示",
    content: "这里展示了不同样式配置下的手风琴效果。",
  },
  {
    title: "视觉效果",
    content: "可以通过props调整边框、圆角等视觉样式。",
  },
]);

// 禁用状态数据
const disabledItems = ref([
  {
    title: "正常项目",
    content: "这是一个正常可以点击的项目。",
  },
  {
    title: "禁用项目",
    content: "这个项目被禁用了，无法点击。",
    disabled: true,
  },
  {
    title: "另一个正常项目",
    content: "这又是一个正常的项目。",
  },
]);

// 事件处理
const handleChange = (value) => {
  console.log("手风琴状态改变：", value);
};

const handleButtonClick = (index) => {
  alert(`点击了第 ${index + 1} 个按钮`);
};
</script>

<style scoped>
.demo-container {
  max-width: 800px;
  margin: 0 auto;
  padding: 20px;
  /* background-color: #0f0f0f; */
  min-height: 100vh;
  color: #e0e0e0;
}

.demo-section {
  margin-bottom: 40px;
}

.demo-section h3 {
  color: #ffffff;
  margin-bottom: 16px;
  font-size: 20px;
  font-weight: 600;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
}

.demo-section h4 {
  color: #cccccc;
  margin-bottom: 12px;
  font-size: 16px;
  font-weight: 500;
}

.demo-info {
  margin-top: 40px;
  padding: 20px;
  background: linear-gradient(145deg, #1a1a1a, #2d2d2d);
  border-radius: 12px;
  border: 1px solid #404040;
  box-shadow: 0 8px 32px rgba(0, 0, 0, 0.3);
}

.demo-info p {
  margin: 8px 0;
  font-size: 14px;
  color: #b8b8b8;
}

.demo-info p:first-child {
  font-weight: 600;
  color: #ffffff;
  margin-bottom: 12px;
}

/* 全局暗色主题 */
body {
  background-color: #0f0f0f;
  color: #e0e0e0;
  font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif;
}
</style>
