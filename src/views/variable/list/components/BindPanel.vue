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
            :value="item.id"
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
import { updateEnvPanels, getEnvPanels } from "@/api/variable";
import useLoading from "@/hooks/loading";
import { Message } from "@arco-design/web-vue";
import { getPanelList } from "@/api/panel";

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
  async (newVal, oldVal) => {
    if (newVal) {
      if (newVal.id) {
        form.env_id = newVal.id;
        // 获取面板列表
        await getData();
        // 获取已绑定的面板
        try {
          const { data } = await getEnvPanels(newVal.id);
          form.panel_ids = data.panel_ids || [];
        } catch (err) {
          form.panel_ids = [];
        }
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
    await updateEnvPanels({ ...form });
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
    await handleOk();
  }
  return false;
};
// 获取下拉数据

const getData = async () => { 
  const { data } = await getPanelList({ page: 1, page_size: 100 });
  renderData.value = data.list;
};
</script>
