import { useGetArticleTagList } from '@/hooks/announcement/tags/useGetArticleList';
import { Button, Input, notification, Popconfirm, Space, Table } from 'antd';
import React, { useCallback } from 'react';
import ModalMutionTag from '../containers/ModalMutionTag';
import { ArticleTag } from '@/hooks/announcement/types/article/tags';
import { BsSearch } from 'react-icons/bs';
import { BiAddToQueue, BiRefresh } from 'react-icons/bi';
import { useDeleteArticleTag } from '@/hooks/announcement/tags/useDeleteArticleTag';

const DEFAULT_PAGE_SIZE = 10;
const columns = [
  {
    title: 'Label',
    dataIndex: 'label',
    key: 'label',
  },
  {
    title: 'Action',
    dataIndex: 'action',
    key: 'action',
    width: '20%',
  },
];

interface IModalState {
  visible: boolean;
  status: boolean;
  tag?: ArticleTag;
}

const ArticleTagScreen = () => {
  const { data, isLoading, refetch } = useGetArticleTagList();
  const { mutateAsync: handleDeleteTag } = useDeleteArticleTag();

  const [page, setPage] = React.useState(1);
  const [pageSize, setPageSize] = React.useState(DEFAULT_PAGE_SIZE);
  const [modalState, setModalState] = React.useState<IModalState>({
    visible: false,
    status: false,
    tag: undefined,
  });

  const [searchState, setSearchState] = React.useState<{
    value: string;
    submit: boolean;
  }>({
    value: '',
    submit: false,
  });

  const { value, submit } = searchState;

  const handleCloseModal = useCallback(() => {
    return setModalState({
      visible: false,
      status: false,
      tag: undefined,
    });
  }, []);

  const handleSearch = useCallback(() => {
    setSearchState({
      ...searchState,
      submit: true,
    });
  }, [value, submit]);

  const announcementFirter = React.useMemo(() => {
    if (!searchState.submit) {
      return data;
    }
    return data?.filter((item) =>
      item.label
        ?.toLocaleLowerCase()
        .includes(searchState.value?.toLocaleLowerCase())
    );
  }, [searchState, data]);

  const announcementList = React.useMemo(() => {
    return announcementFirter?.map((item) => {
      return {
        ...item,
        action: (
          <div className='d-flex items-center gap-2 w-max'>
            <Button
              className='btn__update p-2'
              type='default'
              onClick={() => {
                setModalState({
                  visible: true,
                  status: true,
                  tag: item,
                });
              }}
            >
              edit
            </Button>
            <Popconfirm
              title='Delete the task'
              okText='Yes'
              cancelText='No'
              onConfirm={async () => {
                try {
                  await handleDeleteTag(`${item.id}`);
                  refetch();
                  notification.success({ message: 'Delete success' });
                } catch (error) {
                  console.log(error);
                }
              }}
            >
              <Button danger>Delete</Button>
            </Popconfirm>
          </div>
        ),
      };
    });
  }, [announcementFirter, refetch]);

  return (
    <div>
      <div className='d-flex gap-3 items-center justify-between mx-0 my-2 bg-white p-2 rounded-md '>
        <Space direction='horizontal'>
          <Input
            placeholder='Search tags here .....'
            value={value}
            onChange={(e) =>
              setSearchState({
                ...searchState,
                value: e?.target?.value?.toUpperCase(),
              })
            }
            addonAfter={<BsSearch cursor='pointer' onClick={handleSearch} />}
          />
        </Space>
        <div className='d-flex gap-2 justify-content-end w-50'>
          <Button
            type='primary'
            className='d-flex justify-content-center align-items-center'
            onClick={() => {
              setModalState({
                visible: true,
                status: false,
              });
            }}
          >
            <BiAddToQueue fontSize='1.25rem' /> New Task
          </Button>
          <Button
            type='primary'
            className='d-flex justify-content-center align-items-center'
            onClick={handleSearch}
          >
            <BiRefresh fontSize='1.25rem' /> Refresh
          </Button>
        </div>
      </div>
      <Table
        columns={columns}
        dataSource={announcementList || []}
        loading={isLoading}
        pagination={{
          current: page,
          pageSize: pageSize,
          pageSizeOptions: ['5', '10', '20', '50'],
          showSizeChanger: true,
          onChange: (page, pageSize) => {
            setPage(page);
            setPageSize(pageSize);
          },
        }}
      />
      <ModalMutionTag
        actionType={modalState.status}
        onClose={handleCloseModal}
        visible={modalState.visible}
        tag={modalState.tag}
        refetch={refetch}
      />
    </div>
  );
};

export default React.memo(ArticleTagScreen);
