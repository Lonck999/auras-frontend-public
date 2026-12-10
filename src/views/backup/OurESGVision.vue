<script setup>
import { ref, onMounted } from "vue";
import PageHeader from "@/views/components/PageHeader.vue";
import PageNav from "@/views/components/PageNav.vue";

const tab = ref(0);
</script>

<template>
  <div class="maskBox">
    <PageHeader  :language="language" />
    <main class="mainContent">
      <div class="boxContent">
        <PageNav :language="language" />
        <section>
          <ul class="sectionNav">
            <li>
              <a
                href="javascript:;"
                :class="{ focus: tab === 0 }"
                @click="tab = 0"
                >董事長的話</a
              >
            </li>
            <li>
              <a
                href="javascript:;"
                :class="{ focus: tab === 1 }"
                @click="tab = 1"
                >ESG 組織圖</a
              >
            </li>
          </ul>

          <p class="c_blue mb48 fw500">致關心雙鴻科技企業永續的夥伴朋友們：</p>
          <div class="box mb48">
            <p>
              很榮幸與您分享我們第三本永續報告書，由衷感謝各界朋友長久以來給予我們的鼓勵與支持，讓2022年雙鴻科技得以連續第四年寫下EPS創歷史新高的紀錄。
              <br /><br />
              雙鴻科技經過多年的努力與經營，已成為市場上舉足輕重的全方位散熱模組解決方案供應商，我們的成績來自於客戶的信任，供應商、業務合作夥伴的支持，在此我要向所有商業夥伴及關心雙鴻的朋友，表達衷心的感謝。
              <br /><br />
              我深深認同聯合國對永續發展的定義：「我們共同的未來 (Our Common
              Future)」是「既能滿足當代的需要，同時又不損及後代滿足其需要的發展」。身為企業公民的我們，除了深信取之於社會、用之於社會之外，跨世代環境的權利概念，我們要正視，也要更重視。
            </p>
            <div>
              <img src="@/assets/image/sustainableDevelopment/ESG_01.png" alt="">
              <p>
                雙鴻科技 董事長
                <img src="@/assets/image/sustainableDevelopment/ESG_02.png" alt="">
              </p>
            </div>
          </div>
          <p>
            在紐約曼哈頓聯合廣場有一個「氣候時鐘」，提醒著行人/旅客，拯救地球的黃金期限還剩多久，我們都清楚明白，所剩的時間6年真的已不多。
            <br /><br />
            尤其近年來極端氣候現象頻繁出現，乾旱、熱浪、豪雨、野火，往往對生命及資源造成極大的傷害與損失，這是自然界給予的警訊，我們應該時刻銘記在心，從生活面與決策面付諸行動。
            <br /><br />
            「心真則事實，願廣則行深」我們將自覺與覺知轉化為當責的行動力，去年我們開始籌畫雙鴻基金會，希望藉此基金會積極投入文化教育推進、社會公益援助、氣候變遷倡議等活動。
            <br /><br />
            雙鴻科技的創業歷程，見證了一個人的力量是有限的，但團結卻可以產生無窮大的力量，我們以淨零碳排為最終永續目標，共知、共識、共行，對環境、社會盡一份守護的當責心，廣邀關係企業及供應鏈夥伴，讓我們「共事」共同一起來做好事。
          </p>
        </section>
      </div>
    </main>
  </div>
</template>

<style scoped lang="scss" src="@/assets/style/sustainableDevelopment.scss"></style>
