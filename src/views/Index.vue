<script setup>
import { Carousel, Slide, Pagination, Navigation } from "vue3-carousel";
import { ref, onMounted, watch, computed } from "vue";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/all";
import { useCommon } from "@/store/common";
import { useProgram } from "@/store/program";

const props = defineProps({
  language: {
    type: Number,
  },
});

const bannerData = ref([]);
const apiData = ref([]);
const store = useCommon();
const storeProgram = useProgram();
const isPhone = window.innerWidth < 1024;
const lanType = ref(["tcn", "eng", "scn"]);
const language = computed(() => props.language);
const fileUrl = ref("https://api.example.com/CMSFS/assets/");

onMounted(async () => {
  storeProgram.resetParams();
  animationSet();
  store.bannerDataBox = {};
  if (localStorage.getItem("fileUrl")) {
    fileUrl.value = localStorage.getItem("fileUrl");
  }

  await Promise.all([
    store.getKeyVisual("CN"),
    store.getKeyVisual("ENG"),
    storeProgram.getAnnouncementList(),
  ]);

  bannerData.value = store.bannerDataBox[language.value === 1 ? "ENG" : "CN"];
  apiData.value = storeProgram.getProgramDataBox;

  bannerData.value = store.bannerDataBox[
    language.value === 1 ? "ENG" : "CN"
  ].filter((item) =>
    window.innerWidth > 1023
      ? item.file_PC?.filePath
      : item.file_Mobile?.filePath
  );

  bannerData.value.forEach((item) => (item.fileType = judgeFileType(item)));
});

const animationSet = () => {
  gsap.registerPlugin(ScrollTrigger);

  const solution = gsap.timeline({
    scrollTrigger: {
      trigger: ".solutionArea",
      start: "top 50%",
    },
  });

  solution.from(".solutionLinkBox", 1, {
    y: 150,
    opacity: 0,
  });

  const applications = gsap.timeline({
    scrollTrigger: {
      trigger: ".applicationsArea",
      start: "top 50%",
    },
  });

  applications.from(".applicationInfoHook", 1, {
    opacity: 0,
  });

  const about = gsap.timeline({
    scrollTrigger: {
      trigger: ".aboutArea",
      start: "top 50%",
    },
  });

  about.from(".aboutHook01", 1.5, {
    rotateY: 180,
    opacity: 0,
  });

  about.from(
    ".aboutHook02",
    1.5,
    {
      rotateY: 180,
      opacity: 0,
    },
    0.2
  );

  about.from(
    ".aboutHook03",
    1.5,
    {
      rotateY: 180,
      opacity: 0,
    },
    0.4
  );

  about.from(
    ".aboutHook04",
    1.5,
    {
      rotateY: 180,
      opacity: 0,
    },
    0.6
  );

  const information = gsap.timeline({
    scrollTrigger: {
      trigger: ".informationArea",
      start: "top 50%",
    },
  });

  information.from(".information", 1, {
    y: 50,
    opacity: 0,
  });

  const news = gsap.timeline({
    scrollTrigger: {
      trigger: ".newsArea",
      start: "top 50%",
    },
  });

  news.from(".newsHook", 1, {
    xPercent: -100,
    opacity: 0,
  });
};

const judgeFileType = (item) => {
  if (isPhone) {
    return item?.file_Mobile?.filePath;
  } else {
    return item?.file_PC?.filePath;
  }
};

watch(language, async () => {
  if (bannerData.value?.length > 0) {
    bannerData.value = store.bannerDataBox[language.value === 1 ? "ENG" : "CN"];
    apiData.value = storeProgram.getProgramDataBox;

    bannerData.value = store.bannerDataBox[
      language.value === 1 ? "ENG" : "CN"
    ].filter((item) =>
      window.innerWidth > 1023
        ? item.file_PC?.filePath
        : item.file_Mobile?.filePath
    );
    bannerData.value.forEach((item) => (item.fileType = judgeFileType(item)));
  }
});
</script>

