import React, { useMemo, useState } from 'react';
import { PostNewsTopbar } from './top-bar';
import { DatePickerProps, Form, Modal, Select } from 'antd';
import { PostNewsStyle } from './style';
import { NewListingFormItem } from './templates/newlisting/newListingForm';
import { usePostNews } from '@/hooks/postNews/usePostNews';

type PostTemplateType = 'newlisting' |  'newlistingMeme' | 'other';
export const PostNews = () => {
  const [form] = Form.useForm();
  const [showPreview, setShowPreview] = useState(false);
  const [activeTemplate, setActiveTemplate] = useState<PostTemplateType>();
  const [listingDate, setListingDate] = useState('');
  const [withdrawalsOpenDate, setWithdrawalsOpenDate] = useState('');
  const [depositsOpenDate, setDepositsOpenDate] = useState('');
  const [tradingStartDate, setTradingStartDate] = useState('');
  const handleSubmit = () => {
    form.submit();
  };
  const onPickDate  = (_: any, dateString: string, key: string) => {
    if (key === 'listingDate') {
      setListingDate(dateString);
    } else if (key === 'withdrawalsOpenDate') {
      setWithdrawalsOpenDate(dateString);
    } else if (key === 'depositsOpenDate') {
      setDepositsOpenDate(dateString);
    } else if (key === 'tradingStartDate') {
      setTradingStartDate(dateString);
    }
  };
  const { isLoading, mutate } = usePostNews();
  const handlePostListing = (data: any) => {
    data.pairs = data.pairs.split(',');
    data.tags = data.tags.split(',');
    data.listingDate = listingDate;
    data.withdrawDate = withdrawalsOpenDate;
    data.depositDate = depositsOpenDate;
    data.tradingDate = tradingStartDate;
    data.isMeme = activeTemplate === 'newlistingMeme';
    mutate({ data, type: "newlisting" });
  };
  const handleCancelPreview = () => {
    setShowPreview(false);
  };
  const renderFormItem = useMemo(() => {
    switch (activeTemplate) {
      case 'newlisting':
        return <NewListingFormItem onPickDate={onPickDate} />;
      case 'newlistingMeme':
        return <NewListingFormItem onPickDate={onPickDate} />;
      default:
        return <div></div>;
    }
  }, [activeTemplate]);
  const handleSelectTemplate = (value: PostTemplateType) => {
    setActiveTemplate(value);
  };
  return (
    <PostNewsStyle>
      <div className='post-news-container'>
        <PostNewsTopbar loading={isLoading} handleSubmit={handleSubmit} />
        <div className='post-news-container_form-wrapper'>
          <Form onFinish={handlePostListing} form={form} layout='vertical'>
            <Form.Item label='Choose template'>
              <Select
                onSelect={handleSelectTemplate}
                placeholder='Select a template'
                options={[{ value: 'newlisting', label: 'New Listing' }, /*{ value: 'newlistingMeme', label: 'New Listing MEME' }*/]}
              />
            </Form.Item>
            {renderFormItem}
          </Form>
        </div>

        <Modal open={showPreview} onCancel={handleCancelPreview}></Modal>
      </div>
    </PostNewsStyle>
  );
};
