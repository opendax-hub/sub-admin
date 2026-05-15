import React from 'react';
import { Modal, notification, Card, Row, Col } from 'antd';
import { AnnouncementNewListingContent } from '@/hooks/announcement/types/article/content';
import { AnnouncementSidebarKey, templateAnnouncement } from '../constants';
import { mapTemplateNewListings } from '@/views/email/utils';
import { ArticlePreview } from './ArticlePreview';

interface ArticlePreviewModalProps {
  visible: boolean;
  onClose: () => void;
  contentState: AnnouncementNewListingContent;
  category: AnnouncementSidebarKey;
}

export const ArticlePreviewModal: React.FC<ArticlePreviewModalProps> = ({
  visible,
  onClose,
  contentState,
  category,
}) => {
  const getTemplateData = (category: AnnouncementSidebarKey, language: string) => {
    return templateAnnouncement[category]?.find((t) => t.language === language);
  };

  const mapTemplate = (category: AnnouncementSidebarKey, contentState: AnnouncementNewListingContent) => {
    const enTemplateData = getTemplateData(category, 'en');
    const koTemplateData = getTemplateData(category, 'ko');
    const zhTemplateData = getTemplateData(category, 'zh');

    if (!enTemplateData || !koTemplateData || !zhTemplateData) {
      notification.error({ message: 'Template data not found' });
      return [];
    }

    const enTemplate = mapTemplateNewListings(enTemplateData.headline, enTemplateData.body, contentState);
    const koTemplate = mapTemplateNewListings(koTemplateData.headline, koTemplateData.body, contentState);
    const zhTemplate = mapTemplateNewListings(zhTemplateData.headline, zhTemplateData.body, contentState);

    return [
      {
        body: enTemplate.body,
        description: '',
        headline: enTemplate.header,
        language: 'en',
      },
      {
        body: koTemplate.body,
        description: '',
        headline: koTemplate.header,
        language: 'ko',
      },
      {
        body: zhTemplate.body,
        description: '',
        headline: zhTemplate.header,
        language: 'zh',
      },
    ];
  };

  const translationsTemplate = mapTemplate(category, contentState);

  return (
    <Modal visible={visible} onCancel={onClose} footer={null} width={800}>
      <Row gutter={[16, 16]}>
        {translationsTemplate.map((article) => (
          <Col span={24} key={article.language}>
            <Card title={`Article in ${article.language.toUpperCase()}`} bordered={false}>
              <ArticlePreview article={article} />
            </Card>
          </Col>
        ))}
      </Row>
    </Modal>
  );
};
