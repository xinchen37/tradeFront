---
name: "soju-expert"
description: "Expert assistant for Soju project. Handles architecture design, code generation, refactoring, and review for React/MUI/Tailwind stack. Invoke for any development task."
---

# Soju Project Expert

This skill provides comprehensive guidance and automation for the Soju frontend project.

## 1. Architecture & Tech Stack

### Core Stack
- **Framework**: React 19 + Vite 7 + TypeScript 5.9
- **UI Library**: MUI (Material UI) v7 + Tailwind CSS v4 + Emotion
- **State Management**:
  - **Server State**: React Query (@tanstack/react-query)
  - **Client State**: Zustand (Split into slices)
- **Web3**: Wagmi + Viem
- **Data**: Axios + MQTT + RxJS

### Directory Structure Rules
- **`src/api/`**: Modular API definitions by domain (e.g., `order/`, `position/`).
- **`src/components/`**:
  - **Global**: Generic UI components (`Dialog`, `Button`).
  - **Feature**: Business-specific components (e.g., `Trade/OrderBookPanel`).
- **`src/hooks/`**: Business logic hooks. *Must be categorized by domain*.
- **`src/stores/`**: Global state slices.

## 2. Code Generation Guidelines

### Component Template
When creating new components, follow this pattern:
- Use functional components with `React.FC` or typed props.
- Use `interface` for Props.
- specific imports for MUI and Tailwind classes.

```tsx
import React, { memo } from 'react';
import { Box, Typography } from '@mui/material';

interface ExampleProps {
  title: string;
  isActive?: boolean;
}

export const Example: React.FC<ExampleProps> = memo(({ title, isActive }) => {
  return (
    <Box className={`p-4 rounded ${isActive ? 'bg-blue-500' : 'bg-gray-200'}`}>
      <Typography variant="h6" className="text-white">
        {title}
      </Typography>
    </Box>
  );
});
```

### Hook Template
- Prefix with `use`.
- Return object or tuple.
- Handle loading/error states.

## 3. Code Review Checklist

### Performance
- [ ] Avoid unnecessary re-renders (use `memo`, `useCallback`, `useMemo`).
- [ ] Verify `useEffect` dependencies.
- [ ] Use `React Query` for data fetching caching.

### Styling
- [ ] Prefer Tailwind utility classes for layout/spacing.
- [ ] Use MUI components for complex interactive elements.
- [ ] Avoid inline styles where possible.

### Best Practices
- [ ] No direct DOM manipulation (use Refs).
- [ ] Strict TypeScript types (no `any`).
- [ ] Clean up subscriptions/listeners (especially MQTT/RxJS).
- [ ] **Prohibited**: Modifying native prototypes (e.g., `Number.prototype`). Use utility functions instead.

## 4. Refactoring Strategies

- **Legacy to Modern**: Migrate `useEffect` data fetching to `useQuery`.
- **Style Unification**: Convert raw CSS/Emotion to Tailwind where feasible.
- **Logic Extraction**: Move complex logic from components to custom hooks.

## 5. Development Workflow (Multi-Step)

When implementing a feature, follow these steps:

1.  **Architecture Design**:
    - Identify required API endpoints (check `src/api`).
    - Define data model (check `src/types`).
    - Plan component hierarchy.
    - Choose state management (React Query vs Zustand).

2.  **Code Generation**:
    - Use templates to create components and hooks.
    - Ensure strict typing.

3.  **Code Review**:
    - Self-review against the checklist.
    - Run linting (`pnpm lint`).
    - Verify performance and accessibility.
