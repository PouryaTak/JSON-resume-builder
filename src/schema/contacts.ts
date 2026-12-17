export const contactFields = ['phone', 'email', 'location', 'links', 'languages'] as const;

export type ContactField = typeof contactFields[number];

export function resolveContactOrder(order: readonly ContactField[] = []) {
  return [...new Set([...order, ...contactFields])];
}
