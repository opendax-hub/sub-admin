import { RANKING_PAGE_SIZE } from '@/hooks/competition/constants';
import { useFetchCompetitionRankingDetail } from '@/hooks/competition/handleCompetition/useFetchRankingDetail';
import { Table } from 'antd';
import BigNumber from 'bignumber.js';
import { useState } from 'react';
import { useParams } from 'react-router-dom';
import { ArrowLeftOutlined } from '@ant-design/icons';
import useAppNavigate from 'hooks/navigate/useAppNavigate';

export function CompetitionRanking() {
  const navigate = useAppNavigate();

  const [page, setPage] = useState(1);

  const { competitionId } = useParams();
  const { data: rankingResponse, status } = useFetchCompetitionRankingDetail({
    competitionId: competitionId ?? '',
    page: page,
    pageSize: RANKING_PAGE_SIZE,
  });

  const columns = [
    { title: 'Rank', dataIndex: 'rank', rowScope: 'row' },
    { title: 'Volume', dataIndex: 'volume', rowScope: 'row' },
    { title: 'Member ID', dataIndex: 'id', rowScope: 'row' },
    { title: 'UID', dataIndex: 'uid', rowScope: 'row' },
    { title: 'Email', dataIndex: 'email', rowScope: 'row' },
    { title: 'Group', dataIndex: 'group', rowScope: 'row' },
    { title: 'Level', dataIndex: 'level', rowScope: 'row' },
    { title: 'State', dataIndex: 'state', rowScope: 'row' },
  ];

  const tableData = rankingResponse?.data.ranks.map((rank) => ({
    ...rank,
    volume: new BigNumber(rank.volume).toString(),
  }));

  return (
    <>
      <div className='mb-4'>
        <ArrowLeftOutlined onClick={() => navigate(-1)} />
      </div>
      <Table
        columns={columns}
        loading={status === 'loading'}
        dataSource={tableData ?? []}
        pagination={{
          total: rankingResponse?.data.totalItemCount,
          pageSize: RANKING_PAGE_SIZE,
        }}
        onChange={(pagination) => {
          if (pagination.current) setPage(pagination.current);
        }}
      />
    </>
  );
}
