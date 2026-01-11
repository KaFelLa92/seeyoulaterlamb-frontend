/**
 * 양 관련 API 서비스
 * - 양 조회, 키우기, 관리 등의 API 호출 함수
 */
import apiClient from '@/utils/apiClient';
import { Lamb, Shepherd, Farm } from '@/store/slices/lambSlice';

/**
 * 전체 양 품종 목록 조회 API 호출
 * @returns 양 품종 목록
 */
export const getAllLambs = async (): Promise<Lamb[]> => {
  const response = await apiClient.get('/api/lamb');
  return response.data.lambs || [];
};

/**
 * 내가 키우는 양 목록 조회 API 호출
 * @returns 내 양 목록
 */
export const getMyLambs = async (): Promise<Shepherd[]> => {
  const response = await apiClient.get('/api/lamb/my');
  return response.data.lambs || [];
};

/**
 * 양 상세 조회 API 호출
 * @param lambId 양 ID
 * @returns 양 상세 정보
 */
export const getLambDetail = async (lambId: number): Promise<Lamb> => {
  const response = await apiClient.get(`/api/lamb/${lambId}`);
  return response.data.lamb;
};

/**
 * 양 이름 짓기 API 호출
 * @param shepId 양치기 ID
 * @param shepName 새로운 이름
 * @returns 수정된 양치기 정보
 */
export const nameLamb = async (
  shepId: number,
  shepName: string
): Promise<Shepherd> => {
  const response = await apiClient.patch(`/api/lamb/shepherd/${shepId}/name`, {
    shepName,
  });
  return response.data.shepherd;
};

/**
 * 양 밥 주기 API 호출
 * @param shepId 양치기 ID
 * @returns 수정된 양치기 정보
 */
export const feedLamb = async (shepId: number): Promise<Shepherd> => {
  const response = await apiClient.post(`/api/lamb/shepherd/${shepId}/feed`);
  return response.data.shepherd;
};

/**
 * 양 털 깎기 API 호출
 * @param shepId 양치기 ID
 * @returns 수정된 양치기 정보
 */
export const shearLamb = async (shepId: number): Promise<Shepherd> => {
  const response = await apiClient.post(`/api/lamb/shepherd/${shepId}/shear`);
  return response.data.shepherd;
};

/**
 * 양 위치 이동 API 호출 (울타리 <-> 목장)
 * @param shepId 양치기 ID
 * @param location 새 위치 (1: 울타리, 0: 목장)
 * @returns 수정된 양치기 정보
 */
export const moveLamb = async (
  shepId: number,
  location: number
): Promise<Shepherd> => {
  const response = await apiClient.patch(`/api/lamb/shepherd/${shepId}/move`, {
    shepLocation: location,
  });
  return response.data.shepherd;
};

/**
 * 목장 목록 조회 API 호출
 * @returns 목장 목록
 */
export const getFarms = async (): Promise<Farm[]> => {
  const response = await apiClient.get('/api/farm');
  return response.data.farms || [];
};

/**
 * 목장 구매 API 호출
 * @param farmId 목장 ID
 * @returns 구매 결과
 */
export const buyFarm = async (farmId: number) => {
  const response = await apiClient.post(`/api/farm/${farmId}/buy`);
  return response.data;
};

/**
 * 목장 이름 짓기 API 호출
 * @param ownerId 소유자 ID
 * @param farmName 새로운 목장 이름
 * @returns 수정된 소유자 정보
 */
export const nameFarm = async (ownerId: number, farmName: string) => {
  const response = await apiClient.patch(`/api/farm/owner/${ownerId}/name`, {
    farmName,
  });
  return response.data;
};

/**
 * 목장 업무 처리 API 호출 (미니게임)
 * @param workId 업무 ID
 * @returns 업무 처리 결과
 */
export const completeWork = async (workId: number) => {
  const response = await apiClient.post(`/api/farm/work/${workId}/complete`);
  return response.data;
};
