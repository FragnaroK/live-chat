# Live Chat Backend

This is a backend service for a live chat application. It is built using Node.js, Express, and TypeScript. The project includes features such as real-time messaging with Socket.IO, rate limiting, and API documentation with Swagger.

## Table of Contents

- [Live Chat Backend](#live-chat-backend)
  - [Table of Contents](#table-of-contents)
  - [Installation](#installation)
  - [Usage](#usage)
    - [Development](#development)
    - [Production](#production)
  - [API Documentation](#api-documentation)
  - [Testing](#testing)
  - [Project Structure](#project-structure)
  - [Technologies Used](#technologies-used)

## Installation

1. Clone the repository:
    ```sh
    git clone git@gitlab.com:franco-live-chat/backend.git
    cd live-chat-backend
    ```

2. Install dependencies:
    ```sh
    pnpm install
    ```

3. Create a [.env](http://_vscodecontentref_/0) file in the root directory and add your environment variables:
    ```env
    NODE_ENV=development
    PORT=5000
    MONGO_URI=your_mongo_uri
    LOGGING=true
    DEBUG=true
    ```

## Usage

### Development

To start the development server, run:
```sh
pnpm dev
```

### Production

To start the production server, run:
```sh
pnpm start
```

## API Documentation

API documentation is generated using Swagger. To view the API documentation, start the server and navigate to `http://localhost:5000/chat`.

## Testing

To run tests, use the following command:
```sh
pnpm test
```

## Project Structure

```text
.env
.env.development
.env.example
.env.production
.env.test
.gitignore
.prettierrc.json
.swcrc
eslint.config.mjs
jest.config.ts
package.json
pnpm-lock.yaml
process.env.d.ts
README.md
tsconfig.json
src/
    __tests__/
        message.concurrent.spec.ts
        message.spec.ts
        server.spec.ts
        user.concurrent.spec.ts
        user.spec.ts
    apidoc.json
    classes/
        chatUtil.ts
        error.ts
    config/
    controllers/
    db/
    index.ts
    interfaces/
    middlewares/
    models/
    routes/
    server.ts
    services/
    swagger.ts
    types/
    utils/
```

## Technologies Used

- Node.js
- Express
- TypeScript
- Socket.IO
- MongoDB
- Mongoose
- Swagger
- Jest
- ESLint
- Prettier