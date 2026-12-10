<script setup>
import { ref, computed, onMounted, watch } from "vue";
import { useRouter, useRoute } from "vue-router";
import { useCommon } from "@/store/common";
import { navEvent } from "@/assets/js";
import { useEditUse } from "@/store/editUse";

const props = defineProps({
  isTabletSend: Boolean,
  language: {
    type: Number,
  },
});
const language = computed(() => props.language);
const emit = defineEmits(["changeLan"]);
const store = useCommon();
const storeEditUse = useEditUse();
const menuData = ref([]);
const menuFloorData = ref([]);
const lanType = ref(["tcn", "eng", "scn"]);
const router = useRouter();
const route = useRoute();
const isHover = ref(false);
// 搜尋
const searchType = ref(false);
const searchText = ref(null);
const search = () => {
  langSelect.value = false;
  hamburgerType.value = false;
  searchType.value = !searchType.value;
  searchText.value.focus();
};
// 語系
const langSelect = ref(false);
const langType = ref(1);
const langOpen = () => {
  langSelect.value = !langSelect.value;
  searchType.value = false;
  hamburgerType.value = false;
};
const closeLang = (e) => {
  if (e >= 0) {
    langType.value = e;
    emit("changeLan", e);
  }
  langSelect.value = false;
};
// 漢堡選單
const hamburgerType = ref(false);
const hamburger = () => {
  langSelect.value = false;
  searchType.value = false;
  hamburgerType.value = !hamburgerType.value;
};
const sMenuType = ref(new Set());
const sMenuOpen = (i) => {
  if (sMenuType.value.has(i)) {
    sMenuType.value.delete(i);
  } else {
    sMenuType.value.add(i);
  }
};
onMounted(async () => {
  lanEvent();
  langType.value = language === 0 ? 0 : 1;
  if (!store.getCommonDataBoxB) {
    if (!storeEditUse.allEditData) {
      storeEditUse.resetParams();
      await Promise.all([store.getNavigationBar(), storeEditUse.getUnit()]);
      storeEditUse.allEditData = JSON.parse(
        JSON.stringify(storeEditUse.getEditUseDataBox)
      );
    } else {
      await store.getNavigationBar();
    }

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

    if (!storeEditUse.allEditData) {
      storeEditUse.resetParams();
      await storeEditUse.getUnit();
      storeEditUse.allEditData = JSON.parse(
        JSON.stringify(storeEditUse.getEditUseDataBox)
      );
    }
  }
});

const navClickEvent = async (data) => {
  document.querySelector("nav >ul >li >div").classList.add("pen");
  const res = await navEvent(data, lanType.value[language.value]);

  if (res.isLink) {
    router.push(res.link);
  }
};

const lanEvent = () => {
  if (localStorage.getItem("language")) {
    switch (localStorage.getItem("language")) {
      case "ENG":
        return (langType.value = 1);
      case "SCN":
        return (langType.value = 2);
      default:
        return (langType.value = 0);
    }
  }
};

const mouseEvent = () => {
  isHover.value = true;
  document.querySelector("nav >ul >li >div").classList.remove("pen");
};

const firstEvent = (id, data) => {
  if (window.innerWidth > 1023) {
    const res = menuFloorData.value.second.find(
      (item) =>
        item[lanType.value[language.value]].unitParentId ===
        data[lanType.value[language.value]].unitId
    );
    navClickEvent(res);
  } else {
    props.isTabletSend ? sMenuOpen(id) : "";
  }
};

watch(language, () => {
  lanEvent();
});

watch(route, () => {
  searchType.value = false;
  langSelect.value = false;
  hamburgerType.value = false;
  isHover.value = false;
});
</script>

