import type { RouteRecordRaw } from 'vue-router';

const routes: RouteRecordRaw[] = [
  {
    name: 'StatisticsManagement',
    path: '/statistics',
    meta: {
      title: '数据统计管理',
      icon: 'lucide:bar-chart-2',
      order: 3,
    },
    children: [
      {
        name: 'SongPlayStatistics',
        path: 'song-plays',
        component: () => import('#/views/statistics/SongPlayStatistics.vue'),
        meta: {
          title: '歌曲播放统计',
          icon: 'lucide:music',
        },
      },
    //   {
    //     name: 'ArtistPlayStatistics',
    //     path: 'artist-plays',
    //     component: () => import('#/views/statistics/ArtistPlayStatistics.vue'),
    //     meta: {
    //       title: '歌手播放统计',
    //       icon: 'lucide:mic',
    //     },
    //   },
    //   {
    //     name: 'UserActivityStatistics',
    //     path: 'user-activity',
    //     component: () => import('#/views/statistics/UserActivityStatistics.vue'),
    //     meta: {
    //       title: '用户活跃度分析',
    //       icon: 'lucide:user-check',
    //     },
    //   },
    //   {
    //     name: 'DownloadsFavoritesStatistics',
    //     path: 'downloads-favorites',
    //     component: () => import('#/views/statistics/DownloadsFavoritesStatistics.vue'),
    //     meta: {
    //       title: '下载/收藏统计',
    //       icon: 'lucide:download',
    //     },
    //   },
    //   {
    //     name: 'RevenueStatistics',
    //     path: 'revenue',
    //     component: () => import('#/views/statistics/RevenueStatistics.vue'),
    //     meta: {
    //       title: '收入报表/付费统计',
    //       icon: 'lucide:credit-card',
    //     },
    //   },
    ],
  },
];

export default routes;
