import type { Album, AlbumListResponse, SongListResponse } from '#/types';
import { requestClient } from '#/api/request';

/**
 * 获取专辑列表（分页 + 搜索）
 * @param params 查询参数，可选：page, pageSize, title
 */
export async function getAlbumsListApi(params?: {
  page?: number;
  pageSize?: number;
  title?: string;
}) {
  return requestClient.get<AlbumListResponse>('/albumsManage/getAlbumsList', { params });
}

/**
 * 获取单个专辑详情
 * @param id 专辑ID
 */
export async function getAlbumByIdApi(id: number) {
  return requestClient.get<Album>(`/albumsManage/getAlbumsById/${id}`);
}

/**
 * 新建专辑
 * @param data 专辑信息
 */
export async function addAlbumApi(data: {
  title: string;
  artist_id: number;
  cover_url?: string;
  release_date?: string;
}) {
  return requestClient.post<{ id: number }>('/albumsManage/addAlbums', data);
}

/**
 * 更新专辑
 * @param id 专辑ID
 * @param data 更新信息
 */
export async function updateAlbumApi(
  id: number,
  data: {
    title?: string;
    artist_id?: number;
    cover_url?: string;
    release_date?: string;
  }
) {
  return requestClient.put(`/albumsManage/update/${id}`, data);
}

/**
 * 删除专辑
 * @param id 专辑ID
 */
export async function deleteAlbumApi(id: number) {
  return requestClient.delete(`/albumsManage/detele/${id}`);
}

/**
 * 查询专辑下的歌曲列表（分页 + 搜索 + 分类）
 * @param albumId 专辑ID
 * @param params 查询参数，可选：page, pageSize, title, genre
 */
export async function getAlbumSongsApi(
  albumId: number,
  params?: {
    page?: number;
    pageSize?: number;
    title?: string;
    genre?: string;
  }
) {
  return requestClient.get<SongListResponse>(`/albumsManage/searchSong/${albumId}/songs`, { params });
}
