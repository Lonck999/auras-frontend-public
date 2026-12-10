<script setup>
const props = defineProps({
  toTopFocus: {
    type: Boolean,
  },
});
const toTopEvent = () => {
  window.scroll({
    top: 0,
    behavior: "smooth",
  });
};
</script>

<template>
  <a
    href="javascript:;"
    class="toTop"
    :class="{ focus: toTopFocus }"
    @click="toTopEvent"
  >
    <img src="@/assets/image/icon/arrow_ow.svg" alt="" />
    Top
  </a>
</template>
