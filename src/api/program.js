import axios from "axios";

// 最新消息
export const apiGetAnnouncementList = (params) => {
  return axios.get("/Announcement/getAnnouncementListAsync", {
    params: params,
  });
};

// 最新消息內頁
export const apiGetAnnouncement = (params) => {
  return axios.get("/Announcement/getAnnouncementAsync", {
    params: params,
  });
};

// 品質與環安衛認證
export const apiGetQualityAndCertification = (params) => {
  return axios.get("/QualityAndCertification/getQualityAndCertificationAsync", {
    params: params,
  });
};

// 財務資訊
export const apiGetFinancialReport = (params) => {
  return axios.get("/FinancialReport/getFinancialReportAsync", {
    params: params,
  });
};

// 資料中心
export const apiGetInformationCenter = (params) => {
  return axios.get("/InformationCenter/getInformationCenterAsync", {
    params: params,
  });
};

// 集團大事紀
export const apiGetGroupMajorEvent = (params) => {
  return axios.get("/GroupMajorEvent/getGroupMajorEventAsync", {
    params: params,
  });
};

// 產品分類
export const apiGetProductCategory = (params) => {
  return axios.get("/ProductCategory/getProductCategoryAsync", {
    params: params,
  });
};

// 產品
export const apiGetProduct= (params) => {
  return axios.get("/Product/getProductAsync", {
    params: params,
  });
};

// 股東會
export const apiGetShareholder= (params) => {
  return axios.get("/Shareholder/getShareholderAsync", {
    params: params,
  });
};

// 股利分派
export const apiGetDividend= (params) => {
  return axios.get("/Dividend/getDividendAsync", {
    params: params,
  });
};

// 聯絡我們
export const apiPostContact= (params) => {
  return axios.post("/Connection/postSendEmailAsyncFluentEmail", params);
};