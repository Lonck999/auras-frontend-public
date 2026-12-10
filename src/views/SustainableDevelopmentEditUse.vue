<script setup>
import { ref, onMounted, watch, computed } from "vue";
import PageHeader from "@/views/components/PageHeader.vue";
import PageNav from "@/views/components/PageNav.vue";
import PageTab from "@/views/components/PageTab.vue";
import { useEditUse } from "@/store/editUse";
import { useRoute } from "vue-router";
import { editFormat } from "@/assets/js";
import { useCommon } from "@/store/common";

const props = defineProps({
  language: {
    type: Number,
  },
});
const language = computed(() => props.language);
const route = useRoute();
const store = useEditUse();
const storeCommon = useCommon();
const apiData = ref(null);
const lanType = ref(["tcn", "eng", "scn"]);

onMounted(async () => {});

const changeTab = async (id) => {
  store.resetParams();
  store.getUnitContentParam.UnitId = id;
  await store.getUnitContent();
  apiData.value = store.getEditUseDataBox[0];
};
</script>

<template>
  <div class="maskBox">
    <PageHeader :language="language" />
    <main class="mainContent">
      <div class="boxContent">
        <PageNav :language="language" />
        <section>
          <PageTab :language="language" @changeTab="changeTab" />
          <div
            class="editUse"
            :class="lanType[language]"
            v-html="
              apiData
                ? editFormat(apiData[lanType[language]]?.unitContent)
                : null
            "
          ></div>
        </section>
      </div>
    </main>
  </div>
</template>

<style
  scoped
  lang="scss"
  src="@/assets/style/sustainableDevelopment.scss"
></style>
