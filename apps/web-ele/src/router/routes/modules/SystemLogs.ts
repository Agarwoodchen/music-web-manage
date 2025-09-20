import type { RouteRecordRaw } from 'vue-router';

const routes: RouteRecordRaw[] = [
  {
    name: 'SystemLogs',
    path: '/logs',
    meta: {
      title: '日志管理',
      icon: 'lucide:file-text',
      order: 2,
    },
    children: [
      {
        name: 'OperationLogs',
        path: 'operations',
        component: () => import('#/views/logs/OperationLogs.vue'),
        meta: { title: '操作日志', icon: 'lucide:clipboard' },
      },
    //   {
    //     name: 'LoginLogs',
    //     path: 'login',
    //     component: () => import('#/views/logs/LoginLogs.vue'),
    //     meta: { title: '登录日志', icon: 'lucide:log-in' },
    //   },
    ],
  },
];

export default routes;