<template>
  <header>
    <div class="menuBox">
      <h1>
        <router-link to="/"
          ><img src="@/assets/image/Logo.png" alt=""
        /></router-link>
      </h1>
      <div class="menu">
        <nav
          :class="{
            focus: hamburgerType,
            stopHover: langSelect,
            grandStop: !hamburgerType,
          }"
        >
          <ul>
            <template v-for="(data, id) in menuFloorData.first" :key="id">
              <li
                @mouseenter="mouseEvent($event)"
                @mouseleave="isHover = false"
                :class="{
                  has: menuFloorData.second.find(
                    (item) =>
                      item[lanType[language]]?.unitParentId ===
                      data[lanType[language]]?.unitId
                  ),
                }"
              >
                <a
                  href="javascript:;"
                  :class="{ focus: sMenuType.has(id) }"
                  @click.self="firstEvent(id, data)"
                >
                  {{ data[lanType[language]]?.unitName }}
                </a>
                <div
                  v-if="
                    menuFloorData.second.find(
                      (item) =>
                        item[lanType[language]]?.unitParentId ===
                        data[lanType[language]]?.unitId
                    )
                  "
                >
                  <div class="title">
                    <p>{{ data?.eng?.unitName }}</p>
                    <p>{{ data[lanType[language]]?.unitName }}</p>
                  </div>
                  <div class="sMenu">
                    <div>
                      <template
                        v-for="(secData, secId) in menuFloorData.second"
                        :key="secId"
                      >
                        <a
                          href="javascript:;"
                          v-if="
                            secData[lanType[language]]?.unitParentId ===
                              data[lanType[language]]?.unitId &&
                            secData[lanType[language]]?.unitName &&
                            secData[lanType[language]]?.unitId !== 69 &&
                            secData[lanType[language]]?.unitId !== 70 
                          "
                          @click.self="navClickEvent(secData)"
                        >
                          <img src="@/assets/image/icon/arrow_ow.svg" />
                          {{ secData[lanType[language]]?.unitName }}
                        </a>
                      </template>
                    </div>
                  </div>
                </div>
              </li>
            </template>
          </ul>
        </nav>
        <div>
          <!-- <button @click="search" class="searchBtn">
            <img src="@/assets/image/icon/search.png" />
          </button> -->
          <button class="lang" @click="langOpen">
            <template v-if="langType == 0">繁體</template>
            <template v-if="langType == 2">简体</template>
            <template v-if="langType == 1">EN</template>
            <!-- <template v-if="langType == 3">ไทย</template> -->
            <img src="@/assets/image/icon/arrow_ow.svg" />
          </button>
          <!-- <a href="javascript:;" class="rwdSearBtn" @click="search" :class="{ focus: searchType }"
            ><img src="@/assets/image/icon/searchBlue.svg"
          /></a> -->
          <a
            href="javascript:;"
            class="rwdLanBtn"
            @click="langOpen"
            :class="{ focus: langSelect }"
            ><img src="@/assets/image/icon/earth.svg"
          /></a>
          <a
            href="javascript:;"
            class="rwdHamBtn"
            @click="hamburger"
            :class="{ focus: hamburgerType }"
          >
            <span></span>
            <span></span>
            <span></span>
          </a>
        </div>
      </div>
      <!-- <div class="search" :class="{ focus: searchType }">
        <input type="text" placeholder="請輸入關鍵字搜尋" ref="searchText" />
        <a href="javascript:;" class="rwdSearch">
          <img src="@/assets/image/icon/search.png" />
        </a>
      </div> -->
      <div class="langSelect" :class="{ focus: langSelect }">
        <a
          href="javascript:;"
          :class="{ focus: langType == 0 }"
          @click="closeLang(0)"
          ><img src="@/assets/image/icon/arrow_ow.svg" />繁體</a
        >
        <a
          href="javascript:;"
          :class="{ focus: langType == 2 }"
          @click="closeLang(2)"
          ><img src="@/assets/image/icon/arrow_ow.svg" />简体</a
        >
        <a
          href="javascript:;"
          :class="{ focus: langType == 1 }"
          @click="closeLang(1)"
          ><img src="@/assets/image/icon/arrow_ow.svg" />English</a
        >
        <!-- <a
          href="javascript:;"
          :class="{ focus: langType == 3 }"
          @click="closeLang(3)"
          >แบบไทย</a
        > -->
      </div>
    </div>
    <div
      class="blackBg"
      @click="langSelect = false"
      :class="{ focus: searchType || langSelect || hamburgerType || isHover }"
    ></div>
  </header>
</template>

<style lang="scss" src="@/assets/style/system/_nav.scss"></style>
