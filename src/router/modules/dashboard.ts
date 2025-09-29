/*
 * @Descripttion: Descripttion
 * @Author: LiLei
 * @Date: 2024-04-28 16:39:49
 * @LastEditors: LiLei
 * @LastEditTime: 2024-04-28 17:42:43
 */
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
            component: () => import("@/views/dashboard/workplace/index.vue"),
            meta: {
                locale: "工作台",
                requiresAuth: true,
                role: [RoleEnum.All],
            },
        },
        {
            path: "monitor",
            name: "monitor",
            component: () => import("@/views/dashboard/monitor/index.vue"),
            meta: {
                locale: "实时监控",
                requiresAuth: true,
                role: [RoleEnum.ADMIN],
            },
        },
    ],
};
