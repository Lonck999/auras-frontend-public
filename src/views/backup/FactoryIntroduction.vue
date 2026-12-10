<script setup>
import { ref, onMounted } from "vue";
import PageHeader from "@/views/components/PageHeader.vue";
import PageNav from "@/views/components/PageNav.vue";
</script>

<template>
  <div class="maskBox">
    <PageHeader  :language="language" />
    <main class="mainContent">
      <div class="boxContent">
        <PageNav :language="language" />
        <section>
          <div class="factoryBox">
            <div class="factory">
              <div class="imgBox">
                <img
                  src="@/assets/image/about/factoryIntroduction_01.png"
                  alt=""
                />
                <p class="title">臺灣 - 雙鴻科技</p>
              </div>
              <ul>
                <li>電話 : (02)8990-1653</li>
                <li>傳真 : (02)8990-4129</li>
                <li>地址 : (242)新北市新莊區五股工業區五權三路六號 三樓</li>
                <li class="email">E-mail : user@example.com</li>
              </ul>
            </div>
            <div class="factory">
              <div class="imgBox">
                <img
                  src="@/assets/image/about/factoryIntroduction_02.png"
                  alt=""
                />
                <p class="title">昆山 - 雙鴻科技</p>
              </div>
              <ul>
                <li>電話 : (512)5770-808​</li>
                <li>
                  傳真 : (512)5770-1177<br>
                  / (512)5772-3938(一廠)<br>
                  / (512)5772-3003(二廠)
                </li>
                <li>地址 : (215300)江蘇省昆山市出口加工區B區中央大 道46號</li>
                <li class="email">E-mail : user@example.com</li>
              </ul>
            </div>
            <div class="factory">
              <div class="imgBox">
                <img
                  src="@/assets/image/about/factoryIntroduction_03.png"
                  alt=""
                />
                <p class="title">廣州 - 澤鴻科技, 霈鴻科技</p>
              </div>
              <ul>
                <li>電話 : 86-20-8207-5980</li>
                <li>傳真 : 86-20-8207-5931</li>
                <li>
                  地址 :(510663) 廣州市高新技術產業開發區科學城 科珠路202號
                </li>
                <li class="email">E-mail : user@example.com</li>
              </ul>
            </div>
            <div class="factory">
              <div class="imgBox">
                <img
                  src="@/assets/image/about/factoryIntroduction_04.png"
                  alt=""
                />
                <p class="title">重慶 - 春鴻科技</p>
              </div>
              <ul>
                <li>電話 : 023-65743558</li>
                <li>傳真 : 023-65747778</li>
                <li>地址 : (401329 )重慶市九龍坡區金鳳鎮鳳儀路5號</li>
                <li class="email">E-mail : user@example.com</li>
              </ul>
            </div>
            <div class="factory">
              <div class="imgBox fat">
                <img
                  src="@/assets/image/about/factoryIntroduction_05.png"
                  alt=""
                />
                <p class="title">合肥 - 維鴻電子科技</p>
              </div>
              <ul>
                <li>電話 : 0551-62552228</li>
                <li>傳真 : 0551-62552228</li>
                <li>
                  地址 : (230000) 安徽省合肥市經開區錦銹大道天門 湖工業園1#3樓
                </li>
                <li class="email">E-mail : user@example.com</li>
              </ul>
            </div>
            <div class="factory">
              <div class="imgBox fat">
                <img
                  src="@/assets/image/about/factoryIntroduction_06.png"
                  alt=""
                />
                <p class="title">
                  泰國 - 泰鴻科技
                  <br />
                  บริษัท ไทย-ฮอง เทคโนโลยี จำกัด
                </p>
              </div>
              <ul>
                <li>電話 : 02-105-3390</li>
                <li>傳真 : 02-105-3393</li>
                <li>
                  地址 : No.216 หมู่ที่ 4 ตำบลแพรกษา อำเภอเมือง สมุทรปราการ
                  จังหวัดสมุทรปราการ 10280
                </li>
                <li class="email">E-mail : user@example.com</li>
              </ul>
            </div>
          </div>
        </section>
      </div>
    </main>
  </div>
</template>

<style scoped lang="scss" src="@/assets/style/about.scss"></style>
