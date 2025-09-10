# SimpleTODO Application

## Project Overview

SimpleTODO is a full-stack task management application built with modern technologies:
- **Backend**: ASP.NET Core API with GraphQL (HotChocolate)
- **Frontend**: React with Relay, TypeScript, and Vite
- **Database**: SQL Server
- **Containerization**: Docker and Docker Compose for easy deployment

## Approach to Development

### Architecture Design

The project follows a clean separation of concerns with:

1. **Backend Layer**:
   - ASP.NET Core API exposing GraphQL endpoints
   - Entity Framework Core for database operations
   - HotChocolate for GraphQL schema definition and execution
   
2. **Frontend Layer**:
   - React for UI components and state management
   - Relay for efficient GraphQL data fetching
   - TypeScript for type safety
   - Vite for fast development and optimized builds

3. **Data Layer**:
   - SQL Server database for persistent storage
   - Entity Framework Core for ORM capabilities

### Development Workflow

The development process focused on:

1. **API-First Design**: Defining GraphQL schema first, then implementing both backend and frontend according to this contract
2. **Type Safety**: Using TypeScript and code generation to ensure type safety across the stack
3. **Containerization**: Docker support for consistent development and deployment environments
4. **Component-Based Architecture**: Building reusable UI components

## AI Tools and Models Used

### Development Assistance

- **GitHub Copilot**: Used for code suggestions, especially for:
  - GraphQL schema definition
  - React component structure
  - Docker configuration
  - Entity Framework data models

- **ChatGPT**: Utilized for:
  - Debugging complex GraphQL/Relay integration issues
  - Optimizing Docker configurations
  - Generating boilerplate code for common patterns

### Reflections on AI Tool Effectiveness

#### Strengths

1. **Productivity Enhancement**: AI tools significantly accelerated development by providing code suggestions and boilerplate code, reducing the need to reference documentation for standard patterns.

2. **Learning Assistance**: The tools were particularly helpful for learning new technologies like HotChocolate and Relay, providing relevant examples and explaining complex concepts.

3. **Code Quality**: AI suggestions often included best practices and patterns that improved code readability and maintainability.

4. **Docker Configuration**: Setting up multi-container environments with proper networking was streamlined with AI-generated configurations.

#### Limitations

1. **Context Understanding**: Both tools occasionally provided suggestions that didn't align with the project's specific architecture or requirements.

2. **GraphQL Type Generation**: Some manual adjustments were needed for the auto-generated TypeScript types from GraphQL queries.

3. **Deep Framework Knowledge**: For very specific HotChocolate or Relay features, AI tools sometimes provided outdated or incomplete information.

4. **Problem-Solving**: Complex debugging scenarios still required human reasoning and understanding of the technology stack.

## Project Instructions

### Prerequisites

- Docker and Docker Compose
- .NET 8 SDK (for local development without Docker)
- Node.js 16+ (for local development without Docker)

### Running with Docker Compose (Recommended)

1. Clone the repository:
   ```bash
   git clone <repository_url>
   cd SimpleTODO
   ```

2. Start all services:
   ```bash
   docker-compose up
   ```

3. Access the application:
   - Frontend: http://localhost:3000
   - Backend API: http://localhost:5000
   - Database: localhost:1433 (SQL Server)

### Running Without Docker

#### Backend (ASP.NET Core API)

1. Navigate to the backend directory:
   ```bash
   cd Backend/Todo.Api
   ```

2. Restore dependencies and run:
   ```bash
   dotnet restore
   dotnet run
   ```

3. API will be available at:
   - http://localhost:5000
   - https://localhost:5001 (if using HTTPS)

#### Frontend (React)

1. Navigate to the frontend directory:
   ```bash
   cd Frontend
   ```

2. Install dependencies and start development server:
   ```bash
   npm install
   npm run dev
   ```

3. Frontend will be available at http://localhost:5173

#### Database Setup

For local development without Docker, you'll need SQL Server:

1. Install SQL Server or use Docker for just the database:
   ```bash
   docker run -e "ACCEPT_EULA=Y" -e "SA_PASSWORD=Your_strong_P@ssw0rd" -p 1433:1433 -d mcr.microsoft.com/mssql/server:2019-latest
   ```

2. Update the connection string in `Backend/Todo.Api/appsettings.json`

### Project Structure

#### Backend
- **Data/**: GraphQL resolvers (Query, Mutation)
- **Models/**: Entity models and DB context
- **Program.cs**: API configuration and startup

#### Frontend
- **src/components/**: React components
- **src/relay/**: Relay configuration
- **src/components/__generated__/**: Auto-generated GraphQL TypeScript definitions

### Features

- View a list of tasks
- Create new tasks with title and description
- Toggle task status (completed/pending)

## Conclusion

The SimpleTODO application demonstrates a modern approach to full-stack development, leveraging GraphQL for efficient API communication and containerization for consistent environments. The use of AI tools significantly enhanced development productivity while maintaining code quality and architectural integrity.

The combination of ASP.NET Core, React, and SQL Server provides a robust foundation for building scalable web applications, with Docker simplifying deployment and environment consistency.
