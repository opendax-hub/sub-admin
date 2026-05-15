import React from 'react';
import AppLink from 'components/appLink';
import { Button, Table, Tag } from 'antd';
import styled from 'styled-components';
import { useFetchArticleList } from 'hooks';
import moment from 'moment';
import { IArticletranslation } from '@/hooks/announcement/types';

export const AnnoucementListStyles = styled.div`
  .redirect__to__create {
    margin-bottom: 40px;
    .create {
      text-decoration: none;
    }
  }

  .ant-table-cell {
    .btn__update {
      a {
        text-decoration: none;
      }
    }
  }
`;

const DEFAULT_PAGE_SIZE = 10;

export default function ArticleList() {
  const columns = [
    {
      title: 'Photo',
      dataIndex: 'photo_url',
      key: 'photo_url',
      render: (photo_url: string) => (
        <img src={photo_url} alt='' width={200} height={100} />
      ),
    },
    {
      title: 'Headline',
      dataIndex: 'translations',
      key: 'translations',
      render: (transition: IArticletranslation[]) => {
        return (
          <>
            {transition.map((item) => (
              <div className='d-flex items-center gap-2' key={item.language}>
                <div className='font-bold'>{item.language}</div>
                <div>{item.headline}</div>
              </div>
            ))}
          </>
        );
      },
    },
    {
      title: 'State',
      dataIndex: 'state',
      key: 'state',
      render: (active: string) => {
        let color = active === '1' ? 'green' : 'geekblue';
        let tag = active === '1' ? 'Published' : 'Draft';
        return (
          <Tag color={color} key={tag}>
            {tag.toUpperCase()}
          </Tag>
        );
      },
    },
    {
      title: 'Created At',
      dataIndex: 'created_at',
      key: 'created_at',
      render: (created_at: string) => {
        return moment(new Date(created_at)).format('DD/MM/yyyy hh:mm');
      },
    },
    {
      title: 'Action',
      dataIndex: 'action',
      key: 'action',
    },
  ];

  const [page, setPage] = React.useState(1);
  const [pageSize, setPageSize] = React.useState(DEFAULT_PAGE_SIZE);
  const loading = false;

  const { data } = useFetchArticleList();
  const { announcement_list } = data || { announcement_list: [] };
  const announcementList = announcement_list.map((announcement) => {
    return {
      ...announcement,
      action: (
        <Button className='btn__update' type='primary'>
          <AppLink to={`./announcement/article/detail/${announcement.id}`}>
            Update
          </AppLink>
        </Button>
      ),
    };
  });
  const renderAnnouncementList = () => {
    return (
      <React.Fragment>
        <Table
          columns={columns}
          dataSource={announcementList}
          loading={loading}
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
      </React.Fragment>
    );
  };
  return (
    <AnnoucementListStyles>{renderAnnouncementList()}</AnnoucementListStyles>
  );
}
