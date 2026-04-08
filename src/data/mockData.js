export const CONVERSATIONS = [
  {
    id: 'conv-1',
    title: 'React JS Fundamentals',
    preview: 'You asked about React JS earlier...',
    timestamp: new Date(Date.now() - 2 * 60 * 1000),
    unread: 0,
    messages: [
      {
        id: 'msg-1',
        role: 'user',
        content: 'Hi! Can you tell me about React JS?',
        timestamp: new Date(Date.now() - 10 * 60 * 1000),
      },
      {
        id: 'msg-2',
        role: 'assistant',
        content:
          "**React JS** is a popular JavaScript library for building user interfaces, developed by Meta.\n\nHere are its key features:\n\n- **Component-Based**: Build encapsulated components that manage their own state\n- **Virtual DOM**: Efficiently updates only what needs to change in the UI\n- **Declarative**: Design simple views for each state in your application\n- **One-Way Data Flow**: Predictable data management with unidirectional data binding\n\nWould you like me to dive deeper into any of these concepts?",
        timestamp: new Date(Date.now() - 9 * 60 * 1000),
      },
      {
        id: 'msg-3',
        role: 'user',
        content: 'HI',
        timestamp: new Date(Date.now() - 5 * 60 * 1000),
      },
      {
        id: 'msg-4',
        role: 'assistant',
        content:
          "I'll follow your guidelines from now on.\n\nYou asked about React JS earlier. Would you like to know more about its benefits, or how it's used in real-world applications? 🤔",
        timestamp: new Date(Date.now() - 2 * 60 * 1000),
      },
    ],
  },
  {
    id: 'conv-2',
    title: 'Building a Todo App',
    preview: 'Sure! Here is how you can build...',
    timestamp: new Date(Date.now() - 30 * 60 * 1000),
    unread: 0,
    messages: [
      {
        id: 'msg-5',
        role: 'user',
        content: 'How do I build a simple Todo app with React?',
        timestamp: new Date(Date.now() - 32 * 60 * 1000),
      },
      {
        id: 'msg-6',
        role: 'assistant',
        content:
          "Great question! Here's a simple React Todo App structure:\n\n```jsx\nimport { useState } from 'react';\n\nfunction App() {\n  const [todos, setTodos] = useState([]);\n  const [input, setInput] = useState('');\n\n  const addTodo = () => {\n    if (input.trim()) {\n      setTodos([...todos, { id: Date.now(), text: input, done: false }]);\n      setInput('');\n    }\n  };\n\n  return (\n    <div>\n      <input value={input} onChange={e => setInput(e.target.value)} />\n      <button onClick={addTodo}>Add</button>\n      {todos.map(todo => (\n        <div key={todo.id}>{todo.text}</div>\n      ))}\n    </div>\n  );\n}\n```\n\nThis covers the basics. Want me to add features like delete, toggle complete, or local storage persistence?",
        timestamp: new Date(Date.now() - 30 * 60 * 1000),
      },
    ],
  },
  {
    id: 'conv-3',
    title: 'TypeScript Best Practices',
    preview: 'TypeScript adds static typing to JS...',
    timestamp: new Date(Date.now() - 2 * 60 * 60 * 1000),
    unread: 2,
    messages: [
      {
        id: 'msg-7',
        role: 'user',
        content: 'What are TypeScript best practices?',
        timestamp: new Date(Date.now() - 2 * 60 * 60 * 1000),
      },
      {
        id: 'msg-8',
        role: 'assistant',
        content:
          "Here are **TypeScript best practices** to follow:\n\n1. **Use strict mode** – Enable `\"strict\": true` in `tsconfig.json`\n2. **Prefer interfaces over types** for object shapes\n3. **Avoid `any`** – Use `unknown` for truly unknown types\n4. **Leverage utility types** – `Partial<T>`, `Readonly<T>`, `Pick<T, K>`\n5. **Type your function return values** explicitly\n\nFollowing these will make your codebase much more maintainable!",
        timestamp: new Date(Date.now() - 2 * 60 * 60 * 1000 + 30000),
      },
    ],
  },
  {
    id: 'conv-4',
    title: 'CSS Grid vs Flexbox',
    preview: 'Both are powerful layout systems...',
    timestamp: new Date(Date.now() - 24 * 60 * 60 * 1000),
    unread: 0,
    messages: [
      {
        id: 'msg-9',
        role: 'user',
        content: 'When should I use CSS Grid vs Flexbox?',
        timestamp: new Date(Date.now() - 24 * 60 * 60 * 1000),
      },
      {
        id: 'msg-10',
        role: 'assistant',
        content:
          "Great question! Here's a simple rule:\n\n**Use Flexbox when:**\n- Laying out items in a single row or column\n- Aligning items within a container\n- Building navigation bars, toolbars, or card rows\n\n**Use CSS Grid when:**\n- Creating two-dimensional layouts (rows AND columns)\n- Building page-level layouts\n- Overlapping elements or complex grids\n\nThey're also often used **together** — Grid for the page layout, Flexbox for the components inside!",
        timestamp: new Date(Date.now() - 24 * 60 * 60 * 1000 + 30000),
      },
    ],
  },
];

export const SUGGESTIONS = [
  'What can you help me with?',
  'Explain React hooks',
  'How does JavaScript async/await work?',
  'Best practices for API design',
  'Explain the difference between SQL and NoSQL',
  'How to optimize React performance?',
];

export const BOT_PROFILE = {
  name: 'QMee',
  tagline: "India's Sovereign AI — Think Smarter.",
  avatar: null,
};
