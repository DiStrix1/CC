# Old Age Home Inventory - Starter Dashboard

This is a starter Next.js + Tailwind + Framer Motion dashboard for managing inventory in an old age home. It includes animated charts, smooth transitions, modals, and pages for inventory, alerts, analytics, and settings.

Core tech:
- Next.js
- Tailwind CSS
- Framer Motion
- Chart.js (react-chartjs-2)
- Firebase (placeholder wiring)

Quick start (Windows PowerShell):

```powershell
cd "c:/Users/aniru/OneDrive/Desktop/lokesh cc project/old-age-inventory"
npm install
npm run dev
```

Notes:
- The `lib/firebase.js` file contains a placeholder config that reads from `NEXT_PUBLIC_...` environment variables. Create a `.env.local` with your Firebase config.
- This scaffold focuses on UI, animations, and sample charts. Connect components to Firestore and Firebase Auth to persist data and implement real alerts.

Next steps I can take for you:
- Wire up Firestore collections and realtime listeners for inventory and alerts.
- Implement role-based routing and protected pages with Firebase Auth.
- Add server-side report exports (CSV/PDF) and scheduled notifications using Cloud Functions or Supabase Edge functions.
