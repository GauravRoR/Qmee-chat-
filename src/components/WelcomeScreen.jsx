import { Box, Typography, Chip, Tooltip, IconButton } from '@mui/material';
import { motion } from 'framer-motion';
import { AutoAwesome, FlashOn, Psychology, Code } from '@mui/icons-material';
import LinkedInIcon from '@mui/icons-material/LinkedIn';

const FEATURES = [
  { icon: <Psychology />, label: 'Intelligent Conversations', color: '#7C3AED' },
  { icon: <Code />, label: 'Code Assistance', color: '#0EA5E9' },
  { icon: <FlashOn />, label: 'Instant Answers', color: '#F59E0B' },
  { icon: <AutoAwesome />, label: 'Creative Writing', color: '#10B981' },
];

const container = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { staggerChildren: 0.12, delayChildren: 0.15 },
  },
};

const item = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0, transition: { duration: 0.45, ease: [0.25, 0.46, 0.45, 0.94] } },
};

export default function WelcomeScreen({ suggestions, onSuggestionClick }) {
  return (
    <Box
      component={motion.div}
      variants={container}
      initial="hidden"
      animate="show"
      sx={{
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        // my:auto centers within the parent flex column when space allows.
        // Unlike justifyContent:center on the parent, this never clips
        // the top of the content when the viewport is too short.
        my: 'auto',
        width: '100%',
        px: { xs: 2, sm: 4 },
        pt: { xs: 3, sm: 4 },
        pb: { xs: 3, sm: 4 },
        textAlign: 'center',
      }}
    >
      <motion.div variants={item}>
        <Box
          component={motion.div}
          animate={{ y: [0, -8, 0] }}
          transition={{ duration: 3.5, repeat: Infinity, ease: 'easeInOut' }}
          sx={{ mb: 2 }}
        >
          <Box
            sx={{
              position: 'relative',
              width: { xs: 100, sm: 120 },
              height: { xs: 100, sm: 120 },
              mx: 'auto',
            }}
          >
            <Box
              component={motion.div}
              animate={{ scale: [1, 1.08, 1], opacity: [0.4, 0.7, 0.4] }}
              transition={{ duration: 3.5, repeat: Infinity, ease: 'easeInOut' }}
              sx={{
                position: 'absolute',
                inset: -8,
                borderRadius: '50%',
                background: 'radial-gradient(circle, rgba(240,24,106,0.25) 0%, transparent 70%)',
              }}
            />
            <Box
              component="img"
              src="/qmee-logo.png"
              alt="QMee"
              sx={{
                width: '100%',
                height: '100%',
                objectFit: 'contain',
                position: 'relative',
                zIndex: 1,
                filter: 'drop-shadow(0 6px 20px rgba(240,24,106,0.35))',
              }}
            />
          </Box>
        </Box>
      </motion.div>

      <motion.div variants={item}>
        <Tooltip title="Connect on LinkedIn" arrow>
          <IconButton
            component="a"
            href="https://www.linkedin.com/in/dipankar-porey-403320259/"
            target="_blank"
            rel="noopener noreferrer"
            sx={{
              mb: 2.5,
              width: 40,
              height: 40,
              border: '1.5px solid',
              borderColor: 'rgba(0,119,181,0.3)',
              backgroundColor: 'rgba(0,119,181,0.05)',
              color: '#0077B5',
              transition: 'all 0.2s',
              '&:hover': {
                backgroundColor: 'rgba(0,119,181,0.12)',
                borderColor: '#0077B5',
                transform: 'scale(1.08)',
                boxShadow: '0 4px 14px rgba(0,119,181,0.25)',
              },
            }}
          >
            <LinkedInIcon sx={{ fontSize: 20 }} />
          </IconButton>
        </Tooltip>
      </motion.div>

      <motion.div variants={item}>
        <Typography
          variant="h4"
          sx={{
            fontWeight: 800,
            letterSpacing: '-0.02em',
            mb: 1,
            fontSize: { xs: '1.75rem', sm: '2.25rem' },
            color: 'text.primary',
          }}
        >
          Welcome to{' '}
          <Box
            component="span"
            sx={{
              background: 'linear-gradient(135deg, #F0186A 0%, #FF5BA3 100%)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              backgroundClip: 'text',
            }}
          >
            QMee
          </Box>
        </Typography>
      </motion.div>

      <motion.div variants={item}>
        <Typography
          variant="body1"
          color="text.secondary"
          sx={{ mb: 4, maxWidth: 460, fontSize: { xs: '0.9rem', sm: '1rem' }, lineHeight: 1.65 }}
        >
          Ask me anything, and I&apos;m here to help you.
        </Typography>
      </motion.div>

      <motion.div variants={item}>
        <Box
          sx={{
            display: 'flex',
            flexWrap: 'wrap',
            gap: 1,
            justifyContent: 'center',
            mb: 4,
          }}
        >
          {FEATURES.map((feat) => (
            <Chip
              key={feat.label}
              icon={
                <Box sx={{ color: `${feat.color} !important`, display: 'flex' }}>
                  {feat.icon}
                </Box>
              }
              label={feat.label}
              variant="outlined"
              sx={{
                borderColor: `${feat.color}30`,
                backgroundColor: `${feat.color}08`,
                color: 'text.secondary',
                fontWeight: 500,
                '& .MuiChip-icon': { color: feat.color },
              }}
            />
          ))}
        </Box>
      </motion.div>

      <motion.div variants={item} style={{ width: '100%', maxWidth: 600 }}>
        <Typography
          variant="caption"
          sx={{
            textTransform: 'uppercase',
            letterSpacing: '0.08em',
            fontWeight: 700,
            color: 'text.disabled',
            display: 'block',
            mb: 1.5,
          }}
        >
          Try asking
        </Typography>
        <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1, justifyContent: 'center' }}>
          {suggestions.map((s, i) => (
            <motion.button
              key={i}
              onClick={() => onSuggestionClick(s)}
              whileHover={{ scale: 1.03, y: -2 }}
              whileTap={{ scale: 0.97 }}
              style={{
                padding: '8px 16px',
                borderRadius: 20,
                border: '1px solid rgba(240,24,106,0.2)',
                backgroundColor: 'rgba(240,24,106,0.04)',
                color: '#F0186A',
                fontFamily: 'inherit',
                fontSize: '0.83rem',
                fontWeight: 500,
                cursor: 'pointer',
                transition: 'background 0.2s, border-color 0.2s',
              }}
            >
              {s}
            </motion.button>
          ))}
        </Box>
      </motion.div>
    </Box>
  );
}
