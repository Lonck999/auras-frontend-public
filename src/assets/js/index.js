import { useCommon } from "@/store/common";

// 數字加上千分位
export const thousandTrans = (num) => {
  return Number(num)
    ?.toString()
    .replace(/\B(?=(\d{3})+(?!\d))/g, ",");
};

// 選單事件
export const navEvent = async (data, lan) => {
  const store = useCommon();
  if (!store.getCommonDataBoxC) {
    await store.getDropDownProgramModel();
  }

  if (data.eng.unitId === 59) {
    // 利害關係人
    return {
      isLink: true,
      link: { name: "StakeholderArea", params: { unitId: data[lan]?.unitId } },
    };
  }

  switch (data[lan]?.unitContentTypeId) {
    case 1:{
      const menuFloorData = JSON.parse(sessionStorage.getItem("menuFloorData"))
      const res = menuFloorData.second.filter(
        (item) => parseInt(data.eng.unitId) === item.eng.unitParentId
      );

      if(res[0].eng.unitContentTypeId === 5){
        const resB = store.getCommonDataBoxC.find(
          (item) => item.value === res[0].eng.programModelId
        );

        return{
          isLink: true,
          link: {
            name: resB.text_eng.split(" ").join(""),
            params: { unitId: data[lan]?.unitId },
          },
        }
      }
    }
    case 3:
      return {
        isLink: true,
        link: {
          name: "EditUse",
          params: {
            unitName: data.eng.unitName.split(" ").join(""),
            unitId: data[lan]?.unitId,
          },
        },
      };
    case 4:
      return {
        isLink: true,
        link: {
          name: "EditUse",
          params: {
            unitName: data.eng.unitName.split(" ").join(""),
            unitId: data[lan]?.unitId,
          },
        },
      };
    case 5:
      const res = store.getCommonDataBoxC.find(
        (item) => item.value === data.eng.programModelId
      );
      if (res.value === 2) {
        return {
          isLink: true,
          link: {
            name: "Product",
            params: {
              productName: data.eng.unitName.split(" ").join(""),
              unitId: data[lan]?.unitId,
            },
          },
        };
      } else {
        return {
          isLink: true,
          link: {
            name: res.text_eng.split(" ").join(""),
            params: { unitId: data[lan]?.unitId },
          },
        };
      }
    default:
      return { isLink: false };
  }
};

// 編輯器資料處理
export const editFormat = (data) => {
  if (data) {
    let res = data;
    const loop = () => {
      if (res.search(">&nbsp;<") !== -1) {
        res = res.replace(">&nbsp;<", "><");
        loop();
      }
      if (res.search(">&amp;nbsp;<") !== -1) {
        res = res.replace(">&amp;nbsp;<", "><");
        loop();
      }
    };
    loop();
    return res;
  } else {
    return null;
  }
};
