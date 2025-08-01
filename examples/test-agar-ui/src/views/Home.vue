<template>
  <div class="home-container">
    <!-- 头部标题 -->
    <header class="home-header">
      <h1 class="main-title">Agar UI</h1>
      <p class="subtitle">现代化的 Vue 3 组件库演示</p>
    </header>

    <!-- 组件卡片网格 -->
    <div class="component-grid">
      <!-- Button 组件卡片 -->
      <div class="component-card" @click="navigateTo('/button')">
        <div class="card-icon">🔘</div>
        <h3 class="card-title">Button 按钮</h3>
        <p class="card-description">
          各种类型、尺寸、状态的按钮组件，支持加载、禁用、圆角等特性
        </p>
        <div class="card-tags">
          <span class="tag">基础组件</span>
          <span class="tag">交互</span>
        </div>
        <div class="card-arrow">→</div>
      </div>

      <!-- Input 组件卡片 -->
      <div class="component-card" @click="navigateTo('/input')">
        <div class="card-icon">📝</div>
        <h3 class="card-title">Input 输入框</h3>
        <p class="card-description">
          功能丰富的输入框组件，支持密码显示、清除按钮、状态提示等
        </p>
        <div class="card-tags">
          <span class="tag">表单组件</span>
          <span class="tag">输入</span>
        </div>
        <div class="card-arrow">→</div>
      </div>

      <!-- Select 组件卡片 -->
      <div class="component-card" @click="navigateTo('/select')">
        <div class="card-icon">📋</div>
        <h3 class="card-title">Select 选择器</h3>
        <p class="card-description">
          下拉选择组件，支持搜索、多选、自定义模板、提交按钮等功能
        </p>
        <div class="card-tags">
          <span class="tag">表单组件</span>
          <span class="tag">选择</span>
        </div>
        <div class="card-arrow">→</div>
      </div>

      <!-- Accordion 组件卡片 -->
      <div class="component-card" @click="navigateTo('/accordion')">
        <div class="card-icon">📄</div>
        <h3 class="card-title">Accordion 手风琴</h3>
        <p class="card-description">
          可折叠内容展示组件，支持单选/多选模式、流畅动画、自定义插槽
        </p>
        <div class="card-tags">
          <span class="tag">展示组件</span>
          <span class="tag">折叠</span>
        </div>
        <div class="card-arrow">→</div>
      </div>
    </div>

    <!-- 底部信息 -->
    <footer class="home-footer">
      <div class="feature-list">
        <div class="feature-item">
          <span class="feature-icon">⚡</span>
          <span>Vue 3 + Composition API</span>
        </div>
        <div class="feature-item">
          <span class="feature-icon">🎨</span>
          <span>暗色主题设计</span>
        </div>
        <div class="feature-item">
          <span class="feature-icon">📱</span>
          <span>响应式布局</span>
        </div>
        <div class="feature-item">
          <span class="feature-icon">🚀</span>
          <span>高性能动画</span>
        </div>
      </div>
    </footer>
  </div>
</template>

<script setup>
import { useRouter } from "vue-router";

const router = useRouter();

const navigateTo = (path) => {
  router.push(path);
};
</script>

<style scoped>
.home-container {
  min-height: 100vh;
  background: linear-gradient(135deg, #0f0f0f 0%, #1a1a1a 100%);
  color: #e0e0e0;
  padding: 40px 20px;
  width: 100%;
}

.home-header {
  text-align: center;
  margin-bottom: 60px;
}

.main-title {
  font-size: 3.5rem;
  font-weight: 700;
  margin-bottom: 16px;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
  letter-spacing: -0.02em;
}

.subtitle {
  font-size: 1.2rem;
  color: #b8b8b8;
  margin: 0;
  font-weight: 300;
}

.component-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(320px, 1fr));
  gap: 24px;
  max-width: 1200px;
  margin: 0 auto 60px;
}

.component-card {
  background: linear-gradient(145deg, #1e1e1e, #2a2a2a);
  border: 1px solid #404040;
  border-radius: 16px;
  padding: 28px;
  cursor: pointer;
  transition: all 0.4s cubic-bezier(0.4, 0, 0.2, 1);
  position: relative;
  overflow: hidden;
}

.component-card::before {
  content: "";
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  height: 3px;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  transform: scaleX(0);
  transition: transform 0.4s cubic-bezier(0.4, 0, 0.2, 1);
}

.component-card:hover {
  transform: translateY(-8px);
  box-shadow: 0 20px 40px rgba(0, 0, 0, 0.4);
  border-color: #667eea;
}

.component-card:hover::before {
  transform: scaleX(1);
}

.card-icon {
  font-size: 2.5rem;
  margin-bottom: 16px;
  display: block;
}

.card-title {
  font-size: 1.5rem;
  font-weight: 600;
  color: #ffffff;
  margin-bottom: 12px;
  margin-top: 0;
}

.card-description {
  color: #b8b8b8;
  line-height: 1.6;
  margin-bottom: 20px;
  font-size: 0.95rem;
}

.card-tags {
  display: flex;
  gap: 8px;
  margin-bottom: 16px;
  flex-wrap: wrap;
}

.tag {
  background: rgba(102, 126, 234, 0.2);
  color: #667eea;
  padding: 4px 8px;
  border-radius: 6px;
  font-size: 0.8rem;
  font-weight: 500;
}

.card-arrow {
  position: absolute;
  top: 24px;
  right: 24px;
  font-size: 1.2rem;
  color: #667eea;
  opacity: 0;
  transform: translateX(-10px);
  transition: all 0.3s ease;
}

.component-card:hover .card-arrow {
  opacity: 1;
  transform: translateX(0);
}

.home-footer {
  text-align: center;
  padding-top: 40px;
  border-top: 1px solid #404040;
}

.feature-list {
  display: flex;
  justify-content: center;
  gap: 40px;
  flex-wrap: wrap;
  max-width: 600px;
  margin: 0 auto;
}

.feature-item {
  display: flex;
  align-items: center;
  gap: 8px;
  color: #b8b8b8;
  font-size: 0.9rem;
}

.feature-icon {
  font-size: 1.2rem;
}

@media (max-width: 768px) {
  .main-title {
    font-size: 2.5rem;
  }

  .component-grid {
    grid-template-columns: 1fr;
    gap: 16px;
  }

  .feature-list {
    gap: 20px;
  }

  .feature-item {
    font-size: 0.8rem;
  }
}
</style>
