import { HISTORY_PAGE_SIZE } from "@/hooks/competition/constants";
import { useFetchCompetitionAwardHistory } from "@/hooks/competition/handleCompetition/useFetchAwardHistory";
import { Table } from "antd";
import { useState } from "react";

export function CompetitionAwardHistory() {
    const [page, setPage] = useState(1);

    const { data, status } = useFetchCompetitionAwardHistory({ page, pageSize: HISTORY_PAGE_SIZE });
    const histories = data?.data.histories.map((history) => ({
        ...history,
        isSent: history.isSent ? (<div className="text-green-500">Yes</div>) : (<div className="text-red-500">No</div>),
        createdAt: new Date(history.createdAt).toLocaleDateString(),
        sentAt: history.isSent ? new Date(history.updatedAt).toLocaleDateString() : (<div className="text-red-500">Not sent</div>),
    }))

    const columns = [
        { title: 'ID', dataIndex: 'id', rowScope: 'row', },
        { title: 'Competition ID', dataIndex: 'competitionId', rowScope: 'row', },
        { title: 'Member Id', dataIndex: 'memberId', rowScope: 'row', },
        { title: 'UID', dataIndex: 'uid', rowScope: 'row', },
        { title: 'Email', dataIndex: 'email', rowScope: 'row', },
        { title: 'Created At', dataIndex: 'createdAt', rowScope: 'row', },
        { title: 'Prize', dataIndex: 'prize', rowScope: 'row', },
        { title: 'Award currency', dataIndex: 'awardCurrency', rowScope: 'row', },
        { title: 'Is sent', dataIndex: 'isSent', rowScope: 'row', },
        { title: 'Sent at', dataIndex: 'sentAt', rowScope: 'row', },
    ];

    return <Table
        columns={columns}
        loading={status === 'loading'}
        dataSource={histories}
        pagination={{ total: data?.data.totalItemCount, pageSize: HISTORY_PAGE_SIZE }}
        onChange={(pagination) => {
            if (pagination.current) setPage(pagination.current);
        }}
    />
}