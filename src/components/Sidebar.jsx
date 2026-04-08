import { useState } from 'react';
import {
  Drawer,
  Box,
  Typography,
  List,
  ListItemButton,
  IconButton,
  Tooltip,
  Divider,
  Chip,
  Avatar,
} from '@mui/material';
import {
  Add,
  DeleteOutline,
  ChatBubbleOutline,
} from '@mui/icons-material';
import { motion, AnimatePresence } from 'framer-motion';
import { formatDistanceToNow } from 'date-fns';

const DRAWER_WIDTH = 280;

const MotionListItemButton = motion(ListItemButton);

function ConversationItem({ conv, isActive, onClick, onDelete }) {
  const [hovered, setHovered] = useState(false);

  return (
    <MotionListItemButton
      selected={isActive}
      onClick={() => onClick(conv.id)}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      initial={{ opacity: 0, x: -20 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -20 }}
      transition={{ duration: 0.2 }}
      sx={{
        borderRadius: 2.5,
        mx: 1,
        mb: 0.5,
        px: 1.5,
        py: 1.25,
        position: 'relative',
        '&.Mui-selected': {
          backgroundColor: 'rgba(240,24,106,0.08)',
          '&:hover': { backgroundColor: 'rgba(240,24,106,0.12)' },
        },
        '&:hover': { backgroundColor: 'rgba(0,0,0,0.04)' },
      }}
    >
      <Box sx={{ display: 'flex', alignItems: 'flex-start', gap: 1.25, width: '100%' }}>
        <Box
          sx={{
            width: 36,
            height: 36,
            borderRadius: 2,
            background: isActive
              ? 'linear-gradient(135deg, #F0186A, #FF8FB1)'
              : 'rgba(240,24,106,0.1)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            flexShrink: 0,
            mt: 0.25,
          }}
        >
          <ChatBubbleOutline
            sx={{
              fontSize: 16,
              color: isActive ? 'white' : 'primary.main',
            }}
          />
        </Box>

        <Box sx={{ flex: 1, minWidth: 0, pr: hovered ? 2 : 0, transition: 'padding 0.2s' }}>
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5, mb: 0.25 }}>
            <Typography
              variant="body2"
              fontWeight={isActive ? 600 : 500}
              noWrap
              sx={{ color: isActive ? 'primary.main' : 'text.primary', flex: 1 }}
            >
              {conv.title}
            </Typography>
            {conv.unread > 0 && (
              <Chip
                label={conv.unread}
                size="small"
                color="primary"
                sx={{ height: 18, fontSize: '0.65rem', minWidth: 18 }}
              />
            )}
          </Box>
          <Typography
            variant="caption"
            color="text.secondary"
            noWrap
            sx={{ display: 'block', fontSize: '0.72rem' }}
          >
            {conv.preview}
          </Typography>
          <Typography
            variant="caption"
            sx={{ fontSize: '0.65rem', color: 'text.disabled', mt: 0.25, display: 'block' }}
          >
            {formatDistanceToNow(conv.timestamp, { addSuffix: true })}
          </Typography>
        </Box>
      </Box>

      <AnimatePresence>
        {hovered && (
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.8 }}
            transition={{ duration: 0.15 }}
            style={{ position: 'absolute', right: 8, top: '50%', transform: 'translateY(-50%)' }}
          >
            <Tooltip title="Delete" arrow>
              <IconButton
                size="small"
                onClick={(e) => {
                  e.stopPropagation();
                  onDelete(conv.id);
                }}
                sx={{
                  color: 'text.disabled',
                  '&:hover': { color: 'error.main', backgroundColor: 'rgba(244,67,54,0.08)' },
                }}
              >
                <DeleteOutline fontSize="small" />
              </IconButton>
            </Tooltip>
          </motion.div>
        )}
      </AnimatePresence>
    </MotionListItemButton>
  );
}

export default function Sidebar({
  open,
  conversations,
  activeConversationId,
  onSelectConversation,
  onNewChat,
  onDeleteConversation,
  onClose,
}) {
  const drawerContent = (
    <Box
      sx={{
        height: '100%',
        display: 'flex',
        flexDirection: 'column',
        background: 'linear-gradient(180deg, #FFF5F8 0%, #FFFFFF 100%)',
      }}
    >
      <Box
        sx={{
          pt: { xs: 8, sm: 9 },
          pb: 1.5,
          px: 2,
        }}
      >
        <Box
          component={motion.button}
          onClick={onNewChat}
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          sx={{
            width: '100%',
            display: 'flex',
            alignItems: 'center',
            gap: 1.5,
            px: 2,
            py: 1.5,
            borderRadius: 3,
            background: 'linear-gradient(135deg, #F0186A 0%, #FF5BA3 100%)',
            color: 'white',
            border: 'none',
            cursor: 'pointer',
            boxShadow: '0 4px 14px rgba(240,24,106,0.3)',
            fontFamily: 'inherit',
          }}
        >
          <Add sx={{ fontSize: 20 }} />
          <Typography variant="body2" fontWeight={600} color="white">
            New Conversation
          </Typography>
        </Box>
      </Box>

      <Divider sx={{ borderColor: 'rgba(240,24,106,0.1)', mx: 2 }} />

      <Box sx={{ flex: 1, overflowY: 'auto', py: 1 }}>
        <Box sx={{ px: 2, py: 1 }}>
          <Typography
            variant="caption"
            sx={{
              textTransform: 'uppercase',
              letterSpacing: '0.08em',
              fontWeight: 700,
              color: 'text.disabled',
              fontSize: '0.65rem',
            }}
          >
            Recent Chats
          </Typography>
        </Box>

        <List disablePadding>
          <AnimatePresence>
            {conversations.map((conv) => (
              <ConversationItem
                key={conv.id}
                conv={conv}
                isActive={conv.id === activeConversationId}
                onClick={onSelectConversation}
                onDelete={onDeleteConversation}
              />
            ))}
          </AnimatePresence>
        </List>
      </Box>

      <Divider sx={{ borderColor: 'rgba(240,24,106,0.1)', mx: 2 }} />
      <Box sx={{ p: 2 }}>
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
          <Avatar
            sx={{
              width: 36,
              height: 36,
              background: 'linear-gradient(135deg, #F0186A, #FF8FB1)',
              fontSize: '0.85rem',
              fontWeight: 700,
            }}
          >
            U
          </Avatar>
          <Box>
            <Typography variant="body2" fontWeight={600}>User Account</Typography>
            <Typography variant="caption" color="text.secondary">Free Plan</Typography>
          </Box>
        </Box>
      </Box>
    </Box>
  );

  return (
    <Drawer
      variant="temporary"
      open={open}
      onClose={onClose}
      ModalProps={{ keepMounted: true }}
      sx={{
        '& .MuiDrawer-paper': {
          width: DRAWER_WIDTH,
          boxSizing: 'border-box',
          border: 'none',
          borderRight: '1px solid',
          borderColor: 'divider',
          boxShadow: '4px 0 24px rgba(0,0,0,0.08)',
        },
        '& .MuiBackdrop-root': {
          backgroundColor: 'rgba(0,0,0,0.35)',
          backdropFilter: 'blur(2px)',
        },
      }}
    >
      {drawerContent}
    </Drawer>
  );
}
