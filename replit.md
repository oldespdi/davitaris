# Oráculo do Destino - Mystical Tarot Reading Website

## Overview

A mystical, mobile-first tarot card reading web application that provides users with an immersive spiritual experience. The application guides users through a payment flow and then allows them to select and reveal three tarot cards from a shuffled deck of 78 cards, with text-to-speech narration of card meanings. The design emphasizes dark, elegant aesthetics with purple, gold, and black color schemes inspired by premium mystical applications.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture

**Framework**: React 18 with TypeScript running on Vite for fast development and optimized builds.

**Routing**: Wouter is used for client-side routing, providing a lightweight alternative to React Router. The application has three main routes:
- `/` - Home page with call-to-action
- `/pagamento` - Payment simulation page
- `/leitura` - Interactive tarot card reading experience

**UI Component System**: Shadcn UI (New York variant) with Radix UI primitives provides accessible, customizable components. The design system uses Tailwind CSS with custom HSL color variables for theming, supporting a dark mode-first approach with mystical purple/gold accent colors.

**State Management**: 
- TanStack Query (React Query) handles server state and caching for API interactions
- Local React state manages UI interactions (card flips, selection tracking, speech synthesis)
- Session-based reading storage using auto-generated session IDs

**Animation System**: Framer Motion powers card flip animations, entrance transitions, and interactive hover effects to create an immersive mystical experience.

**Typography**: Custom font stack using Google Fonts:
- Display/Headers: 'Cinzel Decorative' or 'Playfair Display'
- Body: 'Cormorant Garamond' or 'Lora'
- UI Elements: 'Inter'

### Backend Architecture

**Server Framework**: Express.js running on Node.js with TypeScript in ESM mode.

**API Design**: RESTful endpoints for tarot reading and payment functionality:
- `POST /api/tarot/generate-reading` - Shuffles and returns 5 random cards for selection
- `POST /api/tarot/save-reading` - Persists completed reading to storage
- `GET /api/tarot/readings/:sessionId` - Retrieves reading history by session
- `GET /api/tarot/cards` - Returns available tarot card data
- `POST /api/payment/create-pix` - Creates a PIX payment via Pushin Pay API
- `GET /api/payment/check-status/:sessionId` - Checks payment status by session
- `POST /api/payment/webhook` - Webhook endpoint for Pushin Pay payment confirmations

**Data Validation**: Zod schemas (via drizzle-zod) validate API request/response payloads, ensuring type safety between client and server.

**Development Setup**: Vite middleware integration in development mode enables HMR and serves the React application alongside the API server.

### Data Storage Solutions

**Current Implementation**: In-memory storage using Map-based repositories (MemStorage class). This is suitable for development and demo purposes but data is lost on server restart.

**Schema Design**: Drizzle ORM with PostgreSQL dialect defines the data model:
- `users` table - User authentication (username/password)
- `tarot_readings` table - Reading history with session tracking, selected card IDs/names, and timestamps
- `pix_transactions` table - PIX payment tracking with Pushin Pay transaction IDs, QR codes, status, and payment timestamps

**Migration Strategy**: Drizzle Kit manages schema migrations with configuration pointing to PostgreSQL via DATABASE_URL environment variable. The schema is ready for database provisioning.

**Future Considerations**: The application is architected to swap MemStorage for a Drizzle-based PostgreSQL storage implementation by implementing the IStorage interface with actual database queries.

### Authentication and Authorization

**Current State**: Basic user schema exists (username/password fields) but authentication is not implemented in the current flow. The tarot reading experience is session-based rather than user-based.

**Session Management**: Readings are tracked via auto-generated session IDs (`session-${timestamp}`) rather than authenticated user accounts, allowing anonymous usage.

### External Dependencies

**UI Component Libraries**:
- Radix UI - Comprehensive set of accessible, unstyled primitives (dialogs, popovers, accordions, etc.)
- Shadcn UI - Pre-styled component patterns built on Radix
- Lucide React - Icon library for consistent iconography

**Animation & Interaction**:
- Framer Motion - Declarative animation library for card flips and transitions
- Embla Carousel - Touch-friendly carousel for potential future features

**Data Fetching & Forms**:
- TanStack Query - Server state management and caching
- React Hook Form - Form state management with Zod resolver integration

**Styling**:
- Tailwind CSS - Utility-first CSS framework
- class-variance-authority - Type-safe variant composition
- clsx + tailwind-merge - Conditional className utilities

**Database & ORM**:
- Drizzle ORM - TypeScript ORM for PostgreSQL
- @neondatabase/serverless - Serverless PostgreSQL driver (prepared for Neon integration)
- drizzle-zod - Automatic Zod schema generation from Drizzle schemas

**Browser APIs**:
- Web Speech API (SpeechSynthesis) - Text-to-speech narration of card meanings
- Canvas API - Starfield background particle animation

**Build & Development**:
- Vite - Fast build tool and dev server
- esbuild - Server-side bundling for production
- tsx - TypeScript execution for development server

**Third-Party Services**:
- Google Fonts API - Custom mystical typography (Cinzel Decorative, Cormorant Garamond, Inter)
- Replit-specific plugins - Development banners, error overlays, and cartographer for Replit environment

**Payment Integration**: Integrated with Pushin Pay API for real PIX payments. The application generates dynamic QR codes, tracks payment status via webhooks, and automatically confirms payments when received. The integration uses secure token-based authentication stored in Replit Secrets.