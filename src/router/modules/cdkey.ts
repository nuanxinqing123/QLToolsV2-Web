/*
 * @Descripttion: Descripttion
 * @Author: LiLei
 * @Date: 2024-04-26 09:22:54
 * @LastEditors: LiLei
 * @LastEditTime: 2024-04-28 17:45:18
 */
import { RoleEnum } from "@/enums/RoleEnum";

export default {
    path: "cdkey",
    name: "cdkey",
    component: () => import("@/views/cdkey/index.vue"),
    meta: {
        locale: "卡密",
        requiresAuth: true,
        icon: "icon-idcard",
    },
    children: [
        {
            path: "cdkey-list", // The midline path complies with SEO specifications
            name: "cdkey-list",
            component: () => import("@/views/cdkey/list/index.vue"),
            meta: {
                locale: "查询卡密",
                requiresAuth: true,
                role: [RoleEnum.ADMIN],
            },
        },
    ],
};
