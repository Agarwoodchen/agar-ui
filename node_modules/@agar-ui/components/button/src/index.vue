<template>
  <button
    :class="[
      ns.b(),
      ns.modifierName('size', size),
      ns.modifierName('type', type),
      ns.isName('disabled', disabled),
      ns.isName('loading', loading),
    ]"
  >
    <span :class="[ns.b('text')]">this is a button</span>
  </button>
</template>

<script>
export default {
  name: "agar-button",
};
</script>

<script setup>
import { useNamespace } from "@agar-ui/hooks";
// const ns = useNamespace("button");

const props = defineProps({
  size: {
    type: String,
    default: "medium",
  },
  type: {
    type: String,
    default: "default",
  },
  disabled: Boolean,
  loading: Boolean,
});
const ns = useNamespace("button");

const classes = ns.toClass({
  m: props.type, // block modifier，如 primary、danger
  is: {
    disabled: props.disabled,
    loading: props.loading,
  },
  modifier: {
    size: props.size, // eg: size: 'large' → agar-button--size-large
  },
});
// console.log("🚀 ~ ns:", ns);
// console.log("🚀 ~ ns:", ns.b(), ns.e("icon"));
</script>

<style></style>
