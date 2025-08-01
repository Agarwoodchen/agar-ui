<template>
  <div :class="wrapperClasses">
    <div
      v-for="(item, index) in items"
      :key="index"
      class="agar-accordion__item"
      :class="{
        'is-active': isActive(index),
        'is-disabled': item.disabled,
      }"
    >
      <!-- 手风琴标题 -->
      <div
        class="agar-accordion__header"
        @click="toggle(index)"
        :class="{ 'is-active': isActive(index) }"
      >
        <!-- 前缀插槽 -->
        <span v-if="$slots.prefix" class="agar-accordion__prefix">
          <slot name="prefix" :item="item" :index="index" />
        </span>

        <!-- 标题内容 -->
        <span class="agar-accordion__title">
          <slot name="title" :item="item" :index="index">
            {{ item.title }}
          </slot>
        </span>

        <!-- 展开图标 -->
        <span class="agar-accordion__icon">
          <transition name="icon-rotate" mode="out-in">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              class="icon"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              stroke-width="2"
              stroke-linecap="round"
              stroke-linejoin="round"
              width="16"
              height="16"
            >
              <polyline points="6,9 12,15 18,9" />
            </svg>
          </transition>
        </span>
      </div>

      <!-- 手风琴内容 -->
      <transition
        name="accordion"
        @enter="onEnter"
        @after-enter="onAfterEnter"
        @leave="onLeave"
        @after-leave="onAfterLeave"
      >
        <div
          v-show="isActive(index)"
          class="agar-accordion__content"
          ref="contentRefs"
        >
          <div class="agar-accordion__body">
            <slot name="content" :item="item" :index="index">
              {{ item.content }}
            </slot>
          </div>
        </div>
      </transition>
    </div>
  </div>
</template>

<script>
export default {
  name: "AgarAccordion",
  inheritAttrs: false,
};
</script>

<script setup>
import { ref, watch, computed, nextTick } from "vue";
import { useNamespace } from "@agar-ui/hooks";

const props = defineProps({
  // 手风琴数据
  items: {
    type: Array,
    required: true,
    // 格式: [{ title: '标题', content: '内容', disabled: false }]
  },
  // 是否手风琴模式（只能展开一个）
  accordion: {
    type: Boolean,
    default: true,
  },
  // 默认激活的面板
  modelValue: {
    type: [String, Number, Array],
    default: null,
  },
  // 尺寸
  size: {
    type: String,
    default: "medium",
    validator: (val) => ["small", "medium", "large"].includes(val),
  },
  // 是否禁用
  disabled: {
    type: Boolean,
    default: false,
  },
  // 是否显示边框
  border: {
    type: Boolean,
    default: true,
  },
  // 是否圆角
  round: {
    type: Boolean,
    default: false,
  },
});

const emit = defineEmits(["update:modelValue", "change"]);

const ns = useNamespace("accordion");
const contentRefs = ref([]);
const activeItems = ref([]);

// 初始化激活状态
const initActiveItems = () => {
  if (props.modelValue === null || props.modelValue === undefined) {
    activeItems.value = [];
  } else if (Array.isArray(props.modelValue)) {
    activeItems.value = [...props.modelValue];
  } else {
    activeItems.value = [props.modelValue];
  }
};

// 监听modelValue变化
watch(
  () => props.modelValue,
  () => {
    initActiveItems();
  },
  { immediate: true }
);

// 判断是否激活
const isActive = (index) => {
  return activeItems.value.includes(index);
};

// 切换面板状态
const toggle = (index) => {
  if (props.disabled || props.items[index]?.disabled) {
    return;
  }

  let newActiveItems = [...activeItems.value];

  if (props.accordion) {
    // 手风琴模式：只能展开一个
    if (isActive(index)) {
      newActiveItems = [];
    } else {
      newActiveItems = [index];
    }
  } else {
    // 普通模式：可以展开多个
    if (isActive(index)) {
      newActiveItems = newActiveItems.filter((i) => i !== index);
    } else {
      newActiveItems.push(index);
    }
  }

  activeItems.value = newActiveItems;

  // 触发事件
  const emitValue = props.accordion
    ? newActiveItems.length > 0
      ? newActiveItems[0]
      : null
    : newActiveItems;

  emit("update:modelValue", emitValue);
  emit("change", emitValue);
};

// 动画钩子
const onEnter = (el) => {
  el.style.height = "0";
  el.style.overflow = "hidden";
  el.style.paddingTop = "0";
  el.style.paddingBottom = "0";

  // 获取实际高度
  requestAnimationFrame(() => {
    const height = el.scrollHeight;
    const computedStyle = getComputedStyle(el);
    const paddingTop = computedStyle.paddingTop;
    const paddingBottom = computedStyle.paddingBottom;

    el.style.height = height + "px";
    el.style.paddingTop = paddingTop;
    el.style.paddingBottom = paddingBottom;
  });
};

const onAfterEnter = (el) => {
  el.style.height = "auto";
  el.style.overflow = "";
  el.style.paddingTop = "";
  el.style.paddingBottom = "";
};

const onLeave = (el) => {
  el.style.height = el.scrollHeight + "px";
  el.style.overflow = "hidden";

  // 强制重绘
  requestAnimationFrame(() => {
    el.style.height = "0";
    el.style.paddingTop = "0";
    el.style.paddingBottom = "0";
  });
};

const onAfterLeave = (el) => {
  el.style.height = "";
  el.style.overflow = "";
  el.style.paddingTop = "";
  el.style.paddingBottom = "";
};

// 包装器样式类
const wrapperClasses = computed(() => [
  ns.b(),
  ns.modifierName("size", props.size),
  ns.isName("disabled", props.disabled),
  ns.isName("border", props.border),
  ns.isName("round", props.round),
]);
</script>

<style lang="scss">
@use "./style/style.scss";
</style>
