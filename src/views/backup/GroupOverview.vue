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
          <p>
            雙鴻科技股份有限公司(股票代碼：3324)成立於1998年，原專營NB散熱器設計、加工製造及販售，後有鑑於電子系統散熱需求日益蓬勃，於1999年11月起擴大營業並搬遷至台北五股，正式轉型為專業全方位熱流方案提供者。除主力NB產品外，同時延伸發展至非NB產品線的設計製造，包括伺服器、主機板與繪圖卡散熱模組、一體成型電腦(AIO)、工作站、DVD播放器的散熱模組，在短短數年內已成為全球第一大筆記型電腦散熱模組設計及製造廠，客戶包含DELL、廣達、仁寶、緯創、三星、和碩、英業達與鴻海外，在穩定獲利外也兼顧成長性。
            <br /><br />
            為直接服務廣大中國大陸客戶，分別於2002年9月設立雙鴻電子科技工業(昆山)有限公司、2006年1月設立澤鴻(廣州)電子科技有限公司、2011年3月設立霈鴻(廣州)電子科技有限公司、2012年3月設立春鴻電子科技(重慶)有限公司，及2013年5月設立維鴻(合肥)電子科技有限公司；此外，為因應未來客戶需求，於2020年7月於泰國設立泰鴻科技有限公司，同步擴充產能，以有效提升客戶服務滿意度及產品交貨效率。
          </p>
          <img
            src="@/assets/image/about/groupOverview_01.png"
            alt=""
            class="mt48"
          />
        </section>
      </div>
    </main>
  </div>
</template>
