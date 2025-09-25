<template>
  <i
    class="momo-icon"
    :class="[`momo-icon-${props.type}`]"
    :style="customStyles"
    v-bind="$attrs"
  >
    <FontAwesomeIcon v-bind="filterProps" />
  </i>
</template>
<script lang="ts" setup>
import { computed } from "vue";
import { type IconProps } from "./types";
import { FontAwesomeIcon } from "@fortawesome/vue-fontawesome";
import { omit } from "lodash-es";

defineOptions({
  name: "MomoIcon",
  inheritAttrs: false,
});

const props = defineProps<IconProps>();
const filterProps = computed(() => omit(props, ["type", "color"]));
const customStyles = computed(() => ({ color: props.color ?? void 0 }));
</script>
<style scoped>
.momo-icon {
  --momo-icon-color: inherit;
  display: inline-flex;
  justify-content: center;
  align-items: center;
  position: relative;
  fill: currentColor;
  color: var(--momo-icon-color);
  font-size: inherit;
}

@each $val in primary, info, success, warning, danger {
  .momo-icon--$(val) {
    --momo-icon-color: var(--momo-color-$(val));
  }
}
</style>
