# QMee — AI Chat Interface

A modern AI chat application redesigned with a high-end aesthetic, built as a frontend technical assignment.

**Live Demo:** _[Deploy link here]_

---

## Tech Stack

- **React 18** + Vite
- **Material UI (MUI v6)** — components & theming
- **Framer Motion** — animations & transitions
- **React Markdown** — rich message rendering with code blocks
- **Inter** — typography via `@fontsource/inter`
- **date-fns** — human-readable timestamps

---

## Features

- Animated welcome screen with suggestion pills
- Persistent conversation sidebar (overlay, never pushes content)
- Markdown + syntax-highlighted code block rendering in messages
- Typing indicator with animated dots
- Hover-reveal message actions (copy, like/dislike, delete)
- Auto-growing textarea input with send / stop button states
- Glassmorphism header with blur backdrop
- Fully responsive — Desktop, Tablet, Mobile

---

## Getting Started

```bash
npm install
npm run dev
```

Open [http://localhost:5173](http://localhost:5173)

```bash
npm run build   # production build
```

---

## Project Structure

```
src/
├── components/
│   ├── Header.jsx          # Top navigation bar
│   ├── Sidebar.jsx         # Conversation list drawer
│   ├── ChatContainer.jsx   # Message feed + input area
│   ├── MessageBubble.jsx   # User / assistant message bubbles
│   ├── InputArea.jsx       # Auto-growing textarea + send button
│   ├── TypingIndicator.jsx # Animated 3-dot typing indicator
│   ├── WelcomeScreen.jsx   # Empty state with suggestions
│   └── QMeeLogo.jsx        # Reusable gradient logo
├── hooks/
│   └── useChat.js          # Chat state & mock bot responses
├── data/
│   └── mockData.js         # Mock conversations & suggestions
└── theme.js                # MUI custom theme (pink/magenta brand)
```

---

## Design Reference

- **Content:** [q-mee-test.vercel.app](https://q-mee-test.vercel.app)
- **Style benchmark:** Sarvam AI, DeepSeek, WhatsApp

---

Built by [Dipankar Porey](https://www.linkedin.com/in/dipankar-porey-403320259/)
