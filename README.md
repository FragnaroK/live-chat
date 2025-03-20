# Live Chat Backend

A robust, scalable real-time chat application backend built with Express, TypeScript, MongoDB, and Socket.IO. The service provides user authentication, real-time messaging with sanitization, and comprehensive test coverage.

## 📚 Table of Contents

- [Live Chat Backend](#live-chat-backend)
  - [📚 Table of Contents](#-table-of-contents)
  - [🌟 Overview](#-overview)
  - [✨ Features](#-features)
  - [🛠️ Tech Stack](#️-tech-stack)
  - [🏗️ Architecture](#️-architecture)
  - [📁 Project Structure](#-project-structure)
  - [🚀 Installation](#-installation)
    - [Prerequisites](#prerequisites)
    - [Setup](#setup)
    - [Environment Variables](#environment-variables)
  - [💻 Development](#-development)
  - [📚 API Documentation](#-api-documentation)
  - [🧪 Testing](#-testing)
    - [Test Structure](#test-structure)
  - [🔒 Security Features](#-security-features)
  - [📦 Deployment](#-deployment)
  - [📄 License](#-license)
  - [📢 Disclaimer](#-disclaimer)

## 🌟 Overview

Live Chat Backend provides the server-side infrastructure for a real-time messaging application. It handles user authentication, message storage and retrieval, and real-time message delivery through WebSockets. The application is designed with security, performance, and scalability in mind.

## ✨ Features

- **Authentication System**: Secure user signup and login with JWT
- **Real-time Messaging**: Socket.IO integration for instant message delivery
- **Message Persistence**: MongoDB storage for chat history
- **Content Security**: Message sanitization to prevent XSS attacks
- **Rate Limiting**: Protection against abuse and DoS attacks
- **API Documentation**: Auto-generated Swagger documentation
- **Extensive Testing**: High test coverage with Jest
- **Advanced Error Handling**: Structured error system with detailed logging

## 🛠️ Tech Stack

- **Runtime**: Node.js
- **Language**: TypeScript
- **Framework**: Express.js 5.0
- **Database**: MongoDB with Mongoose ODM
- **Real-time Communication**: Socket.IO
- **Authentication**: JSON Web Tokens (JWT)
- **Password Security**: bcrypt with worker thread implementation
- **Validation & Sanitization**: DOMPurify, JSDOM
- **Build Tool**: SWC (Speedy Web Compiler)
- **Testing**: Jest with supertest
- **Package Manager**: pnpm
- **Documentation**: Swagger/OpenAPI
- **Linting & Formatting**: ESLint, Prettier

## 🏗️ Architecture

The application follows a modular architecture with clear separation of concerns:

- **Controllers**: Handle HTTP requests and responses
- **Services**: Implement business logic
- **Models**: Define data schemas and database interactions
- **Routes**: Define API endpoints and connect them to controllers
- **Middlewares**: Process requests before they reach route handlers
- **Utils**: Provide shared utility functions

The WebSocket implementation uses namespaces for message broadcasting and integrates with the Express authentication system for secure connections.

## 📁 Project Structure

```
src/
├── __tests__/              # Test files
├── classes/                # Core functionality classes
│   ├── chatUtil.ts         # User and message utility functions
│   ├── error.ts            # Custom error handling
│   └── jwt.ts              # JWT authentication
├── config/                 # Configuration files
├── constants/              # Application constants
├── controllers/            # Request handlers
│   ├── message.ts          # Message-related controllers
│   └── user.ts             # User-related controllers
├── db/                     # Database connection and models
│   └── mongo/              # MongoDB specific code
├── interfaces/             # TypeScript interfaces
├── middlewares/            # Express middlewares
│   ├── http/               # HTTP request middlewares
│   └── socket/             # Socket.IO middlewares
├── models/                 # Mongoose models
│   ├── message.ts          # Chat message model
│   └── user.ts             # User model
├── routes/                 # API route definitions
├── services/               # Business logic
│   ├── bcrypt.ts           # Password hashing service
│   └── socket.ts           # Socket.IO service
├── utils/                  # Utility functions
├── workers/                # Worker threads for CPU-intensive tasks
├── apidoc.json            # API documentation
├── dotenv.ts              # Environment variables configuration
├── index.ts               # Application entry point
├── server.ts              # Express server setup
└── swagger.ts             # Swagger configuration
```

## 🚀 Installation

### Prerequisites

- Node.js (v16+)
- pnpm
- MongoDB

### Setup

```bash
# Clone the repository
git clone https://gitlab.com/franco-live-chat/backend.git
cd live-chat/backend

# Install dependencies
pnpm install

# Create environment file from example
cp .env.example .env

# Edit .env with your configuration
nano .env
```

### Environment Variables

```env
NODE_ENV=development
PORT=5000
MONGO_URI=mongodb://localhost:27017/live-chat
LOGGING=true
DEBUG=true
AUTH_BYPASS=false  # Set to true only for development
```

## 💻 Development

```bash
# Start development server
pnpm dev

# Watch mode (automatically restart on changes)
pnpm dev::watch

# Generate Swagger documentation
pnpm swagger

# Run linting
pnpm lint

# Format code
pnpm format
```

## 📚 API Documentation

After starting the server, API documentation is available at:

```
http://localhost:5000/chat
```

The documentation is automatically generated from code using Swagger.

## 🧪 Testing

```bash
# Run all tests
pnpm test

# Run tests with coverage report
pnpm test:coverage

# Run specific test file
pnpm test -- -t "test-name"
```

### Test Structure

Tests are organized into:
- Unit tests for individual components
- Integration tests for API endpoints
- Concurrent request tests to verify performance under load

## 🔒 Security Features

- **Password Hashing**: Secure bcrypt implementation with dedicated worker threads
- **JWT Authentication**: Stateless authentication with secure token verification
- **Message Sanitization**: DOMPurify removes XSS threats from user messages
- **Rate Limiting**: Prevents abuse with request rate limits per user
- **Trust Proxy Configuration**: Properly configured for use behind reverse proxies
- **Input Validation**: Thorough validation of all user inputs

## 📦 Deployment

```bash
# Build for production
pnpm build

# Start production server
pnpm start
```

The application is ready for deployment on platforms like:
- Render
- Heroku
- AWS
- DigitalOcean

## 📄 License

This project is licensed under the MIT License - see the LICENSE file for details.

## 📢 Disclaimer

This project is for educational purposes only. It is not intended for production use. The project is provided as-is without any warranty or support. Use at your own risk.

This README is auto-generated (AI) and will be updated with future changes.
