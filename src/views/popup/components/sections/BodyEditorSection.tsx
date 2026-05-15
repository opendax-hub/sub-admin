import React, { useEffect, useState } from 'react';
import { Button, Tabs, TabsProps } from 'antd';
import _isEqual from 'lodash/isEqual';
import BodyEditor from './BodyEditor';
import { PopupTranslation } from '@/hooks/popup/types/popup';

interface BodyEditorSectionProps {
  translations: PopupTranslation[];
  onUpdate: (data: { body: string; language: string }) => void;
}

const BodyEditorSection: React.FC<BodyEditorSectionProps> = ({
  translations,
  onUpdate,
}) => {
  const enTrans = translations.find((t) => t.language === 'en');
  const koTrans = translations.find((t) => t.language === 'ko');
  const zhTrans = translations.find((t) => t.language === 'zh');

  const [enBody, setEnBody] = useState(enTrans?.body || '');
  const [koBody, setKoBody] = useState(koTrans?.body || '');
  const [zhBody, setZhBody] = useState(zhTrans?.body || '');

  useEffect(() => {
    setEnBody(enTrans?.body || '');
  }, [enTrans]);

  useEffect(() => {
    setKoBody(koTrans?.body || '');
  }, [koTrans]);

  useEffect(() => {
    setZhBody(zhTrans?.body || '');
  }, [zhTrans]);

  const items: TabsProps['items'] = [
    {
      key: 'en',
      label: '🏴󠁧󠁢󠁥󠁮󠁧󠁿 English',
      children: (
        <>
          <BodyEditor value={enBody} onChange={setEnBody} />
          <Button
            type='primary'
            className='mt-3'
            disabled={_isEqual(enTrans?.body, enBody)}
            onClick={() => onUpdate({ body: enBody, language: 'en' })}
          >
            Update Body
          </Button>
        </>
      ),
    },
    {
      key: 'ko',
      label: koTrans
        ? `🇰🇷 Korean | Updated: ${koTrans.updatedAt}`
        : '🇰🇷 Korean',
      children: (
        <>
          <BodyEditor value={koBody} onChange={setKoBody} />
          <Button
            type='primary'
            className='mt-3'
            disabled={_isEqual(koTrans?.body, koBody)}
            onClick={() => onUpdate({ body: koBody, language: 'ko' })}
          >
            Update Body
          </Button>
        </>
      ),
    },
    {
      key: 'zh',
      label: zhTrans
        ? `🇨🇳 Chinese | Updated: ${zhTrans.updatedAt}`
        : '🇨🇳 Chinese',
      children: (
        <>
          <BodyEditor value={zhBody} onChange={setZhBody} />
          <Button
            type='primary'
            className='mt-3'
            disabled={_isEqual(zhTrans?.body, zhBody)}
            onClick={() => onUpdate({ body: zhBody, language: 'zh' })}
          >
            Update Body
          </Button>
        </>
      ),
    },
  ];

  return (
    <div>
      <h2 className='text-lg font-bold mb-2'>Body</h2>
      <Tabs defaultActiveKey='en' items={items} />
    </div>
  );
};

export default BodyEditorSection;
