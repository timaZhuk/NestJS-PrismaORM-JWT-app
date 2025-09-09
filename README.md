# NestJS-PrismaORM-JWT-app
NestJS, TypeScript, Prisma, JWT, PostrgreSQL, Neon cloud provider, Route protection

Project Title
This is a backend application built with the NestJS framework, designed for building robust and scalable APIs. The project uses Prisma as the Object-Relational Mapper (ORM) for data management and PostgreSQL as the database. It includes a complete JWT-based authentication system and data models for users and their travel destinations.

🚀 Features
NestJS: A powerful, TypeScript-based framework for server-side applications.

Prisma ORM: A modern, type-safe database toolkit for data access.

PostgreSQL: A reliable and feature-rich relational database.

JWT Authentication: Secure user authentication using JSON Web Tokens.

bcrypt: For securely hashing and storing user passwords.

DTOs (Data Transfer Objects): For validating and structuring incoming request payloads.

Separation of Concerns: Modular architecture with dedicated services, controllers, and modules.

Configuration Management: Uses NestJS's ConfigModule to manage environment-specific variables.

📦 Prerequisites
Ensure you have the following installed on your system:

Node.js (LTS version)

npm or yarn

Docker & Docker Compose (for running the database)

🏁 Getting Started
Follow these steps to set up and run the project locally.

Clone the repository (replace with your repository URL):

git clone [git@github.com:timaZhuk/NestJS-PrismaORM-JWT-app.git](git@github.com:timaZhuk/NestJS-PrismaORM-JWT-app.git)
cd your-project

Set up environment variables: Create a .env file in the project root with the following variables.

DATABASE_URL="postgresql://user:password@localhost:5432/your_database?schema=public"
JWT_SECRET="YOUR_JWT_SECRET"

Note: Replace the placeholders with your actual database credentials. This file should be added to .gitignore to prevent it from being committed.

Start the database container: Using Docker Compose, start the PostgreSQL database.

docker-compose up -d

Install dependencies:

npm install

Initialize Prisma and run migrations: This command applies your data models (User and Destination) to the database, creating the necessary tables and relationships.

npx prisma migrate dev --name init

Run the application:

npm run start:dev

The application will be running at http://localhost:3000.

⚙️ Project Architecture
Data Models (Prisma)
The project uses two primary data models defined in prisma/schema.prisma:

User: Represents a user with an email, password, and a one-to-many relationship with Destinations.

Destination: Represents a travel destination with a name, travelDate, notes, and a foreign key (userId) linking it back to a specific user.

Authentication Flow
The authentication system is built around the NestJS Passport module and a JWT strategy.

User Registration:

The AuthController receives a user's credentials.

The AuthService hashes the password using bcrypt and saves the new user to the database via PrismaService.

User Login:

The AuthController receives the login credentials.

The AuthService validates the user by comparing the provided password with the stored hashed password.

If valid, JwtService is used to sign a new JWT, which is then sent back to the client.

Route Protection:

API endpoints that require authentication are protected with the @UseGuards(JwtAuthGuard) decorator.

The JwtAuthGuard intercepts the request, validates the JWT in the Authorization header, and populates req.user with the decoded user information.
