import { useState, useCallback } from 'react';
import { v4 as uuidv4 } from 'uuid';
import { CONVERSATIONS } from '../data/mockData';

const MOCK_RESPONSES = [
  "That's a fascinating question! Let me break it down for you.\n\nBased on what you've shared, there are several important aspects to consider. The key is to approach this systematically and with clear goals in mind.\n\nWould you like me to elaborate on any specific part?",
  "Great point! Here's what I know about this:\n\n**Key Insights:**\n- The fundamentals are crucial to understand first\n- Building on solid foundations leads to better outcomes\n- Practice and iteration are the most effective learning strategies\n\nIs there a specific aspect you'd like to explore further?",
  "I understand what you're asking. This is a common topic and here's my perspective:\n\nThe most important thing to remember is that context matters. Without knowing more details, I'd recommend starting with the basics and gradually building up complexity.\n\nLet me know if you want a more detailed explanation!",
  "Excellent question! 🎯\n\nHere's a concise answer:\n\n1. **Start with the why** — Understanding the purpose helps everything else make sense\n2. **Break it into steps** — Complex problems become manageable when decomposed\n3. **Iterate and improve** — Your first solution doesn't need to be perfect\n\nWhat would you like to explore next?",
];

export function useChat() {
  const [conversations, setConversations] = useState(CONVERSATIONS);
  const [activeConversationId, setActiveConversationId] = useState(CONVERSATIONS[0].id);
  const [isTyping, setIsTyping] = useState(false);

  const activeConversation = conversations.find((c) => c.id === activeConversationId);

  const sendMessage = useCallback(
    async (content) => {
      if (!content.trim()) return;

      const userMessage = {
        id: uuidv4(),
        role: 'user',
        content: content.trim(),
        timestamp: new Date(),
      };

      setConversations((prev) =>
        prev.map((conv) =>
          conv.id === activeConversationId
            ? {
                ...conv,
                messages: [...conv.messages, userMessage],
                preview: content.trim(),
                timestamp: new Date(),
              }
            : conv
        )
      );

      setIsTyping(true);

      await new Promise((resolve) => setTimeout(resolve, 1200 + Math.random() * 800));

      const botResponse = {
        id: uuidv4(),
        role: 'assistant',
        content: MOCK_RESPONSES[Math.floor(Math.random() * MOCK_RESPONSES.length)],
        timestamp: new Date(),
      };

      setConversations((prev) =>
        prev.map((conv) =>
          conv.id === activeConversationId
            ? {
                ...conv,
                messages: [...conv.messages, botResponse],
                preview: botResponse.content.slice(0, 60) + '...',
                timestamp: new Date(),
              }
            : conv
        )
      );

      setIsTyping(false);
    },
    [activeConversationId]
  );

  const deleteMessage = useCallback(
    (messageId) => {
      setConversations((prev) =>
        prev.map((conv) =>
          conv.id === activeConversationId
            ? { ...conv, messages: conv.messages.filter((m) => m.id !== messageId) }
            : conv
        )
      );
    },
    [activeConversationId]
  );

  const clearConversation = useCallback(() => {
    setConversations((prev) =>
      prev.map((conv) =>
        conv.id === activeConversationId ? { ...conv, messages: [] } : conv
      )
    );
  }, [activeConversationId]);

  const newConversation = useCallback(() => {
    const newConv = {
      id: uuidv4(),
      title: 'New Conversation',
      preview: 'Start a new conversation...',
      timestamp: new Date(),
      unread: 0,
      messages: [],
    };
    setConversations((prev) => [newConv, ...prev]);
    setActiveConversationId(newConv.id);
  }, []);

  const deleteConversation = useCallback(
    (convId) => {
      setConversations((prev) => prev.filter((c) => c.id !== convId));
      if (activeConversationId === convId) {
        const remaining = conversations.filter((c) => c.id !== convId);
        if (remaining.length > 0) setActiveConversationId(remaining[0].id);
      }
    },
    [activeConversationId, conversations]
  );

  return {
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
  };
}
