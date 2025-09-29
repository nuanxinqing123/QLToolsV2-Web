import { log } from 'console'; import { log } from 'console'; import chatItemVue
from '@/views/dashboard/monitor/components/chat-item.vue';
<!--
 * @Descripttion: Descripttion
 * @Author: LiLei
 * @Date: 2024-04-26 10:45:33
 * @LastEditors: LiLei
 * @LastEditTime: 2024-05-11 18:39:38
-->
<template>
  <a-modal
    v-model:visible="visibleValue"
    :on-before-ok="handleBeforeOk"
    unmount-on-close
    @cancel="handleCancel"
    width="800"
  >
    <template #title> {{ title }} </template>
    <a-form ref="formRef" :rules="rules" :model="form">
      <a-form-item field="panel_ids" label="面板">
        <a-select
          multiple
          v-model="form.panel_ids"
          placeholder="请选择面板"
          allow-clear
        >
          <a-option
            :value="item.ID"
            v-for="(item, index) in renderData"
            :key="index"
          >
            {{ item.name }}
          </a-option>
        </a-select>
      </a-form-item>
    </a-form>
  </a-modal>
</template>

<script setup>
import { defineEmits, computed, reactive, ref, watch } from "vue";
import { bindPanel } from "@/api/variable";
import useLoading from "@/hooks/loading";
import { Message } from "@arco-design/web-vue";
import { queryAllVariableList } from "@/api/panel";

const { setLoading } = useLoading(true);

const emit = defineEmits(["update:visible", "updateData"]);
const formRef = ref(null);
const props = defineProps({
  popData: {
    type: Object,
    default: () => ({}),
  },
  visible: {
    type: Boolean,
    default: false,
  },
});
const title = ref("绑定面板");
const renderData = ref([]);
const form = reactive({
  env_id: 0,
  panel_ids: [],
});
// 监听popData变化
watch(
  () => props.popData,
  (newVal, oldVal) => {
    if (newVal) {
      if (newVal.ID) {
        form.env_id = newVal.ID;
        const panels = newVal.panels || [];
        form.panel_ids = panels.map((item) => item.ID);
        getData();
      }
    }
  },
  {
    immediate: true,
  }
);

// 双向绑定visible
const visibleValue = computed({
  get() {
    return props.visible;
  },
  set(value) {
    emit("update:visible", value);
  },
});

const handleCancel = () => {
  emit("update:visible", false);
};

const rules = computed(() => {
  return {
    panel_ids: [
      {
        required: true,
        message: "请选择面板",
      },
    ],
  };
});
const handleOk = async () => {
  setLoading(true);
  try {
    await bindPanel({ ...form });
    Message.success("编辑成功");
    handleCancel();
    emit("updateData");
  } catch (err) {
    // you can report use errorHandler or other
  } finally {
    setLoading(false);
  }
};
const handleBeforeOk = async () => {
  const res = await formRef.value.validate();
  if (!res) {
    handleOk();
  }
  return false;
};
// 获取下拉数据

const getData = async () => {
  const { data } = await queryAllVariableList();

  console.log("datadata", data);
  renderData.value = data;
};
</script>
