/*
 * @Descripttion: Descripttion
 * @Author: LiLei
 * @Date: 2024-04-28 16:39:49
 * @LastEditors: LiLei
 * @LastEditTime: 2024-05-11 17:41:33
 */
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
import { isLogin, setToken } from "@/utils/auth";
import Login from "./modules/login";
import CommitVariable from "./modules/commitVariable";
import appRoutes from "./modules";

NProgress.configure({ showSpinner: false });
const router = createRouter({
    history: createWebHashHistory(), // createWebHashHistory createWebHistory
    routes: [
        {
            path: "/",
            // redirect: "/variable/variable-list", // variable-list dashboard/workplace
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
        if (userStore.role) {
            crossroads();
        } else {
            try {
                await userStore.info();
                crossroads();
            } catch (error) {
                next({
                    name: "login",
                    query: {
                        redirect: to.name,
                        ...to.query,
                    } as LocationQueryRaw,
                });
                NProgress.done();
            }
        }
    } else {
        setToken("110");
        userStore.switchRoles(false);
        crossroads();

        // if (to.name === "login") {
        //     next();
        //     NProgress.done();
        //     return;
        // }
        // next({
        //     name: "login",
        //     query: {
        //         redirect: to.name,
        //         ...to.query,
        //     } as LocationQueryRaw,
        // });
        NProgress.done();

        //   next({
        //     name: "service-list-online",
        // });
        // NProgress.done();
    }
});

export default router;