<template>
  <main>
    <div class="bannerArea">
      <carousel
        :items-to-show="1"
        :transition="500"
        :autoplay="5500"
        :wrapAround="true"
      >
        <slide v-for="(item, id) in bannerData" :key="id">
          <a
            :href="item?.linkPath"
            :target="item?.linkMode ? '_blank' : '_parent'"
            v-if="item?.linkPath"
          >
            <template v-if="item.fileType?.split('.')?.at(-1) === 'mp4'">
              <video autoplay loop muted poster preload playsinline>
                <source :src="item.fileType" type="video/mp4" />
              </video>
            </template>
            <template v-else>
              <img :src="item.fileType" alt="" />
            </template>
          </a>
          <template v-else>
            <template v-if="item.fileType?.split('.')?.at(-1) === 'mp4'">
              <video autoplay loop muted poster preload playsinline>
                <source :src="item.fileType" type="video/mp4" />
              </video>
            </template>
            <template v-else>
              <img :src="item.fileType" alt="" />
            </template>
          </template>
        </slide>
        <template #addons="{ slidesCount }">
          <Navigation v-if="slidesCount > 1" />
          <pagination v-if="bannerData?.length > 1" />
        </template>
      </carousel>
    </div>
    <div
      class="solutionArea"
      :style="{ backgroundImage: `url(${fileUrl}solution_00.webp)` }"
    >
      <div class="boxContent">
        <p class="mainTitle">
          {{
            language === 0
              ? "解決方案"
              : language === 1
              ? "Solution"
              : "解决方案"
          }}
          <span v-if="language !== 1">Solution</span>
        </p>
        <div class="solutionLinkBox">
          <router-link
            :to="{
              name: 'Product',
              params: { unitId: 21, focusId: 0 },
            }"
            class="solutionLink"
            :data-content="
              language === 0
                ? '散熱模組'
                : language === 1
                ? 'Cooling Module '
                : '散热模组'
            "
          >
            <video autoplay loop muted poster preload playsinline>
              <source :src="`${fileUrl}solution_01.mp4`" type="video/mp4" />
            </video>
          </router-link>
          <router-link
            :to="{
              name: 'Product',
              params: { unitId: 21, focusId: 2 },
            }"
            class="solutionLink"
            :data-content="
              language === 0
                ? '熱管/熱板'
                : language === 1
                ? 'Heat Pipe/VC'
                : '热管/热板'
            "
          >
            <video autoplay loop muted poster preload playsinline>
              <source
                :src="`${fileUrl}solution_02.mp4`"
                type="video/mp4"
              /></video
          ></router-link>
        </div>
      </div>
    </div>

    <div
      class="groupBg"
      :style="{ backgroundImage: `url(${fileUrl}applications_00.webp)` }"
    >
      <div class="applicationsArea">
        <div class="boxContent">
          <p class="mainTitle">
            {{
              language === 0
                ? "產品應用資訊"
                : language === 1
                ? "Applications"
                : "产品应用资讯"
            }}
            <span v-if="language !== 1">Applications</span>
          </p>
          <p class="content">
            {{
              language === 0
                ? "始終堅持不可妥協的品質與創新，有效地拓展世界各地的市場，而互利且永續的經銷模式，是我們持續成長的動力。"
                : language === 1
                ? "Consistent and uncompromised quality and innovation, effective expansion of worldwide market share, and mutual beneficial and sustainable business model are the power behind our continuing growth. "
                : "始终坚持不可妥协的品质与创新，有效地拓展世界各地的市场，而互利且永续的经销模式，是我们持续成长的动力。"
            }}
          </p>
          <div class="applicationBox">
            <router-link
              :to="{ name: 'Product', params: { unitId: 16 } }"
              class="application"
            >
              <div
                class="applicationInfo"
                :style="{
                  backgroundImage: `url(${fileUrl}applications_05.webp)`,
                }"
              >
                <p class="title">
                  {{
                    language === 0
                      ? "桌上型電腦"
                      : language === 1
                      ? "PC / VGA"
                      : "台式电脑"
                  }}
                </p>
                <p class="engTitle" v-if="language !== 1">PC / VGA</p>
              </div>
              <img
                :src="`${fileUrl}applications_01.webp`"
                alt=""
                class="applicationInfoHook"
              />
            </router-link>
            <router-link
              :to="{ name: 'Product', params: { unitId: 19 } }"
              class="application"
            >
              <div
                class="applicationInfo"
                :style="{
                  backgroundImage: `url(${fileUrl}applications_05.webp)`,
                }"
              >
                <p class="title">
                  {{
                    language === 0
                      ? "手機/平板/移動"
                      : language === 1
                      ? "Mobile"
                      : "手机/平板/移动"
                  }}
                </p>
                <p class="engTitle" v-if="language !== 1">Mobile</p>
              </div>
              <img
                :src="`${fileUrl}applications_02.webp`"
                alt=""
                class="applicationInfoHook"
              />
            </router-link>
            <router-link
              :to="{ name: 'Product', params: { unitId: 15 } }"
              class="application"
            >
              <div
                class="applicationInfo"
                :style="{
                  backgroundImage: `url(${fileUrl}applications_05.webp)`,
                }"
              >
                <p class="title">
                  {{
                    language === 0
                      ? "筆記型電腦"
                      : language === 1
                      ? "NB"
                      : "笔记本电脑"
                  }}
                </p>
                <p class="engTitle" v-if="language !== 1">NB</p>
              </div>
              <img
                :src="`${fileUrl}applications_03.webp`"
                alt=""
                class="applicationInfoHook"
              />
            </router-link>
            <router-link
              :to="{
                name: 'Product',
                params: { unitId: 2, productName: 'TT01' },
              }"
              class="application"
            >
              <div
                class="applicationInfo"
                :style="{
                  backgroundImage: `url(${fileUrl}applications_05.webp)`,
                }"
              >
                <p class="title">
                  {{
                    language === 0
                      ? "伺服器"
                      : language === 1
                      ? "IPC / Server"
                      : "服务器"
                  }}
                </p>
                <p class="engTitle" v-if="language !== 1">IPC / Server</p>
              </div>
              <img
                :src="`${fileUrl}applications_04.webp`"
                alt=""
                class="applicationInfoHook"
              />
            </router-link>
          </div>
        </div>
      </div>
      <div class="aboutArea">
        <p class="mainTitle">
          {{
            language === 0 ? "關於雙鴻" : language === 1 ? "About" : "关于双鸿"
          }}
          <span v-if="language !== 1">About</span>
        </p>
        <div class="aboutBox">
          <router-link
            :to="{
              name: 'EditUse',
              params: { unitName: 'Overview', unitId: 9 },
            }"
            class="about"
          >
            <span class="imgBox aboutHook01">
              <img :src="`${fileUrl}about_01.png`" alt="" />
            </span>
            <span class="infoBox">
              <p class="title">
                {{
                  language === 0
                    ? "關於雙鴻"
                    : language === 1
                    ? "About"
                    : "关于双鸿"
                }}
              </p>
              <p class="engTitle" v-if="language !== 1">About</p>
            </span>
          </router-link>
          <router-link
            :to="{
              name: 'EditUse',
              params: { unitName: 'FactoryIntroduction', unitId: 11 },
            }"
            class="about"
          >
            <span class="imgBox aboutHook02">
              <img :src="`${fileUrl}about_02.png`" alt="" />
            </span>
            <span class="infoBox">
              <p class="title">
                {{
                  language === 0
                    ? "廠區介紹"
                    : language === 1
                    ? "Factory"
                    : "工厂介绍"
                }}
              </p>
              <p class="engTitle" v-if="language !== 1">Factory</p>
            </span>
          </router-link>
          <router-link
            :to="{
              name: 'EditUse',
              params: { unitName: 'Contact', unitId: 47 },
            }"
            class="about"
          >
            <span class="imgBox aboutHook03">
              <img :src="`${fileUrl}about_03.png`" alt="" />
            </span>
            <span class="infoBox">
              <p class="title">
                {{
                  language === 0
                    ? "聯絡資訊"
                    : language === 1
                    ? "Contact"
                    : "联络资讯"
                }}
              </p>
              <p class="engTitle" v-if="language !== 1">Contact</p>
            </span>
          </router-link>
          <router-link
            :to="{
              name: 'EditUse',
              params: { unitName: 'JobOpenings', unitId: 13 },
            }"
            class="about"
          >
            <span class="imgBox aboutHook04">
              <img :src="`${fileUrl}about_04.png`" alt="" />
            </span>
            <span class="infoBox">
              <p class="title">
                {{
                  language === 0
                    ? "工作職缺"
                    : language === 1
                    ? "Job"
                    : "工作职缺"
                }}
              </p>
              <p class="engTitle" v-if="language !== 1">Job</p>
            </span>
          </router-link>
        </div>
      </div>
      <div class="informationArea">
        <div class="boxContent">
          <p class="mainTitle column" :class="{ noneLine: language === 1 }">
            {{
              language === 0
                ? "資訊專區"
                : language === 1
                ? "Information"
                : "资讯专区"
            }}
            <span v-if="language !== 1">Information</span>
          </p>
          <div class="informationMain">
            <div class="informationBox">
              <router-link
                :to="{ name: 'InformationCenterModel', params: { unitId: 60 } }"
                class="information"
              >
                <span class="two">
                  <img :src="`${fileUrl}information_01.webp`" alt="" />
                  <img :src="`${fileUrl}information_01_r.webp`" alt="" />
                </span>
                <b>{{
                  language === 0
                    ? "永續報告書"
                    : language === 1
                    ? "ESG Report"
                    : "永续报告书"
                }}</b>
              </router-link>
              <router-link
                :to="{ name: 'FinancialReportModel', params: { unitId: 44 } }"
                class="information"
              >
                <span
                  ><img :src="`${fileUrl}information_02.webp`" alt=""
                /></span>
                <b>{{
                  language === 0
                    ? "財務資訊"
                    : language === 1
                    ? "Financial Information"
                    : "财务资讯"
                }}</b>
              </router-link>
              <router-link
                :to="{
                  name: 'StakeholderArea',
                  params: { unitId: 59 },
                }"
                class="information"
              >
                <span
                  ><img :src="`${fileUrl}information_03.webp`" alt=""
                /></span>
                <b>{{
                  language === 0
                    ? "利害關係人專區"
                    : language === 1
                    ? "Stakeholders"
                    : "利害关系人专区"
                }}</b>
              </router-link>
            </div>
            <div class="imgBox">
              <img :src="`${fileUrl}information_00.webp`" alt="" />
            </div>
          </div>
        </div>
      </div>
    </div>

    <div
      class="newsArea"
      :style="{
        backgroundColor: `#f2f2f2`,
        backgroundImage: `url(${fileUrl}news_00.webp)`,
      }"
    >
      <div class="boxContent newsHook">
        <p class="mainTitle">
          {{
            language === 0 ? "最新消息" : language === 1 ? "News" : "最新消息"
          }}
          <span v-if="language !== 1">News</span>
        </p>
        <div class="newsBox">
          <ul>
            <template v-for="(item, id) in apiData" :key="id">
              <li>
                <p class="date">{{ item?.announcementStartDate }}</p>
                <p class="type" v-if="item[lanType[language]]?.tag">
                  {{ item[lanType[language]]?.tag }}
                </p>
                <router-link
                  :to="{
                    name: 'NewsContent',
                    params: {
                      unitId: 14,
                      announcementId: item?.announcementId,
                    },
                  }"
                  class="title"
                  :data-type="item[lanType[language]]?.tag"
                  :class="{ hasType: item[lanType[language]]?.tag }"
                >
                  <p>
                    {{ item[lanType[language]]?.title }}
                  </p>
                </router-link>
              </li>
            </template>
          </ul>
          <div class="btnBox">
            <router-link
              :to="{ name: 'AnnouncementModule', params: { unitId: 14 } }"
              class="btn"
              >Read More</router-link
            >
          </div>
        </div>
      </div>
    </div>
  </main>
</template>

<style scoped lang="scss" src="@/assets/style/index.scss"></style>
<style lang="scss" src="@/assets/style/system/_carousel.scss"></style>
