import styled from 'styled-components';

export enum AnnouncementSidebarKey {
  DEFAULT = 'default',
  NEW_LISTINGS = 'new-listings',
  EVENT_NEWS = 'event-news',
  MAINTENANCE_NEWS = 'maintenance-news',
  DELISTINGS = 'delistings',
}

export const languages = [
  { code: 'en', label: 'Add English' },
  { code: 'ko', label: 'Add Korean' },
  { code: 'zh', label: 'Add Chinese' },
  { code: 'ru', label: 'Add Russian' },
  { code: 'de', label: 'Add German' },
  { code: 'tr', label: 'Add Turkish' },
];

export type LanguageCode = (typeof languages)[number]['code'];

export const AnnoucementCreateStyles = styled.div`
  .prev__announcement__list {
    display: flex;
    align-items: center;
    margin-bottom: 2rem;
    span {
      margin-left: 1.2rem;
      font-weight: bold;
    }
  }
  .rdw-editor-main {
    overflow: auto;
    box-sizing: border-box;
    border: 1px solid #9999;
    background-color: #fff;
    border-radius: 2px;
    height: 400px;
  }
`;

export const AnnoucementDetailStyles = styled.div`
  .prev__announcement__list {
    display: flex;
    align-items: center;
    margin-bottom: 2rem;
    span {
      margin-left: 1.2rem;
      font-weight: bold;
    }
  }
  .rdw-editor-main {
    overflow: auto;
    box-sizing: border-box;
    border: 3px solid #9999;
    border-radius: 2px;
    height: 400px;
    background-color: #fff;
  }
`;

