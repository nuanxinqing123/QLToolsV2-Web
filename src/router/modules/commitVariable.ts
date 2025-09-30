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
