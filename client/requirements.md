## Packages
zustand | Local state management for settings and file state across the pure frontend app
framer-motion | Smooth page transitions and micro-interactions for a native app feel

## Notes
- This is a PURE FRONTEND application. No backend calls are made.
- Tailwind Config - extend fontFamily:
  fontFamily: {
    sans: ["var(--font-sans)"],
    display: ["var(--font-display)"],
  }
- Uses browser `URL.createObjectURL` to render PDFs locally without server uploads.
