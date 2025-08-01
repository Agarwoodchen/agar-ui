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
</template>

<script setup>
import HelloWorld from "./components/HelloWorld.vue";
import { ref } from "vue";
const myInput = ref("xxxxxx");
</script>

<style scoped></style>
