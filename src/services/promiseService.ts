/**
 * 약속 관련 API 서비스
 * - 약속 생성, 조회, 수정, 삭제 등의 API 호출 함수
 */
import apiClient from '@/utils/apiClient';
import { Promise } from '@/store/slices/promiseSlice';

/**
 * 약속 목록 조회 API 호출
 * @returns 약속 목록
 */
export const getPromises = async (): Promise<Promise[]> => {
  const response = await apiClient.get('/api/promise');
  return response.data.promises || [];
};

/**
 * 약속 상세 조회 API 호출
 * @param promId 약속 ID
 * @returns 약속 상세 정보
 */
export const getPromiseDetail = async (promId: number): Promise<Promise> => {
  const response = await apiClient.get(`/api/promise/${promId}`);
  return response.data.promise;
};

/**
 * 약속 생성 API 호출
 * @param promiseData 약속 생성 정보
 * @returns 생성된 약속 정보
 */
export const createPromise = async (promiseData: {
  promTitle: string;
  promDate?: string;
  promAlert?: number;
  promAddr?: string;
  promAddrDetail?: string;
  promLat?: number;
  promLng?: number;
  promText: string;
  promMemo?: string;
}): Promise<Promise> => {
  const response = await apiClient.post('/api/promise', promiseData);
  return response.data.promise;
};

/**
 * 약속 수정 API 호출
 * @param promId 약속 ID
 * @param promiseData 수정할 약속 정보
 * @returns 수정된 약속 정보
 */
export const updatePromise = async (
  promId: number,
  promiseData: Partial<Promise>
): Promise<Promise> => {
  const response = await apiClient.put(`/api/promise/${promId}`, promiseData);
  return response.data.promise;
};

/**
 * 약속 삭제 API 호출
 * @param promId 약속 ID
 */
export const deletePromise = async (promId: number): Promise<void> => {
  await apiClient.delete(`/api/promise/${promId}`);
};

/**
 * 약속 메모 추가/수정 API 호출
 * @param promId 약속 ID
 * @param memo 메모 내용
 * @returns 수정된 약속 정보
 */
export const updatePromiseMemo = async (
  promId: number,
  memo: string
): Promise<Promise> => {
  const response = await apiClient.patch(`/api/promise/${promId}/memo`, { memo });
  return response.data.promise;
};

/**
 * 약속 공유 링크 생성 API 호출
 * @param promId 약속 ID
 * @returns 공유 링크 정보
 */
export const sharePromise = async (promId: number) => {
  const response = await apiClient.post(`/api/promise/${promId}/share`);
  return response.data;
};
