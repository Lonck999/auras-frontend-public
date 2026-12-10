<script setup>
const props = defineProps({
  isFocus: {
    type: Boolean,
  },
  position: {
    type: String,
  },
  showClose: {
    type: Boolean,
  },
  popupTitle: {
    type: String,
    default: ""
  },
});
</script>

<template>
  <div class="popupArea" :class="{ focus: isFocus }">
    <div class="popupBox" :class="{position,hasTopBar: showClose && !popupTitle}">
      <p class="pageTitle" v-if="popupTitle">{{ popupTitle }}</p>
      <a href="javascript:;" class="close" v-if="showClose" @click="$emit('closeEvent')"
        ><img src="@/assets/image/icon/close_b.svg" alt=""
      /></a>
      <slot></slot>
    </div>
  </div>
</template>

<style scoped lang="scss" src="@/assets/style/components/popup.scss"></style>
