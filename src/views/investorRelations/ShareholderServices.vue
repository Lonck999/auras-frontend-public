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
const tab = ref(0);
const store = useProgram();
const apiData = ref([]);
const apiDataB = ref([]);
const fileTypeList = ref([
  {
    name: ["開會通知書", "Notice", "开会通知书"],
    value: "meetingNoticeFile_",
  },
  {
    name: ["議事手冊", "Handbook", "议事手册"],
    value: "procedureManualFile_",
  },
  {
    name: ["年度報告", "Annual Report", "年度报告"],
    value: "financialAnnualFile_",
  },
  {
    name: ["主要股東", "Major Shareholders", "主要股东"],
    value: "majorShareholdersFile_",
  },
  {
    name: ["議事錄", "Minutes", "议事录"],
    value: "proceedingsFile_",
  },
  {
    name: ["股東會錄影檔", "AGM Videos", "股东会录影档"],
    value: "shareholderVideoLinks_",
  },
]);
const fileType = ref("");
const PDF_Path = ref("");
const PDF_lan = ref("");
const selectPath = ref("");
const lanType = ref(["tcn", "eng", "scn"]);

onMounted(async () => {
  store.resetParams();
  await Promise.all([store.getShareholder(), store.getDividend()]);
  apiData.value = store.getProgramDataBox;
  apiDataB.value = store.getProgramDataBoxB;
  if (apiData.value?.length > 0) {
    let res = [];
    for (let i in apiData.value) {
      if (
        apiData.value[i].financialAnnualFile_CN?.filePath ||
        apiData.value[i].financialAnnualFile_ENG?.filePath ||
        apiData.value[i].majorShareholdersFile_CN?.filePath ||
        apiData.value[i].majorShareholdersFile_ENG?.filePath ||
        apiData.value[i].meetingNoticeFile_CN?.filePath ||
        apiData.value[i].meetingNoticeFile_ENG?.filePath ||
        apiData.value[i].procedureManualFile_CN?.filePath ||
        apiData.value[i].procedureManualFile_ENG?.filePath ||
        apiData.value[i].proceedingsFile_CN?.filePath ||
        apiData.value[i].proceedingsFile_ENG?.filePath
      ) {
        res = apiData.value[i];
        break;
      }
    }

    const pickNewFile = () => {
      selectPath.value = res;
      if (res.financialAnnualFile_CN?.filePath) {
        fileType.value = "financialAnnualFile_CN";
        PDF_lan.value = "tcn";
        PDF_Path.value = res.financialAnnualFile_CN?.filePath;
      } else if (res.financialAnnualFile_ENG?.filePath) {
        fileType.value = "financialAnnualFile_ENG";
        PDF_lan.value = "eng";
        PDF_Path.value = res.financialAnnualFile_ENG?.filePath;
      } else if (res.majorShareholdersFile_CN?.filePath) {
        fileType.value = "majorShareholdersFile_CN";
        PDF_lan.value = "tcn";
        PDF_Path.value = res.majorShareholdersFile_CN?.filePath;
      } else if (res.majorShareholdersFile_ENG?.filePath) {
        fileType.value = "majorShareholdersFile_ENG";
        PDF_lan.value = "eng";
        PDF_Path.value = res.majorShareholdersFile_ENG?.filePath;
      } else if (res.meetingNoticeFile_CN?.filePath) {
        fileType.value = "meetingNoticeFile_CN";
        PDF_lan.value = "tcn";
        PDF_Path.value = res.meetingNoticeFile_CN?.filePath;
      } else if (res.meetingNoticeFile_ENG?.filePath) {
        fileType.value = "meetingNoticeFile_ENG";
        PDF_lan.value = "eng";
        PDF_Path.value = res.meetingNoticeFile_ENG?.filePath;
      } else if (res.procedureManualFile_CN?.filePath) {
        fileType.value = "procedureManualFile_CN";
        PDF_lan.value = "tcn";
        PDF_Path.value = res.procedureManualFile_CN?.filePath;
      } else if (res.procedureManualFile_ENG?.filePath) {
        fileType.value = "procedureManualFile_ENG";
        PDF_lan.value = "eng";
        PDF_Path.value = res.procedureManualFile_ENG?.filePath;
      } else if (res.proceedingsFile_CN?.filePath) {
        fileType.value = "proceedingsFile_CN";
        PDF_lan.value = "tcn";
        PDF_Path.value = res.proceedingsFile_CN?.filePath;
      } else if (res.proceedingsFile_ENG?.filePath) {
        fileType.value = "proceedingsFile_ENG";
        PDF_lan.value = "eng";
        PDF_Path.value = res.proceedingsFile_ENG?.filePath;
      }
    };

    pickNewFile();
  }
});

