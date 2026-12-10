<script setup>
import { ref, onMounted, watch, computed } from "vue";
import PageHeader from "@/views/components/PageHeader.vue";
import PageNav from "@/views/components/PageNav.vue";
import PageTab from "@/views/components/PageTab.vue";
import EditPDF from "@/views/components/EditPDF.vue";
import { useEditUse } from "@/store/editUse";
import { useRoute } from "vue-router";
import { editFormat } from "@/assets/js";

const props = defineProps({
  language: {
    type: Number,
  },
});
const language = computed(() => props.language);
const route = useRoute();
const store = useEditUse();
const apiData = ref(null);
const lanType = ref(["tcn", "eng", "scn"]);
const textAlignInit = ref(false);

onMounted(async () => {
  textAlignInit.value =
    route.params.unitName === "Sustainabledevelopmentimplem";
  // await renderEvent()
});

const changeTab = async (id) => {
  store.resetParams();
  store.getUnitContentParam.UnitId = id;
  await store.getUnitContent();
  apiData.value = store.getEditUseDataBox[0];
};

watch(route, async () => {
  textAlignInit.value =
    route.params.unitName === "Sustainabledevelopmentimplem";
  // if (route.name === "EditUse") {
  //   await renderEvent();
  // }
});
</script>

<template>
  <div class="maskBox">
    <PageHeader :language="language" />
    <main class="mainContent">
      <div class="boxContent">
        <PageNav :language="language" />
        <section>
          <PageTab :language="language" @changeTab="changeTab" />
          <EditPDF
            :language="language"
            :unitData="apiData"
            :isEditPDF="apiData?.unitContentTypeId === 3"
          />
          <div
            class="editUse"
            :class="(lanType[language], textAlignInit ? 'ta-reset' : '')"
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
