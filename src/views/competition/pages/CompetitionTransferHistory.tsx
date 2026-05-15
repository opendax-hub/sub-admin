import { HISTORY_PAGE_SIZE } from "@/hooks/competition/constants";
import { useFetchCompetitionTransferHistory } from "@/hooks/competition/handleCompetition/useFetchTransferHistory";
import { Table } from "antd";
import { useState } from "react";

export function CompetitionTransferHistory() {
    const [page, setPage] = useState(1);

    const { data, status } = useFetchCompetitionTransferHistory({ page, pageSize: HISTORY_PAGE_SIZE });
    const histories = data?.data.histories.map((history) => ({
        ...history,
        createdAt: new Date(history.createdAt).toLocaleDateString(),
    }));

    const columns = [
        { title: 'ID', dataIndex: 'id', rowScope: 'row', },
        { title: 'Competition ID', dataIndex: 'competitionId', rowScope: 'row', },
        { title: 'Member Id', dataIndex: 'memberId', rowScope: 'row', },
        { title: 'UID', dataIndex: 'uid', rowScope: 'row', },
        { title: 'Email', dataIndex: 'email', rowScope: 'row', },
        { title: 'Transfered at', dataIndex: 'createdAt', rowScope: 'row', },
        { title: 'Prize', dataIndex: 'prize', rowScope: 'row', },
        { title: 'Award currency', dataIndex: 'rewardCurrencyId', rowScope: 'row', },
    ];

    return (
        <>
            <Table
                columns={columns}
                loading={status === 'loading'}
                dataSource={histories}
                pagination={{ total: data?.data.totalItemCount, pageSize: HISTORY_PAGE_SIZE }}
                onChange={(pagination) => {
                    if (pagination.current) setPage(pagination.current);
                }}
            />
        </>
    )

}