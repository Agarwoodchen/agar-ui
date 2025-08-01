<template>
  <div :class="wrapperClasses" ref="rootRef">
    <!-- 前缀插槽 -->
    <span v-if="$slots.prefix" class="agar-select__prefix">
      <slot name="prefix" />
    </span>

    <!-- 选择器主体 -->
    <div
      class="agar-select__inner"
      :class="{ 'is-disabled': disabled }"
      @click="toggle"
    >
      <span class="agar-select__selected">
        {{ selectedLabel || placeholder }}
      </span>
      <svg class="icon" viewBox="0 0 24 24" width="16" height="16">
        <path d="M6 9l6 6 6-6" stroke="currentColor" fill="none" />
      </svg>
    </div>

    <!-- loading 图标 -->
    <span v-if="loading" class="agar-select__suffix">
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
    <span v-if="$slots.suffix" class="agar-select__suffix">
      <slot name="suffix" />
    </span>

    <!-- ✅ 提交按钮 -->
    <button
      v-if="showSubmit"
      class="agar-select__submit-button"
      @click.stop="handleSubmit"
    >
      {{ submitText }}
    </button>

    <!-- 下拉面板 -->
    <transition name="fade">
      <ul v-if="visible" class="agar-select__dropdown">
        <li
          v-for="item in options"
          :key="item.value"
          :class="{ 'is-selected': item.value === model }"
          @click="select(item.value)"
        >
          {{ item.label }}
        </li>
      </ul>
    </transition>
  </div>
</template>

<script>
export default {
  name: "AgarSelect",
  inheritAttrs: false,
};
</script>

<script setup>
import { ref, computed, onMounted, onBeforeUnmount } from "vue";
import { useNamespace } from "@agar-ui/hooks";

const props = defineProps({
  modelValue: [String, Number],
  options: { type: Array, default: () => [] },
  disabled: Boolean,
  placeholder: { type: String, default: "请选择" },
  size: { type: String, default: "medium" },
  block: Boolean,
  round: Boolean,
  loading: Boolean,
  status: String,
  showSubmit: Boolean,
  submitText: { type: String, default: "提交" },
});

const emit = defineEmits(["update:modelValue", "change", "submit"]);

const ns = useNamespace("select");
const visible = ref(false);
const rootRef = ref(null);

const model = computed({
  get: () => props.modelValue,
  set: (val) => emit("update:modelValue", val),
});

const selectedLabel = computed(() => {
  const found = props.options.find((opt) => opt.value === model.value);
  return found?.label || "";
});

const toggle = () => {
  if (props.disabled) return;
  visible.value = !visible.value;
};

const select = (val) => {
  model.value = val;
  visible.value = false;
  emit("change", val);
};

const handleSubmit = () => {
  emit("submit", model.value);
};

// ✅ 添加点击外部隐藏逻辑
const handleClickOutside = (event) => {
  if (rootRef.value && !rootRef.value.contains(event.target)) {
    visible.value = false;
  }
};

onMounted(() => {
  document.addEventListener("click", handleClickOutside);
});

onBeforeUnmount(() => {
  document.removeEventListener("click", handleClickOutside);
});

const wrapperClasses = computed(() => [
  ns.b(),
  ns.m(props.size),
  ns.is("disabled", props.disabled),
  ns.is("block", props.block),
  ns.is("round", props.round),
  ns.is("loading", props.loading),
  props.status && ns.is(props.status, true),
]);
</script>

<style lang="scss">
@use "./style/style.scss";
</style>
