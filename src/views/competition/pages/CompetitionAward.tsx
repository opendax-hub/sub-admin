import { useFetchCompetitionDetail } from '@/hooks/competition/handleCompetition/useFetchCompetitionDetail';
import { useTransferAwardCompetition } from '@/hooks/competition/handleCompetition/useTransferAwardCompetition';
import { Award, History } from '@/hooks/competition/types';
import { Button, Checkbox, notification, Popconfirm, Table } from 'antd';
import BigNumber from 'bignumber.js';
import { keyBy, toNumber } from 'lodash';
import { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { ArrowLeftOutlined } from '@ant-design/icons';
import { useFetchHistory } from '@/hooks/competition/handleCompetition/useFetchHistory';
import useAppNavigate from '@/hooks/navigate/useAppNavigate';

export function CompetitionAward() {
  const navigate = useAppNavigate();
  const { competitionId } = useParams();

  const [checked, setChecked] = useState<boolean[]>([]);

  const { data: memberListData, isLoading: isLoadingMemberList } =
    useFetchHistory({ competitionId: competitionId ?? '' });
  const { data: competitionData, isLoading: isLoadingCompetition } =
    useFetchCompetitionDetail({ competitionId: competitionId ?? '' });
  const { mutate: transferAwardMutate } = useTransferAwardCompetition(
    competitionId ?? ''
  );
  const rankingMembers = memberListData?.data.histories || [];
  const competitionAwards = competitionData?.data.awards || ([] as Award[]);

  useEffect(() => {
    setChecked(rankingMembers.map(() => false));
  }, [rankingMembers, competitionData?.data.awards]);

  function handleCheck(index: number) {
    const newChecked = checked.map((value, i) =>
      i === index ? !value : value
    );
    setChecked(newChecked);
  }

  function handleCheckAll() {
    setChecked(rankingMembers.map(() => true));
  }

  function handleUncheckAll() {
    setChecked(rankingMembers.map(() => false));
  }

  function handleTransfer() {
    const selectedMembers = rankingMembers.filter((_, index) => checked[index]);
    const selectedAwards = competitionAwards.filter(
      (_, index) => checked[index]
    );
    transferAwardMutate(
      {
        awards: selectedMembers.map((member, index) => ({
          memberId: toNumber(member.memberId),
        })),
      },
      {
        onSuccess() {
          notification.success({
            message: 'Operation success',
          });
          navigate(-1);
        },
        onError() {
          notification.error({
            message: 'Operation failed',
          });
        },
      }
    );
  }

  const tableContents = rankingMembers.map(
    (rankingMember: History, index: number) => ({
      ...rankingMember,
      prize: rankingMember.prize + ' ' + rankingMember.rewardCurrencyId.toUpperCase(),
      confirm: (
        <Checkbox
          checked={checked[index]}
          onChange={() => handleCheck(index)}
        />
      ),
      isSent: rankingMember.isSent ? (
        <div style={{ color: '#ff0000ff' }}>Yes</div>
      ) : (
        <div style={{ color: '#00bb2fff' }}>No</div>
      ),
      sentAt: rankingMember.isSent
        ? new Date(rankingMember.updatedAt).toLocaleDateString()
        : 'N/A',
    })
  );

  const columns = [
    { title: 'Rank', dataIndex: 'rank', rowScope: 'row' },
    { title: 'Member ID', dataIndex: 'memberId', rowScope: 'row' },
    { title: 'UID', dataIndex: 'uid', rowScope: 'row' },
    { title: 'Email', dataIndex: 'email', rowScope: 'row' },
    { title: 'Is sent', dataIndex: 'isSent', rowScope: 'row' },
    { title: 'Sent at', dataIndex: 'sentAt', rowScope: 'row' },
    { title: 'Prize', dataIndex: 'prize', rowScope: 'row' },
    { title: 'Confirmation', dataIndex: 'confirm', rowScope: 'row' },
  ];

  return (
    <>
      <div
        style={{
          display: 'flex',
          justifyContent: 'flex-end',
          marginBottom: 16,
        }}
      >
        <ArrowLeftOutlined
          style={{ display: 'block', marginRight: 'auto', marginTop: 12 }}
          onClick={() => navigate(-1)}
        />
        <Button
          style={{ marginLeft: 16 }}
          type='default'
          onClick={handleUncheckAll}
        >
          Uncheck All
        </Button>
        <Button
          style={{ marginLeft: 16 }}
          type='primary'
          onClick={handleCheckAll}
        >
          Check All
        </Button>
      </div>
      <Table
        columns={columns}
        dataSource={tableContents}
        loading={isLoadingMemberList || isLoadingCompetition}
        pagination={false}
      />
      <div
        style={{
          display: 'flex',
          justifyContent: 'flex-end',
          margin: '16px 0',
        }}
      >
        <Popconfirm
          title='Are you sure to transfer prize to selected members?'
          onConfirm={handleTransfer}
          okText='Yes'
          placement='topLeft'
        >
          <Button type='primary' style={{ marginLeft: 16 }}>
            Transfer
          </Button>
        </Popconfirm>
      </div>
    </>
  );
}
