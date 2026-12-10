<script setup>
import { ref, onMounted, watch, computed } from "vue";
import { useRoute } from "vue-router";
import { useCommon } from "@/store/common";

const props = defineProps({
  language: {
    type: Number,
  },
});

const emit = defineEmits(["changeTab"]);
const language = computed(() => props.language);
const route = useRoute();
const store = useCommon();
const lanType = ref(["tcn", "eng", "scn"]);
const menuData = ref([]);
const menuFloorData = ref([]);
const tabData = ref([]);
const tab = ref(0);

onMounted(async () => {
  await renderEvent();
});

const renderEvent = async () => {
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

  tabData.value = menuFloorData.value.second.filter(
    (item) => parseInt(route.params.unitId) === item.eng.unitParentId
  );

  if (tabData.value?.length > 0) {
    tab.value = tabData.value[0].eng.unitId;
    emit("changeTab", tabData.value[0].eng.unitId);
  } else {
    emit("changeTab", parseInt(route.params.unitId));
  }
};

const tabEvent = (id) => {
  tab.value = id;
  emit("changeTab", id);
};

watch(route, async () => {
  await renderEvent();
});
</script>

<template>
  <div class="sectionNavBox" v-if="tabData?.length > 0">
    <ul class="sectionNav">
      <template v-for="(item, id) in tabData" :key="id">
        <li v-if="item.eng.unitId !== 54 && item.eng.unitId !== 55">
          <a
            href="javascript:;"
            :class="{ focus: tab === item?.eng.unitId }"
            @click="tabEvent(item.eng.unitId)"
            >{{ item[lanType[language]]?.unitName }}</a
          >
        </li>
      </template>
    </ul>
    <form class="center">
      <div class="selectBox">
        <label>
          <select required v-model="tab" @change="tabEvent(tab)">
            <template v-for="(item, id) in tabData" :key="id">
              <option :value="item.eng.unitId" v-if="item.eng.unitId !== 54 && item.eng.unitId !== 55">
                {{ item[lanType[language]]?.unitName }}
              </option>
            </template>
          </select>
        </label>
      </div>
    </form>
  </div>
</template>
