<!--
 * @Descripttion: Descripttion
 * @Author: LiLei
 * @Date: 2024-04-26 10:45:33
 * @LastEditors: LiLei
 * @LastEditTime: 2024-05-11 16:53:26
-->
<template>
    <a-modal
        width="800"
        v-model:visible="visibleValue"
        :on-before-ok="handleBeforeOk"
        unmount-on-close
        @cancel="handleCancel"
    >
        <template #title> {{ title }} </template>
        <a-form ref="formRef" :rules="rules" :model="form">
            <a-form-item field="name" label="变量名" validate-trigger="blur">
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
        </a-form>
    </a-modal>
</template>

<script setup>
import { defineEmits, computed, reactive, ref, watch } from 'vue';
import useLoading from '@/hooks/loading';
import { Message } from '@arco-design/web-vue';
import { submitVariable } from '@/api/service';

const { setLoading } = useLoading(true);

const emit = defineEmits(['update:visible', 'updateData']);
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
const title = ref('');
const form = reactive({
    name: '', // 变量名
    value: '', // 变量值
    remark: '', //备注
    key: '', //卡密
});
// 监听popData变化
watch(
    () => props.popData,
    (newVal, oldVal) => {
        if (newVal) {
            console.log(1111, newVal);
            if (newVal.ID) {
                title.value = '编辑服务';
                form.name = newVal.name || '';
                form.value = newVal.value || '';
                form.remark = newVal.remarks || '';
                form.key = newVal.key || '';
            } else {
                title.value = '新增服务';
                form.name = '';
                form.value = '';
                form.remark = '';
                form.key = '';
                delete form.ID;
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
        emit('update:visible', value);
    },
});

const handleCancel = () => {
    emit('update:visible', false);
};

const rules = computed(() => {
    return {
        name: [
            {
                required: true,
                message: '请输入名称',
            },
        ],
        value: [
            {
                required: true,
                message: '请输入变量值',
            },
        ],
        key: [
            {
                required: true,
                message: '请输入卡密',
            },
        ],
    };
});
const handleOk = async () => {
    setLoading(true);
    try {
        if (form.ID) {
            await submitVariable({ ...form });
            Message.success('编辑成功');
        } else {
            await submitVariable({ ...form });
            Message.success('新增成功');
        }
        handleCancel();
        emit('updateData');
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
</script>
