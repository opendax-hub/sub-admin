// constants/index.ts
import moment from 'moment';
import { gmailLayout } from '../utils/gmailBaseLayout';
import {
  buildSubjectNewListing,
  nl_de,
  nl_en,
  nl_ko,
  nl_ru,
  nl_tr,
  nl_zh,
} from './newlistingTemplate';
import { EmailTemplate, TemplateTranslation } from '@/hooks/email/model';

export type Lang = 'en' | 'ko' | 'zh' | 'ru' | 'de' | 'tr';
export const SUPPORTED_LANGS: Lang[] = ['en', 'ko', 'zh', 'ru', 'de', 'tr'];

export enum AnnouncementEmailKey {
  NEW_LISTINGS = 'announcement:new-listings',
  EVENT_NEWS = 'announcement:event-news', // TODO
  MAINTENANCE_NEWS = 'announcement:maintenance-news', // TODO
  DELISTINGS = 'announcement:delistings', // TODO
}

// Backend template keys (id gửi lên server)
export enum TemplateKey {
  ANNOUNCEMENT_NEW_LISTINGS = 'announcement:new-listings',
  // ANNOUNCEMENT_EVENT_NEWS = 'announcement:event-news',            // TODO
  // ANNOUNCEMENT_MAINTENANCE = 'announcement:maintenance-news',     // TODO
  // ANNOUNCEMENT_DELISTINGS = 'announcement:delistings',            // TODO
}

export interface AnnouncementEmailNewListing {
  tokenNameSymbol: string;
  tradingStartDate: string; // YYYY-MM-DD
  tradingPairsRaw: string; // "BCH/USDT, BCH/BTC, BCH/ETH"
  depositsOpenDate: string; // YYYY-MM-DD
  withdrawalsOpenDate: string; // YYYY-MM-DD
  moreInfoUrl: string;
  bannerUrl: string;
  announcementDate: string; // YYYY-MM-DD
}

export const initEmailNewListingContent = (): AnnouncementEmailNewListing => ({
  tokenNameSymbol: 'BTC',
  tradingStartDate: moment().format('YYYY-MM-DD'),
  tradingPairsRaw: 'btc/eth, btc/usdt',
  depositsOpenDate: moment().format('YYYY-MM-DD'),
  withdrawalsOpenDate: moment().format('YYYY-MM-DD'),
  moreInfoUrl: '',
  announcementDate: moment().format('YYYY-MM-DD'),
  bannerUrl: '',
});

export type ContentState = {
  [AnnouncementEmailKey.NEW_LISTINGS]: AnnouncementEmailNewListing;
  // [AnnouncementEmailKey.EVENT_NEWS]: AnnouncementEmailEvent;            // TODO
  // [AnnouncementEmailKey.MAINTENANCE_NEWS]: AnnouncementEmailMaintenance; // TODO
  // [AnnouncementEmailKey.DELISTINGS]: AnnouncementEmailDelistings;        // TODO
};
export type ContentOf<K extends AnnouncementEmailKey> = {};

export type NewListingRenderer = (v: AnnouncementEmailNewListing) => string;
const NEW_LISTING_RENDERERS: Record<Lang, NewListingRenderer> = {
  en: nl_en,
  ko: nl_ko,
  zh: nl_zh,
  ru: nl_ru,
  de: nl_de,
  tr: nl_tr,
};

export function renderNewListingsHtml(
  lang: Lang,
  v: AnnouncementEmailNewListing
): { subject: string; html: string } {
  const renderer = NEW_LISTING_RENDERERS[lang] ?? NEW_LISTING_RENDERERS.en;
  const body = renderer(v);
  return {
    subject: buildSubjectNewListing(lang, v),
    html: gmailLayout(body),
  };
}

export function buildEmailTemplate_NewListings(
  v: AnnouncementEmailNewListing,
  langs: Lang[] = SUPPORTED_LANGS,
  subjectOverride?: string
): EmailTemplate {
  const now = new Date().toISOString();

  const { tokenNameSymbol } = v;
  const translations: TemplateTranslation[] = langs.map((lang, i) => {
    const { html } = renderNewListingsHtml(lang, v);
    const subject = subjectOverride || buildSubjectNewListing(lang, v);
    return {
      lang,
      subject,
      contentHtml: html,
      createdAt: now,
      updatedAt: now,
    };
  });
  return {
    template: {
      title: `Announcement — New Listings ${tokenNameSymbol} (${moment().format(
        'YYYY-MM-DD HH:mm'
      )})`,
      isActive: 1,
      createdAt: now,
      updatedAt: now,
    },
    translations,
  };
}

export function initContentByCategory<K extends AnnouncementEmailKey>(
  key: K
): ContentOf<K> {
  switch (key) {
    case AnnouncementEmailKey.NEW_LISTINGS:
      return initEmailNewListingContent() as ContentOf<K>;
    // case AnnouncementEmailKey.EVENT_NEWS: return initEventNews() as ContentOf<K>; // TODO
    // case AnnouncementEmailKey.MAINTENANCE_NEWS: return initMaintenance() as ContentOf<K>; // TODO
    // case AnnouncementEmailKey.DELISTINGS: return initDelistings() as ContentOf<K>; // TODO
    default:
      throw new Error(`Category "${key}" not implemented`);
  }
}

export function renderHtmlByCategory<K extends AnnouncementEmailKey>(
  key: K,
  lang: Lang,
  data: ContentOf<K>
): { subject: string; html: string } {
  switch (key) {
    case AnnouncementEmailKey.NEW_LISTINGS:
      return renderNewListingsHtml(lang, data as AnnouncementEmailNewListing);
    // case AnnouncementEmailKey.EVENT_NEWS: return renderEventNewsHtml(lang, data as EventData, subjectOverride); // TODO
    // case AnnouncementEmailKey.MAINTENANCE_NEWS: return renderMaintenanceHtml(lang, data as MaintenanceData, subjectOverride); // TODO
    // case AnnouncementEmailKey.DELISTINGS: return renderDelistingsHtml(lang, data as DelistingsData, subjectOverride); // TODO
    default:
      throw new Error(`Category "${key}" not implemented`);
  }
}

export function buildEmailTemplateByCategory<K extends AnnouncementEmailKey>(
  key: K,
  data: ContentOf<K>,
  langs: Lang[] = SUPPORTED_LANGS
): EmailTemplate {
  switch (key) {
    case AnnouncementEmailKey.NEW_LISTINGS:
      return buildEmailTemplate_NewListings(
        data as unknown as AnnouncementEmailNewListing,
        langs
      );
    // case AnnouncementEmailKey.EVENT_NEWS: return buildEmailTemplate_EventNews(data as EventData, langs, subjectOverride); // TODO
    // case AnnouncementEmailKey.MAINTENANCE_NEWS: return buildEmailTemplate_Maintenance(data as MaintData, langs, subjectOverride); // TODO
    // case AnnouncementEmailKey.DELISTINGS: return buildEmailTemplate_Delistings(data as DelistData, langs, subjectOverride); // TODO
    default:
      throw new Error(`Category "${key}" not implemented`);
  }
}
