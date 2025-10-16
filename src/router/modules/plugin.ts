import { RoleEnum } from "@/enums/RoleEnum";

export default {
    path: "plugin",
    name: "plugin",
    component: () => import("@/views/plugin/index.vue"),
    meta: {
        locale: "插件",
        requiresAuth: true,
        icon: "icon-apps",
    },
    children: [
        {
            path: "plugin-list",
            name: "plugin-list",
            component: () => import("@/views/plugin/list/index.vue"),
            meta: {
                locale: "插件列表",
                requiresAuth: true,
                role: [RoleEnum.ADMIN],
            },
        },
        // {
        //     path: "plugin-logs",
        //     name: "plugin-logs",
        //     component: () => import("@/views/plugin/logs/index.vue"),
        //     meta: {
        //         locale: "执行日志",
        //         requiresAuth: true,
        //         role: [RoleEnum.ADMIN],
        //     },
        // },
    ],
};
