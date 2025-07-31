<template>
  <HelloWorld msg="Vite + Vue" />
  <div class="">
    <agar-button size="large" type="danger" round>1111cascsaca </agar-button>
    <agar-input
      v-model="myInput"
      type="password"
      round
      clearable
      showPassword
      status="success"
      placeholder="请输入密码"
    />
  </div>
</template>

<script setup>
import HelloWorld from "./components/HelloWorld.vue";
import { ref } from "vue";
const myInput = ref("xxxxxx");
</script>

<style scoped></style>
