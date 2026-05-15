import { useFetchIpBlackList } from '@/hooks/security/useGetIpBlackList';
import { Input, Table } from 'antd';
import { useState } from 'react';

const IpBlackList = () => {
  const [ip, setIp] = useState('');
  const { data, isLoading } = useFetchIpBlackList();
  const ipBlackList = data?.data.ips;
  const listFilter = ip
    ? ipBlackList?.filter((_item) => _item.ip === ip.trim())
    : ipBlackList;
  const columns = [
    {
      title: 'Serial',
      dataIndex: 'serial',
      key: 'serial',
    },
    {
      title: 'IP',
      dataIndex: 'ip',
      key: 'ip',
    },
    {
      title: 'User ID',
      dataIndex: 'userId',
      key: 'userId',
    },
  ];
  const dataSource = listFilter?.map((item, index) => {
    const { ip, userId } = item;
    return {
      key: index,
      serial: index + 1,
      ip,
      userId,
    };
  });
  return (
    <div>
      <Input.Search
        style={{ width: 300, marginBottom: 10 }}
        onChange={(e) => setIp(e.target.value)}
        placeholder='Enter ip to search...'
        enterButton
        allowClear
      />
      <Table columns={columns} dataSource={dataSource} loading={isLoading} />
    </div>
  );
};
export default IpBlackList;
