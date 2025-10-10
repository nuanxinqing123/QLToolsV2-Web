<template>
    <a-modal
        v-model:visible="visibleValue"
        :on-before-ok="handleBeforeOk"
        unmount-on-close
        @cancel="handleCancel"
    >
        <template #title> {{ title }} </template>
        <a-form ref="formRef" :rules="rules" :model="form">
            <a-form-item field="name" label="名称" validate-trigger="blur">
                <a-input v-model="form.name" placeholder="请输入名称" />
            </a-form-item>
            <a-form-item field="remarks" label="备注">
                <a-input v-model="form.remarks" placeholder="请输入备注" />
            </a-form-item>
            <a-form-item field="quantity" label="负载数量">
                <a-input-number
                    v-model="form.quantity"
                    placeholder="请输入负载数量（填写负数则不限制数量）"
                />
            </a-form-item>
            <a-form-item field="regex" label="匹配正则">
                <a-input v-model="form.regex" placeholder="请输入匹配正则" />
            </a-form-item>
            <a-form-item field="mode" label="模式">
                <a-select
                    v-model="form.mode"
                    placeholder="请选择模式"
                    allow-clear
                >
                    <a-option :value="1">新建模式</a-option>
                    <a-option :value="3">更新模式</a-option>
                </a-select>
            </a-form-item>
            <a-form-item
                v-if="form.mode === 3"
                field="regex_update"
                label="匹配正则"
            >
                <a-input
                    v-model="form.regex_update"
                    placeholder="请输入匹配正则"
                />
            </a-form-item>
            <a-form-item field="enable_key" label="是否启用KEY">
                <a-switch v-model="form.enable_key" />
            </a-form-item>
            <a-form-item
                v-if="form.enable_key"
                field="cdk_limit"
                label="消耗额度"
            >
                <a-input-number
                    v-model="form.cdk_limit"
                    placeholder="请输入消耗额度"
                    :min="0"
                />
            </a-form-item>
            <a-form-item field="is_enable" label="是否启用">
                <a-switch v-model="form.is_enable" />
            </a-form-item>
            <a-form-item field="is_auto_env_enable" label="自动启用">
                <a-switch v-model="form.is_auto_env_enable" />
            </a-form-item>
            <a-form-item field="is_prompt" label="是否提示">
                <a-switch v-model="form.is_prompt" />
            </a-form-item>
            <a-form-item
                field="prompt_level"
                label="提示等级"
                v-if="form.is_prompt"
            >
                <a-select
                    v-model="form.prompt_level"
                    placeholder="请选择提示等级"
                    allow-clear
                >
                    <a-option value="info"> info </a-option>
                    <a-option value="warn"> warning </a-option>
                    <a-option value="error"> error </a-option>
                </a-select>
            </a-form-item>
            <a-form-item
                field="prompt_content"
                label="提示内容"
                v-if="form.is_prompt"
            >
<!--                <a-input-->
<!--                    v-model="form.prompt_content"-->
<!--                    placeholder="请输入提示内容"-->
<!--                />-->
              <div style="border: 1px solid #ccc">
                <Toolbar
                    style="border-bottom: 1px solid #ccc"
                    :editor="editorRef"
                    :defaultConfig="toolbarConfig"
                    :mode="mode"
                />
                <Editor
                    style="height: 500px; overflow-y: hidden;"
                    v-model="form.prompt_content"
                    :defaultConfig="editorConfig"
                    :mode="mode"
                    @onCreated="handleCreated"
                />
              </div>
            </a-form-item>
        </a-form>
    </a-modal>
</template>

<script setup>
import '@wangeditor/editor/dist/css/style.css' // 引入 css

import { Editor, Toolbar } from '@wangeditor/editor-for-vue'
import { defineEmits, computed, reactive, ref, watch, onBeforeUnmount, shallowRef } from "vue";
import { addEnv, updateEnv } from "@/api/variable";
import useLoading from "@/hooks/loading";
import { Message } from "@arco-design/web-vue";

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
const title = ref("");
const form = reactive({
    name: "",
    remarks: "",
    quantity: 1,
    cdk_limit: 0,
    regex: "",
    mode: 1,
    regex_update: "",
    enable_key: false,
    is_enable: false,
    is_auto_env_enable: false,
    is_prompt: false,
    prompt_level: "info",
    prompt_content: "",
});
const mode = ref('simple')
// 监听popData变化
watch(
    () => props.popData,
    (newVal, oldVal) => {
        if (newVal) {
            if (newVal.id) {
                title.value = "编辑变量";
                form.name = newVal.name || "";
                form.remarks = newVal.remarks || "";
                form.quantity = newVal.quantity || 1;
                form.cdk_limit = newVal.cdk_limit || 0;
                form.regex = newVal.regex || "";
                form.mode = newVal.mode || 1;
                form.regex_update = newVal.regex_update || "";
                form.enable_key = newVal.enable_key;
                form.is_enable = newVal.is_enable;
                form.is_auto_env_enable = newVal.is_auto_env_enable || false;
                form.id = newVal.id;
                form.is_prompt = newVal.is_prompt || false;
                form.prompt_level = newVal.prompt_level || "";
                form.prompt_content = newVal.prompt_content || "";
            } else {
                title.value = "创建变量";
                form.name = "";
                form.remarks = "";
                form.quantity = 1;
                form.cdk_limit = 0;
                form.regex = "";
                form.mode = 1;
                form.regex_update = "";
                form.enable_key = false;
                form.is_enable = false;
                form.is_auto_env_enable = false;
                form.is_prompt = false;
                form.prompt_level = "info";
                form.prompt_content = "";
                delete form.id;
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
        name: [
            {
                required: true,
                message: "请输入名称",
            },
        ],
        quantity: [
            {
                required: true,
                message: "请输入负载数量",
            },
            {
                validator: (value, callback) => {
                    if (value === "0" || value === 0) {
                        callback("负载数量不能等于0");
                    } else {
                        callback();
                    }
                },
            },
        ],
        cdk_limit: [
            {
                required: true,
                message: "请输入单次消耗卡密额度",
            },
        ],
        mode: [
            {
                required: true,
                message: "请选择模式",
            },
        ],
    };
});
const handleOk = async () => {
    setLoading(true);
    try {
        if (form.id) {
            await updateEnv({ ...form });
            Message.success("编辑成功");
        } else {
            await addEnv({ ...form });
            Message.success("新增成功");
        }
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

// 编辑器实例，必须用 shallowRef
const editorRef = shallowRef()

const toolbarConfig = {}
const editorConfig = { placeholder: '请输入内容...' }

// 组件销毁时，也及时销毁编辑器
onBeforeUnmount(() => {
  const editor = editorRef.value
  if (editor == null) return
  editor.destroy()
})

const handleCreated = (editor) => {
  editorRef.value = editor // 记录 editor 实例，重要！
}

</script>