export const layout = {
  labelCol: {
    span: 4,
  },
  wrapperCol: {
    span: 16,
  },
};
export const templateAnnouncement = {
  [AnnouncementSidebarKey.NEW_LISTINGS]: [
    {
      language: 'en',
      headline: 'New Listing: {{tokenNameSymbol}} on {{titleTradingDate}}',
      description: '',
      body: `<p style="font-size:16px;">Dear BitGoGet users,</p>
<hr>
<p style="font-size:16px;"><strong>{{tokenNameSymbol}}</strong> will be listed on BitGoGet at {{tradingStartDate}}. The details are as follows:</p>
<ul>
  {{tradingPairs}}
</ul>
<hr>
<p style="font-size:16px;"><strong>Start Deposit:</strong> {{depositsOpenDate}}</p>
<p style="font-size:16px;"><strong>Start Withdrawal:</strong> {{withdrawalsOpenDate}}</p>
<p style="font-size:16px;"><strong>Start Trading:</strong> {{tradingStartDate}}</p>
<hr>
<p style="font-size:16px;">Project Information: <a href="{{moreInfoUrl}}" target="_blank">{{moreInfoUrl}}</a></p>
<hr>
<p style="font-size:16px;"><strong>Spot Trading</strong><br>
Trade crypto with our comprehensive set of powerful tools to maximize your profits.</p>
<p style="font-size:16px;"><strong>BitGoGet Earn</strong><br>
Invest and earn steady income with the help of a professional asset manager.</p>
<hr>
<p style="font-size:16px;"><strong>Disclaimer:</strong><br>
Digital asset trading carries high risks, with price volatility that may lead to loss of principal. Users are solely responsible for investment decisions; BitGoGet is not liable for losses. Understand product risks and invest only in familiar areas; consider seeking advice from a professional financial advisor. BitGoGet’s content is not financial advice, and we reserve the right to modify this disclaimer at any time.</p>
<hr>
<p style="font-size:16px;">{{announcementDate}}</p>
<p style="font-size:16px;"><strong>The BitGoGet Team</strong></p>`,
    },
    {
      language: 'ko',
      headline: '신규 상장: {{tokenNameSymbol}} {{titleTradingDate}}에',
      description: '',
      body: `<p style="font-size:16px;">친애하는 BitGoGet 사용자 여러분,</p>
<hr>
<p style="font-size:16px;"><strong>{{tokenNameSymbol}}</strong>이(가) {{tradingStartDate}}에 BitGoGet에 상장됩니다. 자세한 내용은 다음과 같습니다:</p>
<ul>
  {{tradingPairs}}
</ul>
<hr>
<p style="font-size:16px;"><strong>입금 시작:</strong> {{depositsOpenDate}}</p>
<p style="font-size:16px;"><strong>출금 시작:</strong> {{withdrawalsOpenDate}}</p>
<p style="font-size:16px;"><strong>거래 시작:</strong> {{tradingStartDate}}</p>
<hr>
<p style="font-size:16px;">프로젝트 정보: <a href="{{moreInfoUrl}}" target="_blank">{{moreInfoUrl}}</a></p>
<hr>
<p style="font-size:16px;"><strong>스팟 거래</strong><br>
최대 수익을 위해 강력한 도구 세트를 사용하여 암호화폐를 거래하세요.</p>
<p style="font-size:16px;"><strong>BitGoGet 이자 서비스</strong><br>
전문 자산 관리자의 도움으로 투자하고 안정적인 수익을 얻으세요.</p>
<hr>
<p style="font-size:16px;"><strong>면책 조항:</strong><br>
디지털 자산 거래는 원금 손실로 이어질 수 있는 가격 변동성을 포함한 높은 위험을 수반합니다. 사용자는 투자 결정에 전적으로 책임이 있으며, BitGoGet은 손실에 대해 책임지지 않습니다. 상품 위험을 이해하고 잘 아는 분야에만 투자하세요. 필요 시 전문 금융 자문가의 조언을 구하는 것을 고려하세요. BitGoGet의 콘텐츠는 금융 조언이 아니며, 본 면책 조항은 언제든지 수정될 수 있습니다.</p>
<hr>
<p style="font-size:16px;">{{announcementDate}}</p>
<p style="font-size:16px;"><strong>BitGoGet 팀</strong></p>`,
    },
    {
      language: 'zh',
      headline: '新上线：{{tokenNameSymbol}} 于 {{titleTradingDate}}',
      description: '',
      body: `<p style="font-size:16px;">亲爱的 BitGoGet 用户：</p>
<hr>
<p style="font-size:16px;"><strong>{{tokenNameSymbol}}</strong> 将于 {{tradingStartDate}} 在 BitGoGet 上线。详情如下：</p>
<ul>
  {{tradingPairs}}
</ul>
<hr>
<p style="font-size:16px;"><strong>开启充值：</strong> {{depositsOpenDate}}</p>
<p style="font-size:16px;"><strong>开启提现：</strong> {{withdrawalsOpenDate}}</p>
<p style="font-size:16px;"><strong>开启交易：</strong> {{tradingStartDate}}</p>
<hr>
<p style="font-size:16px;">项目信息：<a href="{{moreInfoUrl}}" target="_blank">{{moreInfoUrl}}</a></p>
<hr>
<p style="font-size:16px;"><strong>现货交易</strong><br>
使用我们全面而强大的工具交易加密货币，以最大化您的收益。</p>
<p style="font-size:16px;"><strong>BitGoGet 理财</strong><br>
在专业资产管理人的帮助下投资并获得稳定收益。</p>
<hr>
<p style="font-size:16px;"><strong>免责声明：</strong><br>
数字资产交易具有高风险，价格波动可能导致本金损失。用户需对投资决策自行负责；BitGoGet 对损失不承担责任。请了解产品风险，并仅在熟悉的领域进行投资；建议考虑寻求专业金融顾问的意见。BitGoGet 的内容不构成财务建议，我们保留随时修改本免责声明的权利。</p>
<hr>
<p style="font-size:16px;">{{announcementDate}}</p>
<p style="font-size:16px;"><strong>BitGoGet 团队</strong></p>`,
    },
    {
      language: 'ru',
      headline: 'Новый листинг: {{tokenNameSymbol}} в {{titleTradingDate}}',
      description: '',
      body: `<p style="font-size:16px;">Уважаемые пользователи BitGoGet,</p>
<hr>
<p style="font-size:16px;"><strong>{{tokenNameSymbol}}</strong> будет добавлен на BitGoGet {{tradingStartDate}}. Подробности ниже:</p>
<ul>
  {{tradingPairs}}
</ul>
<hr>
<p style="font-size:16px;"><strong>Начало депозита:</strong> {{depositsOpenDate}}</p>
<p style="font-size:16px;"><strong>Начало вывода средств:</strong> {{withdrawalsOpenDate}}</p>
<p style="font-size:16px;"><strong>Начало торговли:</strong> {{tradingStartDate}}</p>
<hr>
<p style="font-size:16px;">Информация о проекте: <a href="{{moreInfoUrl}}" target="_blank">{{moreInfoUrl}}</a></p>
<hr>
<p style="font-size:16px;"><strong>Спотовая торговля</strong><br>
Торгуйте криптовалютами с нашим полным набором мощных инструментов для максимизации вашей прибыли.</p>
<p style="font-size:16px;"><strong>BitGoGet Earn</strong><br>
Инвестируйте и получайте стабильный доход с помощью профессионального управляющего активами.</p>
<hr>
<p style="font-size:16px;"><strong>Отказ от ответственности:</strong><br>
Торговля цифровыми активами сопряжена с высокими рисками, колебания цен могут привести к потере капитала. Пользователи несут полную ответственность за свои инвестиционные решения; BitGoGet не несет ответственности за убытки. Понимайте риски продукта и инвестируйте только в знакомые области; рассмотрите возможность обращения за советом к профессиональному финансовому консультанту. Контент BitGoGet не является финансовой консультацией, и мы оставляем за собой право изменить этот отказ от ответственности в любое время.</p>
<hr>
<p style="font-size:16px;">{{announcementDate}}</p>
<p style="font-size:16px;"><strong>Команда BitGoGet</strong></p>`,
    },
    {
      language: 'de',
      headline: 'Neue Listung: {{tokenNameSymbol}} am {{titleTradingDate}}',
      description: '',
      body: `<p style="font-size:16px;">Liebe BitGoGet-Nutzer,</p>
<hr>
<p style="font-size:16px;"><strong>{{tokenNameSymbol}}</strong> wird am {{tradingStartDate}} auf BitGoGet gelistet. Die Details sind wie folgt:</p>
<ul>
  {{tradingPairs}}
</ul>
<hr>
<p style="font-size:16px;"><strong>Einzahlungsstart:</strong> {{depositsOpenDate}}</p>
<p style="font-size:16px;"><strong>Auszahlungsstart:</strong> {{withdrawalsOpenDate}}</p>
<p style="font-size:16px;"><strong>Handelsstart:</strong> {{tradingStartDate}}</p>
<hr>
<p style="font-size:16px;">Projektinformationen: <a href="{{moreInfoUrl}}" target="_blank">{{moreInfoUrl}}</a></p>
<hr>
<p style="font-size:16px;"><strong>Spot-Handel</strong><br>
Handeln Sie Kryptowährungen mit unserem umfassenden Satz leistungsstarker Tools, um Ihre Gewinne zu maximieren.</p>
<p style="font-size:16px;"><strong>BitGoGet Earn</strong><br>
Investieren Sie und erzielen Sie ein stabiles Einkommen mit Hilfe eines professionellen Vermögensverwalters.</p>
<hr>
<p style="font-size:16px;"><strong>Haftungsausschluss:</strong><br>
Der Handel mit digitalen Vermögenswerten birgt hohe Risiken, mit Preisschwankungen, die zum Verlust des Kapitals führen können. Nutzer sind allein für ihre Investitionsentscheidungen verantwortlich; BitGoGet haftet nicht für Verluste. Verstehen Sie die Produktrisiken und investieren Sie nur in vertraute Bereiche; erwägen Sie, einen professionellen Finanzberater zu konsultieren. Der Inhalt von BitGoGet stellt keine Finanzberatung dar, und wir behalten uns das Recht vor, diesen Haftungsausschluss jederzeit zu ändern.</p>
<hr>
<p style="font-size:16px;">{{announcementDate}}</p>
<p style="font-size:16px;"><strong>Das BitGoGet-Team</strong></p>`,
    },
    {
      language: 'tr',
      headline:
        'Yeni Listeleme: {{tokenNameSymbol}} {{titleTradingDate}} tarihinde',
      description: '',
      body: `<p style="font-size:16px;">Değerli BitGoGet kullanıcıları,</p>
<hr>
<p style="font-size:16px;"><strong>{{tokenNameSymbol}}</strong>, {{tradingStartDate}} tarihinde BitGoGet’te listelenecektir. Ayrıntılar aşağıdadır:</p>
<ul>
  {{tradingPairs}}
</ul>
<hr>
<p style="font-size:16px;"><strong>Yatırım Başlangıcı:</strong> {{depositsOpenDate}}</p>
<p style="font-size:16px;"><strong>Para Çekme Başlangıcı:</strong> {{withdrawalsOpenDate}}</p>
<p style="font-size:16px;"><strong>İşlem Başlangıcı:</strong> {{tradingStartDate}}</p>
<hr>
<p style="font-size:16px;">Proje Bilgileri: <a href="{{moreInfoUrl}}" target="_blank">{{moreInfoUrl}}</a></p>
<hr>
<p style="font-size:16px;"><strong>Spot İşlem</strong><br>
Kârınızı maksimize etmek için güçlü araç setimizle kripto para ticareti yapın.</p>
<p style="font-size:16px;"><strong>BitGoGet Kazanç</strong><br>
Profesyonel varlık yöneticisinin yardımıyla yatırım yapın ve düzenli gelir elde edin.</p>
<hr>
<p style="font-size:16px;"><strong>Feragatname:</strong><br>
Dijital varlık ticareti, anapara kaybına yol açabilecek fiyat dalgalanmaları gibi yüksek riskler taşır. Kullanıcılar yatırım kararlarından yalnızca kendileri sorumludur; BitGoGet kayıplardan sorumlu tutulamaz. Ürün risklerini anlayın ve yalnızca aşina olduğunuz alanlara yatırım yapın; gerekirse profesyonel bir finans danışmanına başvurun. BitGoGet’in içeriği finansal tavsiye değildir ve bu feragatnameyi istediğimiz zaman değiştirme hakkını saklı tutarız.</p>
<hr>
<p style="font-size:16px;">{{announcementDate}}</p>
<p style="font-size:16px;"><strong>BitGoGet Ekibi</strong></p>`,
    },
  ],
  [AnnouncementSidebarKey.EVENT_NEWS]: [],

  [AnnouncementSidebarKey.MAINTENANCE_NEWS]: [
    {
      language: 'en',
      headline: 'Important Scheduled Maintenance for {{eventname}}',
      description: '',
      body: "<p>Heads up, community! Our platform will be undergoing <strong>scheduled maintenance on {{maintenanceStartDate}}</strong>, from <strong>{{maintenanceStartTime}} UTC to {{maintenanceEndTime}} UTC</strong>.</p><p>During this essential upgrade, <strong>all trading services—including deposits and withdrawals—will be temporarily unavailable.</strong></p><p>We understand this might cause some inconvenience, and we sincerely apologize for the interruption. This maintenance is crucial for enhancing our platform's performance, security, and overall user experience.</p><p>We appreciate your patience and understanding. Please keep an eye on our official channels for real-time updates!</p><p><strong>The Team</strong></p><p>{{announcementDate}}</p>",
    },
    {
      language: 'ko',
      headline: '중요한 예정된 유지보수: {{eventname}}',
      description: '',
      body: '<p>커뮤니티 여러분, 주목해주세요! 저희 플랫폼은 <strong>{{maintenanceStartDate}}</strong>에 <strong>UTC {{maintenanceStartTime}}부터 UTC {{maintenanceEndTime}}까지</strong> <strong>예정된 유지보수</strong>를 진행할 예정입니다.</p><p>이 필수적인 업그레이드 기간 동안, <strong>입출금을 포함한 모든 거래 서비스는 일시적으로 이용할 수 없습니다.</strong></p><p>불편을 끼쳐드려 죄송하며, 서비스 개선을 위한 노력에 이해해 주셔서 감사합니다.</p><p>실시간 업데이트를 위해 공식 채널을 계속 주시해 주세요!</p><p><strong>팀</strong></p><p>{{announcementDate}}</p>',
    },
    {
      language: 'zh',
      headline: '重要计划维护通知：{{eventname}}',
      description: '',
      body: '<p>各位 社区成员请注意！我们的平台将于<strong>{{maintenanceStartDate}}</strong>，从 <strong>UTC {{maintenanceStartTime}} 到 UTC {{maintenanceEndTime}}</strong> 进行<strong>计划维护</strong>。</p><p>在此次必要的升级期间，<strong>包括充值和提现在内的所有交易服务将暂时不可用。</strong></p><p>我们理解这可能会带来不便，对此我们深表歉意。此次维护对于提升我们平台的性能、安全性和整体用户体验至关重要。</p><p>感谢您的耐心和理解。请持续关注我们的官方渠道以获取实时更新！</p><p><strong>团队</strong></p><p>{{announcementDate}}</p>',
    },
    {
      language: 'ru',
      headline: 'Важное плановое обслуживание: {{eventname}}',
      description: '',
      body: '<p>Внимание, сообщество Bitgoget! На нашей платформе будет проведено <strong>плановое обслуживание {{maintenanceStartDate}}</strong>, с <strong>{{maintenanceStartTime}} UTC до {{maintenanceEndTime}} UTC</strong>.</p><p>В течение этого важного обновления <strong>все торговые услуги, включая депозиты и выводы, будут временно недоступны.</strong></p><p>Мы понимаем, что это может вызвать некоторые неудобства, и искренне приносим извинения за прерывание. Это обслуживание крайне важно для повышения производительности, безопасности и общего удобства использования нашей платформы.</p><p>Мы ценим ваше терпение и понимание. Пожалуйста, следите за нашими официальными каналами для получения актуальных обновлений!</p><p><strong>Команда Bitgoget</strong></p><p>{{announcementDate}}</p>',
    },
    {
      language: 'de',
      headline: 'Wichtige geplante Wartung: {{eventname}}',
      description: '',
      body: '<p>Achtung, Bitgoget-Community! Unsere Plattform wird am <strong>{{maintenanceStartDate}}</strong> von <strong>{{maintenanceStartTime}} UTC bis {{maintenanceEndTime}} UTC</strong> einer <strong>geplanten Wartung</strong> unterzogen.</p><p>Während dieses wichtigen Upgrades werden <strong>alle Handelsdienste – einschließlich Ein- und Auszahlungen – vorübergehend nicht verfügbar sein.</strong></p><p>Wir verstehen, dass dies zu Unannehmlichkeiten führen kann, und entschuldigen uns aufrichtig für die Unterbrechung. Diese Wartung ist entscheidend für die Verbesserung der Leistung, Sicherheit und des gesamten Benutzererlebnisses unserer Plattform.</p><p>Wir danken Ihnen für Ihre Geduld und Ihr Verständnis. Bitte verfolgen Sie unsere offiziellen Kanäle für Echtzeit-Updates!</p><p><strong>Das Team</strong></p><p>{{announcementDate}}</p>',
    },
    {
      language: 'tr',
      headline: 'Önemli Planlı Bakım: {{eventname}}',
      description: '',
      body: '<p>topluluğunun dikkatine! Platformumuz <strong>{{maintenanceStartDate}}</strong> tarihinde, <strong>UTC {{maintenanceStartTime}} ile UTC {{maintenanceEndTime}}</strong> arasında <strong>planlı bir bakımdan</strong> geçecektir.</p><p>Bu önemli yükseltme sırasında, <strong>yatırma ve çekme işlemleri dahil tüm işlem hizmetleri geçici olarak kullanılamayacaktır.</strong></p><p>Bu durumun neden olabileceği rahatsızlıktan dolayı özür dileriz. Platformumuzun performansını, güvenliğini ve genel kullanıcı deneyimini artırmak için bu bakım büyük önem taşımaktadır.</p><p>Sabrınız ve anlayışınız için teşekkür ederiz. Gerçek zamanlı güncellemeler için lütfen resmi kanallarımızı takipte kalın!</p><p><strong>Ekibi</strong></p><p>{{announcementDate}}</p>',
    },
  ],

  [AnnouncementSidebarKey.DELISTINGS]: [
    {
      language: 'en',
      headline: 'Delisting Announcement: {{tokenNameSymbol}} Spot Pairs',
      description: '',
      body: '<p>Dear Users,</p><p>Please be informed that will be delisting the following spot trading pairs:</p><ul>{{delistedPairs}}</ul><p>The **delisting date** for these pairs is set for **{{delistingDate}} (UTC)**. All pending orders for these pairs will be canceled automatically at that time.</p><p>Kindly note that trading for <strong>{{tokenNameSymbol}}</strong> will continue to be available through other existing trading pairs on our platform.</p><p>We appreciate your attention to this notice and thank you for your continued support.</p><p><strong>The Team</strong></p><p>{{announcementDate}}</p>',
    },
    {
      language: 'ko',
      headline: '상장 폐지 공지: {{tokenNameSymbol}} 현물 거래 쌍',
      description: '',
      body: '<p>친애하는 사용자 여러분,</p><p>Bitgoget이 다음 현물 거래 쌍을 상장 폐지할 예정임을 알려드립니다:</p><ul>{{delistedPairs}}</ul><p>해당 거래 쌍의 **상장 폐지 날짜**는 **{{delistingDate}} (UTC)**로 예정되어 있습니다. 이 시점에 해당 거래 쌍에 대한 모든 보류 중인 주문은 자동으로 취소됩니다.</p><p><strong>{{tokenNameSymbol}}</strong> 거래는 저희 플랫폼의 다른 기존 거래 쌍을 통해 계속 이용할 수 있습니다.</p><p>본 공지에 관심을 가져주셔서 감사드리며, 지속적인 성원에 감사드립니다.</p><p><strong>팀</strong></p><p>{{announcementDate}}</p>',
    },
    {
      language: 'zh',
      headline: '下架公告：{{tokenNameSymbol}} 现货交易对',
      description: '',
      body: '<p>尊敬的 用户：</p><p>请注意，将下架以下现货交易对：</p><ul>{{delistedPairs}}</ul><p>这些交易对的**下架日期**定于**{{delistingDate}} (UTC)**。届时，所有这些交易对的待处理订单将自动取消。</p><p>请注意，<strong>{{tokenNameSymbol}}</strong> 仍可通过我们平台上的其他现有交易对进行交易。</p><p>感谢您对本公告的关注，并感谢您一直以来的支持。</p><p><strong>团队</strong></p><p>{{announcementDate}}</p>',
    },
    {
      language: 'ru',
      headline:
        'Уведомление о делистинге: Торговые пары {{tokenNameSymbol}} на спотовом рынке',
      description: '',
      body: '<p>Уважаемые пользователи Bitgoget,</p><p>Информируем вас о том, что проведет делистинг следующих спотовых торговых пар:</p><ul>{{delistedPairs}}</ul><p>**Дата делистинга** для этих пар установлена на **{{delistingDate}} (UTC)**. Все отложенные ордера по этим парам будут автоматически отменены в это время.</p><p>Обратите внимание, что торговля <strong>{{tokenNameSymbol}}</strong> по-прежнему будет доступна через другие существующие торговые пары на нашей платформе.</p><p>Мы ценим ваше внимание к этому уведомлению и благодарим за вашу постоянную поддержку.</p><p><strong>Команда Bitgoget</strong></p><p>{{announcementDate}}</p>',
    },
    {
      language: 'de',
      headline: 'Delisting-Ankündigung: {{tokenNameSymbol}} Spot-Handelspaare',
      description: '',
      body: '<p>Liebe Bitgoget-Benutzer,</p><p>Bitte beachten Sie, dass die folgenden Spot-Handelspaare von der Liste nehmen wird:</p><ul>{{delistedPairs}}</ul><p>Das **Delisting-Datum** für diese Paare ist auf den **{{delistingDate}} (UTC)** festgelegt. Alle ausstehenden Aufträge für diese Paare werden zu diesem Zeitpunkt automatisch storniert.</p><p>Bitte beachten Sie, dass der Handel mit <strong>{{tokenNameSymbol}}</strong> weiterhin über andere bestehende Handelspaare auf unserer Plattform verfügbar sein wird.</p><p>Wir danken Ihnen für Ihre Aufmerksamkeit und Ihre fortgesetzte Unterstützung.</p><p><strong>Das Team</strong></p><p>{{announcementDate}}</p>',
    },
    {
      language: 'tr',
      headline: 'Delist Duyurusu: {{tokenNameSymbol}} Spot İşlem Çiftleri',
      description: '',
      body: "<p>Değerli Kullanıcıları,</p><p>Bitgoget'in aşağıdaki spot işlem çiftlerini delist edeceğini bildirmek isteriz:</p><ul>{{delistedPairs}}</ul><p>Bu çiftler için **delist tarihi** **{{delistingDate}} (UTC)** olarak belirlenmiştir. Bu tarihte, bu çiftlere ait bekleyen tüm emirler otomatik olarak iptal edilecektir.</p><p>Lütfen <strong>{{tokenNameSymbol}}</strong> işlemine platformumuzdaki diğer mevcut işlem çiftleri aracılığıyla devam edilebileceğini unutmayın.</p><p>Bu duyuruya gösterdiğiniz ilgi ve devam eden desteğiniz için teşekkür ederiz.</p><p><strong>Ekibi</strong></p><p>{{announcementDate}}</p>",
    },
  ],

  [AnnouncementSidebarKey.DEFAULT]: [],
};
