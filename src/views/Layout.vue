<script setup>
import { ref, onMounted } from "vue";
import { RouterView } from "vue-router";
import Nav from "@/views/components/Nav.vue";
import Footer from "@/views/components/Footer.vue";
import Top from "@/views/components/Top.vue";
import { useRoute } from "vue-router";
import { useHead, createHead } from "unhead";
import { useCommon } from "@/store/common";

const language = ref(1); // 0 => 中文, 1 => 英文, 2 => 簡中
const toTopFocus = ref(false);
const isTablet = ref(false);
const route = useRoute();
const store = useCommon();
onMounted(async () => {
  document.addEventListener(
    "scroll",
    () => (toTopFocus.value = window.scrollY > 500)
  );

  try {
    document.createEvent("TouchEvent");
    isTablet.value = true;
  } catch (e) {
    isTablet.value = false;
  }

  await store.getSeoManage();
  if (store.getCommonDataBoxD?.length > 0) {
    const res = store.getCommonDataBoxD?.at(0);
    const useMeta = {
      title: "Auras_FrontEnd",
      meta: [],
    };

    createHead();

    if (res.title) {
      useMeta.meta.push({
        name: "title",
        content: res.title,
      });
    }

    if (res.desCription) {
      useMeta.meta.push({
        name: "description",
        content: res.desCription,
      });
    }

    res.keywords.forEach((item) =>
      useMeta.meta.push({ name: "keywords", content: item })
    );

    useHead(useMeta);
  }

  if (route.params?.language === "ENG") {
    localStorage.setItem("language", "ENG");
    language.value = 1;
  } else if (route.params?.language === "TCN") {
    localStorage.setItem("language", "TCN");
    language.value = 0;
  } else if (route.params?.language === "SCN") {
    localStorage.setItem("language", "SCN");
    language.value = 2;
  } else {
    localStorage.setItem("language", "ENG");
    language.value = 1;
    // if (!localStorage.getItem("language")) {
    //   if (navigator.language === "en" || navigator.language === "en-US") {
    //     localStorage.setItem("language", "ENG");
    //     language.value = 1;
    //   } else if (navigator.language === "zh-cn") {
    //     localStorage.setItem("language", "SCN");
    //     language.value = 2;
    //   } else {
    //     localStorage.setItem("language", "TCN");
    //     language.value = 0;
    //   }
    // } else {
    //   language.value =
    //     localStorage.getItem("language") === "ENG"
    //       ? 1
    //       : localStorage.getItem("language") === "SCN"
    //       ? 2
    //       : 0;
    // }
  }
});
const changeLan = (e) => {
  language.value = e;
  switch (e) {
    case 1:
      return localStorage.setItem("language", "ENG");
    case 2:
      return localStorage.setItem("language", "SCN");
    default:
      return localStorage.setItem("language", "TCN");
  }
};
</script>

<template>
  <Nav :language="language" :isTabletSend="isTablet" @changeLan="changeLan" />
  <RouterView :language="language" />
  <Top :toTopFocus="toTopFocus" />
  <Footer :language="language" />
</template>
