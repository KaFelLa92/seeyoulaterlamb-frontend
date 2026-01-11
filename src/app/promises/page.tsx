/**
 * 약속 목록 페이지
 * - 내가 생성한 약속 목록 표시
 * - 약속 상세보기, 수정, 삭제 기능
 * - 새 약속 생성 버튼
 */
'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { useSelector, useDispatch } from 'react-redux';
import {
  Box,
  Container,
  Grid,
  Card,
  CardContent,
  Typography,
  Button,
  Chip,
  IconButton,
  AppBar,
  Toolbar,
  Fab,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogContentText,
  DialogActions,
} from '@mui/material';
import {
  Add,
  ArrowBack,
  Edit,
  Delete,
  Place,
  Schedule,
  Notifications,
} from '@mui/icons-material';
import dayjs from 'dayjs';
import { RootState } from '@/store';
import { Promise } from '@/store/slices/promiseSlice';
import {
  fetchPromisesSuccess,
  deletePromise as deletePromiseAction,
} from '@/store/slices/promiseSlice';
import { getPromises, deletePromise } from '@/services/promiseService';

export default function PromisesPage() {
  const router = useRouter();
  const dispatch = useDispatch();
  
  // Redux 상태
  const { isAuthenticated } = useSelector((state: RootState) => state.auth);
  const { promises, loading } = useSelector((state: RootState) => state.promise);
  
  // 로컬 상태
  const [deleteDialogOpen, setDeleteDialogOpen] = useState(false);
  const [selectedPromise, setSelectedPromise] = useState<Promise | null>(null);

  /**
   * 인증 확인 및 약속 목록 불러오기
   */
  useEffect(() => {
    if (!isAuthenticated) {
      router.push('/login');
      return;
    }
    
    loadPromises();
  }, [isAuthenticated]);

  /**
   * 약속 목록 불러오기
   */
  const loadPromises = async () => {
    try {
      const promiseList = await getPromises();
      dispatch(fetchPromisesSuccess(promiseList));
    } catch (error) {
      console.error('약속 목록 불러오기 실패:', error);
    }
  };

  /**
   * 약속 삭제
   */
  const handleDeletePromise = async () => {
    if (!selectedPromise) return;

    try {
      await deletePromise(selectedPromise.promId);
      dispatch(deletePromiseAction(selectedPromise.promId));
      setDeleteDialogOpen(false);
      setSelectedPromise(null);
    } catch (error) {
      console.error('약속 삭제 실패:', error);
      alert('약속 삭제에 실패했습니다.');
    }
  };

  /**
   * 약속 날짜 포맷팅
   */
  const formatDate = (dateStr: string | null) => {
    if (!dateStr) return '시간 미정';
    return dayjs(dateStr).format('YYYY년 M월 D일 HH:mm');
  };

  /**
   * 약속까지 남은 시간
   */
  const getTimeUntil = (dateStr: string | null) => {
    if (!dateStr) return '';
    
    const now = dayjs();
    const promDate = dayjs(dateStr);
    const diff = promDate.diff(now, 'day');
    
    if (diff < 0) return '지난 약속';
    if (diff === 0) return '오늘';
    if (diff === 1) return '내일';
    return `D-${diff}`;
  };

  /**
   * 약속 카드 색상 (날짜 기준)
   */
  const getCardColor = (dateStr: string | null) => {
    if (!dateStr) return 'grey.100';
    
    const now = dayjs();
    const promDate = dayjs(dateStr);
    const diff = promDate.diff(now, 'hour');
    
    if (diff < 0) return 'grey.100'; // 지난 약속
    if (diff < 24) return '#FFE5E5'; // 24시간 이내 (연한 빨강)
    if (diff < 72) return '#FFF4E5'; // 3일 이내 (연한 주황)
    return '#E8F5E9'; // 여유 있음 (연한 초록)
  };

  return (
    <Box sx={{ minHeight: '100vh', bgcolor: 'background.default', pb: 10 }}>
      {/* 상단 앱바 */}
      <AppBar position="static" sx={{ bgcolor: 'secondary.main', color: 'text.primary' }} elevation={0}>
        <Toolbar>
          <IconButton
            edge="start"
            sx={{ color: 'primary.dark' }}
            onClick={() => router.push('/farm')}
          >
            <ArrowBack />
          </IconButton>
          <Typography variant="h6" component="div" sx={{ flexGrow: 1, fontWeight: 700, ml: 1, color: 'primary.dark' }}>
            내 약속
          </Typography>
        </Toolbar>
      </AppBar>

      <Container maxWidth="lg" sx={{ py: 4 }}>
        {/* 페이지 헤더 */}
        <Box sx={{ mb: 4 }}>
          <Typography variant="h4" gutterBottom sx={{ fontWeight: 700 }}>
            약속 목록
          </Typography>
          <Typography variant="body1" color="text.secondary">
            총 {promises.length}개의 약속
          </Typography>
        </Box>

        {/* 약속 목록 */}
        <Grid container spacing={3}>
          {promises.map((promise) => (
            <Grid item xs={12} md={6} lg={4} key={promise.promId}>
              <Card
                sx={{
                  height: '100%',
                  bgcolor: getCardColor(promise.promDate),
                  cursor: 'pointer',
                  transition: 'transform 0.2s, box-shadow 0.2s',
                  '&:hover': {
                    transform: 'translateY(-4px)',
                    boxShadow: 4,
                  },
                }}
                onClick={() => router.push(`/promises/${promise.promId}`)}
              >
                <CardContent>
                  {/* 약속 제목 */}
                  <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'start', mb: 2 }}>
                    <Typography variant="h6" sx={{ fontWeight: 600, flexGrow: 1 }}>
                      {promise.promTitle}
                    </Typography>
                    {promise.promDate && (
                      <Chip
                        label={getTimeUntil(promise.promDate)}
                        size="small"
                        color={getTimeUntil(promise.promDate) === '오늘' ? 'error' : 'default'}
                      />
                    )}
                  </Box>

                  {/* 약속 내용 */}
                  <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
                    {promise.promText}
                  </Typography>

                  {/* 약속 정보 */}
                  <Box sx={{ mb: 2 }}>
                    {/* 날짜/시간 */}
                    {promise.promDate && (
                      <Box sx={{ display: 'flex', alignItems: 'center', mb: 1 }}>
                        <Schedule sx={{ fontSize: 18, mr: 1, color: 'text.secondary' }} />
                        <Typography variant="body2" color="text.secondary">
                          {formatDate(promise.promDate)}
                        </Typography>
                      </Box>
                    )}
                    
                    {/* 장소 */}
                    {promise.promAddr && (
                      <Box sx={{ display: 'flex', alignItems: 'center', mb: 1 }}>
                        <Place sx={{ fontSize: 18, mr: 1, color: 'text.secondary' }} />
                        <Typography variant="body2" color="text.secondary" noWrap>
                          {promise.promAddr}
                        </Typography>
                      </Box>
                    )}
                    
                    {/* 알림 */}
                    {promise.promAlert > 0 && (
                      <Box sx={{ display: 'flex', alignItems: 'center' }}>
                        <Notifications sx={{ fontSize: 18, mr: 1, color: 'text.secondary' }} />
                        <Typography variant="body2" color="text.secondary">
                          {promise.promAlert}분 전 알림
                        </Typography>
                      </Box>
                    )}
                  </Box>

                  {/* 액션 버튼 */}
                  <Box sx={{ display: 'flex', gap: 1, justifyContent: 'flex-end' }}>
                    <IconButton
                      size="small"
                      color="primary"
                      onClick={(e) => {
                        e.stopPropagation();
                        router.push(`/promises/${promise.promId}/edit`);
                      }}
                    >
                      <Edit fontSize="small" />
                    </IconButton>
                    <IconButton
                      size="small"
                      color="error"
                      onClick={(e) => {
                        e.stopPropagation();
                        setSelectedPromise(promise);
                        setDeleteDialogOpen(true);
                      }}
                    >
                      <Delete fontSize="small" />
                    </IconButton>
                  </Box>
                </CardContent>
              </Card>
            </Grid>
          ))}
        </Grid>

        {/* 약속이 없을 때 */}
        {promises.length === 0 && !loading && (
          <Box sx={{ textAlign: 'center', py: 8 }}>
            <Typography variant="h5" gutterBottom color="text.secondary">
              아직 약속이 없어요
            </Typography>
            <Typography variant="body1" color="text.secondary" sx={{ mb: 3 }}>
              첫 약속을 만들어보세요!
            </Typography>
            <Button
              variant="contained"
              size="large"
              startIcon={<Add />}
              onClick={() => router.push('/promises/new')}
            >
              약속 잡기
            </Button>
          </Box>
        )}
      </Container>

      {/* 새 약속 생성 Floating Action Button */}
      <Fab
        color="primary"
        aria-label="add"
        sx={{
          position: 'fixed',
          bottom: 24,
          right: 24,
        }}
        onClick={() => router.push('/promises/new')}
      >
        <Add />
      </Fab>

      {/* 삭제 확인 다이얼로그 */}
      <Dialog open={deleteDialogOpen} onClose={() => setDeleteDialogOpen(false)}>
        <DialogTitle>약속 삭제</DialogTitle>
        <DialogContent>
          <DialogContentText>
            "{selectedPromise?.promTitle}" 약속을 삭제하시겠습니까?
            <br />
            삭제된 약속은 복구할 수 없습니다.
          </DialogContentText>
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setDeleteDialogOpen(false)}>취소</Button>
          <Button onClick={handleDeletePromise} color="error" variant="contained">
            삭제
          </Button>
        </DialogActions>
      </Dialog>
    </Box>
  );
}
