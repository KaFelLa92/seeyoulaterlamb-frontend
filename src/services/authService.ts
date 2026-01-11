/**
 * 인증 관련 API 서비스
 * - 로그인, 회원가입, 로그아웃 등의 API 호출 함수
 */
import apiClient from '@/utils/apiClient';

/**
 * 로그인 API 호출
 * @param email 이메일
 * @param password 비밀번호
 * @returns JWT 토큰 및 사용자 정보
 */
export const login = async (email: string, password: string) => {
  const response = await apiClient.post('/api/auth/login', {
    email,
    password,
  });
  return response.data;
};

/**
 * 회원가입 API 호출
 * @param userData 회원가입 정보
 * @returns 생성된 사용자 정보
 */
export const signup = async (userData: {
  email: string;
  password: string;
  userName: string;
  phone: string;
  addr: string;
  addrDetail: string;
}) => {
  const response = await apiClient.post('/api/auth/signup', userData);
  return response.data;
};

/**
 * 로그아웃 API 호출
 */
export const logout = async () => {
  const response = await apiClient.post('/api/auth/logout');
  return response.data;
};

/**
 * 이메일 중복 검사 API 호출
 * @param email 검사할 이메일
 * @returns 중복 여부
 */
export const checkEmailDuplicate = async (email: string) => {
  const response = await apiClient.get(`/api/auth/check-email`, {
    params: { email },
  });
  return response.data;
};

/**
 * 연락처 중복 검사 API 호출
 * @param phone 검사할 연락처
 * @returns 중복 여부
 */
export const checkPhoneDuplicate = async (phone: string) => {
  const response = await apiClient.get(`/api/auth/check-phone`, {
    params: { phone },
  });
  return response.data;
};

/**
 * 내 정보 조회 API 호출
 * @returns 현재 로그인한 사용자 정보
 */
export const getMyInfo = async () => {
  const response = await apiClient.get('/api/user/me');
  return response.data;
};

/**
 * 내 정보 수정 API 호출
 * @param userData 수정할 사용자 정보
 * @returns 수정된 사용자 정보
 */
export const updateMyInfo = async (userData: {
  password?: string;
  userName?: string;
  phone?: string;
  addr?: string;
  addrDetail?: string;
}) => {
  const response = await apiClient.put('/api/user/me', userData);
  return response.data;
};
