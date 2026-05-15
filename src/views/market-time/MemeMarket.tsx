import { Button, Form, Popconfirm, Select, Table } from 'antd';
import { MemeMarketStyle } from './styles/meme.style';
import { Market, useMarkets } from '@/hooks/markets/useMarkets';
import { useMemeMarketList } from '@/hooks/marketTime/useMemeMarket';
import { DefaultOptionType } from 'antd/lib/select';
import { useMemo } from 'react';
import { useAddMemeMarket } from '@/hooks/marketTime/useAddMemeMarket';
import { useDeleteMemeMarket } from '@/hooks/marketTime/useDeleteMemeMarket';

interface MemeForm {
  markets: string[];
}

const MemeMarket = () => {
  const [form] = Form.useForm();
  const { data: markets, isLoading: fetchMarketLoading } = useMarkets();
  const { data: memeMarketsResponse, isLoading: fetchMemeMarketLoading } =
    useMemeMarketList();
  const marketMap = markets?.reduce<{ [key: string]: Market }>((acc, cur) => {
    return { ...acc, [cur.id]: cur };
  }, {});
  const memeMarketsSet = useMemo(
    () => new Set(memeMarketsResponse?.data.map((item) => item.marketId)),
    [memeMarketsResponse]
  );
  const options = useMemo(
    () =>
      (markets || []).reduce((acc: DefaultOptionType[], curr) => {
        if (!memeMarketsSet.has(curr.id as string)) {
          acc.push({ value: curr.id, label: curr.name });
        }
        return acc;
      }, []),
    [memeMarketsSet, markets]
  );
  const { mutate: addMarketMutate, isLoading: addMemeLoading } =
    useAddMemeMarket();
  const { mutate: deleteMarketMutate, isLoading: deleteMemeLoading } =
    useDeleteMemeMarket();

  const onSubmit = (body: MemeForm) => {
    addMarketMutate(body, {
      onSuccess() {
        form.resetFields();
      },
    });
  };
  const handleDelete = (id: string) => {
    deleteMarketMutate(id);
  };
  const columns = [
    {
      title: 'index',
      dataIndex: 'index',
      key: 'index',
    },
    {
      title: 'Market ID',
      dataIndex: 'marketId',
      key: 'marketId',
    },
    {
      title: 'Market Name',
      dataIndex: 'marketName',
      key: 'marketName',
    },
    {
      title: 'Actions',
      key: 'actions',
      render: (_: any, record: { marketId: string }) => (
        <Popconfirm
          title='Are you sure to delete this market?'
          onConfirm={() => handleDelete(record.marketId)}
          okText='Yes'
          cancelText='No'
        >
          <Button loading={deleteMemeLoading} danger>
            Delete
          </Button>
        </Popconfirm>
      ),
    },
  ];
  return (
    <MemeMarketStyle>
      <div className='meme-container'>
        <div className='meme-container_form-wrapper'>
          <Form onFinish={onSubmit} form={form} layout='vertical'>
            <Form.Item name='markets' label='Add meme market'>
              <Select
                mode='multiple'
                loading={fetchMarketLoading || fetchMemeMarketLoading}
                placeholder='Search market'
                showSearch
                filterOption={(input, option) => {
                  if (!option || !option.value) return false;
                  return option.value
                    .toString()
                    .toLowerCase()
                    .includes(input.toLowerCase());
                }}
                options={options}
              />
            </Form.Item>
            <Form.Item style={{ textAlign: 'right' }}>
              <Button
                loading={addMemeLoading}
                style={{ width: '100px' }}
                type='primary'
                htmlType='submit'
              >
                Add
              </Button>
            </Form.Item>
          </Form>
        </div>
        <div className='meme-container_table-wrapper'>
          <Table
            dataSource={memeMarketsResponse?.data.map((market, index) => ({
              index: index + 1,
              key: market.id,
              marketId: market.marketId,
              marketName: marketMap?.[market.marketId]?.name,
            }))}
            columns={columns}
            loading={fetchMemeMarketLoading}
            pagination={{ pageSize: 10 }}
          />
        </div>
      </div>
    </MemeMarketStyle>
  );
};
export default MemeMarket;
