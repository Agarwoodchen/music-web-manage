import type { RouteRecordRaw } from 'vue-router';

const routes: RouteRecordRaw[] = [
  {
    name: 'PromotionManagement',
    path: '/promotion',
    meta: {
      title: '广告与推广',
      icon: 'lucide:megaphone',
      order: 4,
    },
    children: [
      {
        name: 'AdManagement',
        path: 'ads',
        component: () => import('#/views/promotion/AdList.vue'),
        meta: {
          title: '广告管理',
          icon: 'lucide:layout',
        },
      },
    //   {
    //     name: 'ActivityManagement',
    //     path: 'activities',
    //     component: () => import('#/views/promotion/ActivityList.vue'),
    //     meta: {
    //       title: '活动管理',
    //       icon: 'lucide:gift',
    //     },
    //   },
    //   {
    //     name: 'RecommendConfig',
    //     path: 'recommend-config',
    //     component: () => import('#/views/promotion/RecommendConfig.vue'),
    //     meta: {
    //       title: '推荐算法配置',
    //       icon: 'lucide:sliders',
    //     },
    //   },
    ],
  },
];

export default routes;
