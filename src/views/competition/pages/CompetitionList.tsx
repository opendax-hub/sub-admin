import { APP_BASE_URL } from '@/constants';
import {
  COMPETITION_LIST,
  COMPETITION_TYPES,
  PAGE_SIZE,
} from '@/hooks/competition/constants';
import { useDeleteCompetitionDetail } from '@/hooks/competition/handleCompetition/useDeleteCompetition';
import { useFetchCompetitionList } from '@/hooks/competition/handleCompetition/useFetchCompetitionList';
import {
  Competition,
  CompetitionStatus,
  CompetitionType,
} from '@/hooks/competition/types';
import { currenciesState } from '@/recoils';
import {
  Button,
  DatePicker,
  Dropdown,
  Menu,
  notification,
  Popconfirm,
  Radio,
  Select,
  Table,
} from 'antd';
import BigNumber from 'bignumber.js';
import { Moment } from 'moment';
import { useState } from 'react';
import { useQueryClient } from 'react-query';
import useAppNavigate from 'hooks/navigate/useAppNavigate';
import { useRecoilValue } from 'recoil';

export function CompetitionList() {
  const navigate = useAppNavigate();
  const queryClient = useQueryClient();
  const currencies = useRecoilValue(currenciesState);

  const [page, setPage] = useState(1);
  const [endDate, setEndDate] = useState<Moment | null>();
  const [startDate, setStartDate] = useState<Moment | null>();
  const [currencyId, setCurrencyId] = useState<string | undefined>(undefined);
  const [type, setType] = useState<CompetitionType | undefined>(undefined);
  const [competitionStatus, setCompetitionStatus] = useState<
    CompetitionStatus | undefined
  >(undefined);

  function clearFilter() {
    setCurrencyId(undefined);
    setType(undefined);
    setStartDate(null);
    setEndDate(null);
    setCompetitionStatus(undefined);
  }

  const { data, status } = useFetchCompetitionList({
    page,
    pageSize: PAGE_SIZE,
    type,
    currencyId,
    startDate: startDate?.toISOString(),
    endDate: endDate?.toISOString().slice(0, 10),
    status: competitionStatus,
  });
  const { mutate: deleteCompetitionMutate } = useDeleteCompetitionDetail();
  const currentDate = new Date();

  const competitions = (data?.data.competitions || []).map(
    (competition: Competition) => {
      const ableToAward = new Date(competition.endDate) < currentDate;
      return {
        ...competition,
        startDate: new Date(competition.startDate).toLocaleDateString(),
        endDate: new Date(competition.endDate).toLocaleDateString(),
        action: (
          <div className='w-40'>
            <Dropdown
              overlay={
                <Menu>
                  <Menu.Item
                    key='detail'
                    onClick={() =>
                      navigate(
                        `/${APP_BASE_URL}/competitions/detail/${competition.id}`,
                        { state: 'Competition Detail' }
                      )
                    }
                  >
                    Detail
                  </Menu.Item>
                  <Menu.Item
                    key='ranking'
                    onClick={() =>
                      navigate(
                        `/${APP_BASE_URL}/competitions/ranking/${competition.id}`,
                        { state: 'Competition Ranking Detail' }
                      )
                    }
                  >
                    Ranking
                  </Menu.Item>
                  <Menu.Item
                    key='award'
                    disabled={!ableToAward}
                    onClick={() => {
                      if (ableToAward)
                        navigate(
                          `/${APP_BASE_URL}/competitions/award/${competition.id}`,
                          { state: 'Competition Award' }
                        );
                    }}
                  >
                    Award
                  </Menu.Item>
                </Menu>
              }
              trigger={['click']}
            >
              <div className='text-blue-500 cursor-pointer inline-block'>
                Actions ▼
              </div>
            </Dropdown>
            <div
              onClick={() =>
                navigate(
                  `/${APP_BASE_URL}/competitions/edit/${competition.id}`,
                  { state: 'Competition Edit' }
                )
              }
              className='text-yellow-500 cursor-pointer inline-block ml-4'
            >
              Edit
            </div>
            <Popconfirm
              placement='topRight'
              title={`Are you sure to delete ${competition.currencyId.toUpperCase()}?`}
              okText='Yes'
              onConfirm={() =>
                deleteCompetitionMutate(competition.id, {
                  onSuccess() {
                    notification.success({
                      message: 'Operation success',
                    });
                  },
                  onError() {
                    notification.error({
                      message: 'Operation failed',
                    });
                  },
                })
              }
            >
              <div className='text-red-500 cursor-pointer inline-block ml-4'>
                Delete
              </div>
            </Popconfirm>
          </div>
        ),
      };
    }
  );

  const columns = [
    { title: 'ID', dataIndex: 'id', rowScope: 'row' },
    { title: 'Currency ID', dataIndex: 'currencyId', rowScope: 'row' },
    {
      title: 'Reward currency',
      dataIndex: 'rewardCurrencyId',
      rowScope: 'row',
    },
    { title: 'Title', dataIndex: 'title', rowScope: 'row' },
    { title: 'Type', dataIndex: 'type', rowScope: 'row' },
    { title: 'Start date', dataIndex: 'startDate', rowScope: 'row' },
    { title: 'End date', dataIndex: 'endDate', rowScope: 'row' },
    { title: 'Action', dataIndex: 'action', rowScope: 'row' },
  ];

  return (
    <>
      <div
        style={{
          marginBottom: 16,
          display: 'flex',
          justifyContent: 'space-between',
          width: 1400,
        }}
      >
        <div style={{ fontSize: 20, fontWeight: 'bold' }}>Filter:</div>
        <div>
          <div>Currency ID</div>
          <Select
            onChange={(value) => setCurrencyId(value)}
            placeholder={'Select currency'}
            style={{ width: 200 }}
            value={currencyId}
            showSearch
            allowClear
          >
            {currencies.map((currency) => (
              <Select.Option key={currency.id} value={currency.id}>
                {currency.id.toUpperCase()}
              </Select.Option>
            ))}
          </Select>
        </div>
        <div>
          <div>Competition Type</div>
          <Select
            onChange={(value) => setType(value as CompetitionType)}
            placeholder={'Select type'}
            style={{ width: 200 }}
            value={type}
            allowClear
          >
            {COMPETITION_TYPES.map((type) => (
              <Select.Option key={type} value={type}>
                {type}
              </Select.Option>
            ))}
          </Select>
        </div>
        <div>
          <div>Start date</div>
          <DatePicker
            value={startDate}
            placeholder='Select start date'
            onChange={(value) => setStartDate(value)}
          />
        </div>
        <div>
          <div>End date</div>
          <DatePicker
            value={endDate}
            placeholder='Select end date'
            onChange={(value) => setEndDate(value)}
          />
        </div>
        <div>
          <div>Status</div>
          <Radio.Group
            value={competitionStatus}
            onChange={(e) => {
              setCompetitionStatus(e.target.value as CompetitionStatus);
            }}
          >
            <Radio.Button style={{ color: '#cb7f14' }} value={'UPCOMING'}>
              Upcoming
            </Radio.Button>
            <Radio.Button style={{ color: '#32CD32' }} value={'RUNNING'}>
              Running
            </Radio.Button>
            <Radio.Button style={{ color: '#FF0000' }} value={'ENDED'}>
              Ended
            </Radio.Button>
          </Radio.Group>
        </div>
        <div
          style={{
            display: 'flex',
            alignItems: 'flex-end',
            justifyContent: 'space-between',
            width: 235,
          }}
        >
          <Button onClick={clearFilter} type='default'>
            Clear filter
          </Button>
          <Button
            onClick={() => queryClient.invalidateQueries(COMPETITION_LIST)}
            type='primary'
          >
            Force refetch list
          </Button>
        </div>
      </div>
      <Table
        columns={columns}
        loading={status === 'loading'}
        dataSource={competitions}
        pagination={{ total: data?.data.totalItemCount, pageSize: PAGE_SIZE }}
        onChange={(pagination) => {
          if (pagination.current) setPage(pagination.current);
        }}
      />
    </>
  );
}
