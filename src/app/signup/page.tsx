/**
 * 회원가입 페이지
 * - 이메일/비밀번호 회원가입
 * - 입력 유효성 검증
 * id : test@test.com
 * pw : 1234
 */
'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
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
  Grid,
} from '@mui/material';
import { 
  Visibility, 
  VisibilityOff, 
  PersonOutline, 
  LockOutlined,
  PhoneAndroid,
  Home,
} from '@mui/icons-material';
import { signup, checkEmailDuplicate, checkPhoneDuplicate } from '@/services/authService';

export default function SignupPage() {
  const router = useRouter();
  
  // 폼 상태 관리
  const [formData, setFormData] = useState({
    email: '',
    password: '',
    passwordConfirm: '',
    userName: '',
    phone: '',
    addr: '',
    addrDetail: '',
  });
  
  const [showPassword, setShowPassword] = useState(false);
  const [showPasswordConfirm, setShowPasswordConfirm] = useState(false);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  /**
   * 입력 필드 변경 핸들러
   */
  const handleChange = (field: string, value: string) => {
    setFormData(prev => ({
      ...prev,
      [field]: value,
    }));
  };

  /**
   * 이메일 중복 확인
   */
  const handleCheckEmail = async () => {
    if (!formData.email) {
      alert('이메일을 입력해주세요.');
      return;
    }

    try {
      const result = await checkEmailDuplicate(formData.email);
      if (result.isDuplicate) {
        alert('이미 사용 중인 이메일입니다.');
      } else {
        alert('사용 가능한 이메일입니다.');
      }
    } catch (error) {
      console.error('이메일 중복 확인 오류:', error);
      alert('이메일 중복 확인 중 오류가 발생했습니다.');
    }
  };

  /**
   * 연락처 중복 확인
   */
  const handleCheckPhone = async () => {
    if (!formData.phone) {
      alert('연락처를 입력해주세요.');
      return;
    }

    try {
      const result = await checkPhoneDuplicate(formData.phone);
      if (result.isDuplicate) {
        alert('이미 사용 중인 연락처입니다.');
      } else {
        alert('사용 가능한 연락처입니다.');
      }
    } catch (error) {
      console.error('연락처 중복 확인 오류:', error);
      alert('연락처 중복 확인 중 오류가 발생했습니다.');
    }
  };

  /**
   * 회원가입 처리
   */
  const handleSignup = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    // 유효성 검증
    if (!formData.email || !formData.password || !formData.userName || 
        !formData.phone || !formData.addr) {
      setError('필수 항목을 모두 입력해주세요.');
      return;
    }

    if (formData.password !== formData.passwordConfirm) {
      setError('비밀번호가 일치하지 않습니다.');
      return;
    }

    if (formData.password.length < 8) {
      setError('비밀번호는 8자 이상이어야 합니다.');
      return;
    }

    setLoading(true);

    try {
      await signup({
        email: formData.email,
        password: formData.password,
        userName: formData.userName,
        phone: formData.phone,
        addr: formData.addr,
        addrDetail: formData.addrDetail,
      });
      
      alert('회원가입이 완료되었습니다!');
      router.push('/login');
    } catch (err: any) {
      console.error('회원가입 에러:', err);
      setError(err.response?.data?.message || '회원가입 중 오류가 발생했습니다.');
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
            새로운 계정 만들기
          </Typography>
        </Box>

        {/* 회원가입 카드 */}
        <Card sx={{ width: '100%', maxWidth: 500 }}>
          <CardContent sx={{ p: 4 }}>
            <Typography variant="h5" component="h2" gutterBottom sx={{ mb: 3, fontWeight: 600 }}>
              회원가입
            </Typography>

            {/* 에러 메시지 */}
            {error && (
              <Alert severity="error" sx={{ mb: 3 }}>
                {error}
              </Alert>
            )}

            {/* 회원가입 폼 */}
            <form onSubmit={handleSignup}>
              {/* 이메일 */}
              <Box sx={{ mb: 2 }}>
                <Grid container spacing={1}>
                  <Grid item xs={9}>
                    <TextField
                      fullWidth
                      label="이메일"
                      type="email"
                      value={formData.email}
                      onChange={(e) => handleChange('email', e.target.value)}
                      required
                      InputProps={{
                        startAdornment: (
                          <InputAdornment position="start">
                            <PersonOutline />
                          </InputAdornment>
                        ),
                      }}
                    />
                  </Grid>
                  <Grid item xs={3}>
                    <Button
                      fullWidth
                      variant="outlined"
                      onClick={handleCheckEmail}
                      sx={{ height: '56px' }}
                    >
                      중복확인
                    </Button>
                  </Grid>
                </Grid>
              </Box>

              {/* 비밀번호 */}
              <TextField
                fullWidth
                label="비밀번호"
                type={showPassword ? 'text' : 'password'}
                value={formData.password}
                onChange={(e) => handleChange('password', e.target.value)}
                required
                sx={{ mb: 2 }}
                helperText="8자 이상 입력해주세요"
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

              {/* 비밀번호 확인 */}
              <TextField
                fullWidth
                label="비밀번호 확인"
                type={showPasswordConfirm ? 'text' : 'password'}
                value={formData.passwordConfirm}
                onChange={(e) => handleChange('passwordConfirm', e.target.value)}
                required
                sx={{ mb: 2 }}
                InputProps={{
                  startAdornment: (
                    <InputAdornment position="start">
                      <LockOutlined />
                    </InputAdornment>
                  ),
                  endAdornment: (
                    <InputAdornment position="end">
                      <IconButton
                        onClick={() => setShowPasswordConfirm(!showPasswordConfirm)}
                        edge="end"
                      >
                        {showPasswordConfirm ? <VisibilityOff /> : <Visibility />}
                      </IconButton>
                    </InputAdornment>
                  ),
                }}
              />

              {/* 이름 */}
              <TextField
                fullWidth
                label="이름"
                value={formData.userName}
                onChange={(e) => handleChange('userName', e.target.value)}
                required
                sx={{ mb: 2 }}
                inputProps={{ maxLength: 30 }}
              />

              {/* 연락처 */}
              <Box sx={{ mb: 2 }}>
                <Grid container spacing={1}>
                  <Grid item xs={9}>
                    <TextField
                      fullWidth
                      label="연락처"
                      value={formData.phone}
                      onChange={(e) => handleChange('phone', e.target.value)}
                      required
                      placeholder="010-0000-0000"
                      InputProps={{
                        startAdornment: (
                          <InputAdornment position="start">
                            <PhoneAndroid />
                          </InputAdornment>
                        ),
                      }}
                    />
                  </Grid>
                  <Grid item xs={3}>
                    <Button
                      fullWidth
                      variant="outlined"
                      onClick={handleCheckPhone}
                      sx={{ height: '56px' }}
                    >
                      중복확인
                    </Button>
                  </Grid>
                </Grid>
              </Box>

              {/* 주소 */}
              <TextField
                fullWidth
                label="주소"
                value={formData.addr}
                onChange={(e) => handleChange('addr', e.target.value)}
                required
                sx={{ mb: 2 }}
                InputProps={{
                  startAdornment: (
                    <InputAdornment position="start">
                      <Home />
                    </InputAdornment>
                  ),
                }}
              />

              {/* 상세 주소 */}
              <TextField
                fullWidth
                label="상세 주소"
                value={formData.addrDetail}
                onChange={(e) => handleChange('addrDetail', e.target.value)}
                required
                sx={{ mb: 3 }}
              />

              {/* 회원가입 버튼 */}
              <Button
                type="submit"
                fullWidth
                variant="contained"
                size="large"
                disabled={loading}
                sx={{ mb: 2 }}
              >
                {loading ? '가입 중...' : '회원가입'}
              </Button>

              {/* 로그인 링크 */}
              <Box sx={{ textAlign: 'center' }}>
                <Typography variant="body2" color="text.secondary">
                  이미 계정이 있으신가요?{' '}
                  <Link href="/login" underline="hover" sx={{ fontWeight: 600 }}>
                    로그인
                  </Link>
                </Typography>
              </Box>
            </form>
          </CardContent>
        </Card>
      </Box>
    </Container>
  );
}