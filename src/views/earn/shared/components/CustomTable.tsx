import { Spin } from 'antd';
import React from 'react';
import Pagination from './Pagination';

interface TableSpinnerProps {
  show: boolean;
  colSpan: number;
}

const TableSpinner: React.FC<TableSpinnerProps> = ({ show, colSpan }) => {
  if (!show) return null;

  return (
    <tr>
      <td colSpan={colSpan} className='text-center'>
        <Spin />
      </td>
    </tr>
  );
};

interface TableProps {
  headerGroups: any;
  getTableProps: any;
  getTableBodyProps: any;
  page: any;
  prepareRow: any;
  isLoading: boolean;
  columns: any;
  canPreviousPage: boolean;
  canNextPage: boolean;
  pageOptions: number[];
  pageCount: number;
  pageIndex: number;
  pageSize: number;
  gotoPage: (updater: number | ((pageIndex: number) => number)) => void;
  nextPage: () => void;
  previousPage: () => void;
  setPageSize: (pageSize: number) => void;
}
export const CustomTable: React.FC<TableProps> = ({
  headerGroups,
  getTableProps,
  getTableBodyProps,
  page,
  prepareRow,
  isLoading,
  columns,
  canPreviousPage,
  canNextPage,
  pageCount,
  pageIndex,
  pageSize,
  gotoPage,
  nextPage,
  previousPage,
  setPageSize,
  pageOptions,
}) => {
  return (
    <>
      <div className='overflow-x-auto mt-3'>
        <table
          {...getTableProps()}
          className='min-w-full divide-y divide-gray-200'
        >
          <thead className='bg-gray-50'>
            {headerGroups.map((headerGroup: any) => (
              <tr {...headerGroup.getHeaderGroupProps()}>
                {headerGroup.headers.map((column: any) => (
                  <th
                    {...column.getHeaderProps(column.getSortByToggleProps())}
                    className='px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider cursor-pointer hover:bg-gray-100'
                  >
                    <div className='flex items-center space-x-1'>
                      <span>{column.render('Header')}</span>
                      <span>
                        {column.isSorted
                          ? column.isSortedDesc
                            ? ' 🔽'
                            : ' 🔼'
                          : ''}
                      </span>
                    </div>
                  </th>
                ))}
              </tr>
            ))}
          </thead>
          <tbody
            {...getTableBodyProps()}
            className='bg-white divide-y divide-gray-200'
          >
            {page.map((row: any) => {
              prepareRow(row);

              return (
                <tr {...row.getRowProps()} className='hover:bg-gray-50'>
                  {row.cells.map((cell: any) => (
                    <td
                      {...cell.getCellProps()}
                      className='px-6 py-4 whitespace-nowrap'
                    >
                      {cell.render('Cell')}
                    </td>
                  ))}
                </tr>
              );
            })}
            <TableSpinner show={isLoading} colSpan={columns.length} />
          </tbody>
        </table>
        <Pagination
          canPreviousPage={canPreviousPage}
          canNextPage={canNextPage}
          pageOptions={pageOptions}
          pageCount={pageCount}
          pageIndex={pageIndex}
          pageSize={pageSize}
          gotoPage={gotoPage}
          nextPage={nextPage}
          previousPage={previousPage}
          setPageSize={setPageSize}
        />
      </div>
    </>
  );
};
