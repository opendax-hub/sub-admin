import React, { useState, useEffect } from 'react';
import { Button, Input, Tabs, TabsProps } from 'antd';
import _isEqual from 'lodash/isEqual';
import { PopupTranslation } from '@/hooks/popup/types/popup';

interface ContentEditorProps {
  onUpdate: (data: {
    title: string;
    button_text: string;
    language?: string;
  }) => void;
  translations: PopupTranslation[];
}

const ContentEditor: React.FC<ContentEditorProps> = ({
  onUpdate,
  translations,
}) => {
  // Manage translated states separately
  const enTranslation = translations.find((t) => t.language === 'en');
  const koTranslation = translations.find((t) => t.language === 'ko');
  const zhTranslation = translations.find((t) => t.language === 'zh');

  const [title, setTitle] = useState(enTranslation?.title || '');
  const [buttonText, setButtonText] = useState(enTranslation?.buttonText || '');

  const [koTitle, setKoTitle] = useState(koTranslation?.title || '');
  const [koButtonText, setKoButtonText] = useState(
    koTranslation?.buttonText || ''
  );

  const [zhTitle, setZhTitle] = useState(zhTranslation?.title || '');
  const [zhButtonText, setZhButtonText] = useState(
    zhTranslation?.buttonText || ''
  );

  // Sync if props change
  useEffect(() => {
    setKoTitle(enTranslation?.title || '');
    setKoButtonText(enTranslation?.buttonText || '');
  }, [enTranslation]);


  useEffect(() => {
    setKoTitle(koTranslation?.title || '');
    setKoButtonText(koTranslation?.buttonText || '');
  }, [koTranslation]);

  useEffect(() => {
    setZhTitle(zhTranslation?.title || '');
    setZhButtonText(zhTranslation?.buttonText || '');
  }, [zhTranslation]);

  const items: TabsProps['items'] = [
    {
      key: 'en',
      label: '🏴󠁧󠁢󠁥󠁮󠁧󠁿 English',
      children: (
        <>
          <label className='block text-sm font-medium mb-1'>Popup Title</label>
          <Input
            placeholder='Popup Title'
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            className='mb-4'
          />

          <label className='block text-sm font-medium mb-1'>Button Text</label>
          <Input
            placeholder='Button Text'
            value={buttonText}
            onChange={(e) => setButtonText(e.target.value)}
            className='mb-4'
          />

          <Button
            type='primary'
            className='mt-3'
            onClick={() =>
              onUpdate({ title, button_text: buttonText, language: 'en' })
            }
            disabled={
              _isEqual(enTranslation?.title, title) &&
              _isEqual(enTranslation?.buttonText, buttonText)
            }
          >
            Update Content
          </Button>
        </>
      ),
    },
    {
      key: 'ko',
      label: koTranslation
        ? `🇰🇷 Korean | Updated: ${koTranslation.updatedAt}`
        : '🇰🇷 Korean',
      children: (
        <>
          <label className='block text-sm font-medium mb-1'>Popup Title</label>
          <Input
            placeholder='Popup Title'
            value={koTitle}
            onChange={(e) => setKoTitle(e.target.value)}
            className='mb-4'
          />

          <label className='block text-sm font-medium mb-1'>Button Text</label>
          <Input
            placeholder='Button Text'
            value={koButtonText}
            onChange={(e) => setKoButtonText(e.target.value)}
            className='mb-4'
          />

          <Button
            type='primary'
            className='mt-3'
            onClick={() =>
              onUpdate({
                title: koTitle,
                button_text: koButtonText,
                language: 'ko',
              })
            }
            disabled={
              _isEqual(koTranslation?.title, koTitle) &&
              _isEqual(koTranslation?.buttonText, koButtonText)
            }
          >
            Update Content
          </Button>
        </>
      ),
    },
    {
      key: 'zh',
      label: zhTranslation
        ? `🇨🇳 Chinese | Updated: ${zhTranslation.updatedAt}`
        : '🇨🇳 Chinese',
      children: (
        <>
          <label className='block text-sm font-medium mb-1'>Popup Title</label>
          <Input
            placeholder='Popup Title'
            value={zhTitle}
            onChange={(e) => setZhTitle(e.target.value)}
            className='mb-4'
          />

          <label className='block text-sm font-medium mb-1'>Button Text</label>
          <Input
            placeholder='Button Text'
            value={zhButtonText}
            onChange={(e) => setZhButtonText(e.target.value)}
            className='mb-4'
          />

          <Button
            type='primary'
            className='mt-3'
            onClick={() =>
              onUpdate({
                title: zhTitle,
                button_text: zhButtonText,
                language: 'zh',
              })
            }
            disabled={
              _isEqual(zhTranslation?.title, zhTitle) &&
              _isEqual(zhTranslation?.buttonText, zhButtonText)
            }
          >
            Update Content
          </Button>
        </>
      ),
    },
  ];

  return (
    <div>
      <h2 className='text-lg font-bold mb-2'>Content</h2>
      <Tabs defaultActiveKey='en' items={items} />
    </div>
  );
};

export default ContentEditor;
