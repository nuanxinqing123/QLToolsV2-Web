/*
 * @Descripttion: Descripttion
 * @Author: LiLei
 * @Date: 2024-04-28 16:39:49
 * @LastEditors: LiLei
 * @LastEditTime: 2024-04-28 17:42:43
 */
import { RoleEnum } from "@/enums/RoleEnum";

export default {
    path: "/commitVariable",
    name: "commitVariable",
    component: () => import("@/views/commitVariable/index.vue"),
    meta: {
        title: "提交变量2",
        locale: "提交变量",
        requiresAuth: true,
        icon: "icon-dashboard",
        role: [RoleEnum.All],
    },
};

// export default {
//   path: '/login',
//   name: 'login',
//   component: () => import('@/views/commitVariable/index.vue'),
//   meta: {
//     title: '',
//     requiresAuth: false,
//   },
// };