const changeEvent = async () => {
  let res;
  if (fileType.value.includes("shareholderVideoLinks_")) {
    res = apiData.value.find(
      (item) => item[fileType.value].length && item[fileType.value][0].link
    );
    PDF_Path.value = res[fileType.value][0].link;
  } else {
    res = apiData.value.find((item) => item[fileType.value]);
    PDF_Path.value = res[fileType.value].filePath;
  }

  selectPath.value = res;
};

const pathEvent = (data) => {
  PDF_lan.value = data;

  const res =
    selectPath.value[
      data === "tcn"
        ? pathFormat(fileType.value, "CN")
        : pathFormat(fileType.value, "ENG")
    ];

  if (fileType.value.includes("shareholderVideoLinks_")) {
    PDF_Path.value = res[0].link;
  } else {
    PDF_Path.value = res.filePath;
  }

  fileType.value = `${fileType.value.split("_")[0]}_${
    data === "tcn" ? "CN" : "ENG"
  }`;
};

const selectPathChange = () => {
  if (fileType.value.includes("shareholderVideoLinks_")) {
    PDF_Path.value = selectPath.value[fileType.value][0].link;
  } else {
    PDF_Path.value = selectPath.value[fileType.value].filePath;
  }
};

const pathFormat = (str, str2) => `${str.split("_")[0]}_${str2}`;

