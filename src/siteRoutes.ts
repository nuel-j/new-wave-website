export const pagePaths = {
  Home: "/",
  Shop: "/shop",
  Events: "/events",
  "Sound/Music": "/sound",
  Artists: "/artists",
  About: "/about",
  "New Wave": "/new-wave",
} as const;

export type Page = keyof typeof pagePaths;
export const pages = Object.keys(pagePaths) as Page[];

const pageByPath: Record<string, Page> = Object.fromEntries(
  Object.entries(pagePaths).map(([page, path]) => [path, page]),
) as Record<string, Page>;

export function pageFromPath(pathname: string): Page {
  const normalized = pathname.replace(/\/+$/, "") || "/";
  if (pageByPath[normalized]) return pageByPath[normalized];
  if (normalized === "/music") return "Sound/Music";
  return "Home";
}
