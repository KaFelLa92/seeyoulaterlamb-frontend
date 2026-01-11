/**
 * 인증(Auth) Redux Slice
 * - 로그인/로그아웃 상태 관리
 * - JWT 토큰 관리
 * - 사용자 정보 저장
 */
import { createSlice, PayloadAction } from '@reduxjs/toolkit';

// 인증 상태 인터페이스 정의
interface AuthState {
  isAuthenticated: boolean;  // 로그인 여부
  token: string | null;       // JWT 토큰
  user: User | null;          // 사용자 정보
}

// 사용자 정보 인터페이스
interface User {
  userId: number;
  email: string;
  userName: string;
  phone: string;
  addr: string;
  addrDetail: string;
  point: number;
  userState: number;
  signupType: number;
  role: string;
}

// 초기 상태값 설정
const initialState: AuthState = {
  isAuthenticated: false,
  token: null,
  user: null,
};

// Slice 생성
const authSlice = createSlice({
  name: 'auth',
  initialState,
  reducers: {
    /**
     * 로그인 성공 시 호출되는 액션
     * @param state 현재 상태
     * @param action 페이로드 (토큰, 사용자 정보)
     */
    loginSuccess: (state, action: PayloadAction<{ token: string; user: User }>) => {
      state.isAuthenticated = true;
      state.token = action.payload.token;
      state.user = action.payload.user;
      
      // 로컬 스토리지에 토큰 저장 (브라우저 새로고침 시에도 유지)
      if (typeof window !== 'undefined') {
        localStorage.setItem('token', action.payload.token);
        localStorage.setItem('user', JSON.stringify(action.payload.user));
      }
    },
    
    /**
     * 로그아웃 시 호출되는 액션
     * - 모든 인증 정보 초기화
     */
    logout: (state) => {
      state.isAuthenticated = false;
      state.token = null;
      state.user = null;
      
      // 로컬 스토리지에서 토큰 제거
      if (typeof window !== 'undefined') {
        localStorage.removeItem('token');
        localStorage.removeItem('user');
      }
    },
    
    /**
     * 저장된 토큰으로 인증 상태 복원
     * - 페이지 새로고침 시 사용
     */
    restoreAuth: (state) => {
      if (typeof window !== 'undefined') {
        const token = localStorage.getItem('token');
        const userStr = localStorage.getItem('user');
        
        if (token && userStr) {
          state.isAuthenticated = true;
          state.token = token;
          state.user = JSON.parse(userStr);
        }
      }
    },
    
    /**
     * 사용자 정보 업데이트
     * @param state 현재 상태
     * @param action 업데이트할 사용자 정보
     */
    updateUser: (state, action: PayloadAction<Partial<User>>) => {
      if (state.user) {
        state.user = { ...state.user, ...action.payload };
        
        // 로컬 스토리지에도 반영
        if (typeof window !== 'undefined') {
          localStorage.setItem('user', JSON.stringify(state.user));
        }
      }
    },
  },
});

// 액션 내보내기
export const { loginSuccess, logout, restoreAuth, updateUser } = authSlice.actions;

// 리듀서 내보내기
export default authSlice.reducer;
