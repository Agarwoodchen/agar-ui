<template>
  <div class="demo-page">
    <!-- 页面头部 -->
    <div class="page-header">
      <button class="back-button" @click="$router.back()">← 返回</button>
      <h1 class="page-title">Select 选择器组件</h1>
      <p class="page-description">
        功能丰富的下拉选择组件，支持多种状态和自定义功能
      </p>
    </div>

    <div class="demo-content">
      <!-- 基础用法 -->
      <div class="demo-section">
        <h3 class="section-title">基础用法</h3>
        <div class="select-group">
          <div class="select-item">
            <label>基础选择器</label>
            <agar-select
              v-model="basicValue"
              :options="basicOptions"
              placeholder="请选择水果"
            />
            <span class="select-value"
              >选中值: {{ basicValue || "未选择" }}</span
            >
          </div>
          <div class="select-item">
            <label>带清空功能</label>
            <agar-select
              v-model="clearableValue"
              :options="basicOptions"
              placeholder="可清空的选择器"
              clearable
            />
          </div>
        </div>
      </div>

      <!-- 禁用状态 -->
      <div class="demo-section">
        <h3 class="section-title">禁用状态</h3>
        <div class="select-group">
          <div class="select-item">
            <label>整体禁用</label>
            <agar-select
              v-model="disabledValue"
              :options="basicOptions"
              placeholder="禁用状态"
              disabled
            />
          </div>
        </div>
      </div>

      <!-- 加载状态 -->
      <div class="demo-section">
        <h3 class="section-title">加载状态</h3>
        <div class="select-group">
          <div class="select-item">
            <label>加载中</label>
            <agar-select
              v-model="loadingValue"
              :options="[]"
              placeholder="数据加载中..."
              loading
            />
          </div>
          <div class="select-item">
            <label>模拟异步加载</label>
            <agar-select
              v-model="asyncValue"
              :options="asyncOptions"
              placeholder="点击加载数据"
              :loading="isLoading"
              @focus="loadAsyncData"
            />
          </div>
        </div>
      </div>

      <!-- 状态样式 -->
      <div class="demo-section">
        <h3 class="section-title">状态样式</h3>
        <div class="select-group">
          <div class="select-item">
            <label>成功状态</label>
            <agar-select
              v-model="successValue"
              :options="basicOptions"
              placeholder="成功状态"
              status="success"
            />
          </div>
          <div class="select-item">
            <label>警告状态</label>
            <agar-select
              v-model="warningValue"
              :options="basicOptions"
              placeholder="警告状态"
              status="warning"
            />
          </div>
          <div class="select-item">
            <label>错误状态</label>
            <agar-select
              v-model="errorValue"
              :options="basicOptions"
              placeholder="错误状态"
              status="error"
            />
          </div>
        </div>
      </div>

      <!-- 不同尺寸 -->
      <div class="demo-section">
        <h3 class="section-title">不同尺寸</h3>
        <div class="select-group">
          <div class="select-item">
            <label>小尺寸</label>
            <agar-select
              v-model="smallValue"
              :options="basicOptions"
              placeholder="小尺寸选择器"
              size="small"
            />
          </div>
          <div class="select-item">
            <label>中等尺寸（默认）</label>
            <agar-select
              v-model="mediumValue"
              :options="basicOptions"
              placeholder="中等尺寸选择器"
              size="medium"
            />
          </div>
          <div class="select-item">
            <label>大尺寸</label>
            <agar-select
              v-model="largeValue"
              :options="basicOptions"
              placeholder="大尺寸选择器"
              size="large"
            />
          </div>
        </div>
      </div>

      <!-- 样式变化 -->
      <div class="demo-section">
        <h3 class="section-title">样式变化</h3>
        <div class="select-group">
          <div class="select-item full-width">
            <label>块级样式（占满容器宽度）</label>
            <agar-select
              v-model="blockValue"
              :options="basicOptions"
              placeholder="块级选择器"
              block
            />
          </div>
          <div class="select-item">
            <label>圆角样式</label>
            <agar-select
              v-model="roundValue"
              :options="basicOptions"
              placeholder="圆角选择器"
              round
            />
          </div>
          <div class="select-item">
            <label>圆角 + 块级</label>
            <agar-select
              v-model="roundBlockValue"
              :options="basicOptions"
              placeholder="圆角块级选择器"
              round
              block
            />
          </div>
        </div>
      </div>

      <!-- 提交按钮 -->
      <div class="demo-section">
        <h3 class="section-title">提交按钮功能</h3>
        <div class="select-group">
          <div class="select-item">
            <label>带提交按钮</label>
            <agar-select
              v-model="submitValue"
              :options="basicOptions"
              placeholder="选择后点击提交"
              showSubmit
              submitText="确认选择"
              @submit="handleSubmit"
            />
          </div>
          <div class="select-item">
            <label>自定义提交文本</label>
            <agar-select
              v-model="customSubmitValue"
              :options="basicOptions"
              placeholder="请选择"
              showSubmit
              submitText="🔍 搜索"
              @submit="handleCustomSubmit"
            />
          </div>
        </div>
        <div class="submit-log" v-if="submitLog">
          <p>{{ submitLog }}</p>
        </div>
      </div>

      <!-- 插槽功能 -->
      <div class="demo-section">
        <h3 class="section-title">插槽扩展</h3>
        <div class="select-group">
          <div class="select-item">
            <label>前缀插槽</label>
            <agar-select
              v-model="prefixValue"
              :options="basicOptions"
              placeholder="带前缀的选择器"
            >
              <template #prefix>🔍</template>
            </agar-select>
          </div>
          <div class="select-item">
            <label>后缀插槽</label>
            <agar-select
              v-model="suffixValue"
              :options="basicOptions"
              placeholder="带后缀的选择器"
            >
              <template #suffix>✅</template>
            </agar-select>
          </div>
          <div class="select-item">
            <label>前后缀组合</label>
            <agar-select
              v-model="combinedValue"
              :options="categoryOptions"
              placeholder="选择分类"
            >
              <template #prefix>📂</template>
              <template #suffix>⭐</template>
            </agar-select>
          </div>
        </div>
      </div>

      <!-- 复杂示例 -->
      <div class="demo-section">
        <h3 class="section-title">复杂示例</h3>
        <div class="select-group">
          <div class="select-item full-width">
            <label>全功能选择器</label>
            <agar-select
              v-model="complexValue"
              :options="complexOptions"
              placeholder="大尺寸圆角带提交按钮的选择器"
              size="large"
              round
              block
              showSubmit
              submitText="🚀 执行操作"
              status="success"
              @change="handleComplexChange"
              @submit="handleComplexSubmit"
            >
              <template #prefix>⚙️</template>
              <template #suffix>🎯</template>
            </agar-select>
          </div>
        </div>
        <div class="event-log" v-if="complexLog">
          <p>{{ complexLog }}</p>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref } from "vue";

