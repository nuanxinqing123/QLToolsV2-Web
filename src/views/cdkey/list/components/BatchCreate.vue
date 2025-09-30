<!--
 * @Descripttion: Descripttion
 * @Author: LiLei
 * @Date: 2024-04-26 10:45:33
 * @LastEditors: LiLei
 * @LastEditTime: 2024-04-26 17:47:41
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
            <a-form-item field="add_count" label="生成数量">
                <a-input-number
                    v-model="form.add_count"
                    placeholder="生成数量"
                />
            </a-form-item>
            <a-form-item field="count" label="使用次数">
                <a-input-number v-model="form.count" placeholder="使用次数" />
            </a-form-item>
            <a-form-item field="prefix" label="卡密前缀">
                <a-input v-model="form.prefix" placeholder="请输入卡密前缀" />
            </a-form-item>
            <a-form-item field="is_enable" label="是否启用">
                <a-switch v-model="form.is_enable" />
            </a-form-item>
        </a-form>
    </a-modal>
</template>

<script setup>
import { defineEmits, computed, reactive, ref } from "vue";
import { addCDKBatch } from "@/api/cdkey";
import useLoading from "@/hooks/loading";
import { Message } from "@arco-design/web-vue";

const { setLoading } = useLoading(true);

const emit = defineEmits(["update:visible", "updateData"]);
const formRef = ref(null);
const props = defineProps({
    visible: {
        type: Boolean,
        default: false,
    },
});
const title = ref("批量新增卡密");
const form = reactive({
    add_count: 10, // 生成数量
    prefix: "", // 卡密前缀
    count: 1, // 使用次数
    is_enable: true,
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

const rules = computed(() => {
    return {
        prefix: [
            {
                required: true,
                message: "请输入卡密前缀",
            },
        ],
        add_count: [
            {
                required: true,
                message: "请输入生成数量",
            },
            {
                validator: (value, callback) => {
                    if (value === "0" || value === 0) {
                        callback("生成数不能等于0");
                    } else {
                        callback();
                    }
                },
            },
        ],
        count: [
            {
                required: true,
                message: "请输入使用次数",
            },
            {
                validator: (value, callback) => {
                    if (value === "0" || value === 0) {
                        callback("使用次数不能等于0");
                    } else {
                        callback();
                    }
                },
            },
        ],
    };
});
const handleOk = async () => {
    setLoading(true);
    try {
        // 调用批量添加CDK接口，传入生成数量和使用次数
        const { data } = await addCDKBatch({
            count: form.add_count,
            use_count: form.count
        });
        Message.success("新增成功");
        handleCancel();
        emit("updateData", data);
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
