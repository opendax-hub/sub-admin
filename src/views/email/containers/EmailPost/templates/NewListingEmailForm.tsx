import React, { useEffect, useMemo } from 'react';
import { Col, DatePicker, Form, Input, Row, Typography } from 'antd';
import type { Moment } from 'moment';
import moment from 'moment';
import { AnnouncementEmailNewListing } from '../../../constants';

const { Text } = Typography;

/** Props: type-safe setter */
interface Props {
  contentState: AnnouncementEmailNewListing;
  setChangeKey: <K extends keyof AnnouncementEmailNewListing>(
    key: K,
    value: AnnouncementEmailNewListing[K]
  ) => void;
}

/** Helpers */
const toMomentOrNull = (value?: string) =>
  value ? moment(value, 'YYYY-MM-DD', true) : null;

const isImageUrl = (url?: string) =>
  !!url && /\.(jpeg|jpg|gif|png|webp|svg)$/i.test(url);

const isValidUrl = (url?: string) => {
  if (!url) return false;
  try {
    new URL(url);
    return true;
  } catch {
    return false;
  }
};

const normalizePairs = (csv?: string): string[] =>
  (csv ?? '')
    .split(',')
    .map((s) => s.trim())
    .filter(Boolean);

/** Component */
const NewListingEmailForm: React.FC<Props> = ({
  contentState,
  setChangeKey,
}) => {
  const [form] = Form.useForm();

  // Seed form from contentState
  useEffect(() => {
    form.setFieldsValue({
      tokenNameSymbol: contentState.tokenNameSymbol,
      tradingPairsRaw: contentState.tradingPairsRaw,
      tradingStartDate: toMomentOrNull(contentState.tradingStartDate),
      depositsOpenDate: toMomentOrNull(contentState.depositsOpenDate),
      withdrawalsOpenDate: toMomentOrNull(contentState.withdrawalsOpenDate),
      moreInfoUrl: contentState.moreInfoUrl,
      announcementDate: toMomentOrNull(contentState.announcementDate),
      bannerUrl: contentState.bannerUrl,
    });
  }, [contentState, form]);

  const handleDateChange =
    <K extends keyof AnnouncementEmailNewListing>(key: K) =>
    (date: Moment | null) => {
      // tất cả field ngày lưu dạng 'YYYY-MM-DD'
      setChangeKey(
        key,
        (date
          ? date.format('YYYY-MM-DD')
          : '') as AnnouncementEmailNewListing[K]
      );
    };

  const handleInputChange =
    <K extends keyof AnnouncementEmailNewListing>(key: K) =>
    (e: React.ChangeEvent<HTMLInputElement>) => {
      const value = e.target.value;
      setChangeKey(key, value as AnnouncementEmailNewListing[K]);
      void form.validateFields([key as string]).catch(() => {});
    };

  const handleInputTrim =
    <K extends keyof AnnouncementEmailNewListing>(key: K) =>
    (e: React.FocusEvent<HTMLInputElement>) => {
      const trimmed = e.target.value.trim();
      if (trimmed !== e.target.value) {
        setChangeKey(key, trimmed as AnnouncementEmailNewListing[K]);
        form.setFieldsValue({ [key as string]: trimmed });
        void form.validateFields([key as string]).catch(() => {});
      }
    };

  // Preview trading pairs
  const pairs = useMemo(
    () => normalizePairs(contentState.tradingPairsRaw),
    [contentState.tradingPairsRaw]
  );

  // Cross-field validators (dates)
  const validateStartVsDeposit = async (_: unknown, value?: Moment | null) => {
    const deposits = form.getFieldValue('depositsOpenDate') as Moment | null;
    if (!value || !deposits) return Promise.resolve();
    if (value.isBefore(deposits, 'day')) {
      return Promise.reject(
        new Error('Trading Start must be on or after Deposits Open date')
      );
    }
    return Promise.resolve();
  };

  const validateWithdrawalsVsDeposit = async (
    _: unknown,
    value?: Moment | null
  ) => {
    const deposits = form.getFieldValue('depositsOpenDate') as Moment | null;
    if (!value || !deposits) return Promise.resolve();
    if (value.isBefore(deposits, 'day')) {
      return Promise.reject(
        new Error('Withdrawals Open must be on or after Deposits Open date')
      );
    }
    return Promise.resolve();
  };

  return (
    <Form layout='vertical' form={form} requiredMark='optional'>
      <Form.Item
        label='Token Symbol'
        name='tokenNameSymbol'
        rules={[{ required: true, message: 'Please enter token symbol' }]}
      >
        <Input
          onChange={handleInputChange('tokenNameSymbol')}
          onBlur={handleInputTrim('tokenNameSymbol')}
          placeholder='BCH'
          allowClear
        />
      </Form.Item>

      <Form.Item
        label='Trading Pairs (comma separated)'
        name='tradingPairsRaw'
        rules={[{ required: true, message: 'Please enter trading pairs' }]}
        extra={
          pairs.length ? (
            <div style={{ marginTop: 8 }}>
              <Text type='secondary'>Preview:</Text>
              <ul style={{ margin: '6px 0 0 16px' }}>
                {pairs.map((p) => (
                  <li key={p}>
                    <Text code>{p}</Text>
                  </li>
                ))}
              </ul>
            </div>
          ) : null
        }
      >
        <Input
          onChange={handleInputChange('tradingPairsRaw')}
          onBlur={handleInputTrim('tradingPairsRaw')}
          placeholder='BCH/USDT,BCH/BTC,BCH/ETH'
          allowClear
        />
      </Form.Item>

      <Row gutter={16}>
        <Col span={8}>
          <Form.Item
            label='Trading Start Date'
            name='tradingStartDate'
            rules={[
              { required: true, message: 'Please select trading start date' },
              { validator: validateStartVsDeposit },
            ]}
          >
            <DatePicker
              onChange={handleDateChange('tradingStartDate')}
              style={{ width: '100%' }}
              allowClear
            />
          </Form.Item>
        </Col>

        <Col span={8}>
          <Form.Item
            label='Deposits Open Date'
            name='depositsOpenDate'
            rules={[
              { required: true, message: 'Please select deposits open date' },
            ]}
          >
            <DatePicker
              onChange={handleDateChange('depositsOpenDate')}
              style={{ width: '100%' }}
              allowClear
            />
          </Form.Item>
        </Col>

        <Col span={8}>
          <Form.Item
            label='Withdrawals Open Date'
            name='withdrawalsOpenDate'
            rules={[
              {
                required: true,
                message: 'Please select withdrawals open date',
              },
              { validator: validateWithdrawalsVsDeposit },
            ]}
          >
            <DatePicker
              onChange={handleDateChange('withdrawalsOpenDate')}
              style={{ width: '100%' }}
              allowClear
            />
          </Form.Item>
        </Col>
      </Row>

      <Form.Item
        label='More Info URL'
        name='moreInfoUrl'
        rules={[
          { required: true, message: 'Please enter info URL' },
          {
            validator: async (_rule, value?: string) => {
              if (!value || isValidUrl(value)) return Promise.resolve();
              return Promise.reject(new Error('Please enter a valid URL'));
            },
          },
        ]}
      >
        <Input
          onChange={handleInputChange('moreInfoUrl')}
          onBlur={handleInputTrim('moreInfoUrl')}
          placeholder='https://bitgoget.com/crypto/detail/bch'
          allowClear
        />
      </Form.Item>

      <Form.Item
        label='Announcement Date (for footer)'
        name='announcementDate'
        rules={[{ required: true, message: 'Please select announcement date' }]}
      >
        <DatePicker
          onChange={handleDateChange('announcementDate')}
          style={{ width: '100%' }}
          allowClear
        />
      </Form.Item>

      <Form.Item
        label='Main Banner URL (optional)'
        name='bannerUrl'
        rules={[
          { required: false },
          {
            validator: async (_rule, value?: string) => {
              if (!value || isValidUrl(value)) return Promise.resolve();
              return Promise.reject(new Error('Please enter a valid URL'));
            },
          },
        ]}
      >
        <Input
          onChange={handleInputChange('bannerUrl')}
          onBlur={handleInputTrim('bannerUrl')}
          placeholder='https://cdn.example.com/banner.png'
          allowClear
        />
      </Form.Item>

      {isImageUrl(contentState.bannerUrl) && (
        <div style={{ marginTop: 12 }}>
          <img
            src={contentState.bannerUrl}
            alt='Main Banner Preview'
            style={{ maxWidth: '100%', borderRadius: 8 }}
          />
        </div>
      )}
    </Form>
  );
};

export default NewListingEmailForm;
