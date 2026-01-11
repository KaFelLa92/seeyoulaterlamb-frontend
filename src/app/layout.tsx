/**
 * 루트 레이아웃 (Root Layout)
 * - 모든 페이지의 공통 레이아웃
 * - Redux Provider와 MUI Theme Provider 적용
 */
import type { Metadata } from 'next';
import ReduxProvider from '@/components/ReduxProvider';
import MuiThemeProvider from '@/components/MuiThemeProvider';

export const metadata: Metadata = {
  title: '그때만나양 - 약속 관리 & 양 키우기',
  description: '약속을 잘 지키면 양을 키울 수 있는 귀여운 약속 관리 앱',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="ko">
      <body>
        <ReduxProvider>
          <MuiThemeProvider>
            {children}
          </MuiThemeProvider>
        </ReduxProvider>
      </body>
    </html>
  );
}
