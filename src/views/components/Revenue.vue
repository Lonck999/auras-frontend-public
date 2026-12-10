<script setup>
const props = defineProps({
  isJan: {
    type: Boolean,
    default: false,
  },
  valA: {
    default: 0,
  },
  valB: {
    default: 0,
  },
  valC: {
    default: 0,
  },
  valD: {
    default: 0,
  },
});

const countFormat = (a, b) =>
  a && b ? (((a - b) / b) * 100).toFixed(2) : null;
</script>

<template>
  <template v-if="isJan">
    <td class="c_org tr"></td>
  </template>
  <template v-else>
    <template v-if="Number(countFormat(valA, valB)) < 0">
      <td class="tr c_org">
        ({{ Math.abs(countFormat(valA, valB))
        }}{{ countFormat(valA, valB)?.at(-1) === "0" ? "0" : "" }}%)
      </td>
    </template>
    <template v-else-if="Number(countFormat(valA, valB)) > 0">
      <td class="tr">
        {{ Math.abs(countFormat(valA, valB))
        }}{{ countFormat(valA, valB)?.at(-1) === "0" ? "0" : "" }}%
      </td>
    </template>
    <template v-else-if="Number(countFormat(valA, valB)) === 0">
      <td></td>
    </template>
    <template v-else>
      <td></td>
    </template>
  </template>
  <template v-if="Number(countFormat(valC, valD)) < 0">
    <td class="tr c_org">
      ({{ Math.abs(countFormat(valC, valD))
      }}{{ countFormat(valC, valD)?.at(-1) === "0" ? "0" : "" }}%)
    </td>
  </template>
  <template v-else-if="Number(countFormat(valC, valD)) > 0">
    <td class="tr">
      {{ Math.abs(countFormat(valC, valD))
      }}{{ countFormat(valC, valD)?.at(-1) === "0" ? "0" : "" }}%
    </td>
  </template>
  <template v-else-if="Number(countFormat(valC, valD)) === 0">
    <td></td>
  </template>
  <template v-else>
    <td></td>
  </template>
</template>

<style scoped lang="scss" src="@/assets/style/components/popup.scss"></style>
