import { useState, useEffect } from 'react';
import { Box, useMediaQuery, useTheme } from '@mui/material';
import { ThemeProvider, CssBaseline } from '@mui/material';
import { AnimatePresence, motion } from 'framer-motion';
import '@fontsource/inter/300.css';
import '@fontsource/inter/400.css';
import '@fontsource/inter/500.css';
import '@fontsource/inter/600.css';
import '@fontsource/inter/700.css';
import '@fontsource/inter/800.css';
import theme from './theme';
import Header from './components/Header';
import Sidebar from './components/Sidebar';
import ChatContainer from './components/ChatContainer';
import { useChat } from './hooks/useChat';

export default function App() {
  const muiTheme = useTheme();
  const isMobile = useMediaQuery(muiTheme.breakpoints.down('md'));
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const {
    conversations,
    activeConversation,
    activeConversationId,
    setActiveConversationId,
    isTyping,
    sendMessage,
    deleteMessage,
    clearConversation,
    newConversation,
    deleteConversation,
  } = useChat();

  const handleSelectConversation = (id) => {
    setActiveConversationId(id);
    setSidebarOpen(false);
  };

  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <Box
        sx={{
          display: 'flex',
          height: '100dvh',
          overflow: 'hidden',
          background: 'linear-gradient(135deg, #FDF8FA 0%, #FFF5F8 50%, #FFFFFF 100%)',
        }}
      >
        {/* Sidebar always overlays — never pushes content */}
        <Sidebar
          open={sidebarOpen}
          conversations={conversations}
          activeConversationId={activeConversationId}
          onSelectConversation={handleSelectConversation}
          onNewChat={() => { newConversation(); setSidebarOpen(false); }}
          onDeleteConversation={deleteConversation}
          onClose={() => setSidebarOpen(false)}
        />

        {/* Main content always takes full width */}
        <Box
          sx={{
            flex: 1,
            display: 'flex',
            flexDirection: 'column',
            overflow: 'hidden',
            minWidth: 0,
          }}
        >
          <Header
            onMenuToggle={() => setSidebarOpen((v) => !v)}
            onClearChat={clearConversation}
            onNewChat={newConversation}
            sidebarOpen={sidebarOpen}
          />

          <Box
            sx={{
              flex: 1,
              overflow: 'hidden',
              mt: { xs: '56px', sm: '64px' },
              display: 'flex',
              flexDirection: 'column',
            }}
          >
            <AnimatePresence mode="wait">
              <motion.div
                key={activeConversationId}
                initial={{ opacity: 0, x: 10 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -10 }}
                transition={{ duration: 0.25 }}
                style={{
                  flex: 1,
                  display: 'flex',
                  flexDirection: 'column',
                  overflow: 'hidden',
                  height: '100%',
                }}
              >
                <ChatContainer
                  messages={activeConversation?.messages || []}
                  isTyping={isTyping}
                  onSendMessage={sendMessage}
                  onDeleteMessage={deleteMessage}
                />
              </motion.div>
            </AnimatePresence>
          </Box>
        </Box>
      </Box>
    </ThemeProvider>
  );
}
