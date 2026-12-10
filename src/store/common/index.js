import { defineStore } from "pinia";
import { ref } from "vue";
import { apiCommon } from "@/api";

export const useCommon = defineStore("useCommon", () => {
  const getCommonDataBox = ref();
  const getCommonDataBoxB = ref();
  const getCommonDataBoxC = ref();
  const getCommonDataBoxD = ref();
  const getCommonDataBoxE = ref();
  const bannerDataBox = ref({});
  const menuFloorData = ref({
    first: [],
    second: [],
  });
  const errorType = ref(false);
  const getSeoManageParams = ref({
    SeoManageId: null,
    IsFront: true,
    IsPage: false,
    CurrentPage: 1,
    PageSize: 10,
    OrderBy: "",
    IsDesc: true,
  });
  const getKeyVisualParam = ref({
    KeyVisualId: null,
    IsFront: true,
    Language: "CN",
    IsPage: false,
    CurrentPage: 1,
    PageSize: 10,
    OrderBy: "",
    IsDesc: true,
  });

  const getDropDownFactoryArea = async () => {
    try {
      const { data } = await apiCommon.apiGetDropDownFactoryArea();
      getCommonDataBox.value = data.infos;
      errorType.value = !data.status;
    } catch (error) {}
  };

  const getNavigationBar = async () => {
    try {
      getCommonDataBoxB.value = null;
      menuFloorData.value = {
        first: [],
        second: [],
      };
      const { data } = await apiCommon.apiGetNavigationBar();
      getCommonDataBoxB.value = data.info;
      errorType.value = !data.status;
    } catch (error) {}
  };

  const getKeyVisual = async (lan) => {
    getKeyVisualParam.value.Language = lan;

    try {
      const { data } = await apiCommon.apiGetKeyVisual(getKeyVisualParam.value);
      bannerDataBox.value[lan] = data.infos;
      errorType.value = !data.status;
    } catch (error) {}
  };

  const getDropDownInformationCenterType = async () => {
    try {
      const { data } = await apiCommon.apiGetDropDownInformationCenterType();
      getCommonDataBox.value = data.infos;
      errorType.value = !data.status;
    } catch (error) {}
  };

  const getDropDownProgramModel = async () => {
    try {
      const { data } = await apiCommon.apiGetDropDownProgramModel();
      getCommonDataBoxC.value = data.infos;
      errorType.value = !data.status;
    } catch (error) {}
  };

  const getSeoManage = async () => {
    try {
      const { data } = await apiCommon.apiGetSeoManage(
        getSeoManageParams.value
      );
      getCommonDataBoxD.value = data.infos;
      errorType.value = !data.status;
    } catch (error) {}
  };

  const getDropDownEmailType = async () => {
    try {
      const { data } = await apiCommon.apiGetDropDownEmailType();
      getCommonDataBoxE.value = data.infos;
      errorType.value = !data.status;
    } catch (error) {}
  };

  return {
    getCommonDataBox,
    getCommonDataBoxB,
    getCommonDataBoxC,
    getCommonDataBoxD,
    getCommonDataBoxE,
    bannerDataBox,
    menuFloorData,
    getSeoManageParams,
    getKeyVisualParam,
    getDropDownFactoryArea,
    getNavigationBar,
    getKeyVisual,
    getDropDownInformationCenterType,
    getDropDownProgramModel,
    getSeoManage,
    getDropDownEmailType
  };
});
