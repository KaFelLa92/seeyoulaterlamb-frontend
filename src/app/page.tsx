/**
 * 홈 페이지 (랜딩 페이지)
 * - 앱 소개
 * - 로그인/회원가입 버튼
 */
'use client';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useSelector } from 'react-redux';
import {
  Box,
  Container,
  Typography,
  Button,
  Grid,
  Card,
  CardContent,
} from '@mui/material';
import { RootState } from '@/store';

export default function HomePage() {
  const router = useRouter();
  const { isAuthenticated } = useSelector((state: RootState) => state.auth);

  /**
   * 로그인 상태면 목장 페이지로 리다이렉트
   */
  useEffect(() => {
    if (isAuthenticated) {
      router.push('/farm');
    }
  }, [isAuthenticated]);

  return (
    <Box sx={{ minHeight: '100vh', bgcolor: 'background.default' }}>
      {/* 히어로 섹션 */}
      <Box
        sx={{
          bgcolor: 'secondary.main', // 연한 베이지
          color: 'text.primary',      // 검정 텍스트
          py: 12,
          textAlign: 'center',
        }}
      >
        <Container maxWidth="md">
          <Typography
            variant="h2"
            component="h1"
            gutterBottom
            sx={{ fontWeight: 700, fontSize: { xs: '2.5rem', md: '3.5rem' }, color: 'primary.dark' }}
          >
            🐑 그때만나양
          </Typography>
          <Typography variant="h5" sx={{ mb: 4, color: 'text.primary' }}>
            약속을 지키면 양을 키울 수 있어요!
          </Typography>
          <Typography variant="body1" sx={{ mb: 6, color: 'text.secondary' }}>
            약속 관리와 귀여운 양 키우기를 함께 즐겨보세요
          </Typography>
          <Box sx={{ display: 'flex', gap: 2, justifyContent: 'center' }}>
            <Button
              variant="contained"
              size="large"
              onClick={() => router.push('/login')}
              sx={{
                bgcolor: 'primary.main',
                color: 'white',
                '&:hover': { bgcolor: 'primary.dark' },
              }}
            >
              로그인
            </Button>
            <Button
              variant="outlined"
              size="large"
              onClick={() => router.push('/signup')}
              sx={{
                borderColor: 'primary.main',
                color: 'primary.main',
                '&:hover': { borderColor: 'primary.dark', bgcolor: 'rgba(217, 158, 137, 0.1)' },
              }}
            >
              회원가입
            </Button>
          </Box>
        </Container>
      </Box>

      {/* 기능 소개 섹션 */}
      <Container maxWidth="lg" sx={{ py: 8 }}>
        <Typography
          variant="h4"
          align="center"
          gutterBottom
          sx={{ fontWeight: 700, mb: 6 }}
        >
          주요 기능
        </Typography>
        
        <Grid container spacing={4}>
          {/* 약속 관리 */}
          <Grid item xs={12} md={4}>
            <Card sx={{ height: '100%', textAlign: 'center' }}>
              <CardContent sx={{ p: 4 }}>
                <Box sx={{ fontSize: 60, mb: 2 }}>📅</Box>
                <Typography variant="h6" gutterBottom sx={{ fontWeight: 600 }}>
                  약속 관리
                </Typography>
                <Typography variant="body2" color="text.secondary">
                  약속 생성, 알림 설정, 메모 기능으로
                  <br />
                  약속을 쉽게 관리하세요
                </Typography>
              </CardContent>
            </Card>
          </Grid>

          {/* 양 키우기 */}
          <Grid item xs={12} md={4}>
            <Card sx={{ height: '100%', textAlign: 'center' }}>
              <CardContent sx={{ p: 4 }}>
                <Box sx={{ fontSize: 60, mb: 2 }}>🐑</Box>
                <Typography variant="h6" gutterBottom sx={{ fontWeight: 600 }}>
                  양 키우기
                </Typography>
                <Typography variant="body2" color="text.secondary">
                  약속을 잘 지키면 귀여운 양이 나타나요
                  <br />
                  양에게 밥도 주고 털도 깎아주세요
                </Typography>
              </CardContent>
            </Card>
          </Grid>

          {/* 포인트 시스템 */}
          <Grid item xs={12} md={4}>
            <Card sx={{ height: '100%', textAlign: 'center' }}>
              <CardContent sx={{ p: 4 }}>
                <Box sx={{ fontSize: 60, mb: 2 }}>⭐</Box>
                <Typography variant="h6" gutterBottom sx={{ fontWeight: 600 }}>
                  포인트 적립
                </Typography>
                <Typography variant="body2" color="text.secondary">
                  약속을 잘 지키고 목장 업무를 완료하면
                  <br />
                  포인트를 얻을 수 있어요
                </Typography>
              </CardContent>
            </Card>
          </Grid>
        </Grid>
      </Container>

      {/* CTA 섹션 */}
      <Box sx={{ bgcolor: 'secondary.light', py: 8 }}>
        <Container maxWidth="md" sx={{ textAlign: 'center' }}>
          <Typography variant="h4" gutterBottom sx={{ fontWeight: 700, color: 'primary.dark' }}>
            지금 시작해보세요!
          </Typography>
          <Typography variant="body1" sx={{ mb: 4, color: 'text.secondary' }}>
            무료로 가입하고 첫 양을 만나보세요
          </Typography>
          <Button
            variant="contained"
            size="large"
            onClick={() => router.push('/signup')}
            sx={{ bgcolor: 'primary.main', '&:hover': { bgcolor: 'primary.dark' } }}
          >
            회원가입하기
          </Button>
        </Container>
      </Box>

      {/* 푸터 */}
      <Box sx={{ bgcolor: 'grey.100', py: 4 }}>
        <Container maxWidth="lg">
          <Typography variant="body2" color="text.secondary" align="center">
            © 2025 그때만나양. All rights reserved.
          </Typography>
        </Container>
      </Box>
    </Box>
  );
}
