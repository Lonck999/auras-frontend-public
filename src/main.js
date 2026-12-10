import { createApp } from "vue";
import { createPinia } from 'pinia'
import App from "./App.vue";
import router from "./router";
import axios from "axios";

const app = createApp(App);
app.use(createPinia())
app.use(router);
app.mount("#app");
axios
  .get(
    `${import.meta.url.split("/")[0]}//${import.meta.url.split("/")[2]}/static/urlConfig.json`
  )
  .then((res) => {
    axios.defaults.baseURL = res.data.url; // 直接從public的json檔去抓取
    localStorage.setItem("fileUrl",res.data.fileUrl)
  });