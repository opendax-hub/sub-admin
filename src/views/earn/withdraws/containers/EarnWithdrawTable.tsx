import React, { useCallback, useEffect, useMemo, useState } from 'react';
import { Card, Radio } from 'antd';
// @ts-ignore
import { useTable, usePagination, useSortBy, Column } from 'react-table';
import { useGetWithdraws } from '@/hooks/earn/withdraws/useGetWithdraws';
import { IWithdraw, WithdrawStatus } from '@/hooks/earn/withdraws/types';
import { CustomTable } from '../../shared/components/CustomTable';

const withdrawStatuses = [
  { label: 'Pending', value: 'pending' },
  { label: 'Processed', value: 'processed' },
  { label: 'Denied', value: 'denied' },
];

interface IWithdrawsParams {
  currency: string;
  uid: string;
}

const EarnWithdrawTable: React.FC<IWithdrawsParams> = ({ currency, uid }) => {
  const [currentPage, setCurrentPage] = useState(1);
  const [currentLimit, setCurrentLimit] = useState(5);
  const [filterStatus, setFilterStatus] = useState<WithdrawStatus | null>(null);

  const { data, isFetching } = useGetWithdraws({
    limit: currentLimit,
    page: currentPage,
    currency,
    uid,
    status: filterStatus,
  });

  const onSelectFilterStatus = useCallback((value: WithdrawStatus | null) => {
    setFilterStatus(value);
  }, []);

  const withdraws = useMemo(() => data?.data ?? [], [data]);
  const meta = useMemo(
    () => data?.meta ?? { page: 1, limit: 5, total: 0, totalPages: 1 },
    [data]
  );

  const getStatusColor = useCallback((status: WithdrawStatus) => {
    if (status === 'pending') return 'text-yellow-500';
    if (status === 'processed') return 'text-green-500';
    if (status === 'denied') return 'text-red-500';
    return 'text-yellow-500';
  }, []);

  const getStatusText = useCallback((status: WithdrawStatus) => {
    if (status === 'pending') return 'Pending';
    if (status === 'processed') return 'Done';
    if (status === 'denied') return 'Denied';
    return status;
  }, []);

  const getErrorText = useCallback((error: string) => {
    switch (error) {
      case 'NOT_ENOUGH_HOST_BALANCE':
        return 'Not enough host balance';
      case 'NOT_ENOUGH_SPOT_BALANCE':
        return 'Not enough spot balance';
      case 'NOT_ENOUGH_EARN_BALANCE':
        return 'Not enough earn balance';
      case 'PRODUCT_NOT_FOUND':
        return 'Product not found';
      default:
        return error;
    }
  }, []);

  const columns = React.useMemo<Column<IWithdraw>[]>(
    () => [
      {
        Header: 'UID',
        accessor: 'uid',
        Cell: ({ row }: { row: { original: IWithdraw } }) => (
          <div className='flex items-center'>
            <strong>{row.original.uid}</strong>
          </div>
        ),
      },
      {
        Header: 'Date',
        accessor: 'date',
        Cell: ({ row }: { row: { original: IWithdraw } }) => (
          <div className='flex flex-col'>
            <div>{row.original.date}</div>
            <div className='text-gray-500 text-sm'>{row.original.duration}</div>
          </div>
        ),
      },

      {
        Header: 'Coin',
        accessor: 'coin',
        Cell: ({ row }: { row: { original: IWithdraw } }) => (
          <div className='flex items-center'>
            <img
              src={row.original.icon_url}
              alt={row.original.coin}
              className='w-8 h-8'
            />
            <span className='ml-3'>{row.original.coin}</span>
          </div>
        ),
      },

      {
        Header: 'Amount',
        Cell: ({ row }: { row: { original: IWithdraw } }) =>
          <div className='flex flex-col'>
            <div>
              {row.original.amount} {row.original.coin}
            </div>
            <div className='text-gray-500 text-sm'>
              ~${row.original.usdt_amount}
            </div>
          </div>
      },
      {
        Header: 'Status',
        accessor: 'status',
        Cell: ({ row }: { row: { original: IWithdraw } }) => (
          <>
            <div className={getStatusColor(row.original.status)}>
              {getStatusText(row.original.status)}
            </div>
            {row.original.error && (
              <div className='text-gray-500 text-sm'>
                {getErrorText(row.original.error)}
              </div>
            )}
          </>
        ),
      },
    ],
    [getStatusColor, getStatusText, getErrorText]
  );

  const {
    getTableProps,
    getTableBodyProps,
    headerGroups,
    page,
    prepareRow,
    canPreviousPage,
    canNextPage,
    pageOptions,
    pageCount,
    gotoPage,
    nextPage,
    previousPage,
    setPageSize,
    state: { pageIndex, pageSize },
  } = useTable(
    {
      columns,
      data: withdraws,
      initialState: {
        pageIndex: (Number(meta?.page) || 1) - 1,
        pageSize: meta?.limit || 5,
      },
      manualPagination: true,
      pageCount: meta?.totalPages || 1,
    },
    useSortBy,
    usePagination
  );

  useEffect(() => {
    setCurrentPage(pageIndex + 1);
    setCurrentLimit(pageSize);
  }, [pageIndex, pageSize]);

  return (
    <Card
      loading={isFetching}
      className='w-full overflow-hidden rounded-lg shadow'
    >
      <Radio.Group
        options={withdrawStatuses}
        optionType='button'
        buttonStyle='solid'
        onChange={(e) => onSelectFilterStatus(e.target.value || null)}
        value={filterStatus}
      />
      <div className='overflow-x-auto mt-3'>
        <CustomTable
          columns={columns}
          getTableProps={getTableProps}
          getTableBodyProps={getTableBodyProps}
          headerGroups={headerGroups}
          page={page}
          prepareRow={prepareRow}
          isLoading={isFetching}
          canPreviousPage={canPreviousPage}
          canNextPage={canNextPage}
          pageOptions={pageOptions}
          pageCount={pageCount}
          gotoPage={gotoPage}
          nextPage={nextPage}
          previousPage={previousPage}
          setPageSize={setPageSize}
          pageIndex={pageIndex}
          pageSize={pageSize}
        />
      </div>
    </Card>
  );
};

export default EarnWithdrawTable;
