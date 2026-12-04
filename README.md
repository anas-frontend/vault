# LinkVault

React app built with Vite and Tailwind CSS.

## Run locally

    npm install
    npm run dev

## Libraries

- react-router-dom: routing between the auth pages through a shared AuthLayout
- axios: requests to the backend API
- zustand: global state such as the user and the theme
- formik: form state management in the auth forms
- yup: form validation schemas
- tailwindcss: styling, with design tokens in src/styles/index.css
- react-icons: icons used in the interface
- @fontsource-variable/geist: main app font

## Pages

- /login
- /register
- /forgot-password
- /verify-otp
- /reset-password

## Structure

    src/
      assets/       static files
      components/   ui and common reusable components
      constants/    route paths
      hooks/        custom hooks
      layouts/      AuthLayout
      pages/auth/   auth pages
      routes/       router config
      services/     axios calls
      store/        zustand stores
      styles/       global css and design tokens
      utils/        helpers