const tabEvent = (tabId) => {
  tab.value = tabId;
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
          <div class="sectionNavBox">
            <ul class="sectionNav">
              <li>
                <a
                  href="javascript:;"
                  :class="{ focus: tab === 0 }"
                  @click="tabEvent(0)"
                  >{{
                    language === 0
                      ? "股東專區"
                      : language === 1
                      ? "Shareholder Services"
                      : "股东专区"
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
                      ? "股利分派"
                      : language === 1
                      ? "Dividend"
                      : "股利分派"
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
                          ? "股利分派"
                          : language === 1
                          ? "Dividend"
                          : "股利分派"
                      }}
                    </option>
                    <option :value="1">
                      {{
                        language === 0
                          ? "股東專區"
                          : language === 1
                          ? "Shareholder Services"
                          : "股东专区"
                      }}
                    </option>
                  </select>
                </label>
              </div>
            </form>
          </div>

          <template v-if="tab === 1">
            <figure class="table">
              <table>
                <thead>
                  <tr>
                    <th rowspan="2" class="keep">
                      {{
                        language === 0
                          ? "年度"
                          : language === 1
                          ? "Year"
                          : "年度"
                      }}
                    </th>
                    <th colspan="2" class="keep">
                      {{
                        language === 0
                          ? "現金股利"
                          : language === 1
                          ? "CASH DIVIDEND"
                          : "现金股利"
                      }}
                    </th>
                    <th rowspan="2" class="keep">
                      {{
                        language === 0
                          ? "股東會日期"
                          : language === 1
                          ? "SHAREHOLDERS'MEETING DATE"
                          : "股东会日期"
                      }}
                    </th>
                  </tr>
                  <tr>
                    <th
                      class="keep nowrap"
                      :class="language === 0 ? 'CN' : 'ENG'"
                    >
                      {{
                        language === 0
                          ? "股利 (元/股)"
                          : language === 1
                          ? "DIVIDEND (NT$/SHARE)"
                          : "股利 (元/股)"
                      }}
                    </th>
                    <th class="keep">
                      {{
                        language === 0
                          ? "除息交易日"
                          : language === 1
                          ? "EX-INTEREST TRADING DAY"
                          : "除息交易日"
                      }}
                    </th>
                  </tr>
                </thead>
                <tbody>
                  <template v-for="(data, id) in apiDataB" :key="id">
                    <tr>
                      <td class="tc">{{ data.year }}</td>
                      <td class="tc">{{ data.cashDividend }}</td>
                      <td class="tc">
                        {{
                          data.exDividendDate
                            ? new Date(data.exDividendDate).toLocaleDateString()
                            : "TBA"
                        }}
                      </td>
                      <td class="tc">
                        {{
                          data.shareholderMeetingDate
                            ? new Date(
                                data.shareholderMeetingDate
                              ).toLocaleDateString()
                            : ""
                        }}
                      </td>
                    </tr>
                  </template>
                </tbody>
              </table>
            </figure>
          </template>
          <template v-if="tab === 0">
            <form class="center">
              <div class="selectBox">
                <span class="title">{{
                  language === 0
                    ? "檔案類型"
                    : language === 1
                    ? "File Type"
                    : "档案类型"
                }}</span>
                <label>
                  <select required v-model="fileType" @change="changeEvent">
                    <template v-for="(item, id) in fileTypeList" :key="id">
                      <option
                        :value="`${item.value}${
                          PDF_lan === 'tcn' ? 'CN' : 'ENG'
                        }`"
                      >
                        {{ item.name[language] }}
                      </option>
                    </template>
                  </select>
                </label>
              </div>
              <div class="selectBox" v-if="fileType !== ''">
                <span class="title">{{
                  language === 0
                    ? "檔案名稱"
                    : language === 1
                    ? "File Name"
                    : "档案名称"
                }}</span>
                <label>
                  <select
                    required
                    v-model="selectPath"
                    @change="selectPathChange"
                  >
                    <template v-for="(item, id) in apiData" :key="id">
                      <template
                        v-if="fileType.includes('shareholderVideoLinks_')"
                      >
                        <option
                          v-if="
                            item[fileType].length && item[fileType][0].linkName
                          "
                          :value="item"
                        >
                          {{ item[fileType][0].linkName }}
                        </option>
                      </template>
                      <template v-else>
                        <option v-if="item[fileType]?.fileName" :value="item">
                          {{ item[fileType]?.fileName }}
                        </option>
                      </template>
                    </template>
                  </select>
                </label>
              </div>
              <div class="btnBox typeB" v-if="selectPath !== ''">
                <template v-for="(data, id) in lanType" :key="id">
                  <a
                    href="javascript:;"
                    class="btn"
                    :class="{ focus: PDF_lan === data }"
                    @click="pathEvent(data)"
                    v-if="
                      (fileType.includes('shareholderVideoLinks_')
                        ? selectPath[
                            data === 'tcn'
                              ? pathFormat(fileType, 'CN')
                              : pathFormat(fileType, 'ENG')
                          ].length &&
                          selectPath[
                            data === 'tcn'
                              ? pathFormat(fileType, 'CN')
                              : pathFormat(fileType, 'ENG')
                          ][0].linkName
                        : selectPath[
                            data === 'tcn'
                              ? pathFormat(fileType, 'CN')
                              : pathFormat(fileType, 'ENG')
                          ]) && data !== 'scn'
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
            </form>

            <template v-if="PDF_Path">
              <template v-if="fileType.includes('shareholderVideoLinks_')">
                <div class="pdfBox" :class="{ dNone: !PDF_Path }">
                  <iframe :src="PDF_Path"></iframe>
                </div>
              </template>
              <template v-else>
                <div class="pdfBox" :class="{ dNone: !PDF_Path }">
                  <embed :src="PDF_Path" type="application/pdf" />
                </div>
              </template>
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
