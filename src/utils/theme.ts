/**
 * Material-UI 테마 설정
 * - 양 테마의 파스텔톤 색상 팔레트
 * - 전역 스타일 및 컴포넌트 기본 스타일
 */
import { createTheme } from '@mui/material/styles';

/**
 * 앱 테마 생성
 * - 실제 프로토타입 색상 팔레트 적용
 * - 연한 톤을 기본으로, 진한 색상은 포인트로만 사용
 */
const theme = createTheme({
  palette: {
    // 주요 색상 (Primary) - 중간 톤 코랄 (포인트 컬러)
    primary: {
      main: '#D99E89',      // 중간 톤 코랄
      light: '#E8C4B3',     // 더 연한 코랄
      dark: '#A66566',      // 진한 로즈 (포인트)
      contrastText: '#FFFFFF',
    },
    // 보조 색상 (Secondary) - 연한 베이지
    secondary: {
      main: '#F2E8DF',      // 연한 베이지
      light: '#F8F1EB',     // 더 연한 베이지
      dark: '#E5D4C5',      // 진한 베이지
      contrastText: '#0D0D0D',
    },
    // 배경 색상
    background: {
      default: '#F2F2F2',   // 연한 회색 배경
      paper: '#FFFFFF',     // 카드/종이 배경
    },
    // 텍스트 색상
    text: {
      primary: '#0D0D0D',   // 주요 텍스트 (거의 검정)
      secondary: '#666666', // 보조 텍스트
    },
    // 성공 색상 (포인트 획득 등)
    success: {
      main: '#D99E89',      // 코랄 톤으로 통일
      light: '#E8C4B3',
      dark: '#C88A73',
    },
    // 경고 색상 (배고픔 등)
    warning: {
      main: '#D99E89',      // 코랄 톤으로 통일
      light: '#E8C4B3',
      dark: '#C88A73',
    },
    // 오류 색상
    error: {
      main: '#A66566',      // 진한 로즈
      light: '#C88A8B',
      dark: '#8B4F50',
    },
    // 정보 색상
    info: {
      main: '#D9D9D9',      // 연한 회색
      light: '#E8E8E8',
      dark: '#B8B8B8',
    },
  },
  
  // 타이포그래피 설정
  typography: {
    fontFamily: [
      '-apple-system',
      'BlinkMacSystemFont',
      '"Segoe UI"',
      'Roboto',
      '"Helvetica Neue"',
      'Arial',
      'sans-serif',
      '"Apple Color Emoji"',
      '"Segoe UI Emoji"',
      '"Segoe UI Symbol"',
    ].join(','),
    h1: {
      fontSize: '2.5rem',
      fontWeight: 700,
      color: '#333333',
    },
    h2: {
      fontSize: '2rem',
      fontWeight: 600,
      color: '#333333',
    },
    h3: {
      fontSize: '1.75rem',
      fontWeight: 600,
      color: '#333333',
    },
    h4: {
      fontSize: '1.5rem',
      fontWeight: 500,
      color: '#333333',
    },
    h5: {
      fontSize: '1.25rem',
      fontWeight: 500,
      color: '#333333',
    },
    h6: {
      fontSize: '1rem',
      fontWeight: 500,
      color: '#333333',
    },
    body1: {
      fontSize: '1rem',
      color: '#333333',
    },
    body2: {
      fontSize: '0.875rem',
      color: '#666666',
    },
  },
  
  // 컴포넌트 기본 스타일
  components: {
    MuiButton: {
      styleOverrides: {
        root: {
          borderRadius: 20, // 둥근 버튼
          textTransform: 'none', // 대문자 변환 비활성화
          fontWeight: 600,
          padding: '10px 24px',
        },
        contained: {
          boxShadow: '0 4px 12px rgba(0, 0, 0, 0.1)',
          '&:hover': {
            boxShadow: '0 6px 16px rgba(0, 0, 0, 0.15)',
          },
        },
      },
    },
    MuiCard: {
      styleOverrides: {
        root: {
          borderRadius: 16, // 둥근 카드
          boxShadow: '0 4px 12px rgba(0, 0, 0, 0.08)',
        },
      },
    },
    MuiTextField: {
      styleOverrides: {
        root: {
          '& .MuiOutlinedInput-root': {
            borderRadius: 12, // 둥근 입력 필드
          },
        },
      },
    },
  },
  
  // 간격 설정 (기본 8px)
  spacing: 8,
});

export default theme;

/**
 * 양 등급별 색상 정의
 * - 실제 팔레트 기반으로 단순화
 */
export const LAMB_RANK_COLORS = {
  COMMON: '#D9D9D9',      // 연한 회색 (일반)
  RARE: '#D99E89',        // 중간 코랄 (희귀)
  EPIC: '#A66566',        // 진한 로즈 (특급)
  LEGENDARY: '#8B4F50',   // 더 진한 로즈 (전설)
};

/**
 * 양 상태별 색상 정의
 */
export const LAMB_STATUS_COLORS = {
  // 배고픔 상태
  hungry: {
    '-1': '#A66566', // 배고픔 (진한 로즈)
    '0': '#D99E89',  // 보통 (중간 코랄)
    '1': '#F2E8DF',  // 배부름 (연한 베이지)
  },
  // 털 상태
  wool: {
    '-1': '#8B4F50', // 털 많음 (진한 로즈)
    '0': '#D99E89',  // 보통 (중간 코랄)
    '1': '#F2E8DF',  // 털 없음 (연한 베이지)
  },
  // 위치 상태
  location: {
    '-1': '#A66566', // 늑대에 쫓김 (진한 로즈)
    '0': '#F2E8DF',  // 목장 (연한 베이지)
    '1': '#D9D9D9',  // 울타리 (연한 회색)
  },
};
