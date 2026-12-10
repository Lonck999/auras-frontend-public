<script setup>
import { ref, onMounted, watch, computed, onUnmounted } from "vue";
import PageHeader from "@/views/components/PageHeader.vue";
import PageNav from "@/views/components/PageNav.vue";
import PicCode from "@/views/components/PicCode.vue";
import { useProgram } from "@/store/program";
import { useCommon } from "@/store/common";
import { storeToRefs } from "pinia";
import { Form, Field } from "vee-validate";
import * as Yup from "yup";

const props = defineProps({
  language: {
    type: Number,
  },
});
const language = computed(() => props.language);
const checkCodeRef = ref(null);
const contact_form = ref(null);
const isLoading = ref(false);

const storeProgram = useProgram();
const { postContact } = storeProgram;
const { postContactParam: paramPost } = storeToRefs(storeProgram);

const storeCommon = useCommon();
const { getDropDownEmailType } = storeCommon;
const { getCommonDataBoxE: resultCommon } = storeToRefs(storeCommon);

onMounted(async () => {
  await getDropDownEmailType();
});
onUnmounted(() => {
  // contact_form.value.resetForm();
});

// vee-validate
const schema = Yup.object().shape({
  userName: Yup.string().required(
    "此為必填欄位,This is a required field,此为必填栏位"
  ),
  company: Yup.string().required(
    "此為必填欄位,This is a required field,此为必填栏位"
  ),
  department: Yup.string().required(
    "此為必填欄位,This is a required field,此为必填栏位"
  ),
  userEmail: Yup.string()
    .required("此為必填欄位,This is a required field,此为必填栏位")
    .email("不符合電子信箱格式,Invalid email format,不符合电子邮件格式"),
  userPhone: Yup.string().required(
    "此為必填欄位,This is a required field,此为必填栏位"
  ),
  userContent: Yup.string().required(
    "此為必填欄位,This is a required field,此为必填栏位"
  ),
  emailType: Yup.string().required(
    "此為必填欄位,This is a required field,此为必填栏位"
  ),
  verifyNumber: Yup.string()
    .required("此為必填欄位,This is a required field,此为必填栏位")
    .test("codeCheck", "驗證碼錯誤,Incorrect CAPTCHA,验证码错误", (value) => {
      return value === checkCodeRef.value.imgCode;
    }),
});

const formSubmit = async (value) => {
  isLoading.value = true;
  await postContact();
  const submitMessage = "表單發送成功,Submission successful!,表单提交成功";
  window.alert(submitMessage.split(",")[language.value]);
  checkCodeRef.value.handleDraw(); //重新繪製圖形驗證
  contact_form.value.resetForm(); //重置表單(包含錯誤訊息)
  isLoading.value = false;
};

const onInvalidSubmit = () => {
  const targets = document.querySelectorAll(".errorType");
  const target = targets[0];
  const targetParent = targets[0].parentNode;
  const targetParentHeight =
    targetParent.getBoundingClientRect().top + window.scrollY;

  if (target) {
    window.scroll({
      top: targetParentHeight,
      behavior: "smooth",
    });
  }
};

const resetForm = () => {
  checkCodeRef.value.handleDraw(); //重新繪製圖形驗證
  contact_form.value.resetForm(); //重置表單(包含錯誤訊息)
};

watch(language, async () => {});
</script>

