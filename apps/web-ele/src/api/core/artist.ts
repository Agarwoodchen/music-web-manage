import type { ArtistsResponse } from '#/types'; // 可选，自定义类型
import { requestClient } from '#/api/request';

/**
 * 获取歌手列表
 * @param params 查询参数，可选：page, pageSize, name
 */
export async function getArtistsListApi(params?: {
  page?: number;
  pageSize?: number;
  name?: string;
}) {
  return requestClient.get<ArtistsResponse>('/musicManageArtists/getList', { params });
}


/**
 * 根据歌手ID获取歌手信息
 * @param id 歌手ID
 */
export async function getArtistByIdApi(id: number) {
  return requestClient.get<{ code: number; data: Artist; message: string }>(
    `/musicManageArtists/getById/${id}`
  );
}

/**
 * 修改歌手信息
 * @param data 歌手信息，必须包含 id，可选字段：name, bio, avatar_url
 */
export async function updateArtistApi(data: {
  id: number;
  name?: string;
  bio?: string;
  avatar_url?: string;
}) {
  return requestClient.put<{ code: number; message: string }>('/musicManageArtists/update', data);
}

/**
 * 新建歌手
 * @param data 歌手信息，可选字段：name 必填，bio, avatar_url
 */
export async function addArtistApi(data: {
  name: string;
  bio?: string;
  avatar_url?: string;
}) {
  return requestClient.post<{
    code: number;
    data: { id: number; name: string; bio?: string; avatar_url?: string };
    message: string;
  }>('/musicManageArtists/add', data);
}
