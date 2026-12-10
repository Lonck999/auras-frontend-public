import axios from "axios";

export const apiGetUnitContent = (params) => {
  return axios.get("/Unit/getUnitContentAsync", {
    params: params,
  });
};

export const apiGetUnit = (params) => {
  return axios.get("/Unit/getUnitAsync", {
    params: params,
  });
};