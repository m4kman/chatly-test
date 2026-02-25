export const parseJSON = <T>(
  fallback: T,
  jsonString: string | null | undefined
): T => {
  try {
    return jsonString != null ? JSON.parse(jsonString) : fallback;
  } catch {
    return fallback;
  }
};
