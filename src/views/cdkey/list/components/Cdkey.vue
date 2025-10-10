<template>
    <a-modal
        v-model:visible="visibleValue"
        :on-before-ok="handleBeforeOk"
        unmount-on-close
        @cancel="handleCancel"
    >
        <template #title> 卡密列表 </template>
        <a-list :max-height="240">
            <a-list-item v-for="(item, index) of listData" :key="index">{{
                item
            }}</a-list-item>
        </a-list>
    </a-modal>
</template>

<script setup>
import { defineEmits, computed } from 'vue';

const emit = defineEmits(['update:visible', 'updateData']);
const props = defineProps({
    listData: {
        type: Array,
        default: () => {
            return [];
        },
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
        emit('update:visible', value);
    },
});

const handleCancel = () => {
    emit('update:visible', false);
};

const handleOk = async () => {
    handleCancel();
};
const handleBeforeOk = async () => {
    await handleOk();
    return false;
};
</script>
