import React, { useCallback, useMemo, useState } from 'react';
import Style from './style';
import {
  Button,
  Input,
  Popconfirm,
  Select,
  Space,
  Table,
  notification,
} from 'antd';
import { BsSearch } from 'react-icons/bs';
import moment from 'moment';
import useAppNavigate from 'hooks/navigate/useAppNavigate';
import { useGetBotList } from '@/hooks/bot/hooks/bots/useGetBotList';
import { useSearchBot } from '@/hooks/bot/hooks/bots/useSearchList';
import { useDeleteBot } from '@/hooks/bot/hooks/bots/useDeleteBot';
import { BiAddToQueue, BiRefresh } from 'react-icons/bi';
import { AddNewBotModal } from './modals/BotsAddModal';
import { IBot } from '@/hooks/bot/model/bot';
import { formatDistance } from 'date-fns';
type Search = 'uid' | 'email';
const { Option } = Select;
const ListInfo: React.FC<any> = (props) => {
  // state
  const [searchState, setSearchState] = useState<{
    type: Search;
    value: string;
    submit: boolean;
  }>({
    type: 'email',
    value: '',
    submit: false,
  });
  const [isModalVisible, setIsModalVisible] = useState(false);

  const handleSearch = useCallback(async () => {
    await setSearchState({
      ...searchState,
      submit: true,
    });
    await searchRefetch();
  }, [searchState, searchState.submit]);

  // hook
  const navigate = useAppNavigate();
  const removeMutation = useDeleteBot();
  const { data: botList, isLoading: isFetchBotList, refetch } = useGetBotList();
  const initParam = useMemo(() => {
    return searchState.type == 'uid'
      ? {
          id: searchState.value.trim(),
          enabled: searchState.value.trim() !== '' && searchState.submit,
        }
      : {
          email: searchState.value.trim(),
          enabled: searchState.value.trim() !== '' && searchState.submit,
        };
  }, [searchState.type, searchState.value]);
  const {
    data: searchBots,
    isLoading: isSearchBotLoading,
    refetch: searchRefetch,
  } = useSearchBot(initParam);
  const selectBefore = useMemo(
    () => (
      <Select
        defaultValue='email'
        className='select-before max-content'
        dropdownMatchSelectWidth={100}
        onChange={(value) => {
          setSearchState({ ...searchState, type: value as Search, value: '' });
        }}
      >
        <Option value='email'>Email</Option>
        <Option value='uid'>Uid</Option>
      </Select>
    ),
    [searchState]
  );
  const columns = [
    {
      title: 'Member ID',
      dataIndex: 'id',
      key: 'id',
    },
    {
      title: 'UID',
      dataIndex: 'uid',
      key: 'uid',
      width: 250,
    },
    {
      title: 'Email',
      dataIndex: 'email',
      key: 'email',
      width: 250,
    },
    {
      title: 'Wallets',
      dataIndex: 'totalWallets',
      key: 'totalWallets',
    },
    {
      title: 'Created At',
      dataIndex: 'createdAt',
      key: 'createdAt',
      render: (created_at: string) => {
        return formatDistance(new Date(created_at), new Date(), {
          addSuffix: true,
        });
      },
    },
    {
      title: 'Action',
      key: 'action',
      width: 200,
      render: (text: string, record: Record<string, IBot>) => (
        <span>
          <Button
            type='primary'
            onClick={() => navigate(`/bots/listInfo/${record.id}`)}
          >
            Detail
          </Button>
          <Popconfirm
            title='Are you sure to delete this record?'
            onConfirm={() => deleteBot(record)}
            onCancel={() => {}}
            okText='Yes'
            cancelText='No'
            placement='topLeft'
          >
            <Button
              type='ghost'
              style={{
                marginLeft: '8px',
                backgroundColor: 'red',
                color: '#fff',
              }}
            >
              Delete
            </Button>
          </Popconfirm>
        </span>
      ),
    },
  ];

  const data =
    searchState.submit && searchState.value.trim().length !== 0
      ? searchBots
      : botList;

  const handleRefresh = () => {
    setSearchState({
      submit: false,
      type: 'email',
      value: '',
    });
    refetch();
  };
  const deleteBot = useCallback(
    (record) => {
      notification.open({
        message: `Deleting...`,
      });

      removeMutation.mutate(
        { id: record.id },
        {
          onSuccess: () => {
            notification.success({
              message: `Delete Successfully`,
            });
            refetch();
          },
          onError: () => {
            notification.warning({
              message: `Delete Failed`,
            });
          },
        }
      );
    },
    [notification, removeMutation, refetch, notification]
  );

  return (
    <Style className='bots-listInfo-page overflow-x'>
      <div className='header bg-white p-2 d-flex flex-wrap justify-content-between items-center flex mx-0 my-2  rounded-md'>
        <div className='header__search '>
          <Space direction='vertical'>
            <Input
              placeholder='Enter uid bot search.....'
              value={searchState.value}
              addonBefore={selectBefore}
              onChange={(e) =>
                setSearchState({
                  ...searchState,
                  value: e.target.value,
                })
              }
              addonAfter={
                <BsSearch cursor='pointer' onClick={() => handleSearch()} />
              }
            />
          </Space>
          <div className='d-flex justify-content-end w-50'></div>
        </div>
        <div className='flex gap-2 items-center'>
          <h4 className='block my-1'>{`Total bot: ${
            data ? data.length : 0
          }`}</h4>
          <Button
            type='primary'
            className='d-flex gap-1 justify-content-center align-items-center'
            onClick={() => handleRefresh()}
          >
            <BiRefresh fontSize='1.25rem' /> Refresh
          </Button>
          <Button
            type='primary'
            className='d-flex gap-1 justify-content-center align-items-center'
            onClick={() => setIsModalVisible(!isModalVisible)}
          >
            <BiAddToQueue fontSize='1.25rem' /> Add bot
          </Button>
        </div>
      </div>
      <React.Fragment>
        <div>
          <Table
            columns={columns}
            dataSource={data}
            loading={
              isFetchBotList || isSearchBotLoading || removeMutation.isLoading
            }
            pagination={{ pageSize: 50 }}
          />
        </div>
      </React.Fragment>
      <AddNewBotModal
        isModalVisible={isModalVisible}
        setIsModalVisible={setIsModalVisible}
        refetch={refetch}
      />
    </Style>
  );
};

export default ListInfo;