<template>
  <div class="maskBox">
    <PageHeader :language="language" />
    <main class="mainContent">
      <div class="boxContent">
        <PageNav :language="language" />
        <section>
          <div class="pageTitleBox">
            <h2>
              {{
                language === 0
                  ? "聯絡我們"
                  : language === 1
                  ? "Contact"
                  : "联系我们"
              }}
              <p>
                {{
                  language === 0
                    ? "(以下欄位皆為必填)"
                    : language === 1
                    ? "All fields are required"
                    : "(以下栏位皆为必填)"
                }}
              </p>
            </h2>
          </div>

          <Form
            ref="contact_form"
            class="inputForm"
            id="contact_form"
            name="contact_form"
            @submit="formSubmit"
            @invalid-submit="onInvalidSubmit"
            :validation-schema="schema"
            v-slot="{ errors }"
            autocomplete="off"
          >
            <label for="" class="textBox">
              <span class="title">
                {{ language === 0 ? "姓名" : language === 1 ? "Name" : "姓名" }}
              </span>
              <Field
                type="text"
                required
                v-model.trim="paramPost.contactName"
                name="userName"
              />
              <span v-if="errors.userName" class="errorType">
                {{ errors.userName.split(",")[language] }}
              </span>
            </label>
            <label for="" class="textBox">
              <span class="title">
                {{ language === 0 ? "公司名" : language === 1 ? "Company" : "公司名" }}
              </span>
              <Field
                type="text"
                required
                v-model.trim="paramPost.company"
                name="company"
              />
              <span v-if="errors.company" class="errorType">
                {{ errors.company.split(",")[language] }}
              </span>
            </label>
            <label for="" class="textBox">
              <span class="title">
                {{ language === 0 ? "部門別" : language === 1 ? "Department" : "部門別" }}
              </span>
              <Field
                type="text"
                required
                v-model.trim="paramPost.department"
                name="department"
              />
              <span v-if="errors.department" class="errorType">
                {{ errors.department.split(",")[language] }}
              </span>
            </label>
            <label for="" class="textBox">
              <span class="title">
                {{
                  language === 0
                    ? "電子信箱"
                    : language === 1
                    ? "Email"
                    : "电子邮件"
                }}
              </span>
              <Field
                type="email"
                required
                placeholder="EX: email@example.com"
                v-model.trim="paramPost.email"
                name="userEmail"
              />
              <span v-if="errors.userEmail" class="errorType">
                {{ errors.userEmail.split(",")[language] }}
              </span>
            </label>
            <label for="" class="textBox">
              <span class="title">
                {{
                  language === 0
                    ? "聯絡電話"
                    : language === 1
                    ? "Phone Number"
                    : "联系电话"
                }}
              </span>
              <Field
                type="tel"
                required
                placeholder="EX: +886-2-1234-5678"
                v-model.trim="paramPost.phone"
                name="userPhone"
              />
              <span v-if="errors.userPhone" class="errorType">
                {{ errors.userPhone.split(",")[language] }}
              </span>
            </label>
            <div class="radioArea">
              <span class="title">
                {{
                  language === 0
                    ? "信件類別"
                    : language === 1
                    ? "Email Category"
                    : "信件类别"
                }}
              </span>
              <div class="radioBox">
                <template v-for="data in resultCommon" :key="data?.value">
                  <label>
                    <Field
                      type="radio"
                      required
                      v-model="paramPost.emailType"
                      :value="data?.value"
                      name="emailType"
                    />
                    <b></b>
                    {{
                      language === 0
                        ? data?.text_tcn
                        : language === 1
                        ? data?.text_eng
                        : data?.text_scn
                    }}
                  </label>
                </template>
              </div>
              <span v-if="errors.emailType" class="errorType">
                {{ errors.emailType.split(",")[language] }}
              </span>
            </div>
            <label for="" class="textBox">
              <span class="title">
                {{
                  language === 0 ? "內容" : language === 1 ? "Message" : "内容"
                }}
              </span>
              <Field
                as="textarea"
                required
                v-model.trim="paramPost.content"
                name="userContent"
              />
              <span v-if="errors.userContent" class="errorType">
                {{ errors.userContent.split(",")[language] }}
              </span>
            </label>
            <label for="" class="textBox">
              <span class="title">
                {{
                  language === 0
                    ? "驗證碼"
                    : language === 1
                    ? "CAPTCHA"
                    : "验证码"
                }}
              </span>
              <div class="verifyBox">
                <Field
                  type="text"
                  required
                  :placeholder="
                    language === 0
                      ? '請輸入圖中數字'
                      : language === 1
                      ? 'Enter the numbers'
                      : '请输入图中数字'
                  "
                  name="verifyNumber"
                />
                <PicCode ref="checkCodeRef" />
              </div>
              <span v-if="errors.verifyNumber" class="errorType">
                {{ errors.verifyNumber.split(",")[language] }}
              </span>
            </label>
          </Form>

          <div class="btnBox input">
            <button
              type="submit"
              form="contact_form"
              class="btn"
              :class="{ disabled: isLoading }"
            >
              {{ language === 0 ? "送出" : language === 1 ? "Submit" : "提交" }}
            </button>
            <a
              href="javascript:;"
              class="btn gray"
              @click="resetForm"
              :class="{ disabled: isLoading }"
            >
              {{ language === 0 ? "重填" : language === 1 ? "Reset" : "重置" }}
            </a>
          </div>
        </section>
      </div>
    </main>
  </div>
</template>
