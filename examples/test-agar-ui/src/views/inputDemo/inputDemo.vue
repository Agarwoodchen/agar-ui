<template>
  <div class="demo-page">
    <!-- 页面头部 -->
    <div class="page-header">
      <button class="back-button" @click="$router.back()">← 返回</button>
      <h1 class="page-title">Input 输入框组件</h1>
      <p class="page-description">功能丰富的输入框，支持多种状态和交互特性</p>
    </div>

    <div class="demo-content">
      <!-- 基础用法 -->
      <div class="demo-section">
        <h3 class="section-title">基础用法</h3>
        <div class="input-group">
          <div class="input-item">
            <label>基础输入框</label>
            <agar-input v-model="basicInput" placeholder="请输入内容" />
            <span class="input-value">当前值: {{ basicInput || "空" }}</span>
          </div>
        </div>
      </div>

      <!-- 密码输入框 -->
      <div class="demo-section">
        <h3 class="section-title">密码输入框</h3>
        <div class="input-group">
          <div class="input-item">
            <label>密码输入（带显示切换）</label>
            <agar-input
              v-model="passwordInput"
              type="password"
              showPassword
              placeholder="请输入密码"
            />
          </div>
          <div class="input-item">
            <label>普通密码输入</label>
            <agar-input
              v-model="simplePassword"
              type="password"
              placeholder="不可切换显示"
            />
          </div>
        </div>
      </div>

      <!-- 可清空输入框 -->
      <div class="demo-section">
        <h3 class="section-title">可清空输入框</h3>
        <div class="input-group">
          <div class="input-item">
            <label>带清空按钮</label>
            <agar-input
              v-model="clearableInput"
              clearable
              placeholder="输入内容后显示清空按钮"
            />
          </div>
          <div class="input-item">
            <label>密码 + 清空 + 显示切换</label>
            <agar-input
              v-model="fullFeatureInput"
              type="password"
              clearable
              showPassword
              placeholder="全功能密码输入框"
            />
          </div>
        </div>
      </div>

      <!-- 不同尺寸 -->
      <div class="demo-section">
        <h3 class="section-title">不同尺寸</h3>
        <div class="input-group">
          <div class="input-item">
            <label>小尺寸</label>
            <agar-input
              v-model="sizeSmall"
              size="small"
              placeholder="小尺寸输入框"
            />
          </div>
          <div class="input-item">
            <label>中等尺寸（默认）</label>
            <agar-input
              v-model="sizeMedium"
              size="medium"
              placeholder="中等尺寸输入框"
            />
          </div>
          <div class="input-item">
            <label>大尺寸</label>
            <agar-input
              v-model="sizeLarge"
              size="large"
              placeholder="大尺寸输入框"
            />
          </div>
        </div>
      </div>

      <!-- 状态样式 -->
      <div class="demo-section">
        <h3 class="section-title">状态样式</h3>
        <div class="input-group">
          <div class="input-item">
            <label>成功状态</label>
            <agar-input
              v-model="successInput"
              status="success"
              placeholder="成功状态输入框"
            />
          </div>
          <div class="input-item">
            <label>警告状态</label>
            <agar-input
              v-model="warningInput"
              status="warning"
              placeholder="警告状态输入框"
            />
          </div>
          <div class="input-item">
            <label>错误状态</label>
            <agar-input
              v-model="errorInput"
              status="error"
              placeholder="错误状态输入框"
            />
          </div>
        </div>
      </div>

      <!-- 禁用和只读 -->
      <div class="demo-section">
        <h3 class="section-title">禁用和只读</h3>
        <div class="input-group">
          <div class="input-item">
            <label>禁用状态</label>
            <agar-input
              v-model="disabledInput"
              disabled
              placeholder="禁用状态"
            />
          </div>
          <div class="input-item">
            <label>只读状态</label>
            <agar-input
              v-model="readonlyInput"
              readonly
              placeholder="只读状态"
            />
          </div>
        </div>
      </div>

      <!-- 加载状态 -->
      <div class="demo-section">
        <h3 class="section-title">加载状态</h3>
        <div class="input-group">
          <div class="input-item">
            <label>加载中</label>
            <agar-input
              v-model="loadingInput"
              loading
              placeholder="加载状态输入框"
            />
          </div>
        </div>
      </div>

      <!-- 圆角和块级 -->
      <div class="demo-section">
        <h3 class="section-title">样式变化</h3>
        <div class="input-group">
          <div class="input-item">
            <label>圆角样式</label>
            <agar-input v-model="roundInput" round placeholder="圆角输入框" />
          </div>
          <div class="input-item full-width">
            <label>块级样式</label>
            <agar-input
              v-model="blockInput"
              block
              placeholder="块级输入框（占满容器宽度）"
            />
          </div>
        </div>
      </div>

      <!-- 插槽示例 -->
      <div class="demo-section">
        <h3 class="section-title">插槽扩展</h3>
        <div class="input-group">
          <div class="input-item">
            <label>前缀插槽</label>
            <agar-input v-model="prefixInput" placeholder="搜索内容">
              <template #prefix>🔍</template>
            </agar-input>
          </div>
          <div class="input-item">
            <label>后缀插槽</label>
            <agar-input v-model="suffixInput" placeholder="输入网址">
              <template #suffix>.com</template>
            </agar-input>
          </div>
          <div class="input-item">
            <label>前后缀组合</label>
            <agar-input v-model="combinedInput" placeholder="金额">
              <template #prefix>¥</template>
              <template #suffix>.00</template>
            </agar-input>
          </div>
        </div>
      </div>

      <!-- 复杂示例 -->
      <div class="demo-section">
        <h3 class="section-title">复杂示例</h3>
        <div class="input-group">
          <div class="input-item">
            <label>全功能输入框</label>
            <agar-input
              v-model="complexInput"
              type="password"
              size="large"
              round
              clearable
              showPassword
              status="success"
              placeholder="大尺寸圆角密码输入框"
              @focus="handleFocus"
              @blur="handleBlur"
            >
              <template #prefix>🔐</template>
            </agar-input>
            <div class="event-log">
              <p v-if="focusLog">{{ focusLog }}</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref } from "vue";

