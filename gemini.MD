# gemini.MD – Project Overview

## 📖 Application Summary
The **Vorteex Marketplace** is a premium web application that lets visitors browse **primary boutiques**, view **stories**, and directly **message boutique owners**. It includes:
- Boutique grid with story preview and follow/compare actions.
- Global notification bell showing total unread messages.
- Per‑boutique **Message** button (icon + label) that opens a modal to send a message.
- Message persistence via `MessageContext` (localStorage) and unread‑count badges.
- Responsive design with glass‑morphism, gradients, and smooth micro‑animations.

## 🎯 Core Features Implemented
| Feature | Description |
|---|---|
| **Boutique Cards** | Grid layout, story button, follow, compare, share, visit links. |
| **Message System** | `MessageModal` component, `MessageContext` for state, unread count badge per boutique, global notification bell update. |
| **Story Viewer** | Animated story carousel with audio/video support. |
| **Filters & Categories** | Category filter bar, dynamic count of displayed boutiques. |
| **Responsive UI** | Mobile menu, dark mode support, glass‑morphism cards, hover effects. |
| **Local Persistence** | Messages stored in `localStorage` so they survive page reloads. |

## 🗂️ File Structure (relevant parts)
```
src/
├─ app/
│  └─ page.tsx            # Main marketplace page – renders boutique grid, header, sidebar, modal
├─ components/
│  ├─ layout/
│  │  ├─ VorteexHeader.tsx # Header with notification bell
│  │  └─ VorteexSidebar.tsx
│  └─ MessageModal.tsx    # Modal UI for sending a message
├─ context/
│  └─ MessageContext.tsx  # React context handling messages & unread counts
├─ lib/data/
│  ├─ companyStore.ts      # Boutique data fetching & actions (follow, etc.)
│  ├─ productsStore.ts     # Products associated with boutiques
│  └─ types.ts             # TypeScript interfaces (BoutiqueProfile, StoryItem, Message)
└─ styles/
   └─ globals.css          # Global vanilla CSS with design tokens
```
*Other utility files (e.g., `settings/integrations/page.tsx`) are part of the Next‑JS scaffold but not directly relevant to the core UI.*

## 🛠️ Technology Stack
- **Framework**: Next.js (React) – server‑side rendering + client navigation.
- **Language**: TypeScript with JSX (`.tsx`).
- **Styling**: Vanilla CSS (custom design system, gradients, glass‑morphism, micro‑animations).
- **Icons**: Lucide (`MessageSquare`, `Bell`, `Store`, etc.).
- **State Management**: React Context (`MessageContext`).
- **Persistence**: `localStorage` for messages.
- **Build/Run**: `npm run dev` (development) / `npm run build && npm start` (production).

## 🎨 Design Decisions & Aesthetics
- **Premium look**: Dark background with vibrant gradients, rounded cards, subtle shadows.
- **Micro‑animations**: Hover scaling, badge pop‑in, story button pulse.
- **Consistent UI tokens**: Colors are defined via HSL variables for easy theming.
- **Accessibility**: Icons have `title` attributes, buttons are focusable.
- **Scalable components**: `MessageModal` is reusable for any boutique ID.
- **Local persistence**: Chosen over a backend to keep the demo self‑contained.

## 📋 Instructions for Future Model (or developer)
1. **Running the project**
   ```bash
   cd "C:/Users/DELL/Desktop/site web/saas1"
   npm install   # only first time
   npm run dev   # starts at http://localhost:3000
   ```
2. **Adding a new feature**
   - Extend `MessageContext` if you need extra fields (e.g., timestamps). Update the provider and the `Message` type in `src/lib/data/types.ts`.
   - To add another action button on boutique cards, edit the JSX block inside `src/app/page.tsx` where the **Message** button lives (lines ~511‑520).
3. **Styling updates**
   - Modify `globals.css` or create component‑scoped CSS files. Keep the design language consistent (gradients, rounded corners).
4. **Testing**
   - Verify message flow: click **Message**, submit, check badge increment and global bell count.
   - Use the browser dev tools to ensure `localStorage` entry `messages` updates correctly.
5. **Deployment**
   - Run `npm run build` then `npm start` on a Node server or host on Vercel (Next.js friendly).

---
*This `gemini.MD` file serves as a quick reference for anyone (including future AI models) to understand the project's purpose, structure, and how to extend it.*
