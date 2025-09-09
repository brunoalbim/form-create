# WARP.md

This file provides guidance to WARP (warp.dev) when working with code in this repository.

## Project Overview

This is a public form creation system built with Next.js 15 that allows users to create HTML forms through a drag-and-drop interface. The system generates clean HTML, CSS, and optional JavaScript for webhook integration, with JSON export/import functionality for saving form configurations. No database or login system is required - it's a completely client-side application.

## Development Commands

### Core Development
```bash
# Start development server with Turbopack
npm run dev

# Build for production with Turbopack
npm run build

# Start production server
npm start

# Run linting
npm run lint
```

### Package Management
```bash
# Install dependencies
npm install

# Install new packages
npm install <package-name>
```

## Architecture & Structure

### Tech Stack
- **Framework**: Next.js 15 with App Router
- **Language**: TypeScript (ES2017 target)
- **Styling**: Tailwind CSS v4 with custom design tokens
- **UI Components**: shadcn/ui (New York style) with Radix UI primitives
- **Forms**: React Hook Form with Zod validation and @hookform/resolvers
- **Icons**: Lucide React
- **Notifications**: Sonner for toast notifications
- **Theme**: next-themes for dark mode support
- **Fonts**: Geist Sans and Geist Mono from Next.js fonts

### Directory Structure
```
src/
├── app/                    # Next.js App Router pages
│   ├── layout.tsx         # Root layout with font configuration
│   ├── page.tsx           # Main page with FormBuilder component
│   └── globals.css        # Global styles with Tailwind and CSS variables
├── components/
│   ├── form-builder/      # Form creation system components
│   │   ├── form-builder.tsx           # Main form builder interface
│   │   ├── draggable-item.tsx         # Draggable form elements
│   │   ├── drop-canvas.tsx            # Drop area for form construction
│   │   ├── form-element-renderer.tsx  # Renders individual form elements
│   │   ├── properties-panel.tsx       # Element property editor
│   │   ├── form-preview.tsx           # Live form preview
│   │   ├── code-export-modal.tsx      # HTML/CSS/JS code generation
│   │   └── form-settings-panel.tsx    # Form configuration settings
│   └── ui/                # shadcn/ui components
│       ├── form.tsx       # Form components with React Hook Form integration
│       ├── button.tsx     # Button component with variants
│       ├── input.tsx      # Input component with validation styles
│       ├── textarea.tsx   # Textarea component
│       ├── card.tsx       # Card layout components
│       ├── label.tsx      # Label component
│       └── separator.tsx  # Separator component
├── lib/
│   ├── utils.ts           # Utility functions (cn for className merging)
│   └── code-generators.ts # HTML/CSS/JS code generation utilities
└── types/
    └── form-builder.ts    # TypeScript interfaces for form system
```

### Key Architecture Patterns

**Form Builder System**: The core functionality is a drag-and-drop form builder using @dnd-kit/core for drag-and-drop interactions. Users can drag elements from a sidebar to a canvas to build forms visually.

**Code Generation**: The system generates clean, production-ready HTML, CSS, and JavaScript files. The generated code includes:
- Semantic HTML with proper form structure
- Responsive CSS with modern design patterns
- Optional JavaScript for webhook integration and form submission handling

**State Management**: Form configurations are stored in React state and can be exported/imported as JSON files for persistence. No database is required - everything runs client-side.

**Component Architecture**: Built on shadcn/ui components which wrap Radix UI primitives. Components use the "data-slot" pattern for styling and follow a consistent API design with forwardRef and proper TypeScript typing.

**Build Configuration**: Configured for standalone output with Turbopack for faster development and builds. React Strict Mode is disabled, and development indicators are turned off for cleaner development experience.

## Form Builder Development

The form builder system consists of several key components:

**Core Components**:
- `FormBuilder`: Main interface with drag-and-drop functionality
- `DraggableItem`: Individual form elements that can be dragged from the sidebar
- `DropCanvas`: Drop zone where users build their forms
- `FormElementRenderer`: Renders form elements in the builder
- `PropertiesPanel`: Allows editing of selected element properties
- `FormPreview`: Shows live preview of the form being built

**Code Generation**:
- `code-generators.ts`: Contains functions to generate HTML, CSS, and JavaScript
- Supports webhook integration with customizable URLs
- Generates responsive, accessible form markup

**Key Features**:
- Drag-and-drop interface for form construction
- Real-time preview mode
- JSON export/import for form configurations
- Webhook integration for form submissions
- Customizable styling and theming
- No database required - fully client-side application

## Component Development

- All UI components follow the shadcn/ui patterns with `data-slot` attributes
- Components use `class-variance-authority` (cva) for variant-based styling
- TypeScript is strictly typed with proper component prop interfaces
- The `@/` path alias maps to the `src/` directory

## Docker Support

The project includes a multi-stage Dockerfile optimized for Next.js standalone builds, supporting multiple package managers (npm, yarn, pnpm) and following Node.js best practices for production deployments.
