import { useState } from 'react';
import {
  Box,
  Typography,
  IconButton,
  Tooltip,
  Avatar,
  Paper,
} from '@mui/material';
import {
  DeleteOutline,
  ContentCopy,
  ThumbUpOutlined,
  ThumbDownOutlined,
  CheckCircleOutline,
} from '@mui/icons-material';
import { motion, AnimatePresence } from 'framer-motion';
import { formatDistanceToNow } from 'date-fns';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';

function CodeBlock({ children, className }) {
  const [copied, setCopied] = useState(false);
  const code = String(children).replace(/\n$/, '');

  const handleCopy = () => {
    navigator.clipboard.writeText(code);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <Box
      sx={{
        position: 'relative',
        my: 1,
        borderRadius: 2,
        overflow: 'hidden',
        backgroundColor: '#1E1E2E',
        border: '1px solid rgba(255,255,255,0.1)',
      }}
    >
      <Box
        sx={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          px: 2,
          py: 0.75,
          backgroundColor: 'rgba(255,255,255,0.05)',
          borderBottom: '1px solid rgba(255,255,255,0.08)',
        }}
      >
        <Typography variant="caption" sx={{ color: 'rgba(255,255,255,0.5)', fontFamily: 'monospace' }}>
          {className ? className.replace('language-', '') : 'code'}
        </Typography>
        <Tooltip title={copied ? 'Copied!' : 'Copy code'} arrow>
          <IconButton
            size="small"
            onClick={handleCopy}
            sx={{ color: 'rgba(255,255,255,0.5)', '&:hover': { color: 'white' } }}
          >
            {copied ? <CheckCircleOutline fontSize="small" /> : <ContentCopy sx={{ fontSize: 14 }} />}
          </IconButton>
        </Tooltip>
      </Box>
      <Box
        component="pre"
        sx={{
          m: 0,
          p: 2,
          overflowX: 'auto',
          fontSize: '0.8rem',
          lineHeight: 1.6,
          fontFamily: '"Fira Code", "JetBrains Mono", "Cascadia Code", monospace',
          color: '#E2E8F0',
          '& code': { background: 'none', padding: 0, fontFamily: 'inherit', fontSize: 'inherit' },
        }}
      >
        <code className={className}>{code}</code>
      </Box>
    </Box>
  );
}

function MarkdownContent({ content }) {
  return (
    <Box
      sx={{
        '& p': { m: 0, mb: 0.5, '&:last-child': { mb: 0 } },
        '& strong': { fontWeight: 700 },
        '& em': { fontStyle: 'italic' },
        '& ul, & ol': { pl: 2.5, mb: 0.5 },
        '& li': { mb: 0.25 },
        '& h1, & h2, & h3, & h4': { fontWeight: 700, mt: 1, mb: 0.5 },
        '& code': {
          backgroundColor: 'rgba(240,24,106,0.1)',
          color: 'primary.main',
          px: 0.75,
          py: 0.25,
          borderRadius: 1,
          fontSize: '0.82em',
          fontFamily: 'monospace',
        },
        '& blockquote': {
          borderLeft: '3px solid',
          borderColor: 'primary.main',
          pl: 1.5,
          ml: 0,
          color: 'text.secondary',
          fontStyle: 'italic',
        },
      }}
    >
      <ReactMarkdown
        remarkPlugins={[remarkGfm]}
        components={{
          code: ({ node, inline, className, children, ...props }) =>
            inline ? (
              <code className={className} {...props}>
                {children}
              </code>
            ) : (
              <CodeBlock className={className}>{children}</CodeBlock>
            ),
        }}
      >
        {content}
      </ReactMarkdown>
    </Box>
  );
}

