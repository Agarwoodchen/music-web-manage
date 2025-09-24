import type { RouteRecordRaw } from 'vue-router';

const dailyRecommendationRoutes: RouteRecordRaw[] = [
  {
    name: 'DailyRecommendation',
    path: '/daily',
    meta: {
      title: '每日推荐',
      icon: 'lucide:star',
      order: 3, // 可根据实际菜单排序调整
    },
    children: [
      {
        name: 'DailySongs',
        path: 'songs',
        component: () => import('#/views/DailyRecommendation/DailySongList.vue'),
        meta: {
          title: '每日推荐歌曲',
          icon: 'lucide:music-2',
        },
      },
      {
        name: 'DailyArtists',
        path: 'artists',
        component: () => import('#/views/DailyRecommendation/DailyArtistList.vue'),
        meta: {
          title: '每日推荐歌手',
          icon: 'lucide:mic',
        },
      },
      {
        name: 'DailyAlbums',
        path: 'albums',
        component: () => import('#/views/DailyRecommendation/DailyAlbumList.vue'),
        meta: {
          title: '每日推荐专辑',
          icon: 'lucide:disc',
        },
      },
      {
        name: 'DailyPlaylists',
        path: 'playlists',
        component: () => import('#/views/DailyRecommendation/DailyPlaylistList.vue'),
        meta: {
          title: '每日推荐歌单',
          icon: 'lucide:list-music',
        },
      },
    ],
  },
];

export default dailyRecommendationRoutes;
