export const formatDate = (date: Date): String => {
  return (
    new Date(date).toLocaleDateString('en-GB') +
    ' ' +
    new Date(date).toLocaleTimeString('en-GB')
  );
};
