<script setup>
import { ref, onMounted, watch, computed } from "vue";
import PageHeader from "@/views/components/PageHeader.vue";
import PageNav from "@/views/components/PageNav.vue";
import { useProgram } from "@/store/program";
import { thousandTrans } from "@/assets/js";
import Revenue from "@/views/components/Revenue.vue";

const props = defineProps({
  language: {
    type: Number,
  },
});
const language = computed(() => props.language);
const tab = ref(0);
const collapseSwitch = ref([]);
const store = useProgram();
const apiData = ref([]);
const apiQuarterData = ref([]);
const year = ref(new Set());
const quarterVal = ref("");
const PDF_Path = ref("");
const PDF_lan = ref("");
const lanType = ref(["tcn", "eng", "scn"]);

onMounted(async () => {
  store.resetParams();
  await store.getFinancialReport();
  apiQuarterData.value = store.getProgramDataBox;
  let count = 0;
  store.getProgramDataBox.forEach((data, index) => {
    year.value.add(data.year);

    if (index < 5) {
      if (apiData.value[count]) {
        apiData.value[count].push(data);
      } else {
        apiData.value[count] = [data];
      }
      if ((index + 1) % 5 === 0) count++;
    } else {
      if (apiData.value[count]) {
        apiData.value[count].push(data);
      } else {
        apiData.value[count] = [data];
      }
      if ((index - 4) % 6 === 0) count++;
    }
  });
  apiData.value.forEach((item, id) => {
    if (id !== 0) {
      item.reverse();
      if (item.length <= 6) {
        let count = 6 - item.length;
        const res = apiData.value[id - 1].slice(5 - count, 5);
        item.push(...res);
      }
    }
  });
  collapseSwitch.value = Array(apiData.value.length).fill(false) 
  if (apiQuarterData.value?.length > 0) {
    let res = [];
    for (let i in apiQuarterData.value) {
      if (
        apiQuarterData.value[i].season1File_CN?.filePath ||
        apiQuarterData.value[i].season1File_ENG?.filePath ||
        apiQuarterData.value[i].season2File_CN?.filePath ||
        apiQuarterData.value[i].season2File_ENG?.filePath ||
        apiQuarterData.value[i].season3File_CN?.filePath ||
        apiQuarterData.value[i].season3File_ENG?.filePath ||
        apiQuarterData.value[i].season4File_CN?.filePath ||
        apiQuarterData.value[i].season4File_ENG?.filePath ||
        apiQuarterData.value[i].season4IndependentFile_CN?.filePath ||
        apiQuarterData.value[i].season4IndependentFile_ENG?.filePath
      ) {
        res = apiQuarterData.value[i];
        break;
      }
    }

    const pickNewFile = () => {
      if (res.season1File_CN?.filePath) {
        quarterVal.value = 0;
        PDF_lan.value = "tcn";
        PDF_Path.value = res.season1File_CN?.filePath;
      } else if (res.season1File_ENG?.filePath) {
        quarterVal.value = 0;
        PDF_lan.value = "eng";
        PDF_Path.value = res.season1File_ENG?.filePath;
      } else if (res.season2File_CN?.filePath) {
        quarterVal.value = 1;
        PDF_lan.value = "tcn";
        PDF_Path.value = res.season2File_CN?.filePath;
      } else if (res.season2File_ENG?.filePath) {
        quarterVal.value = 1;
        PDF_lan.value = "eng";
        PDF_Path.value = res.season2File_ENG?.filePath;
      } else if (res.season3File_CN?.filePath) {
        quarterVal.value = 2;
        PDF_lan.value = "tcn";
        PDF_Path.value = res.season3File_CN?.filePath;
      } else if (res.season3File_ENG?.filePath) {
        quarterVal.value = 2;
        PDF_lan.value = "eng";
        PDF_Path.value = res.season3File_ENG?.filePath;
      } else if (res.season4File_CN?.filePath) {
        quarterVal.value = 3;
        PDF_lan.value = "tcn";
        PDF_Path.value = res.season4File_CN?.filePath;
      } else if (res.season4File_ENG?.filePath) {
        quarterVal.value = 3;
        PDF_lan.value = "eng";
        PDF_Path.value = res.season4File_ENG?.filePath;
      } else if (res.season4IndependentFile_CN?.filePath) {
        quarterVal.value = 4;
        PDF_lan.value = "tcn";
        PDF_Path.value = res.season4IndependentFile_CN?.filePath;
      } else if (res.season4IndependentFile_ENG?.filePath) {
        quarterVal.value = 4;
        PDF_lan.value = "eng";
        PDF_Path.value = res.season4IndependentFile_ENG?.filePath;
      }
    };

    pickNewFile();
    store.getFinancialReportParam.Year = res.year;
  }
});