// 各种输入框的值
const basicInput = ref("");
const passwordInput = ref("");
const simplePassword = ref("");
const clearableInput = ref("可以清空的内容");
const fullFeatureInput = ref("");
const sizeSmall = ref("");
const sizeMedium = ref("");
const sizeLarge = ref("");
const successInput = ref("验证成功");
const warningInput = ref("需要注意");
const errorInput = ref("输入错误");
const disabledInput = ref("禁用状态的值");
const readonlyInput = ref("只读状态的值");
const loadingInput = ref("");
const roundInput = ref("");
const blockInput = ref("");
const prefixInput = ref("");
const suffixInput = ref("");
const combinedInput = ref("");
const complexInput = ref("");

// 事件处理
const focusLog = ref("");

const handleFocus = (event) => {
  focusLog.value = `输入框获得焦点: ${new Date().toLocaleTimeString()}`;
  setTimeout(() => {
    focusLog.value = "";
  }, 2000);
};

const handleBlur = (event) => {
  focusLog.value = `输入框失去焦点: ${new Date().toLocaleTimeString()}`;
  setTimeout(() => {
    focusLog.value = "";
  }, 2000);
};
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
  content: "";
  width: 4px;
  height: 20px;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  border-radius: 2px;
}

.input-group {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
  gap: 20px;
}

.input-item {
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.input-item.full-width {
  grid-column: 1 / -1;
}

.input-item label {
  font-size: 0.9rem;
  font-weight: 500;
  color: #cccccc;
}

.input-value {
  font-size: 0.8rem;
  color: #888888;
  font-style: italic;
}

.event-log {
  margin-top: 8px;
  min-height: 20px;
}

.event-log p {
  font-size: 0.8rem;
  color: #667eea;
  margin: 0;
  padding: 4px 8px;
  background: rgba(102, 126, 234, 0.1);
  border-radius: 4px;
}

@media (max-width: 768px) {
  .page-title {
    font-size: 2rem;
  }

  .demo-section {
    padding: 16px;
  }

  .input-group {
    grid-template-columns: 1fr;
    gap: 16px;
  }

  .back-button {
    position: static;
    margin-bottom: 16px;
  }
}
</style>
