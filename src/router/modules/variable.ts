/*
 * @Descripttion: Descripttion
 * @Author: LiLei
 * @Date: 2024-04-26 09:22:54
 * @LastEditors: LiLei
 * @LastEditTime: 2024-04-28 17:30:41
 */
import { RoleEnum } from "@/enums/RoleEnum";

export default {
    path: "variable",
    name: "variable",
    component: () => import("@/views/variable/index.vue"),
    meta: {
        locale: "变量",
        requiresAuth: true,
        icon: "icon-list",
    },
    children: [
        {
            path: "variable-list", // The midline path complies with SEO specifications
            name: "variable-list",
            component: () => import("@/views/variable/list/index.vue"),
            meta: {
                locale: "查询变量",
                requiresAuth: true,
                role: [RoleEnum.ADMIN],
            },
        },
    ],
};
