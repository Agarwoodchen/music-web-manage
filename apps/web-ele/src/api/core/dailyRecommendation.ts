import type { ArtistsResponse } from '#/types'; // 可选，自定义类型
import { requestClient } from '#/api/request';


/**
 * 获取每日推荐列表
 * @param params 查询参数：page, pageSize, type, rec_date
 */
export async function getRecommendationsListApi(params?: {
  page?: number
  pageSize?: number
  type?: 'song' | 'artist' | 'album' | 'playlist'
  rec_date?: string
}) {
  return requestClient.get<{
    code: number
    data: {
      list: any[]
      total: number
      page: number
      pageSize: number
    }
    message: string
  }>('/dailyRecommendations', { params })
}

/**
 * 新增每日推荐
 * @param data 推荐信息
 */
export async function addRecommendationApi(data: {
  type: 'song' | 'artist' | 'album' | 'playlist'
  item_id: number
  rec_date: string
  source?: string
}) {
  return requestClient.post<{ code: number; message: string; id: number }>(
    '/dailyRecommendations',
    data
  )
}

/**
 * 删除推荐
 * @param id 推荐ID
 */
export async function deleteRecommendationApi(id: number) {
  return requestClient.delete<{ code: number; message: string }>(
    `/dailyRecommendations/${id}`
  )
}

/**
 * 修改推荐
 * @param id 推荐ID
 * @param data 可修改字段
 */
export async function updateRecommendationApi(
  id: number,
  data: {
    type?: 'song' | 'artist' | 'album' | 'playlist'
    item_id?: number
    rec_date?: string
    source?: string
    position?: number
    reason?: string
    created_by?: string
  }
) {
  return requestClient.put<{ code: number; message: string }>(
    `/dailyRecommendations/${id}`,
    data
  )
}


/**
 * 获取推荐详情
 * @param id 推荐ID
 */
export async function getRecommendationByIdApi(id: number) {
  return requestClient.get<{
    code: number
    data: {
      id: number
      type: 'song' | 'artist' | 'album' | 'playlist'
      item_id: number
      rec_date: string
      source: string
      position: number
      reason?: string
      created_by?: string
    }
    message: string
  }>(`/dailyRecommendations/getRecommendationById/${id}`)
}


/**
 * 搜索资源
 * @param params 查询参数：type, keyword
 */
export async function searchResourceApi(params: {
  type: 'song' | 'artist' | 'album' | 'playlist'
  keyword: string
}) {
  return requestClient.get<{
    code: number
    data: { id: number; name: string }[]
    message: string
  }>('/search', { params })
}
