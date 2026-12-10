<script setup>
import { ref, computed } from "vue";
import PageHeader from "@/views/components/PageHeader.vue";
import PageNav from "@/views/components/PageNav.vue";
import UseSvg from "@/views/components/UseSvg.vue";

const props = defineProps({
  language: {
    type: Number,
  },
});

const tab = ref(0);
const language = computed(() => props.language);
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
                ? "議合方式與聯絡資訊"
                : language === 1
                ? "Preferred Method of Contact and Contact Information"
                : "议合方式与联系信息"
            }}
          </p>
          <p class="c_blue mb48 fw500">
            {{
              language === 0
                ? "2024與利害關係人溝通情形"
                : language === 1
                ? "Communication with Stakeholders in 2024"
                : "2024与利害关系人沟通情况"
            }}
          </p>
          <p class="mb48">
            {{
              language === 0
                ? `CSR
            委員會依循「P-D-C-A」(規劃-執行-查核-行動)管理模式運作，鑑別利害關係人及蒐集檢視利害關係人所關切議題。為確保各項重大性議題之落實及目標達成情形，CSR
            委員會定期每季辦理經濟、社會及環境面向重大議題討論、各單位目標達成情形G4-42
            及未來方向擬定，並彙整相關成果資料、與利害關係人議合結果及CSR
            討論建議事項給主任委員審核，並每年呈送董事會報告及確認，預計自2022年度將各利害關係人溝通情況向董事會報告。最近年度各類別利害關係人溝通情形與報告內容如下：`
                : language === 1
                ? `CSR Committee operates following the "P-D-C-A" (Plan-Do-Check-Act) management cycle, identifying stakeholders and collecting their concerns. To ensure the implementation of key issues and achieve objectives, the CSR Committee conducts quarterly discussions on economic, social, and environmental issues, assesses progress towards goals (G4-42), and plans future directions. It consolidates relevant data and stakeholder engagement outcomes, along with CSR discussion recommendations for review by the chairman. Annually, these are reported to the board of directors for confirmation. Starting from the fiscal year 2022, communication with stakeholders will be reported to the board. Below is a summary of stakeholder communication and reporting for the past year across various categories.`
                : `CSR
                委员会依循「P-D-C-A」（规划-执行-查核-行动）管理模式运作，鉴别利害关系人及收集检视利害关系人所关切议题。为确保各项重大性议题之落实及目标达成情况，CSR
                委员会定期每季办理经济、社会及环境面向重大议题讨论、各单位目标达成情况G4-42
                及未来方向拟定，并汇整相关成果资料、与利害关系人议合结果及CSR
                讨论建议事项给主任委员审核，并每年呈送董事会报告及确认，预计自2022年度将各利害关系人沟通情况向董事会报告。最近年度各类别利害关系人沟通情况与报告内容如下：`
            }}
          </p>
          <ul class="expandList mb24 rwd767None">
            <li :class="{ focus: tab === 0 }" @click="tab = 0">
              <a href="javascript:;">
                <div class="imgBox">
                  <UseSvg name="stakeholderAreaIcon_n_01" />
                </div>
                <p>
                  {{
                    language === 0
                      ? "外部人員"
                      : language === 1
                      ? "External"
                      : "外部人员"
                  }} <br />
                  {{
                    language === 0
                      ? "(政府、媒體、NGO)"
                      : language === 1
                      ? "(Government/ Media/ NGO)"
                      : "(政府、媒体、NGO)"
                  }}
                </p>
                <UseSvg name="lightBlueArrow" />
              </a>
            </li>
            <li :class="{ focus: tab === 1 }" @click="tab = 1">
              <a href="javascript:;">
                <div class="imgBox">
                  <UseSvg name="stakeholderAreaIcon_n_02" />
                </div>
                <p>
                  {{
                    language === 0
                      ? "員工"
                      : language === 1
                      ? "Employees"
                      : "员工"
                  }}
                </p>
                <UseSvg name="lightBlueArrow" />
              </a>
            </li>
            <li :class="{ focus: tab === 2 }" @click="tab = 2">
              <a href="javascript:;">
                <div class="imgBox">
                  <UseSvg name="stakeholderAreaIcon_n_03" />
                </div>
                <p>
                  {{
                    language === 0
                      ? "股東"
                      : language === 1
                      ? "Investors"
                      : "股东"
                  }}
                </p>
                <UseSvg name="lightBlueArrow" />
              </a>
            </li>
            <li :class="{ focus: tab === 3 }" @click="tab = 3">
              <a href="javascript:;">
                <div class="imgBox">
                  <UseSvg name="stakeholderAreaIcon_n_04" />
                </div>
                <p>
                  {{
                    language === 0 ? "客戶" : language === 1 ? "Customers" : "客户"
                  }}
                </p>
                <UseSvg name="lightBlueArrow" />
              </a>
            </li>
            <li :class="{ focus: tab === 4 }" @click="tab = 4">
              <a href="javascript:;">
                <div class="imgBox">
                  <UseSvg name="stakeholderAreaIcon_n_05" />
                </div>
                <p>
                  {{
                    language === 0
                      ? "供應商"
                      : language === 1
                      ? "Suppliers"
                      : "供应商"
                  }}
                </p>
                <UseSvg name="lightBlueArrow" />
              </a>
            </li>
            <li :class="{ focus: tab === 5 }" @click="tab = 5">
              <a href="javascript:;">
                <div class="imgBox">
                  <UseSvg name="stakeholderAreaIcon_06" />
                </div>
                <p>
                  {{
                    language === 0
                      ? "社會團體"
                      : language === 1
                      ? "Community"
                      : "社会团体"
                  }}<br />
                  {{
                    language === 0
                      ? "與社區居民"
                      : language === 1
                      ? ""
                      : "与社区居民"
                  }}
                </p>
                <UseSvg name="lightBlueArrow" />
              </a>
            </li>
          </ul>
          <ul class="expandInfo rwd767None" v-if="tab === 0">
            <li>
              <p class="expandTitle">
                {{
                  language === 0
                    ? "關注議題"
                    : language === 1
                    ? "Topics of Concern"
                    : "关注议题"
                }}
              </p>
              <div class="expandContent">
                <ul>
                  <li>
                    1.{{
                      language === 0
                        ? "公司治理、法規遵循與誠信經營"
                        : language === 1
                        ? "Corporate governance, compliance with laws and regulations, and ethical corporate management"
                        : "公司治理、法规遵循与诚信经营"
                    }}
                  </li>
                  <li>
                    2.{{
                      language === 0
                        ? "資訊安全"
                        : language === 1
                        ? "Information security"
                        : "资讯安全"
                    }}
                  </li>
                  <li>
                    3.{{
                      language === 0
                        ? "溫室氣體盤查"
                        : language === 1
                        ? "GHG management"
                        : "温室气体盘查"
                    }}
                  </li>
                  <li>
                    4.{{
                      language === 0
                        ? "多元、包容與平等"
                        : language === 1
                        ? "Diversity, inclusion and equality"
                        : "多元、包容与平等"
                    }}
                  </li>
                </ul>
              </div>
            </li>
            <li>
              <p class="expandTitle">
                {{
                  language === 0
                    ? "溝通管道、溝通頻率"
                    : language === 1
                    ? "Communication Channel"
                    : "沟通管道、沟通频率"
                }}
              </p>
              <div class="expandContent">
                <ul>
                  <li>
                    1.{{
                      language === 0
                        ? "不定期參與主管機關之政策討論會、座談會。"
                        : language === 1
                        ? "Irregularly participate in forums/ seminars hold by the local Government."
                        : "不定期参与主管机关的政策讨论会、座谈会。"
                    }}
                  </li>
                  <li>
                    2.{{
                      language === 0
                        ? "配合主管機關監理與查核。"
                        : language === 1
                        ? "Cooperate with the local Government in supervision and inspection."
                        : "配合主管机关监理与核查。"
                    }}
                  </li>
                  <li>
                    3.{{
                      language === 0
                        ? "設立聯絡窗口，與主管機關維持良好互動。"
                        : language === 1
                        ? "Set up a contact window to maintain good interaction with Government and Media Relational."
                        : "设立联络窗口，与主管机关保持良好互动。"
                    }}
                    <br />
                    {{
                      language === 0
                        ? "設置媒體窗口，回覆媒體提問。"
                        : language === 1
                        ? ""
                        : "设置媒体窗口，回覆媒体提问。"
                    }}
                  </li>
                  <li>
                    4.{{
                      language === 0
                        ? "不定期面訪聚會/ 電話溝通。"
                        : language === 1
                        ? "Irregularly Media conference meetings."
                        : "不定期面访聚会/ 电话沟通。"
                    }}
                  </li>
                </ul>
              </div>
            </li>
            <li>
              <p class="expandTitle">
                {{
                  language === 0
                    ? "2024年溝通實績"
                    : language === 1
                    ? "2024 Key Achievements"
                    : "2024年沟通实绩"
                }}
              </p>
              <div class="expandContent">
                <ul>
                  <li>
                    1.{{
                      language === 0
                        ? "依循通知參加主管機關宣導會。"
                        : language === 1
                        ? "Follow the notice and attend the publicity meeting of the competent authority."
                        : "依循通知参加主管机关宣导会。"
                    }}
                  </li>
                  <li>
                    2.{{
                      language === 0
                        ? "每季回覆主管機關財務資訊說明。"
                        : language === 1
                        ? "Quarterly reply to the financial information statement from the competent authority."
                        : "每季回覆主管机关财务资讯说明。"
                    }}
                  </li>
                  <li>
                    3.{{
                      language === 0
                        ? "股務聯絡窗口 邱小姐 #203"
                        : language === 1
                        ? "Stock affairs Contact Ms. Chiu #203"
                        : "股务联络窗口 邱小姐 #203"
                    }}
                  </li>
                  <li>
                    4.{{
                      language === 0
                        ? "媒體聯絡窗口 陳小姐 #204"
                        : language === 1
                        ? "Media Contact Ms. Chen #204"
                        : "媒体联络窗口 陈小姐 #204"
                    }}
                  </li>
                </ul>
              </div>
            </li>
          </ul>
          <ul class="expandInfo rwd767None" v-if="tab === 1">
            <li>
              <p class="expandTitle">
                {{
                  language === 0
                    ? "關注議題"
                    : language === 1
                    ? "Topics of Concern"
                    : "关注议题"
                }}
              </p>
              <div class="expandContent">
                <ul>
                  <li>
                    1.{{
                      language === 0
                        ? "職業健康與安全"
                        : language === 1
                        ? "Occupational health and safety"
                        : "职业健康与安全"
                    }}
                  </li>
                  <li>
                    2.{{
                      language === 0
                        ? "人才吸引、培育及留任"
                        : language === 1
                        ? "Talent attraction, cultivation and retention"
                        : "人才吸引、培育及留任"
                    }}
                  </li>
                  <li>
                    3.{{
                      language === 0
                        ? "勞資關係與薪資福利"
                        : language === 1
                        ? "Employee relations, salary and benefits"
                        : "劳资关系与薪资福利"
                    }}
                  </li>
                  <li>
                    4.{{
                      language === 0
                        ? "營運與財務績效"
                        : language === 1
                        ? "Operational and financial performance "
                        : "营运与财务绩效"
                    }}
                  </li>
                </ul>
              </div>
            </li>
            <li>
              <p class="expandTitle">
                {{
                  language === 0
                    ? "溝通管道、溝通頻率"
                    : language === 1
                    ? "Communication Channel"
                    : "沟通管道、沟通频率"
                }}
              </p>
              <div class="expandContent">
                <ul>
                  <li>
                    1.{{
                      language === 0
                        ? "員工信箱/ 意見箱"
                        : language === 1
                        ? "Internal mailbox"
                        : "员工信箱/ 意见箱"
                    }}
                  </li>
                  <li>
                    2.{{
                      language === 0
                        ? "勞資會議"
                        : language === 1
                        ? "Labor-management meetings"
                        : "劳资会议"
                    }}
                  </li>
                  <li>
                    3.{{
                      language === 0
                        ? "user@example.com 楊先生 #260"
                        : language === 1
                        ? "user@example.com Mr. Yang #260"
                        : "user@example.com 杨先生 #260"
                    }}
                  </li>
                </ul>
              </div>
            </li>
            <li>
              <p class="expandTitle">
                {{
                  language === 0
                    ? "2024年溝通實績"
                    : language === 1
                    ? "2024 Key Achievements"
                    : "2024年沟通实绩"
                }}
              </p>
              <div class="expandContent">
                <ul>
                  <li>
                    1.{{
                      language === 0
                        ? "每季舉行一次勞資會議，截至10月底已召開3次"
                        : language === 1
                        ? "As of the end of Oct, has already hold 3 times Labor–management relations conferences."
                        : "每季举行一次劳资会议，截至10月底已召开3次"
                    }}
                  </li>
                  <li>
                    2.{{
                      language === 0
                        ? "每季舉行一次職工福利委員會，截至10月底已召開3次"
                        : language === 1
                        ? "As of the end of Oct, has already hold 3 times Welfare Committee Meetings."
                        : "每季举行一次职工福利委员会，截至10月底已召开3次"
                    }}
                  </li>
                </ul>
              </div>
            </li>
          </ul>
          <ul class="expandInfo rwd767None" v-if="tab === 2">
            <li>
              <p class="expandTitle">
                {{
                  language === 0
                    ? "關注議題"
                    : language === 1
                    ? "Topics of Concern"
                    : "关注议题"
                }}
              </p>
              <div class="expandContent">
                <ul>
                  <li>
                    1.{{
                      language === 0
                        ? "營運與財務績效"
                        : language === 1
                        ? "Operational and financial performance"
                        : "营运与财务绩效"
                    }}
                  </li>
                  <li>
                    2.{{
                      language === 0
                        ? "技術創新與市場布局"
                        : language === 1
                        ? "Technological innovation and market deployment"
                        : "技术创新与市场布局"
                    }}
                  </li>
                  <li>
                    3.{{
                      language === 0
                        ? "公司治理、法規遵循與誠信經營"
                        : language === 1
                        ? "Corporate governance, compliance with laws and regulations, and ethical corporate management"
                        : "公司治理、法规遵循与诚信经营"
                    }}
                  </li>
                  <li>
                    4.{{
                      language === 0
                        ? "風險與危機管理"
                        : language === 1
                        ? "Risk and crisis management"
                        : "风险与危机管理"
                    }}
                  </li>
                </ul>
              </div>
            </li>
            <li>
              <p class="expandTitle">
                {{
                  language === 0
                    ? "溝通管道、溝通頻率"
                    : language === 1
                    ? "Communication Channel"
                    : "沟通管道、沟通频率"
                }}
              </p>
              <div class="expandContent">
                <ul>
                  <li>
                    1.{{
                      language === 0
                        ? "每年召開一次股東會，並出版年報"
                        : language === 1
                        ? "Hold Annual Shareholders’ Meeting and release Annual Report"
                        : "每年召开一次股东会，并出版年报"
                    }}
                  </li>
                  <li>
                    2.{{
                      language === 0
                        ? "重大訊息：公開資訊觀測站，即時揭露/公告"
                        : language === 1
                        ? "Disclose Material Information on Market Observation Post System"
                        : "重大讯息：公开资讯观测站，即时揭露/公告"
                    }}
                  </li>
                  <li>
                    3.{{
                      language === 0
                        ? "每季至少參加一次實體法人座談會，每年至少揭露二次完整的會議影音資訊"
                        : language === 1
                        ? "Participate in at least an invest forum every quarter, and disclose complete audio and video information of the conference at least twice a year"
                        : "每季至少参加一次实体法人座谈会，每年至少揭露二次完整的会议影音资讯"
                    }}
                  </li>
                  <li>
                    4.{{
                      language === 0
                        ? "設置股務及投資人關係聯絡窗口進行雙向溝通"
                        : language === 1
                        ? "Have a high accessibility to Investor Relational"
                        : "设置股务及投资人关系联络窗口进行双向沟通"
                    }}
                  </li>
                  <li>
                    5.{{
                      language === 0
                        ? "不定期與會國內外法人分析師"
                        : language === 1
                        ? "Irregularly participate in domestic and oversea forums"
                        : "不定期与会国内外法人分析师"
                    }}
                  </li>
                  <li>
                    6.{{
                      language === 0
                        ? "不定期受邀參加國內外論壇"
                        : language === 1
                        ? "Irregularly be invited to participate domestic and oversea forums"
                        : "不定期受邀参加国内外论坛"
                    }}
                  </li>
                  <li>
                    7.{{
                      language === 0
                        ? "user@example.com 陳小姐 #204"
                        : language === 1
                        ? "user@example.com Ms. Chen #204"
                        : "user@example.com 陈小姐 #204"
                    }}
                  </li>
                </ul>
              </div>
            </li>
            <li>
              <p class="expandTitle">
                {{
                  language === 0
                    ? "2024年溝通實績"
                    : language === 1
                    ? "2024 Key Achievements"
                    : "2024年沟通实绩"
                }}
              </p>
              <div class="expandContent">
                <ul>
                  <li>
                    1.{{
                      language === 0
                        ? "5/24 召開股東會"
                        : language === 1
                        ? "Hold Annual shareholders’ meeting on May 24. "
                        : "5/24 召开股东会"
                    }}
                  </li>
                  <li>
                    2.{{
                      language === 0
                        ? "中英文重訊，截至10月底已發布55則"
                        : language === 1
                        ? "As of the end of Oct, has already disclosed 55 material information in Chinese and English."
                        : "中英文重讯，截至10月底已发布55则"
                    }}
                  </li>
                  <li>
                    3.{{
                      language === 0
                        ? "11/13實體法人座談會"
                        : language === 1
                        ? "Hold physical investor forum on Nov 13."
                        : "11/13实体法人座谈会"
                    }}
                  </li>
                  <li>
                    4.{{
                      language === 0
                        ? "截至10月底，法人與會超過230場次"
                        : language === 1
                        ? "As of the end of Oct, has already had over 230 investors meetings."
                        : "截至10月底，法人与会超過230場次"
                    }}
                  </li>
                  <li>
                    5.{{
                      language === 0
                        ? "截至10月底，參加7次國內論壇、4次海外論壇"
                        : language === 1
                        ? "As of the end of Oct, has already participated in 7 domestic forums and 4 oversea forums. "
                        : "截至10月底，参见7次国内论坛、4次海外论坛"
                    }}
                  </li>
                </ul>
              </div>
            </li>
          </ul>
          <ul class="expandInfo rwd767None" v-if="tab === 3">
            <li>
              <p class="expandTitle">
                {{
                  language === 0
                    ? "關注議題"
                    : language === 1
                    ? "Topics of Concern"
                    : "关注议题"
                }}
              </p>
              <div class="expandContent">
                <ul>
                  <li>
                    1.{{
                      language === 0
                        ? "技術創新與市場布局"
                        : language === 1
                        ? "Technological innovation and market deployment"
                        : "技术创新与市场布局"
                    }}
                  </li>
                  <li>
                    2.{{
                      language === 0
                        ? "永續供應鏈管理"
                        : language === 1
                        ? "Sustainable supply chain management"
                        : "永续供应链管理"
                    }}
                  </li>
                  <li>
                    3.{{
                      language === 0
                        ? "風險與危機管理"
                        : language === 1
                        ? "Risk and crisis management"
                        : "风险与危机管理"
                    }}
                  </li>
                  <li>
                    4.{{
                      language === 0
                        ? "職業健康與安全"
                        : language === 1
                        ? "Occupational health and safety"
                        : "职业健康与安全"
                    }}
                  </li>
                  <li>
                    5.{{
                      language === 0
                        ? "水資源與廢棄物管理"
                        : language === 1
                        ? "Water resource and waste management"
                        : "水资源与废弃物管理"
                    }}
                  </li>
                </ul>
              </div>
            </li>
            <li>
              <p class="expandTitle">
                {{
                  language === 0
                    ? "溝通管道、溝通頻率"
                    : language === 1
                    ? "Communication Channel"
                    : "沟通管道、沟通频率"
                }}
              </p>
              <div class="expandContent">
                <ul>
                  <li>
                    1.{{
                      language === 0
                        ? "設專職客服工程師，即時回應客戶需求"
                        : language === 1
                        ? "Set up full-time customer service to respond to customer needs immediately"
                        : "设专职客服工程师，即时回应客户需求"
                    }}
                  </li>
                  <li>
                    2.{{
                      language === 0
                        ? "客戶滿意度調查"
                        : language === 1
                        ? "Regularly implement customer satisfaction"
                        : "客户满意度调查"
                    }}
                  </li>
                  <li>
                    3.{{
                      language === 0
                        ? "客戶實地稽核"
                        : language === 1
                        ? "Customer on-site audit"
                        : "客户实地稽核"
                    }}
                  </li>
                  <li>
                    4.{{
                      language === 0
                        ? "定期長短期改善計畫"
                        : language === 1
                        ? "Implement short- and long-term improvement plans"
                        : "定期长短期改善计划"
                    }}
                  </li>
                </ul>
              </div>
            </li>
            <li>
              <p class="expandTitle">
                {{
                  language === 0
                    ? "2024年溝通實績"
                    : language === 1
                    ? "2024 Key Achievements"
                    : "2024年沟通实绩"
                }}
              </p>
              <div class="expandContent">
                <ul>
                  <li>
                    1.{{
                      language === 0
                        ? "每年進行一次客戶滿意度調查"
                        : language === 1
                        ? "Measure customer satisfaction at least once a year"
                        : "每年进行一次客户满意度调查"
                    }}
                  </li>
                  <li>
                    2.{{
                      language === 0
                        ? "客戶每季度品質稽核"
                        : language === 1
                        ? "Quality audit quarterly"
                        : "客户每季度质量稽核"
                    }}
                  </li>
                </ul>
              </div>
            </li>
          </ul>
          <ul class="expandInfo rwd767None" v-if="tab === 4">
            <li>
              <p class="expandTitle">
                {{
                  language === 0
                    ? "關注議題"
                    : language === 1
                    ? "Topics of Concern"
                    : "关注议题"
                }}
              </p>
              <div class="expandContent">
                <ul>
                  <li>
                    1.{{
                      language === 0
                        ? "技術創新與市場布局"
                        : language === 1
                        ? "Technological innovation and market deployment"
                        : "技术创新与市场布局"
                    }}
                  </li>
                  <li>
                    2.{{
                      language === 0
                        ? "營運與財務績效"
                        : language === 1
                        ? "Operational and financial performance"
                        : "营运与财务绩效"
                    }}
                  </li>
                  <li>
                    3.{{
                      language === 0
                        ? "風險與危機管理"
                        : language === 1
                        ? "Risk and crisis management"
                        : "风险与危机管理"
                    }}
                  </li>
                </ul>
              </div>
            </li>
            <li>
              <p class="expandTitle">
                {{
                  language === 0
                    ? "溝通管道、溝通頻率"
                    : language === 1
                    ? "Communication Channel"
                    : "沟通管道、沟通频率"
                }}
              </p>
              <div class="expandContent">
                <ul>
                  <li>
                    1.{{
                      language === 0
                        ? "供應商與採購/物控互動平台"
                        : language === 1
                        ? "Supplier and procurement/material control interactive platform"
                        : "供应商与采购/物控互动平台"
                    }}
                  </li>
                  <li>
                    2.{{
                      language === 0
                        ? "專職供應商管理單位"
                        : language === 1
                        ? "Dedicated supplier management unit"
                        : "专职供应商管理单位"
                    }}
                  </li>
                  <li>
                    3.{{
                      language === 0
                        ? "投訴信箱 user@example.com"
                        : language === 1
                        ? "Complaint mailbox: user@example.com"
                        : "投诉信箱 user@example.com"
                    }}
                  </li>
                </ul>
              </div>
            </li>
            <li>
              <p class="expandTitle">
                {{
                  language === 0
                    ? "2024年溝通實績"
                    : language === 1
                    ? "2024 Key Achievements"
                    : "2024年沟通实绩"
                }}
              </p>
              <div class="expandContent">
                <ul>
                  <li>
                    1.{{
                      language === 0
                        ? "每季工廠團隊進行供應商評比"
                        : language === 1
                        ? "Factory team conducts supplier evaluation every quarter"
                        : "每季工厂团队进行供应商评比"
                    }}
                  </li>
                  <li>
                    2.{{
                      language === 0
                        ? "每年工廠團隊進行供應商稽核"
                        : language === 1
                        ? "Factory team conducts supplier audit every year"
                        : "每年工厂团队进行供应商稽核"
                    }}
                  </li>
                </ul>
              </div>
            </li>
          </ul>
          <ul class="expandInfo rwd767None" v-if="tab === 5">
            <li>
              <p class="expandTitle">
                {{
                  language === 0
                    ? "關注議題"
                    : language === 1
                    ? "Topics of Concern"
                    : "关注议题"
                }}
              </p>
              <div class="expandContent">
                <ul>
                  <li>
                    1.{{
                      language === 0
                        ? "多元、包容與平等"
                        : language === 1
                        ? "Diversity, inclusion and equality"
                        : "多元、包容与平等"
                    }}
                  </li>
                  <li>
                    2.{{
                      language === 0
                        ? "社會關懷與參與"
                        : language === 1
                        ? "Social care and participation"
                        : "社会关怀与参与"
                    }}
                  </li>
                  <li>
                    3.{{
                      language === 0
                        ? "生物多樣化"
                        : language === 1
                        ? "Biodiversity"
                        : "生物多样化"
                    }}
                  </li>
                </ul>
              </div>
            </li>
            <li>
              <p class="expandTitle">
                {{
                  language === 0
                    ? "溝通管道、溝通頻率"
                    : language === 1
                    ? "Communication Channel"
                    : "沟通管道、沟通频率"
                }}
              </p>
              <div class="expandContent">
                <ul>
                  <li>
                    1.{{
                      language === 0
                        ? "積極參與各式民間社團與學術團體舉辦之論壇、研討會"
                        : language === 1
                        ? "Actively participate in forums and seminars organized by community and academic groups."
                        : "积极参与各式民间社团与学术团体举办之论坛、研讨会"
                    }}
                  </li>
                  <li>
                    2.{{
                      language === 0
                        ? "透過各子公司、台灣遊讀會等支持文創青年創業，並提供簽約管道"
                        : language === 1
                        ? "Support cultural and creative youth entrepreneurship through various subsidiaries, Taiwan study tours, etc., and provide contract signing channels."
                        : "通过各子公司、台湾游读会等支持文创青年创业，并提供签约渠道"
                    }}
                  </li>
                </ul>
              </div>
            </li>
            <li>
              <p class="expandTitle">
                {{
                  language === 0
                    ? "2024年溝通實績"
                    : language === 1
                    ? "2024 Key Achievements"
                    : "2024年沟通实绩"
                }}
              </p>
              <div class="expandContent">
                <ul>
                  <li>
                    1.{{
                      language === 0
                        ? "世界地球日路跑"
                        : language === 1
                        ? "RUN FOR EARTH on Apr 28"
                        : "世界地球日路跑"
                    }}
                  </li>
                  <li>
                    2.{{
                      language === 0
                        ? "植樹活動「雙鴻推進 植達永續」"
                        : language === 1
                        ? "Tree planting activity"
                        : "植树活动「双鸿推进 植达永续」"
                    }}
                  </li>
                </ul>
              </div>
            </li>
          </ul>

          <ul class="expandList mb24 rwd767Flex">
            <li :class="{ focus: tab === 0 }" @click="tab = 0">
              <a href="javascript:;">
                <div class="imgBox">
                  <UseSvg name="stakeholderAreaIcon_n_01" />
                </div>
                <p>
                  {{
                    language === 0
                      ? "外部人員(政府、媒體、NGO)"
                      : language === 1
                      ? "External(Government/ Media/ NGO)"
                      : "外部人员(政府、媒体、NGO)"
                  }}
                </p>
                <UseSvg name="lightBlueArrow" />
              </a>
            </li>
            <li :class="{ focus: tab === 1 }" @click="tab = 1">
              <a href="javascript:;">
                <div class="imgBox">
                  <UseSvg name="stakeholderAreaIcon_n_02" />
                </div>
                <p>
                  {{
                    language === 0
                      ? "員工"
                      : language === 1
                      ? "Employees"
                      : "员工"
                  }}
                </p>
                <UseSvg name="lightBlueArrow" />
              </a>
            </li>
          </ul>
          <div class="expandGridBox" :class="{ focus: tab === 0 }">
            <ul class="expandInfo">
              <li>
                <p class="expandTitle">
                  {{
                    language === 0
                      ? "關注議題"
                      : language === 1
                      ? "Topics of Concern"
                      : "关注议题"
                  }}
                </p>
                <div class="expandContent">
                  <ul>
                    <li>
                      1.{{
                        language === 0
                          ? "法規遵循"
                          : language === 1
                          ? "Compliance"
                          : "法规遵循"
                      }}
                    </li>
                    <li>
                      2.{{
                        language === 0
                          ? "客戶保護與溝通"
                          : language === 1
                          ? "Customer Protection And Communication"
                          : "客户保护与沟通"
                      }}
                    </li>
                    <li>
                      3.{{
                        language === 0
                          ? "公司治理"
                          : language === 1
                          ? "Corporate Governance"
                          : "公司治理"
                      }}
                    </li>
                    <li>
                      4.{{
                        language === 0
                          ? "風險管理"
                          : language === 1
                          ? "Risk Management"
                          : "风险管理"
                      }}
                    </li>
                    <li>
                      5.{{
                        language === 0
                          ? "主管機關溝通"
                          : language === 1
                          ? "Communication With Competent Authorities"
                          : "主管机关沟通"
                      }}
                    </li>
                  </ul>
                </div>
              </li>
              <li>
                <p class="expandTitle">
                  {{
                    language === 0
                      ? "溝通管道、溝通頻率"
                      : language === 1
                      ? "Communication Channel"
                      : "沟通管道、沟通频率"
                  }}
                </p>
                <div class="expandContent">
                  <ul>
                    <li>
                      1.{{
                        language === 0
                          ? "不定期參與主管機關之政策討論會、座談會"
                          : language === 1
                          ? "Participate In Policy Discussions And Symposia Held By The Competent Authorities From Time To Time."
                          : "不定期参与主管机关的政策讨论会、座谈会"
                      }}
                    </li>
                    <li>
                      2.{{
                        language === 0
                          ? "配合主管機關監理與查核"
                          : language === 1
                          ? "Cooperate With The Competent Authorities In Supervision And Inspection."
                          : "配合主管机关监理与核查"
                      }}
                    </li>
                    <li>
                      3.{{
                        language === 0
                          ? "設立聯絡窗口，與主管機關維持良好互動"
                          : language === 1
                          ? "Set up a contact window to maintain good interaction with Government and Media Relational."
                          : "设立联络窗口，与主管机关保持良好互动"
                      }}
                      <br />
                      {{
                        language === 0
                          ? "設置媒體窗口，回覆媒體提問"
                          : language === 1
                          ? ""
                          : "设置媒体窗口，回覆媒体提问"
                      }}
                    </li>
                    <li>
                      4.{{
                        language === 0
                          ? "不定期面訪聚會/ 電話溝通"
                          : language === 1
                          ? "Irregularly Media conference meetings."
                          : "不定期面访聚会/ 电话沟通"
                      }}
                    </li>
                  </ul>
                </div>
              </li>
              <li>
                <p class="expandTitle">
                  {{
                    language === 0
                      ? "2024年溝通實績"
                      : language === 1
                      ? "2024 Key Achievements"
                      : "2024年沟通实绩"
                  }}
                </p>
                <div class="expandContent">
                  <ul>
                    <li>
                      1.{{
                        language === 0
                          ? "依循通知參加主管機關宣導會。"
                          : language === 1
                          ? "Follow the notice and attend the publicity meeting of the competent authority."
                          : "依循通知参加主管机关宣导会。"
                      }}
                    </li>
                    <li>
                      2.{{
                        language === 0
                          ? "每季回覆主管機關財務資訊說明。"
                          : language === 1
                          ? "Quarterly reply to the financial information statement from the competent authority."
                          : "每季回覆主管机关财务资讯说明。"
                      }}
                    </li>
                    <li>
                      3.{{
                        language === 0
                          ? "股務聯絡窗口 邱小姐 #203"
                          : language === 1
                          ? "Stock affairs Contact Ms. Chiu #203"
                          : "股务联络窗口 邱小姐 #203"
                      }}
                    </li>
                    <li>
                      4.{{
                        language === 0
                          ? "媒體聯絡窗口 陳小姐 #204"
                          : language === 1
                          ? "Media Contact Ms. Chen #204"
                          : "媒体联络窗口 陈小姐 #204"
                      }}
                    </li>
                  </ul>
                </div>
              </li>
            </ul>
          </div>
          <div class="expandGridBox" :class="{ focus: tab === 1 }">
            <ul class="expandInfo">
              <li>
                <p class="expandTitle">
                  {{
                    language === 0
                      ? "關注議題"
                      : language === 1
                      ? "Topics of Concern"
                      : "关注议题"
                  }}
                </p>
                <div class="expandContent">
                  <ul>
                    <li>
                      1.{{
                        language === 0
                          ? "職業健康與安全"
                          : language === 1
                          ? "Occupational health and safety"
                          : "职业健康与安全"
                      }}
                    </li>
                    <li>
                      2.{{
                        language === 0
                          ? "人才吸引、培育及留任"
                          : language === 1
                          ? "Talent attraction, cultivation and retention"
                          : "人才吸引、培育及留任"
                      }}
                    </li>
                    <li>
                      3.{{
                        language === 0
                          ? "勞資關係與薪資福利"
                          : language === 1
                          ? "Employee relations, salary and benefits"
                          : "劳资关系与薪资福利"
                      }}
                    </li>
                    <li>
                      4.{{
                        language === 0
                          ? "營運與財務績效"
                          : language === 1
                          ? "Operational and financial performance "
                          : "营运与财务绩效"
                      }}
                    </li>
                  </ul>
                </div>
              </li>
              <li>
                <p class="expandTitle">
                  {{
                    language === 0
                      ? "溝通管道、溝通頻率"
                      : language === 1
                      ? "Communication Channel"
                      : "沟通管道、沟通频率"
                  }}
                </p>
                <div class="expandContent">
                  <ul>
                    <li>
                      1.{{
                        language === 0
                          ? "員工信箱/ 意見箱"
                          : language === 1
                          ? "Internal mailbox"
                          : "员工信箱/ 意见箱"
                      }}
                    </li>
                    <li>
                      2.{{
                        language === 0
                          ? "勞資會議"
                          : language === 1
                          ? "Labor-management meetings"
                          : "劳资会议"
                      }}
                    </li>
                    <li>
                      3.{{
                        language === 0
                          ? "user@example.com 楊先生 #260"
                          : language === 1
                          ? "user@example.com Mr. Yang #260"
                          : "user@example.com 杨先生 #260"
                      }}
                    </li>
                  </ul>
                </div>
              </li>
              <li>
                <p class="expandTitle">
                  {{
                    language === 0
                      ? "2024年溝通實績"
                      : language === 1
                      ? "2024 Key Achievements"
                      : "2024年沟通实绩"
                  }}
                </p>
                <div class="expandContent">
                  <ul>
                    <li>
                      1.{{
                        language === 0
                          ? "每季舉行一次勞資會議，截至10月底已召開3次"
                          : language === 1
                          ? "As of the end of Oct, has already hold 3 times Labor–management relations conferences."
                          : "每季举行一次劳资会议，截至10月底已召开3次"
                      }}
                    </li>
                    <li>
                      2.{{
                        language === 0
                          ? "每季舉行一次職工福利委員會，截至10月底已召開3次"
                          : language === 1
                          ? "As of the end of Oct, has already hold 3 times Welfare Committee Meetings."
                          : "每季举行一次职工福利委员会，截至10月底已召开3次"
                      }}
                    </li>
                  </ul>
                </div>
              </li>
            </ul>
          </div>

          <ul class="expandList mb24 rwd767Flex">
            <li :class="{ focus: tab === 2 }" @click="tab = 2">
              <a href="javascript:;">
                <div class="imgBox">
                  <UseSvg name="stakeholderAreaIcon_n_03" />
                </div>
                <p>
                  {{
                    language === 0
                      ? "股東"
                      : language === 1
                      ? "Investors"
                      : "股东"
                  }}
                </p>
                <UseSvg name="lightBlueArrow" />
              </a>
            </li>
            <li :class="{ focus: tab === 3 }" @click="tab = 3">
              <a href="javascript:;">
                <div class="imgBox">
                  <UseSvg name="stakeholderAreaIcon_n_04" />
                </div>
                <p>
                  {{
                    language === 0 ? "客戶" : language === 1 ? "Customers" : "客户"
                  }}
                </p>
                <UseSvg name="lightBlueArrow" />
              </a>
            </li>
          </ul>
          <div class="expandGridBox" :class="{ focus: tab === 2 }">
            <ul class="expandInfo">
              <li>
                <p class="expandTitle">
                  {{
                    language === 0
                      ? "關注議題"
                      : language === 1
                      ? "Topics of Concern"
                      : "关注议题"
                  }}
                </p>
                <div class="expandContent">
                  <ul>
                    <li>
                      1.{{
                        language === 0
                          ? "營運與財務績效"
                          : language === 1
                          ? "Operational and financial performance"
                          : "营运与财务绩效"
                      }}
                    </li>
                    <li>
                      2.{{
                        language === 0
                          ? "技術創新與市場布局"
                          : language === 1
                          ? "Technological innovation and market deployment"
                          : "技术创新与市场布局"
                      }}
                    </li>
                    <li>
                      3.{{
                        language === 0
                          ? "公司治理、法規遵循與誠信經營"
                          : language === 1
                          ? "Corporate governance, compliance with laws and regulations, and ethical corporate management"
                          : "公司治理、法规遵循与诚信经营"
                      }}
                    </li>
                    <li>
                      4.{{
                        language === 0
                          ? "風險與危機管理"
                          : language === 1
                          ? "Risk and crisis management"
                          : "风险与危机管理"
                      }}
                    </li>
                  </ul>
                </div>
              </li>
              <li>
                <p class="expandTitle">
                  {{
                    language === 0
                      ? "溝通管道、溝通頻率"
                      : language === 1
                      ? "Communication Channel"
                      : "沟通管道、沟通频率"
                  }}
                </p>
                <div class="expandContent">
                  <ul>
                    <li>
                      1.{{
                        language === 0
                          ? "每年召開一次股東會，並出版年報"
                          : language === 1
                          ? "Hold Annual Shareholders’ Meeting and release Annual Report"
                          : "每年召开一次股东会，并出版年报"
                      }}
                    </li>
                    <li>
                      2.{{
                        language === 0
                          ? "重大訊息：公開資訊觀測站，即時揭露/公告"
                          : language === 1
                          ? "Disclose Material Information on Market Observation Post System"
                          : "重大讯息：公开资讯观测站，即时揭露/公告"
                      }}
                    </li>
                    <li>
                      3.{{
                        language === 0
                          ? "每季至少參加一次實體法人座談會，每年至少揭露二次完整的會議影音資訊"
                          : language === 1
                          ? "Participate in at least an invest forum every quarter, and disclose complete audio and video information of the conference at least twice a year"
                          : "每季至少参加一次实体法人座谈会，每年至少揭露二次完整的会议影音资讯"
                      }}
                    </li>
                    <li>
                      4.{{
                        language === 0
                          ? "設置股務及投資人關係聯絡窗口進行雙向溝通"
                          : language === 1
                          ? "Have a high accessibility to Investor Relational"
                          : "设置股务及投资人关系联络窗口进行双向沟通"
                      }}
                    </li>
                    <li>
                      5.{{
                        language === 0
                          ? "不定期與會國內外法人分析師"
                          : language === 1
                          ? "Irregularly participate in domestic and oversea forums"
                          : "不定期与会国内外法人分析师"
                      }}
                    </li>
                    <li>
                      6.{{
                        language === 0
                          ? "不定期受邀參加國內外論壇"
                          : language === 1
                          ? "Irregularly be invited to participate domestic and oversea forums"
                          : "不定期受邀参加国内外论坛"
                      }}
                    </li>
                    <li>
                      7.{{
                        language === 0
                          ? "user@example.com 陳小姐 #204"
                          : language === 1
                          ? "user@example.com Ms. Chen #204"
                          : "user@example.com 陈小姐 #204"
                      }}
                    </li>
                  </ul>
                </div>
              </li>
              <li>
                <p class="expandTitle">
                  {{
                    language === 0
                      ? "2024年溝通實績"
                      : language === 1
                      ? "2024 Key Achievements"
                      : "2024年沟通实绩"
                  }}
                </p>
                <div class="expandContent">
                  <ul>
                    <li>
                      1.{{
                        language === 0
                          ? "5/24 召開股東會"
                          : language === 1
                          ? "Hold Annual shareholders’ meeting on May 24. "
                          : "5/24 召开股东会"
                      }}
                    </li>
                    <li>
                      2.{{
                        language === 0
                          ? "中英文重訊，截至10月底已發布55則"
                          : language === 1
                          ? "As of the end of Oct, has already disclosed 55 material information in Chinese and English."
                          : "中英文重讯，截至10月底已发布55则"
                      }}
                    </li>
                    <li>
                      3.{{
                        language === 0
                          ? "11/13實體法人座談會"
                          : language === 1
                          ? "Hold physical investor forum on Nov 13."
                          : "11/13实体法人座谈会"
                      }}
                    </li>
                    <li>
                      4.{{
                        language === 0
                          ? "截至10月底，法人與會超過230場次"
                          : language === 1
                          ? "As of the end of Oct, has already had over 230 investors meetings."
                          : "截至10月底，法人与会超過230場次"
                      }}
                    </li>
                    <li>
                      5.{{
                        language === 0
                          ? "截至10月底，參加7次國內論壇、4次海外論壇"
                          : language === 1
                          ? "As of the end of Oct, has already participated in 7 domestic forums and 4 oversea forums. "
                          : "截至10月底，参见7次国内论坛、4次海外论坛"
                      }}
                    </li>
                  </ul>
                </div>
              </li>
            </ul>
          </div>
          <div class="expandGridBox" :class="{ focus: tab === 3 }">
            <ul class="expandInfo">
              <li>
                <p class="expandTitle">
                  {{
                    language === 0
                      ? "關注議題"
                      : language === 1
                      ? "Topics of Concern"
                      : "关注议题"
                  }}
                </p>
                <div class="expandContent">
                  <ul>
                    <li>
                      1.{{
                        language === 0
                          ? "技術創新與市場布局"
                          : language === 1
                          ? "Technological innovation and market deployment"
                          : "技术创新与市场布局"
                      }}
                    </li>
                    <li>
                      2.{{
                        language === 0
                          ? "永續供應鏈管理"
                          : language === 1
                          ? "Sustainable supply chain management"
                          : "永续供应链管理"
                      }}
                    </li>
                    <li>
                      3.{{
                        language === 0
                          ? "風險與危機管理"
                          : language === 1
                          ? "Risk and crisis management"
                          : "风险与危机管理"
                      }}
                    </li>
                    <li>
                      4.{{
                        language === 0
                          ? "職業健康與安全"
                          : language === 1
                          ? "Occupational health and safety"
                          : "职业健康与安全"
                      }}
                    </li>
                    <li>
                      5.{{
                        language === 0
                          ? "水資源與廢棄物管理"
                          : language === 1
                          ? "Water resource and waste management"
                          : "水资源与废弃物管理"
                      }}
                    </li>
                  </ul>
                </div>
              </li>
              <li>
                <p class="expandTitle">
                  {{
                    language === 0
                      ? "溝通管道、溝通頻率"
                      : language === 1
                      ? "Communication Channel"
                      : "沟通管道、沟通频率"
                  }}
                </p>
                <div class="expandContent">
                  <ul>
                    <li>
                      1.{{
                        language === 0
                          ? "設專職客服工程師，即時回應客戶需求"
                          : language === 1
                          ? "Set up full-time customer service to respond to customer needs immediately"
                          : "设专职客服工程师，即时回应客户需求"
                      }}
                    </li>
                    <li>
                      2.{{
                        language === 0
                          ? "客戶滿意度調查"
                          : language === 1
                          ? "Regularly implement customer satisfaction"
                          : "客户满意度调查"
                      }}
                    </li>
                    <li>
                      3.{{
                        language === 0
                          ? "客戶實地稽核"
                          : language === 1
                          ? "Customer on-site audit"
                          : "客户实地稽核"
                      }}
                    </li>
                    <li>
                      4.{{
                        language === 0
                          ? "定期長短期改善計畫"
                          : language === 1
                          ? "Implement short- and long-term improvement plans"
                          : "定期长短期改善计划"
                      }}
                    </li>
                  </ul>
                </div>
              </li>
              <li>
                <p class="expandTitle">
                  {{
                    language === 0
                      ? "2024年溝通實績"
                      : language === 1
                      ? "2024 Key Achievements"
                      : "2024年沟通实绩"
                  }}
                </p>
                <div class="expandContent">
                  <ul>
                    <li>
                      1.{{
                        language === 0
                          ? "每年進行一次客戶滿意度調查"
                          : language === 1
                          ? "Measure customer satisfaction at least once a year"
                          : "每年进行一次客户满意度调查"
                      }}
                    </li>
                    <li>
                      2.{{
                        language === 0
                          ? "客戶每季度品質稽核"
                          : language === 1
                          ? "Quality audit quarterly"
                          : "客户每季度质量稽核"
                      }}
                    </li>
                  </ul>
                </div>
              </li>
            </ul>
          </div>

          <ul class="expandList mb24 rwd767Flex">
            <li :class="{ focus: tab === 4 }" @click="tab = 4">
              <a href="javascript:;">
                <div class="imgBox">
                  <UseSvg name="stakeholderAreaIcon_n_05" />
                </div>
                <p>
                  {{
                    language === 0
                      ? "供應商"
                      : language === 1
                      ? "Suppliers"
                      : "供应商"
                  }}
                </p>
                <UseSvg name="lightBlueArrow" />
              </a>
            </li>
            <li :class="{ focus: tab === 5 }" @click="tab = 5">
              <a href="javascript:;">
                <div class="imgBox">
                  <UseSvg name="stakeholderAreaIcon_06" />
                </div>
                <p>
                  {{
                    language === 0
                      ? "社會團體"
                      : language === 1
                      ? "Community"
                      : "社会团体"
                  }}<br />
                  {{
                    language === 0
                      ? "與社區居民"
                      : language === 1
                      ? ""
                      : "与社区居民"
                  }}
                </p>
                <UseSvg name="lightBlueArrow" />
              </a>
            </li>
          </ul>
          <div class="expandGridBox" :class="{ focus: tab === 4 }">
            <ul class="expandInfo mb0">
              <li>
                <p class="expandTitle">
                  {{
                    language === 0
                      ? "關注議題"
                      : language === 1
                      ? "Topics of Concern"
                      : "关注议题"
                  }}
                </p>
                <div class="expandContent">
                  <ul>
                    <li>
                      1.{{
                        language === 0
                          ? "技術創新與市場布局"
                          : language === 1
                          ? "Technological innovation and market deployment"
                          : "技术创新与市场布局"
                      }}
                    </li>
                    <li>
                      2.{{
                        language === 0
                          ? "營運與財務績效"
                          : language === 1
                          ? "Operational and financial performance"
                          : "营运与财务绩效"
                      }}
                    </li>
                    <li>
                      3.{{
                        language === 0
                          ? "風險與危機管理"
                          : language === 1
                          ? "Risk and crisis management"
                          : "风险与危机管理"
                      }}
                    </li>
                  </ul>
                </div>
              </li>
              <li>
                <p class="expandTitle">
                  {{
                    language === 0
                      ? "溝通管道、溝通頻率"
                      : language === 1
                      ? "Communication Channel"
                      : "沟通管道、沟通频率"
                  }}
                </p>
                <div class="expandContent">
                  <ul>
                    <li>
                      1.{{
                        language === 0
                          ? "供應商與採購/物控互動平台"
                          : language === 1
                          ? "Supplier and procurement/material control interactive platform"
                          : "供应商与采购/物控互动平台"
                      }}
                    </li>
                    <li>
                      2.{{
                        language === 0
                          ? "專職供應商管理單位"
                          : language === 1
                          ? "Dedicated supplier management unit"
                          : "专职供应商管理单位"
                      }}
                    </li>
                    <li>
                      3.{{
                        language === 0
                          ? "投訴信箱 user@example.com"
                          : language === 1
                          ? "Complaint mailbox: user@example.com"
                          : "投诉信箱 user@example.com"
                      }}
                    </li>
                  </ul>
                </div>
              </li>
              <li>
                <p class="expandTitle">
                  {{
                    language === 0
                      ? "2024年溝通實績"
                      : language === 1
                      ? "2024 Key Achievements"
                      : "2024年沟通实绩"
                  }}
                </p>
                <div class="expandContent">
                  <ul>
                    <li>
                      1.{{
                        language === 0
                          ? "每季工廠團隊進行供應商評比"
                          : language === 1
                          ? "Factory team conducts supplier evaluation every quarter"
                          : "每季工厂团队进行供应商评比"
                      }}
                    </li>
                    <li>
                      2.{{
                        language === 0
                          ? "每年工廠團隊進行供應商稽核"
                          : language === 1
                          ? "Factory team conducts supplier audit every year"
                          : "每年工厂团队进行供应商稽核"
                      }}
                    </li>
                  </ul>
                </div>
              </li>
            </ul>
          </div>
          <div class="expandGridBox" :class="{ focus: tab === 5 }">
            <ul class="expandInfo mb0">
              <li>
                <p class="expandTitle">
                  {{
                    language === 0
                      ? "關注議題"
                      : language === 1
                      ? "Topics of Concern"
                      : "关注议题"
                  }}
                </p>
                <div class="expandContent">
                  <ul>
                    <li>
                      1.{{
                        language === 0
                          ? "多元、包容與平等"
                          : language === 1
                          ? "Diversity, inclusion and equality"
                          : "多元、包容与平等"
                      }}
                    </li>
                    <li>
                      2.{{
                        language === 0
                          ? "社會關懷與參與"
                          : language === 1
                          ? "Social care and participation"
                          : "社会关怀与参与"
                      }}
                    </li>
                    <li>
                      3.{{
                        language === 0
                          ? "生物多樣化"
                          : language === 1
                          ? "Biodiversity"
                          : "生物多样化"
                      }}
                    </li>
                  </ul>
                </div>
              </li>
              <li>
                <p class="expandTitle">
                  {{
                    language === 0
                      ? "溝通管道、溝通頻率"
                      : language === 1
                      ? "Communication Channel"
                      : "沟通管道、沟通频率"
                  }}
                </p>
                <div class="expandContent">
                  <ul>
                    <li>
                      1.{{
                        language === 0
                          ? "積極參與各式民間社團與學術團體舉辦之論壇、研討會"
                          : language === 1
                          ? "Actively participate in forums and seminars organized by community and academic groups."
                          : "积极参与各式民间社团与学术团体举办之论坛、研讨会"
                      }}
                    </li>
                    <li>
                      2.{{
                        language === 0
                          ? "透過各子公司、台灣遊讀會等支持文創青年創業，並提供簽約管道"
                          : language === 1
                          ? "Support cultural and creative youth entrepreneurship through various subsidiaries, Taiwan study tours, etc., and provide contract signing channels."
                          : "通过各子公司、台湾游读会等支持文创青年创业，并提供签约渠道"
                      }}
                    </li>
                  </ul>
                </div>
              </li>
              <li>
                <p class="expandTitle">
                  {{
                    language === 0
                      ? "2024年溝通實績"
                      : language === 1
                      ? "2024 Key Achievements"
                      : "2024年沟通实绩"
                  }}
                </p>
                <div class="expandContent">
                  <ul>
                    <li>
                      1.{{
                        language === 0
                          ? "世界地球日路跑"
                          : language === 1
                          ? "RUN FOR EARTH on Apr 28"
                          : "世界地球日路跑"
                      }}
                    </li>
                    <li>
                      2.{{
                        language === 0
                          ? "植樹活動「雙鴻推進 植達永續」"
                          : language === 1
                          ? "Tree planting activity"
                          : "植树活动「双鸿推进 植达永续」"
                      }}
                    </li>
                  </ul>
                </div>
              </li>
            </ul>
          </div>
        </section>
      </div>
    </main>
  </div>
</template>

<style lang="scss" src="@/assets/style/sustainableDevelopment.scss"></style>
