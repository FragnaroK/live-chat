# Live Chat Application

This is a personal portfolio project showcasing a live chat application built with modern web technologies. The application allows users to join a chat room in which they can send messages, and manage user settings. It is designed to demonstrate my skills in frontend development, state management, and API integration.

## Features

- **User Authentication**: Users can create accounts and log in to the chat application.
- **Real-time Messaging**: Send and receive messages in real-time.
- **User Settings**: Manage user settings and preferences.
- **Responsive Design**: Optimized for both desktop and mobile devices.
- **Error Handling**: Comprehensive error handling and logging.

## Technologies Used

- **React**
- **TypeScript**
- **Tailwind CSS**
- **Vite**
- **React Hot Toast**
- **Node Logger Web**
- **ESLint**

## Project Structure

```text
.
├── eslint.config.js
├── index.html
├── package.json
├── pnpm-lock.yaml
├── postcss.config.ts
├── public
│   └── vite.svg
├── README.md
├── src
│   ├── App.css
│   ├── App.tsx
│   ├── assets
│   │   └── react.svg
│   ├── chat
│   │   ├── Bubble.tsx
│   │   ├── History.tsx
│   │   ├── Input.tsx
│   │   └── Room.tsx
│   ├── classes
│   │   └── error.ts
│   ├── components
│   │   ├── common
│   │   │   ├── ChatSkeleton.tsx
│   │   │   ├── DelayedWarningAlert.tsx
│   │   │   └── Loader.tsx
│   │   ├── fallbacks
│   │   │   ├── ErrorDialog.tsx
│   │   │   └── SignInDialog.tsx
│   │   └── providers
│   │       └── SettingsDialog.tsx
│   ├── constants
│   │   ├── const.ts
│   │   ├── keyboard.ts
│   │   ├── localStorage.ts
│   │   ├── settings.ts
│   │   ├── strings.ts
│   │   ├── toast.ts
│   │   └── user.ts
│   ├── contexts
│   │   ├── SettingsProvider.tsx
│   │   └── UserProvider.tsx
│   ├── hooks
│   │   ├── useChatService.ts
│   │   ├── useDelay.ts
│   │   ├── useKeyboard.ts
│   │   ├── useScroll.ts
│   │   ├── useSettingsProvider.ts
│   │   └── useUserProvider.ts
│   ├── index.css
│   ├── main.tsx
│   ├── services
│   │   ├── ChatApi.ts
│   │   └── LocalStorageManager.ts
│   ├── styles
│   │   ├── chat
│   │   │   ├── ChatBubble.css
│   │   │   ├── ChatHistory.css
│   │   │   └── ChatInput.css
│   │   └── common
│   │       └── SettingsDialog.css
│   ├── types
│   │   ├── common.ts
│   │   ├── hooks.ts
│   │   └── providers.ts
│   ├── utils
│   │   ├── formatDate.ts
│   │   ├── isEqual.ts
│   │   ├── is.ts
│   │   └── wait.ts
│   └── vite-env.d.ts
├── tailwind.config.js
├── tree.txt
├── tsconfig.app.json
├── tsconfig.json
├── tsconfig.node.json
└── vite.config.ts
```


## Getting Started

### Prerequisites

- Node.js (v14 or higher)
- pnpm (v6 or higher)

### Installation

1. Clone the repository:

```sh
git clone https://github.com/your-username/live-chat.git
cd live-chat
```

2. Install the dependencies:

```sh
pnpm install
```

### Running the Application

1. Start the development server:

```sh
pnpm dev
```

The application will be available at [http://localhost:5173](http://localhost:5173).

### Building for Production

```sh
pnpm build
```

The production build will be available in the `dist` directory.

## Usage

### User Authentication

The application uses a context provider to manage user authentication. The `UserProvider` component in `UserProvider.tsx` handles user creation, fetching, and state management. The user state is stored in the browser's local storage for persistence. But if the users local storage is cleared, the user will be logged out and will have to sign in again with new credentials. This is not a secure way to store user data nor is the best way to handle user authentication, but it is simple enough for this project.

### Real-time Messaging

The chat functionality is implemented in the `chat` directory. The `ChatRoom` component in `Room.tsx` is the main entry point for the chat interface.

### User Settings

The user settings are managed by the `SettingsProvider` component in `SettingsProvider.tsx`. The settings are stored in the browser's local storage for persistence.