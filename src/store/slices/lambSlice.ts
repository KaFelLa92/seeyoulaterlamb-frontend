/**
 * 양(Lamb) Redux Slice
 * - 양 목록 및 목장 정보 관리
 * - 양 키우기 게임 상태 관리
 */
import { createSlice, PayloadAction } from '@reduxjs/toolkit';

// 양 정보 인터페이스
export interface Lamb {
  lambId: number;
  lambName: string;      // 양 품종
  lambInfo: string;      // 양 소개
  lambRank: 'COMMON' | 'RARE' | 'EPIC' | 'LEGENDARY'; // 양 등급
  lambPath: string | null; // 양 일러스트 경로
  charId: number;        // 양 특성 ID
  createDate: string;
  updateDate: string;
}

// 양치기(내가 키우는 양) 정보 인터페이스
export interface Shepherd {
  shepId: number;
  shepName: string;      // 사용자가 지어준 양의 별명
  shepHungry: number;    // 배고픔 상태 (-1: 배고픔, 0: 보통, 1: 배부름)
  shepWool: number;      // 털 상태 (-1: 털 많음, 0: 보통, 1: 털 없음)
  shepLocation: number;  // 위치 (1: 울타리, 0: 목장, -1: 늑대에 쫓김)
  lambId: number;
  userId: number;
  createDate: string;
  updateDate: string;
}

// 목장 정보 인터페이스
export interface Farm {
  farmId: number;
  farmName: string;
  farmInfo: string;
  farmPath: string | null;
  farmPrice: number;
  createDate: string;
  updateDate: string;
}

// 양 상태 인터페이스
interface LambState {
  lambs: Lamb[];              // 전체 양 품종 목록
  myLambs: Shepherd[];        // 내가 키우는 양 목록
  farms: Farm[];              // 목장 목록
  selectedLamb: Lamb | null;  // 선택된 양 상세 정보
  loading: boolean;
  error: string | null;
}

// 초기 상태값
const initialState: LambState = {
  lambs: [],
  myLambs: [],
  farms: [],
  selectedLamb: null,
  loading: false,
  error: null,
};

// Slice 생성
const lambSlice = createSlice({
  name: 'lamb',
  initialState,
  reducers: {
    /**
     * 양 목록 조회 시작
     */
    fetchLambsStart: (state) => {
      state.loading = true;
      state.error = null;
    },
    
    /**
     * 전체 양 품종 목록 조회 성공
     * @param state 현재 상태
     * @param action 양 목록 데이터
     */
    fetchLambsSuccess: (state, action: PayloadAction<Lamb[]>) => {
      state.loading = false;
      state.lambs = action.payload;
      state.error = null;
    },
    
    /**
     * 내가 키우는 양 목록 조회 성공
     * @param state 현재 상태
     * @param action 양치기 목록 데이터
     */
    fetchMyLambsSuccess: (state, action: PayloadAction<Shepherd[]>) => {
      state.loading = false;
      state.myLambs = action.payload;
      state.error = null;
    },
    
    /**
     * 목장 목록 조회 성공
     * @param state 현재 상태
     * @param action 목장 목록 데이터
     */
    fetchFarmsSuccess: (state, action: PayloadAction<Farm[]>) => {
      state.loading = false;
      state.farms = action.payload;
      state.error = null;
    },
    
    /**
     * 양 조회 실패
     * @param state 현재 상태
     * @param action 에러 메시지
     */
    fetchLambsFailure: (state, action: PayloadAction<string>) => {
      state.loading = false;
      state.error = action.payload;
    },
    
    /**
     * 선택된 양 설정
     * @param state 현재 상태
     * @param action 선택된 양 정보
     */
    setSelectedLamb: (state, action: PayloadAction<Lamb | null>) => {
      state.selectedLamb = action.payload;
    },
    
    /**
     * 양 이름 짓기 (별명 설정)
     * @param state 현재 상태
     * @param action 양치기 ID와 새 이름
     */
    updateLambName: (state, action: PayloadAction<{ shepId: number; shepName: string }>) => {
      const index = state.myLambs.findIndex(l => l.shepId === action.payload.shepId);
      if (index !== -1) {
        state.myLambs[index].shepName = action.payload.shepName;
      }
    },
    
    /**
     * 양 밥 주기 (배고픔 상태 업데이트)
     * @param state 현재 상태
     * @param action 양치기 ID와 배고픔 상태
     */
    feedLamb: (state, action: PayloadAction<{ shepId: number; shepHungry: number }>) => {
      const index = state.myLambs.findIndex(l => l.shepId === action.payload.shepId);
      if (index !== -1) {
        state.myLambs[index].shepHungry = action.payload.shepHungry;
      }
    },
    
    /**
     * 양 털 깎기 (털 상태 업데이트)
     * @param state 현재 상태
     * @param action 양치기 ID와 털 상태
     */
    shearLamb: (state, action: PayloadAction<{ shepId: number; shepWool: number }>) => {
      const index = state.myLambs.findIndex(l => l.shepId === action.payload.shepId);
      if (index !== -1) {
        state.myLambs[index].shepWool = action.payload.shepWool;
      }
    },
    
    /**
     * 양 위치 이동 (울타리 <-> 목장)
     * @param state 현재 상태
     * @param action 양치기 ID와 새 위치
     */
    moveLamb: (state, action: PayloadAction<{ shepId: number; shepLocation: number }>) => {
      const index = state.myLambs.findIndex(l => l.shepId === action.payload.shepId);
      if (index !== -1) {
        state.myLambs[index].shepLocation = action.payload.shepLocation;
      }
    },
    
    /**
     * 새로운 양 추가 (등장)
     * @param state 현재 상태
     * @param action 새 양치기 정보
     */
    addMyLamb: (state, action: PayloadAction<Shepherd>) => {
      state.myLambs.push(action.payload);
    },
    
    /**
     * 양 제거 (실종)
     * @param state 현재 상태
     * @param action 제거할 양치기 ID
     */
    removeMyLamb: (state, action: PayloadAction<number>) => {
      state.myLambs = state.myLambs.filter(l => l.shepId !== action.payload);
    },
    
    /**
     * 양 상태 초기화
     */
    resetLambs: (state) => {
      state.lambs = [];
      state.myLambs = [];
      state.farms = [];
      state.selectedLamb = null;
      state.loading = false;
      state.error = null;
    },
  },
});

// 액션 내보내기
export const {
  fetchLambsStart,
  fetchLambsSuccess,
  fetchMyLambsSuccess,
  fetchFarmsSuccess,
  fetchLambsFailure,
  setSelectedLamb,
  updateLambName,
  feedLamb,
  shearLamb,
  moveLamb,
  addMyLamb,
  removeMyLamb,
  resetLambs,
} = lambSlice.actions;

// 리듀서 내보내기
export default lambSlice.reducer;
