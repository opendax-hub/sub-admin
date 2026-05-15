import React, { useEffect, useMemo, useState } from 'react';
import { Button, Card, Input } from 'antd';
// @ts-ignore
import { useTable, usePagination, useSortBy, Column } from 'react-table';
import { IWithdraw } from '@/hooks/earn/withdraws/types';
import { CustomTable } from '../../shared/components/CustomTable';
import { useGetWallets } from '@/hooks/earn/wallets/useGetWallets';
import { IWallet } from '@/hooks/earn/wallets/types';
import { useNavigate } from 'react-router-dom';
import { APP_BASE_URL } from '@/constants';

const PAGE_SIZE = 10;

const WalletTable: React.FC<{ currency: string }> = ({ currency }) => {
  const navigate = useNavigate();
  const [searchUID, setSearchUID] = useState('');
  const [currentPage, setCurrentPage] = useState(1);
  const [currentLimit, setCurrentLimit] = useState(PAGE_SIZE);

  const { data, isFetching } = useGetWallets({
    limit: currentLimit,
    page: currentPage,
    currency,
    uid: searchUID ?? '',
  });

  const wallets = useMemo(() => data?.data ?? [], [data]);
  const meta = useMemo(
    () => data?.meta ?? { page: 1, limit: 10, total: 0, totalPages: 1 },
    [data]
  );

  const columns = React.useMemo<Column<IWithdraw>[]>(
    () => [
      {
        Header: 'UID',
        accessor: 'uid',
        Cell: ({ row }: { row: { original: IWallet } }) => (
          <div className='flex items-center'>
            <strong>{row.original.uid}</strong>
          </div>
        ),
      },
      {
        Header: 'Balance',
        accessor: 'balance',
      },
      {
        Header: 'Created At',
        accessor: 'createdAt',
      },
      {
        Header: 'Updated At',
        accessor: 'updatedAt',
      },
      {
        Header: 'Actions',
        Cell: ({ row }: { row: { original: IWallet } }) => (
          <div className='flex items-center'>
            <Button
              type='link'
              onClick={() => {
                console.log(row);
                
                navigate(
                  `/${APP_BASE_URL}/earn/withdraws?uid=${row.original.uid}&currency=${row.original.currencyId.toLowerCase()}`
                );
              }}
            >
              Withdraws History
            </Button>
          </div>
        ),
      },
    ],
    [navigate]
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
      data: wallets,
      initialState: {
        pageIndex: (Number(meta?.page) || 1) - 1,
        pageSize: meta?.limit || 10,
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
      <div className='overflow-x-auto mt-3'>
        <Input.Search
          placeholder='Search UID'
          onSearch={(value) => {
            setSearchUID(value);
          }}
        />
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

export default WalletTable;
