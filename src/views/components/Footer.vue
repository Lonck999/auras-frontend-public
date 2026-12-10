<script setup>
import { ref, computed, onMounted, watch } from "vue";
import { useRouter } from "vue-router";
import { useCommon } from "@/store/common";
import { navEvent } from "@/assets/js";

const props = defineProps({
  language: {
    type: Number,
  },
});

const language = computed(() => props.language);
const store = useCommon();
const menuData = ref([]);
const menuFloorData = ref([]);
const lanType = ref(["tcn", "eng", "scn"]);
const router = useRouter();

onMounted(async () => {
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
});

const footerEvent = async(data)=>{
  const res = await navEvent(data, lanType.value[language.value]);
  if (res.isLink) {
    router.push(res.link);
  }
}
</script>

<template>
  <footer>
    <div class="mapArea">
      <div class="boxContent">
        <ul class="mapBox">
          <li v-for="(item, id) in menuFloorData.first" :key="id">
            <p>{{ item[lanType[language]]?.unitName }}</p>
            <ul>
              <template
                v-for="(secItem, secId) in menuFloorData.second"
                :key="secId"
              >
                <li v-if="secItem[lanType[language]]?.unitName && secItem[lanType[language]].unitParentId === item[lanType[language]].unitId && secItem[lanType[language]]?.unitId !== 69 && secItem[lanType[language]]?.unitId !== 70 && secItem[lanType[language]]?.unitId !== 61 && secItem[lanType[language]]?.unitId !== 51">
                  <a href="javascript:;" @click="footerEvent(secItem)">{{
                    secItem[lanType[language]]?.unitName
                  }}</a>
                </li>
              </template>
            </ul>
          </li>
        </ul>
      </div>
    </div>
    <div class="copyrightArea">
      <div class="boxContent">
        <a href="javascript:;" @click="$router.push({ name: 'Home' })">
          <img src="@/assets/image/icon/logo_w.png" alt="" />
          雙鴻科技股份有限公司
        </a>
        <p>
          Copyright © {{new Date().getFullYear()}} Auras Technology Co.,Ltd.<br />
          All Rights Reserved.
        </p>
      </div>
    </div>
  </footer>
</template>

<style scoped lang="scss" src="@/assets/style/components/footer.scss"></style>
