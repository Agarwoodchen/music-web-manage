import type { RouteRecordRaw } from 'vue-router';

const routes: RouteRecordRaw[] = [
  {
    name: 'MusicManagement',
    path: '/music',
    meta: {
      title: '音乐内容管理',
      icon: 'lucide:music',
      order: 2,
    },
    children: [
    //   {
    //     name: 'SongManagement',
    //     path: 'songs',
    //     component: () => import('#/views/music/SongList.vue'),
    //     meta: {
    //       title: '歌曲管理',
    //       icon: 'lucide:music-2',
    //     },
    //   },
    //   {
    //     name: 'AlbumManagement',
    //     path: 'albums',
    //     component: () => import('#/views/music/AlbumList.vue'),
    //     meta: {
    //       title: '专辑管理',
    //       icon: 'lucide:disc',
    //     },
    //   },
      {
        name: 'ArtistManagement',
        path: 'artists',
        component: () => import('#/views/music/ArtistList.vue'),
        meta: {
          title: '歌手管理',
          icon: 'lucide:mic',
        },
      },
    //   {
    //     name: 'PlaylistManagement',
    //     path: 'playlists',
    //     component: () => import('#/views/music/PlaylistList.vue'),
    //     meta: {
    //       title: '歌单管理',
    //       icon: 'lucide:list-music',
    //     },
    //   },
    //   {
    //     name: 'CategoryManagement',
    //     path: 'categories',
    //     component: () => import('#/views/music/CategoryList.vue'),
    //     meta: {
    //       title: '分类/标签管理',
    //       icon: 'lucide:tags',
    //     },
    //   },
    ],
  },
];

export default routes;
