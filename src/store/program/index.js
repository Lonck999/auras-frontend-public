import { defineStore } from "pinia";
import { ref } from "vue";
import { apiProgram } from "@/api";

export const useProgram = defineStore("useProgram", () => {
  const getProgramDataBox = ref();
  const getProgramDataBoxB = ref();
  const errorType = ref(false);

  // 最新消息
  const getAnnouncementListParam = ref({
    Keyword: "",
    IsFront: true,
    IsPage: false,
    CurrentPage: 1,
    PageSize: 10,
    OrderBy: "announcementStartDate",
    IsDesc: true,
  });

  // 最新消息內頁
  const getAnnouncementParam = ref({
    AnnouncementId: null,
    Keyword: "",
    IsFront: true,
    IsPage: false,
    CurrentPage: 1,
    PageSize: 10,
    OrderBy: "",
    IsDesc: true,
  });

  // 品質與環安衛認證
  const getQualityAndCertificationParam = ref({
    QualityAndCertificationId: "",
    Keyword: "",
    FactoryArea: "",
    IsPage: false,
    CurrentPage: 1,
    PageSize: 10,
    OrderBy: "",
    IsDesc: true,
  });

  // 財務資訊
  const getFinancialReportParam = ref({
    FinancialReportId: null,
    Year: "",
    IsPage: false,
    CurrentPage: 1,
    PageSize: 10,
    OrderBy: "",
    IsDesc: true,
  });

  // 資料中心
  const getInformationCenterParam = ref({
    InformationCenterId: null,
    Year: null,
    InformationType: "",
    IsPage: false,
    CurrentPage: 1,
    PageSize: 10,
    OrderBy: "",
    IsDesc: true,
  });

  // 集團大事紀
  const getGroupMajorEventParam = ref({
    GroupMajorEventId: null,
    Year: "",
    IsPage: false,
    CurrentPage: 1,
    PageSize: 10,
    OrderBy: "",
    IsDesc: true,
  });

  // 產品分類
  const getProductCategoryParam = ref({
    UnitId: null,
    ProductCategoryId: null,
    ProductCategoryParentId: null,
    IsFront: true,
    IsPage: false,
    CurrentPage: 1,
    PageSize: 10,
    OrderBy: "",
    IsDesc: true,
  });

  // 產品
  const getProductParam = ref({
    Keyword: "",
    UnitId: null,
    ProductId: null,
    ProductCategoryId: null,
    IsFront: true,
    IsList: false,
    IsPage: false,
    CurrentPage: 1,
    PageSize: 10,
    OrderBy: "",
    IsDesc: true,
  });

  // 股東會
  const getShareholderParam = ref({
    ShareholderId: null,
    Year: null,
    IsPage: false,
    CurrentPage: 1,
    PageSize: 10,
    OrderBy: "",
    IsDesc: true,
  });

  // 股利分派
  const getDividendParam = ref({
    DividendId: null,
    Year: null,
    IsPage: false,
    CurrentPage: 1,
    PageSize: 10,
    OrderBy: "",
    IsDesc: true,
  });

  // 聯絡我們
  const postContactParam = ref({
    contactName: "",
    company: "",
    department: "",
    phone: "",
    email: "",
    content: "",
    emailType: "",
  });

  const resetParams = () => {
    getAnnouncementListParam.value = {
      Keyword: "",
      IsFront: true,
      IsPage: false,
      CurrentPage: 1,
      PageSize: 10,
      OrderBy: "announcementStartDate",
      IsDesc: true,
    };

    getQualityAndCertificationParam.value = {
      QualityAndCertificationId: "",
      Keyword: "",
      FactoryArea: "",
      IsPage: false,
      CurrentPage: 1,
      PageSize: 10,
      OrderBy: "",
      IsDesc: true,
    };

    getFinancialReportParam.value = {
      FinancialReportId: null,
      Year: "",
      IsPage: false,
      CurrentPage: 1,
      PageSize: 10,
      OrderBy: "",
      IsDesc: true,
    };

    getInformationCenterParam.value = {
      InformationCenterId: null,
      Year: null,
      InformationType: "",
      IsPage: false,
      CurrentPage: 1,
      PageSize: 10,
      OrderBy: "",
      IsDesc: true,
    };

    getGroupMajorEventParam.value = {
      GroupMajorEventId: null,
      Year: "",
      IsPage: false,
      CurrentPage: 1,
      PageSize: 10,
      OrderBy: "",
      IsDesc: true,
    };

    getProductCategoryParam.value = {
      UnitId: null,
      ProductCategoryId: null,
      ProductCategoryParentId: null,
      IsFront: true,
      IsPage: false,
      CurrentPage: 1,
      PageSize: 10,
      OrderBy: "",
      IsDesc: true,
    };

    getProductParam.value = {
      Keyword: "",
      UnitId: null,
      ProductId: null,
      ProductCategoryId: null,
      IsFront: true,
      IsList: false,
      IsPage: false,
      CurrentPage: 1,
      PageSize: 10,
      OrderBy: "",
      IsDesc: true,
    };

    getShareholderParam.value = {
      ShareholderId: null,
      Year: null,
      IsPage: false,
      CurrentPage: 1,
      PageSize: 10,
      OrderBy: "",
      IsDesc: true,
    };

    getDividendParam.value = {
      DividendId: null,
      Year: null,
      IsPage: false,
      CurrentPage: 1,
      PageSize: 10,
      OrderBy: "",
      IsDesc: true,
    };

    postContactParam.value = {
      contactName: "",
      company: "",
      department: "",
      phone: "",
      email: "",
      content: "",
    };
  };

  const getAnnouncementList = async () => {
    try {
      const { data } = await apiProgram.apiGetAnnouncementList(
        getAnnouncementListParam.value
      );
      getProgramDataBox.value = data.infos;
      errorType.value = !data.status;
    } catch (error) {}
  };

  const getAnnouncement = async () => {
    try {
      const { data } = await apiProgram.apiGetAnnouncement(
        getAnnouncementParam.value
      );
      getProgramDataBox.value = data.infos;
      errorType.value = !data.status;
    } catch (error) {}
  };

  const getQualityAndCertification = async () => {
    try {
      const { data } = await apiProgram.apiGetQualityAndCertification(
        getQualityAndCertificationParam.value
      );
      getProgramDataBox.value = data.infos;
      errorType.value = !data.status;
    } catch (error) {}
  };

  const getFinancialReport = async () => {
    try {
      const { data } = await apiProgram.apiGetFinancialReport(
        getFinancialReportParam.value
      );
      getProgramDataBox.value = data.infos;
      errorType.value = !data.status;
    } catch (error) {}
  };

  const getInformationCenter = async () => {
    try {
      const { data } = await apiProgram.apiGetInformationCenter(
        getInformationCenterParam.value
      );
      getProgramDataBox.value = data.infos;
      errorType.value = !data.status;
    } catch (error) {}
  };

  const getGroupMajorEvent = async () => {
    try {
      const { data } = await apiProgram.apiGetGroupMajorEvent(
        getGroupMajorEventParam.value
      );
      getProgramDataBox.value = data.infos;
      errorType.value = !data.status;
    } catch (error) {}
  };

  const getProductCategoryEvent = async () => {
    try {
      const { data } = await apiProgram.apiGetProductCategory(
        getProductCategoryParam.value
      );
      getProgramDataBox.value = data.infos;
      errorType.value = !data.status;
    } catch (error) {}
  };

  const getProductEvent = async () => {
    try {
      const { data } = await apiProgram.apiGetProduct(getProductParam.value);
      getProgramDataBoxB.value = data.infos;
      errorType.value = !data.status;
    } catch (error) {}
  };

  const getShareholder = async () => {
    try {
      const { data } = await apiProgram.apiGetShareholder(
        getShareholderParam.value
      );
      getProgramDataBox.value = data.infos;
      errorType.value = !data.status;
    } catch (error) {}
  };

  const getDividend = async () => {
    try {
      const { data } = await apiProgram.apiGetDividend(getDividendParam.value);
      getProgramDataBoxB.value = data.infos;
      errorType.value = !data.status;
    } catch (error) {}
  };

  const postContact = async () => {
    try {
      const { data } = await apiProgram.apiPostContact(postContactParam.value);
    } catch (error) {}
  };

  return {
    getProgramDataBox,
    getProgramDataBoxB,
    getAnnouncementListParam,
    getAnnouncementParam,
    getQualityAndCertificationParam,
    getFinancialReportParam,
    getInformationCenterParam,
    getGroupMajorEventParam,
    getProductCategoryParam,
    getProductParam,
    getShareholderParam,
    getDividendParam,
    postContactParam,
    resetParams,
    getAnnouncementList,
    getAnnouncement,
    getQualityAndCertification,
    getFinancialReport,
    getInformationCenter,
    getGroupMajorEvent,
    getProductCategoryEvent,
    getProductEvent,
    getShareholder,
    getDividend,
    postContact,
  };
});
