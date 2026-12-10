import axios from "axios";

// 廠區
export const apiGetDropDownFactoryArea = () => {
  return axios.get("/Common/dropDownFactoryAreaAsync");
};

// 選單
export const apiGetNavigationBar = () => {
  return axios.get("/Menu/getNavigationBarAsync");
};

// 首頁Banner
export const apiGetKeyVisual = (params) => {
  return axios.get("/KeyVisual/getKeyVisualAsync", {
    params: params,
  });
};

// 選單
export const apiGetDropDownInformationCenterType = () => {
  return axios.get("/Common/dropDownInformationCenterTypeAsync");
};

// 程式模組
export const apiGetDropDownProgramModel = () => {
  return axios.get("/Common/dropDownProgramModelAsync");
};

// SEO管理
export const apiGetSeoManage = (params) => {
  return axios.get("/SeoManage/getSeoManageAsync", {
    params: params,
  });
};

// 資料中心分類
export const apiGetDropDownEmailType = () => {
  return axios.get("/Common/dropDownEmailTypeAsync");
};
