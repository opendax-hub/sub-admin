import React, { useMemo, useState } from 'react';
import {
  Button,
  Form,
  Modal,
  notification,
  Input,
  Switch,
  Segmented,
} from 'antd';
import { MailOutlined } from '@ant-design/icons';
import { EditorState, convertToRaw } from 'draft-js';
import draftToHtml from 'draftjs-to-html';
import { Editor } from 'react-draft-wysiwyg';
import 'react-draft-wysiwyg/dist/react-draft-wysiwyg.css';

import { useCreateTemplate } from '@/hooks/email/list/useCreateTemplate';
import { gmailLayout } from '../../utils';
// react-draft-wysiwyg's Editor type is not assignable to JSX.Element in some
// TS setups. Provide a small wrapper/alias with a permissive type so we can
// safely use it in JSX without changing library types.
const WysiwygEditor: React.ComponentType<any> = Editor as unknown as React.ComponentType<any>;

type LangCode = 'en' | 'ko' | 'zh' | 'ru' | 'de' | 'tr';

interface TranslationState {
  subject: string;
  body: EditorState;
}

interface TemplateMetaState {
  key: string;
  title: string;
  isActive: boolean;
}

const defaultTranslation = (): TranslationState => ({
  subject: '',
  body: EditorState.createEmpty(),
});

const initTranslations: Record<LangCode, TranslationState> = {
  en: defaultTranslation(),
  ko: defaultTranslation(),
  zh: defaultTranslation(),
  ru: defaultTranslation(),
  de: defaultTranslation(),
  tr: defaultTranslation(),
};

const initTemplateMeta: TemplateMetaState = {
  key: '[Custom] Template',
  title: '[Custom] Template Title',
  isActive: true,
};

