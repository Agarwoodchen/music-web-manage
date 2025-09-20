import type { LogsResponse } from '#/types'; // 可选，自定义类型
import { requestClient } from '#/api/request';

/**
 * 获取日志列表
 * @param params 查询参数，可选：page, pageSize, category, action
 */
export async function getLogsApi(params?: {
  page?: number;
  pageSize?: number;
  category?: string;
  action?: string;
}) {
  return requestClient.get<LogsResponse>('/logs', { params });
}
