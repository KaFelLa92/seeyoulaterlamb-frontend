/**
 * 양 목장 메인 페이지
 * - 내가 키우는 양 목록 표시
 * - 양 관리 기능 (밥주기, 털깎기, 이동 등)
 * - 양 등장/실종 시스템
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
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  TextField,
  AppBar,
  Toolbar,
  Avatar,
  Menu,
  MenuItem,
} from '@mui/material';
import {
  RestaurantMenu,
  ContentCut,
  SwapHoriz,
  Add,
  Logout,
  Settings,
  CalendarToday,
  AccountCircle,
} from '@mui/icons-material';
import { RootState } from '@/store';
import { Shepherd } from '@/store/slices/lambSlice';
import {
  fetchMyLambsSuccess,
  updateLambName,
  feedLamb as feedLambAction,
  shearLamb as shearLambAction,
  moveLamb as moveLambAction,
} from '@/store/slices/lambSlice';
import { logout as logoutAction } from '@/store/slices/authSlice';
import { getMyLambs, nameLamb, feedLamb, shearLamb, moveLamb } from '@/services/lambService';
import { LAMB_RANK_COLORS, LAMB_STATUS_COLORS } from '@/utils/theme';

export default function FarmPage() {
  const router = useRouter();
  const dispatch = useDispatch();
  
  // Redux 상태 가져오기
  const { user, isAuthenticated } = useSelector((state: RootState) => state.auth);
  const { myLambs, loading } = useSelector((state: RootState) => state.lamb);
  
  // 로컬 상태
  const [selectedLamb, setSelectedLamb] = useState<Shepherd | null>(null);
  const [nameDialogOpen, setNameDialogOpen] = useState(false);
  const [newName, setNewName] = useState('');
  const [anchorEl, setAnchorEl] = useState<null | HTMLElement>(null);

  /**
   * 인증 확인 및 양 목록 불러오기
   */
  useEffect(() => {
    // 로그인 안 되어 있으면 로그인 페이지로
    if (!isAuthenticated) {
      router.push('/login');
      return;
    }
    
    // 양 목록 불러오기
    loadMyLambs();
  }, [isAuthenticated]);

  /**
   * 내 양 목록 불러오기
   */
  const loadMyLambs = async () => {
    try {
      const lambs = await getMyLambs();
      dispatch(fetchMyLambsSuccess(lambs));
    } catch (error) {
      console.error('양 목록 불러오기 실패:', error);
    }
  };

  /**
   * 양 이름 짓기
   */
  const handleNameLamb = async () => {
    if (!selectedLamb || !newName.trim()) return;

    try {
      await nameLamb(selectedLamb.shepId, newName.trim());
      dispatch(updateLambName({ shepId: selectedLamb.shepId, shepName: newName.trim() }));
      setNameDialogOpen(false);
      setNewName('');
      setSelectedLamb(null);
    } catch (error) {
      console.error('양 이름 짓기 실패:', error);
      alert('이름 변경에 실패했습니다.');
    }
  };

  /**
   * 양 밥 주기
   */
  const handleFeedLamb = async (lamb: Shepherd) => {
    try {
      const updated = await feedLamb(lamb.shepId);
      dispatch(feedLambAction({ shepId: lamb.shepId, shepHungry: updated.shepHungry }));
    } catch (error) {
      console.error('양 밥 주기 실패:', error);
      alert('밥 주기에 실패했습니다.');
    }
  };

  /**
   * 양 털 깎기
   */
  const handleShearLamb = async (lamb: Shepherd) => {
    try {
      const updated = await shearLamb(lamb.shepId);
      dispatch(shearLambAction({ shepId: lamb.shepId, shepWool: updated.shepWool }));
    } catch (error) {
      console.error('양 털 깎기 실패:', error);
      alert('털 깎기에 실패했습니다.');
    }
  };

  /**
   * 양 위치 이동
   */
  const handleMoveLamb = async (lamb: Shepherd) => {
    const newLocation = lamb.shepLocation === 1 ? 0 : 1; // 울타리(1) <-> 목장(0)
    
    try {
      await moveLamb(lamb.shepId, newLocation);
      dispatch(moveLambAction({ shepId: lamb.shepId, shepLocation: newLocation }));
    } catch (error) {
      console.error('양 이동 실패:', error);
      alert('양 이동에 실패했습니다.');
    }
  };

  /**
   * 로그아웃
   */
  const handleLogout = () => {
    dispatch(logoutAction());
    router.push('/login');
  };

  /**
   * 배고픔 상태 텍스트
   */
  const getHungryText = (hungry: number) => {
    if (hungry === -1) return '배고파요 😢';
    if (hungry === 0) return '보통';
    return '배불러요 😊';
  };

  /**
   * 털 상태 텍스트
   */
  const getWoolText = (wool: number) => {
    if (wool === -1) return '털이 많아요';
    if (wool === 0) return '보통';
    return '털이 없어요';
  };

  /**
   * 위치 텍스트
   */
  const getLocationText = (location: number) => {
    if (location === -1) return '늑대에 쫓기는 중 🐺';
    if (location === 0) return '목장에 있어요 🏡';
    return '울타리에 있어요 🌾';
  };

  return (
    <Box sx={{ minHeight: '100vh', bgcolor: 'background.default' }}>
      {/* 상단 앱바 */}
      <AppBar position="static" sx={{ bgcolor: 'secondary.main', color: 'text.primary' }} elevation={0}>
        <Toolbar>
          <Typography variant="h6" component="div" sx={{ flexGrow: 1, fontWeight: 700, color: 'primary.dark' }}>
            🐑 그때만나양
          </Typography>
          
          <Chip
            label={`${user?.point || 0} P`}
            sx={{ 
              mr: 2, 
              fontWeight: 600,
              bgcolor: 'primary.main',
              color: 'white'
            }}
          />
          
          <IconButton sx={{ color: 'primary.dark' }} onClick={() => router.push('/promises')}>
            <CalendarToday />
          </IconButton>
          
          <IconButton
            sx={{ color: 'primary.dark' }}
            onClick={(e) => setAnchorEl(e.currentTarget)}
          >
            <AccountCircle />
          </IconButton>
          
          {/* 사용자 메뉴 */}
          <Menu
            anchorEl={anchorEl}
            open={Boolean(anchorEl)}
            onClose={() => setAnchorEl(null)}
          >
            <MenuItem onClick={() => router.push('/profile')}>
              <Settings sx={{ mr: 1 }} /> 설정
            </MenuItem>
            <MenuItem onClick={handleLogout}>
              <Logout sx={{ mr: 1 }} /> 로그아웃
            </MenuItem>
          </Menu>
        </Toolbar>
      </AppBar>

      <Container maxWidth="lg" sx={{ py: 4 }}>
        {/* 페이지 헤더 */}
        <Box sx={{ mb: 4 }}>
          <Typography variant="h4" gutterBottom sx={{ fontWeight: 700 }}>
            내 양 목장
          </Typography>
          <Typography variant="body1" color="text.secondary">
            {user?.userName}님의 양 {myLambs.length}마리
          </Typography>
        </Box>

        {/* 양 목록 */}
        <Grid container spacing={3}>
          {myLambs.map((lamb) => (
            <Grid item xs={12} sm={6} md={4} key={lamb.shepId}>
              <Card
                sx={{
                  height: '100%',
                  display: 'flex',
                  flexDirection: 'column',
                  transition: 'transform 0.2s',
                  '&:hover': {
                    transform: 'translateY(-4px)',
                  },
                }}
              >
                <CardContent sx={{ flexGrow: 1 }}>
                  {/* 양 이미지 영역 (임시 - 나중에 실제 이미지로 교체) */}
                  <Box
                    sx={{
                      width: '100%',
                      height: 180,
                      bgcolor: 'secondary.light', // 연한 베이지
                      borderRadius: 2,
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      mb: 2,
                      fontSize: 80,
                    }}
                  >
                    🐑
                  </Box>

                  {/* 양 이름 */}
                  <Typography variant="h6" gutterBottom sx={{ fontWeight: 600 }}>
                    {lamb.shepName || '이름 없는 양'}
                  </Typography>

                  {/* 양 상태 정보 */}
                  <Box sx={{ mb: 2 }}>
                    <Chip
                      label={getHungryText(lamb.shepHungry)}
                      size="small"
                      sx={{
                        mr: 1,
                        mb: 1,
                        bgcolor: LAMB_STATUS_COLORS.hungry[lamb.shepHungry.toString()],
                        color: '#fff',
                      }}
                    />
                    <Chip
                      label={getWoolText(lamb.shepWool)}
                      size="small"
                      sx={{
                        mr: 1,
                        mb: 1,
                        bgcolor: LAMB_STATUS_COLORS.wool[lamb.shepWool.toString()],
                        color: '#fff',
                      }}
                    />
                    <Chip
                      label={getLocationText(lamb.shepLocation)}
                      size="small"
                      sx={{
                        mb: 1,
                        bgcolor: LAMB_STATUS_COLORS.location[lamb.shepLocation.toString()],
                        color: '#fff',
                      }}
                    />
                  </Box>

                  {/* 액션 버튼들 */}
                  <Box sx={{ display: 'flex', gap: 1, flexWrap: 'wrap' }}>
                    <IconButton
                      size="small"
                      color="success"
                      onClick={() => handleFeedLamb(lamb)}
                      disabled={lamb.shepHungry === 1}
                      title="밥 주기"
                    >
                      <RestaurantMenu />
                    </IconButton>
                    <IconButton
                      size="small"
                      color="info"
                      onClick={() => handleShearLamb(lamb)}
                      disabled={lamb.shepWool === 1}
                      title="털 깎기"
                    >
                      <ContentCut />
                    </IconButton>
                    <IconButton
                      size="small"
                      color="secondary"
                      onClick={() => handleMoveLamb(lamb)}
                      disabled={lamb.shepLocation === -1}
                      title="위치 이동"
                    >
                      <SwapHoriz />
                    </IconButton>
                    <IconButton
                      size="small"
                      onClick={() => {
                        setSelectedLamb(lamb);
                        setNewName(lamb.shepName || '');
                        setNameDialogOpen(true);
                      }}
                      title="이름 짓기"
                    >
                      <Add />
                    </IconButton>
                  </Box>
                </CardContent>
              </Card>
            </Grid>
          ))}
        </Grid>

        {/* 양이 없을 때 */}
        {myLambs.length === 0 && !loading && (
          <Box sx={{ textAlign: 'center', py: 8 }}>
            <Typography variant="h5" gutterBottom color="text.secondary">
              아직 양이 없어요 😢
            </Typography>
            <Typography variant="body1" color="text.secondary" sx={{ mb: 3 }}>
              약속을 잘 지키면 양이 나타날 거예요!
            </Typography>
            <Button
              variant="contained"
              size="large"
              onClick={() => router.push('/promises/new')}
            >
              약속 잡기
            </Button>
          </Box>
        )}
      </Container>

      {/* 이름 짓기 다이얼로그 */}
      <Dialog open={nameDialogOpen} onClose={() => setNameDialogOpen(false)}>
        <DialogTitle>양 이름 짓기</DialogTitle>
        <DialogContent>
          <TextField
            autoFocus
            fullWidth
            label="양의 이름"
            value={newName}
            onChange={(e) => setNewName(e.target.value)}
            sx={{ mt: 2 }}
            inputProps={{ maxLength: 20 }}
          />
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setNameDialogOpen(false)}>취소</Button>
          <Button onClick={handleNameLamb} variant="contained">
            확인
          </Button>
        </DialogActions>
      </Dialog>
    </Box>
  );
}
