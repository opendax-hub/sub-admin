/**
 * ================================================================
 * HOW TO ADD A NEW ANNOUNCEMENT TYPE (e.g., EVENT_NEWS)
 * ================================================================
 * 1) Extend enums:
 *    - Add a key to AnnouncementEmailKey (frontend) and TemplateKey (backend id).
 *
 * 2) Define data model + initializer:
 *    - Create an interface for the new type (e.g., AnnouncementEmailEventNews).
 *    - Write init...Content() that returns the default state for the form/UI.
 *
 * 3) Language renderers:
 *    - Create a separate file: src/views/email/constants/<event>Template.ts
 *      export renderers: ev_en, ev_ko, ev_zh, ev_ru, ev_de, ev_tr
 *      each renderer takes (data) => string (HTML body with inline CSS).
 *    - In constants/index.ts:
 *      + Define type EventRenderer = (v: AnnouncementEmailEventNews) => string.
 *      + Map EVENT_RENDERERS: Record<Lang, EventRenderer>.
 *      + buildSubjectEvent(v): string (simple subject builder).
 *      + renderEventHtml(lang, v, subjectOverride?): { subject, html }
 *        => build body via renderer + wrap with gmailLayout(body).
 *      + buildEmailTemplate_Event(v, langs = SUPPORTED_LANGS, subjectOverride?)
 *        => create an EmailTemplate with translations for each language.
 *
 * 4) Wire into shared switch-cases:
 *    - initContentByCategory: add case EVENT_NEWS -> return initEvent...Content().
 *    - renderHtmlByCategory: add case EVENT_NEWS -> call renderEventHtml().
 *    - buildEmailTemplateByCategory: add case EVENT_NEWS -> call buildEmailTemplate_Event().
 *
 * 5) UI Form:
 *    - Create a form component for the new type (e.g., EventEmailForm) to edit its fields.
 *    - In EmailPost.tsx: add the category option to the Select and render the correct form.
 *    - You can keep a type-safe setter per form (same approach as NEW_LISTINGS).
 *
 * 6) Languages:
 *    - SUPPORTED_LANGS currently includes 6: ['en','ko','zh','ru','de','tr'].
 *    - If you want to send fewer, pass a subset to buildEmailTemplate_*.
 *
 * 7) Email client notes:
 *    - Use inline CSS (already done in renderers).
 *    - Avoid complex CSS; gmailLayout constrains width to 600px.
 *    - Long URLs should break (link style already sets word-break).
 *
 * 8) Minimal example (short):
 *    // 8.1 interface + init
 *    export interface AnnouncementEmailEventNews {
 *      title: string;
 *      body: string;
 *      moreInfoUrl?: string;
 *      announcementDate: string;
 *    }
 *    export const initEmailEventNewsContent = (): AnnouncementEmailEventNews => ({
 *      title: '',
 *      body: '',
 *      moreInfoUrl: '',
 *      announcementDate: new Date().toISOString().slice(0,10),
 *    });
 *
 *    // 8.2 renderers (file eventTemplate.ts)
 *    export const ev_en: EventRenderer = (v) => `
 *      <p style="font-size:16px;line-height:1.6;color:#374151;margin:0 0 12px 0;">
 *        <strong>\${e(v.title)}</strong>
 *      </p>
 *      <p style="font-size:16px;line-height:1.6;color:#374151;margin:0;">\${e(v.body)}</p>
 *      \${v.moreInfoUrl ? `<p style="margin:16px 0 0 0;"><a href="\${e(v.moreInfoUrl)}" style="color:#1d4ed8;text-decoration:underline;">\${e(v.moreInfoUrl)}</a></p>` : ''}
 *      <p style="color:#6b7280;font-size:13px;margin:30px 0 0 0;font-weight:700;">\${e(v.announcementDate)}</p>
 *    `;
 *
 *    // 8.3 map + helpers (in index.ts)
 *    type EventRenderer = (v: AnnouncementEmailEventNews) => string;
 *    const EVENT_RENDERERS: Record<Lang, EventRenderer> = {
 *      en: ev_en, ko: ev_ko, zh: ev_zh, ru: ev_ru, de: ev_de, tr: ev_tr
 *    };
 *    const buildSubjectEvent = (v: AnnouncementEmailEventNews) => `Event: \${v.title}`;
 *    export function renderEventHtml(lang: Lang, v: AnnouncementEmailEventNews, subjectOverride?: string) {
 *      const body = (EVENT_RENDERERS[lang] || EVENT_RENDERERS.en)(v);
 *      return { subject: subjectOverride || buildSubjectEvent(v), html: gmailLayout(body) };
 *    }
 *    export function buildEmailTemplate_Event(
 *      v: AnnouncementEmailEventNews,
 *      langs: Lang[] = SUPPORTED_LANGS,
 *      subjectOverride?: string
 *    ): EmailTemplate {
 *      const now = new Date().toISOString();
 *      const subject = subjectOverride || buildSubjectEvent(v);
 *      const translations = langs.map(lang => ({
 *        lang,
 *        subject,
 *        contentHtml: renderEventHtml(lang, v, subject).html,
 *        createdAt: now,
 *        updatedAt: now,
 *      }));
 *      return {
 *        template: { title: `Announcement — Event \${v.title}`, isActive: 1, createdAt: now, updatedAt: now },
 *        translations,
 *      };
 *    }
 *
 *  Done. Follow the 8 steps to add a new email type—from data model → renderers → payload builder → UI wiring.
 *
 *  Type tip:
 *    If you use ContentOf<K>, make sure it resolves to the concrete content type:
 *      export type ContentOf<K extends AnnouncementEmailKey> = ContentState[K];
 */
