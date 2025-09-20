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