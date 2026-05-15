import { AnnouncementEmailNewListing, Lang, NewListingRenderer } from '.';

const e = (v: unknown): string => {
  const s = v == null ? '' : String(v);
  return s
    .replace(/&/g, '&amp;').replace(/</g, '&lt;')
    .replace(/>/g, '&gt;').replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
};

export const pairsList = (csv: string): string => {
  const items = csv.split(',').map(s => s.trim()).filter(Boolean);
  const lis = items.map(p => `<li style="margin:4px 0;color:#374151;">${e(p)}</li>`).join('');
  return `<ul style="padding-left:20px;margin:12px 0 24px;">${lis}</ul>`;
};

export const banner = (url?: string): string =>
  url
    ? `<div style="margin-bottom:24px;">
         <img src="${e(url)}" alt="Banner"
              style="width:100%;max-width:600px;border-radius:8px;display:block;margin:0 auto;border:0;outline:none;text-decoration:none;"/>
       </div>`
    : '';

const SUBJECT_TPL_MIN: Record<Lang, string> = {
  en: 'BitGoGet New Listing: {{token}}',
  ko: 'BitGoGet 신규 상장: {{token}}',
  zh: 'BitGoGet 新币上线：{{token}}',
  ru: 'BitGoGet Листинг: {{token}}',
  de: 'BitGoGet Neue Listung: {{token}}',
  tr: 'BitGoGet Yeni Listeleme: {{token}}',
};

export const buildSubjectNewListing = (
  lang: Lang,
  v: AnnouncementEmailNewListing
): string => {
  const tpl = SUBJECT_TPL_MIN[lang] ?? SUBJECT_TPL_MIN.en;
  return tpl.replace('{{token}}', v.tokenNameSymbol);
};


//  content body
/* ================= EN ================= */
export const nl_en: NewListingRenderer = (v) => `
  ${banner(v.bannerUrl)}
  <p style="font-size:16px;line-height:1.625;color:#374151;margin:0 0 12px 0;">
    We are excited to announce the listing of
    <strong style="color:#111827;">${e(v.tokenNameSymbol)}</strong> on <strong style="color:#111827;">BitGoGet</strong>.
  </p>
  <p style="font-size:16px;line-height:1.625;color:#374151;margin:20px 0 0 0;">
    Starting from <strong style="color:#111827;">${e(v.tradingStartDate)}</strong>, users will be able to trade
    <strong style="color:#111827;">${e(v.tokenNameSymbol)}</strong> in the following trading pairs:
  </p>
  ${pairsList(v.tradingPairsRaw)}
  <p style="font-size:18px;font-weight:bold;color:#111827;margin:30px 0 12px 0;">Listing Schedule</p>
  <ul style="">
    <li style="color:#374151;"><strong>Deposits Open:</strong> ${e(v.depositsOpenDate)}</li>
    <li style="color:#374151;"><strong>Withdrawals Open:</strong> ${e(v.withdrawalsOpenDate)}</li>
    <li style="color:#374151;"><strong>Trading Starts:</strong> ${e(v.tradingStartDate)}</li>
  </ul>
  <p style="font-size:16px;color:#374151;margin:0 0 24px 0;">
    <strong>More Information:</strong>
    <a href="${e(v.moreInfoUrl)}" target="_blank" rel="noopener noreferrer"
       style="color:#1d4ed8;text-decoration:underline;font-weight:500;word-break:break-word;">
       ${e(v.moreInfoUrl)}
    </a>
  </p>
  <p style="font-size:16px;line-height:1.625;color:#374151;margin:40px 0 0 0;">
    Thank you for your support. We look forward to your participation in the new listing event.
  </p>
  <p style="font-size:16px;font-weight:bold;color:#111827;margin:20px 0 0 0;">The BitGoGet Team</p>
  <p style="color:#6b7280;font-size:13px;margin:30px 0 0 0;font-weight:700;">${e(v.announcementDate)}</p>
`;

