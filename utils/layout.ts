/*
  Small utility for responsive grid and flex helpers to be used by layout components.
*/

export const responsiveGrid = ({ cols = 12 }: { cols?: number } = {}) => ({
  display: 'grid',
  gridTemplateColumns: `repeat(${cols}, minmax(0, 1fr))`,
  gap: '24px'
});

export const flexCenter = { display: 'flex', alignItems: 'center', justifyContent: 'center' };
