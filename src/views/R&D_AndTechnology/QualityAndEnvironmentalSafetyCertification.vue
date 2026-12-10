<script setup>
import { ref, onMounted, watch, computed } from "vue";
import PageHeader from "@/views/components/PageHeader.vue";
import PageNav from "@/views/components/PageNav.vue";
import { useProgram } from "@/store/program";
import { useCommon } from "@/store/common";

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
const certificateNameSelectData = ref(new Map());
const factoryAreaSelectData = ref(null);
const PDF_lan = ref(lanType.value[language.value]);
const PDF_Path = ref("");
const nameSelectVal = ref("");
const fullData = ref([]);

onMounted(async () => {
  await render();
});

const render = async () => {
  store.resetParams();
  await Promise.all([
    store.getQualityAndCertification(),
    storeCommon.getDropDownFactoryArea(),
  ]);
  store.getProgramDataBox = store.getProgramDataBox.filter((item) =>
    language.value === 1 ? item.eng?.name : item.tcn?.name
  );
  fullData.value = JSON.parse(JSON.stringify(store.getProgramDataBox));
  apiData.value = store.getProgramDataBox;
  sortEvent();
  factoryAreaSelectData.value = storeCommon.getCommonDataBox;

  if (apiData.value?.length > 0) {
    nameSelectVal.value = apiData.value[0][lanType.value[language.value]].name;
    store.getQualityAndCertificationParam.FactoryArea =
      apiData.value[0].factoryArea;

    const res = fullData.value.filter(
      (item) =>
        item[lanType.value[language.value]]?.name === nameSelectVal.value &&
        store.getQualityAndCertificationParam.FactoryArea === item?.factoryArea
    );
    if (res.length > 0)
      store.getQualityAndCertificationParam.QualityAndCertificationId =
        res.at(-1).qualityAndCertificationId;
    await store.getQualityAndCertification();
    apiData.value = store.getProgramDataBox;
    sortEvent();
    changePDF();
  }
};

const changePDF = () => {
  if (!apiData.value[0]) return (PDF_Path.value = "");

  if (PDF_lan.value === "tcn") {
    if (apiData.value[0].file_CN?.filePath) {
      PDF_Path.value = apiData.value[0].file_CN?.filePath;
    } else if (apiData.value[0].file_ENG?.filePath) {
      PDF_Path.value = apiData.value[0].file_ENG?.filePath;
      PDF_lan.value = "eng";
    }
  } else if (PDF_lan.value === "eng") {
    if (apiData.value[0].file_ENG?.filePath) {
      PDF_Path.value = apiData.value[0].file_ENG?.filePath;
    } else if (apiData.value[0].file_CN?.filePath) {
      PDF_Path.value = apiData.value[0].file_CN?.filePath;
      PDF_lan.value = "tcn";
    }
  }
};

const selectEvent = async (isName) => {
  if (isName) {
    const res = fullData.value.find(
      (item) =>
        (item.eng.name === nameSelectVal.value ||
          item.tcn.name === nameSelectVal.value) &&
        item.factoryArea === store.getQualityAndCertificationParam.FactoryArea
    );
    store.getQualityAndCertificationParam.QualityAndCertificationId =
      res?.qualityAndCertificationId ?? -1;
  } else {
    const res = fullData.value.find(
      (item) =>
        item.factoryArea === store.getQualityAndCertificationParam.FactoryArea
    );
    nameSelectVal.value =
      language.value === 0
        ? res?.tcn?.name
        : language.value === 1
        ? res?.eng?.name
        : res?.scn?.name;
    store.getQualityAndCertificationParam.QualityAndCertificationId =
      res?.qualityAndCertificationId ?? -1;
  }
  await store.getQualityAndCertification();
  apiData.value = store.getProgramDataBox;
  sortEvent();
  changePDF();
};

const sortEvent = () => {
  if (language.value === 1) {
    apiData.value = apiData.value.sort((a, b) => {
      if (a.file_ENG && b.file_ENG) {
        return (
          new Date(b.file_ENG.createDate) - new Date(a.file_ENG.createDate)
        );
      }
    });
  } else {
    apiData.value = apiData.value.sort((a, b) => {
      if (a.file_CN && b.file_CN) {
        return new Date(b.file_CN.createDate) - new Date(a.file_CN.createDate);
      }
    });
  }
  apiData.value.forEach((item) => {
    if (
      certificateNameSelectData.value.has(
        item[lanType.value[language.value]]?.name
      )
    ) {
      certificateNameSelectData.value
        .get(item[lanType.value[language.value]]?.name)
        .push({
          name: item[lanType.value[language.value]]?.name,
          value: item.qualityAndCertificationId,
        });
    } else {
      certificateNameSelectData.value.set(
        item[lanType.value[language.value]]?.name,
        [
          {
            name: item[lanType.value[language.value]]?.name,
            value: item.qualityAndCertificationId,
          },
        ]
      );
    }
  });
};