/* ================= KO ================= */
export const nl_ko: NewListingRenderer = (v) => `
  ${banner(v.bannerUrl)}
  <p style="font-size:16px;line-height:1.625;color:#374151;margin:0 0 12px 0;">
    <strong style="color:#111827;">BitGoGet</strong>에 <strong style="color:#111827;">${e(v.tokenNameSymbol)}</strong> 상장을 발표합니다.
  </p>
  <p style="font-size:16px;line-height:1.625;color:#374151;margin:20px 0 0 0;">
    <strong style="color:#111827;">${e(v.tradingStartDate)}</strong>부터 다음 거래쌍으로 거래 가능합니다:
  </p>
  ${pairsList(v.tradingPairsRaw)}
  <p style="font-size:18px;font-weight:bold;color:#111827;margin:30px 0 12px 0;">상장 일정</p>
  <ul style="">
    <li style="color:#374151;"><strong>입금 오픈:</strong> ${e(v.depositsOpenDate)}</li>
    <li style="color:#374151;"><strong>출금 오픈:</strong> ${e(v.withdrawalsOpenDate)}</li>
    <li style="color:#374151;"><strong>거래 시작:</strong> ${e(v.tradingStartDate)}</li>
  </ul>
  <p style="font-size:16px;color:#374151;margin:0 0 24px 0;">
    <strong>자세히 보기:</strong>
    <a href="${e(v.moreInfoUrl)}" target="_blank" rel="noopener noreferrer"
       style="color:#1d4ed8;text-decoration:underline;font-weight:500;word-break:break-word;">
       ${e(v.moreInfoUrl)}
    </a>
  </p>
  <p style="font-size:16px;line-height:1.625;color:#374151;margin:40px 0 0 0;">항상 성원해 주셔서 감사합니다.</p>
  <p style="font-size:16px;font-weight:bold;color:#111827;margin:20px 0 0 0;">BitGoGet 팀</p>
  <p style="color:#6b7280;font-size:13px;margin:30px 0 0 0;font-weight:700;">${e(v.announcementDate)}</p>
`;

/* ================= ZH ================= */
export const nl_zh: NewListingRenderer = (v) => `
  ${banner(v.bannerUrl)}
  <p style="font-size:16px;line-height:1.625;color:#374151;margin:0 0 12px 0;">
    我们很高兴宣布在 <strong style="color:#111827;">BitGoGet</strong> 上线 <strong style="color:#111827;">${e(v.tokenNameSymbol)}</strong>。
  </p>
  <p style="font-size:16px;line-height:1.625;color:#374151;margin:20px 0 0 0;">
    自 <strong style="color:#111827;">${e(v.tradingStartDate)}</strong> 起，可通过以下交易对进行交易：
  </p>
  ${pairsList(v.tradingPairsRaw)}
  <p style="font-size:18px;font-weight:bold;color:#111827;margin:30px 0 12px 0;">上线时间表</p>
  <ul style="">
    <li style="color:#374151;"><strong>开启充值：</strong> ${e(v.depositsOpenDate)}</li>
    <li style="color:#374151;"><strong>开启提现：</strong> ${e(v.withdrawalsOpenDate)}</li>
    <li style="color:#374151;"><strong>开始交易：</strong> ${e(v.tradingStartDate)}</li>
  </ul>
  <p style="font-size:16px;color:#374151;margin:0 0 24px 0;">
    <strong>更多信息：</strong>
    <a href="${e(v.moreInfoUrl)}" target="_blank" rel="noopener noreferrer"
       style="color:#1d4ed8;text-decoration:underline;font-weight:500;word-break:break-word;">
       ${e(v.moreInfoUrl)}
    </a>
  </p>
  <p style="font-size:16px;line-height:1.625;color:#374151;margin:40px 0 0 0;">感谢您的支持！期待您的参与。</p>
  <p style="font-size:16px;font-weight:bold;color:#111827;margin:20px 0 0 0;">BitGoGet 团队</p>
  <p style="color:#6b7280;font-size:13px;margin:30px 0 0 0;font-weight:700;">${e(v.announcementDate)}</p>
`;

/* ================= RU ================= */
export const nl_ru: NewListingRenderer = (v) => `
  ${banner(v.bannerUrl)}
  <p style="font-size:16px;line-height:1.625;color:#374151;margin:0 0 12px 0;">
    Рады объявить о листинге <strong style="color:#111827;">${e(v.tokenNameSymbol)}</strong> на <strong style="color:#111827;">BitGoGet</strong>.
  </p>
  <p style="font-size:16px;line-height:1.625;color:#374151;margin:20px 0 0 0;">
    С <strong style="color:#111827;">${e(v.tradingStartDate)}</strong> доступны следующие торговые пары:
  </p>
  ${pairsList(v.tradingPairsRaw)}
  <p style="font-size:18px;font-weight:bold;color:#111827;margin:30px 0 12px 0;">График листинга</p>
  <ul style="">
    <li style="color:#374151;"><strong>Депозиты:</strong> ${e(v.depositsOpenDate)}</li>
    <li style="color:#374151;"><strong>Выводы:</strong> ${e(v.withdrawalsOpenDate)}</li>
    <li style="color:#374151;"><strong>Старт торгов:</strong> ${e(v.tradingStartDate)}</li>
  </ul>
  <p style="font-size:16px;color:#374151;margin:0 0 24px 0;">
    <strong>Подробнее:</strong>
    <a href="${e(v.moreInfoUrl)}" target="_blank" rel="noopener noreferrer"
       style="color:#1d4ed8;text-decoration:underline;font-weight:500;word-break:break-word;">
       ${e(v.moreInfoUrl)}
    </a>
  </p>
  <p style="font-size:16px;line-height:1.625;color:#374151;margin:40px 0 0 0;">Спасибо за поддержку!</p>
  <p style="font-size:16px;font-weight:bold;color:#111827;margin:20px 0 0 0;">Команда BitGoGet</p>
  <p style="color:#6b7280;font-size:13px;margin:30px 0 0 0;font-weight:700;">${e(v.announcementDate)}</p>
`;

