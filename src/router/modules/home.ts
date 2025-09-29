/*
 * @Descripttion: Descripttion
 * @Author: LiLei
 * @Date: 2024-04-28 16:39:49
 * @LastEditors: LiLei
 * @LastEditTime: 2024-05-11 17:41:28
 */
import { RoleEnum } from "@/enums/RoleEnum";

export default {
    path: "home",
    name: "home",
    component: () => import("@/views/home/index.vue"),
    meta: {
        locale: "仪表盘",
        requiresAuth: true,
        icon: "icon-dashboard",
    },
    children: [
        {
            path: "workplace",
            name: "workplace",
            component: () => import("@/views/home/workplace/index.vue"),
            meta: {
                locale: "工作台",
                requiresAuth: true,
                role: [RoleEnum.All],
            },
        },
    ],
};
