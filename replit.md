# Digital Services Marketplace (Arabic)

## Overview

This is a full-stack web application for a digital services marketplace focused on the Arabic market. The platform allows users to browse, purchase, and provide digital services with multiple payment options including cryptocurrencies. It features a modern React frontend with a Node.js/Express backend and PostgreSQL database.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture
- **Framework**: React 18 with TypeScript
- **Routing**: Wouter for client-side routing
- **State Management**: TanStack Query for server state management
- **UI Framework**: Shadcn/ui components with Radix UI primitives
- **Styling**: Tailwind CSS with custom Arabic font support (Noto Sans Arabic)
- **Build Tool**: Vite for development and production builds

### Backend Architecture
- **Runtime**: Node.js with Express.js
- **Language**: TypeScript
- **Database ORM**: Drizzle ORM
- **Database**: PostgreSQL (configured for Neon Database)
- **Authentication**: Firebase Authentication
- **API Pattern**: REST API with type-safe schemas

### Authentication System
- **Provider**: Firebase Authentication
- **Methods**: Google OAuth (configured), Email/Password (placeholder)
- **Session Management**: Firebase handles token management
- **User Storage**: Custom user profiles stored in PostgreSQL with Firebase UID reference

## Key Components

### Database Schema
Located in `shared/schema.ts` with the following main tables:
- **users**: User profiles with Firebase UID mapping
- **categories**: Service categories with Arabic names
- **services**: Digital services with pricing in multiple currencies
- **orders**: Transaction records
- **reviews**: Service reviews and ratings

### Frontend Pages
- **Home**: Landing page with featured services and categories
- **Services**: Browse and search services with filtering
- **Dashboard**: User profile and service management
- **Profile**: User profile editing and statistics

### Backend Services
- **Storage Layer**: In-memory storage implementation (ready for database integration)
- **API Routes**: RESTful endpoints for users, services, categories, orders, and reviews
- **Middleware**: Request logging and error handling

## Data Flow

1. **Authentication Flow**:
   - User authenticates via Firebase (Google OAuth)
   - Frontend receives Firebase user token
   - Backend creates/fetches user profile using Firebase UID
   - User session maintained through Firebase

2. **Service Discovery**:
   - Categories and featured services loaded on homepage
   - Search and filtering through services API
   - Real-time service data via TanStack Query

3. **Transaction Flow**:
   - Service selection and payment method choice
   - Multiple payment options (PayPal, Bitcoin, USDT, Bank Transfer)
   - Order creation and tracking

## External Dependencies

### Frontend Dependencies
- **UI Components**: Radix UI primitives for accessible components
- **Icons**: Lucide React for consistent iconography
- **Date Handling**: date-fns for date manipulation
- **Form Validation**: React Hook Form with Zod resolvers
- **Carousel**: Embla Carousel for image galleries

### Backend Dependencies
- **Database**: Neon PostgreSQL serverless database
- **Session Store**: connect-pg-simple for PostgreSQL session storage
- **Validation**: Zod for runtime type checking
- **ORM**: Drizzle ORM for type-safe database operations

### Development Tools
- **Build**: ESBuild for server bundling
- **Development**: tsx for TypeScript execution
- **Database Migrations**: Drizzle Kit for schema management
- **Replit Integration**: Custom Vite plugins for Replit environment

## Deployment Strategy

### Development Environment
- **Server**: Development server with hot reload via tsx
- **Frontend**: Vite dev server with HMR
- **Database**: Neon serverless PostgreSQL
- **Environment**: Configured for Replit with custom Vite plugins

### Production Build
- **Frontend**: Static build to `dist/public` directory
- **Backend**: Bundled with ESBuild to `dist/index.js`
- **Assets**: Static file serving through Express
- **Database**: Production Neon PostgreSQL instance

### Key Configuration Files
- **Vite Config**: Custom aliases and Replit-specific plugins
- **Drizzle Config**: PostgreSQL connection and migration setup
- **TypeScript**: Monorepo configuration with shared types
- **Tailwind**: Custom theme with Arabic language support

The application is designed as a modern, scalable marketplace with Arabic language support, multiple payment methods, and a focus on digital services. The architecture supports both development and production environments with proper type safety throughout the stack.