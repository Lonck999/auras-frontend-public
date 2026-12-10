<script setup>
import { ref, onMounted } from "vue";
import PageHeader from "@/views/components/PageHeader.vue";
import PageNav from "@/views/components/PageNav.vue";
</script>

<template>
  <div class="maskBox">
    <PageHeader  :language="language" />
    <main class="mainContent">
      <div class="boxContent">
        <PageNav :language="language" />
        <section>
          <p class="pageTitle">企業理念</p>
          <p>
            『創新、堅持、共榮』為雙鴻的企業核心價值。我們以不斷創新，堅持達到百分百的客戶滿意度及創造客戶與公司雙贏的理念，期許雙鴻成為業界的技術領先者。
            <br /><br />
            創新-創造價值 嶄新未來<br />
            堅持-紮實研發 堅持品質<br />
            共榮-相互扶持 共享榮耀
          </p>
          <img
            src="@/assets/image/about/visionAndPurpose_01.png"
            alt=""
            class="mt48 mb80 imgCenter"
          />
          <p class="pageTitle">垂直整合</p>
          <p>
            雙鴻科技原為專營NB散熱模組，後為使企業組織更有能力控制投入、成本、質量和運輸時間，於1999年11月起擴大營業，整合產品供應鏈，開始自製散熱管、散熱鰭片及風扇，除原有的雙鴻－模組廠外，於2006年設立澤鴻子公司－熱管廠、沖壓廠，2011年設立霈鴻－風扇廠，2012年設立春鴻－模組廠，2013年設立維鴻－模組廠，以利掌握關鍵資源，維持產品品質；為積極配合客戶，布局全球以提高產能，於2020年在泰國設立泰鴻廠，目前以伺服器應用為主，未來將針對車用散熱模組，持續擴產，有效提升客戶滿意度及產品交貨效率。
          </p>
          <img
            src="@/assets/image/about/visionAndPurpose_02.png"
            alt=""
            class="mt48 mb80 imgCenter"
          />
          <p class="pageTitle">市場擴展/穿透</p>
          <p>
            雙鴻科技股份有限公司(股票代碼：3324)成立於1998年8月24日，為全球第一大NB散熱模組廠，主要生產散熱器、散熱片、散熱模組、散熱導管、風扇等，應用於筆記型電腦、桌上型電腦、伺服器、投影機、光碟機等領域。
          </p>
          <img
            src="@/assets/image/about/visionAndPurpose_03.png"
            alt=""
            class="mt48 imgCenter"
          />
        </section>
      </div>
    </main>
  </div>
</template>
