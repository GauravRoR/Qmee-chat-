import { useState } from 'react';
import {
  AppBar,
  Toolbar,
  IconButton,
  Box,
  Tooltip,
  Avatar,
  Menu,
  MenuItem,
  Divider,
  ListItemIcon,
  Typography,
  useMediaQuery,
  useTheme,
  Badge,
} from '@mui/material';
import {
  Menu as MenuIcon,
  Home,
  DeleteSweep,
  LinkedIn,
  Add,
  Settings,
  Logout,
  Notifications,
} from '@mui/icons-material';
import { motion } from 'framer-motion';
import QMeeLogo from './QMeeLogo';

const MotionIconButton = motion(IconButton);

export default function Header({ onMenuToggle, onClearChat, onNewChat, sidebarOpen }) {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('sm'));
  const [anchorEl, setAnchorEl] = useState(null);

  const handleAvatarClick = (e) => setAnchorEl(e.currentTarget);
  const handleMenuClose = () => setAnchorEl(null);

  return (
    <AppBar
      position="fixed"
      elevation={0}
      sx={{
        backgroundColor: 'rgba(255,255,255,0.85)',
        backdropFilter: 'blur(20px)',
        borderBottom: '1px solid',
        borderColor: 'divider',
        zIndex: (t) => t.zIndex.drawer + 1,
        color: 'text.primary',
      }}
    >
      <Toolbar sx={{ px: { xs: 1.5, sm: 2 }, minHeight: { xs: 56, sm: 64 } }}>
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
          <Tooltip title={sidebarOpen ? 'Close sidebar' : 'Open sidebar'} arrow>
            <MotionIconButton
              onClick={onMenuToggle}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              sx={{
                color: 'text.secondary',
                '&:hover': { backgroundColor: 'rgba(240,24,106,0.08)', color: 'primary.main' },
              }}
            >
              <MenuIcon />
            </MotionIconButton>
          </Tooltip>

          <motion.div
            initial={{ opacity: 0, x: -10 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.4 }}
          >
            <QMeeLogo size={isMobile ? 'sm' : 'md'} />
          </motion.div>
        </Box>

        <Box sx={{ flex: 1 }} />

        <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
          <Tooltip title="New chat" arrow>
            <MotionIconButton
              onClick={onNewChat}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              sx={{
                color: 'text.secondary',
                '&:hover': { backgroundColor: 'rgba(240,24,106,0.08)', color: 'primary.main' },
              }}
            >
              <Add />
            </MotionIconButton>
          </Tooltip>

          <Tooltip title="Go home" arrow>
            <MotionIconButton
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              sx={{
                color: 'text.secondary',
                '&:hover': { backgroundColor: 'rgba(240,24,106,0.08)', color: 'primary.main' },
              }}
            >
              <Home />
            </MotionIconButton>
          </Tooltip>

          <Tooltip title="Clear conversation" arrow>
            <MotionIconButton
              onClick={onClearChat}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              sx={{
                color: 'text.secondary',
                '&:hover': { backgroundColor: 'rgba(240,24,106,0.08)', color: 'primary.main' },
              }}
            >
              <DeleteSweep />
            </MotionIconButton>
          </Tooltip>

          <Tooltip title="LinkedIn" arrow>
            <MotionIconButton
              component="a"
              href="https://www.linkedin.com/in/dipankar-porey-403320259/"
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              sx={{
                color: 'text.secondary',
                '&:hover': { backgroundColor: 'rgba(240,24,106,0.08)', color: '#0077B5' },
              }}
            >
              <LinkedIn />
            </MotionIconButton>
          </Tooltip>

          <Box sx={{ width: 8 }} />

          <Tooltip title="Account" arrow>
            <MotionIconButton
              onClick={handleAvatarClick}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              sx={{ p: 0.25 }}
            >
              <Avatar
                sx={{
                  width: 34,
                  height: 34,
                  background: 'linear-gradient(135deg, #F0186A, #FF8FB1)',
                  fontSize: '0.85rem',
                  fontWeight: 700,
                  boxShadow: '0 2px 8px rgba(240,24,106,0.3)',
                }}
              >
                U
              </Avatar>
            </MotionIconButton>
          </Tooltip>
        </Box>

        {/* Account Menu */}
        <Menu
          anchorEl={anchorEl}
          open={Boolean(anchorEl)}
          onClose={handleMenuClose}
          PaperProps={{
            elevation: 3,
            sx: {
              mt: 1,
              minWidth: 180,
              borderRadius: 3,
              border: '1px solid',
              borderColor: 'divider',
              overflow: 'visible',
            },
          }}
          transformOrigin={{ horizontal: 'right', vertical: 'top' }}
          anchorOrigin={{ horizontal: 'right', vertical: 'bottom' }}
        >
          <Box sx={{ px: 2, py: 1.5 }}>
            <Typography variant="body2" fontWeight={600}>User</Typography>
            <Typography variant="caption" color="text.secondary">user@qmee.ai</Typography>
          </Box>
          <Divider />
          <MenuItem onClick={handleMenuClose} sx={{ gap: 1.5, py: 1.25 }}>
            <ListItemIcon><Settings fontSize="small" /></ListItemIcon>
            Settings
          </MenuItem>
          <MenuItem onClick={handleMenuClose} sx={{ gap: 1.5, py: 1.25, color: 'error.main' }}>
            <ListItemIcon><Logout fontSize="small" sx={{ color: 'error.main' }} /></ListItemIcon>
            Sign out
          </MenuItem>
        </Menu>
      </Toolbar>
    </AppBar>
  );
}
