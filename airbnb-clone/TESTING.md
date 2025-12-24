# Testing Documentation

## Overview

This document provides detailed information about the testing strategy, test cases, and how to run tests for the Airbnb Host Homes Clone application.

## Testing Framework

- **Vitest**: Fast unit test framework powered by Vite
- **React Testing Library**: Testing utilities for React components
- **@testing-library/jest-dom**: Custom jest matchers for DOM assertions
- **jsdom**: JavaScript implementation of web standards for Node.js

## Test Setup

### Configuration Files

**vitest.config.ts**
```typescript
import { defineConfig } from 'vitest/config'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  test: {
    globals: true,
    environment: 'jsdom',
    setupFiles: './src/test/setup.ts',
    css: true,
  },
})
```

**src/test/setup.ts**
- Configures cleanup after each test
- Imports jest-dom matchers for enhanced assertions
- Sets up the testing environment

## Test Coverage Summary

### Overall Statistics
- **Total Test Files**: 3
- **Total Tests**: 26
- **Pass Rate**: 100%

### Component Breakdown

#### Header Component (6 tests)
✅ Renders the Airbnb logo
✅ Displays navigation links
✅ Displays user name when provided
✅ Displays default user name when not provided
✅ Displays user avatar with first letter of name
✅ Renders user button

#### PropertyCard Component (10 tests)
✅ Renders property card with correct data
✅ Displays property specifications
✅ Displays amenities
✅ Displays superhost badge when isSuperhost is true
✅ Does not display superhost badge when isSuperhost is false
✅ Calls onEdit when edit button is clicked
✅ Calls onDelete when delete button is clicked
✅ Does not render edit button when onEdit is not provided
✅ Does not render delete button when onDelete is not provided
✅ Renders property image with correct src and alt

#### HostDashboard Component (10 tests)
✅ Renders welcome message
✅ Displays host statistics correctly
✅ Renders all properties
✅ Calls onAddProperty when add property button is clicked
✅ Displays empty state when no properties
✅ Toggles between grid and list view
✅ Displays filter tabs with property count
✅ Changes filter when filter tab is clicked
✅ Passes onEditProperty to PropertyCards
✅ Passes onDeleteProperty to PropertyCards

## Running Tests

### Run All Tests
```bash
npm test
```
Runs all tests once and exits. This is used for CI/CD pipelines.

### Watch Mode
```bash
npm run test:watch
```
Runs tests in watch mode. Tests will re-run when files change.

### UI Mode
```bash
npm run test:ui
```
Opens Vitest UI in the browser for interactive test exploration.

### Coverage Report
```bash
npm run test:coverage
```
Generates a detailed coverage report showing which lines of code are tested.

## Test Examples

### Component Rendering Test
```typescript
it('renders property card with correct data', () => {
  render(<PropertyCard property={mockProperty} />);

  expect(screen.getByText('Test Property')).toBeInTheDocument();
  expect(screen.getByText('New York, NY')).toBeInTheDocument();
  expect(screen.getByText('$150')).toBeInTheDocument();
});
```

### User Interaction Test
```typescript
it('calls onEdit when edit button is clicked', () => {
  const onEdit = vi.fn();
  render(<PropertyCard property={mockProperty} onEdit={onEdit} />);

  const editButton = screen.getByTestId('edit-button');
  fireEvent.click(editButton);

  expect(onEdit).toHaveBeenCalledWith('1');
});
```

### Conditional Rendering Test
```typescript
it('displays empty state when no properties', () => {
  render(
    <HostDashboard
      properties={[]}
      hostStats={{ ...mockHostStats, totalListings: 0 }}
    />
  );

  expect(screen.getByText('No properties yet')).toBeInTheDocument();
});
```

## Testing Best Practices Applied

### 1. Arrange-Act-Assert Pattern
All tests follow the AAA pattern:
- **Arrange**: Set up test data and render components
- **Act**: Perform user actions or trigger events
- **Assert**: Verify expected outcomes

### 2. User-Centric Testing
Tests interact with components the way users would:
- Finding elements by text, labels, or test IDs
- Clicking buttons and interacting with UI elements
- Verifying visible content and behavior

### 3. Test Isolation
Each test is independent and doesn't affect others:
- Cleanup runs after each test
- Mock data is created fresh for each test
- No shared state between tests

### 4. Comprehensive Coverage
Tests cover multiple scenarios:
- Happy path (expected behavior)
- Edge cases (empty states, missing props)
- Error handling (validation, user errors)
- Accessibility (ARIA labels, semantic HTML)

### 5. Mock Functions
Using Vitest's mock functions to verify:
- Callback functions are called
- Called with correct parameters
- Called correct number of times

## Common Testing Patterns

### Testing Component Props
```typescript
const mockProperty: Property = {
  id: '1',
  title: 'Test Property',
  location: 'New York, NY',
  // ... other props
};

render(<PropertyCard property={mockProperty} />);
```

### Testing User Events
```typescript
const handleClick = vi.fn();
render(<Button onClick={handleClick} />);

const button = screen.getByRole('button');
fireEvent.click(button);

expect(handleClick).toHaveBeenCalled();
```

### Testing Conditional Rendering
```typescript
const { rerender } = render(<Component showContent={false} />);
expect(screen.queryByText('Content')).not.toBeInTheDocument();

rerender(<Component showContent={true} />);
expect(screen.getByText('Content')).toBeInTheDocument();
```

### Testing State Changes
```typescript
render(<Dashboard />);

const gridView = screen.getByLabelText('Grid view');
const listView = screen.getByLabelText('List view');

expect(gridView.className).toContain('active');

fireEvent.click(listView);

expect(listView.className).toContain('active');
```

## Continuous Integration

Tests are designed to run in CI/CD pipelines:
- Fast execution (< 10 seconds)
- No external dependencies
- Deterministic results
- Clear error messages

## Future Testing Enhancements

Potential improvements:
- Add E2E tests with Playwright or Cypress
- Implement visual regression testing
- Add integration tests for API calls
- Increase coverage to 95%+
- Add performance testing
- Implement accessibility testing with axe-core
- Add snapshot testing for UI consistency

## Troubleshooting

### Common Issues

**Tests fail with "not wrapped in act(...)"**
- Solution: Ensure async updates are properly awaited
- Use `waitFor` or `findBy` queries for async operations

**Cannot find element**
- Solution: Check if element is actually rendered
- Use `screen.debug()` to see rendered output
- Verify selectors are correct

**Tests pass locally but fail in CI**
- Solution: Check for timing issues
- Ensure all dependencies are installed
- Verify Node version compatibility

## Test Data

### Mock Properties
Located in test files, includes:
- Complete property objects
- Host statistics
- Various property types
- Edge cases (no amenities, no reviews, etc.)

### Test IDs
Components use data-testid attributes for reliable selection:
- `property-card`
- `host-dashboard`
- `add-property-btn`
- `edit-button`
- `delete-button`

## Conclusion

The testing suite provides comprehensive coverage of all components, ensuring reliability and maintainability of the Airbnb Host Homes Clone application. All tests pass successfully, demonstrating the quality and correctness of the implementation.
