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
import { Message } from "@arco-design/web-vue";
import Footer from '@/components/footer/index.vue';

const formRef = ref(null);
const form = reactive({
    name: "", // 变量名
    value: "", // 变量值
    remark: "", //备注
    key: "", //卡密
});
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
        // 保存key为缓存
        localStorage.setItem("key", values.key);
        Message.success("新增成功");
    }
    console.log("values:", values, "\nerrors:", errors);
};
</script>
