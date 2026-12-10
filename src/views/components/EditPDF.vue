<script setup>
import { ref, onMounted, computed, watch } from "vue";

const props = defineProps({
  language: {
    type: Number,
  },
  unitData: {
    type: Object,
  },
  isEditPDF: {
    type: Boolean,
  },
});

const language = computed(() => props.language);
const PDF_Path = ref("");
const PDF_lan = ref("");
const fileId = ref(0);
const year = ref(null);
const selectYears = ref([[], []]);

const pickLatestYear = (years = []) => {
  if (!years.length) return null;
  const now = new Date().getFullYear();
  if (years.includes(now)) return now;
  return Math.max(...years);
};

const setDefaultYearAndFile = (lan) => {
  const list =
    lan === 0
      ? props.unitData?.unitAnnexFileList_CN ?? []
      : props.unitData?.unitAnnexFileList_ENG ?? [];

  const years = selectYears.value[lan] ?? [];
  const chosen = pickLatestYear(years); // 可能為 null（沒有年份）
  year.value = chosen;

  if (!list.length) {
    PDF_Path.value = "";
    fileId.value = 0;
    return;
  }

  const arr = filteredAndSorted.value;
  const first = arr[0] ?? list[0];
  PDF_Path.value = first?.filePath ?? "";
  fileId.value = currentList.value.findIndex(i => i?.filePath === PDF_Path.value);

};

const currentList = computed(() =>
(PDF_lan.value === 0
  ? props.unitData?.unitAnnexFileList_CN ?? []
  : props.unitData?.unitAnnexFileList_ENG ?? [])
);

onMounted(async () => { });

const tabEvent = (e) => {
  PDF_lan.value = e;
  // 切換語系時也依該語系的年份清單自動挑最近年
  setDefaultYearAndFile(PDF_lan.value);
};

watch(props, () => {
  selectYears.value = [[], []];

  // 先蒐集年份（繁）
  if (props.unitData?.unitAnnexFileList_CN?.length) {
    const res = props.unitData.unitAnnexFileList_CN.filter((item) => item.year);
    res.forEach((item) => {
      if (!selectYears.value[0].includes(item.year)) {
        selectYears.value[0].push(item.year);
      }
    });
    selectYears.value[0].sort((a, b) => b - a);
  }

  // 再蒐集年份（EN）
  if (props.unitData?.unitAnnexFileList_ENG?.length) {
    const res = props.unitData.unitAnnexFileList_ENG.filter((item) => item.year);
    res.forEach((item) => {
      if (!selectYears.value[1].includes(item.year)) {
        selectYears.value[1].push(item.year);
      }
    });
    selectYears.value[1].sort((a, b) => b - a);
  }

  // 有繁就預設繁，否則用 EN
  if (props.unitData?.unitAnnexFileList_CN?.length > 0) {
    PDF_lan.value = 0;
  } else if (props.unitData?.unitAnnexFileList_ENG?.length > 0) {
    PDF_lan.value = 1;
  }

  // 根據語系設定「預設年份=最近年」與對應檔案
  setDefaultYearAndFile(PDF_lan.value);
});

const yearEvent = () => {
  const arr = filteredAndSorted.value;
  if (!arr.length) {
    PDF_Path.value = "";
    fileId.value = 0;
    return;
  }
  PDF_Path.value = arr[0].filePath;
  fileId.value = currentList.value.findIndex(i => i?.filePath === PDF_Path.value);
};

// 如果 title 為 年/月/日_... 格式
const parseDateFromTitle = (title = "") => {
  const m = /^(\d{4})[\/\-.](\d{1,2})[\/\-.](\d{1,2})/.exec(title.trim());
  if (!m) return null;
  return new Date(Date.UTC(+m[1], +m[2] - 1, +m[3]));
};

const filteredAndSorted = computed(() => {
  const y = year.value;
  // 先依年份過濾（year 為 null 代表「全部」）
  const arr = currentList.value.filter(i => (y == null ? true : i.year === y));
  // 依 title 解析出的日期排序：新→舊；解析不到日期者排在最後並維持相對順序
  return [...arr].sort((a, b) => {
    const da = parseDateFromTitle(a.title);
    const db = parseDateFromTitle(b.title);
    if (da && db) return db - da;       // 新到舊
    if (da && !db) return -1;           // 有日期的在前
    if (!da && db) return 1;
    return 0;                            // 都沒日期 → 保留原順序
  });
});

</script>

<template>
  <template v-if="isEditPDF">
    <form class="center">
      <div class="selectBox" v-if="selectYears[0]?.length || selectYears[1]?.length">
        <span class="title">{{
          language === 0 ? "年份" : language === 1 ? "Year" : "年份"
        }}</span>
        <label>
          <select v-model="year" required @change="yearEvent">
            <option :value="null">
              {{ language === 0 ? "全部" : language === 1 ? "All" : "全部" }}
            </option>
            <template v-for="(item, id) in PDF_lan === 1
              ? selectYears[1]
              : selectYears[0]" :key="id">
              <option :value="item">
                {{ item }}
              </option>
            </template>
          </select>
        </label>
      </div>
      <div class="selectBox">
        <span class="title">{{
          language === 0
            ? "檔案名稱"
            : language === 1
              ? "File Name"
              : "档案名称"
        }}</span>
        <label>
          <select required v-model="PDF_Path" @change="
            fileId = props?.unitData[
              PDF_lan === 0 ? 'unitAnnexFileList_CN' : 'unitAnnexFileList_ENG'
            ]?.findIndex((item) => item.filePath === PDF_Path)
            ">
            <template v-for="(item, id) in filteredAndSorted" :key="id">
              <option :value="item.filePath">
                {{ item.title }}
              </option>
            </template>
          </select>
        </label>
      </div>
      <div class="btnBox typeB">
        <a href="javascript:;" class="btn" :class="{ focus: PDF_lan === 0 }" @click="tabEvent(0)"
          v-if="unitData?.unitAnnexFileList_CN[fileId]?.filePath">
          繁體
        </a>
        <a href="javascript:;" class="btn" :class="{ focus: PDF_lan === 1 }" @click="tabEvent(1)"
          v-if="unitData?.unitAnnexFileList_ENG[fileId]?.filePath">
          EN
        </a>
        <a :href="PDF_Path" target="_blank" class="btn" v-if="PDF_Path">
          {{ language === 0 ? "預覽" : language === 1 ? "Preview" : "预览" }}
        </a>
      </div>
    </form>
    <div class="pdfBox" v-if="PDF_Path">
      <embed :src="PDF_Path" type="application/pdf" />
    </div>
  </template>
</template>
