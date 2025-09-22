export const getDateFromUnix = (unix: number) => {
  const date = new Date(unix * 1000);
  return date.toLocaleDateString("nl-NL");
};
