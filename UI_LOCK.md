# UI LOCK STATUS: ACTIVE 🔒

This project is currently in **STRICT UI LOCK MODE**.

## CRITICAL RULES
1. **NO REDESIGN**: The futuristic cyberpunk aesthetic is final.
2. **NO CSS REGENERATION**: Handcrafted CSS in `src/styles/` must be preserved.
3. **NO TAILWIND**: Do not introduce Tailwind classes or configuration.
4. **NO LAYOUT CHANGES**: The `Sidebar` -> `Topbar` -> `Main` structure is locked.
5. **PROTECTED FILES**:
   - `src/styles/*.css`
   - `src/layouts/DashboardLayout.jsx`
   - `src/layouts/MainLayout.jsx`
   - `src/components/Sidebar.jsx`
   - `src/components/map/ShipMap.jsx`
   - `src/components/map/ChallengeModal.jsx`

## RECENT STABILIZATION FIXES
- Moved all global CSS to `src/styles/` for reliable Vite tracking.
- Implemented `MainLayout` in `AppRoutes.jsx` to prevent Sidebar/Topbar remounting on route changes.
- Fixed sound asset paths and moved files to `public/sounds/` for persistent access.
- Verified Google Fonts loading in `index.html`.

## HOW TO ADD FEATURES
- Add logic to existing components without changing their `className` or DOM hierarchy.
- Use existing utility classes from `dashboard.css` and `style.css` for new elements.
- Maintain the `framer-motion` and CSS keyframe animation patterns.

**DO NOT OVERWRITE OR RESET THE UI.**
