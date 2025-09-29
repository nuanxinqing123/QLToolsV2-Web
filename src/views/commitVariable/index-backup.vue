<template>
  <div id="bgs">
    <div class="flex align-items">
      <a-card :style="{ width: '960px', marginTop: '10%' }" title="变量提交">
        <a-form
            ref="formRef"
            :rules="rules"
            :model="form"
            @submit="handleSubmit"
        >
          <a-form-item
              field="name"
              label="变量名"
              validate-trigger="blur"
          >
            <a-input v-model="form.name" placeholder="请输入变量名称" />
          </a-form-item>
          <a-form-item field="value" label="变量值">
            <a-input v-model="form.value" placeholder="请输入变量值" />
          </a-form-item>
          <a-form-item field="key" label="卡密">
            <a-textarea v-model="form.key" placeholder="请输入卡密" />
          </a-form-item>
          <a-form-item field="remark" label="备注">
            <a-input v-model="form.remark" placeholder="请输入备注" />
          </a-form-item>
          <a-form-item>
            <a-button html-type="submit">提交</a-button>
          </a-form-item>
        </a-form>
      </a-card>
    </div>
    <div class="footer">
      <Footer />
    </div>
  </div>
</template>

<script setup>
import { computed, reactive, ref } from "vue";
import useLoading from "@/hooks/loading";
import { Message } from "@arco-design/web-vue";
import { submitService } from "@/api/service";
import Footer from '@/components/footer/index.vue';

const { setLoading } = useLoading(true);

const formRef = ref(null);
const title = ref("");
const form = reactive({
    name: "", // 变量名
    value: "", // 变量值
    remark: "", //备注
    key: "", //卡密
});

const handleCancel = () => {
    emit("update:visible", false);
};

const rules = computed(() => {
    return {
        name: [
            {
                required: true,
                message: "请输入名称",
            },
        ],
        value: [
            {
                required: true,
                message: "请输入变量值",
            },
        ],
        key: [
            {
                required: false,
                message: "请输入卡密",
            },
        ],
    };
});
const handleSubmit = async ({ values, errors }) => {
    if (!errors) {
        await submitService({ ...values });
        // 保存key为缓存
        localStorage.setItem("key", values.key);
        Message.success("新增成功");
    }
    console.log("values:", values, "\nerrors:", errors);
};
</script>


<!--<style style="scss">-->
<!--/* .page-commit {-->
<!--    height: 100vh;-->
<!--} */-->
<!--* {-->
<!--  margin: 0;-->
<!--  padding: 0;-->
<!--  box-sizing: border-box;-->
<!--  background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 1600 900'%3E%3Cpolygon fill='%23f6c5d3' points='957 450 539 900 1396 900'/%3E%3Cpolygon fill='%237b8aca' points='957 450 872.9 900 1396 900'/%3E%3Cpolygon fill='%23ecc7e1' points='-60 900 398 662 816 900'/%3E%3Cpolygon fill='%237491d0' points='337 900 398 662 816 900'/%3E%3Cpolygon fill='%23d9c6eb' points='1203 546 1552 900 876 900'/%3E%3Cpolygon fill='%236792cc' points='1203 546 1552 900 1162 900'/%3E%3Cpolygon fill='%23c4caf3' points='641 695 886 900 367 900'/%3E%3Cpolygon fill='%236caae6' points='587 900 641 695 886 900'/%3E%3Cpolygon fill='%23afd3f5' points='1710 900 1401 632 1096 900'/%3E%3Cpolygon fill='%2374bef4' points='1710 900 1401 632 1365 900'/%3E%3Cpolygon fill='%239ddcfa' points='1210 900 971 687 725 900'/%3E%3Cpolygon fill='%2369c3f8' points='943 900 1210 900 971 687'/%3E%3C/svg%3E");-->
<!--  background-attachment:fixed;-->
<!--  background-size:cover;-->
<!--  background-color:rgba(255,255,255,.6);-->
<!--  /* 下拉框的boredr选中boder效果删除 仅仅保留选中字体颜色差异 */-->
<!--  &#45;&#45;color-border:none;-->
<!--}-->
<!--</style>-->
