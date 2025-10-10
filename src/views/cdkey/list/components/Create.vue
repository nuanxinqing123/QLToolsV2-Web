<template>
    <a-modal
        v-model:visible="visibleValue"
        :on-before-ok="handleBeforeOk"
        unmount-on-close
        @cancel="handleCancel"
    >
        <template #title> {{ title }} </template>
        <a-form ref="formRef" :rules="rules" :model="form" auto-label-width>
            <a-form-item field="key" label="卡密值" validate-trigger="blur">
                <a-input v-model="form.key" placeholder="请输入卡密值" />
            </a-form-item>
            <a-form-item field="count" label="使用次数">
                <a-input-number v-model="form.count" placeholder="使用次数" />
            </a-form-item>
            <a-form-item field="is_enable" label="是否启用">
                <a-switch v-model="form.is_enable" />
            </a-form-item>
        </a-form>
    </a-modal>
</template>

<script setup>
import { defineEmits, computed, reactive, ref, watch } from 'vue';
import { addCDK, updateCDK } from '@/api/cdkey';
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
    key: '',
    count: 1,
    is_enable: true,
});
// 监听popData变化，根据是否有id判断是编辑还是新建
watch(
    () => props.popData,
    (newVal, oldVal) => {
        if (newVal) {
            if (newVal.id) {
                title.value = '编辑卡密';
                form.key = newVal.key || '';
                form.count = newVal.count || 1;
                form.is_enable = newVal.is_enable;
                form.id = newVal.id;
            } else {
                title.value = '创建卡密';
                form.key = '';
                form.count = 1;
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
        emit('update:visible', value);
    },
});

const handleCancel = () => {
    emit('update:visible', false);
};

const rules = computed(() => {
    return {
        key: [
            {
                required: true,
                message: '请输入卡密植',
            },
        ],
        count: [
            {
                required: true,
                message: '请输入使用次数',
            },
            {
                validator: (value, callback) => {
                    if (value === '0' || value === 0) {
                        callback('使用次数不能等于0');
                    } else {
                        callback();
                    }
                },
            },
        ],
    };
});
// 提交表单，根据是否有id判断是编辑还是新建
const handleOk = async () => {
    setLoading(true);
    try {
        if (form.id) {
            // 编辑CDK
            await updateCDK({ id: form.id, key: form.key, count: form.count, is_enable: form.is_enable });
            Message.success('编辑成功');
        } else {
            // 新建CDK
            await addCDK({ key: form.key, count: form.count });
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
        await handleOk();
    }
    return false;
};
</script>
