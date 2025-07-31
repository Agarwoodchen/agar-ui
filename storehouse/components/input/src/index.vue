<template>
  <div :class="wrapperClasses">
    <!-- 前缀插槽 -->
    <span v-if="$slots.prefix" class="agar-input__prefix">
      <slot name="prefix" />
    </span>

    <!-- 输入框 -->
    <input
      ref="inputRef"
      v-bind="$attrs"
      :class="ns.e('inner')"
      :type="innerType"
      :disabled="disabled"
      :readonly="readonly"
      :placeholder="placeholder"
      v-model="model"
      @focus="$emit('focus', $event)"
      @blur="$emit('blur', $event)"
    />

    <!-- 清除按钮 -->
    <span
      v-if="clearable && model && !disabled && !readonly"
      class="agar-input__clear"
      @click="clear"
    >
      ✕
    </span>

    <!-- 密码切换按钮（含动画） -->
    <span
      v-if="showPassword && type === 'password'"
      class="agar-input__toggle"
      @click="togglePassword"
    >
      <transition name="icon-toggle" mode="out-in">
        <svg
          v-if="innerType === 'password'"
          key="eye"
          xmlns="http://www.w3.org/2000/svg"
          class="icon"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          stroke-width="2"
          stroke-linecap="round"
          stroke-linejoin="round"
          width="20"
          height="20"
        >
          <path d="M1 12s4-7 11-7 11 7 11 7-4 7-11 7S1 12 1 12z" />
          <circle cx="12" cy="12" r="3" />
        </svg>

        <svg
          v-else
          key="eye-off"
          xmlns="http://www.w3.org/2000/svg"
          class="icon"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          stroke-width="2"
          stroke-linecap="round"
          stroke-linejoin="round"
          width="20"
          height="20"
        >
          <path
            d="M17.94 17.94A10.94 10.94 0 0 1 12 19C5 19 1 12 1 12a21.79 21.79 0 0 1 5.13-5.94"
          />
          <path d="M1 1l22 22" />
        </svg>
      </transition>
    </span>

    <!-- loading 图标 -->
    <span v-if="loading" class="agar-input__suffix">
      <svg class="spinner" viewBox="0 0 50 50">
        <circle
          class="path"
          cx="25"
          cy="25"
          r="20"
          fill="none"
          stroke-width="4"
        />
      </svg>
    </span>

    <!-- 后缀插槽 -->
    <span v-if="$slots.suffix" class="agar-input__suffix">
      <slot name="suffix" />
    </span>
  </div>
</template>

<script>
export default {
  name: "AgarInput",
  inheritAttrs: false,
};
</script>

<script setup>
import { ref, watch, computed, nextTick } from "vue";
import { useNamespace } from "@agar-ui/hooks";

const props = defineProps({
  modelValue: String,
  type: { type: String, default: "text" },
  disabled: Boolean,
  readonly: Boolean,
  placeholder: String,
  size: { type: String, default: "medium" },
  block: Boolean,
  round: Boolean,
  clearable: Boolean,
  showPassword: Boolean,
  loading: Boolean,
  status: String,
  focus: Boolean,
});

const emit = defineEmits(["update:modelValue", "focus", "blur", "clear"]);

const ns = useNamespace("input");
const inputRef = ref(null);
const innerType = ref(props.type);

const model = computed({
  get: () => props.modelValue,
  set: (val) => emit("update:modelValue", val),
});

const clear = () => {
  if (!props.disabled && !props.readonly) {
    emit("update:modelValue", "");
    emit("clear");
    nextTick(() => inputRef.value?.focus());
  }
};

const togglePassword = () => {
  innerType.value = innerType.value === "password" ? "text" : "password";
};

watch(
  () => props.focus,
  (val) => {
    if (val) nextTick(() => inputRef.value?.focus());
  }
);

const wrapperClasses = computed(() => [
  ns.b(),
  ns.modifierName("size", props.size),
  ns.isName("disabled", props.disabled),
  ns.isName("block", props.block),
  ns.isName("round", props.round),
  ns.isName("readonly", props.readonly),
  ns.isName("loading", props.loading),
  props.status && ns.isName(props.status, true),
]);
</script>

<style lang="scss">
@use "./style/style.scss";
</style>