/* ================= DE ================= */
export const nl_de: NewListingRenderer = (v) => `
  ${banner(v.bannerUrl)}
  <p style="font-size:16px;line-height:1.625;color:#374151;margin:0 0 12px 0;">
    Wir freuen uns, die Listung von <strong style="color:#111827;">${e(v.tokenNameSymbol)}</strong> auf <strong style="color:#111827;">BitGoGet</strong> bekanntzugeben.
  </p>
  <p style="font-size:16px;line-height:1.625;color:#374151;margin:20px 0 0 0;">
    Ab <strong style="color:#111827;">${e(v.tradingStartDate)}</strong> sind folgende Handelspaare verfügbar:
  </p>
  ${pairsList(v.tradingPairsRaw)}
  <p style="font-size:18px;font-weight:bold;color:#111827;margin:30px 0 12px 0;">Listing-Zeitplan</p>
  <ul style="">
    <li style="color:#374151;"><strong>Einzahlungen:</strong> ${e(v.depositsOpenDate)}</li>
    <li style="color:#374151;"><strong>Auszahlungen:</strong> ${e(v.withdrawalsOpenDate)}</li>
    <li style="color:#374151;"><strong>Handelsstart:</strong> ${e(v.tradingStartDate)}</li>
  </ul>
  <p style="font-size:16px;color:#374151;margin:0 0 24px 0;">
    <strong>Weitere Infos:</strong>
    <a href="${e(v.moreInfoUrl)}" target="_blank" rel="noopener noreferrer"
       style="color:#1d4ed8;text-decoration:underline;font-weight:500;word-break:break-word;">
       ${e(v.moreInfoUrl)}
    </a>
  </p>
  <p style="font-size:16px;line-height:1.625;color:#374151;margin:40px 0 0 0;">Vielen Dank für Ihre Unterstützung.</p>
  <p style="font-size:16px;font-weight:bold;color:#111827;margin:20px 0 0 0;">Das BitGoGet-Team</p>
  <p style="color:#6b7280;font-size:13px;margin:30px 0 0 0;font-weight:700;">${e(v.announcementDate)}</p>
`;

/* ================= TR ================= */
export const nl_tr: NewListingRenderer = (v) => `
  ${banner(v.bannerUrl)}
  <p style="font-size:16px;line-height:1.625;color:#374151;margin:0 0 12px 0;">
    <strong style="color:#111827;">BitGoGet</strong>'te <strong style="color:#111827;">${e(v.tokenNameSymbol)}</strong> listelemeyi duyurmaktan mutluluk duyuyoruz.
  </p>
  <p style="font-size:16px;line-height:1.625;color:#374151;margin:20px 0 0 0;">
    <strong style="color:#111827;">${e(v.tradingStartDate)}</strong> tarihinden itibaren aşağıdaki işlem çiftlerinde işlem yapılabilecektir:
  </p>
  ${pairsList(v.tradingPairsRaw)}
  <p style="font-size:18px;font-weight:bold;color:#111827;margin:30px 0 12px 0;">Listeleme Takvimi</p>
  <ul style="">
    <li style="color:#374151;"><strong>Para Yatırma Açılışı:</strong> ${e(v.depositsOpenDate)}</li>
    <li style="color:#374151;"><strong>Para Çekme Açılışı:</strong> ${e(v.withdrawalsOpenDate)}</li>
    <li style="color:#374151;"><strong>İşlem Başlangıcı:</strong> ${e(v.tradingStartDate)}</li>
  </ul>
  <p style="font-size:16px;color:#374151;margin:0 0 24px 0;">
    <strong>Daha Fazla Bilgi:</strong>
    <a href="${e(v.moreInfoUrl)}" target="_blank" rel="noopener noreferrer"
       style="color:#1d4ed8;text-decoration:underline;font-weight:500;word-break:break-word;">
       ${e(v.moreInfoUrl)}
    </a>
  </p>
  <p style="font-size:16px;line-height:1.625;color:#374151;margin:40px 0 0 0;">Desteğiniz için teşekkürler.</p>
  <p style="font-size:16px;font-weight:bold;color:#111827;margin:20px 0 0 0;">BitGoGet Ekibi</p>
  <p style="color:#6b7280;font-size:13px;margin:30px 0 0 0;font-weight:700;">${e(v.announcementDate)}</p>
`;
