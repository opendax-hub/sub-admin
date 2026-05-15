import { useFetchAirdrop } from '@/hooks/airdrop/hooks/airdropInfo/useFetchAirdrop';
import {
  Button,
  DatePicker,
  Input,
  Select,
  Space,
  Switch,
  Table,
  Tag,
  Tooltip,
  notification,
} from 'antd';
import React, { useCallback, useMemo, useState } from 'react';
import moment from 'moment';
import { IAirdrop } from '@/hooks/airdrop/model/airdrop';
import { useUpdateAirdrop } from '@/hooks/airdrop/hooks/airdropInfo/useUpdateAirdrop';
import { useSearchAirdrop } from '@/hooks/airdrop/hooks/airdropInfo/useSearchAirdrop';
import { BiAddToQueue, BiPen, BiRefresh } from 'react-icons/bi';
import { BsSearch } from 'react-icons/bs';
import { useAddAirdrop } from '@/hooks/airdrop/hooks/airdropInfo/useAddAirdrop';
import AddAirdropModal from './modals/addAirdropModal';
import AppLink from 'components/appLink';
import CustomDatePicker from '@/components/CustomDatePicker';
import { differenceInDays } from 'date-fns';
import EditInfoModal from './modals/EditInfoModal';
import { EditInfoType } from './type';
import { useResetCacheAirdrop } from '@/hooks/airdrop/hooks/airdropInfo/useResetCache';

type IStatus = 'default' | 'end' | 'progress' | 'upcoming';
type IActive = 'default' | 'active' | 'inactive';
interface IStatusResult {
  type: IStatus;
  message: string;
}

const { Option } = Select;

