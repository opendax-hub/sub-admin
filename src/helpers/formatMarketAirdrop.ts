export const formatMarketAirdrop = (value: string): string => {
    return value.replace(/\s+/g, ' ').trim().split(/\s*,\s*/).join(',');
};
