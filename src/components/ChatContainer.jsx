import { useEffect, useRef } from 'react';
import { Box } from '@mui/material';
import { AnimatePresence } from 'framer-motion';
import MessageBubble from './MessageBubble';
import TypingIndicator from './TypingIndicator';
import WelcomeScreen from './WelcomeScreen';
import InputArea from './InputArea';
import { SUGGESTIONS } from '../data/mockData';

export default function ChatContainer({
  messages,
  isTyping,
  onSendMessage,
  onDeleteMessage,
}) {
  const bottomRef = useRef(null);
  const containerRef = useRef(null);

  useEffect(() => {
    if (bottomRef.current) {
      bottomRef.current.scrollIntoView({ behavior: 'smooth' });
    }
  }, [messages, isTyping]);

  const isEmpty = messages.length === 0;

  return (
    <Box
      sx={{
        display: 'flex',
        flexDirection: 'column',
        height: '100%',
        overflow: 'hidden',
      }}
    >
      <Box
        ref={containerRef}
        sx={{
          flex: 1,
          overflowY: 'auto',
          overflowX: 'hidden',
          // Block layout so flex centering never clips the top on overflow
          display: 'block',
          scrollbarWidth: 'thin',
          scrollbarColor: 'rgba(240,24,106,0.2) transparent',
          '&::-webkit-scrollbar': { width: 4 },
          '&::-webkit-scrollbar-thumb': {
            backgroundColor: 'rgba(240,24,106,0.2)',
            borderRadius: 2,
          },
        }}
      >
        {isEmpty ? (
          // Outer wrapper fills at least the full scroll area height.
          // WelcomeScreen uses my:auto to vertically center itself when
          // there is spare space. When content is taller than the viewport
          // it naturally overflows downward — the logo is never clipped.
          <Box
            sx={{
              minHeight: '100%',
              display: 'flex',
              flexDirection: 'column',
            }}
          >
            <WelcomeScreen
              suggestions={SUGGESTIONS}
              onSuggestionClick={onSendMessage}
            />
          </Box>
        ) : (
          <Box sx={{ maxWidth: 860, width: '100%', mx: 'auto', pt: 2, pb: 1 }}>
            <AnimatePresence initial={false}>
              {messages.map((msg) => (
                <MessageBubble
                  key={msg.id}
                  message={msg}
                  onDelete={onDeleteMessage}
                />
              ))}
            </AnimatePresence>

            <AnimatePresence>
              {isTyping && <TypingIndicator />}
            </AnimatePresence>

            <div ref={bottomRef} />
          </Box>
        )}
      </Box>

      <Box
        sx={{
          flexShrink: 0,
          maxWidth: 860,
          width: '100%',
          mx: 'auto',
          px: { xs: 0, md: 2 },
        }}
      >
        <InputArea
          onSend={onSendMessage}
          isTyping={isTyping}
        />
      </Box>
    </Box>
  );
}