const judgeShowSelect = (dataName) => {
  let res = [];
  if (language.value === 0) {
    res = fullData.value.filter(
      (item) =>
        item.tcn?.name === dataName &&
        item.factoryArea ===
          store.getQualityAndCertificationParam.FactoryArea &&
        dataName
    );
  } else if (language.value === 1) {
    res = fullData.value.filter(
      (item) =>
        item.eng?.name === dataName &&
        item.factoryArea ===
          store.getQualityAndCertificationParam.FactoryArea &&
        dataName
    );
  } else {
    res = fullData.value.filter(
      (item) =>
        item.scn?.name === dataName &&
        item.factoryArea ===
          store.getQualityAndCertificationParam.FactoryArea &&
        dataName
    );
  }
  return res.length > 0;
};

watch(language, async () => {
  certificateNameSelectData.value = new Map();
  await render();
});
watch(PDF_lan, async () => {
  changePDF();
});
</script>

<template>
  <div class="maskBox">
    <PageHeader :language="language" />
    <main class="mainContent">
      <div class="boxContent">
        <PageNav :language="language" />
        <section>
          <form class="center">
            <div class="selectBox" v-if="nameSelectVal !== ''">
              <span class="title">{{
                language === 0
                  ? "廠區"
                  : language === 1
                  ? "Factory Area"
                  : "厂区"
              }}</span>
              <label>
                <select
                  @change="selectEvent(false)"
                  required
                  v-model="store.getQualityAndCertificationParam.FactoryArea"
                >
                  <template
                    v-for="(data, id) in factoryAreaSelectData"
                    :key="id"
                  >
                    <option :value="data.value">
                      {{ data[`text_${lanType[language]}`] }}
                    </option>
                  </template>
                </select>
              </label>
            </div>

            <div class="box">
              <div class="selectBox">
                <span class="title">{{
                  language === 0
                    ? "證書名稱"
                    : language === 1
                    ? "Certificate"
                    : "证书名称"
                }}</span>
                <label>
                  <select
                    @change="selectEvent(true)"
                    required
                    v-model="nameSelectVal"
                  >
                    <template
                      v-for="(data, id) in certificateNameSelectData"
                      :key="id"
                    >
                      <option :value="data[0]" v-if="judgeShowSelect(data[0])">
                        {{ data[0] }}
                      </option>
                    </template>
                  </select>
                </label>
              </div>
              <div class="btnBox typeB" v-if="apiData?.length === 1">
                <template v-for="(data, id) in lanType" :key="id">
                  <a
                    href="javascript:;"
                    class="btn"
                    :class="{ focus: PDF_lan === data }"
                    @click="PDF_lan = data"
                    v-if="
                      apiData[0][data === 'tcn' ? 'file_CN' : 'file_ENG'] &&
                      data !== 'scn'
                    "
                  >
                    {{
                      data === "tcn" ? "繁體" : data === "eng" ? "EN" : "简体"
                    }}
                  </a>
                </template>
                <a :href="PDF_Path" target="_blank" class="btn" v-if="PDF_Path">
                  {{
                    language === 0
                      ? "預覽"
                      : language === 1
                      ? "Preview"
                      : "预览"
                  }}
                </a>
              </div>
            </div>
          </form>
          <template v-if="PDF_Path">
            <!-- <p class="mb24">
              證書有效日期 : {{ apiData[0].effectiveStartDate }} -
              {{ apiData[0].effectiveEndDate }}年
            </p> -->
            <div class="pdfBox" :class="{ dNone: !PDF_Path }">
              <template
                v-if="
                  PDF_Path?.split('.')?.at(-1) === 'doc' ||
                  PDF_Path?.split('.')?.at(-1) === 'docx'
                "
              >
                <!-- <embed :src="`https://api.example.com/op/embed.aspx?src=${PDF_Path}`" /> -->
                <!-- <embed :src="`https://docs.google.com/gview?url=${PDF_Path}&embedded=true`" /> -->
                <!-- <embed
                  :src="`//docs.google.com/viewer?embedded=true&url=${PDF_Path}&embedded=true`"
                /> -->
                <embed :src="PDF_Path" />
              </template>
              <template v-else-if="PDF_Path?.split('.')?.at(-1) === 'txt'">
                <embed :src="PDF_Path" />
              </template>
              <template
                v-else-if="
                  PDF_Path?.split('.')?.at(-1) === 'pdf' ||
                  PDF_Path?.split('.')?.at(-1) === 'docx'
                "
              >
                <embed :src="PDF_Path" type="application/pdf" />
              </template>
              <template v-else>
                <img :src="PDF_Path" alt="" />
              </template>
            </div>
          </template>
          <template v-else>
            <p class="listEmpty">
              {{
                language === 0
                  ? "- 無資料 -"
                  : language === 1
                  ? "- No Data -"
                  : "- 无资料 -"
              }}
            </p>
          </template>
        </section>
      </div>
    </main>
  </div>
</template>

<style scoped lang="scss" src="@/assets/style/R&D_AndTechnology.scss"></style>
