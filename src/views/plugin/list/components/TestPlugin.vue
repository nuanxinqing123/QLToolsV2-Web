<template>
    <a-modal
        v-model:visible="visibleValue"
        title="测试插件"
        width="900px"
        unmount-on-close
        @cancel="handleCancel"
    >
        <a-form :model="form" :label-col-props="{ span: 4 }" :wrapper-col-props="{ span: 20 }">
            <a-form-item label="脚本内容">
                <a-textarea
                    v-model="form.script_content"
                    placeholder="请输入JavaScript脚本内容"
                    :auto-size="{ minRows: 10, maxRows: 15 }"
                    style="font-family: 'Courier New', monospace;"
                    readonly
                />
            </a-form-item>
            <a-form-item label="测试环境值">
                <a-textarea
                    v-model="form.test_env_value"
                    placeholder="请输入测试用的环境变量值（可选）"
                    :auto-size="{ minRows: 3, maxRows: 5 }"
                />
            </a-form-item>
        </a-form>

        <a-divider>测试结果</a-divider>

        <a-spin :loading="testing" style="width: 100%">
            <div v-if="testResult">
                <a-alert
                    :type="testResult.success ? 'success' : 'error'"
                    :title="testResult.success ? '测试成功' : '测试失败'"
                    style="margin-bottom: 16px"
                >
                    <template #icon>
                        <icon-check-circle v-if="testResult.success" />
                        <icon-close-circle v-else />
                    </template>
                    执行时间: {{ testResult.execution_time }}ms
                </a-alert>

                <a-descriptions
                    :column="1"
                    bordered
                    size="large"
                    :label-style="{ width: '120px' }"
                >
                    <a-descriptions-item label="输出数据">
                        <a-textarea
                            :model-value="testResult.output_data"
                            :auto-size="{ minRows: 5, maxRows: 10 }"
                            readonly
                            style="font-family: 'Courier New', monospace;"
                        />
                    </a-descriptions-item>
                    <a-descriptions-item v-if="testResult.error_message" label="错误信息">
                        <a-textarea
                            :model-value="testResult.error_message"
                            :auto-size="{ minRows: 3, maxRows: 8 }"
                            readonly
                            style="font-family: 'Courier New', monospace; color: #f53f3f;"
                        />
                    </a-descriptions-item>
                </a-descriptions>
            </div>
            <a-empty v-else description="暂无测试结果，请点击测试按钮开始测试" />
        </a-spin>

        <template #footer>
            <a-space>
                <a-button @click="handleCancel">关闭</a-button>
                <a-button type="primary" :loading="testing" @click="handleTest">测试</a-button>
            </a-space>
        </template>
    </a-modal>
</template>

<script setup>
import { defineEmits, computed, reactive, ref, watch } from "vue";
import { testPlugin } from "@/api/plugin";
import { Message } from "@arco-design/web-vue";

const emit = defineEmits(["update:visible"]);

const props = defineProps({
    scriptContent: {
        type: String,
        default: "",
    },
    visible: {
        type: Boolean,
        default: false,
    },
});

const form = reactive({
    script_content: "",
    test_env_value: "",
});

const testing = ref(false);
const testResult = ref(null);

// 监听scriptContent变化
watch(
    () => props.scriptContent,
    (newVal) => {
        form.script_content = newVal || "";
    },
    {
        immediate: true,
    }
);

// 监听visible变化，重置测试结果
watch(
    () => props.visible,
    (newVal) => {
        if (newVal) {
            testResult.value = null;
            form.test_env_value = "";
        }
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

// 执行测试
const handleTest = async () => {
    if (!form.script_content) {
        Message.warning("脚本内容不能为空");
        return false;
    }

    testing.value = true;
    try {
        const { data } = await testPlugin({
            script_content: form.script_content,
            test_env_value: form.test_env_value || undefined,
        });
        
        testResult.value = data;
        
        if (data.success) {
            Message.success("测试执行成功");
        } else {
            Message.error("测试执行失败");
        }
    } catch (err) {
        Message.error("测试请求失败");
    } finally {
        testing.value = false;
    }
};
</script>
