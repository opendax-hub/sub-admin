export function calculatelistedFee(listing: { list: string[] }) {
  const { list } = listing;

  const excessListCount = Math.max(0, list.length - 2);
  return excessListCount * 99;
}