const AirdropsPage: React.FC = () => {
  const [searchState, setSearchState] = useState<{
    value: string;
    active: boolean;
  }>({
    value: '',
    active: false,
  });
  const [filter, setFilter] = useState<{
    status: IStatus;
    active: IActive;
  }>({
    status: 'default',
    active: 'default',
  });
  const [modalState, setModalState] = useState<{
    modalNewAirdrop: boolean;
    modalEditInfo: boolean;
  }>({
    modalNewAirdrop: false,
    modalEditInfo: false,
  });
  const [infoState, setInfoState] = useState<{
    airdropId: string;
    status: EditInfoType;
  }>({
    airdropId: '',
    status: {
      type: 'default',
      value: '',
    },
  });

  const {
    data: fetchInfo,
    refetch: refetchInfo,
    isLoading: isLoadingInfo,
  } = useFetchAirdrop();

  const {
    data: searchList,
    isLoading: isLoadingSearch,
    refetch: refetchSearch,
  } = useSearchAirdrop({
    airdropTitle: searchState.value,
    enabled: searchState.active,
  });
  const mutation = useUpdateAirdrop();

  const { mutate: addAirdrop, isLoading: airdropLoading } = useAddAirdrop();

  const { mutate: resetCache, isLoading: resetCacheLoading } = useResetCacheAirdrop();

  const handleSwitchChange = useCallback(
    async (record: IAirdrop, checked: boolean) => {
      try {
        const newActiveValue = checked ? 1 : 0;
        await mutation.mutateAsync({
          airdropId: `${record.airdropId}`,
          updatedAirdropData: {
            ...record,
            active: newActiveValue,
          },
        });

        notification.success({
          message: `Airdrop ${record.airdropId} ${checked ? 'active' : 'off'}`,
        });

        refetchInfo();
      } catch (error) {
        console.error('Error updating airdrop:', error);
      }
    },
    [mutation, refetchInfo]
  );

  const handleTimeChange = useCallback(
    async (
      record: IAirdrop,
      fieldName: string,
      updatedDate: moment.Moment | null
    ) => {
      try {
        const updatedDateISOString = updatedDate
          ? updatedDate.toISOString()
          : '';
        await mutation.mutateAsync({
          airdropId: `${record.airdropId}`,
          updatedAirdropData: {
            ...record,
            [fieldName]: updatedDateISOString,
          },
        });

        notification.success({
          message: `Airdrop ${record.airdropId} ${fieldName} updated`,
        });

        refetchInfo();
      } catch (error) {
        console.error(`Error updating airdrop ${fieldName}:`, error);
      }
    },
    [mutation, refetchInfo]
  );

  const handleSearch = useCallback(() => {
    setSearchState({
      ...searchState,
      active: true,
    });
    refetchSearch();
  }, [searchState]);

  const handleReset = useCallback(() => {
    setSearchState({
      value: '',
      active: false,
    });
    setFilter({
      status: 'default',
      active: 'default',
    });
    refetchInfo();
  }, []);

  const handleResetCache = useCallback(() => {
    resetCache();
  },[])

  const handleOk = useCallback(
    async (value: IAirdrop) => {
      await addAirdrop(value, {
        onSuccess: async () => {
          notification.success({
            message: `Add Airdrop successfully`,
          });
          await refetchInfo();
        },
        onError: () => {
          notification.error({
            message: `Add Airdrop Error`,
          });
        },
      });
      await setModalState({
        ...modalState,
        modalNewAirdrop: false,
      });
    },
    [addAirdrop, modalState, refetchInfo]
  );

  const handleStatus = useCallback(
    (startDateStr: string, endDateStr: string): IStatusResult => {
      const now = new Date();
      const startDate = new Date(startDateStr);
      const endDate = new Date(endDateStr);

      if (now < startDate) {
        const daysUntilStart = differenceInDays(startDate, now);
        return {
          type: 'upcoming',
          message: `Starts in ${daysUntilStart} ${
            daysUntilStart > 1 ? 'days' : 'day'
          }.`,
        };
      } else if (now >= startDate && now < endDate) {
        const daysDifference = differenceInDays(endDate, now);
        return {
          type: 'progress',
          message: `${
            daysDifference > 1 ? `${daysDifference} days` : '1 day'
          } remaining until the end date.`,
        };
      } else {
        return {
          type: 'end',
          message: 'End',
        };
      }
    },
    []
  );

  const columns = useMemo(
    () => [
      {
        title: 'Airdrop Title',
        dataIndex: 'airdropTitle',
        key: 'airdropTitle',
        render: (text: any, record: IAirdrop) => (
          <div
            className='d-flex items-center gap-1 cursor-pointer'
            onClick={async () => {
              await setInfoState({
                airdropId: record?.airdropId || '',
                status: {
                  type: 'airdropTitle',
                  value: record?.airdropTitle || '',
                },
              });
              await setModalState({
                ...modalState,
                modalEditInfo: true,
              });
            }}
          >
            {record.airdropTitle}
            <BiPen />
          </div>
        ),
      },
      {
        title: 'currency',
        dataIndex: 'airdropCurrency',
        key: 'airdropCurrency',
        render: (text: any, record: IAirdrop) => (
          <div className='d-flex items-center gap-1 font-bold'>
            <img
              src={record.currency.iconUrl}
              alt='icon'
              className='object-cover w-5 h-5'
            />
            {record?.currency.id?.toUpperCase()}
          </div>
        ),
      },
      {
        title: 'Gift',
        dataIndex: 'giftAirdropCurrency',
        key: 'giftAirdropCurrency',
        render: (text: any, record: IAirdrop) => (
          <div className='d-flex items-center gap-1 font-bold'>
            <img
              src={record.giftCurrency.iconUrl}
              alt='icon'
              className='object-cover w-5 h-5'
            />
            {record?.giftCurrency.id?.toUpperCase()}
          </div>
        ),
      },
      {
        title: 'Max Claim',
        dataIndex: 'maxClaim',
        key: 'maxClaim',
        width: 100,
        render: (text: any, record: IAirdrop) => (
          <div
            className='d-flex items-center gap-1 cursor-pointer'
            onClick={async () => {
              await setInfoState({
                airdropId: record?.airdropId || '',
                status: {
                  type: 'maxClaim',
                  value: Number(record.maxClaim) || 0,
                },
              });
              await setModalState({
                ...modalState,
                modalEditInfo: true,
              });
            }}
          >
            {text}
            <BiPen />
          </div>
        ),
      },
      {
        title: 'Amount',
        dataIndex: 'Amount',
        key: 'amount',
        width: 100,
        render: (text: any, record: IAirdrop) => (
          <div
            className='d-flex items-center gap-1 cursor-pointer'
            onClick={async () => {
              await setInfoState({
                airdropId: record?.airdropId || '',
                status: {
                  type: 'amount',
                  value: Number(record?.amount) || 0,
                },
              });
              await setModalState({
                ...modalState,
                modalEditInfo: true,
              });
            }}
          >
            {record.amount}
            <BiPen />
          </div>
        ),
      },
      {
        title: 'Active',
        dataIndex: 'active',
        key: 'active',
        render: (active: any, record: IAirdrop) => (
          <Switch
            checked={active === 1}
            onChange={(checked) => handleSwitchChange(record, checked)}
          />
        ),
      },
      {
        title: 'Started At',
        dataIndex: 'startedAt',
        key: 'startedAt',
        width: 210,
        render: (record: string, airdrop: IAirdrop) => (
          <>
            <DatePicker
              showTime
              value={moment(record)}
              format='HH:mm:ss DD-MM-YYYY'
              onChange={(date) => handleTimeChange(airdrop, 'startedAt', date)}
              size='small'
            />
          </>
        ),
      },
      {
        title: 'Ended At',
        dataIndex: 'endedAt',
        key: 'endedAt',
        width: 210,
        render: (record: string, airdrop: IAirdrop) => (
          <>
            <DatePicker
              showTime
              value={moment(record)}
              format='HH:mm:ss DD-MM-YYYY'
              onChange={(date) => handleTimeChange(airdrop, 'endedAt', date)}
              size='small'
            />
          </>
        ),
      },
      {
        title: 'Distribution At',
        dataIndex: 'distributionAt',
        key: 'distributionAt',
        width: 100,
        render: (text, record) => {
          return (
            <CustomDatePicker
              handleTimeChange={handleTimeChange}
              record={record}
              text={text}
            />
          );
        },
      },
      {
        title: 'Status',
        dataIndex: 'Status',
        key: 'Status',
        width: 100,
        render: (index, record: IAirdrop) => {
          const { type, message } = handleStatus(
            `${record.startedAt || ''}`,
            `${record.endedAt || ''}`
          );

          return (
            <Tooltip placement='top' title={message}>
              <Tag
                color={
                  type === 'progress'
                    ? 'success'
                    : type === 'end'
                    ? 'red'
                    : 'default'
                }
                className='w-100 d-flex items-center justify-center'
              >
                {type}
              </Tag>
            </Tooltip>
          );
        },
      },
      {
        title: 'createdAt',
        dataIndex: 'createdAt',
        key: 'createdAt',
        width: 120,
        render: (record: string) => (
          <>{moment.utc(record).local().format('DD-MM-YYYY ')}</>
        ),
      },
      {
        title: 'Detail',
        dataIndex: 'DeTail',
        key: 'deTail',
        render: (index, record: IAirdrop) => {
          return (
            <AppLink to={`/airdrop/${record.airdropId}`}>
              <Button>Detail</Button>
            </AppLink>
          );
        },
      },
    ],
    [handleSwitchChange, handleTimeChange, infoState]
  );

  const fetchInfoFilter = useMemo(() => {
    let initAirdrop: IAirdrop[] = fetchInfo || [];

    if (filter.active !== 'default') {
      initAirdrop =
        filter.active === 'active'
          ? initAirdrop?.filter((item) => item.active === 1)
          : initAirdrop?.filter((item) => item.active === 0);
    }

    if (filter.status !== 'default') {
      initAirdrop = initAirdrop?.filter((item) => {
        const { type } = handleStatus(
          `${item.startedAt || ''}`,
          `${item.endedAt || ''}`
        );
        return type === filter.status;
      });
    }

    return initAirdrop;
  }, [fetchInfo, filter]);

  const data: IAirdrop[] = searchState.active
    ? (searchList as IAirdrop[])
    : (fetchInfoFilter as IAirdrop[]);

  return (
    <div className='Airdrop-listinfo'>
      <div className='header bg-white p-2 d-flex flex-wrap justify-content-between items-center flex mx-0 my-2  rounded-md'>
        <div className='header__search '>
          <div className='font-bold p-2'>Search</div>
          <Space direction='vertical'>
            <Input
              placeholder='Enter uid bot search.....'
              value={searchState.value}
              onChange={(e) => {
                setSearchState({
                  ...searchState,
                  value: e.target.value,
                });
              }}
              addonAfter={
                <BsSearch cursor='pointer' onClick={() => handleSearch()} />
              }
            />
          </Space>
          <div className='d-flex justify-content-end w-50'></div>
        </div>

        <div className='flex gap-2 items-center'>
          <div className=''>
            <div className='font-bold p-2'>Filter active</div>
            <Select
              value={filter.active}
              onChange={(value) => setFilter({ ...filter, active: value })}
              style={{ width: 120 }}
            >
              {activeOptions.map((option) => (
                <Option key={option.value} value={option.value}>
                  {option.label}
                </Option>
              ))}
            </Select>
          </div>
          <div className=''>
            <div className='font-bold p-2'>Filter status</div>
            <Select
              value={filter.status}
              onChange={(value) => setFilter({ ...filter, status: value })}
              style={{ width: 120 }}
            >
              {statusOptions.map((option) => (
                <Option key={option.value} value={option.value}>
                  {option.label}
                </Option>
              ))}
            </Select>
          </div>

          <div className=''>
            <div className='font-bold p-2'>New airdrop</div>
            <Button
              onClick={() =>
                setModalState({
                  ...modalState,
                  modalNewAirdrop: true,
                })
              }
              type='primary'
              className='d-flex gap-1 justify-content-center align-items-center'
            >
              <BiAddToQueue fontSize='1.25rem' /> Airdrop
            </Button>
          </div>
          <div className=''>
            <div className='font-bold p-2'>Refesh</div>
            <Button
              onClick={handleReset}
              type='primary'
              className='d-flex gap-1 justify-content-center align-items-center'
            >
              <BiRefresh fontSize='1.25rem' /> Refresh
            </Button>
          </div>
          <div className=''>
            <div className='font-bold p-2'>Reset Cache</div>
            <Button
              onClick={handleResetCache}
              loading={resetCacheLoading}
              type='primary'
              className='d-flex gap-1 justify-content-center align-items-center'
            >
              <BiRefresh fontSize='1.25rem' /> Refresh cache
            </Button>
          </div>
        </div>
      </div>

      <Table
        dataSource={data}
        loading={airdropLoading || isLoadingInfo || isLoadingSearch}
        bordered
        columns={columns}
        size='large'
        pagination={{
          pageSize: 50,
        }}
      />
      <AddAirdropModal
        open={modalState.modalNewAirdrop}
        confirmLoading={airdropLoading}
        handleOk={handleOk}
        handleCancel={() =>
          setModalState({
            ...modalState,
            modalNewAirdrop: false,
          })
        }
      />
      <EditInfoModal
        status={infoState.status}
        airdropId={infoState.airdropId}
        open={modalState.modalEditInfo}
        reFetch={refetchInfo}
        handleCancel={() =>
          setModalState({
            ...modalState,
            modalEditInfo: false,
          })
        }
      />
    </div>
  );
};

const statusOptions: { value: IStatus; label: string }[] = [
  { value: 'default', label: 'Default' },
  { value: 'progress', label: 'Progress' },
  { value: 'upcoming', label: 'Upcoming' },
  { value: 'end', label: 'End' },
];

const activeOptions: { value: IActive; label: string }[] = [
  { value: 'default', label: 'Default' },
  { value: 'active', label: 'Active' },
  { value: 'inactive', label: 'Tufn off' },
];

export default AirdropsPage;
