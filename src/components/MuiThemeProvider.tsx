/**
 * Material-UI Theme Provider 컴포넌트
 * - 전체 앱에 Material-UI 테마를 제공하는 클라이언트 컴포넌트
 */
'use client';

import { ThemeProvider } from '@mui/material/styles';
import CssBaseline from '@mui/material/CssBaseline';
import theme from '@/utils/theme';

interface MuiThemeProviderProps {
  children: React.ReactNode;
}

/**
 * MUI Theme Provider
 * - Material-UI 테마를 앱 전체에 적용
 * - CssBaseline으로 기본 스타일 초기화
 */
export default function MuiThemeProvider({ children }: MuiThemeProviderProps) {
  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      {children}
    </ThemeProvider>
  );
}
