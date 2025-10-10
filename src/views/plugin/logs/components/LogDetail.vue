<template>
    <a-modal
        v-model:visible="visibleValue"
        title="执行日志详情"
        width="900px"
        unmount-on-close
        :footer="false"
        @cancel="handleCancel"
    >
        <a-descriptions
            :column="2"
            bordered
            size="large"
            :label-style="{ width: '150px' }"
        >
            <a-descriptions-item label="日志ID">
                {{ logData.id }}
            </a-descriptions-item>
            <a-descriptions-item label="执行状态">
                <a-tag v-if="logData.execution_status === 'success'" color="green">成功</a-tag>
                <a-tag v-else-if="logData.execution_status === 'failed'" color="red">失败</a-tag>
                <a-tag v-else-if="logData.execution_status === 'timeout'" color="orange">超时</a-tag>
                <span v-else>{{ logData.execution_status }}</span>
            </a-descriptions-item>
            <a-descriptions-item label="插件ID">
                {{ logData.plugin_id }}
            </a-descriptions-item>
            <a-descriptions-item label="插件名称">
                {{ logData.plugin_name }}
            </a-descriptions-item>
            <a-descriptions-item label="环境ID">
                {{ logData.env_id }}
            </a-descriptions-item>
            <a-descriptions-item label="环境名称">
                {{ logData.env_name }}
            </a-descriptions-item>
            <a-descriptions-item label="执行时间">
                {{ logData.execution_time }} 秒
            </a-descriptions-item>
            <a-descriptions-item label="创建时间">
                {{ logData.created_at }}
            </a-descriptions-item>
        </a-descriptions>

        <a-divider>输入数据</a-divider>
        <a-textarea
            :model-value="logData.input_data || '无'"
            :auto-size="{ minRows: 5, maxRows: 10 }"
            readonly
            style="font-family: 'Courier New', monospace;"
        />

        <a-divider>输出数据</a-divider>
        <a-textarea
            :model-value="logData.output_data || '无'"
            :auto-size="{ minRows: 5, maxRows: 10 }"
            readonly
            style="font-family: 'Courier New', monospace;"
        />

        <a-divider v-if="logData.error_message">错误信息</a-divider>
        <a-textarea
            v-if="logData.error_message"
            :model-value="logData.error_message"
            :auto-size="{ minRows: 5, maxRows: 10 }"
            readonly
            style="font-family: 'Courier New', monospace; color: #f53f3f;"
        />
    </a-modal>
</template>

<script setup>
import { defineEmits, computed } from "vue";

const emit = defineEmits(["update:visible"]);

const props = defineProps({
    logData: {
        type: Object,
        default: () => ({}),
    },
    visible: {
        type: Boolean,
        default: false,
    },
});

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
</script>

<style scoped>
:deep(.arco-textarea) {
    font-family: 'Courier New', monospace;
}
</style>
