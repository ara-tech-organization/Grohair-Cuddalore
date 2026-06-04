const normalizeRoutePath = (path, fallback) => {
  if (typeof path !== "string") {
    return fallback;
  }

  const trimmedPath = path.trim();

  if (!trimmedPath) {
    return fallback;
  }

  return trimmedPath.startsWith("/") ? trimmedPath : `/${trimmedPath}`;
};

export const THANK_YOU_PATH = normalizeRoutePath(
  import.meta.env.VITE_THANK_YOU_PATH,
  "/thankyou",
);
