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
