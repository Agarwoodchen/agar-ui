<template>
  <button :class="classes" :disabled="disabled || loading" @click="handleClick">
    <span v-if="loading" class="agar-button__loading">
      <slot name="loading">
        <svg class="spinner" viewBox="0 0 50 50">
          <circle
            class="path"
            cx="25"
            cy="25"
            r="20"
            fill="none"
            stroke-width="5"
          />
        </svg>
      </slot>
    </span>

    <span v-else-if="$slots.icon" class="agar-button__icon">
      <slot name="icon" />
    </span>

    <span v-if="!circle" class="agar-button__text">
      <slot></slot>
    </span>
  </button>
</template>

<script>
export default {
  name: "agar-button",
};
</script>

<script setup>
import { useNamespace } from "@agar-ui/hooks";

const props = defineProps({
  size: { type: String, default: "medium" },
  type: { type: String, default: "default" },
  disabled: Boolean,
  loading: Boolean,
  round: Boolean,
  circle: Boolean,
  block: Boolean,
  text: Boolean,
  link: Boolean,
  border: Boolean,
});

const emit = defineEmits(["click"]);
const handleClick = (e) => {
  if (props.disabled || props.loading) return;
  emit("click", e);
};

const ns = useNamespace("button");

const classes = [
  ns.b(),
  ns.modifierName("size", props.size),
  ns.modifierName("type", props.type),
  ns.isName("disabled", props.disabled),
  ns.isName("loading", props.loading),
  ns.isName("round", props.round),
  ns.isName("circle", props.circle),
  ns.isName("block", props.block),
  ns.isName("text", props.text),
  ns.isName("link", props.link),
  ns.isName("border", props.border),
];
</script>

<style lang="scss">
@use "./style/style.scss";
</style>
