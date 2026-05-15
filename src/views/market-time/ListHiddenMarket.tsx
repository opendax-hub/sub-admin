import { HIDDEN_MARKET_LIST } from '@/hooks/marketTime/constant';
import { useFetchHiddenMarketList } from '@/hooks/marketTime/useFetchHiddenMarketList';
import { useReloadHiddenMarketList } from '@/hooks/marketTime/useReloadHiddenMarketList';
import { useUpdateHiddenMarket } from '@/hooks/marketTime/useUpdateHiddenMarketTIme';
import { Button, DatePicker, Table, notification } from 'antd';
import { format } from 'date-fns';
import { parseISO } from 'date-fns/fp';
import { Moment } from 'moment';
import { useQueryClient } from 'react-query';

const ListHiddenMarket = () => {
  const { data, isLoading } = useFetchHiddenMarketList();
  const hiddenMarkets = data?.data.hiddenMarkets;
  const { mutate: reloadMutate, isLoading: reloadLoading } = useReloadHiddenMarketList();
  const { mutate } = useUpdateHiddenMarket();
  const handleReload = ()=>{
   reloadMutate()
  }
  const columns = [
    {
      title: 'Serial',
      dataIndex: 'serial',
      key: 'serial',
    },
    {
      title: 'Market ID',
      dataIndex: 'marketId',
      key: 'marketId',
    },
    {
      title: 'Start Date',
      dataIndex: 'startTime',
      key: 'startTime',
    },
    {
      title: 'Update Start Date',
      dataIndex: 'action',
      key: 'action',
    },
  ];
  const queryClient = useQueryClient();
  const onOk = (value: Moment, marketId: string) => {
    
    if (value && marketId) {
      mutate(
        { marketId, startTime: value.format('YYYY-MM-DD HH:mm:ss') },
        {
          onSuccess() {
            notification.success({ message: `Successfully` });
            queryClient.invalidateQueries({ queryKey: [HIDDEN_MARKET_LIST] });
          },
          onError() {
            notification.error({ message: `Failed` });
          },
        }
      );
    }
  };
  const dataSource = hiddenMarkets?.map((item, index) => {
    const { marketId, startTime } = item;
    return {
      key: index,
      serial: index + 1,
      marketId,
      startTime: startTime
        ? format(parseISO(startTime), 'yyyy-MM-dd-HH:mm:ss')
        : 'Not set yet',
      action: <DatePicker value={null} showTime onOk={(value) => onOk(value, marketId)} />,
    };
  });
  return (
    <div>
      <div style={{textAlign:"right"}}>{reloadLoading ? <Button loading  >Reload Hidden Market</Button> : <Button onClick={()=> handleReload()} type='primary'>Reload Hidden Market</Button>}</div>
      <Table style={{marginTop: "20px"}} columns={columns} dataSource={dataSource} loading={isLoading} />
    </div>
  );
};
export default ListHiddenMarket;
