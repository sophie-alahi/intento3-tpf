# Fetch!  
  
Fetch! (`sophie-salcedo-tpf`) is a dog breed catalogue application designed for exploring, searching, and managing dog breeds using external data from Dog API v2 alongside authenticated local mutations.  
  
## Tech Stack  
  
- **Library**: React `^19.3.1` (`react`, `react-dom`)  
- **Routing**: React Router `^7.18.8` (`react-router-dom`)  
- **Build Tool**: Vite `^8.4.3` (`vite`, `@vitejs/plugin-react`)  
- **Linting**: ESLint with React hooks and refresh plugins  
  
## Core Features  
  
- **Dog Breed Catalogue**: Fetches, displays, and filters paginated dog breed entries with random image assignment (`src/views/Breeds.jsx`).  
- **Authentication System**: Global session management via `AuthProvider` supporting persistent user state through `localStorage` (`appUser`) (`src/context/AuthContext.jsx`). Username: `admin`. Password: `1234`
- **Protected Actions**: Authentication-gated add, edit, and delete mutations for catalogue items.  
- **Client-Side Routing**: Seamless navigation across views using `BrowserRouter` and `Routes` (`src/router/RouterApp.jsx`).  
  
## Available Scripts  
  
- `npm run dev` — start the Vite development server  
- `npm run build` — build the app for production  
- `npm run lint` — run ESLint  
- `npm run preview` — preview the production build locally  

# React + Vite

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Oxc](https://oxc.rs)
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/)

## React Compiler

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the ESLint configuration

If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and [`typescript-eslint`](https://typescript-eslint.io) in your project.
