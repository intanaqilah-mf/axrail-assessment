# Airbnb Host Homes Clone

A modern React + TypeScript application that clones the Airbnb host homes page functionality. This project was built as part of a technical assessment to demonstrate proficiency in React development, component architecture, and testing.

## 🚀 Features

- **Host Dashboard**: Complete dashboard for property hosts with statistics and property management
- **Property Cards**: Beautiful, responsive property cards with detailed information
- **Interactive UI**: Grid/List view toggles, filtering options, and smooth animations
- **Responsive Design**: Mobile-first design that works on all screen sizes
- **Type Safety**: Full TypeScript implementation for enhanced code quality
- **Comprehensive Testing**: Unit tests for all components with Vitest and React Testing Library
- **Modern Tooling**: Built with Vite for blazing-fast development and optimized builds

## 🛠️ Technology Stack

- **React 19.2** - UI library
- **TypeScript** - Type safety
- **Vite** - Build tool and dev server
- **Vitest** - Unit testing framework
- **React Testing Library** - Component testing utilities
- **CSS3** - Styling with modern features

## 📦 Project Structure

```
airbnb-clone/
├── src/
│   ├── components/          # React components
│   │   ├── Header.tsx
│   │   ├── Header.test.tsx
│   │   ├── HostDashboard.tsx
│   │   ├── HostDashboard.test.tsx
│   │   ├── PropertyCard.tsx
│   │   └── PropertyCard.test.tsx
│   ├── data/               # Mock data
│   │   └── mockData.ts
│   ├── styles/             # CSS modules
│   │   ├── Header.css
│   │   ├── HostDashboard.css
│   │   └── PropertyCard.css
│   ├── test/               # Test setup
│   │   └── setup.ts
│   ├── types/              # TypeScript type definitions
│   │   └── index.ts
│   ├── App.tsx             # Main application component
│   ├── App.css
│   ├── index.css
│   └── main.tsx
├── public/                 # Static assets
├── dist/                   # Production build output
├── package.json
├── tsconfig.json
├── vite.config.ts
├── vitest.config.ts
└── README.md
```

## 🏁 Getting Started

### Prerequisites

- Node.js (v18 or higher)
- npm (v9 or higher)

### Installation

1. Navigate to the project directory:
   ```bash
   cd airbnb-clone
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

### Running the Application

Start the development server:
```bash
npm run dev
```

The application will be available at `http://localhost:5173`

### Building for Production

Create an optimized production build:
```bash
npm run build
```

Preview the production build:
```bash
npm run preview
```

## 🧪 Testing

### Run All Tests
```bash
npm test
```

### Run Tests in Watch Mode
```bash
npm run test:watch
```

### Run Tests with UI
```bash
npm run test:ui
```

### Run Tests with Coverage
```bash
npm run test:coverage
```

## 📋 Test Coverage

The project includes comprehensive unit tests for all components:

- **Header Component**: 6 tests
- **PropertyCard Component**: 10 tests
- **HostDashboard Component**: 10 tests

**Total: 26 passing tests**

All tests verify:
- Component rendering
- User interactions (clicks, toggles)
- Conditional rendering
- Props handling
- Event callbacks
- Accessibility features

## 🎨 Component Overview

### Header
- Displays Airbnb logo and branding
- Navigation menu (Today, Inbox, Calendar, Insights, Menu)
- User profile button with avatar
- Sticky positioning for better UX

### HostDashboard
- Welcome section with call-to-action
- Statistics cards showing:
  - Total Listings
  - Total Reviews
  - Average Rating
  - Years Hosting
- Properties section with:
  - Filter tabs (All, Active, Inactive)
  - View toggles (Grid/List)
  - Property cards grid
- Empty state for new hosts

### PropertyCard
- Property image with superhost badge
- Property details (title, location, rating)
- Specifications (guests, bedrooms, bathrooms)
- Amenities display
- Price per night
- Edit and Delete actions

## 🎯 Key Features Demonstrated

1. **Component-Based Architecture**: Modular, reusable components
2. **State Management**: React hooks (useState) for local state
3. **TypeScript Integration**: Full type safety with interfaces and types
4. **Responsive Design**: Mobile-first approach with breakpoints
5. **Modern CSS**: Flexbox, Grid, CSS custom properties
6. **Testing Best Practices**: Comprehensive test coverage
7. **Performance**: Optimized with Vite bundler
8. **Code Quality**: ESLint configuration for consistent code

## 🔧 Configuration Files

- **vite.config.ts**: Vite configuration for build and dev server
- **vitest.config.ts**: Test configuration with jsdom environment
- **tsconfig.json**: TypeScript compiler options
- **eslint.config.js**: Linting rules

## 📱 Responsive Breakpoints

- **Mobile**: < 768px
- **Tablet**: 768px - 1024px
- **Desktop**: > 1024px

## 🎨 Design System

### Colors
- Primary: #FF385C (Airbnb red)
- Text Primary: #222222
- Text Secondary: #717171
- Border: #EBEBEB
- Background: #F7F7F7

### Typography
- Font Family: Circular, -apple-system, BlinkMacSystemFont, 'Segoe UI'
- Weights: 400 (regular), 500 (medium), 600 (semibold), 700 (bold)

## 🚀 Future Enhancements

Potential features that could be added:
- Property form for adding/editing listings
- Real API integration
- Authentication and user management
- Property image gallery with carousel
- Booking calendar integration
- Reviews and ratings system
- Map integration for property locations
- Analytics dashboard for hosts
- Multi-language support
- Dark mode toggle

## 📝 Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint
- `npm test` - Run all tests
- `npm run test:watch` - Run tests in watch mode
- `npm run test:ui` - Open Vitest UI
- `npm run test:coverage` - Generate coverage report

## 👨‍💻 Development Notes

This project was developed following these best practices:

1. **Type Safety**: All components use TypeScript with proper type definitions
2. **Testing**: Every component has corresponding test file
3. **Accessibility**: Semantic HTML and ARIA labels where appropriate
4. **Code Organization**: Clear separation of concerns
5. **Modern React**: Using functional components and hooks
6. **CSS Best Practices**: BEM-like naming, no CSS-in-JS for simplicity
7. **Performance**: Lazy loading ready, optimized bundle size

## 📄 License

This is a technical assessment project created for demonstration purposes.

## 🙏 Acknowledgments

- Airbnb for design inspiration
- React team for excellent documentation
- Vite team for the blazing-fast build tool
- Testing Library team for testing utilities

---

Built with ❤️ using React, TypeScript, and Vite
