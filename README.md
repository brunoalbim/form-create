# Form Create

A modern, client-side form creation system built with Next.js 15 that allows users to create beautiful HTML forms through an intuitive drag-and-drop interface. Generate clean HTML, CSS, and JavaScript code with webhook integration, all without requiring a database or login system.

## ✨ Features

- 🎨 **Drag & Drop Interface** - Intuitive form builder with real-time preview
- 📱 **Responsive Design** - Forms work beautifully on all devices
- 🌙 **Dark Mode Support** - Built-in theme switching with next-themes
- 💾 **JSON Export/Import** - Save and load form configurations
- 🔗 **Webhook Integration** - Generate forms with custom submission handling
- 📝 **Clean Code Generation** - Production-ready HTML, CSS, and JavaScript
- ⚡ **No Backend Required** - Completely client-side application
- 🎭 **Modern UI** - Built with shadcn/ui and Tailwind CSS v4
- 🔧 **TypeScript** - Fully typed for better development experience
- ♿ **Accessible** - Semantic HTML with proper form structure

## 🚀 Quick Start

### Prerequisites

- Node.js 18.17 or later
- npm, yarn, or pnpm

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd form-create
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm run dev
```

4. Open [http://localhost:3000](http://localhost:3000) in your browser.

## 📋 Available Scripts

### Development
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
# Install new packages
npm install <package-name>
```

## 🏗️ Tech Stack

- **Framework**: Next.js 15 with App Router
- **Language**: TypeScript (ES2017 target)
- **Styling**: Tailwind CSS v4 with custom design tokens
- **UI Components**: shadcn/ui (New York style) with Radix UI primitives
- **Forms**: React Hook Form with Zod validation
- **Drag & Drop**: @dnd-kit/core for interactions
- **Icons**: Lucide React
- **Notifications**: Sonner for toast notifications
- **Theme**: next-themes for dark mode support
- **Fonts**: Geist Sans and Geist Mono from Next.js fonts

## 📂 Project Structure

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
├── lib/
│   ├── utils.ts           # Utility functions
│   └── code-generators.ts # HTML/CSS/JS code generation utilities
└── types/
    └── form-builder.ts    # TypeScript interfaces for form system
```

## 🎯 How It Works

1. **Drag Elements**: Choose from various form elements (input, textarea, select, etc.) and drag them to the canvas
2. **Configure Properties**: Select elements to edit their properties, validation rules, and styling
3. **Live Preview**: See your form in real-time as you build it
4. **Export Code**: Generate clean HTML, CSS, and JavaScript files
5. **Webhook Integration**: Add custom submission URLs for form handling
6. **Save/Load**: Export form configurations as JSON files for later use

## 🔧 Key Components

### Form Builder System
- **FormBuilder**: Main interface with drag-and-drop functionality
- **DraggableItem**: Individual form elements that can be dragged from the sidebar
- **DropCanvas**: Drop zone where users build their forms
- **FormElementRenderer**: Renders form elements in the builder
- **PropertiesPanel**: Allows editing of selected element properties
- **FormPreview**: Shows live preview of the form being built

### Code Generation
- **code-generators.ts**: Contains functions to generate HTML, CSS, and JavaScript
- Supports webhook integration with customizable URLs
- Generates responsive, accessible form markup
- No runtime dependencies in generated code

## 🎨 Customization

The project uses Tailwind CSS v4 with custom design tokens and shadcn/ui components. All components follow consistent patterns with:

- `data-slot` attributes for styling
- `class-variance-authority` (cva) for variant-based styling
- Proper TypeScript typing with component prop interfaces
- `@/` path alias mapping to the `src/` directory

## 🐳 Docker Support

The project includes a multi-stage Dockerfile optimized for Next.js standalone builds:

```bash
# Build the Docker image
docker build -t form-create .

# Run the container
docker run -p 3000:3000 form-create
```

## 🤝 Contributing

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add some amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📄 License

This project is open source and available under the [MIT License](LICENSE).

## 🙏 Acknowledgments

- [Next.js](https://nextjs.org/) for the amazing React framework
- [shadcn/ui](https://ui.shadcn.com/) for the beautiful UI components
- [Tailwind CSS](https://tailwindcss.com/) for the utility-first styling
- [@dnd-kit](https://dndkit.com/) for the drag and drop functionality
- [Radix UI](https://www.radix-ui.com/) for the accessible primitives

---

Made with ❤️ using Next.js 15 and modern web technologies.
