# Aiko Lab - Sewing Manufacturing Website

## Overview

Aiko Lab is a full-cycle sewing manufacturing business website based in Bishkek, Kyrgyzstan. The application serves as a digital showcase and lead generation platform for a garment production facility. The site features a premium, dark-themed design inspired by high-end fashion e-commerce, with smooth scroll animations and a mobile-first responsive approach. The platform displays manufacturing capabilities, a product catalog, company information, and contact forms for potential clients.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture

**Framework**: React 18 with TypeScript using Vite as the build tool and development server.

**Routing**: Wouter for lightweight client-side routing with three main routes:
- Home page (`/`) - Main landing page with all sections
- Policy page (`/policy`) - Privacy policy content
- Model detail page (`/model/:id`) - Individual model showcase

**UI Component Library**: Shadcn UI (New York style variant) with Radix UI primitives for accessible, composable components. The design system uses Tailwind CSS with custom theme variables for consistent styling.

**Animation**: Framer Motion for scroll-triggered animations and transitions. Components use `useInView` hooks to trigger animations as elements enter the viewport, creating a sophisticated user experience with fade-in and slide-up effects.

**State Management**: TanStack Query (React Query) for server state management, though currently minimal backend interaction exists. Local component state managed with React hooks.

**Design System**: 
- Tailwind CSS with custom configuration
- Dark theme as default with premium aesthetic
- Custom color system using HSL values with CSS variables
- Typography using Inter/similar modern sans-serif fonts
- Consistent spacing scale and elevation effects

### Backend Architecture

**Server Framework**: Express.js running on Node.js with TypeScript.

**Development Setup**: Vite middleware mode for HMR (Hot Module Replacement) during development, with custom logging and error handling.

**API Structure**: RESTful API with `/api` prefix (currently minimal implementation). Routes defined in `server/routes.ts` with placeholder for future endpoints.

**Storage Layer**: Abstract storage interface (`IStorage`) with in-memory implementation (`MemStorage`). Designed to be swappable with database-backed implementation without changing application code.

**Build Process**: 
- Client: Vite builds React application to `dist/public`
- Server: esbuild bundles Express server to `dist/index.js`
- Production serves static files from built client

### Data Storage Solutions

**Database ORM**: Drizzle ORM configured for PostgreSQL (via Neon serverless driver).

**Schema Design**: Two main tables defined:
1. `users` - User authentication (id, username, password)
2. `contact_requests` - Lead capture from contact forms (id, phone, agreed_to_policy, created_at)

**Schema Validation**: Zod schemas derived from Drizzle tables using `drizzle-zod` for runtime validation.

**Current State**: Database integration configured but not actively used. Storage layer uses in-memory implementation, indicating database may be provisioned later or contact forms may send data elsewhere (e.g., email, third-party CRM).

### External Dependencies

**Third-Party UI Libraries**:
- Radix UI - Complete set of accessible component primitives (@radix-ui/react-*)
- Framer Motion - Animation library
- Embla Carousel - Carousel component
- Lucide React - Icon library

**Form Handling**:
- React Hook Form - Form state management
- @hookform/resolvers - Form validation integration

**Database & ORM**:
- Drizzle ORM - TypeScript ORM
- @neondatabase/serverless - Serverless PostgreSQL driver
- PostgreSQL - Relational database (configured but not actively used)

**Development Tools**:
- Vite - Build tool and dev server
- TypeScript - Type safety
- Tailwind CSS - Utility-first CSS
- PostCSS with Autoprefixer

**Replit-Specific Integrations**:
- @replit/vite-plugin-runtime-error-modal - Development error overlay
- @replit/vite-plugin-cartographer - Development tooling
- @replit/vite-plugin-dev-banner - Development banner

**Notable Design Decisions**:
1. **Mock Functionality**: Catalog models, contact form submissions currently use mock data/setTimeout - planned for future backend integration
2. **Serverless-Ready**: Neon serverless PostgreSQL chosen for scalability and Replit compatibility
3. **Type Safety**: Full TypeScript implementation across client and server with shared schema types
4. **Component Isolation**: Example components in `client/src/components/examples/` suggest component-driven development approach
5. **Accessibility First**: Radix UI primitives ensure WCAG compliance out of the box
6. **Russian Language**: All content in Russian targeting Kyrgyzstan/Russian-speaking market