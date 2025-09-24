import type { RouteRecordRaw } from 'vue-router';

const routes: RouteRecordRaw[] = [
  {
    name: 'ContentAudit',
    path: '/audit',
    meta: {
      title: '内容审核',
      icon: 'lucide:shield-check',
      order: 5,
    },
    children: [
      {
        name: 'SongAudit',
        path: 'songs',
        component: () => import('#/views/audit/SongAudit.vue'),
        meta: { title: '歌曲审核', icon: 'lucide:music' },
      },
    //   {
    //     name: 'LyricsAudit',
    //     path: 'lyrics',
    //     component: () => import('#/views/audit/LyricsAudit.vue'),
    //     meta: { title: '歌词审核', icon: 'lucide:file-text' },
    //   },
    //   {
    //     name: 'CommentAudit',
    //     path: 'comments',
    //     component: () => import('#/views/audit/CommentAudit.vue'),
    //     meta: { title: '评论审核', icon: 'lucide:message-square' },
    //   },
    //   {
    //     name: 'ReportHandling',
    //     path: 'reports',
    //     component: () => import('#/views/audit/ReportHandling.vue'),
    //     meta: { title: '举报处理', icon: 'lucide:alert-circle' },
    //   },
    ],
  },
];

export default routes;