export default function EmailTemplateMultiLang() {
  const emailMutation = useCreateTemplate();
  const [form] = Form.useForm();

  // meta: key, title, active
  const [meta, setMeta] = useState<TemplateMetaState>(initTemplateMeta);

  // translations per language
  const [translations, setTranslations] =
    useState<Record<LangCode, TranslationState>>(initTranslations);

  // currently active language in the UI
  const [activeLang, setActiveLang] = useState<LangCode>('en');

  const [isModalOpen, setIsModalOpen] = useState(false);

  const currentTranslation = translations[activeLang];

  const handleMetaChange = (key: keyof TemplateMetaState, value: any) => {
    setMeta((prev) => ({ ...prev, [key]: value }));
  };

  const handleTranslationChange = (
    lang: LangCode,
    key: keyof TranslationState,
    value: any
  ) => {
    setTranslations((prev) => ({
      ...prev,
      [lang]: {
        ...prev[lang],
        [key]: value,
      },
    }));
  };

  // HTML preview for the currently selected language
  const previewHtml = useMemo(() => {
    const htmlBody = draftToHtml(
      convertToRaw(currentTranslation.body.getCurrentContent())
    );

    // For simplicity we omit header/banner/footer here.
    // Add them back if you need the full layout.
    return `
        <div>${gmailLayout(htmlBody)}</div>
    `;
  }, [currentTranslation]);

  const validateBeforeSubmit = () => {
    if (!meta.key || !meta.title) {
      notification.error({
        message: 'Missing template information',
        description: 'Please enter a Template Key and Template Title.',
        placement: 'topRight',
      });
      return false;
    }

    // ensure at least one language has subject + body
    const hasAtLeastOneTranslation = (Object.keys(
      translations
    ) as LangCode[]).some((lang) => {
      const t = translations[lang];
      const htmlContent = draftToHtml(
        convertToRaw(t.body.getCurrentContent())
      );
      return (
        t.subject.trim() &&
        htmlContent &&
        htmlContent.trim() !== '<p></p>' &&
        htmlContent.trim() !== '<p></p>\n'
      );
    });

    if (!hasAtLeastOneTranslation) {
      notification.error({
        message: 'Missing email content',
        description: 'Please provide Subject and Body for at least one language.',
        placement: 'topRight',
      });
      return false;
    }

    return true;
  };

  const handleSubmit = () => {
    if (!validateBeforeSubmit()) return;

    // build payload cho API mới
    const translationsPayload = (Object.keys(
      translations
    ) as LangCode[]).map((lang) => {
      const t = translations[lang];
      const htmlContent = draftToHtml(
        convertToRaw(t.body.getCurrentContent())
      );

      return {
        lang,
        subject: t.subject,
        contentHtml: gmailLayout(htmlContent),
      };
    });

    const payload = {
      template: {
        key: meta.key,
        title: meta.title,
        isActive: meta.isActive ? 1 : 0,
      },
      translations: translationsPayload,
    };

    emailMutation.mutate(payload, {
      onSuccess: () => {
        notification.success({
          message: 'Email template created',
            description: `Template "${meta.title}" has been created.`,
          placement: 'topRight',
          duration: 4,
        });
        setIsModalOpen(false);
        setMeta(initTemplateMeta);
        setTranslations(initTranslations);
        setActiveLang('en');
      },
      onError: (error: any) => {
        notification.error({
          message: 'Failed to create template',
          description:
            error?.message || 'An error occurred. Please try again later.',
          placement: 'topRight',
          duration: 6,
        });
      },
    });
  };

  return (
    <div className='bg-white p-4 border-4'>
      {/* Modal Preview */}
      <Modal
        title={`📬 Preview - ${activeLang.toUpperCase()}`}
        open={isModalOpen}
        onCancel={() => setIsModalOpen(false)}
        onOk={handleSubmit}
        okText='Confirm & Save'
        width={800}
        confirmLoading={emailMutation.isLoading}
      >
        <div
          className='email-preview'
          dangerouslySetInnerHTML={{ __html: previewHtml }}
        />
      </Modal>

      {/* Header */}
      <div className='flex items-center justify-between mb-4'>
        <h2 className='text-lg font-semibold'>Create Multi-language Email</h2>
        <Button
          icon={<MailOutlined />}
          type='primary'
          onClick={() => {
            if (!validateBeforeSubmit()) return;
            setIsModalOpen(true);
          }}
          loading={emailMutation.isLoading}
        >
          Preview & Save
        </Button>
      </div>

      {/* Form */}
      <Form layout='vertical' form={form}>
        {/* Template info */}
        <div className='grid grid-cols-1 md:grid-cols-3 gap-4'>
          <Form.Item label='Template Key' required>
            <Input
              placeholder='WELCOME_EMAIL'
              value={meta.key}
              onChange={(e) => handleMetaChange('key', e.target.value)}
            />
          </Form.Item>

          <Form.Item label='Template Title' required>
            <Input
              placeholder='Welcome new user'
              value={meta.title}
              onChange={(e) => handleMetaChange('title', e.target.value)}
            />
          </Form.Item>

          <Form.Item label='Active'>
            <div className='flex items-center h-full'>
              <Switch
                checked={meta.isActive}
                onChange={(checked) =>
                  handleMetaChange('isActive', checked)
                }
              />
            </div>
          </Form.Item>
        </div>

        {/* Language selector giống mấy nút En / Kr / ... trong hình */}
        <Form.Item label='Language'>
          <Segmented
            options={[
              { label: 'EN', value: 'en' },
              { label: 'KO', value: 'ko' },
              { label: 'ZH', value: 'zh' },
              { label: 'RU', value: 'ru' },
              { label: 'DE', value: 'de' },
              { label: 'TR', value: 'tr' },
            ]}
            value={activeLang}
            onChange={(val) => setActiveLang(val as LangCode)}
          />
        </Form.Item>

        {/* Subject theo ngôn ngữ đang chọn */}
        <Form.Item
          label={`Subject (${activeLang.toUpperCase()})`}
          required
        >
          <Input
            placeholder='Enter email subject'
            value={currentTranslation.subject}
            onChange={(e) =>
              handleTranslationChange(
                activeLang,
                'subject',
                e.target.value
              )
            }
          />
        </Form.Item>

        {/* Body editor theo ngôn ngữ đang chọn */}
        <Form.Item
          label={`Body (${activeLang.toUpperCase()})`}
          required
        >
          <WysiwygEditor
            editorState={currentTranslation.body}
            onEditorStateChange={(editorState: EditorState) =>
              handleTranslationChange(activeLang, 'body', editorState)
            }
            toolbar={{
              options: [
                'inline',
                'blockType',
                'fontSize',
                'list',
                'textAlign',
                'link',
                'embedded',
                'emoji',
                'image',
                'remove',
                'history',
              ],
              image: {
                uploadEnabled: true,
                previewImage: true,
                alt: { present: true, mandatory: false },
              },
            }}
            editorStyle={{
              minHeight: 200,
              border: '1px solid #F1F1F1',
              padding: 10,
            }}
          />
        </Form.Item>
      </Form>
    </div>
  );
}
