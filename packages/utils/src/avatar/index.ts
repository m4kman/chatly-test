/**
 * Computes the initials of a given name.
 *
 * @param name - The full name to compute the initials from.
 * @returns {string} - The  initials of the name.
 */
export const computeInitials = (name: string): string => {
  if (!name) return '';

  const [firstName, lastName] = name.trim().split(' ');
  const firstInitial = firstName?.[0] || '';
  const lastInitial = lastName?.[0] || '';
  return `${firstInitial}${lastInitial}`;
};
