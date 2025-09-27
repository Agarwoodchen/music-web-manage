import type { UserListResponse } from '#/types'; // 可选，自定义类型
import { requestClient } from '#/api/request';

/**
 * 获取用户列表
 * @param params 查询参数，可选：page, pageSize, username, email, role
 */
export async function getUserListApi(params?: {
  page?: number;
  pageSize?: number;
  username?: string;
  email?: string;
  role?: string;
}) {
  return requestClient.get<UserListResponse>('/userManage/users', { params });
}
