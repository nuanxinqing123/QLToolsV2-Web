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
            <a-form-item
                field="captcha_code"
                :rules="[{ required: true, message: '验证码不能为空' }]"
                :validate-trigger="['change', 'blur']"
                hide-label
            >
                <a-input
                    v-model="userInfo.captcha_code"
                    placeholder="请输入验证码"
                    style="flex: 1; margin-right: 8px"
                    @keyup.enter="handleSubmit"
                >
                    <template #prefix>
                        <icon-safe />
                    </template>
                </a-input>
                <div class="captcha-image-wrapper">
                    <img
                        v-if="captcha.captcha_base64"
                        :src="captcha.captcha_base64"
                        alt="Captcha"
                        @click="fetchCaptcha"
                    />
                </div>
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
import { defineComponent, ref, reactive, onMounted } from "vue";
import { useUserStore } from "@/store";
import useLoading from "@/hooks/loading";
import { Message } from "@arco-design/web-vue";
import useFormValidator from "@/hooks/form-validator";
import { RegisterData, getCaptchaImage } from "@/api/user";
import type { CaptchaResponse } from "@/api/auth";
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
            captcha_code: "",
            captcha_id: "",
        });

        const { passwordRules } = useFormValidator();
        const rePasswordRules = [
            { required: true, message: '请再次输入密码' },
            {
                validator: (value: string, callback: (error?: string) => void) => {
                    if (value !== userInfo.password) {
                        callback('两次输入的密码不一致');
                    } else {
                        callback();
                    }
                },
            },
        ];

        const captcha = ref<CaptchaResponse>({ captcha_id: "", captcha_base64: "" });

        // 获取验证码
        const fetchCaptcha = async () => {
            try {
                const res = await getCaptchaImage();
                captcha.value = res.data.data;
                userInfo.captcha_id = res.data.data.captcha_id;
            } catch (err) {
                Message.error("获取验证码失败");
            }
        };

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
            values: any;
        }) => {
            if (!errors) {
                setLoading(true);
                try {
                    await userStore.register(values as RegisterData);
                    callLogin();
                    Message.success("注册成功");
                } finally {
                    setLoading(false);
                }
            }
        };

        onMounted(() => {
            fetchCaptcha();
        });

        return {
            logoIcon,
            loading,
            userInfo,
            captcha,
            rePasswordRules,
            passwordRules,
            registerFormRef,
            fetchCaptcha,
            callLogin,
            handleSubmit,
        };
    },
});
</script>

<style lang="less" scoped>
.register-form {
    .captcha-image-wrapper {
        display: flex;
        align-items: center;
        justify-content: center;
        width: 100px; // 缩小宽度
        height: 36px; // 与输入框同高
        cursor: pointer;
        background-color: var(--color-fill-2);
        border-radius: var(--border-radius-small);

        img {
            height: 100%;
            width: auto;
        }
    }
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