export default function MessageBubble({ message, onDelete }) {
  const [hovered, setHovered] = useState(false);
  const [liked, setLiked] = useState(null);
  const isUser = message.role === 'user';

  return (
    <motion.div
      initial={{ opacity: 0, y: 20, scale: 0.95 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ duration: 0.3, ease: [0.25, 0.46, 0.45, 0.94] }}
      onHoverStart={() => setHovered(true)}
      onHoverEnd={() => setHovered(false)}
    >
      <Box
        sx={{
          display: 'flex',
          flexDirection: isUser ? 'row-reverse' : 'row',
          gap: 1.5,
          mb: 2,
          alignItems: 'flex-end',
          px: { xs: 1, sm: 2 },
        }}
      >
        <Avatar
          sx={{
            width: 34,
            height: 34,
            flexShrink: 0,
            background: isUser
              ? 'linear-gradient(135deg, #667eea, #764ba2)'
              : 'linear-gradient(135deg, #F0186A, #FF5BA3)',
            fontSize: '0.8rem',
            fontWeight: 700,
            boxShadow: isUser
              ? '0 2px 8px rgba(102,126,234,0.3)'
              : '0 2px 8px rgba(240,24,106,0.3)',
          }}
        >
          {isUser ? 'U' : 'Q'}
        </Avatar>

        <Box sx={{ maxWidth: { xs: '85%', sm: '70%', md: '65%' }, minWidth: 60 }}>
          <AnimatePresence>
            {hovered && isUser && (
              <motion.div
                initial={{ opacity: 0, y: 4 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 4 }}
                transition={{ duration: 0.15 }}
              >
                <Box
                  sx={{
                    display: 'flex',
                    justifyContent: 'flex-end',
                    gap: 0.25,
                    mb: 0.5,
                  }}
                >
                  <Tooltip title="Delete" arrow>
                    <IconButton
                      size="small"
                      onClick={() => onDelete(message.id)}
                      sx={{
                        width: 26,
                        height: 26,
                        color: 'text.disabled',
                        '&:hover': { color: 'error.main', backgroundColor: 'rgba(244,67,54,0.08)' },
                      }}
                    >
                      <DeleteOutline sx={{ fontSize: 14 }} />
                    </IconButton>
                  </Tooltip>
                </Box>
              </motion.div>
            )}
          </AnimatePresence>

          <Paper
            elevation={0}
            sx={{
              p: '10px 14px',
              borderRadius: isUser ? '18px 18px 4px 18px' : '18px 18px 18px 4px',
              background: isUser
                ? 'linear-gradient(135deg, #F0186A 0%, #FF5BA3 100%)'
                : '#FFFFFF',
              color: isUser ? 'white' : 'text.primary',
              border: isUser ? 'none' : '1px solid',
              borderColor: 'divider',
              boxShadow: isUser
                ? '0 4px 15px rgba(240,24,106,0.25)'
                : '0 2px 8px rgba(0,0,0,0.06)',
            }}
          >
            {isUser ? (
              <Typography
                variant="body1"
                sx={{
                  fontSize: '0.9rem',
                  lineHeight: 1.55,
                  color: 'white',
                  wordBreak: 'break-word',
                }}
              >
                {message.content}
              </Typography>
            ) : (
              <Box sx={{ fontSize: '0.9rem', lineHeight: 1.55 }}>
                <MarkdownContent content={message.content} />
              </Box>
            )}
          </Paper>

          <Box
            sx={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: isUser ? 'flex-end' : 'flex-start',
              gap: 0.5,
              mt: 0.5,
              px: 0.5,
            }}
          >
            <Typography variant="caption" sx={{ color: 'text.disabled', fontSize: '0.68rem' }}>
              {formatDistanceToNow(message.timestamp, { addSuffix: true })}
            </Typography>

            {!isUser && (
              <AnimatePresence>
                {hovered && (
                  <motion.div
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.8 }}
                    transition={{ duration: 0.15 }}
                    style={{ display: 'flex', alignItems: 'center', gap: 2 }}
                  >
                    <Tooltip title="Helpful" arrow>
                      <IconButton
                        size="small"
                        onClick={() => setLiked(true)}
                        sx={{
                          width: 22,
                          height: 22,
                          color: liked === true ? 'primary.main' : 'text.disabled',
                          '&:hover': { color: 'primary.main' },
                        }}
                      >
                        <ThumbUpOutlined sx={{ fontSize: 12 }} />
                      </IconButton>
                    </Tooltip>
                    <Tooltip title="Not helpful" arrow>
                      <IconButton
                        size="small"
                        onClick={() => setLiked(false)}
                        sx={{
                          width: 22,
                          height: 22,
                          color: liked === false ? 'error.main' : 'text.disabled',
                          '&:hover': { color: 'error.main' },
                        }}
                      >
                        <ThumbDownOutlined sx={{ fontSize: 12 }} />
                      </IconButton>
                    </Tooltip>
                    <Tooltip title="Copy" arrow>
                      <IconButton
                        size="small"
                        onClick={() => navigator.clipboard.writeText(message.content)}
                        sx={{
                          width: 22,
                          height: 22,
                          color: 'text.disabled',
                          '&:hover': { color: 'text.primary' },
                        }}
                      >
                        <ContentCopy sx={{ fontSize: 12 }} />
                      </IconButton>
                    </Tooltip>
                  </motion.div>
                )}
              </AnimatePresence>
            )}
          </Box>
        </Box>
      </Box>
    </motion.div>
  );
}
