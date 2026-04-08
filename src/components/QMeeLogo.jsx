import { Box, Typography } from '@mui/material';

export default function QMeeLogo({ size = 'md', showTagline = false }) {
  const sizes = {
    sm: { icon: 28, text: '1.1rem', gap: 0.75 },
    md: { icon: 36, text: '1.4rem', gap: 1 },
    lg: { icon: 48, text: '2rem', gap: 1.5 },
    xl: { icon: 64, text: '2.8rem', gap: 2 },
  };

  const s = sizes[size];

  return (
    <Box sx={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-start', gap: 0.25 }}>
      <Box sx={{ display: 'flex', alignItems: 'center', gap: s.gap }}>
        <Box
          sx={{
            width: s.icon,
            height: s.icon,
            borderRadius: '50%',
            background: 'linear-gradient(135deg, #F0186A 0%, #FF5BA3 100%)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            boxShadow: '0 4px 14px rgba(240,24,106,0.35)',
            flexShrink: 0,
          }}
        >
          <svg
            width={s.icon * 0.55}
            height={s.icon * 0.55}
            viewBox="0 0 24 24"
            fill="none"
            stroke="white"
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <circle cx="11" cy="11" r="8" />
            <path d="m21 21-4.35-4.35" />
          </svg>
        </Box>
        <Typography
          sx={{
            fontSize: s.text,
            fontWeight: 800,
            letterSpacing: '-0.03em',
            lineHeight: 1,
            background: 'linear-gradient(135deg, #F0186A 0%, #FF8FB1 100%)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
            backgroundClip: 'text',
          }}
        >
          QMee
        </Typography>
      </Box>
      {showTagline && (
        <Typography
          variant="caption"
          sx={{ color: 'text.secondary', pl: `${s.icon + s.gap * 8}px`, fontSize: '0.7rem', letterSpacing: '0.05em', textTransform: 'uppercase' }}
        >
          Think Smarter
        </Typography>
      )}
    </Box>
  );
}
