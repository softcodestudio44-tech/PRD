export const APP_NAME = "PRDSpace";

export const ROUTES = {
  home: "/",
  dashboard: "/dashboard",
  login: "/auth/login",
  signup: "/auth/signup",
  newIdea: "/idea/new",
  idea: (id: string) => `/idea/${id}`,
  prd: (id: string) => `/prd/${id}`,
  prdEdit: (id: string) => `/prd/${id}/edit`,
  branch: (id: string) => `/branch/${id}`,
  diff: (id: string) => `/diff/${id}`,
  permissions: (id: string) => `/permissions/${id}`,
  profile: (username: string) => `/profile/${username}`,
} as const;

export const PERMISSIONS = {
  OWNER: "owner" as const,
  EDITOR: "editor" as const,
  VIEWER: "viewer" as const,
};