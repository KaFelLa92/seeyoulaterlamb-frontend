/**
 * 약속(Promise) Redux Slice
 * - 약속 목록 및 상세 정보 관리
 * - 약속 생성, 수정, 삭제 상태 관리
 */
import { createSlice, PayloadAction } from '@reduxjs/toolkit';

// 약속 정보 인터페이스
export interface Promise {
  promId: number;
  promTitle: string;
  promDate: string | null;
  promAlert: number;
  promAddr: string | null;
  promAddrDetail: string | null;
  promLat: number | null;
  promLng: number | null;
  promText: string;
  promMemo: string | null;
  userId: number;
  createDate: string;
  updateDate: string;
}

// 약속 상태 인터페이스
interface PromiseState {
  promises: Promise[];           // 약속 목록
  selectedPromise: Promise | null; // 선택된 약속 상세 정보
  loading: boolean;              // 로딩 상태
  error: string | null;          // 에러 메시지
}

// 초기 상태값
const initialState: PromiseState = {
  promises: [],
  selectedPromise: null,
  loading: false,
  error: null,
};

// Slice 생성
const promiseSlice = createSlice({
  name: 'promise',
  initialState,
  reducers: {
    /**
     * 약속 목록 조회 시작
     */
    fetchPromisesStart: (state) => {
      state.loading = true;
      state.error = null;
    },
    
    /**
     * 약속 목록 조회 성공
     * @param state 현재 상태
     * @param action 약속 목록 데이터
     */
    fetchPromisesSuccess: (state, action: PayloadAction<Promise[]>) => {
      state.loading = false;
      state.promises = action.payload;
      state.error = null;
    },
    
    /**
     * 약속 목록 조회 실패
     * @param state 현재 상태
     * @param action 에러 메시지
     */
    fetchPromisesFailure: (state, action: PayloadAction<string>) => {
      state.loading = false;
      state.error = action.payload;
    },
    
    /**
     * 약속 상세 정보 설정
     * @param state 현재 상태
     * @param action 선택된 약속 정보
     */
    setSelectedPromise: (state, action: PayloadAction<Promise | null>) => {
      state.selectedPromise = action.payload;
    },
    
    /**
     * 약속 추가
     * @param state 현재 상태
     * @param action 새로운 약속 정보
     */
    addPromise: (state, action: PayloadAction<Promise>) => {
      state.promises.unshift(action.payload); // 목록 맨 앞에 추가
    },
    
    /**
     * 약속 수정
     * @param state 현재 상태
     * @param action 수정된 약속 정보
     */
    updatePromise: (state, action: PayloadAction<Promise>) => {
      const index = state.promises.findIndex(p => p.promId === action.payload.promId);
      if (index !== -1) {
        state.promises[index] = action.payload;
      }
      
      // 선택된 약속도 업데이트
      if (state.selectedPromise && state.selectedPromise.promId === action.payload.promId) {
        state.selectedPromise = action.payload;
      }
    },
    
    /**
     * 약속 삭제
     * @param state 현재 상태
     * @param action 삭제할 약속 ID
     */
    deletePromise: (state, action: PayloadAction<number>) => {
      state.promises = state.promises.filter(p => p.promId !== action.payload);
      
      // 선택된 약속이 삭제되면 초기화
      if (state.selectedPromise && state.selectedPromise.promId === action.payload) {
        state.selectedPromise = null;
      }
    },
    
    /**
     * 약속 상태 초기화
     */
    resetPromises: (state) => {
      state.promises = [];
      state.selectedPromise = null;
      state.loading = false;
      state.error = null;
    },
  },
});

// 액션 내보내기
export const {
  fetchPromisesStart,
  fetchPromisesSuccess,
  fetchPromisesFailure,
  setSelectedPromise,
  addPromise,
  updatePromise,
  deletePromise,
  resetPromises,
} = promiseSlice.actions;

// 리듀서 내보내기
export default promiseSlice.reducer;
