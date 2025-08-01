<template>
  <HelloWorld msg="Vite + Vue" />
  <div style="display: flex; flex-direction: column; gap: 24px">
    <!-- 类型演示 -->
    <div>
      <h3>类型</h3>
      <agar-button type="default">默认</agar-button>
      <agar-button type="primary">主要</agar-button>
      <agar-button type="success">成功</agar-button>
      <agar-button type="warning">警告</agar-button>
      <agar-button type="danger">危险</agar-button>
      <agar-button type="info">信息</agar-button>
      <agar-button text type="text">文字</agar-button>
      <agar-button link type="link">链接</agar-button>
    </div>

    <!-- 尺寸 -->
    <div>
      <h3>尺寸</h3>
      <agar-button size="small">小</agar-button>
      <agar-button size="medium">中</agar-button>
      <agar-button size="large">大</agar-button>
    </div>

    <!-- 禁用 -->
    <div>
      <h3>禁用</h3>
      <agar-button disabled>默认</agar-button>
      <agar-button type="primary" disabled>主要</agar-button>
    </div>

    <!-- 加载 -->
    <div>
      <h3>加载中</h3>
      <agar-button loading>默认加载</agar-button>
      <agar-button type="primary" loading>
        <template #loading>⏳ 加载中</template>
      </agar-button>
    </div>

    <!-- 圆角和圆形 -->
    <div>
      <h3>圆角 & 圆形</h3>
      <agar-button round type="success">圆角按钮</agar-button>
      <agar-button circle type="primary">
        <template #icon>❤️</template>
      </agar-button>
    </div>

    <!-- 块级 -->
    <div style="width: 300px">
      <h3>块级</h3>
      <agar-button block type="primary">块级按钮</agar-button>
    </div>

    <!-- 边框 -->
    <div>
      <h3>边框</h3>
      <agar-button border type="primary">边框按钮</agar-button>
      <agar-button border disabled>禁用边框按钮</agar-button>
    </div>
  </div>
  <div class="">
    <agar-input
      v-model="myInput"
      type="password"
      round
      clearable
      showPassword
      status="success"
      placeholder="请输入密码"
      size="medium"
    />
  </div>
  <div class="demo-wrapper">
    <!-- 默认 -->
    <section>
      <h3>✅ 默认</h3>
      <agar-select
        v-model="value1"
        :options="options"
        placeholder="请选择"
        clearable
      />
    </section>

    <!-- 禁用 -->
    <section>
      <h3>🚫 禁用</h3>
      <agar-select
        v-model="value2"
        :options="options"
        placeholder="禁用状态"
        disabled
      />
    </section>

    <!-- 加载中 -->
    <section>
      <h3>⏳ 加载中</h3>
      <agar-select
        v-model="value3"
        :options="[]"
        placeholder="加载中"
        loading
      />
    </section>

    <!-- 状态样式 -->
    <section>
      <h3>✅ 成功状态</h3>
      <agar-select
        v-model="value4"
        :options="options"
        placeholder="成功"
        status="success"
      />

      <h3>⚠️ 警告状态</h3>
      <agar-select
        v-model="value5"
        :options="options"
        placeholder="警告"
        status="warning"
      />

      <h3>❌ 错误状态</h3>
      <agar-select
        v-model="value6"
        :options="options"
        placeholder="错误"
        status="error"
      />
    </section>

    <!-- Block / Round -->
    <section>
      <h3>🔲 Block（全宽）</h3>
      <agar-select
        v-model="value7"
        :options="options"
        placeholder="Block 宽度"
        block
      />

      <h3>⚪️ Round（圆角）</h3>
      <agar-select
        v-model="value8"
        :options="options"
        placeholder="圆角样式"
        round
      />
    </section>

    <!-- 不同尺寸 -->
    <section>
      <h3>📏 不同尺寸</h3>
      <agar-select
        v-model="value9"
        :options="options"
        placeholder="小"
        size="small"
      />
      <agar-select
        v-model="value10"
        :options="options"
        placeholder="中"
        size="medium"
      />
      <agar-select
        v-model="value11"
        :options="options"
        placeholder="大"
        size="large"
      />
    </section>
     <div style="padding: 20px;">
    <agar-select
      v-model="selected"
      :options="options"
      placeholder="请选择"
      size="medium"
      showSubmit
      submitText="搜索"
      @submit="handleSubmit"
    />
  </div>
  </div>
</template>

<script setup>
import HelloWorld from "./components/HelloWorld.vue";
import { ref } from "vue";
const myInput = ref("xxxxxx");
const options = [
  { label: "选项一", value: "1" },
  { label: "选项二", value: "2" },
  { label: "选项三", value: "3" },
];
const selected = ref('')
function handleSubmit(val) {
  console.log('提交的值:', val)
}
const value1 = ref("");
const value2 = ref("");
const value3 = ref("");
const value4 = ref("");
const value5 = ref("");
const value6 = ref("");
const value7 = ref("");
const value8 = ref("");
const value9 = ref("");
const value10 = ref("");
const value11 = ref("");
</script>

<style scoped></style>
