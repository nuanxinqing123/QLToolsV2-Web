<template>
    <div class="register-form-wrapper">
        <div class="register-form-title">
            <img :src="logoIcon" alt="logo" />
            <span>QLToolsV2</span>
        </div>
        <a-form
            ref="registerFormRef"
            :model="userInfo"
            size="large"
            layout="vertical"
            @submit="handleSubmit"
        >
            <a-form-item
                field="username"
                :rules="[{ required: true, message: '请输入用户名' }]"
                :validate-trigger="['change', 'blur']"
                hide-label
            >
                <a-input
                    v-model="userInfo.username"
                    placeholder="请输入用户名"
                    @keyup.enter="handleSubmit"
                >
                    <template #prefix>
                        <icon-user />
                    </template>
                </a-input>
            </a-form-item>
            <a-form-item
                field="password"
                :rules="passwordRules"
                :validate-trigger="['change', 'blur']"
                hide-label
            >
                <a-input-password
                    v-model="userInfo.password"
                    autocomplete="new-password"
                    placeholder="请输入密码"
                    allow-clear
                    @keyup.enter="handleSubmit"
                >
                    <template #prefix>
                        <icon-lock />
                    </template>
                </a-input-password>
            </a-form-item>
            <a-form-item
                field="re_password"
                :rules="rePasswordRules"
                :validate-trigger="['change', 'blur']"
                hide-label
            >
                <a-input-password
                    v-model="userInfo.re_password"
                    autocomplete="new-password"
                    placeholder="请再次输入密码"
                    allow-clear
                    @keyup.enter="handleSubmit"
                >
                    <template #prefix>
                        <icon-lock />
                    </template>
                </a-input-password>
            </a-form-item>
            <a-space :size="16" direction="vertical">
                <a-button
                    type="primary"
                    html-type="submit"
                    long
                    :loading="loading"
                >
                    注册
                </a-button>
                <a-button type="outline" long @click="callLogin">
                    返回</a-button
                >
            </a-space>
        </a-form>
    </div>
</template>

<script lang="ts">
import { defineComponent, ref, reactive } from "vue";
import { useUserStore } from "@/store";
import useLoading from "@/hooks/loading";
import { Message } from "@arco-design/web-vue";
import useFormValidator from "@/hooks/form-validator";
import { RegisterData } from "@/api/user";
import logoIcon from "@/assets/icons/arco-logo.svg?url";
import { ValidatedError } from "@arco-design/web-vue/es/form/interface";

export default defineComponent({
    emits: ["callLogin"],
    setup(props, context) {
        // 表单信息
        const registerFormRef = ref(null);

        const userInfo = reactive({
            username: "",
            password: "",
            re_password: "",
        });

        const { emailRules, passwordRules, rePasswordRules } =
            useFormValidator(userInfo);

        // 显示登录页
        const callLogin = () => {
            context.emit("callLogin");
        };

        // 注册账号
        const userStore = useUserStore();
        const { loading, setLoading } = useLoading();
        const handleSubmit = async ({
            errors,
            values,
        }: {
            errors: Record<string, ValidatedError> | undefined;
            values: RegisterData;
        }) => {
            if (!errors) {
                setLoading(true);
                try {
                    await userStore.register(values);
                    callLogin();
                    Message.success("注册成功");
                } finally {
                    setLoading(false);
                }
            }
        };

        return {
            logoIcon,
            loading,
            userInfo,
            emailRules,
            rePasswordRules,
            passwordRules,
            registerFormRef,
            callLogin,
            handleSubmit,
        };
    },
});
</script>

<style lang="less" scoped>
.register-form {
    &-wrapper {
        width: 550px;
        text-align: center;
    }

    &-title {
        margin-bottom: 35px;
        color: var(--color-text-1);
        font-weight: 600;
        font-size: 32px;
        line-height: 32px;

        img {
            width: 60px;
            height: 45px;
            vertical-align: text-top;
            user-select: none;
        }

        span {
            user-select: none;
        }
    }

    &-protocol {
        display: flex;
        justify-content: space-between;
        user-select: none;
    }
}

:deep(.arco-form) {
    width: 420px;
    margin: 0 auto;
}

:deep(.arco-form-size-large .arco-form-item-content),
:deep(.arco-form-size-large .arco-form-item-wrapper-col) {
    min-height: 30px;
}
</style>
