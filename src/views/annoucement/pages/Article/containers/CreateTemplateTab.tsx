//@ts-nocheck

import { useCreateArticle } from '@/hooks';
import { useGetArticleTagList } from '@/hooks/announcement/tags/useGetArticleList';
import { IArticletranslation } from '@/hooks/announcement/types';
import {
  mapDelistingTemplate,
  mapMaintenanceTemplate,
  mapNewLisingTemplate,
} from '@/views/email/utils/mapTemplate';
import { FileTextOutlined } from '@ant-design/icons';
import { Button, Form, Input, Select, notification } from 'antd';
import React, { useState } from 'react';
import AnnouncementFormDelisting from '../components/AnnouncementFormDelisting';
import AnnouncementFormNewListing from '../components/AnnouncementFormNewListing';
import { AnnoucementCreateStyles, AnnouncementSidebarKey } from '../constants';
import {
  AnnouncementState,
  initDelistingContent,
  initMaintenanceContent,
  initNewListingContent,
} from '../types';
import AnnouncementFormMaintenance from '../components/AnnouncementFormMaintenance';

const { Option } = Select;

const initannouncementState: AnnouncementState = {
  announcement: {
    state: false,
    priority: 1,
    photo_url: '',
    thumbnail_url: '',
    category: AnnouncementSidebarKey.NEW_LISTINGS,
    name: '',
  },
  contentState: {
    [AnnouncementSidebarKey.NEW_LISTINGS]: initNewListingContent,
    [AnnouncementSidebarKey.DELISTINGS]: initDelistingContent,
    [AnnouncementSidebarKey.MAINTENANCE_NEWS]: initMaintenanceContent,
  },
  tag: [],
};

export default function CreateTemplateTab() {
  const { data: TagList, isLoading } = useGetArticleTagList();
  const mutation = useCreateArticle();
  const [state, setState] = useState<AnnouncementState>(initannouncementState);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setState((prevState) => ({
      ...prevState,
      announcement: {
        ...prevState.announcement,
        [name]: value,
      },
    }));
  };

  const handleCategoryChange = (value: AnnouncementSidebarKey) => {
    setState((prevState) => ({
      ...prevState,
      announcement: {
        ...prevState.announcement,
        category: value,
      },
    }));
  };

  const handleTagChange = (value: string[]) => {
    setState((prevState) => ({
      ...prevState,
      tag: value,
    }));
  };

  const setChangeKey = (key: string, value: any) => {
    setState((prevState) => ({
      ...prevState,
      contentState: {
        ...prevState.contentState,
        [state.announcement.category]: {
          ...prevState.contentState[
            state.announcement.category as keyof typeof prevState.contentState
          ],
          [key]: value,
        },
      },
    }));
  };

  const formatDataForSubmission = (isPublished: boolean) => {
    const { announcement } = state;
    let translations: IArticletranslation[] = [];

    if (announcement.category === AnnouncementSidebarKey.NEW_LISTINGS) {
      translations = mapNewLisingTemplate(
        AnnouncementSidebarKey.NEW_LISTINGS,
        state.contentState[AnnouncementSidebarKey.NEW_LISTINGS]
      );
    }

    if (announcement.category === AnnouncementSidebarKey.DELISTINGS) {
      translations = mapDelistingTemplate(
        AnnouncementSidebarKey.DELISTINGS,
        state.contentState[AnnouncementSidebarKey.DELISTINGS]
      );
    }

    if (announcement.category === AnnouncementSidebarKey.MAINTENANCE_NEWS) {
      translations = mapMaintenanceTemplate(
        AnnouncementSidebarKey.MAINTENANCE_NEWS,
        state.contentState[AnnouncementSidebarKey.MAINTENANCE_NEWS]
      );
    }

    const initState = {
      ...announcement,
      tags: JSON.stringify(state.tag) || '[]',
      state: isPublished,
      translations,
    };

    mutation.mutateAsync(
      {
        ...initState,
      },
      {
        onSuccess: () => {
          notification.success({
            message: 'Form submitted successfully',
          });
        },
      }
    );
  };

  const renderTemplate = () => {
    switch (state.announcement.category) {
      case AnnouncementSidebarKey.NEW_LISTINGS:
        return (
          <AnnouncementFormNewListing
            contentState={
              state.contentState[AnnouncementSidebarKey.NEW_LISTINGS]
            }
            setChangeKey={setChangeKey}
          />
        );
      case AnnouncementSidebarKey.DELISTINGS:
        return (
          <AnnouncementFormDelisting
            contentState={state.contentState[AnnouncementSidebarKey.DELISTINGS]}
            setChangeKey={setChangeKey}
          />
        );
      case AnnouncementSidebarKey.MAINTENANCE_NEWS:
        return (
          <AnnouncementFormMaintenance
            contentState={
              state.contentState[AnnouncementSidebarKey.MAINTENANCE_NEWS]
            }
            setChangeKey={setChangeKey}
          />
        );

      default:
        return null;
    }
  };

  return (
    <AnnoucementCreateStyles>
      <div className='bg-white p-2 mb-2 w-100 d-flex align-items-center justify-content-between'>
        <h2>Article</h2>
        <div className='d-flex items-center gap-2'>
          <Button
            icon={<FileTextOutlined />}
            onClick={() => formatDataForSubmission(false)}
            className='bg-green-300'
          >
            Draft
          </Button>
          <Button
            type='primary'
            icon={<FileTextOutlined />}
            onClick={() => formatDataForSubmission(true)}
          >
            Public
          </Button>
        </div>
      </div>
      <div className='bg-white p-4 border-4'>
        <Form layout='vertical'>
          <Form.Item label='Category'>
            <Select
              value={state.announcement.category}
              onChange={handleCategoryChange}
            >
              {Object.values(AnnouncementSidebarKey).map((key) => (
                <Option key={key} value={key}>
                  {key.replace(/-/g, ' ')?.toUpperCase()}
                </Option>
              ))}
            </Select>
          </Form.Item>
          <Form.Item name='tag' label='Tags'>
            <Select
              mode='multiple'
              onChange={handleTagChange}
              loading={isLoading}
              placeholder='Select tags'
            >
              {TagList?.map(({ id, label }) => (
                <Select.Option key={id} value={label}>
                  {label}
                </Select.Option>
              ))}
            </Select>
          </Form.Item>
          <Form.Item label='Photo URL'>
            <Input
              name='photo_url'
              value={state.announcement.photo_url}
              onChange={handleInputChange}
            />
          </Form.Item>
          <Form.Item label='Thumbnail URL'>
            <Input
              name='thumbnail_url'
              value={state.announcement.thumbnail_url}
              onChange={handleInputChange}
            />
          </Form.Item>
          <h2>Template {state.announcement.category}</h2>
          {renderTemplate()}
        </Form>
      </div>
    </AnnoucementCreateStyles>
  );
}
