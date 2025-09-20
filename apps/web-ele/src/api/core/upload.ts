import { requestClient } from '#/api/request';

interface UploadResult {
  avatar?: string;
  cover?: string;
  song?: string;
}

/**
 * 上传文件接口
 * @param formData FormData 对象，包含 avatar / cover / song
 */
export async function uploadFilesApi(formData: FormData) {
  return requestClient.post<{ code: number; data: UploadResult; message: string }>('/upload', formData, {
    headers: {
      'Content-Type': 'multipart/form-data',
    },
  });
}
