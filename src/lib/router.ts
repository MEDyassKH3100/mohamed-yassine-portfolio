/** Opt into React Router v7 behaviours early (silences the v6 future-flag warnings). */
export const routerFuture = {
  v7_startTransition: true,
  v7_relativeSplatPath: true,
} as const;
