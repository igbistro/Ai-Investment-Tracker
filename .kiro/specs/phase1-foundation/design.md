# Design Document: Phase 1 Foundation

## Overview

This design establishes the foundational architecture for ZZ// Invest using Next.js 14 with App Router and Convex as the backend. The focus is on creating a solid project structure, reusable layout components, and the database schema that will support all future features.

## Architecture

```
┌─────────────────────────────────────────────────────┐
│                    Next.js App                       │
│  ┌─────────────┐  ┌─────────────────────────────┐  │
│  │   Sidebar   │  │      Page Content           │  │
│  │  Navigation │  │  (Dashboard/Portfolio/etc)  │  │
│  └─────────────┘  └─────────────────────────────┘  │
└─────────────────────────────────────────────────────┘
                          │
                          ▼
┌─────────────────────────────────────────────────────┐
│                   Convex Backend                     │
│  ┌─────────────┐  ┌─────────────┐  ┌────────────┐  │
│  │   Queries   │  │  Mutations  │  │   Schema   │  │
│  └─────────────┘  └─────────────┘  └────────────┘  │
└─────────────────────────────────────────────────────┘
```

## Components and Interfaces

### Project Structure

```
zz-invest/
├── app/
│   ├── layout.tsx          # Root layout with ConvexProvider
│   ├── page.tsx            # Dashboard page
│   ├── portfolio/
│   │   └── page.tsx        # Portfolio page
│   ├── reports/
│   │   └── page.tsx        # AI Reports page
│   └── settings/
│       └── page.tsx        # Settings page
├── components/
│   ├── layout/
│   │   ├── Sidebar.tsx     # Navigation sidebar
│   │   └── PageWrapper.tsx # Common page wrapper
│   └── ui/                 # Reusable UI components
├── convex/
│   ├── _generated/         # Auto-generated Convex files
│   ├── schema.ts           # Database schema
│   └── users.ts            # User-related functions
├── lib/
│   └── utils.ts            # Utility functions
└── tailwind.config.ts      # Tailwind configuration
```

### Sidebar Component

```typescript
interface NavItem {
  label: string;
  href: string;
  icon: React.ComponentType;
}

interface SidebarProps {
  currentPath: string;
}

// Navigation items
const navItems: NavItem[] = [
  { label: "Dashboard", href: "/", icon: DashboardIcon },
  { label: "Portfolio", href: "/portfolio", icon: PortfolioIcon },
  { label: "AI Reports", href: "/reports", icon: ReportsIcon },
  { label: "Settings", href: "/settings", icon: SettingsIcon },
];
```

### PageWrapper Component

```typescript
interface PageWrapperProps {
  title: string;
  subtitle?: string;
  children: React.ReactNode;
}
```

## Data Models

### Convex Schema

```typescript
// convex/schema.ts
import { defineSchema, defineTable } from "convex/server";
import { v } from "convex/values";

export default defineSchema({
  users: defineTable({
    email: v.string(),
    name: v.string(),
    createdAt: v.number(),
  }).index("by_email", ["email"]),

  portfolios: defineTable({
    userId: v.id("users"),
    name: v.string(),
    createdAt: v.number(),
  }).index("by_user", ["userId"]),

  holdings: defineTable({
    portfolioId: v.id("portfolios"),
    ticker: v.string(),
    companyName: v.string(),
    shares: v.number(),
    avgCost: v.number(),
    createdAt: v.number(),
  }).index("by_portfolio", ["portfolioId"]),

  reports: defineTable({
    portfolioId: v.id("portfolios"),
    title: v.string(),
    summary: v.string(),
    generatedAt: v.number(),
    status: v.union(
      v.literal("Active"),
      v.literal("Bullish"),
      v.literal("Bearish"),
      v.literal("Neutral"),
      v.literal("High Risk")
    ),
  }).index("by_portfolio", ["portfolioId"]),
});
```

## Correctness Properties

*A property is a characteristic or behavior that should hold true across all valid executions of a system-essentially, a formal statement about what the system should do. Properties serve as the bridge between human-readable specifications and machine-verifiable correctness guarantees.*

### Property 1: Navigation Consistency
*For any* page in the application, the Sidebar SHALL be visible and contain all four navigation links (Dashboard, Portfolio, AI Reports, Settings).
**Validates: Requirements 2.1, 2.2**

### Property 2: Active State Accuracy
*For any* navigation action, the Sidebar SHALL highlight exactly one navigation item that matches the current route.
**Validates: Requirements 2.4**

### Property 3: Route Accessibility
*For any* of the four main routes (/, /portfolio, /reports, /settings), navigating to that route SHALL render the corresponding page component.
**Validates: Requirements 3.1, 3.2, 3.3, 3.4**

### Property 4: Schema Integrity
*For any* Convex table defined in the schema, all required fields SHALL be present and typed correctly.
**Validates: Requirements 4.1, 4.2, 4.3, 4.4**

## Error Handling

- Invalid routes: Next.js will handle 404 pages automatically
- Convex connection errors: Display a connection error message with retry option
- Missing environment variables: Fail fast during build with clear error messages

## Testing Strategy

### Unit Tests
- Sidebar component renders all navigation items
- Active state correctly identifies current route
- PageWrapper displays title and children

### Property-Based Tests
- Navigation links always lead to valid routes
- Schema validation for all table definitions

### Integration Tests
- Full navigation flow between all pages
- Convex connection and basic query execution
