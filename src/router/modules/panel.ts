/*
 * @Descripttion: Descripttion
 * @Author: LiLei
 * @Date: 2024-04-26 09:22:54
 * @LastEditors: LiLei
 * @LastEditTime: 2024-04-28 17:44:36
 */
import { RoleEnum } from "@/enums/RoleEnum";

export default {
    path: "panel",
    name: "panel",
    component: () => import("@/views/panel/index.vue"),
    meta: {
        locale: "面板",
        requiresAuth: true,
        icon: "icon-common",
    },
    children: [
        {
            path: "panel-list", // The midline path complies with SEO specifications
            name: "panel-list",
            component: () => import("@/views/panel/list/index.vue"),
            meta: {
                locale: "查询面板",
                requiresAuth: true,
                role: [RoleEnum.ADMIN],
            },
        },
    ],
};
