# Overview

This is a full-stack web application for Cirrus Global Inc, the Philippines' leading overseas recruitment agency. The platform connects Filipino professionals with job opportunities in Australia and New Zealand. It features a React-based frontend with shadcn/ui components, an Express.js backend with PostgreSQL database integration via Drizzle ORM, and HubSpot CRM integration for lead management and customer tracking.

# User Preferences

Preferred communication style: Simple, everyday language.

# System Architecture

## Frontend Architecture
- **Framework**: React with TypeScript for type safety and component-based development
- **Routing**: Wouter for lightweight client-side routing
- **UI Components**: shadcn/ui component library with Radix UI primitives for accessibility
- **Styling**: Tailwind CSS with custom design tokens for consistent theming
- **State Management**: TanStack Query for server state management and caching
- **Forms**: React Hook Form with Zod validation for type-safe form handling
- **Internationalization**: i18next for English/Tagalog language support

## Backend Architecture
- **Framework**: Express.js with TypeScript for RESTful API development
- **Database ORM**: Drizzle ORM with PostgreSQL for type-safe database operations
- **Session Management**: PostgreSQL-based sessions with connect-pg-simple
- **Build System**: Vite for development and esbuild for production builds
- **Development Tools**: TSX for TypeScript execution and hot reloading

## Database Design
- **Users Table**: Candidate profiles with HubSpot contact integration
- **Jobs Table**: Job listings with filtering capabilities (industry, location, featured status)
- **Applications Table**: Job applications linking users to jobs with HubSpot submission tracking
- **Newsletter Table**: Email subscription management
- **Contact Table**: Contact form submissions with subject categorization

## Authentication & User Management
- Simple email-based candidate portal access without traditional authentication
- HubSpot integration for tracking user interactions and form submissions
- Session management for maintaining user state across requests

## Content Management
- Static content with internationalization support
- Dynamic job listings synchronized from HubSpot custom objects
- SEO-optimized pages with meta tags and structured data

# External Dependencies

## Database & Storage
- **PostgreSQL**: Primary database via DATABASE_URL environment variable
- **Neon Database**: Serverless PostgreSQL provider (@neondatabase/serverless)

## CRM Integration
- **HubSpot API**: Contact management, job synchronization, and form submissions
- **HubSpot Tracking**: Client-side analytics and user behavior tracking
- **Environment Variables**: HUBSPOT_API_KEY, HUBSPOT_PORTAL_ID, HUBSPOT_PRIVATE_APP_TOKEN

## UI & Styling
- **Radix UI**: Comprehensive component primitives for accessibility
- **Tailwind CSS**: Utility-first styling framework
- **Lucide React**: Icon library for consistent iconography
- **Embla Carousel**: Touch-friendly carousel component

## Development & Build Tools
- **Vite**: Development server and build tool with React plugin
- **TypeScript**: Type checking and compilation
- **ESBuild**: Fast JavaScript bundler for production
- **Replit Plugins**: Development environment integration

## Form & Validation
- **Zod**: Schema validation for forms and API endpoints
- **React Hook Form**: Form state management and validation
- **Drizzle Zod**: Database schema to Zod schema conversion

## Utilities
- **date-fns**: Date manipulation and formatting
- **clsx/twMerge**: Conditional CSS class composition
- **nanoid**: Unique ID generation