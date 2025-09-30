import {
    createRouter,
    createWebHistory,
    LocationQueryRaw,
    createWebHashHistory,
} from "vue-router";
import NProgress from "nprogress";
import { useUserStore } from "@/store";
import "nprogress/nprogress.css";
import usePermission from "@/hooks/permission";
import PageLayout from "@/layout/page-layout.vue";
import { isLogin } from "@/utils/auth";
import { RoleEnum } from "@/enums/RoleEnum";
import Login from "./modules/login";
import CommitVariable from "./modules/commitVariable";
import appRoutes from "./modules";

NProgress.configure({ showSpinner: false });
const router = createRouter({
    history: createWebHashHistory(), // createWebHashHistory createWebHistory
    routes: [
        {
            path: "/",
            redirect: "/commitVariable", // variable-list dashboard/workplace
        },
        CommitVariable,
        Login,
        {
            name: "root",
            path: "/",
            component: PageLayout,
            children: appRoutes,
        },
        {
            path: "/:pathMatch(.*)*",
            name: "notFound",
            component: () => import("@/views/not-found/index.vue"),
        },
    ],
    scrollBehavior(to, from, savedPosition) {
        if (savedPosition) {
            return savedPosition;
        }
        return { top: 0, left: 0 };
    },
});

router.beforeEach(async (to, from, next) => {
    NProgress.start();
    const userStore = useUserStore();

    function crossroads() {
        const Permission = usePermission();
        if (Permission.accessRouter(to)) next();
        else {
            const destination = Permission.findFirstPermissionRoute(
                appRoutes,
                userStore.role
            ) || {
                name: "notFound",
            };
            next(destination);
        }
        NProgress.done();
    }

    if (isLogin()) {
        // 已登录用户，如果没有角色信息则设置为管理员（系统只有管理员角色）
        if (!userStore.role) {
            userStore.setInfo({ role: RoleEnum.ADMIN });
        }
        crossroads();
    } else {
        if (to.name === "login" || to.name === "commitVariable") {
            next();
            NProgress.done();
            return;
        }
        next({
            name: "login",
            query: {
                redirect: to.name,
                ...to.query,
            } as LocationQueryRaw,
        });
        NProgress.done();
    }
});

export default router;
