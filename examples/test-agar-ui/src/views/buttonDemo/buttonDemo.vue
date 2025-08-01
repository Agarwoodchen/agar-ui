<template>
  <div class="demo-page">
    <!-- 页面头部 -->
    <div class="page-header">
      <button class="back-button" @click="$router.back()">← 返回</button>
      <h1 class="page-title">Button 按钮组件</h1>
      <p class="page-description">常用的操作按钮，支持多种类型、尺寸和状态</p>
    </div>

    <div class="demo-content">
      <!-- 类型演示 -->
      <div class="demo-section">
        <h3 class="section-title">按钮类型</h3>
        <div class="button-group">
          <agar-button type="default">默认</agar-button>
          <agar-button type="primary">主要</agar-button>
          <agar-button type="success">成功</agar-button>
          <agar-button type="warning">警告</agar-button>
          <agar-button type="danger">危险</agar-button>
          <agar-button type="info">信息</agar-button>
          <agar-button text type="text">文字</agar-button>
          <agar-button link type="link">链接</agar-button>
        </div>
      </div>

      <!-- 尺寸 -->
      <div class="demo-section">
        <h3 class="section-title">按钮尺寸</h3>
        <div class="button-group">
          <agar-button size="small">小尺寸</agar-button>
          <agar-button size="medium">中尺寸</agar-button>
          <agar-button size="large">大尺寸</agar-button>
        </div>
      </div>

      <!-- 禁用状态 -->
      <div class="demo-section">
        <h3 class="section-title">禁用状态</h3>
        <div class="button-group">
          <agar-button disabled>默认禁用</agar-button>
          <agar-button type="primary" disabled>主要禁用</agar-button>
          <agar-button type="success" disabled>成功禁用</agar-button>
        </div>
      </div>

      <!-- 加载状态 -->
      <div class="demo-section">
        <h3 class="section-title">加载状态</h3>
        <div class="button-group">
          <agar-button loading>默认加载</agar-button>
          <agar-button type="primary" loading>
            <template #loading>⏳ 加载中</template>
          </agar-button>
          <agar-button type="success" loading>处理中</agar-button>
        </div>
      </div>

      <!-- 圆角和圆形 -->
      <div class="demo-section">
        <h3 class="section-title">形状样式</h3>
        <div class="button-group">
          <agar-button round type="success">圆角按钮</agar-button>
          <agar-button circle type="primary">
            <template #icon>❤️</template>
          </agar-button>
          <agar-button circle type="warning">
            <template #icon">⚙️</template>
          </agar-button>
        </div>
      </div>

      <!-- 块级按钮 -->
      <div class="demo-section">
        <h3 class="section-title">块级按钮</h3>
        <div class="block-demo">
          <agar-button block type="primary">块级主要按钮</agar-button>
          <agar-button block type="success">块级成功按钮</agar-button>
        </div>
      </div>

      <!-- 边框按钮 -->
      <div class="demo-section">
        <h3 class="section-title">边框样式</h3>
        <div class="button-group">
          <agar-button border type="primary">边框按钮</agar-button>
          <agar-button border type="success">成功边框</agar-button>
          <agar-button border disabled>禁用边框</agar-button>
        </div>
      </div>

      <!-- 组合示例 -->
      <div class="demo-section">
        <h3 class="section-title">组合示例</h3>
        <div class="combination-demo">
          <div class="demo-row">
            <agar-button type="primary" size="large" round>大圆角主要</agar-button>
            <agar-button type="success" size="medium" border>中等边框成功</agar-button>
            <agar-button type="warning" size="small" circle>
              <template #icon>!</template>
            </agar-button>
          </div>
          <div class="demo-row">
            <agar-button type="danger" loading round>危险加载</agar-button>
            <agar-button type="info" disabled border>信息禁用边框</agar-button>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
// 这里可以添加一些交互逻辑
</script>

<style scoped>
.demo-page {
  min-height: 100vh;
  background: linear-gradient(135deg, #0f0f0f 0%, #1a1a1a 100%);
  color: #e0e0e0;
  padding: 20px;
}

.page-header {
  max-width: 1200px;
  margin: 0 auto 40px;
  text-align: center;
  position: relative;
}

.back-button {
  position: absolute;
  left: 0;
  top: 0;
  background: linear-gradient(145deg, #2a2a2a, #1e1e1e);
  border: 1px solid #404040;
  color: #e0e0e0;
  padding: 8px 16px;
  border-radius: 8px;
  cursor: pointer;
  transition: all 0.3s ease;
}

.back-button:hover {
  background: linear-gradient(145deg, #3a3a3a, #2e2e2e);
  transform: translateX(-2px);
}

.page-title {
  font-size: 2.5rem;
  font-weight: 700;
  margin-bottom: 12px;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
}

.page-description {
  font-size: 1.1rem;
  color: #b8b8b8;
  margin: 0;
}

.demo-content {
  max-width: 1200px;
  margin: 0 auto;
}

.demo-section {
  background: linear-gradient(145deg, #1e1e1e, #2a2a2a);
  border: 1px solid #404040;
  border-radius: 12px;
  padding: 24px;
  margin-bottom: 24px;
}

.section-title {
  font-size: 1.3rem;
  font-weight: 600;
  color: #ffffff;
  margin-bottom: 20px;
  margin-top: 0;
  display: flex;
  align-items: center;
  gap: 8px;
}

.section-title::before {
  content: '';
  width: 4px;
  height: 20px;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  border-radius: 2px;
}

.button-group {
  display: flex;
  gap: 12px;
  flex-wrap: wrap;
  align-items: center;
}

.block-demo {
  display: flex;
  flex-direction: column;
  gap: 12px;
  max-width: 400px;
}

.combination-demo {
  display: flex;
  flex-direction: column;
  gap: 16px;
}

.demo-row {
  display: flex;
  gap: 12px;
  flex-wrap: wrap;
  align-items: center;
}

@media (max-width: 768px) {
  .page-title {
    font-size: 2rem;
  }
  
  .demo-section {
    padding: 16px;
  }
  
  .button-group {
    gap: 8px;
  }
  
  .demo-row {
    gap: 8px;
  }
  
  .back-button {
    position: static;
    margin-bottom: 16px;
  }
}
</style>