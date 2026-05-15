import React from 'react';

interface PaginationProps {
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
    isLoading?: boolean;
}

const Pagination: React.FC<PaginationProps> = ({
    canPreviousPage,
    canNextPage,
    pageCount,
    pageIndex,
    pageSize,
    gotoPage,
    nextPage,
    previousPage,
    setPageSize,
    isLoading = false,
}) => {

    return (
        <div className='flex items-center justify-center gap-2 py-4'>
            <button 
                onClick={() => gotoPage(0)} 
                disabled={!canPreviousPage || isLoading}
                className='px-3 py-1 rounded-md border border-gray-300 bg-white text-gray-700 hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed'
            >
                {'<<'}
            </button>
            <button 
                onClick={() => previousPage()} 
                disabled={!canPreviousPage || isLoading}
                className='px-3 py-1 rounded-md border border-gray-300 bg-white text-gray-700 hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed'
            >
                {'<'}
            </button>
            <span className='text-sm text-gray-700'>
                {'Page'}{' '}
                <strong>
                    {pageIndex + 1} of {pageCount}
                </strong>
            </span>
            <button 
                onClick={() => nextPage()} 
                disabled={!canNextPage || isLoading}
                className='px-3 py-1 rounded-md border border-gray-300 bg-white text-gray-700 hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed'
            >
                {'>'}
            </button>
            <button 
                onClick={() => gotoPage(pageCount - 1)} 
                disabled={!canNextPage || isLoading}
                className='px-3 py-1 rounded-md border border-gray-300 bg-white text-gray-700 hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed'
            >
                {'>>'}
            </button>
            <select
                value={pageSize}
                onChange={e => setPageSize(Number(e.target.value))}
                disabled={isLoading}
                className='px-3 py-1 rounded-md border border-gray-300 bg-white text-gray-700 hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed'
            >
                {[10, 20, 30, 40, 50].map(size => (
                    <option key={size} value={size}>
                        {'Show'} {size}
                    </option>
                ))}
            </select>
        </div>
    );
};

export default Pagination; 
