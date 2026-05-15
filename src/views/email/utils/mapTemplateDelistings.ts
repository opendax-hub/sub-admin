import dayjs from 'dayjs';
import { DelistingContent } from '../../annoucement/pages/Article/types';

export const mapTemplateDelistings = (
  header: string,
  template: string,
  values: DelistingContent,
) => {
  const headerTemplate = header.replace('{{tokenNameSymbol}}', values.tokenNameSymbol || '');
  
  const delistedPairsList = values.delistedPairs
    ? values.delistedPairs.split(',').map(pair => `<li>${pair.trim()}</li>`).join('')
    : '';

  return {
    header: headerTemplate,
    body: template
      .replace('{{delistedPairs}}', delistedPairsList)
      .replace('{{tokenNameSymbol}}', values.tokenNameSymbol || '')
      .replace('{{delistingDate}}', values.delistingDate ? dayjs(values.delistingDate).format('YYYY-MM-DD HH:mm') : '')
      .replace('{{announcementDate}}', values.announcementDate ? dayjs(values.announcementDate).format('YYYY-MM-DD HH:mm') : '')
  };
};