// 基础选项数据
const basicOptions = [
  { label: "苹果", value: "apple" },
  { label: "香蕉", value: "banana" },
  { label: "橙子", value: "orange" },
  { label: "葡萄", value: "grape" },
  { label: "草莓", value: "strawberry" },
];

const categoryOptions = [
  { label: "前端开发", value: "frontend" },
  { label: "后端开发", value: "backend" },
  { label: "移动开发", value: "mobile" },
  { label: "数据科学", value: "data" },
];

const complexOptions = [
  { label: "创建新项目", value: "create" },
  { label: "导入现有项目", value: "import" },
  { label: "克隆远程仓库", value: "clone" },
  { label: "打开本地文件夹", value: "open" },
];

// 各种选择器的值
const basicValue = ref("");
const clearableValue = ref("apple");
const disabledValue = ref("banana");
const loadingValue = ref("");
const asyncValue = ref("");
const successValue = ref("");
const warningValue = ref("");
const errorValue = ref("");
const smallValue = ref("");
const mediumValue = ref("");
const largeValue = ref("");
const blockValue = ref("");
const roundValue = ref("");
const roundBlockValue = ref("");
const submitValue = ref("");
const customSubmitValue = ref("");
const prefixValue = ref("");
const suffixValue = ref("");
const combinedValue = ref("");
const complexValue = ref("");

// 异步加载相关
const isLoading = ref(false);
const asyncOptions = ref([]);

// 事件日志
const submitLog = ref("");
const complexLog = ref("");

// 异步加载数据
const loadAsyncData = async () => {
  if (asyncOptions.value.length > 0) return;

  isLoading.value = true;
  // 模拟API调用
  setTimeout(() => {
    asyncOptions.value = [
      { label: "异步选项 1", value: "async1" },
      { label: "异步选项 2", value: "async2" },
      { label: "异步选项 3", value: "async3" },
    ];
    isLoading.value = false;
  }, 1500);
};

// 提交事件处理
const handleSubmit = (value) => {
  submitLog.value = `提交了选中值: ${value} (${new Date().toLocaleTimeString()})`;
  setTimeout(() => {
    submitLog.value = "";
  }, 3000);
};

const handleCustomSubmit = (value) => {
  submitLog.value = `🔍 搜索操作: ${value} (${new Date().toLocaleTimeString()})`;
  setTimeout(() => {
    submitLog.value = "";
  }, 3000);
};

const handleComplexChange = (value) => {
  complexLog.value = `选择改变: ${value}`;
  setTimeout(() => {
    complexLog.value = "";
  }, 2000);
};

const handleComplexSubmit = (value) => {
  complexLog.value = `🚀 执行操作: ${value} (${new Date().toLocaleTimeString()})`;
  setTimeout(() => {
    complexLog.value = "";
  }, 3000);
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

.select-group {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
  gap: 20px;
}

.select-item {
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.select-item.full-width {
  grid-column: 1 / -1;
}

.select-item label {
  font-size: 0.9rem;
  font-weight: 500;
  color: #cccccc;
}

.select-value {
  font-size: 0.8rem;
  color: #888888;
  font-style: italic;
}

.submit-log,
.event-log {
  margin-top: 16px;
  min-height: 20px;
}

.submit-log p,
.event-log p {
  font-size: 0.9rem;
  color: #667eea;
  margin: 0;
  padding: 8px 12px;
  background: rgba(102, 126, 234, 0.1);
  border-radius: 6px;
  border-left: 3px solid #667eea;
}

@media (max-width: 768px) {
  .page-title {
    font-size: 2rem;
  }

  .demo-section {
    padding: 16px;
  }

  .select-group {
    grid-template-columns: 1fr;
    gap: 16px;
  }

  .back-button {
    position: static;
    margin-bottom: 16px;
  }
}
</style>
