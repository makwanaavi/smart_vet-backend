# Smart Vet API

A backend API built with **NestJS**, **GraphQL**, and **Prisma** for managing veterinary services and users.

---

## Table of Contents

- [Features](#features)
- [Project Structure](#project-structure)
- [Getting Started](#getting-started)
- [Environment Variables](#environment-variables)
- [Scripts & Common Commands](#scripts--common-commands)
- [Coding Standards & Best Practices](#coding-standards--best-practices)
- [Contributing](#contributing)

---

## Features

- User management with authentication
- GraphQL API with auto-generated schema
- Prisma ORM for database access
- Modular, scalable code structure
- Input validation and error handling

---

## Project Structure

```
src/
├── modules/
│   └── user/
│       ├── dto/
│       ├── entities/
│       ├── resolvers/
│       ├── services/
│       └── user.module.ts
├── prisma/
│   ├── prisma.service.ts
│   └── schema.prisma
├── common/
│   ├── decorators/
│   ├── filters/
│   ├── guards/
│   ├── interceptors/
│   └── utils/
├── app.module.ts
└── main.ts
```

---

## Getting Started

### Prerequisites

- Node.js (v16+ recommended)
- Yarn or npm
- PostgreSQL (or your preferred database)

### Installation

```sh
npm i -g @nestjs/cli
npm install
```

### Running the App

```sh
# Development
yarn start:dev

# Production build
yarn build
yarn start
```

---

## Environment Variables

Copy `.env.example` to `.env` and fill in your environment-specific values.

```sh
cp .env.example .env
```

---

## Scripts & Common Commands

```sh
# Generate Prisma client
yarn prisma generate

# Run database migrations
yarn prisma migrate dev --name init

# Start development server
yarn start:dev

# Format code
yarn format

# Lint code
yarn lint

# Run tests
yarn test
```

---

## Coding Standards & Best Practices

- **File Naming:** camelCase for files, PascalCase for classes, kebab-case for folders.
- **GraphQL:** PascalCase for types/inputs, camelCase for fields.
- **Validation:** Use `class-validator` for all DTOs.
- **Error Handling:** Use try/catch and NestJS ExceptionFilters.
- **Service Layer:** Keep business logic in services, not resolvers.
- **Dependency Injection:** Use for all services.
- **Testing:** Write unit tests for services.
- **Guards:** Use for authentication/authorization.
- **SRP:** Follow Single Responsibility Principle.

---

## License
