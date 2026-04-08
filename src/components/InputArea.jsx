import { useState, useRef, useEffect } from 'react';
import {
  Box,
  IconButton,
  Tooltip,
  Typography,
  Paper,
  useMediaQuery,
  useTheme,
} from '@mui/material';
import {
  Send,
  AttachFile,
  Mic,
  EmojiEmotions,
  StopCircle,
} from '@mui/icons-material';
import { motion, AnimatePresence } from 'framer-motion';

const MAX_ROWS = 6;

export default function InputArea({ onSend, isTyping, disabled }) {
  const [value, setValue] = useState('');
  const [rows, setRows] = useState(1);
  const [focused, setFocused] = useState(false);
  const textareaRef = useRef(null);
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('sm'));

  const canSend = value.trim().length > 0 && !isTyping;

  const handleInput = (e) => {
    const textarea = e.target;
    setValue(textarea.value);

    textarea.style.height = 'auto';
    const lineHeight = 24;
    const maxHeight = lineHeight * MAX_ROWS;
    const newHeight = Math.min(textarea.scrollHeight, maxHeight);
    textarea.style.height = `${newHeight}px`;
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter' && !e.shiftKey && !isMobile) {
      e.preventDefault();
      handleSend();
    }
  };

  const handleSend = () => {
    if (!canSend) return;
    onSend(value.trim());
    setValue('');
    if (textareaRef.current) {
      textareaRef.current.style.height = 'auto';
    }
  };

  useEffect(() => {
    if (!isTyping && textareaRef.current) {
      textareaRef.current.focus();
    }
  }, [isTyping]);

  return (
    <Box
      sx={{
        px: { xs: 1.5, sm: 2, md: 3 },
        py: { xs: 1.5, sm: 2 },
        background: 'linear-gradient(0deg, rgba(255,255,255,1) 80%, rgba(255,255,255,0) 100%)',
      }}
    >
      <AnimatePresence>
        {isTyping && (
          <motion.div
            initial={{ opacity: 0, y: 4 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 4 }}
          >
            <Typography
              variant="caption"
              sx={{
                display: 'block',
                textAlign: 'center',
                color: 'primary.main',
                mb: 0.75,
                fontWeight: 500,
              }}
            >
              QMee is thinking...
            </Typography>
          </motion.div>
        )}
      </AnimatePresence>

      <Paper
        elevation={0}
        sx={{
          display: 'flex',
          alignItems: 'flex-end',
          gap: 1,
          px: 1.5,
          py: 1,
          borderRadius: 4,
          border: '1.5px solid',
          borderColor: focused ? 'primary.main' : 'rgba(0,0,0,0.1)',
          backgroundColor: 'white',
          boxShadow: focused
            ? '0 0 0 4px rgba(240,24,106,0.08), 0 4px 20px rgba(0,0,0,0.06)'
            : '0 2px 12px rgba(0,0,0,0.06)',
          transition: 'all 0.2s ease',
          maxWidth: 800,
          mx: 'auto',
        }}
      >
        <Box sx={{ display: 'flex', alignItems: 'center', pb: 0.5 }}>
          <Tooltip title="Attach file" arrow>
            <IconButton
              size="small"
              sx={{
                color: 'text.disabled',
                '&:hover': { color: 'primary.main', backgroundColor: 'rgba(240,24,106,0.06)' },
              }}
            >
              <AttachFile sx={{ fontSize: 18 }} />
            </IconButton>
          </Tooltip>
        </Box>

        <Box sx={{ flex: 1 }}>
          <textarea
            ref={textareaRef}
            value={value}
            onChange={handleInput}
            onKeyDown={handleKeyDown}
            onFocus={() => setFocused(true)}
            onBlur={() => setFocused(false)}
            placeholder="What's on your mind?"
            disabled={disabled}
            rows={1}
            style={{
              width: '100%',
              border: 'none',
              outline: 'none',
              resize: 'none',
              fontFamily: 'inherit',
              fontSize: '0.9375rem',
              lineHeight: '1.6',
              color: '#1A1A2E',
              backgroundColor: 'transparent',
              padding: '6px 0',
              maxHeight: `${24 * MAX_ROWS}px`,
              overflowY: 'auto',
              caretColor: '#F0186A',
            }}
          />
        </Box>

        <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.25, pb: 0.5 }}>
          {!isMobile && (
            <Tooltip title="Emoji" arrow>
              <IconButton
                size="small"
                sx={{
                  color: 'text.disabled',
                  '&:hover': { color: 'primary.main', backgroundColor: 'rgba(240,24,106,0.06)' },
                }}
              >
                <EmojiEmotions sx={{ fontSize: 18 }} />
              </IconButton>
            </Tooltip>
          )}

          <Tooltip title={isTyping ? 'Stop' : canSend ? 'Send (Enter)' : 'Type a message'} arrow>
            <span>
              <motion.div
                whileHover={canSend || isTyping ? { scale: 1.08 } : {}}
                whileTap={canSend || isTyping ? { scale: 0.92 } : {}}
              >
                <IconButton
                  onClick={isTyping ? undefined : handleSend}
                  disabled={!canSend && !isTyping}
                  sx={{
                    width: 38,
                    height: 38,
                    background:
                      canSend || isTyping
                        ? 'linear-gradient(135deg, #F0186A, #FF5BA3)'
                        : 'rgba(0,0,0,0.06)',
                    color: canSend || isTyping ? 'white' : 'text.disabled',
                    boxShadow: canSend || isTyping ? '0 2px 10px rgba(240,24,106,0.35)' : 'none',
                    transition: 'all 0.25s ease',
                    '&:hover': {
                      background:
                        canSend || isTyping
                          ? 'linear-gradient(135deg, #C0004E, #F0186A)'
                          : undefined,
                    },
                    '&.Mui-disabled': { background: 'rgba(0,0,0,0.06)', color: 'text.disabled' },
                  }}
                >
                  <AnimatePresence mode="wait">
                    {isTyping ? (
                      <motion.div
                        key="stop"
                        initial={{ scale: 0, rotate: -90 }}
                        animate={{ scale: 1, rotate: 0 }}
                        exit={{ scale: 0, rotate: 90 }}
                        transition={{ duration: 0.2 }}
                      >
                        <StopCircle sx={{ fontSize: 18 }} />
                      </motion.div>
                    ) : (
                      <motion.div
                        key="send"
                        initial={{ scale: 0, rotate: -90 }}
                        animate={{ scale: 1, rotate: 0 }}
                        exit={{ scale: 0, rotate: 90 }}
                        transition={{ duration: 0.2 }}
                      >
                        <Send sx={{ fontSize: 16 }} />
                      </motion.div>
                    )}
                  </AnimatePresence>
                </IconButton>
              </motion.div>
            </span>
          </Tooltip>
        </Box>
      </Paper>

      <Typography
        variant="caption"
        sx={{
          display: 'block',
          textAlign: 'center',
          color: 'text.disabled',
          mt: 0.75,
          fontSize: '0.68rem',
        }}
      >
        {isMobile ? 'Tap Send to send message' : 'Enter to send · Shift+Enter for new line'}
      </Typography>
    </Box>
  );
}
