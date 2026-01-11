/**
 * 약속 생성 페이지
 * - 새로운 약속 생성 폼
 * - 날짜/시간, 장소, 알림 설정
 */
'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { useDispatch } from 'react-redux';
import {
  Box,
  Container,
  Card,
  CardContent,
  TextField,
  Button,
  Typography,
  AppBar,
  Toolbar,
  IconButton,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
} from '@mui/material';
import { ArrowBack } from '@mui/icons-material';
import { addPromise } from '@/store/slices/promiseSlice';
import { createPromise } from '@/services/promiseService';

export default function NewPromisePage() {
  const router = useRouter();
  const dispatch = useDispatch();
  
  // 폼 상태
  const [formData, setFormData] = useState({
    promTitle: '',
    promDate: '',
    promAlert: 0,
    promAddr: '',
    promAddrDetail: '',
    promText: '',
    promMemo: '',
  });
  
  const [loading, setLoading] = useState(false);

  /**
   * 입력 변경 핸들러
   */
  const handleChange = (field: string, value: any) => {
    setFormData(prev => ({
      ...prev,
      [field]: value,
    }));
  };

  /**
   * 약속 생성 제출
   */
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      // 필수 필드 검증
      if (!formData.promTitle.trim()) {
        alert('약속 제목을 입력해주세요.');
        setLoading(false);
        return;
      }
      
      if (!formData.promText.trim()) {
        alert('약속 내용을 입력해주세요.');
        setLoading(false);
        return;
      }

      // API 호출
      const newPromise = await createPromise({
        ...formData,
        promDate: formData.promDate || undefined,
        promAddr: formData.promAddr || undefined,
        promAddrDetail: formData.promAddrDetail || undefined,
        promMemo: formData.promMemo || undefined,
      });
      
      // Redux 스토어에 추가
      dispatch(addPromise(newPromise));
      
      // 약속 목록 페이지로 이동
      router.push('/promises');
    } catch (error) {
      console.error('약속 생성 실패:', error);
      alert('약속 생성에 실패했습니다.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <Box sx={{ minHeight: '100vh', bgcolor: 'background.default' }}>
      {/* 상단 앱바 */}
      <AppBar position="static" sx={{ bgcolor: 'secondary.main', color: 'text.primary' }} elevation={0}>
        <Toolbar>
          <IconButton
            edge="start"
            sx={{ color: 'primary.dark' }}
            onClick={() => router.back()}
          >
            <ArrowBack />
          </IconButton>
          <Typography variant="h6" component="div" sx={{ flexGrow: 1, fontWeight: 700, ml: 1, color: 'primary.dark' }}>
            새 약속 만들기
          </Typography>
        </Toolbar>
      </AppBar>

      <Container maxWidth="md" sx={{ py: 4 }}>
        <Card>
          <CardContent sx={{ p: 4 }}>
            <form onSubmit={handleSubmit}>
              {/* 약속 제목 */}
              <TextField
                fullWidth
                required
                label="약속 제목"
                value={formData.promTitle}
                onChange={(e) => handleChange('promTitle', e.target.value)}
                sx={{ mb: 3 }}
                inputProps={{ maxLength: 100 }}
                helperText="예: 친구랑 영화 보기"
              />

              {/* 약속 내용 */}
              <TextField
                fullWidth
                required
                multiline
                rows={3}
                label="약속 내용"
                value={formData.promText}
                onChange={(e) => handleChange('promText', e.target.value)}
                sx={{ mb: 3 }}
                helperText="약속에 대한 자세한 내용을 입력해주세요"
              />

              {/* 약속 날짜/시간 */}
              <TextField
                fullWidth
                type="datetime-local"
                label="약속 날짜 및 시간"
                value={formData.promDate}
                onChange={(e) => handleChange('promDate', e.target.value)}
                sx={{ mb: 3 }}
                InputLabelProps={{ shrink: true }}
                helperText="시간이 정해지지 않았다면 비워두세요"
              />

              {/* 알림 설정 */}
              <FormControl fullWidth sx={{ mb: 3 }}>
                <InputLabel>알림 설정</InputLabel>
                <Select
                  value={formData.promAlert}
                  onChange={(e) => handleChange('promAlert', e.target.value)}
                  label="알림 설정"
                >
                  <MenuItem value={0}>알림 없음</MenuItem>
                  <MenuItem value={10}>10분 전</MenuItem>
                  <MenuItem value={30}>30분 전</MenuItem>
                  <MenuItem value={60}>1시간 전</MenuItem>
                  <MenuItem value={120}>2시간 전</MenuItem>
                  <MenuItem value={1440}>1일 전</MenuItem>
                </Select>
              </FormControl>

              {/* 약속 장소 */}
              <TextField
                fullWidth
                label="약속 장소"
                value={formData.promAddr}
                onChange={(e) => handleChange('promAddr', e.target.value)}
                sx={{ mb: 2 }}
                helperText="예: 강남역 CGV"
              />

              {/* 상세 장소 */}
              <TextField
                fullWidth
                label="상세 장소"
                value={formData.promAddrDetail}
                onChange={(e) => handleChange('promAddrDetail', e.target.value)}
                sx={{ mb: 3 }}
                helperText="예: 3층 로비"
              />

              {/* 메모 */}
              <TextField
                fullWidth
                multiline
                rows={2}
                label="메모 (선택)"
                value={formData.promMemo}
                onChange={(e) => handleChange('promMemo', e.target.value)}
                sx={{ mb: 4 }}
                helperText="추가로 기억하고 싶은 내용을 적어주세요"
              />

              {/* 제출 버튼 */}
              <Box sx={{ display: 'flex', gap: 2 }}>
                <Button
                  fullWidth
                  variant="outlined"
                  size="large"
                  onClick={() => router.back()}
                  disabled={loading}
                >
                  취소
                </Button>
                <Button
                  fullWidth
                  type="submit"
                  variant="contained"
                  size="large"
                  disabled={loading}
                >
                  {loading ? '생성 중...' : '약속 만들기'}
                </Button>
              </Box>
            </form>
          </CardContent>
        </Card>

        {/* 도움말 */}
        <Box sx={{ mt: 3, p: 2, bgcolor: 'secondary.light', borderRadius: 2, border: '1px solid', borderColor: 'secondary.dark' }}>
          <Typography variant="body2" color="text.secondary">
            💡 <strong>팁:</strong> 약속을 잘 지키면 양이 나타나고 포인트를 얻을 수 있어요!
          </Typography>
        </Box>
      </Container>
    </Box>
  );
}
