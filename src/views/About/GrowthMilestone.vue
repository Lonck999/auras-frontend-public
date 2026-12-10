<script setup>
import { ref, onMounted, watch, computed } from "vue";
import PageHeader from "@/views/components/PageHeader.vue";
import PageNav from "@/views/components/PageNav.vue";
import { useProgram } from "@/store/program";

const props = defineProps({
  language: {
    type: Number,
  },
});
const language = computed(() => props.language);
const store = useProgram();
const apiData = ref(null);
const lanType = ref(["tcn", "eng", "scn"]);
const year = ref(new Set());
const selectVal = ref(null);

onMounted(async () => {
  store.resetParams();
  await store.getGroupMajorEvent();
  apiData.value = store.getProgramDataBox;
  apiData.value.forEach((item, id) => {
    if (id === 0) selectVal.value = item.year;
    year.value.add(item.year);
  });
});

const scrollEvent = () => {
  if (window.innerWidth > 1023) {
    document
      .querySelector(`#year${selectVal.value}`)
      .scrollIntoView({ behavior: "smooth" });
  } else {
    const res = document.querySelector(`#year${selectVal.value}`).offsetTop;
    const top = document.querySelector(".pageHeader").offsetHeight;

    window.scroll({
      top: parseInt(res) + parseInt(top),
      behavior: "smooth",
    });
  }
};

watch(language, async () => {});
</script>

<template>
  <div class="maskBox">
    <PageHeader :language="language" />
    <main class="mainContent">
      <div class="boxContent">
        <PageNav :language="language" />
        <section>
          <form class="center">
            <div class="selectBox">
              <span class="title">{{
                language === 0 ? "年份" : language === 1 ? "Year" : "年份"
              }}</span>
              <label>
                <select required v-model="selectVal" @change="scrollEvent">
                  <!-- <option :value="null">{{ language === 0 ? "全部" : language === 1 ? "All" : "全部" }}</option> -->
                  <template v-for="(item, id) in year" :key="id">
                    <option :value="item">{{ item }}</option>
                  </template>
                </select>
              </label>
            </div>
          </form>
          <ul
            class="majorEventBox"
            v-if="
              apiData?.length > 0 &&
              ((selectVal !== null &&
                (apiData?.find((item) => item?.year === parseInt(selectVal)) ||
                  selectVal === '')) ||
                selectVal === null)
            "
          >
            <template v-for="(item, id) in apiData" :key="id">
              <li :id="`year${item.year}`" :class="{focus: item.year === selectVal}">
                <p class="year">{{ item.year }}</p>
                <ul class="eventList">
                  <template
                    v-for="(majorItem, majorId) in item.groupMajorEventDatas"
                    :key="majorId"
                  >
                    <li>{{ majorItem[lanType[language]] }}</li>
                  </template>
                </ul>
              </li>
            </template>
          </ul>
          <p class="listEmpty" v-else>
            {{
              language === 0
                ? "- 無資料 -"
                : language === 1
                ? "- No Data -"
                : "- 无资料 -"
            }}
          </p>
        </section>
      </div>
    </main>
  </div>
</template>

<style scoped lang="scss" src="@/assets/style/about.scss"></style>
