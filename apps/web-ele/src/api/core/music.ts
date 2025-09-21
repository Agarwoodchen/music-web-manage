import type { ArtistsResponse } from '#/types'; // 可选，自定义类型
import { requestClient } from '#/api/request';

/**
 * 获取歌曲列表
 * @param params 查询参数，可选：page, pageSize, title, genre, startDate, endDate
 */
export async function getSongListApi(params?: {
  page?: number;
  pageSize?: number;
  title?: string;
  genre?: string;
  startDate?: string;
  endDate?: string;
}) {
  return requestClient.get<SongsResponse>('/musicMange/getSonglist', { params });
}

interface AddSongParams {
  title: string;
  artist_id: number;
  album_id?: number;
  duration?: number;
  file_url: string;
  cover_url?: string;
  genre?: string;
  release_date?: string;
}

/**
 * 新建歌曲
 * @param params 歌曲信息
 */
export async function addSongApi(params: AddSongParams) {
  return requestClient.post('/musicMange/addSong', params);
}



/**
 * 根据歌曲ID获取歌曲详情
 * @param id 歌曲ID
 */
export async function getSongByIdApi(id: number) {
  return requestClient.get(`/musicMange/getSongById/${id}`);
}


/**
 * 更新歌曲
 * @param id 歌曲ID
 * @param params 更新字段（部分字段即可）
 */
export async function updateSongApi(id: number, params: UpdateSongParams) {
  return requestClient.put(`/musicMange/updateSong/${id}`, params);
}