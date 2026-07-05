export const ROUTES = {
  home: "/",
  application: (id: string | number) => `/a/${id}`,
} as const;
