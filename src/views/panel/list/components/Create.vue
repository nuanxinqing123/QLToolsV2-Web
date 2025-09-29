<!--
 * @Descripttion: Descripttion
 * @Author: LiLei
 * @Date: 2024-04-26 10:45:33
 * @LastEditors: LiLei
 * @LastEditTime: 2024-04-26 17:19:06
-->
<template>
    <a-modal
        v-model:visible="visibleValue"
        :on-before-ok="handleBeforeOk"
        unmount-on-close
        @cancel="handleCancel"
    >
        <template #title> {{ title }} </template>
        <a-form ref="formRef" :rules="rules" :model="form" auto-label-width>
            <a-form-item field="name" label="名称" validate-trigger="blur">
                <a-input v-model="form.name" placeholder="请输入名称" />
            </a-form-item>
            <a-form-item field="url" label="链接地址">
                <a-input v-model="form.url" placeholder="请输入链接地址" />
            </a-form-item>
            <a-form-item field="client_id" label="Client_ID">
                <a-input
                    v-model="form.client_id"
                    placeholder="请输入Client_ID"
                />
            </a-form-item>
            <a-form-item field="client_secret" label="Client_Secret">
                <a-input
                    v-model="form.client_secret"
                    placeholder="请输入Client_Secret"
                />
            </a-form-item>
            <a-form-item field="is_enable" label="是否启用">
                <a-switch v-model="form.is_enable" />
            </a-form-item>
        </a-form>
    </a-modal>
</template>

<script setup>
import { defineEmits, computed, reactive, ref, watch } from 'vue';
import { addVariable, editVariable } from '@/api/panel';
import useLoading from '@/hooks/loading';
import { Message } from '@arco-design/web-vue';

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
    name: '',
    url: '',
    client_id: '',
    client_secret: '',
    is_enable: true,
});
// 监听popData变化
watch(
    () => props.popData,
    (newVal) => {
        if (newVal) {
            if (newVal.ID) {
                title.value = '编辑面板';
                form.name = newVal.name || '';
                form.url = newVal.url || '';
                form.client_id = newVal.client_id || '';
                form.client_secret = newVal.client_secret || '';
                form.is_enable = newVal.is_enable;
                form.ID = newVal.ID;
            } else {
                title.value = '创建面版';
                form.name = '';
                form.url = '';
                form.client_id = '';
                form.client_secret = '';
                form.is_enable = true;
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
        url: [
            {
                required: true,
                message: '请输入连接地址',
            },
        ],
        client_id: [
            {
                required: true,
                message: '请输入Client_ID',
            },
        ],
        client_secret: [
            {
                required: true,
                message: '请输入Client_Secret',
            },
        ],
    };
});
const handleOk = async () => {
    setLoading(true);
    try {
        if (form.ID) {
            await editVariable({ ...form });
            Message.success('编辑成功');
        } else {
            await addVariable({ ...form });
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
