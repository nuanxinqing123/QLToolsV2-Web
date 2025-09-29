<template>
  <div>
    <HomePage />
  </div>
  <!--    内容结束-->
  <br><br>
  <div>
    <FooterCom />
  </div>
</template>

<script>
import HomePage from "@/components/home_page/HomePage";
import FooterCom from "@/components/Footer";

export default {
  name: "IndexView",
  components: {
    HomePage,
    FooterCom,
  }
}
</script>
