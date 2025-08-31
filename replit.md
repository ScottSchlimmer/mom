# Overview

This is a full-stack real estate website for Gulf Breeze Real Estate Group, specializing in helping people relocate from cold climates to Florida. The application features a modern, responsive single-page website with contact form functionality, property listings, testimonials, and comprehensive service information. Built with React, TypeScript, and Express.js, it provides a seamless user experience for potential clients looking to make their "warm-weather move."

# User Preferences

Preferred communication style: Simple, everyday language.

# System Architecture

## Frontend Architecture
The client-side application is built with React 18 and TypeScript, utilizing a component-based architecture with modern hooks. The UI is constructed using shadcn/ui components built on top of Radix UI primitives, providing accessible and customizable interface elements. Styling is handled through Tailwind CSS with a custom design system featuring Florida-themed colors (blues, sandy yellows, coral accents) and comprehensive CSS custom properties for theming.

The application uses Wouter for lightweight client-side routing and TanStack Query for server state management and API communication. Components are organized into reusable sections (Hero, About, Services, Properties, Testimonials, Contact, Footer) that compose the main landing page experience.

## Backend Architecture
The server is built with Express.js and TypeScript, following a RESTful API design. The application uses an in-memory storage solution for simplicity, implementing a storage interface pattern that allows for easy migration to persistent databases later. The server includes middleware for request logging, JSON parsing, and error handling.

Key backend features include:
- Contact form submission endpoint with validation
- Email notification system using Nodemailer
- Request/response logging middleware
- Error handling middleware
- Development-specific Vite integration

## Data Storage
Currently uses an in-memory storage implementation with a well-defined interface (`IStorage`) that supports:
- User management (though not actively used in current implementation)
- Contact form submissions with full CRUD operations
- UUID-based entity identification

The system is configured for PostgreSQL through Drizzle ORM with schema definitions ready for database migration. Database schemas are defined in shared TypeScript files with Zod validation schemas for type safety.

## Validation and Type Safety
Comprehensive type safety is achieved through:
- TypeScript throughout the entire stack
- Zod schemas for runtime validation of API inputs
- Drizzle ORM type inference for database operations
- Shared type definitions between client and server

## Email Integration
The application integrates with Gmail SMTP for sending contact form notifications. Email functionality includes:
- HTML email templates with contact details
- Graceful error handling (form submission succeeds even if email fails)
- Configurable recipient addresses
- Timestamp tracking for submissions

## Development Tools
The project includes modern development tooling:
- Vite for fast development builds and HMR
- ESBuild for production bundling
- PostCSS with Tailwind CSS processing
- TypeScript compilation with path mapping
- Replit-specific development enhancements

# External Dependencies

## UI Framework
- **Radix UI**: Provides accessible, unstyled component primitives for complex UI elements
- **shadcn/ui**: Pre-built component library built on Radix UI with consistent styling
- **Tailwind CSS**: Utility-first CSS framework for responsive design and theming

## State Management
- **TanStack Query**: Server state management, caching, and API communication
- **React Hook Form**: Form state management and validation

## Database & ORM
- **Drizzle ORM**: Type-safe database toolkit configured for PostgreSQL
- **@neondatabase/serverless**: Serverless PostgreSQL database driver

## Email Services
- **Nodemailer**: Email sending functionality for contact form notifications
- **Gmail SMTP**: Email service provider for reliable delivery

## Development Tools
- **Vite**: Build tool and development server with React support
- **ESBuild**: Fast JavaScript bundler for production builds
- **TypeScript**: Type checking and compilation
- **Wouter**: Lightweight client-side routing library

## Validation & Utilities
- **Zod**: Runtime type validation and schema definition
- **date-fns**: Date utility library for timestamp handling
- **class-variance-authority**: Utility for creating component variants
- **clsx**: Conditional class name utility