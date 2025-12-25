# Implementation Plan: Phase 1 Foundation

## Overview

Small, incremental tasks to set up the Next.js + Convex project with basic navigation and placeholder pages.

## Tasks

- [x] 1. Initialize Next.js project
  - Create Next.js 14 project with TypeScript and App Router
  - Install and configure Tailwind CSS
  - Set up basic folder struceture
  - _Requirements: 1.1, 1.3_

- [x] 2. Set up Convex
  - Install Convex dependencies
  - Initialize Convex project and create deployment
  - Configure ConvexProvider in root layout
  - _Requirements: 1.2_

- [x] 3. Configure dark theme
  - Update Tailwind config with dark color palette
  - Set dark background on body/html
  - Define CSS variables for theme colors
  - _Requirements: 5.1, 5.2, 5.3, 5.4_

- [x] 4. Create Sidebar component
  - Build Sidebar with logo, nav links, and sign out button
  - Add icons for each navigation item
  - Implement active state highlighting based on current route
  - _Requirements: 2.1, 2.2, 2.3, 2.4, 2.5_

- [x] 5. Create layout with Sidebar
  - Update root layout to include Sidebar
  - Create PageWrapper component for consistent page structure
  - Ensure Sidebar is visible on all pages
  - _Requirements: 2.1, 2.6_

- [x] 6. Create placeholder pages
  - [x] 6.1 Create Dashboard page (/)
    - Add page title and placeholder content
    - _Requirements: 3.1, 3.5_
  - [x] 6.2 Create Portfolio page (/portfolio)
    - Add page title and placeholder content
    - _Requirements: 3.2, 3.5_
  - [x] 6.3 Create AI Reports page (/reports)
    - Add page title and placeholder content
    - _Requirements: 3.3, 3.5_
  - [x] 6.4 Create Settings page (/settings)
    - Add page title and placeholder content
    - _Requirements: 3.4, 3.5_

- [x] 7. Define Convex schema
  - Create schema.ts with users, portfolios, holdings, reports tables
  - Add appropriate indexes for queries
  - Push schema to Convex
  - _Requirements: 4.1, 4.2, 4.3, 4.4_

- [x] 8. Checkpoint - Verify foundation
  - Ensure all pages are accessible via navigation
  - Verify Convex connection works
  - Confirm dark theme is applied correctly
  - Ask user if any adjustments needed

## Notes

- Each task is small and builds on the previous one
- We'll verify each step works before moving to the next
- Styling will be basic/functional - polish comes later
