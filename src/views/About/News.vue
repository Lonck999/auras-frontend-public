<script setup>
import { ref, onMounted, watch, computed } from "vue";
import PageHeader from "@/views/components/PageHeader.vue";
import PageNav from "@/views/components/PageNav.vue";
import { useProgram } from "@/store/program";
import { useRouter, useRoute } from "vue-router";

const props = defineProps({
  language: {
    type: Number,
  },
});
const language = computed(() => props.language);
const store = useProgram();
const apiData = ref(null);
const lanType = ref(["tcn", "eng", "scn"]);
const router = useRouter();
const route = useRoute();

onMounted(async () => {
  store.resetParams();
  await store.getAnnouncementList();
  apiData.value = store.getProgramDataBox;
});

const newsEvent = (data)=>{
  router.push({
    name: "NewsContent",
    params:{
      unitId: route.params.unitId,
      announcementId: data.announcementId
    }
  })
}

watch(language, async () => {});
</script>

<template>
  <div class="maskBox">
    <PageHeader :language="language" />
    <main class="mainContent">
      <div class="boxContent">
        <PageNav :language="language" />
        <section>
          <ul class="latestNewsBox">
            <template v-for="(data, id) in apiData" :key="id">
              <li>
                <a href="javascript:;" @click="newsEvent(data)">
                  <div class="imgBox">
                    <img
                      v-if="data.announcementImageFiles?.filePath"
                      :src="data.announcementImageFiles?.filePath"
                      alt=""
                    />
                  </div>
                  <div class="infoBox">
                    <p class="info">
                      <b class="date">{{ data.announcementStartDate }}</b>
                      <b class="type" v-if="data[lanType[language]]?.tag">{{
                        data[lanType[language]]?.tag
                      }}</b>
                    </p>
                    <p class="title">
                      {{ data[lanType[language]]?.title }}
                    </p>
                  </div>
                </a>
              </li>
            </template>
          </ul>
        </section>
      </div>
    </main>
  </div>
</template>

<style scoped lang="scss" src="@/assets/style/about.scss"></style>
