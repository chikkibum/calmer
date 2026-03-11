# Todo App

A modern, minimal, and calm Todo application built with Next.js, React, and Tailwind CSS.

## How to run the project

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Start the development server:**
   ```bash
   npm run dev
   ```

3. **Open the app:**
   Open [http://localhost:3000](http://localhost:3000) with your browser to see the application.

## Brief description of the approach

## Tech Stack:
The application was created using `Next.js` with `App Router` and `Tailwind CSS`. 

## State Management:
There are no external libraries used to keep it minimal and simple, we use a simple `useLocalStorage` hook with `useEffect` and `useState` to synchronize the state.

## Component Architecture:
`TodoInput`, `TodoItem`, `TodoFooter`, and `TodoList` components are used to ensure no redundancy and less complexity. This makes the application easier to maintain and extend in the future.

## Design System:
Minimalism incorporating smooth transitions, rounded corners, and a typography scale.

## Theming:
The application has both light and dark mode, implemented using a custom `ThemeProvider`. This allows users to switch between light and dark mode seamlessly.


## Time spent

Approximately **1.5 to 2 hours**.
The time was mostly distributed across:
- project structure and foundation.
- core logic (add, toggle, delete, clear completed).
- UI/UX with modern design aesthetics, responsive layouts, and a dark/light mode toggle.
- Documentation.

## What I'd improve with more time

If given more time, I would focus on the following enhancements:

1. **Backend Integration:** Replace `localStorage` with a proper database.
2. **Authentication:** Add user authentication (e.g., NextAuth) 
3. **Advanced Features:** 
   - Drag-and-drop 
   - Categorization, tagging, and due dates for tasks.
4. **Accessibility (a11y):** check accessibility and improve it across the whole app.
