import { RoleEnum } from '@/enums/RoleEnum'
const parentLocale = "服务"
export default {
  path: 'service-list',
  name: 'service-list',
  component: () => import('@/views/service/index.vue'),
  meta: {
    locale: parentLocale,
    requiresAuth: true,
    icon: 'icon-list',
  },
  children: [
    {
      path: 'service-list-online', // The midline path complies with SEO specifications
      name: 'service-list-online',
      component: () => import('@/views/service/online/index.vue'),
      meta: {
        locale: '在线服务',
        parentLocale,
        requiresAuth: true,
        role: [RoleEnum.All],
      },
    },
  ],
}