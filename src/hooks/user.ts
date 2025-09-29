import { useRouter } from "vue-router";
import { Message } from "@arco-design/web-vue";

import { useUserStore } from "@/store";

export default function useUser() {
    const router = useRouter();
    const userStore = useUserStore();
    const logout = async (logoutTo?: string, flag?: any) => {
        await userStore.logout(flag);
        const currentRoute = router.currentRoute.value;
        !flag && Message.success("退出成功");
        await router.push({
            name: "login",
            query: {
                ...router.currentRoute.value.query,
                redirect: currentRoute.name as string,
            },
        });
    };
    return {
        logout,
    };
}
