<template>
  <component
    :is="props.tag"
    ref="_ref"
    class="momo-button"
    :autofocus="props.autofocus"
    :type="props.tag === 'button' ? props.nativeType : void 0"
    :disabled="props.disabled || props.loading ? true : void 0"
    :class="{
      [`momo-button--${props.type}`]: props.type,
      [`momo-button--${props.size}`]: props.size,
      'is-plain': props.plain,
      'is-round': props.round,
      'is-circle': props.circle,
      'is-disabled': props.disabled,
      'is-loading': props.loading,
    }"
    @click="(e: MouseEvent) =>
      props.useThrottle ? handleClickThrottled(e) : handleClick(e)"
  >
    <template v-if="props.loading">
      <slot name="loading">
        <MomoIcon
          class="loading-icon"
          :icon="props.loadingIcon ?? 'spinner'"
          :style="iconStyle"
          spin
        />
      </slot>
    </template>

    <MomoIcon
      v-if="props.icon && !props.loading"
      :icon="props.icon"
      :size="'1x'"
    />

    <slot></slot>
  </component>
</template>

<script setup lang="ts">
import { computed, ref } from "vue";
import {
  type ButtonEmits,
  type ButtonInstance,
  type ButtonProps,
} from "./types";
import { throttle } from "lodash-es";
import MomoIcon from "../Icon/Icon.vue";

defineOptions({
  name: "MomoButton",
});

const props = withDefaults(defineProps<ButtonProps>(), {
  tag: "button",
  nativeType: "button",
  useThrottle: false,
  throttleDuration: 500,
});

const emit = defineEmits<ButtonEmits>();

const _ref = ref<HTMLButtonElement>();

const iconStyle = computed(() => ({
  marginRight: !!slot.default ? "6px" : "0px",
}));

const slot = defineSlots();

const handleClick = (e: MouseEvent) => {
  if (props.disabled || props.loading) {
    return;
  }
  emit("click", e);
};

const handleClickThrottled = throttle(handleClick, props.throttleDuration);

defineExpose<ButtonInstance>({
  ref: _ref,
});
</script>

<style scoped>
@import "./style.css";
</style>
