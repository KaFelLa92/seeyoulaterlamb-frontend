/**
 * 로그인 페이지
 * - 이메일과 비밀번호로 로그인
 * - JWT 토큰 기반 인증
 */
'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { useDispatch } from 'react-redux';
import {
  Box,
  Card,
  CardContent,
  TextField,
  Button,
  Typography,
  Link,
  Alert,
  Container,
  InputAdornment,
  IconButton,
} from '@mui/material';
import { Visibility, VisibilityOff, PersonOutline, LockOutlined } from '@mui/icons-material';
import { login } from '@/services/authService';
import { loginSuccess } from '@/store/slices/authSlice';

export default function LoginPage() {
  const router = useRouter();
  const dispatch = useDispatch();

  // 폼 상태 관리
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  /**
   * 로그인 처리 함수
   * - API 호출 후 Redux 스토어에 사용자 정보 저장
   * - 성공 시 메인 페이지로 이동
   */
  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      // 로그인 API 호출
      const response = await login(email, password);

      if (response.success) {
        // LocalStorage에 토큰 저장
        localStorage.setItem('accessToken', response.accessToken);
        localStorage.setItem('refreshToken', response.refreshToken);
        localStorage.setItem('user', JSON.stringify(response.user));

        // Redux 스토어에 저장
        dispatch(loginSuccess({
          token: response.accessToken,
          user: response.user,
        }));

        router.push('/farm');
      } else {
        setError(response.message || '로그인에 실패했습니다.');
      }
    } catch (err: any) {
      console.error('로그인 에러:', err);
      setError(err.response?.data?.message || '로그인 중 오류가 발생했습니다.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <Container maxWidth="sm">
      <Box
        sx={{
          minHeight: '100vh',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'center',
          alignItems: 'center',
          py: 4,
        }}
      >
        {/* 로고/타이틀 영역 */}
        <Box sx={{ textAlign: 'center', mb: 4 }}>
          <Typography variant="h3" component="h1" gutterBottom sx={{ fontWeight: 700, color: 'primary.dark' }}>
            🐑 그때만나양
          </Typography>
          <Typography variant="body1" color="text.secondary">
            약속을 지키면 양을 키울 수 있어요!
          </Typography>
        </Box>

        {/* 로그인 카드 */}
        <Card sx={{ width: '100%', maxWidth: 450 }}>
          <CardContent sx={{ p: 4 }}>
            <Typography variant="h5" component="h2" gutterBottom sx={{ mb: 3, fontWeight: 600 }}>
              로그인
            </Typography>

            {/* 에러 메시지 */}
            {error && (
              <Alert severity="error" sx={{ mb: 3 }}>
                {error}
              </Alert>
            )}

            {/* 로그인 폼 */}
            <form onSubmit={handleLogin}>
              {/* 이메일 입력 */}
              <TextField
                fullWidth
                label="이메일"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                sx={{ mb: 2 }}
                InputProps={{
                  startAdornment: (
                    <InputAdornment position="start">
                      <PersonOutline />
                    </InputAdornment>
                  ),
                }}
              />

              {/* 비밀번호 입력 */}
              <TextField
                fullWidth
                label="비밀번호"
                type={showPassword ? 'text' : 'password'}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                sx={{ mb: 3 }}
                InputProps={{
                  startAdornment: (
                    <InputAdornment position="start">
                      <LockOutlined />
                    </InputAdornment>
                  ),
                  endAdornment: (
                    <InputAdornment position="end">
                      <IconButton
                        onClick={() => setShowPassword(!showPassword)}
                        edge="end"
                      >
                        {showPassword ? <VisibilityOff /> : <Visibility />}
                      </IconButton>
                    </InputAdornment>
                  ),
                }}
              />

              {/* 로그인 버튼 */}
              <Button
                type="submit"
                fullWidth
                variant="contained"
                size="large"
                disabled={loading}
                sx={{ mb: 2 }}
              >
                {loading ? '로그인 중...' : '로그인'}
              </Button>

              {/* 회원가입 링크 */}
              <Box sx={{ textAlign: 'center' }}>
                <Typography variant="body2" color="text.secondary">
                  아직 계정이 없으신가요?{' '}
                  <Link href="/signup" underline="hover" sx={{ fontWeight: 600 }}>
                    회원가입
                  </Link>
                </Typography>
              </Box>
            </form>
          </CardContent>
        </Card>

        {/* 하단 링크 */}
        <Box sx={{ mt: 3, textAlign: 'center' }}>
          <Link href="/find-email" underline="hover" sx={{ mr: 2 }}>
            이메일 찾기
          </Link>
          <Link href="/find-password" underline="hover">
            비밀번호 찾기
          </Link>
        </Box>
      </Box>
    </Container>
  );
}
