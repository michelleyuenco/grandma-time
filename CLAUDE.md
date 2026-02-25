# Grandma Time - Project Guidelines

A React application to help family members take care of grandma.

## Architecture: CLEAN Architecture

This project follows CLEAN architecture principles. **All code changes must respect these layer boundaries.**

```
src/
├── domain/           # Core business logic (innermost layer)
│   ├── entities/     # Business objects and types
│   └── repositories/ # Repository interfaces (abstractions)
│
├── application/      # Application business rules
│   └── usecases/     # Use cases / interactors
│
├── infrastructure/   # External concerns (outermost layer)
│   ├── firebase/     # Firebase configuration and services
│   └── repositories/ # Repository implementations
│
└── presentation/     # UI layer
    ├── components/   # Reusable UI components
    ├── pages/        # Page components
    └── hooks/        # Custom React hooks
```

## Layer Rules

### 1. Domain Layer (`domain/`)
- **NO dependencies** on other layers
- Contains pure business logic and entities
- Repository interfaces define contracts (not implementations)
- Example: `entities/CareTask.js`, `repositories/ICareTaskRepository.js`

### 2. Application Layer (`application/`)
- Depends ONLY on Domain layer
- Contains use cases that orchestrate business logic
- Use cases receive repository interfaces via dependency injection
- Example: `usecases/CreateCareTaskUseCase.js`

### 3. Infrastructure Layer (`infrastructure/`)
- Implements repository interfaces from Domain
- Contains Firebase, API calls, and external service integrations
- Example: `repositories/FirebaseCareTaskRepository.js`

### 4. Presentation Layer (`presentation/`)
- React components and hooks
- Depends on Application layer (use cases)
- Should NOT directly access Infrastructure layer
- Example: `pages/HomePage.jsx`, `hooks/useCareTask.js`

## Dependency Flow

```
Presentation → Application → Domain ← Infrastructure
```

Infrastructure implements Domain interfaces, but Domain never imports from Infrastructure.

## Naming Conventions

- Entities: PascalCase (e.g., `CareTask.js`, `FamilyMember.js`)
- Use Cases: PascalCase with "UseCase" suffix (e.g., `CreateCareTaskUseCase.js`)
- Repository Interfaces: PascalCase with "I" prefix (e.g., `ICareTaskRepository.js`)
- Repository Implementations: PascalCase with service prefix (e.g., `FirebaseCareTaskRepository.js`)
- Components: PascalCase (e.g., `TaskCard.jsx`)
- Hooks: camelCase with "use" prefix (e.g., `useCareTask.js`)

## Tech Stack

- **Framework**: React + Vite
- **Backend**: Firebase (Functions, Firestore, Auth)
- **State Management**: React hooks + Context (add as needed)

## Adding New Features

1. Define entities in `domain/entities/`
2. Define repository interface in `domain/repositories/`
3. Create use case in `application/usecases/`
4. Implement repository in `infrastructure/repositories/`
5. Build UI in `presentation/`

## Firebase

Firebase config is in `infrastructure/firebase/firebaseConfig.js`. Environment variables are in `.env` (not committed to git).

## Design System: Responsive & Minimalist

This project follows a **responsive, minimalist design philosophy**. All UI must adhere to these principles.

### Core Principles

1. **Mobile-first**: Design for mobile, enhance for larger screens
2. **Whitespace**: Generous spacing, let content breathe
3. **Typography**: Clean, readable fonts with clear hierarchy
4. **Color**: Limited palette, high contrast for accessibility
5. **Simplicity**: Remove unnecessary elements, every pixel has purpose

### Breakpoints

```css
/* Mobile first - default styles for mobile */
/* Tablet */   @media (min-width: 768px) { }
/* Desktop */  @media (min-width: 1024px) { }
/* Large */    @media (min-width: 1280px) { }
```

### CSS Variables (defined in index.css)

```css
--color-primary: #2563eb;      /* Blue - actions */
--color-text: #1f2937;         /* Dark gray - text */
--color-text-light: #6b7280;   /* Medium gray - secondary text */
--color-background: #ffffff;   /* White - background */
--color-surface: #f9fafb;      /* Light gray - cards */
--color-border: #e5e7eb;       /* Border color */
--color-success: #10b981;      /* Green - success states */
--color-warning: #f59e0b;      /* Amber - warnings */
--color-error: #ef4444;        /* Red - errors */

--spacing-xs: 0.25rem;   /* 4px */
--spacing-sm: 0.5rem;    /* 8px */
--spacing-md: 1rem;      /* 16px */
--spacing-lg: 1.5rem;    /* 24px */
--spacing-xl: 2rem;      /* 32px */
--spacing-2xl: 3rem;     /* 48px */

--font-size-sm: 0.875rem;   /* 14px */
--font-size-base: 1rem;     /* 16px */
--font-size-lg: 1.125rem;   /* 18px */
--font-size-xl: 1.25rem;    /* 20px */
--font-size-2xl: 1.5rem;    /* 24px */
--font-size-3xl: 2rem;      /* 32px */

--radius-sm: 0.375rem;   /* 6px */
--radius-md: 0.5rem;     /* 8px */
--radius-lg: 0.75rem;    /* 12px */
--radius-full: 9999px;   /* Pill shape */
```

### Component Guidelines

- **Buttons**: Rounded corners, clear hover/active states, adequate touch targets (min 44px)
- **Cards**: Subtle borders or shadows, consistent padding
- **Forms**: Large input fields, clear labels, visible focus states
- **Icons**: Simple line icons, consistent sizing
- **Images**: Rounded corners, lazy loading

### Accessibility

- Minimum touch target: 44x44px
- Color contrast ratio: 4.5:1 minimum
- Focus states: Visible outline on all interactive elements
- Font size: Never below 14px
