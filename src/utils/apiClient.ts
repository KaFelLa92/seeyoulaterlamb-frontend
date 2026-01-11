/**
 * Axios 인스턴스 설정
 * - API 통신용 HTTP 클라이언트
 * - JWT 토큰 자동 헤더 추가
 * - 에러 처리 인터셉터
 */
import axios from 'axios';

// Axios 인스턴스 생성
const apiClient = axios.create({
  baseURL: process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8080',
  timeout: 10000, // 10초 타임아웃
  headers: {
    'Content-Type': 'application/json',
  },
});

/**
 * 요청 인터셉터
 * - 모든 요청에 JWT 토큰을 자동으로 헤더에 추가
 */
apiClient.interceptors.request.use(
  (config) => {
    // 로컬 스토리지에서 토큰 가져오기
    if (typeof window !== 'undefined') {
      const token = localStorage.getItem('token');
      
      // 토큰이 있으면 Authorization 헤더에 추가
      if (token) {
        config.headers.Authorization = `Bearer ${token}`;
      }
    }
    
    return config;
  },
  (error) => {
    // 요청 에러 처리
    return Promise.reject(error);
  }
);

/**
 * 응답 인터셉터
 * - 401 에러(인증 실패) 시 자동 로그아웃 처리
 */
apiClient.interceptors.response.use(
  (response) => {
    // 정상 응답은 그대로 반환
    return response;
  },
  (error) => {
    // 401 에러(인증 실패)인 경우
    if (error.response && error.response.status === 401) {
      // 토큰 제거
      if (typeof window !== 'undefined') {
        localStorage.removeItem('token');
        localStorage.removeItem('user');
        
        // 로그인 페이지로 리다이렉트
        window.location.href = '/login';
      }
    }
    
    return Promise.reject(error);
  }
);

export default apiClient;
