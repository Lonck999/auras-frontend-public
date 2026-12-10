<script setup>
import { ref, onMounted, computed, watch } from "vue";
import UseSvg from "@/views/components/UseSvg.vue";
import { useEditUse } from "@/store/editUse";
import { useRoute } from "vue-router";

const props = defineProps({
  language: {
    type: Number,
  },
});

const language = computed(() => props.language);
const route = useRoute();
const store = useEditUse();
const lanType = ref(["tcn", "eng", "scn"]);
const apiData = ref([]);
const filePath = ref("");
const isLoading = ref(true);
const routerMemory = ref("");

onMounted(async () => {
  await renderEvent();
});

const renderEvent = async () => {
  if (routerMemory.value === route.path) return;
  routerMemory.value = route.path;
  store.resetParams();
  store.getUnitContentParam.UnitId = parseInt(route.params.unitId);
  await store.getUnitContent();
  apiData.value = JSON.parse(JSON.stringify(store.getEditUseDataBox[0]));
  if (store.allEditData) {
    const res = {
      sec: null,
      fir: null,
    };
    store.allEditData.forEach((item) => {
      if (item.unitId === parseInt(route.params.unitId)) {
        res.sec = item;
      }
      if (item.unitId === apiData.value.unitParentId) {
        res.fir = item;
      }
    });

    if (res.sec?.unitImageFile?.filePath) {
      filePath.value = res.sec?.unitImageFile;
    } else if (res.fir?.unitImageFile?.filePath) {
      filePath.value = res.fir?.unitImageFile;
    }
  } else {
    store.getUnitParam.UnitId = parseInt(route.params.unitId);
    await store.getUnit();
    if (!store.getEditUseDataBox[0].unitImageFile) {
      store.getUnitParam.UnitId = apiData.value.unitParentId;
      await store.getUnit();
    }
    filePath.value = store.getEditUseDataBox[0].unitImageFile;
  }
};

watch(route, async () => {
  await renderEvent();
});
</script>

<template>
  <div class="pageHeader">
    <div class="bannerArea" :class="{ boneLoading: isLoading }">
      <img :src="!filePath.filePath ? null : filePath.filePath" alt="" />
      <p>{{ apiData ? apiData[lanType[language]]?.unitName : null }}</p>
    </div>
    <div class="boxContent">
      <div class="breadBox">
        <router-link class="home" :to="{ name: 'Home' }">
          <UseSvg name="home" />
        </router-link>
        <p>
          {{ apiData ? apiData[lanType[language]]?.path.split("/")[0] : null }}
        </p>
        <p class="now">
          {{ apiData ? apiData[lanType[language]]?.path.split("/")[1] : null }}
        </p>
      </div>
    </div>
  </div>
</template>

<style lang="scss" src="@/assets/style/components/pageHeader.scss"></style>
