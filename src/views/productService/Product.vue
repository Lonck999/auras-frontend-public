<script setup>
import { ref, onMounted, watch, computed, nextTick } from "vue";
import PageHeader from "@/views/components/PageHeader.vue";
import PageNav from "@/views/components/PageNav.vue";
import Popup from "@/views/components/Popup.vue";
import { useProgram } from "@/store/program";
import { useRoute } from "vue-router";
import UseSvg from "@/views/components/UseSvg.vue";
import { editFormat } from "@/assets/js";
import { useEditUse } from "@/store/editUse";

const props = defineProps({
  language: {
    type: Number,
  },
});

const language = computed(() => props.language);
const store = useProgram();
const storeEditUse = useEditUse();
const route = useRoute();
const lanType = ref(["tcn", "eng", "scn"]);
const popupData = ref({
  switch: false,
  closeEvent: () => (popupData.value.switch = false),
});
const tab = ref(0);
const product = ref(0);
const moreNow = ref(1);
const photo = ref(0);
const apiData = ref([]);
const apiDataB = ref([]);
const apiDataC = ref([]);
const apiDataD = ref([]);
const productSpecification = ref([]);
const isParent = ref(false);
const showProductInfoBox = ref(0);
const showProductData = ref({})

onMounted(async () => {
  await render();
});

const render = async () => {
  store.resetParams();
  storeEditUse.resetParams();
  storeEditUse.getUnitContentParam.UnitId = parseInt(route.params.unitId);
  store.getProductCategoryParam.unitId = parseInt(route.params.unitId);
  store.getProductParam.unitId = parseInt(route.params.unitId);
  await Promise.all([
    store.getProductCategoryEvent(),
    store.getProductEvent(),
    storeEditUse.getUnitContent(),
  ]);
  
  if (store.getProgramDataBox?.length > 0) {
    apiData.value = store.getProgramDataBox.sort(
      (a, b) => a.sort - b.sort
    );
    isParent.value = false;
  } else {
    apiData.value = storeEditUse.getEditUseDataBox.sort(
      (a, b) => a.sort - b.sort
    );
    isParent.value = true;
  }

  apiDataB.value = store.getProgramDataBoxB.sort(
    (a, b) => a.sort - b.sort
  );

  apiDataC.value = apiDataB.value.filter(
    (data) =>
      data.productCategoryId === apiData.value[tab.value]?.productCategoryId
  );

  showProductData.value = apiDataC.value[product.value]

  createDataD();
  productSpecificationRender();
  if (route.params.focusId) {
    tab.value = parseInt(route.params.focusId);
  }
};

const productSpecificationRender = () => {
  if (apiDataB.value?.length > 0) {
    return (productSpecification.value =
      apiDataB.value[product.value][
        lanType.value[language.value]
      ]?.productSpecification.split("\n"));
  }
};

const productEvent = async (id, isTab, clipId) => {
  let count = 0

  if (clipId >= 0) {
    showProductInfoBox.value = clipId;
    count = count + clipId
  }

  photo.value = 0;

  if (isTab) {
    tab.value = id;
    moreNow.value = 1;
    product.value = 0
    showProductInfoBox.value = 0
  } else {
    product.value = id;
    moreNow.value = id + 1;
    popupData.value.switch = false;
  }
  apiDataC.value = apiDataB.value.filter(
    (data) =>
      data.productCategoryId === apiData.value[tab.value]?.productCategoryId
  );
  showProductData.value = apiDataC.value[(product.value + count*5)]
  createDataD();
  productSpecificationRender();
  if (!isTab) {
    await nextTick(() => {
      if (window.innerWidth > 1023) {
        document
          .querySelector(".productInfoBox")
          .scrollIntoView({ behavior: "smooth" });
      }
    });
  }
};

const createDataD = () => {
  apiDataD.value = [];
  let count = 0;
  apiDataC.value.forEach((item, id) => {
    if (id !== 0) {
      if (id % 5 === 0) {
        apiDataD.value.push([item]);
        count++;
      } else {
        apiDataD.value[count].push(item);
      }
    } else {
      apiDataD.value.push([item]);
    }
  });
};

watch(language, async () => {});
watch(route, async () => {
  if (route.name === "Product") {
    photo.value = 0;
    tab.value = 0;
    product.value = 0;
    await render();
  }
});
</script>

