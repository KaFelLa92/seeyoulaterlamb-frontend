/**
 * Redux Store 설정
 * - Redux Toolkit을 사용한 전역 상태 관리
 * - 사용자 인증, 약속, 양 정보 등을 관리
 */
import { configureStore } from '@reduxjs/toolkit';
import authReducer from './slices/authSlice';
import promiseReducer from './slices/promiseSlice';
import lambReducer from './slices/lambSlice';

// Redux 스토어 생성
export const store = configureStore({
  reducer: {
    auth: authReducer,       // 인증 관련 상태
    promise: promiseReducer, // 약속 관련 상태
    lamb: lambReducer,       // 양 관련 상태
  },
  // 개발 환경에서 Redux DevTools 활성화
  devTools: process.env.NODE_ENV !== 'production',
});

// TypeScript 타입 정의
export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
