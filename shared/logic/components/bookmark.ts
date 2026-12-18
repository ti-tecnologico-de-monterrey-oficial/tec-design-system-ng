export const toggleBookmark = (value: boolean): boolean => !value;

export const stopPropagation = (event?: Pick<Event, 'stopPropagation'>): void => {
  event?.stopPropagation();
};
