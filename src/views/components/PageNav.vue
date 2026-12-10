<script setup>
import { ref, computed, onMounted, watch } from "vue";
import { useCommon } from "@/store/common";
import { useRouter, useRoute } from "vue-router";
import { navEvent } from "@/assets/js";

const props = defineProps({
  language: {
    type: Number,
  },
});

const store = useCommon();
const language = computed(() => props.language);
const menuData = ref([]);
const menuFloorData = ref([]);
const lanType = ref(["tcn", "eng", "scn"]);
const router = useRouter();
const route = useRoute();
const navInfo = ref({
  parentId: null,
  unitId: null,
});
const rwdOpen = ref(false);
const unitName = ref("");

onMounted(async () => {
  await renderEvent();
});

const pageNavEvent = async (data) => {
  const res = await navEvent(data, lanType.value[language.value]);
  if (res.isLink) {
    router.push(res.link);
  }
};

const renderEvent = async () => {
  rwdOpen.value = false;
  if (!store.getCommonDataBoxB) {
    await store.getNavigationBar();

    menuData.value = JSON.parse(
      JSON.stringify(store.getCommonDataBoxB.navigationBarDatas)
    ).sort((a, b) => a.tcn.sort - b.tcn.sort);

    const floor = {
      first: [],
      second: [],
    };

    menuData.value.forEach((data) => {
      if (data.tcn.unitParentId === 0) {
        floor.first.push(data);
      } else {
        floor.second.push(data);
      }
    });
    store.menuFloorData.first = JSON.parse(JSON.stringify(floor.first));
    store.menuFloorData.second = JSON.parse(JSON.stringify(floor.second));
    menuData.value = JSON.parse(sessionStorage.getItem("menuData"));
    menuFloorData.value = JSON.parse(JSON.stringify(store.menuFloorData));
    sessionStorage.setItem("menuData", JSON.stringify(menuData.value));
    sessionStorage.setItem(
      "menuFloorData",
      JSON.stringify(store.menuFloorData)
    );
  } else {
    menuData.value = JSON.parse(sessionStorage.getItem("menuData"));
    menuFloorData.value = JSON.parse(sessionStorage.getItem("menuFloorData"));
  }
  navInfo.value.unitId = parseInt(route.params.unitId);
  const res = menuData.value.find(
    (item) => item.tcn.unitId === navInfo.value.unitId
  );
  navInfo.value.parentId = res?.tcn?.unitParentId;
  unitName.value = res ? res[lanType.value[language.value]].unitName : null;
};

watch(route, async () => {
  await renderEvent();
});
</script>

<template>
  <aside :class="{ focus: rwdOpen }">
    <a href="javascript:;" class="rwdBtn" @click="rwdOpen = !rwdOpen">
      <img src="@/assets/image/icon/sort.svg" alt="" />
      {{ unitName }}
    </a>
    <template v-for="(item, id) in menuFloorData.first" :key="id">
      <ul v-if="item.tcn.unitId === navInfo.parentId">
        <template v-for="(secItem, secId) in menuFloorData.second" :key="secId">
          <li
            :class="{ focus: secItem.tcn.unitId === navInfo.unitId }"
            v-if="
              secItem[lanType[language]]?.unitName &&
              secItem[lanType[language]].unitParentId ===
                item[lanType[language]].unitId &&
              secItem[lanType[language]].unitId !== 69 &&
              secItem[lanType[language]].unitId !== 70 
            "
          >
            <a href="javascript:;" @click="pageNavEvent(secItem)">
              {{ secItem[lanType[language]]?.unitName }}
            </a>
          </li>
        </template>
      </ul>
    </template>
  </aside>
</template>