<template>
  <div class="maskBox">
    <PageHeader :language="language" />
    <main class="mainContent" id="pageTop">
      <div class="boxContent">
        <PageNav :language="language" />
        <section>
          <div class="sectionNavBox" v-if="apiData?.length > 0 && !isParent">
            <ul class="sectionNav">
              <li v-for="(item, id) in apiData" :key="id">
                <a
                  href="javascript:;"
                  :class="{ focus: tab === id }"
                  @click="productEvent(id, true)"
                  >{{ item[lanType[language]]?.productCategoryName }}</a
                >
              </li>
            </ul>
            <form class="center">
              <div class="selectBox">
                <label>
                  <select
                    required
                    v-model="tab"
                    @change="productEvent(tab, true)"
                  >
                    <template v-for="(item, id) in apiData" :key="id">
                      <option :value="id">
                        {{ item[lanType[language]]?.productCategoryName }}
                      </option>
                    </template>
                  </select>
                </label>
              </div>
            </form>
          </div>

          <template
            v-if="
              apiDataB?.length === 0 && apiData
                ? !apiData[lanType[language]]?.unitProgramContent
                : null
            "
          >
            <p class="listEmpty">
              {{
                language === 0
                  ? "- 無資料 -"
                  : language === 1
                  ? "- No Data -"
                  : "- 无资料 -"
              }}
            </p>
          </template>
          <template v-else>
            <div
              v-if="apiData?.length > 0"
              class="editUse"
              v-html="
                apiData[tab]
                  ? editFormat(
                      isParent
                        ? apiData[tab][lanType[language]]?.unitContent
                        : apiData[tab][lanType[language]]
                            ?.productCategoryContent
                    )
                  : null
              "
            ></div>
            <template
              v-if="
                apiDataB?.length > 0 && isParent
                  ? apiDataB?.length > 0
                  : apiDataB.find(
                      (data) =>
                        data?.productCategoryId ===
                        apiData[tab]?.productCategoryId
                    )
              "
            >
              <p class="pageTitle hasMore" v-if="apiDataC?.length > 1">
                {{
                  language === 0
                    ? "相關產品"
                    : language === 1
                    ? "Related Products"
                    : "相关产品"
                }}
                <span>
                  ( {{ moreNow }}/{{ apiDataC?.length }}
                  )
                  <a href="javascript:;" @click="popupData.switch = true"
                    >More</a
                  >
                </span>
              </p>
              <template v-for="(clipItem, clipId) in apiDataD" :key="clipId">
                <div
                  class="productInfoBox"
                  v-if="showProductInfoBox === clipId"
                >
                  <div class="productExhibitArea">
                    <div class="productExhibitBox">
                      <div class="imgBox">
                        <div
                          class="imgMain"
                          v-if="
                            showProductData?.productImageFiles?.length > 0
                          "
                        >
                          <template
                            v-for="(item, id) in showProductData
                              ?.productImageFiles"
                            :key="id"
                          >
                            <img
                              :src="item.filePath"
                              alt=""
                              v-if="id === photo"
                            />
                          </template>
                          <div
                            class="box"
                            v-if="
                              showProductData?.productImageFiles?.length > 1
                            "
                          >
                            <a
                              href="javascript:;"
                              :class="{ stop: photo === 0 }"
                              class="leftBtn"
                              @click="photo--"
                              ><UseSvg name="lightBlueArrow"
                            /></a>
                            <a
                              href="javascript:;"
                              :class="{
                                stop:
                                  photo + 1 ===
                                  showProductData?.productImageFiles?.length,
                              }"
                              class="rightBtn"
                              @click="photo++"
                              ><UseSvg name="lightBlueArrow"
                            /></a>
                          </div>
                        </div>
                      </div>
                      <p
                        class="productTitle focus"
                        v-if="
                          showProductData?.unitId
                            ? showProductData[lanType[language]]?.productType
                            : false
                        "
                      >
                        {{
                          showProductData?.unitId
                            ? showProductData[lanType[language]]?.productType
                            : null
                        }}
                      </p>
                      <ul class="infoList org">
                        <li
                          v-if="
                            showProductData?.unitId
                              ? showProductData[lanType[language]]?.tag
                              : false
                          "
                        >
                          <span
                            >{{
                              language === 0
                                ? "標籤"
                                : language === 1
                                ? "Tag"
                                : "标签"
                            }}
                            : </span
                          >{{
                            showProductData?.unitId
                              ? showProductData[lanType[language]]?.tag
                              : null
                          }}
                        </li>
                        <li
                          v-if="
                            showProductData?.unitId
                              ? showProductData[lanType[language]]
                                  ?.productName
                              : false
                          "
                        >
                          <span
                            >{{
                              language === 0
                                ? "商業應用"
                                : language === 1
                                ? "Applications"
                                : "商业应用"
                            }}
                            : </span
                          >{{
                            showProductData?.unitId
                              ? showProductData[lanType[language]]
                                  ?.productName
                              : null
                          }}
                        </li>
                      </ul>
                    </div>
                    <ul class="infoList">
                      <li
                        v-if="
                          showProductData?.unitId
                            ? showProductData[lanType[language]]
                                ?.productCatalog
                            : false
                        "
                      >
                        <span
                          >{{
                            language === 0
                              ? "產品目錄"
                              : language === 1
                              ? "Product Category"
                              : "产品目录"
                          }}
                          : </span
                        >{{
                          showProductData?.unitId
                            ? showProductData[lanType[language]]
                                ?.productCatalog
                            : null
                        }}
                      </li>
                      <li
                        v-if="
                          showProductData?.unitId
                            ? showProductData[lanType[language]]?.productCode
                            : false
                        "
                      >
                        <span
                          >{{
                            language === 0
                              ? "產品序號"
                              : language === 1
                              ? "Serial Number"
                              : "产品序号"
                          }}
                          : </span
                        >{{
                          showProductData?.unitId
                            ? showProductData[lanType[language]]?.productCode
                            : null
                        }}
                      </li>
                      <li class="mb" v-if="productSpecification">
                        <span
                          >{{
                            language === 0
                              ? "產品規格"
                              : language === 1
                              ? "Specification"
                              : "产品规格"
                          }}
                          :
                        </span>
                        <template
                          v-for="(item, id) in productSpecification"
                          :key="id"
                        >
                          <br />
                          {{ item }}
                        </template>
                      </li>
                      <br
                        v-if="
                          showProductData?.unitId
                            ? showProductData[lanType[language]]?.contact
                            : false
                        "
                      />
                      <li
                        v-if="
                          showProductData?.unitId
                            ? showProductData[lanType[language]]?.contact
                            : false
                        "
                      >
                        <span
                          >{{
                            language === 0
                              ? "聯絡窗口"
                              : language === 1
                              ? "Contact Person"
                              : "联络窗口"
                          }}
                          : </span
                        >{{
                          showProductData?.unitId
                            ? showProductData[lanType[language]]?.contact
                            : null
                        }}
                      </li>
                      <li
                        v-if="
                          showProductData?.unitId
                            ? showProductData[lanType[language]]?.email
                            : false
                        "
                      >
                        <span>Email : </span
                        >{{
                          showProductData?.unitId
                            ? showProductData[lanType[language]]?.email
                            : null
                        }}
                      </li>
                    </ul>
                    <ul class="infoList">
                        <li
                          v-if="
                            showProductData?.unitId
                              ? showProductData[lanType[language]]?.tag
                              : false
                          "
                        >
                          <span
                            >{{
                              language === 0
                                ? "標籤"
                                : language === 1
                                ? "Tag"
                                : "标签"
                            }}
                            : </span
                          >{{
                            showProductData?.unitId
                              ? showProductData[lanType[language]]?.tag
                              : null
                          }}
                        </li>
                        <li
                          v-if="
                            showProductData?.unitId
                              ? showProductData[lanType[language]]
                                  ?.productName
                              : false
                          "
                        >
                          <span
                            >{{
                              language === 0
                                ? "商業應用"
                                : language === 1
                                ? "Applications"
                                : "商业应用"
                            }}
                            : </span
                          >{{
                            showProductData?.unitId
                              ? showProductData[lanType[language]]
                                  ?.productName
                              : null
                          }}
                        </li>
                      </ul>
                  </div>
                  <p
                    class="info editUse"
                    v-html="
                      showProductData?.unitId
                        ? editFormat(
                            showProductData[lanType[language]]?.productContent
                          )
                        : null
                    "
                  ></p>
                </div>
                <ul class="productBox">
                  <template v-for="(item, id) in clipItem" :key="id">
                    <li
                      :class="{
                        focus: product === id && showProductInfoBox === clipId,
                      }"
                      v-if="
                        item?.productCategoryId ===
                        apiData[tab]?.productCategoryId
                      "
                    >
                      <a
                        href="javascript:;"
                        @click="productEvent(id, false, clipId)"
                      >
                        <span class="imgBox">
                          <img
                            v-if="item.productImageFiles?.length > 0"
                            :src="item.productImageFiles[0]?.filePath"
                            alt=""
                          />
                        </span>
                        <p class="productTitle">
                          {{ item[lanType[language]]?.productCode }}
                        </p>
                      </a>
                    </li>
                  </template>
                </ul>
              </template>
            </template>
          </template>
        </section>
      </div>
    </main>
  </div>
  <Popup
    :popupTitle="
      language === 0
        ? '相關產品'
        : language === 1
        ? 'Related Products'
        : '相关产品'
    "
    :position="'center'"
    :showClose="true"
    :isFocus="popupData.switch"
    @closeEvent="popupData.closeEvent"
  >
    <ul class="productBox">
      <template v-for="(item, id) in apiDataC" :key="id">
        <li
          :class="{ focus: product === id }"
          v-if="item?.productCategoryId === apiData[tab]?.productCategoryId"
        >
          <a href="javascript:;" @click="productEvent(id, false)">
            <span class="imgBox">
              <img
                v-if="item.productImageFiles?.length > 0"
                :src="item.productImageFiles[0]?.filePath"
                alt=""
              />
            </span>
            <p class="productTitle">
              {{ item[lanType[language]]?.productCode }}
            </p>
          </a>
        </li>
      </template>
    </ul>
  </Popup>
</template>

<style scoped lang="scss" src="@/assets/style/productService.scss"></style>
<style lang="scss">
.imgMain a svg g {
  opacity: 1;
}

.stop {
  pointer-events: none;

  svg {
    display: none;
  }
}

.popupBox {
  width: 350px;

  @include rwd767 {
    width: 100%;
  }
}
</style>
