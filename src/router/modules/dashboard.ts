import { RoleEnum } from "@/enums/RoleEnum";

export default {
    path: "dashboard",
    name: "dashboard",
    component: () => import("@/views/dashboard/index.vue"),
    meta: {
        locale: "仪表盘",
        requiresAuth: true,
        icon: "icon-dashboard",
        isHide: true,
    },
    children: [
        {
            path: "workplace",
            name: "workplace",
            component: () => import("@/views/dashboard/index.vue"),
            meta: {
                locale: "工作台",
                requiresAuth: true,
                role: [RoleEnum.ADMIN],
            },
        }
    ],
};
