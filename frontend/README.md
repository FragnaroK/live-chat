<p align="center">
    <img src="public/logo.svg" alt="Live Chat Logo" />
</p>

# Live Chat - Frontend SPA

A real-time chat application built with React, TypeScript, and Socket.IO that allows users to communicate with Markdown formatting support. This is the frontend side of a MERN full stack application.

[Live Chat Repository](https://github.com/FragnaroK/live-chat)

## 📚 Table of Contents

- [Live Chat - Frontend SPA](#live-chat---frontend-spa)
  - [📚 Table of Contents](#-table-of-contents)
  - [🌟 Overview](#-overview)
  - [✨ Features](#-features)
  - [🛠️ Tech Stack](#️-tech-stack)
  - [📁 Project Structure](#-project-structure)
  - [🚀 Getting Started](#-getting-started)
    - [Installation](#installation)
  - [💻 Development](#-development)
  - [📝 TODOs \& Future Implementation](#-todos--future-implementation)
    - [High Priority](#high-priority)
    - [Medium Priority](#medium-priority)
    - [Low Priority](#low-priority)
  - [🏆 Milestones](#-milestones)
    - [Version 1.0 - MVP (Current)](#version-10---mvp-current)
    - [Version 1.1 - Enhanced UX](#version-11---enhanced-ux)
    - [Version 1.2 - Rich Media](#version-12---rich-media)
    - [Version 2.0 - Advanced Features](#version-20---advanced-features)
  - [📄 License](#-license)
  - [📢 Disclaimer](#-disclaimer)

## 🌟 Overview

Live Chat is a modern real-time messaging application with rich text formatting capabilities, user authentication, and a clean, responsive UI. The application supports markdown formatting, real-time message delivery, and persistent chat history.

## ✨ Features

- **Real-time Messaging**: Instant message delivery via Socket.IO
- **User Authentication**: Secure login and signup functionality
- **Rich Text Formatting**: Full Markdown support in messages
- **Message Preview**: Preview your formatted message before sending
- **User Settings**: Customize your chat experience
- **Responsive Design**: Works on desktop and mobile devices
- **Theme Support**: Light and dark mode
- **Persistent Storage**: Message history is preserved

## 🛠️ Tech Stack

- **Framework**: React 18+ with TypeScript
- **Build Tool**: Vite
- **Styling**: TailwindCSS with custom CSS
- **State Management**: Custom hooks and stores
- **API Communication**: Custom ApiClient with service-based architecture
- **Real-time Communication**: Socket.IO
- **Data Fetching**: TanStack Query (React Query)
- **UI Components**:
  - DaisyUI components
  - FontAwesome icons
  - React Hot Toast for notifications
- **Markdown**: React Markdown with remark-gfm
- **Error Handling**: Custom AppError implementation
- **Logging**: node-logger-web

## 📁 Project Structure

```text
src/
├── App.tsx               # Main application component
├── assets/               # Static assets (images, markdown files)
├── classes/              # Core classes (Error handling)
├── components/           # UI components
│   ├── auth/             # Authentication components
│   ├── common/           # Reusable UI components
│   ├── features/         # Feature-specific components
│   │   ├── chat/         # Chat-related components
│   │   └── markdown/     # Markdown processing components
│   └── modals/           # Modal dialogs
├── hooks/                # Custom React hooks
├── lib/                  # Utility libraries
│   ├── api/              # API clients and services
│   └── constants/        # Application constants
├── stores/               # State management
├── styles/               # Global and component styles
└── types/                # TypeScript type definitions
```

## 🚀 Getting Started

### Installation

```bash
# Clone the repository
git clone https://gitlab.com/franco-live-chat/frontend.git

# Navigate to the frontend directory
cd live-chat/frontend

# Install dependencies
pnpm install

# Create environment files (copy from example)
cp .env.example .env
cp .env.example .env.development

# Start the development server
pnpm dev
```

## 💻 Development

```bash
# Run development server
pnpm dev

# Build for production
pnpm build

# Preview production build
pnpm preview

# Run linting
pnpm lint
```

## 📝 TODOs & Future Implementation

### High Priority

- [ ] Implement proper token refresh mechanism
- [ ] Add user typing indicators
- [ ] Optimize socket connection management
- [ ] Add offline support with message queuing

### Medium Priority

- [ ] Add image upload support in messages
- [ ] Implement message reactions
- [ ] Add message threading/replies
- [ ] Create user profiles with avatars
- [ ] Implement read receipts

### Low Priority

- [ ] Add message search functionality
- [ ] Add chat rooms/channels

## 🏆 Milestones

### Version 1.0 - MVP (Current)

- [x] Basic chat functionality
- [x] Basic User authentication
- [x] Markdown support
- [x] Real-time messaging

### Version 1.1 - Enhanced UX

- [ ] Auth0 integration using [PKCE flow](https://auth0.com/docs/get-started/authentication-and-authorization-flow/authorization-code-flow-with-pkce)
- [ ] Improved mobile experience
- [ ] User status indicators (online/offline)
- [ ] Message delivery confirmations
- [ ] Optimized socket connection management
- [ ] Performance improvements

### Version 1.2 - Rich Media

- [ ] Media sharing (images, files)
- [ ] Emoji picker
- [ ] Message reactions

### Version 2.0 - Advanced Features

- [ ] Multiple chat rooms
- [ ] User profiles
- [ ] Read receipts

## 📄 License

This project is licensed under the MIT License - see the LICENSE file for details.

## 📢 Disclaimer

This project is for educational purposes only. It is not intended for production use. The project is provided as-is without any warranty or support. Use at your own risk.

This README is auto-generated (AI) and will be updated with future changes.
