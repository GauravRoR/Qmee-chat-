import { Box, Avatar } from '@mui/material';
import { motion } from 'framer-motion';

const dotVariants = {
  initial: { y: 0 },
  animate: { y: -6 },
};

export default function TypingIndicator() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: 10 }}
      transition={{ duration: 0.25 }}
    >
      <Box
        sx={{
          display: 'flex',
          alignItems: 'flex-end',
          gap: 1.5,
          mb: 2,
          px: { xs: 1, sm: 2 },
        }}
      >
        <Avatar
          sx={{
            width: 34,
            height: 34,
            background: 'linear-gradient(135deg, #F0186A, #FF5BA3)',
            fontSize: '0.8rem',
            fontWeight: 700,
            boxShadow: '0 2px 8px rgba(240,24,106,0.3)',
          }}
        >
          Q
        </Avatar>

        <Box
          sx={{
            px: 2,
            py: 1.5,
            backgroundColor: 'white',
            border: '1px solid',
            borderColor: 'divider',
            borderRadius: '18px 18px 18px 4px',
            boxShadow: '0 2px 8px rgba(0,0,0,0.06)',
            display: 'flex',
            alignItems: 'center',
            gap: 0.6,
          }}
        >
          {[0, 1, 2].map((i) => (
            <motion.div
              key={i}
              variants={dotVariants}
              initial="initial"
              animate="animate"
              transition={{
                duration: 0.5,
                repeat: Infinity,
                repeatType: 'reverse',
                delay: i * 0.15,
                ease: 'easeInOut',
              }}
            >
              <Box
                sx={{
                  width: 7,
                  height: 7,
                  borderRadius: '50%',
                  background: 'linear-gradient(135deg, #F0186A, #FF8FB1)',
                }}
              />
            </motion.div>
          ))}
        </Box>
      </Box>
    </motion.div>
  );
}