const searchEvent = async () => {
  await store.getFinancialReport();
  apiQuarterData.value = store.getProgramDataBox;

  const judge = (quarter) => {
    if (quarterVal.value === 4) {
      if (PDF_lan.value === "tcn") {
        if (apiQuarterData.value[0]?.season4IndependentFile_CN?.filePath) {
          PDF_Path.value =
            apiQuarterData.value[0]?.season4IndependentFile_CN.filePath;
        } else if (
          apiQuarterData.value[0]?.season4IndependentFile_ENG?.filePath
        ) {
          PDF_Path.value =
            apiQuarterData.value[0]?.season4IndependentFile_ENG.filePath;
          PDF_lan.value = "eng";
        } else {
          PDF_Path.value = "";
        }
      } else {
        if (apiQuarterData.value[0]?.season4IndependentFile_ENG?.filePath) {
          PDF_Path.value =
            apiQuarterData.value[0]?.season4IndependentFile_ENG.filePath;
        } else if (
          apiQuarterData.value[0]?.season4IndependentFile_CN?.filePath
        ) {
          PDF_Path.value =
            apiQuarterData.value[0]?.season4IndependentFile_CN.filePath;
          PDF_lan.value = "tcn";
        } else {
          PDF_Path.value = "";
        }
      }
    } else {
      if (PDF_lan.value === "tcn") {
        if (apiQuarterData.value[0][`season${quarter}File_CN`]?.filePath) {
          PDF_Path.value =
            apiQuarterData.value[0][`season${quarter}File_CN`].filePath;
        } else if (
          apiQuarterData.value[0][`season${quarter}File_ENG`]?.filePath
        ) {
          PDF_Path.value =
            apiQuarterData.value[0][`season${quarter}File_ENG`].filePath;
          PDF_lan.value = "eng";
        } else {
          PDF_Path.value = "";
        }
      } else {
        if (apiQuarterData.value[0][`season${quarter}File_ENG`]?.filePath) {
          PDF_Path.value =
            apiQuarterData.value[0][`season${quarter}File_ENG`].filePath;
        } else if (
          apiQuarterData.value[0][`season${quarter}File_CN`]?.filePath
        ) {
          PDF_Path.value =
            apiQuarterData.value[0][`season${quarter}File_CN`].filePath;
          PDF_lan.value = "tcn";
        } else {
          PDF_Path.value = "";
        }
      }
    }
  };

  judge(quarterVal.value + 1);
};

const searchPDF = (data) => {
  let count = parseInt(quarterVal.value);
  count++;
  if (quarterVal.value === 4) {
    if (data === "tcn") {
      return apiQuarterData.value[0]?.season4IndependentFile_CN?.filePath;
    } else if (data === "eng") {
      return apiQuarterData.value[0]?.season4IndependentFile_ENG?.filePath;
    }
  } else {
    if (data === "tcn") {
      return apiQuarterData.value[0][`season${count}File_CN`]?.filePath;
    } else if (data === "eng") {
      return apiQuarterData.value[0][`season${count}File_ENG`]?.filePath;
    }
  }
};

const tabEvent = (tabId) => {
  tab.value = tabId;
};

watch(PDF_lan, async () => {
  const count = parseInt(quarterVal.value) + 1;
  if (quarterVal.value === 4) {
    if (PDF_lan.value === "tcn") {
      PDF_Path.value =
        apiQuarterData.value[0]?.season4IndependentFile_CN?.filePath;
    } else if (PDF_lan.value === "eng") {
      PDF_Path.value =
        apiQuarterData.value[0]?.season4IndependentFile_ENG?.filePath;
    }
  } else {
    if (PDF_lan.value === "tcn") {
      PDF_Path.value =
        apiQuarterData.value[0][`season${count}File_CN`]?.filePath;
    } else if (PDF_lan.value === "eng") {
      PDF_Path.value =
        apiQuarterData.value[0][`season${count}File_ENG`]?.filePath;
    }
  }
});
watch(language, async () => {});
</script>

