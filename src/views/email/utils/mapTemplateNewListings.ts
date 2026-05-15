import { AnnouncementNewListingContent } from '@/hooks/announcement/types/article/content';
import dayjs from 'dayjs';

const fmt = (d?: string | number | Date | null) =>
  d ? dayjs(d).format('MMM D YYYY') : '';

export const mapTemplateNewListings = (
  header: string,
  template: string,
  values: AnnouncementNewListingContent
) => {
  const tokenNameSymbol = (values.tokenNameSymbol || '').trim();
  const tokenSymbol = tokenNameSymbol.includes(' ')
    ? (tokenNameSymbol.split(' ').pop() || '')
    : '';

  const tradingPairsList = values.tradingPairs
    ? values.tradingPairs.split(',').map(p => `<li>${p.trim()}</li>`).join('')
    : '';

  const replacements: Record<string, string> = {
    tokenNameSymbol,
    tokenSymbol,
    // tất cả đều MMM D, YYYY
    tradingStartDate: fmt(values.tradingStartDate),
    titleTradingDate: fmt(values.tradingStartDate),
    depositsOpenDate: fmt(values.depositsOpenDate),
    withdrawalsOpenDate: fmt(values.withdrawalsOpenDate),
    announcementDate: fmt(values.announcementDate),

    tradingPairs: tradingPairsList,
    moreInfoUrl: values.moreInfoUrl || '',
  };

  const apply = (tpl: string) =>
    tpl.replace(/{{(.*?)}}/g, (_m, key) => (replacements[key] ?? ''));

  return {
    header: apply(header),
    body: apply(template),
  };
};
