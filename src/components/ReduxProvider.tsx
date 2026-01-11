/**
 * Redux Provider 컴포넌트
 * - 전체 앱에 Redux 스토어를 제공하는 클라이언트 컴포넌트
 * - Next.js 13+ App Router에서 클라이언트 컴포넌트로 사용
 */
'use client';

import { Provider } from 'react-redux';
import { store } from '@/store';

interface ReduxProviderProps {
  children: React.ReactNode;
}

/**
 * Redux Provider
 * - children을 Provider로 감싸서 Redux 스토어에 접근 가능하게 함
 */
export default function ReduxProvider({ children }: ReduxProviderProps) {
  return <Provider store={store}>{children}</Provider>;
}
