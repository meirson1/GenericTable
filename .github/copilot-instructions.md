# AI Coding Instructions for GenericTable

## Project Overview

**GenericTable** is a React + Vite component library project designed to build a reusable, configurable table component with dynamic column selection and editable cells. The project is currently in early development with component structure established but implementations pending.

**Key Architecture:**
- **Vite + React 19** with React Compiler enabled for performance optimization
- **Component-based structure** in `src/components/` - each component is independently responsible for specific table functionality
- **ESLint with React-specific rules** enforcing hooks and refresh patterns

## Critical Developer Workflows

### Development
- **Start dev server:** `npm run dev` - Vite HMR available at `http://localhost:5173/`
- **Build for production:** `npm run build` - outputs to `dist/`
- **Linting:** `npm run lint` - enforces ESLint rules across `.js` and `.jsx` files
- **Preview built output:** `npm run preview`

### React Compiler Awareness
The project uses **babel-plugin-react-compiler** which is enabled in `vite.config.js`. This automatically optimizes React components but can impact dev/build performance. When adding complex component logic, verify it works with the compiler (avoid excessive memoization that the compiler would optimize anyway).

## Project Structure & Component Patterns

### Core Components (in `src/components/`)

1. **GenericTable.jsx** - Main table wrapper component (currently empty)
   - Expected to manage overall table state and layout
   - Should coordinate with column selector and editable cells

2. **EditableCell.jsx** - Individual cell component (currently empty)
   - Expected to handle cell editing state and value changes
   - Pattern: controlled component with onChange callback

3. **ColumnSelector.jsx** - Column visibility/selection UI (currently empty)
   - Expected to manage which columns are displayed
   - Pattern: checkbox or toggle-based UI for column visibility

### Component Communication Pattern
Components should follow controlled component pattern:
- Parent (`GenericTable`) manages table data state
- Child components (`EditableCell`, `ColumnSelector`) receive props and call parent callbacks
- No direct sibling communication; all state flows through parent

### App.jsx
Currently serves as placeholder. Will integrate `<GenericTable />` when ready.

## Code Style & Conventions

### ESLint Configuration
- **No unused variables** allowed (rule: `'no-unused-vars': ['error', { varsIgnorePattern: '^[A-Z_]' }]`)
  - Capital-cased or underscore-prefixed variables exempt (for intentional unused props/args)
- **React Hooks compliance** enforced via `eslint-plugin-react-hooks`
- **React Refresh** rules enforced for proper hot module replacement

### File Organization
- JSX files only; no `.js` for components (already enforced)
- Keep components focused on single responsibility
- Import React at top of files (implicit with React 19, but good practice)

## Build & Deployment

- **Build output:** `dist/` directory (add to `.gitignore` if not already)
- **Entry point:** `index.html` with `src/main.jsx` bootstrapping
- **Public assets:** Place static files in `public/` directory

## Dependencies & Integration Points

- **React 19.2.0** - Latest version with experimental compiler support
- **Vite 7.2.4** - Fast build tool with native ESM support
- **@vitejs/plugin-react** - Babel integration for Fast Refresh
- No external UI libraries currently; plan components as plain React with CSS/styling as needed

## Common Pitfalls & Best Practices

1. **React Compiler impact**: If performance degrades, check if new code creates render bottlenecks the compiler can't optimize
2. **Prop drilling**: With multiple child levels, consider using React Context if column/cell state needs to pass through many levels
3. **Editable cell data flow**: Keep EditableCell controlled - always pass current value + onChange, don't maintain separate internal state without parent awareness
4. **ESLint violations**: Check `npm run lint` output - unused variables MUST have semantic value (use `_unused` naming convention if intentional)

## Getting Started for New Developers

1. Run `npm install` to set up dependencies
2. Run `npm run dev` to start the dev server
3. Implement components starting with `GenericTable.jsx` (root), then `EditableCell` and `ColumnSelector`
4. Run `npm run lint` before committing to ensure code style compliance
5. Reference existing Vite + React patterns in `src/main.jsx` and `vite.config.js` for setup examples
