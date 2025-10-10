<template>
    <a-modal
        v-model:visible="visibleValue"
        :on-before-ok="handleBeforeOk"
        unmount-on-close
        width="800px"
        @cancel="handleCancel"
    >
        <template #title> {{ title }} </template>
        <a-form ref="formRef" :rules="rules" :model="form" :label-col-props="{ span: 6 }" :wrapper-col-props="{ span: 18 }">
            <a-form-item field="name" label="插件名称" validate-trigger="blur">
                <a-input v-model="form.name" placeholder="请输入插件名称" />
            </a-form-item>
            <a-form-item field="description" label="插件描述">
                <a-textarea v-model="form.description" placeholder="请输入插件描述" :auto-size="{ minRows: 2, maxRows: 4 }" />
            </a-form-item>
            <a-form-item field="author" label="作者">
                <a-input v-model="form.author" placeholder="请输入作者名称" />
            </a-form-item>
            <a-form-item field="version" label="版本号" validate-trigger="blur">
                <a-input v-model="form.version" placeholder="例如: 1.0.0" />
            </a-form-item>
            <a-form-item field="trigger_event" label="触发事件" validate-trigger="blur">
                <a-select v-model="form.trigger_event" placeholder="请选择触发事件">
                    <a-option value="before_update">更新前</a-option>
                    <a-option value="after_update">更新后</a-option>
                    <a-option value="before_delete">删除前</a-option>
                    <a-option value="after_delete">删除后</a-option>
                </a-select>
            </a-form-item>
            <a-form-item field="priority" label="优先级">
                <a-input-number
                    v-model="form.priority"
                    placeholder="数值越大优先级越高"
                    :min="0"
                    :max="100"
                />
            </a-form-item>
            <a-form-item field="execution_timeout" label="超时时间(秒)">
                <a-input-number
                    v-model="form.execution_timeout"
                    placeholder="插件执行超时时间"
                    :min="1"
                    :max="300"
                />
            </a-form-item>
            <a-form-item field="script_content" label="脚本内容" validate-trigger="blur">
                <CodePreview
                    :model-value="form.script_content"
                    :height="300"
                    :show-edit-button="true"
                    @edit="handleOpenEditor"
                />
            </a-form-item>
            <a-form-item field="is_enable" label="是否启用">
                <a-switch v-model="form.is_enable" />
            </a-form-item>
        </a-form>
    </a-modal>
    
    <!-- 代码编辑器弹窗 -->
    <CodeEditorModal
        v-model:visible="editorVisible"
        v-model:model-value="form.script_content"
        title="编辑 JavaScript 脚本"
        @save="handleCodeSave"
    />
</template>

<script setup>
import { defineEmits, computed, reactive, ref, watch } from "vue";
import { createPlugin, updatePlugin } from "@/api/plugin";
import useLoading from "@/hooks/loading";
import { Message } from "@arco-design/web-vue";
import CodePreview from "@/components/code-editor/CodePreview.vue";
import CodeEditorModal from "@/components/code-editor/CodeEditorModal.vue";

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
const editorVisible = ref(false); // 控制代码编辑器弹窗显示

const form = reactive({
    name: "",
    description: "",
    author: "",
    version: "",
    script_content: "",
    trigger_event: "",
    priority: 10,
    execution_timeout: 30,
    is_enable: true,
});

// 监听popData变化，用于编辑时填充表单
watch(
    () => props.popData,
    (newVal) => {
        if (newVal) {
            if (newVal.id) {
                // 编辑模式
                title.value = "编辑插件";
                form.id = newVal.id;
                form.name = newVal.name || "";
                form.description = newVal.description || "";
                form.author = newVal.author || "";
                form.version = newVal.version || "";
                form.script_content = newVal.script_content || "";
                form.trigger_event = newVal.trigger_event || "";
                form.priority = newVal.priority || 10;
                form.execution_timeout = newVal.execution_timeout || 30;
                form.is_enable = newVal.is_enable !== undefined ? newVal.is_enable : true;
            } else {
                // 新建模式
                title.value = "创建插件";
                form.name = "";
                form.description = "";
                form.author = "";
                form.version = "1.0.0";
                form.script_content = "";
                form.trigger_event = "";
                form.priority = 10;
                form.execution_timeout = 30;
                form.is_enable = true;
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

// 表单验证规则
const rules = computed(() => {
    return {
        name: [
            {
                required: true,
                message: "请输入插件名称",
            },
        ],
        version: [
            {
                required: true,
                message: "请输入版本号",
            },
        ],
        script_content: [
            {
                required: true,
                message: "请输入脚本内容",
            },
        ],
        trigger_event: [
            {
                required: true,
                message: "请选择触发事件",
            },
        ],
    };
});

// 提交处理
const handleOk = async () => {
    setLoading(true);
    try {
        if (form.id) {
            // 更新插件
            await updatePlugin({ ...form });
            Message.success("编辑成功");
        } else {
            // 创建插件
            await createPlugin({ ...form });
            Message.success("创建成功");
        }
        handleCancel();
        emit("updateData");
    } catch (err) {
        Message.error(form.id ? "编辑失败" : "创建失败");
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

// 打开代码编辑器
const handleOpenEditor = () => {
    editorVisible.value = true;
};

// 保存代码
const handleCodeSave = (code) => {
    form.script_content = code;
    Message.success("代码已更新");
};
</script>

<style scoped>
:deep(.arco-textarea) {
    font-family: 'Courier New', monospace;
}
</style>
