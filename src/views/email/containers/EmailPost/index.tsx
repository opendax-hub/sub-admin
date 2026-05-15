import React, { useState } from 'react';
import { Button, Form, Select, Modal, notification } from 'antd';
import { MailOutlined } from '@ant-design/icons';

import { useCreateTemplate } from '@/hooks/email/list/useCreateTemplate';

import {
  // đa loại
  AnnouncementEmailKey,
  ContentState,
  // i18n
  Lang,
  SUPPORTED_LANGS,
  // helpers chung theo category
  initContentByCategory,
  renderHtmlByCategory,
  buildEmailTemplateByCategory,
  // model cho NEW_LISTINGS (để type-safe cho form)
  AnnouncementEmailNewListing,
} from '../../constants';

import NewListingEmailForm from './templates/NewListingEmailForm';

const { Option } = Select;

interface InitEmailPostState {
  contentState: Partial<ContentState>;
  category: AnnouncementEmailKey;
}

const initEmailPostState: InitEmailPostState = {
  contentState: {
    [AnnouncementEmailKey.NEW_LISTINGS]: initContentByCategory(AnnouncementEmailKey.NEW_LISTINGS) as AnnouncementEmailNewListing,
  },
  category: AnnouncementEmailKey.NEW_LISTINGS,
};

export default function EmailPost() {
  const emailMutation = useCreateTemplate();

  const [state, setState] = useState<InitEmailPostState>(initEmailPostState);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [lang, setLang] = useState<Lang>('en'); // preview lang

  // content hiện tại của category
  const currentContent = state.contentState[state.category as keyof ContentState];

  // setter chỉ áp dụng cho NEW_LISTINGS (form đang triển khai)
  const setChangeKey = <K extends keyof AnnouncementEmailNewListing>(
    key: K,
    value: AnnouncementEmailNewListing[K]
  ) => {
    if (state.category !== AnnouncementEmailKey.NEW_LISTINGS) return;
    setState(prev => ({
      ...prev,
      contentState: {
        ...prev.contentState,
        [AnnouncementEmailKey.NEW_LISTINGS]: {
          ...(prev.contentState[AnnouncementEmailKey.NEW_LISTINGS] as AnnouncementEmailNewListing),
          [key]: value,
        },
      },
    }));
  };

  const generateUiTitle = (): string => {
    if (state.category === AnnouncementEmailKey.NEW_LISTINGS) {
      const c = currentContent as AnnouncementEmailNewListing;
      return `New Token Listing: ${c?.tokenNameSymbol || 'New Token'}`;
    }
    return 'Announcement';
  };

  const renderPreviewHtml = () => {
    const { html } = renderHtmlByCategory(state.category, lang, currentContent as any);
    return html;
  };

  const confirmSendEmail = () => {
    try {
      const payload = buildEmailTemplateByCategory(
        state.category,
        currentContent as any,
        SUPPORTED_LANGS
      );

      emailMutation.mutate(payload, {
        onSuccess: () => {
          notification.success({
            message: 'Email Template Created',
            description: `Template "${generateUiTitle()}" has been successfully created for ${SUPPORTED_LANGS.length} languages.`,
            placement: 'topRight',
            duration: 4,
          });
          setIsModalOpen(false);
          // reset riêng category hiện tại
          setState(prev => ({
            ...prev,
            contentState: {
              ...prev.contentState,
              [state.category]: initContentByCategory(state.category) as any,
            },
          }));
        },
        onError: (error: unknown) => {
          const message =
            (error as { message?: string })?.message ??
            'An unexpected error occurred. Please try again.';
          notification.error({
            message: 'Failed to Create Template',
            description: message,
            placement: 'topRight',
            duration: 6,
          });
        },
      });
    } catch {
      notification.error({
        message: 'Render Error',
        description: 'Unable to render email content. Please check required fields.',
      });
    }
  };

  return (
    <div className="bg-white p-4 border-4">
      <Modal
        title="📬 Email Preview"
        open={isModalOpen}
        onCancel={() => setIsModalOpen(false)}
        onOk={confirmSendEmail}
        okText="Confirm and Send"
        width={800}
        confirmLoading={emailMutation.isLoading}
      >
        <div style={{ marginBottom: 8, fontWeight: 600 }}>
          {/* {generateUiTitle()} — lang: {lang.toUpperCase()} */}
        </div>
        <div
          className=""
          dangerouslySetInnerHTML={{ __html: renderPreviewHtml() }}
        />
      </Modal>

      <div className="p-2 d-flex items-center justify-between">
        <h2>Send Email</h2>
        <Button
          icon={<MailOutlined />}
          type="primary"
          onClick={() => setIsModalOpen(true)}
          loading={emailMutation.isLoading}
        >
          Preview &amp; Send Email
        </Button>
      </div>

      <Form layout="vertical">
        {/* chọn loại template */}
        <Form.Item label="Email Template Type">
          <Select
            value={state.category}
            onChange={(value) =>
              setState(prev => {
                const cat = value as AnnouncementEmailKey;
                // nếu chuyển sang loại chưa init -> init ngay
                return {
                  ...prev,
                  category: cat,
                  contentState: (prev.contentState as Partial<ContentState>)[cat as keyof ContentState]
                    ? prev.contentState
                    : { ...prev.contentState, [cat]: initContentByCategory(cat) as any },
                };
              })
            }
          >
            <Option value={AnnouncementEmailKey.NEW_LISTINGS}>New Token Listing</Option>
            <Option value={AnnouncementEmailKey.EVENT_NEWS} disabled>Event / News (coming)</Option>
            <Option value={AnnouncementEmailKey.MAINTENANCE_NEWS} disabled>Maintenance (coming)</Option>
            <Option value={AnnouncementEmailKey.DELISTINGS} disabled>Delistings (coming)</Option>
          </Select>
        </Form.Item>

        {/* ngôn ngữ preview */}
        <Form.Item label="Preview Language">
          <Select<Lang> value={lang} onChange={(v) => setLang(v)}>
            <Option value="en">English</Option>
            <Option value="ko">한국어</Option>
            <Option value="zh">中文</Option>
            <Option value="ru">Русский</Option>
            <Option value="de">Deutsch</Option>
            <Option value="tr">Türkçe</Option>
          </Select>
        </Form.Item>

        {/* form theo category hiện có */}
        {state.category === AnnouncementEmailKey.NEW_LISTINGS ? (
          <NewListingEmailForm
            contentState={currentContent as AnnouncementEmailNewListing}
            setChangeKey={setChangeKey}
          />
        ) : (
          <div style={{ padding: 12, border: '1px dashed #ccc', borderRadius: 8 }}>
            This template type is not implemented yet.
          </div>
        )}
      </Form>
    </div>
  );
}
