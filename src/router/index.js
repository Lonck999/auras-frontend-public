import {
  createRouter,
  createWebHistory,
  createWebHashHistory,
} from "vue-router";

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: "/Layout",
      name: "Layout",
      component: () => import("@/views/Layout.vue"),
      children: [
        {
          path: "/:language?",
          name: "Home",
          component: () => import("@/views/Index.vue"),
        },
        {
          path: "/:unitName/:unitId/:language?",
          name: "EditUse",
          component: () => import("@/views/EditUse.vue"),
        },
        {
          path: "/GrowthMilestone/:unitId/:language?",
          name: "GroupMajorEventModel",
          component: () => import("@/views/about/GrowthMilestone.vue"),
        },
        {
          path: "/News/:unitId/:language?",
          name: "AnnouncementModule",
          component: () => import("@/views/about/News.vue"),
        },
        {
          path: "/News/NewsContent/:unitId-:announcementId/:language?",
          name: "NewsContent",
          component: () => import("@/views/about/NewsContent.vue"),
        },
        {
          path: "/Product/:productName?/:unitId/:focusId?/:language?",
          name: "Product",
          component: () => import("@/views/productService/Product.vue"),
        },
        {
          path: "/QualityAndEnvironmentalSafetyCertification/:unitId/:language?",
          name: "QualityAndCertificationModel",
          component: () =>
            import(
              "@/views/R&D_AndTechnology/QualityAndEnvironmentalSafetyCertification.vue"
            ),
        },
        {
          path: "/FinancialReportModel/:unitId/:language?",
          name: "FinancialReportModel",
          component: () =>
            import("@/views/investorRelations/FinancialInformtion.vue"),
        },
        {
          path: "/ShareholderServices/:unitId/:language?",
          name: "ShareholderModel",
          component: () =>
            import("@/views/investorRelations/ShareholderServices.vue"),
        },
        {
          path: "/StakeholderArea/:unitId",
          name: "StakeholderArea",
          component: () =>
            import("@/views/sustainableDevelopment/StakeholderArea.vue"),
        },
        {
          path: "/ResourceCenter/:unitId/:language?",
          name: "InformationCenterModel",
          component: () =>
            import("@/views/sustainableDevelopment/ResourceCenter.vue"),
        },
        {
          path: "/ContactUs/:unitId/:language?",
          name: "ContactUs",
          component: () =>
            import("@/views/about/ContactUs.vue"),
        },
      ],
    },
  ],
  scrollBehavior(to, from) {
    if (document.querySelector(".breadBox")) {
      window.scroll({
        top: 0,
      });
      return to.fullPath === from.fullPath
        ? null
        : { top: parseInt(document.querySelector(".breadBox").offsetTop) };
    } else {
      return to.fullPath === from.fullPath ? null : { top: 0 };
    }
  },
});

export default router;
