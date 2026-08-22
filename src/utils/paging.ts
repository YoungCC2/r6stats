export const totalPages = (total: number, size: number) =>
  size > 0 ? Math.ceil(total / size) : 0;

export const mergeUnique = <T>(
  current: T[],
  incoming: T[],
  key: (item: T) => string | number,
) => {
  const seen = new Set(current.map(key));
  return [...current, ...incoming.filter((item) => !seen.has(key(item)))];
};

export const splitColumns = <T>(items: T[]) => ({
  left: items.filter((_, index) => index % 2 === 0),
  right: items.filter((_, index) => index % 2 === 1),
});
