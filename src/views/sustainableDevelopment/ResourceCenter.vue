<script setup>
import { ref, onMounted, watch, computed } from "vue";
import PageHeader from "@/views/components/PageHeader.vue";
import PageNav from "@/views/components/PageNav.vue";
import UseSvg from "@/views/components/UseSvg.vue";
import { useProgram } from "@/store/program";
import { useCommon } from "@/store/common";

const fileType = ref([]);
const selectType = ref(null);

const props = defineProps({
  language: {
    type: Number,
  },
});
const language = computed(() => props.language);
const store = useProgram();
const storeCommon = useCommon();
const apiData = ref(null);
const lanType = ref(["tcn", "eng", "scn"]);
const filePathList = ref([]);
const year = ref(new Set());

onMounted(async () => {
  store.resetParams();
  await Promise.all([
    store.getInformationCenter(),
    storeCommon.getDropDownInformationCenterType(),
  ]);
  apiData.value = store.getProgramDataBox.filter((item) =>
    language.value === 1 ? item.file_ENG?.fileName : item.file_CN?.fileName
  );
  sortEvent();
  fileType.value = storeCommon.getCommonDataBox;

  filePathList.value = new Array(
    fileType.value?.length > 0 ? fileType.value?.length : 1
  );
  filePathList.value.fill("");
  apiData.value.forEach((item) => {
    year.value.add(item.year);
  });
});

const expandEvent = (data, index) => {
  filePathList.value.fill("");
  filePathList.value[index] =
    language.value === 0 ? data.file_CN?.filePath : data.file_ENG?.filePath;
};

const yearEvent = async () => {
  await store.getInformationCenter();
  apiData.value = store.getProgramDataBox;
};

const sortEvent = () => {
  apiData.value = apiData.value.sort((a, b) => {
    if (language.value === 1) {
      if (a.file_ENG?.createDate && b.file_ENG?.createDate) {
        return (
          new Date(b.file_ENG?.createDate) - new Date(a.file_ENG?.createDate)
        );
      }
    } else {
      if (a.file_CN?.createDate && b.file_CN?.createDate) {
        return (
          new Date(b.file_CN?.createDate) - new Date(a.file_CN?.createDate)
        );
      }
    }
  });
};

watch(language, async () => {
  filePathList.value.fill("");
  if (store.getProgramDataBox?.length > 0) {
    apiData.value = store.getProgramDataBox.filter((item) =>
      language.value === 1 ? item.file_ENG?.fileName : item.file_CN?.fileName
    );
    sortEvent();
  }
});
</script>

<template>
  <div class="maskBox">
    <PageHeader :language="language" />
    <main class="mainContent">
      <div class="boxContent">
        <PageNav :language="language" />
        <section>
          <p class="pageTitle">
            {{
              language === 0
                ? "歷年報告書下載"
                : language === 1
                ? "Past Report"
                : "历年报告书下载"
            }}
          </p>
          <!-- <form class="center">
            <div class="selectBox">
              <span class="title">{{
                language === 0
                  ? "檔案類型"
                  : language === 1
                  ? "File Type"
                  : "档案类型"
              }}</span>
              <label>
                <select required v-model="selectType">
                  <option :value="null">{{ language === 0 ? "全部" : language === 1 ? "All" : "全部" }}</option>
                  <template v-for="(item, id) in fileType" :key="id">
                    <option :value="item.value">
                      {{ item[`text_${lanType[language]}`] }}
                    </option>
                  </template>
                </select>
              </label>
            </div>
            <div class="selectBox">
              <span class="title">{{
                language === 0 ? "年份" : language === 1 ? "Year" : "年份"
              }}</span>
              <label>
                <select
                  required
                  v-model="store.getInformationCenterParam.Year"
                  @change="yearEvent"
                >
                  <option :value="null">全部</option>
                  <template v-for="(item, id) in year" :key="id">
                    <option :value="item">{{ item }}</option>
                  </template>
                </select>
              </label>
            </div>
          </form> -->
          <template v-for="(item, id) in fileType" :key="id">
            <div
              class="fileDownloadBox"
              v-if="
                selectType === '' ||
                selectType === item.value ||
                (selectType === null && item.value === '02')
              "
            >
              <p class="fileTypeTitle">
                {{ item[`text_${lanType[language]}`] }}
              </p>
              <ul
                v-if="
                  apiData?.find((data) => data.informationType === item.value)
                "
              >
                <template v-for="(fileItem, fileId) in apiData" :key="fileId">
                  <li v-if="fileItem.informationType === item.value">
                    <div
                      class="imgBox"
                      :class="{
                        disabled: !(language === 1
                          ? fileItem.file_ENG?.filePath
                          : fileItem.file_CN?.filePath),
                      }"
                    >
                      <img
                        v-if="
                          language === 1
                            ? fileItem.fileCover_ENG?.filePath
                            : fileItem.fileCover_CN?.filePath
                        "
                        :src="
                          language === 1
                            ? fileItem.fileCover_ENG?.filePath
                            : fileItem.fileCover_CN?.filePath
                        "
                      />
                      <div class="imgBtnBox">
                        <a
                          :href="
                            language === 1
                              ? fileItem.file_ENG?.filePath
                              : fileItem.file_CN?.filePath
                          "
                          target="_blank"
                          class="dwBtn"
                        >
                          <UseSvg name="darkBlueDownload" />
                        </a>
                        <a
                          href="javascript:;"
                          class="exBtn"
                          @click="expandEvent(fileItem, id)"
                        >
                          <UseSvg name="darkBlueExpand" />
                        </a>
                      </div>
                    </div>
                    <p class="title">
                      {{
                        language === 0
                          ? fileItem.titleTw
                          : language === 1
                          ? fileItem.titleEng
                          : fileItem.titleTw
                      }}
                    </p>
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
              <div class="expandBox pdfBox" v-if="filePathList[id] !== ''">
                <embed :src="filePathList[id]" type="application/pdf" />
              </div>
            </div>
          </template>
        </section>
      </div>
    </main>
  </div>
</template>

<style lang="scss" src="@/assets/style/sustainableDevelopment.scss"></style>
