<script setup>
import { ref, onMounted, watch, computed } from "vue";
import PageHeader from "@/views/components/PageHeader.vue";
import PageNav from "@/views/components/PageNav.vue";
import { useProgram } from "@/store/program";
import { useRoute } from "vue-router";
import { editFormat } from "@/assets/js";

const props = defineProps({
  language: {
    type: Number,
  },
});
const language = computed(() => props.language);
const store = useProgram();
const route = useRoute()
const apiData = ref([]);
const lanType = ref(["tcn", "eng", "scn"]);

onMounted(async () => {
  store.resetParams();
  store.getAnnouncementParam.AnnouncementId = parseInt(route.params.announcementId)
  await store.getAnnouncement();
  apiData.value = store.getProgramDataBox;
});

watch(language, async () => {});
</script>

<template>
  <div class="maskBox">
    <PageHeader  :language="language" />
    <main class="mainContent">
      <div class="boxContent">
        <PageNav :language="language" />
        <section class="editUse">
          <div class="pageTitleBox date">
            <h2>{{ apiData?.length > 0? apiData[0][lanType[language]].title : null }}</h2>
            <p>{{ apiData?.length > 0? apiData[0].announcementStartDate:null }}</p>
          </div>
          <div class="hasGap" v-html="apiData?.length > 0? editFormat(apiData[0][lanType[language]].content) : null"></div>
        </section>
      </div>
    </main>
  </div>
</template>

<style scoped lang="scss" src="@/assets/style/about.scss"></style>
