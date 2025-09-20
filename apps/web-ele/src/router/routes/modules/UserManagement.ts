import type { RouteRecordRaw } from 'vue-router';

const routes: RouteRecordRaw[] = [
  {
    name: 'UserManagement',
    path: '/users',
    meta: {
      title: '用户管理',
      icon: 'lucide:user',
      order: 1,
    },
    children: [
      {
        name: 'UserList',
        path: 'list',
        component: () => import('#/views/users/UserList.vue'),
        meta: {
          title: '用户列表',
          icon: 'lucide:users',
        },
      },
    //   {
    //     name: 'Blacklist',
    //     path: 'blacklist',
    //     component: () => import('#/views/users/Blacklist.vue'),
    //     meta: {
    //       title: '黑名单管理',
    //       icon: 'lucide:user-x',
    //     },
    //   },
    //   {
    //     name: 'VIPManagement',
    //     path: 'vip',
    //     component: () => import('#/views/users/VIPManagement.vue'),
    //     meta: {
    //       title: 'VIP/会员管理',
    //       icon: 'lucide:star',
    //     },
    //   },
    //   {
    //     name: 'UserLogs',
    //     path: 'logs',
    //     component: () => import('#/views/users/UserLogs.vue'),
    //     meta: {
    //       title: '用户行为日志',
    //       icon: 'lucide:clipboard-list',
    //     },
    //   },
    ],
  },
];

export default routes;