<template>
  <div class="maskBox">
    <PageHeader :language="language" />
    <main class="mainContent">
      <div class="boxContent">
        <PageNav :language="language" />
        <section>
          <div class="sectionNavBox">
            <ul class="sectionNav">
              <li>
                <a
                  href="javascript:;"
                  :class="{ focus: tab === 0 }"
                  @click="tabEvent(0)"
                  >{{
                    language === 0
                      ? "每月營收"
                      : language === 1
                      ? "Monthly Sales"
                      : "每月营收"
                  }}</a
                >
              </li>
              <li>
                <a
                  href="javascript:;"
                  :class="{ focus: tab === 1 }"
                  @click="tabEvent(1)"
                  >{{
                    language === 0
                      ? "每季財報"
                      : language === 1
                      ? "Quarterly Reports"
                      : "每季财报"
                  }}</a
                >
              </li>
            </ul>
            <form class="center">
              <div class="selectBox">
                <label>
                  <select required v-model="tab">
                    <option :value="0">
                      {{
                        language === 0
                          ? "每月營收"
                          : language === 1
                          ? "Monthly Sales"
                          : "每月营收"
                      }}
                    </option>
                    <option :value="1">
                      {{
                        language === 0
                          ? "每季財報"
                          : language === 1
                          ? "Quarterly Reports"
                          : "每季财报"
                      }}
                    </option>
                  </select>
                </label>
              </div>
            </form>
          </div>
          <template v-if="tab === 0">
            <div class="collapseBox">
              <template v-for="(item, id) in apiData" :key="id">
                <a
                  v-if="id !== 0"
                  href="javascript:;"
                  class="collapseSwitch"
                  :class="{ focus: collapseSwitch[id] }"
                  @click="collapseSwitch[id] = !collapseSwitch[id]"
                  >．{{ item[0].year }}~{{ item[0].year + 5 }}
                  {{
                    language === 0
                      ? "年每月營收數據"
                      : language === 1
                      ? "Monthly Revenue"
                      : "年每月营收数据"
                  }}</a
                >
                <div
                  class="collapseItem"
                  :class="{ focus: collapseSwitch[id] || id === 0 }"
                >
                  <figure class="table">
                    <table class="sizeMin85 hasFooter">
                      <thead v-if="id === 0">
                        <tr>
                          <th class="fwn f24 bb0" rowspan="2">
                            {{
                              language === 0
                                ? "月份"
                                : language === 1
                                ? "Monthly"
                                : "月份"
                            }}
                          </th>
                          <th class="fwn f24" colspan="5">
                            {{
                              language === 0
                                ? "合併營收金額 (NT$仟元)"
                                : language === 1
                                ? "Consolidated Sales Revenue (Unit: NT$ thousand)"
                                : "合并营收金额 (NT$仟元)"
                            }}
                          </th>
                          <th colspan="2">
                            {{ item[0].year }}
                            {{
                              language === 0
                                ? "年增(減)比率"
                                : language === 1
                                ? "diff"
                                : "年增(减)比率"
                            }}
                          </th>
                        </tr>
                        <tr>
                          <th>{{ item[0].year }}</th>
                          <th>{{ item[0].year - 1 }}</th>
                          <th>{{ item[0].year - 2 }}</th>
                          <th>{{ item[0].year - 3 }}</th>
                          <th>{{ item[0].year - 4 }}</th>
                          <th>
                            {{
                              language === 0
                                ? "月變化"
                                : language === 1
                                ? "MoM (%)"
                                : "月变化"
                            }}
                          </th>
                          <th>
                            {{
                              language === 0
                                ? "年變化"
                                : language === 1
                                ? "YoY (%)"
                                : "年变化"
                            }}
                          </th>
                        </tr>
                      </thead>
                      <thead v-else>
                        <tr>
                          <th class="fwn f24 bb0" rowspan="2">
                            {{
                              language === 0
                                ? "月份"
                                : language === 1
                                ? "Monthly"
                                : "月份"
                            }}
                          </th>
                          <th class="fwn f24" colspan="6">
                            {{
                              language === 0
                                ? "合併營收金額 (NT$仟元)"
                                : language === 1
                                ? "Consolidated Sales Revenue (Unit: NT$ thousand)"
                                : "合并营收金额 (NT$仟元)"
                            }}
                          </th>
                        </tr>
                        <tr>
                          <th>{{ item[0].year }}</th>
                          <th>{{ item[0].year + 1 }}</th>
                          <th>{{ item[0].year + 2 }}</th>
                          <th>{{ item[0].year + 3 }}</th>
                          <th>{{ item[0].year + 4 }}</th>
                          <th>{{ item[0].year + 5 }}</th>
                        </tr>
                      </thead>
                      <tbody>
                        <tr>
                          <td class="tc keep">
                            {{
                              language === 0
                                ? "一月"
                                : language === 1
                                ? "January"
                                : "一月"
                            }}
                          </td>
                          <td class="tr fw900">
                            {{
                              item[0]?.januaryRevenue
                                ? thousandTrans(item[0]?.januaryRevenue)
                                : ""
                            }}
                          </td>
                          <td class="tr">
                            {{
                              item[1]?.januaryRevenue
                                ? thousandTrans(item[1]?.januaryRevenue)
                                : ""
                            }}
                          </td>
                          <td class="tr">
                            {{
                              item[2]?.januaryRevenue
                                ? thousandTrans(item[2]?.januaryRevenue)
                                : ""
                            }}
                          </td>
                          <td class="tr">
                            {{
                              item[3]?.januaryRevenue
                                ? thousandTrans(item[3]?.januaryRevenue)
                                : ""
                            }}
                          </td>
                          <td class="tr">
                            {{
                              item[4]?.januaryRevenue
                                ? thousandTrans(item[4]?.januaryRevenue)
                                : ""
                            }}
                          </td>
                          <td class="tr" v-if="id >= 1">
                            {{
                              item[5]?.januaryRevenue
                                ? thousandTrans(item[5]?.januaryRevenue)
                                : ""
                            }}
                          </td>
                          <template v-if="id === 0">
                            <Revenue
                              :valA="item[0]?.januaryRevenue"
                              :valB="
                                apiData?.at(0)?.at(id + 1)?.decemberRevenue
                              "
                              :valC="item[0]?.januaryRevenue"
                              :valD="item[1]?.januaryRevenue"
                            />
                          </template>
                        </tr>
                        <tr>
                          <td class="tc keep">
                            {{
                              language === 0
                                ? "二月"
                                : language === 1
                                ? "February"
                                : "二月"
                            }}
                          </td>
                          <td class="tr fw900">
                            {{
                              item[0]?.februaryRevenue
                                ? thousandTrans(item[0]?.februaryRevenue)
                                : ""
                            }}
                          </td>
                          <td class="tr">
                            {{
                              item[1]?.februaryRevenue
                                ? thousandTrans(item[1]?.februaryRevenue)
                                : ""
                            }}
                          </td>
                          <td class="tr">
                            {{
                              item[2]?.februaryRevenue
                                ? thousandTrans(item[2]?.februaryRevenue)
                                : ""
                            }}
                          </td>
                          <td class="tr">
                            {{
                              item[3]?.februaryRevenue
                                ? thousandTrans(item[3]?.februaryRevenue)
                                : ""
                            }}
                          </td>
                          <td class="tr">
                            {{
                              item[4]?.februaryRevenue
                                ? thousandTrans(item[4]?.februaryRevenue)
                                : ""
                            }}
                          </td>
                          <td class="tr" v-if="id >= 1">
                            {{
                              item[5]?.februaryRevenue
                                ? thousandTrans(item[5]?.februaryRevenue)
                                : ""
                            }}
                          </td>
                          <template v-if="id === 0">
                            <Revenue
                              :valA="item[0]?.februaryRevenue"
                              :valB="item[0]?.januaryRevenue"
                              :valC="item[0]?.februaryRevenue"
                              :valD="item[1]?.februaryRevenue"
                            />
                          </template>
                        </tr>
                        <tr>
                          <td class="tc keep">
                            {{
                              language === 0
                                ? "三月"
                                : language === 1
                                ? "March"
                                : "三月"
                            }}
                          </td>
                          <td class="tr fw900">
                            {{
                              item[0]?.marchRevenue
                                ? thousandTrans(item[0]?.marchRevenue)
                                : ""
                            }}
                          </td>
                          <td class="tr">
                            {{
                              item[1]?.marchRevenue
                                ? thousandTrans(item[1]?.marchRevenue)
                                : ""
                            }}
                          </td>
                          <td class="tr">
                            {{
                              item[2]?.marchRevenue
                                ? thousandTrans(item[2]?.marchRevenue)
                                : ""
                            }}
                          </td>
                          <td class="tr">
                            {{
                              item[3]?.marchRevenue
                                ? thousandTrans(item[3]?.marchRevenue)
                                : ""
                            }}
                          </td>
                          <td class="tr">
                            {{
                              item[4]?.marchRevenue
                                ? thousandTrans(item[4]?.marchRevenue)
                                : ""
                            }}
                          </td>
                          <td class="tr" v-if="id >= 1">
                            {{
                              item[5]?.marchRevenue
                                ? thousandTrans(item[5]?.marchRevenue)
                                : ""
                            }}
                          </td>
                          <template v-if="id === 0">
                            <Revenue
                              :valA="item[0]?.marchRevenue"
                              :valB="item[0]?.februaryRevenue"
                              :valC="item[0]?.marchRevenue"
                              :valD="item[1]?.marchRevenue"
                            />
                          </template>
                        </tr>
                        <tr>
                          <td class="tc keep">
                            {{
                              language === 0
                                ? "四月"
                                : language === 1
                                ? "April"
                                : "四月"
                            }}
                          </td>
                          <td class="tr fw900">
                            {{
                              item[0]?.aprilRevenue
                                ? thousandTrans(item[0]?.aprilRevenue)
                                : ""
                            }}
                          </td>
                          <td class="tr">
                            {{
                              item[1]?.aprilRevenue
                                ? thousandTrans(item[1]?.aprilRevenue)
                                : ""
                            }}
                          </td>
                          <td class="tr">
                            {{
                              item[2]?.aprilRevenue
                                ? thousandTrans(item[2]?.aprilRevenue)
                                : ""
                            }}
                          </td>
                          <td class="tr">
                            {{
                              item[3]?.aprilRevenue
                                ? thousandTrans(item[3]?.aprilRevenue)
                                : ""
                            }}
                          </td>
                          <td class="tr">
                            {{
                              item[4]?.aprilRevenue
                                ? thousandTrans(item[4]?.aprilRevenue)
                                : ""
                            }}
                          </td>
                          <td class="tr" v-if="id >= 1">
                            {{
                              item[5]?.aprilRevenue
                                ? thousandTrans(item[5]?.aprilRevenue)
                                : ""
                            }}
                          </td>
                          <template v-if="id === 0">
                            <Revenue
                              :valA="item[0]?.aprilRevenue"
                              :valB="item[0]?.marchRevenue"
                              :valC="item[0]?.aprilRevenue"
                              :valD="item[1]?.aprilRevenue"
                            />
                          </template>
                        </tr>
                        <tr>
                          <td class="tc keep">
                            {{
                              language === 0
                                ? "五月"
                                : language === 1
                                ? "May"
                                : "五月"
                            }}
                          </td>
                          <td class="tr fw900">
                            {{
                              item[0]?.mayRevenue
                                ? thousandTrans(item[0]?.mayRevenue)
                                : ""
                            }}
                          </td>
                          <td class="tr">
                            {{
                              item[1]?.mayRevenue
                                ? thousandTrans(item[1]?.mayRevenue)
                                : ""
                            }}
                          </td>
                          <td class="tr">
                            {{
                              item[2]?.mayRevenue
                                ? thousandTrans(item[2]?.mayRevenue)
                                : ""
                            }}
                          </td>
                          <td class="tr">
                            {{
                              item[3]?.mayRevenue
                                ? thousandTrans(item[3]?.mayRevenue)
                                : ""
                            }}
                          </td>
                          <td class="tr">
                            {{
                              item[4]?.mayRevenue
                                ? thousandTrans(item[4]?.mayRevenue)
                                : ""
                            }}
                          </td>
                          <td class="tr" v-if="id >= 1">
                            {{
                              item[5]?.mayRevenue
                                ? thousandTrans(item[5]?.mayRevenue)
                                : ""
                            }}
                          </td>
                          <template v-if="id === 0">
                            <Revenue
                              :valA="item[0]?.mayRevenue"
                              :valB="item[0]?.aprilRevenue"
                              :valC="item[0]?.mayRevenue"
                              :valD="item[1]?.mayRevenue"
                            />
                          </template>
                        </tr>
                        <tr>
                          <td class="tc keep">
                            {{
                              language === 0
                                ? "六月"
                                : language === 1
                                ? "June"
                                : "六月"
                            }}
                          </td>
                          <td class="tr fw900">
                            {{
                              item[0]?.juneRevenue
                                ? thousandTrans(item[0]?.juneRevenue)
                                : ""
                            }}
                          </td>
                          <td class="tr">
                            {{
                              item[1]?.juneRevenue
                                ? thousandTrans(item[1]?.juneRevenue)
                                : ""
                            }}
                          </td>
                          <td class="tr">
                            {{
                              item[2]?.juneRevenue
                                ? thousandTrans(item[2]?.juneRevenue)
                                : ""
                            }}
                          </td>
                          <td class="tr">
                            {{
                              item[3]?.juneRevenue
                                ? thousandTrans(item[3]?.juneRevenue)
                                : ""
                            }}
                          </td>
                          <td class="tr">
                            {{
                              item[4]?.juneRevenue
                                ? thousandTrans(item[4]?.juneRevenue)
                                : ""
                            }}
                          </td>
                          <td class="tr" v-if="id >= 1">
                            {{
                              item[5]?.juneRevenue
                                ? thousandTrans(item[5]?.juneRevenue)
                                : ""
                            }}
                          </td>
                          <template v-if="id === 0">
                            <Revenue
                              :valA="item[0]?.juneRevenue"
                              :valB="item[0]?.mayRevenue"
                              :valC="item[0]?.juneRevenue"
                              :valD="item[1]?.juneRevenue"
                            />
                          </template>
                        </tr>
                        <tr>
                          <td class="tc keep">
                            {{
                              language === 0
                                ? "七月"
                                : language === 1
                                ? "July"
                                : "七月"
                            }}
                          </td>
                          <td class="tr fw900">
                            {{
                              item[0]?.julyRevenue
                                ? thousandTrans(item[0]?.julyRevenue)
                                : ""
                            }}
                          </td>
                          <td class="tr">
                            {{
                              item[1]?.julyRevenue
                                ? thousandTrans(item[1]?.julyRevenue)
                                : ""
                            }}
                          </td>
                          <td class="tr">
                            {{
                              item[2]?.julyRevenue
                                ? thousandTrans(item[2]?.julyRevenue)
                                : ""
                            }}
                          </td>
                          <td class="tr">
                            {{
                              item[3]?.julyRevenue
                                ? thousandTrans(item[3]?.julyRevenue)
                                : ""
                            }}
                          </td>
                          <td class="tr">
                            {{
                              item[4]?.julyRevenue
                                ? thousandTrans(item[4]?.julyRevenue)
                                : ""
                            }}
                          </td>
                          <td class="tr" v-if="id >= 1">
                            {{
                              item[5]?.julyRevenue
                                ? thousandTrans(item[5]?.julyRevenue)
                                : ""
                            }}
                          </td>
                          <template v-if="id === 0">
                            <Revenue
                              :valA="item[0]?.julyRevenue"
                              :valB="item[0]?.juneRevenue"
                              :valC="item[0]?.julyRevenue"
                              :valD="item[1]?.julyRevenue"
                            />
                          </template>
                        </tr>
                        <tr>
                          <td class="tc keep">
                            {{
                              language === 0
                                ? "八月"
                                : language === 1
                                ? "August"
                                : "八月"
                            }}
                          </td>
                          <td class="tr fw900">
                            {{
                              item[0]?.augustRevenue
                                ? thousandTrans(item[0]?.augustRevenue)
                                : ""
                            }}
                          </td>
                          <td class="tr">
                            {{
                              item[1]?.augustRevenue
                                ? thousandTrans(item[1]?.augustRevenue)
                                : ""
                            }}
                          </td>
                          <td class="tr">
                            {{
                              item[2]?.augustRevenue
                                ? thousandTrans(item[2]?.augustRevenue)
                                : ""
                            }}
                          </td>
                          <td class="tr">
                            {{
                              item[3]?.augustRevenue
                                ? thousandTrans(item[3]?.augustRevenue)
                                : ""
                            }}
                          </td>
                          <td class="tr">
                            {{
                              item[4]?.augustRevenue
                                ? thousandTrans(item[4]?.augustRevenue)
                                : ""
                            }}
                          </td>
                          <td class="tr" v-if="id >= 1">
                            {{
                              item[5]?.augustRevenue
                                ? thousandTrans(item[5]?.augustRevenue)
                                : ""
                            }}
                          </td>
                          <template v-if="id === 0">
                            <Revenue
                              :valA="item[0]?.augustRevenue"
                              :valB="item[0]?.julyRevenue"
                              :valC="item[0]?.augustRevenue"
                              :valD="item[1]?.augustRevenue"
                            />
                          </template>
                        </tr>
                        <tr>
                          <td class="tc keep">
                            {{
                              language === 0
                                ? "九月"
                                : language === 1
                                ? "September"
                                : "九月"
                            }}
                          </td>
                          <td class="tr fw900">
                            {{
                              item[0]?.septemberRevenue
                                ? thousandTrans(item[0]?.septemberRevenue)
                                : ""
                            }}
                          </td>
                          <td class="tr">
                            {{
                              item[1]?.septemberRevenue
                                ? thousandTrans(item[1]?.septemberRevenue)
                                : ""
                            }}
                          </td>
                          <td class="tr">
                            {{
                              item[2]?.septemberRevenue
                                ? thousandTrans(item[2]?.septemberRevenue)
                                : ""
                            }}
                          </td>
                          <td class="tr">
                            {{
                              item[3]?.septemberRevenue
                                ? thousandTrans(item[3]?.septemberRevenue)
                                : ""
                            }}
                          </td>
                          <td class="tr">
                            {{
                              item[4]?.septemberRevenue
                                ? thousandTrans(item[4]?.septemberRevenue)
                                : ""
                            }}
                          </td>
                          <td class="tr" v-if="id >= 1">
                            {{
                              item[5]?.septemberRevenue
                                ? thousandTrans(item[5]?.septemberRevenue)
                                : ""
                            }}
                          </td>
                          <template v-if="id === 0">
                            <Revenue
                              :valA="item[0]?.septemberRevenue"
                              :valB="item[0]?.augustRevenue"
                              :valC="item[0]?.septemberRevenue"
                              :valD="item[1]?.septemberRevenue"
                            />
                          </template>
                        </tr>
                        <tr>
                          <td class="tc keep">
                            {{
                              language === 0
                                ? "十月"
                                : language === 1
                                ? "October"
                                : "十月"
                            }}
                          </td>
                          <td class="tr fw900">
                            {{
                              item[0]?.octoberRevenue
                                ? thousandTrans(item[0]?.octoberRevenue)
                                : ""
                            }}
                          </td>
                          <td class="tr">
                            {{
                              item[1]?.octoberRevenue
                                ? thousandTrans(item[1]?.octoberRevenue)
                                : ""
                            }}
                          </td>
                          <td class="tr">
                            {{
                              item[2]?.octoberRevenue
                                ? thousandTrans(item[2]?.octoberRevenue)
                                : ""
                            }}
                          </td>
                          <td class="tr">
                            {{
                              item[3]?.octoberRevenue
                                ? thousandTrans(item[3]?.octoberRevenue)
                                : ""
                            }}
                          </td>
                          <td class="tr">
                            {{
                              item[4]?.octoberRevenue
                                ? thousandTrans(item[4]?.octoberRevenue)
                                : ""
                            }}
                          </td>
                          <td class="tr" v-if="id >= 1">
                            {{
                              item[5]?.octoberRevenue
                                ? thousandTrans(item[5]?.octoberRevenue)
                                : ""
                            }}
                          </td>
                          <template v-if="id === 0">
                            <Revenue
                              :valA="item[0]?.octoberRevenue"
                              :valB="item[0]?.septemberRevenue"
                              :valC="item[0]?.octoberRevenue"
                              :valD="item[1]?.octoberRevenue"
                            />
                          </template>
                        </tr>
                        <tr>
                          <td class="tc keep">
                            {{
                              language === 0
                                ? "十一月"
                                : language === 1
                                ? "November"
                                : "十一月"
                            }}
                          </td>
                          <td class="tr fw900">
                            {{
                              item[0]?.novemberRevenue
                                ? thousandTrans(item[0]?.novemberRevenue)
                                : ""
                            }}
                          </td>
                          <td class="tr">
                            {{
                              item[1]?.novemberRevenue
                                ? thousandTrans(item[1]?.novemberRevenue)
                                : ""
                            }}
                          </td>
                          <td class="tr">
                            {{
                              item[2]?.novemberRevenue
                                ? thousandTrans(item[2]?.novemberRevenue)
                                : ""
                            }}
                          </td>
                          <td class="tr">
                            {{
                              item[3]?.novemberRevenue
                                ? thousandTrans(item[3]?.novemberRevenue)
                                : ""
                            }}
                          </td>
                          <td class="tr">
                            {{
                              item[4]?.novemberRevenue
                                ? thousandTrans(item[4]?.novemberRevenue)
                                : ""
                            }}
                          </td>
                          <td class="tr" v-if="id >= 1">
                            {{
                              item[5]?.novemberRevenue
                                ? thousandTrans(item[5]?.novemberRevenue)
                                : ""
                            }}
                          </td>
                          <template v-if="id === 0">
                            <Revenue
                              :valA="item[0]?.novemberRevenue"
                              :valB="item[0]?.octoberRevenue"
                              :valC="item[0]?.novemberRevenue"
                              :valD="item[1]?.novemberRevenue"
                            />
                          </template>
                        </tr>
                        <tr>
                          <td class="tc keep">
                            {{
                              language === 0
                                ? "十二月"
                                : language === 1
                                ? "December"
                                : "十二月"
                            }}
                          </td>
                          <td class="tr fw900">
                            {{
                              item[0]?.decemberRevenue
                                ? thousandTrans(item[0]?.decemberRevenue)
                                : ""
                            }}
                          </td>
                          <td class="tr">
                            {{
                              item[1]?.decemberRevenue
                                ? thousandTrans(item[1]?.decemberRevenue)
                                : ""
                            }}
                          </td>
                          <td class="tr">
                            {{
                              item[2]?.decemberRevenue
                                ? thousandTrans(item[2]?.decemberRevenue)
                                : ""
                            }}
                          </td>
                          <td class="tr">
                            {{
                              item[3]?.decemberRevenue
                                ? thousandTrans(item[3]?.decemberRevenue)
                                : ""
                            }}
                          </td>
                          <td class="tr">
                            {{
                              item[4]?.decemberRevenue
                                ? thousandTrans(item[4]?.decemberRevenue)
                                : ""
                            }}
                          </td>
                          <td class="tr" v-if="id >= 1">
                            {{
                              item[5]?.decemberRevenue
                                ? thousandTrans(item[5]?.decemberRevenue)
                                : ""
                            }}
                          </td>
                          <template v-if="id === 0">
                            <Revenue
                              :valA="item[0]?.decemberRevenue"
                              :valB="item[0]?.novemberRevenue"
                              :valC="item[0]?.decemberRevenue"
                              :valD="item[1]?.decemberRevenue"
                            />
                          </template>
                        </tr>
                      </tbody>
                      <tfoot>
                        <tr>
                          <td class="tc keep">
                            {{
                              language === 0
                                ? "本年累計"
                                : language === 1
                                ? "Total"
                                : "本年累计"
                            }}
                          </td>
                          <td class="tr fw900">
                            {{
                              thousandTrans(
                                (item[0]?.januaryRevenue
                                  ? item[0]?.januaryRevenue
                                  : 0) +
                                  (item[0]?.februaryRevenue
                                    ? item[0]?.februaryRevenue
                                    : 0) +
                                  (item[0]?.marchRevenue
                                    ? item[0]?.marchRevenue
                                    : 0) +
                                  (item[0]?.aprilRevenue
                                    ? item[0]?.aprilRevenue
                                    : 0) +
                                  (item[0]?.mayRevenue
                                    ? item[0]?.mayRevenue
                                    : 0) +
                                  (item[0]?.juneRevenue
                                    ? item[0]?.juneRevenue
                                    : 0) +
                                  (item[0]?.julyRevenue
                                    ? item[0]?.julyRevenue
                                    : 0) +
                                  (item[0]?.augustRevenue
                                    ? item[0]?.augustRevenue
                                    : 0) +
                                  (item[0]?.septemberRevenue
                                    ? item[0]?.septemberRevenue
                                    : 0) +
                                  (item[0]?.octoberRevenue
                                    ? item[0]?.octoberRevenue
                                    : 0) +
                                  (item[0]?.novemberRevenue
                                    ? item[0]?.novemberRevenue
                                    : 0) +
                                  (item[0]?.decemberRevenue
                                    ? item[0]?.decemberRevenue
                                    : 0)
                              )
                            }}
                          </td>
                          <td class="tr">
                            {{
                              thousandTrans(
                                (item[1]?.januaryRevenue
                                  ? item[1]?.januaryRevenue
                                  : 0) +
                                  (item[1]?.februaryRevenue
                                    ? item[1]?.februaryRevenue
                                    : 0) +
                                  (item[1]?.marchRevenue
                                    ? item[1]?.marchRevenue
                                    : 0) +
                                  (item[1]?.aprilRevenue
                                    ? item[1]?.aprilRevenue
                                    : 0) +
                                  (item[1]?.mayRevenue
                                    ? item[1]?.mayRevenue
                                    : 0) +
                                  (item[1]?.juneRevenue
                                    ? item[1]?.juneRevenue
                                    : 0) +
                                  (item[1]?.julyRevenue
                                    ? item[1]?.julyRevenue
                                    : 0) +
                                  (item[1]?.augustRevenue
                                    ? item[1]?.augustRevenue
                                    : 0) +
                                  (item[1]?.septemberRevenue
                                    ? item[1]?.septemberRevenue
                                    : 0) +
                                  (item[1]?.octoberRevenue
                                    ? item[1]?.octoberRevenue
                                    : 0) +
                                  (item[1]?.novemberRevenue
                                    ? item[1]?.novemberRevenue
                                    : 0) +
                                  (item[1]?.decemberRevenue
                                    ? item[1]?.decemberRevenue
                                    : 0)
                              )
                            }}
                          </td>
                          <td class="tr">
                            {{
                              thousandTrans(
                                (item[2]?.januaryRevenue
                                  ? item[2]?.januaryRevenue
                                  : 0) +
                                  (item[2]?.februaryRevenue
                                    ? item[2]?.februaryRevenue
                                    : 0) +
                                  (item[2]?.marchRevenue
                                    ? item[2]?.marchRevenue
                                    : 0) +
                                  (item[2]?.aprilRevenue
                                    ? item[2]?.aprilRevenue
                                    : 0) +
                                  (item[2]?.mayRevenue
                                    ? item[2]?.mayRevenue
                                    : 0) +
                                  (item[2]?.juneRevenue
                                    ? item[2]?.juneRevenue
                                    : 0) +
                                  (item[2]?.julyRevenue
                                    ? item[2]?.julyRevenue
                                    : 0) +
                                  (item[2]?.augustRevenue
                                    ? item[2]?.augustRevenue
                                    : 0) +
                                  (item[2]?.septemberRevenue
                                    ? item[2]?.septemberRevenue
                                    : 0) +
                                  (item[2]?.octoberRevenue
                                    ? item[2]?.octoberRevenue
                                    : 0) +
                                  (item[2]?.novemberRevenue
                                    ? item[2]?.novemberRevenue
                                    : 0) +
                                  (item[2]?.decemberRevenue
                                    ? item[2]?.decemberRevenue
                                    : 0)
                              )
                            }}
                          </td>
                          <td class="tr">
                            {{
                              thousandTrans(
                                (item[3]?.januaryRevenue
                                  ? item[3]?.januaryRevenue
                                  : 0) +
                                  (item[3]?.februaryRevenue
                                    ? item[3]?.februaryRevenue
                                    : 0) +
                                  (item[3]?.marchRevenue
                                    ? item[3]?.marchRevenue
                                    : 0) +
                                  (item[3]?.aprilRevenue
                                    ? item[3]?.aprilRevenue
                                    : 0) +
                                  (item[3]?.mayRevenue
                                    ? item[3]?.mayRevenue
                                    : 0) +
                                  (item[3]?.juneRevenue
                                    ? item[3]?.juneRevenue
                                    : 0) +
                                  (item[3]?.julyRevenue
                                    ? item[3]?.julyRevenue
                                    : 0) +
                                  (item[3]?.augustRevenue
                                    ? item[3]?.augustRevenue
                                    : 0) +
                                  (item[3]?.septemberRevenue
                                    ? item[3]?.septemberRevenue
                                    : 0) +
                                  (item[3]?.octoberRevenue
                                    ? item[3]?.octoberRevenue
                                    : 0) +
                                  (item[3]?.novemberRevenue
                                    ? item[3]?.novemberRevenue
                                    : 0) +
                                  (item[3]?.decemberRevenue
                                    ? item[3]?.decemberRevenue
                                    : 0)
                              )
                            }}
                          </td>
                          <td class="tr">
                            {{
                              thousandTrans(
                                (item[4]?.januaryRevenue
                                  ? item[4]?.januaryRevenue
                                  : 0) +
                                  (item[4]?.februaryRevenue
                                    ? item[4]?.februaryRevenue
                                    : 0) +
                                  (item[4]?.marchRevenue
                                    ? item[4]?.marchRevenue
                                    : 0) +
                                  (item[4]?.aprilRevenue
                                    ? item[4]?.aprilRevenue
                                    : 0) +
                                  (item[4]?.mayRevenue
                                    ? item[4]?.mayRevenue
                                    : 0) +
                                  (item[4]?.juneRevenue
                                    ? item[4]?.juneRevenue
                                    : 0) +
                                  (item[4]?.julyRevenue
                                    ? item[4]?.julyRevenue
                                    : 0) +
                                  (item[4]?.augustRevenue
                                    ? item[4]?.augustRevenue
                                    : 0) +
                                  (item[4]?.septemberRevenue
                                    ? item[4]?.septemberRevenue
                                    : 0) +
                                  (item[4]?.octoberRevenue
                                    ? item[4]?.octoberRevenue
                                    : 0) +
                                  (item[4]?.novemberRevenue
                                    ? item[4]?.novemberRevenue
                                    : 0) +
                                  (item[4]?.decemberRevenue
                                    ? item[4]?.decemberRevenue
                                    : 0)
                              )
                            }}
                          </td>
                          <td class="tr" v-if="id >= 1">
                            {{
                              thousandTrans(
                                (item[5]?.januaryRevenue
                                  ? item[5]?.januaryRevenue
                                  : 0) +
                                  (item[5]?.februaryRevenue
                                    ? item[5]?.februaryRevenue
                                    : 0) +
                                  (item[5]?.marchRevenue
                                    ? item[5]?.marchRevenue
                                    : 0) +
                                  (item[5]?.aprilRevenue
                                    ? item[5]?.aprilRevenue
                                    : 0) +
                                  (item[5]?.mayRevenue
                                    ? item[5]?.mayRevenue
                                    : 0) +
                                  (item[5]?.juneRevenue
                                    ? item[5]?.juneRevenue
                                    : 0) +
                                  (item[5]?.julyRevenue
                                    ? item[5]?.julyRevenue
                                    : 0) +
                                  (item[5]?.augustRevenue
                                    ? item[5]?.augustRevenue
                                    : 0) +
                                  (item[5]?.septemberRevenue
                                    ? item[5]?.septemberRevenue
                                    : 0) +
                                  (item[5]?.octoberRevenue
                                    ? item[5]?.octoberRevenue
                                    : 0) +
                                  (item[5]?.novemberRevenue
                                    ? item[5]?.novemberRevenue
                                    : 0) +
                                  (item[5]?.decemberRevenue
                                    ? item[5]?.decemberRevenue
                                    : 0)
                              )
                            }}
                          </td>
                          <template v-if="id === 0">
                            <td></td>
                            <td></td>
                          </template>
                        </tr>
                      </tfoot>
                    </table>
                  </figure>
                </div>
              </template>
            </div>
          </template>
          <template v-if="tab === 1">
            <form class="center">
              <div class="selectBox">
                <span class="title">{{
                  language === 0 ? "年份" : language === 1 ? "Year" : "年份"
                }}</span>
                <label>
                  <select
                    required
                    v-model="store.getFinancialReportParam.Year"
                    @change="searchEvent"
                  >
                    <template v-for="(item, id) in year" :key="id">
                      <option :value="item">
                        {{ item }}{{ language === 1 ? "" : "年" }}
                      </option>
                    </template>
                  </select>
                </label>
              </div>
              <div class="selectBox" v-if="store.getFinancialReportParam.Year">
                <span class="title">{{
                  language === 0 ? "季度" : language === 1 ? "Quarter" : "季度"
                }}</span>
                <label>
                  <select required v-model="quarterVal" @change="searchEvent">
                    <option :value="0">
                      {{
                        language === 0
                          ? "第一季"
                          : language === 1
                          ? "Q1"
                          : "第一季"
                      }}
                    </option>
                    <option :value="1">
                      {{
                        language === 0
                          ? "第二季"
                          : language === 1
                          ? "Q2"
                          : "第二季"
                      }}
                    </option>
                    <option :value="2">
                      {{
                        language === 0
                          ? "第三季"
                          : language === 1
                          ? "Q3"
                          : "第三季"
                      }}
                    </option>
                    <option :value="3">
                      {{
                        language === 0
                          ? "第四季"
                          : language === 1
                          ? "Q4"
                          : "第四季"
                      }}
                    </option>
                    <option :value="4">
                      {{
                        language === 0
                          ? "第四季個體"
                          : language === 1
                          ? "Q4 independent Auditors"
                          : "第四季个体"
                      }}
                    </option>
                  </select>
                </label>
              </div>
              <div class="btnBox typeB" v-if="quarterVal !== ''">
                <template v-for="(data, id) in lanType" :key="id">
                  <a
                    href="javascript:;"
                    class="btn"
                    :class="{ focus: PDF_lan === data }"
                    @click="PDF_lan = data"
                    v-if="searchPDF(data)"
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
            </form>
            <template v-if="PDF_Path">
              <div class="pdfBox" :class="{ dNone: !PDF_Path }">
                <embed :src="PDF_Path" type="application/pdf" />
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
          </template>
        </section>
      </div>
    </main>
  </div>
</template>

<style scoped lang="scss" src="@/assets/style/investorRelations.scss"></style>
