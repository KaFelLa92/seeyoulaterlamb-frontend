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
import { Lamb } from '@/store/slices/lambSlice';
import {
  fetchMyLambsSuccess,
  updateLambName,
  feedLamb as feedLambAction,
  shearLamb as shearLambAction,
  moveLamb as moveLambAction,
} from '@/store/slices/lambSlice';
import { logout as logoutAction } from '@/store/slices/authSlice';
import { getAllLambs, nameLamb, feedLamb, shearLamb, moveLamb } from '@/services/lambService';
import { LAMB_RANK_COLORS, LAMB_STATUS_COLORS } from '@/utils/theme';

export default function FarmPage() {
  const router = useRouter();
  const dispatch = useDispatch();
  
  const { user, isAuthenticated } = useSelector((state: RootState) => state.auth);
  const { myLambs, loading } = useSelector((state: RootState) => state.lamb);
  
  // ✅ Shepherd → Lamb
  const [selectedLamb, setSelectedLamb] = useState<Lamb | null>(null);
  const [nameDialogOpen, setNameDialogOpen] = useState(false);
  const [newName, setNewName] = useState('');
  const [anchorEl, setAnchorEl] = useState<null | HTMLElement>(null);

  useEffect(() => {
    if (!isAuthenticated) {
      router.push('/login');
      return;
    }
    loadMyLambs();
  }, [isAuthenticated]);

  /**
   * ✅ 내 양 목록 불러오기 (PageResponse 처리)
   */
  const loadMyLambs = async () => {
    try {
      const response = await getAllLambs({
        page: 0,
        size: 100,  // 페이징 없이 많이 가져오기
        sortBy: 'createDate',
        direction: 'DESC'
      });
      
      // ✅ PageResponse 구조에서 content 추출
      dispatch(fetchMyLambsSuccess(response.content || []));
    } catch (error) {
      console.error('양 목록 불러오기 실패:', error);
    }
  };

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
   * ✅ 양 밥 주기 (필드명 수정)
   */
  const handleFeedLamb = async (lamb: Lamb) => {
    try {
      const updated = await feedLamb(lamb.shepId);
      // shepHungry → shepHunger
      dispatch(feedLambAction({ shepId: lamb.shepId, shepHunger: updated.shepHunger }));
    } catch (error) {
      console.error('양 밥 주기 실패:', error);
      alert('밥 주기에 실패했습니다.');
    }
  };

  /**
   * ✅ 양 털 깎기 (필드명 수정)
   */
  const handleShearLamb = async (lamb: Lamb) => {
    try {
      const updated = await shearLamb(lamb.shepId);
      // shepWool → shepFur
      dispatch(shearLambAction({ shepId: lamb.shepId, shepFur: updated.shepFur }));
    } catch (error) {
      console.error('양 털 깎기 실패:', error);
      alert('털 깎기에 실패했습니다.');
    }
  };

  /**
   * ✅ 양 위치 이동 (필드명 수정)
   */
  const handleMoveLamb = async (lamb: Lamb) => {
    // shepLocation → shepExist
    const newLocation = lamb.shepExist === 1 ? 0 : 1;
    
    try {
      await moveLamb(lamb.shepId, newLocation);
      dispatch(moveLambAction({ shepId: lamb.shepId, shepExist: newLocation }));
    } catch (error) {
      console.error('양 이동 실패:', error);
      alert('양 이동에 실패했습니다.');
    }
  };

  const handleLogout = () => {
    dispatch(logoutAction());
    router.push('/login');
  };

  /**
   * ✅ 배고픔 상태 (shepHungry → shepHunger)
   */
  const getHungryText = (hungry: number) => {
    if (hungry === -1) return '배고파요 😢';
    if (hungry === 0) return '보통';
    return '배불러요 😊';
  };

  /**
   * ✅ 털 상태 (shepWool → shepFur)
   */
  const getFurText = (fur: number) => {
    if (fur === -1) return '털이 많아요';
    if (fur === 0) return '보통';
    return '털이 없어요';
  };

  /**
   * ✅ 위치 (shepLocation → shepExist)
   */
  const getLocationText = (location: number) => {
    if (location === -1) return '늑대에 쫓기는 중 🐺';
    if (location === 0) return '목장에 있어요 🏡';
    return '울타리에 있어요 🌾';
  };

  return (
    <Box sx={{ minHeight: '100vh', bgcolor: 'background.default' }}>
      {/* 상단 앱바 - 동일 */}
      <AppBar position="static" sx={{ bgcolor: 'secondary.main', color: 'text.primary' }} elevation={0}>
        {/* ... 앱바 내용 동일 ... */}
      </AppBar>

      <Container maxWidth="lg" sx={{ py: 4 }}>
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
                  '&:hover': { transform: 'translateY(-4px)' },
                }}
              >
                <CardContent sx={{ flexGrow: 1 }}>
                  {/* 양 이미지 */}
                  <Box
                    sx={{
                      width: '100%',
                      height: 180,
                      bgcolor: 'secondary.light',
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

                  {/* ✅ 상태 Chip - 필드명 수정 */}
                  <Box sx={{ mb: 2 }}>
                    <Chip
                      label={getHungryText(lamb.shepHunger)}
                      size="small"
                      sx={{
                        mr: 1,
                        mb: 1,
                        bgcolor: LAMB_STATUS_COLORS.hungry[lamb.shepHunger.toString()],
                        color: '#fff',
                      }}
                    />
                    <Chip
                      label={getFurText(lamb.shepFur)}
                      size="small"
                      sx={{
                        mr: 1,
                        mb: 1,
                        bgcolor: LAMB_STATUS_COLORS.wool[lamb.shepFur.toString()],
                        color: '#fff',
                      }}
                    />
                    <Chip
                      label={getLocationText(lamb.shepExist)}
                      size="small"
                      sx={{
                        mb: 1,
                        bgcolor: LAMB_STATUS_COLORS.location[lamb.shepExist.toString()],
                        color: '#fff',
                      }}
                    />
                  </Box>

                  {/* ✅ 액션 버튼 - disabled 조건 수정 */}
                  <Box sx={{ display: 'flex', gap: 1, flexWrap: 'wrap' }}>
                    <IconButton
                      size="small"
                      color="success"
                      onClick={() => handleFeedLamb(lamb)}
                      disabled={lamb.shepHunger === 1}
                      title="밥 주기"
                    >
                      <RestaurantMenu />
                    </IconButton>
                    <IconButton
                      size="small"
                      color="info"
                      onClick={() => handleShearLamb(lamb)}
                      disabled={lamb.shepFur === 1}
                      title="털 깎기"
                    >
                      <ContentCut />
                    </IconButton>
                    <IconButton
                      size="small"
                      color="secondary"
                      onClick={() => handleMoveLamb(lamb)}
                      disabled={lamb.shepExist === -1}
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
              onClick={() => router.push('/promise/new')}
            >
              약속 잡기
            </Button>
          </Box>
        )}
      </Container>

      {/* 이름 짓기 다이얼로그 - 동일 */}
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