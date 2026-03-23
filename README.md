# Eyal App 🚀

AI Workflow Manager — Connect your n8n, Make, Zapier workflows with a premium mobile chat interface.

## Features

- 🤖 **Multi-AI Chat** — Claude, Gemini, Grok
- ⛓️ **AI Chaining** — Chain multiple AIs together
- ⚡ **Workflow Manager** — Control n8n workflows from mobile
- 🌐 **Bilingual** — Full Arabic / English support (RTL/LTR)
- 🔌 **Multi-Platform** — n8n, Make, Zapier, Custom API

## Stack

- React Native + Expo
- TypeScript
- Supabase (Auth + DB)
- n8n (Workflow Engine)

## Getting Started

```bash
# Install dependencies
npm install

# Start development
npx expo start
```

## Project Structure

```
eyal-app/
├── app/
│   └── (tabs)/
│       ├── HomeScreen.tsx
│       ├── WorkflowsScreen.tsx
│       ├── ChatScreen.tsx
│       └── ProfileScreen.tsx
├── components/
│   ├── Icon.tsx
│   ├── Badge.tsx
│   ├── Toggle.tsx
│   ├── Sheet.tsx
│   ├── IBox.tsx
│   └── LangToggle.tsx
├── constants/
│   ├── colors.ts
│   ├── translations.ts
│   └── data.ts
└── hooks/
    └── useLang.ts
```
