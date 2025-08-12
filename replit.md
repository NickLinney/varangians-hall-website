# Varangian's Hall - Gaming Blog Platform

## Overview

Varangian's Hall is a full-stack web application designed as a gaming blog platform with a Norse/Viking theme. The application serves as a content management system for gaming-related posts across multiple categories including video games, game music, programming, computer RPGs, tabletop RPGs, and adventure stories. Built with modern web technologies, it features a React frontend with a Node.js/Express backend and PostgreSQL database integration.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture
- **Framework**: React 18 with TypeScript for type safety
- **Build Tool**: Vite for fast development and optimized production builds
- **Routing**: Wouter for lightweight client-side routing
- **State Management**: TanStack Query (React Query) for server state management
- **UI Framework**: Radix UI components with Tailwind CSS for styling
- **Component Library**: Shadcn/ui for pre-built accessible components
- **Design System**: Custom Viking/Norse theme with CSS variables and custom fonts (Cinzel, Inter)

### Backend Architecture
- **Runtime**: Node.js with TypeScript
- **Framework**: Express.js for RESTful API endpoints
- **API Structure**: RESTful routes for CRUD operations on posts and users
- **Data Validation**: Zod schemas for runtime type checking and validation
- **Error Handling**: Centralized error handling middleware with structured error responses

### Data Storage Solutions
- **Database**: PostgreSQL with Neon serverless database hosting
- **ORM**: Drizzle ORM for type-safe database queries and migrations
- **Schema Management**: Drizzle-Kit for database migrations and schema updates
- **Storage Layer**: Abstracted storage interface supporting both in-memory (development) and database persistence

### Database Schema
- **Users Table**: Basic user authentication with username/password
- **Posts Table**: Content management with title, excerpt, content, category, image URL, and timestamps
- **Relationships**: Simple schema with potential for future expansion

### Authentication and Authorization
- **Current State**: Basic user schema in place but authentication middleware not yet implemented
- **Planned**: Session-based authentication with PostgreSQL session storage using connect-pg-simple

### Development and Deployment
- **Development**: Integrated Vite dev server with Express backend
- **Production Build**: ESBuild for server-side bundling, Vite for client-side assets
- **Environment**: Replit-optimized with custom plugins for development experience
- **Static Assets**: Served through Express with Vite middleware in development

### API Endpoints
- `GET /api/posts` - Retrieve all posts
- `GET /api/posts/category/:category` - Filter posts by category
- `GET /api/posts/:id` - Get single post
- `POST /api/posts` - Create new post
- `PUT /api/posts/:id` - Update existing post
- `DELETE /api/posts/:id` - Delete post

### Styling and Theming
- **CSS Framework**: Tailwind CSS with custom configuration
- **Design Tokens**: CSS custom properties for consistent theming
- **Typography**: Custom font stack with Norse-themed fonts
- **Color Scheme**: Dark theme optimized for gaming content with ice-blue accents
- **Responsive Design**: Mobile-first approach with responsive breakpoints

## External Dependencies

### Database Services
- **Neon Database**: Serverless PostgreSQL hosting for production
- **Connection**: @neondatabase/serverless driver for database connectivity

### UI and Styling
- **Radix UI**: Comprehensive set of accessible, unstyled UI primitives
- **Tailwind CSS**: Utility-first CSS framework for rapid styling
- **Lucide React**: Icon library for consistent iconography
- **Google Fonts**: Custom typography with Cinzel and Inter font families

### Development Tools
- **TypeScript**: Static type checking across the entire stack
- **ESLint/Prettier**: Code formatting and linting (configuration files not visible but likely present)
- **PostCSS**: CSS processing with Autoprefixer for browser compatibility

### Build and Bundling
- **Vite**: Frontend build tool with hot module replacement
- **ESBuild**: Fast JavaScript bundler for production server builds
- **Replit Plugins**: Custom development environment optimizations

### Data Management
- **TanStack Query**: Server state management and caching
- **React Hook Form**: Form handling with validation
- **Date-fns**: Date manipulation and formatting utilities

### Runtime and Utilities
- **Wouter**: Lightweight routing library for React
- **clsx/tailwind-merge**: Utility for conditional CSS class names
- **nanoid**: Unique ID generation for various use cases
- **cmdk**: Command palette component for enhanced UX